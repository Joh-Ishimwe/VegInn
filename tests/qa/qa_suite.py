"""
VegInn website QA suite.

Runs against a production build (pnpm build && pnpm start -p 3100).
Usage: AXE_PATH=path/to/axe.min.js python tests/qa/qa_suite.py [crawl responsive nav whatsapp forms a11y brand perf]
Set BASE_URL to test a Vercel preview instead of localhost.
Every check records PASS/FAIL with evidence in qa_results.json, so the report
only claims what was actually tested.
"""
import asyncio, json, os, re, sys
from urllib.parse import urlparse, unquote, parse_qs
from playwright.async_api import async_playwright

BASE = os.environ.get('BASE_URL', 'http://localhost:3100')
WA_NUMBER = '250786866111'
AXE = open(os.environ.get('AXE_PATH', 'axe.min.js')).read()
OUT = os.environ.get('QA_OUT', 'qa-output')
os.makedirs(f'{OUT}/shots', exist_ok=True)
results = []


def record(area, check, ok, detail=''):
    results.append({'area': area, 'check': check, 'ok': bool(ok), 'detail': detail})
    print(('PASS ' if ok else 'FAIL ') + f'[{area}] {check}' + (f' :: {detail}' if detail and not ok else ''))


async def get_sitemap_paths(page):
    r = await page.request.get(BASE + '/sitemap.xml')
    xml = await r.text()
    return [urlparse(u).path or '/' for u in re.findall(r'<loc>(.*?)</loc>', xml)]


async def crawl(browser):
    """Every page: status, console errors, broken images, broken internal links/anchors."""
    ctx = await browser.new_context(viewport={'width': 1280, 'height': 900})
    page = await ctx.new_page()
    paths = await get_sitemap_paths(page)
    record('Navigation', f'sitemap.xml lists pages ({len(paths)})', len(paths) >= 20, ', '.join(paths))

    seen_links, anchors_needed, page_meta = set(), [], {}
    for path in paths:
        errors, bad = [], []
        def on_console(m, e=errors):
            if m.type == 'error' and 'Failed to load resource' not in m.text:
                e.append(m.text)
        def on_resp(r, b=bad):
            if r.status >= 400 and '/_vercel/insights' not in r.url:
                b.append(f'{r.status} {r.url}')
        def on_fail(r, b=bad):
            if 'tile.openstreetmap.org' not in r.url and '/_vercel/insights' not in r.url:
                b.append(f'FAILED {r.url} {r.failure}')
        page.on('console', on_console)
        page.on('pageerror', lambda ex, e=errors: e.append(str(ex)))
        page.on('response', on_resp)
        page.on('requestfailed', on_fail)
        resp = await page.goto(BASE + path, wait_until='networkidle')
        record('Pages', f'{path} returns 200', resp.status == 200, str(resp.status))

        # scroll to trigger lazy images, then check every <img> actually decoded
        h = await page.evaluate('document.body.scrollHeight')
        for y in range(0, h, 700):
            await page.evaluate(f'window.scrollTo(0,{y})')
            await page.wait_for_timeout(40)
        await page.wait_for_load_state('networkidle')
        broken = await page.evaluate('''() => [...document.images]
            .filter(i => i.closest('.leaflet-container') === null)
            .filter(i => !i.complete || i.naturalWidth === 0).map(i => i.currentSrc || i.src)''')
        record('Images', f'{path} all images load', not broken, '; '.join(broken))
        no_alt = await page.evaluate('''() => [...document.images]
            .filter(i => i.closest('.leaflet-container') === null)
            .filter(i => !i.hasAttribute('alt')).map(i => i.src)''')
        record('Accessibility', f'{path} every image has alt attribute', not no_alt, '; '.join(no_alt))

        # collect links
        links = await page.evaluate('''() => [...document.querySelectorAll('a[href]')].filter(a => !a.closest('.leaflet-container')).map(a => a.getAttribute('href'))''')
        for href in links:
            if href.startswith('/') or href.startswith(BASE):
                seen_links.add(href.replace(BASE, ''))
            elif href.startswith('#'):
                anchors_needed.append((path, href))

        # SEO data
        meta = await page.evaluate('''() => ({
            title: document.title,
            desc: document.querySelector('meta[name=description]')?.content || '',
            canonical: document.querySelector('link[rel=canonical]')?.href || '',
            ogImage: document.querySelector('meta[property="og:image"]')?.content || '',
            ogTitle: document.querySelector('meta[property="og:title"]')?.content || '',
            h1: [...document.querySelectorAll('h1')].map(h => h.textContent.trim()),
            lang: document.documentElement.lang,
            headings: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => +h.tagName[1]),
            jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => { try { return JSON.parse(s.textContent)['@type'] } catch { return 'INVALID' } }),
        })''')
        page_meta[path] = meta
        record('Pages', f'{path} no JavaScript errors', not errors, ' | '.join(errors)[:400])
        record('Pages', f'{path} no failed requests', not bad, ' | '.join(bad)[:400])
        for ev, fn in (('console', on_console), ('response', on_resp), ('requestfailed', on_fail)):
            page.remove_listener(ev, fn)

    # internal links: each unique target must return 200 and any #anchor must exist
    for href in sorted(seen_links):
        target, _, frag = href.partition('#')
        target = target or '/'
        r = await page.request.get(BASE + target)
        ok = r.status == 200
        detail = str(r.status)
        if ok and frag:
            await page.goto(BASE + target, wait_until='domcontentloaded')
            ok = await page.evaluate(f'!!document.getElementById({json.dumps(frag)})')
            detail = f'#{frag} missing' if not ok else ''
        record('Links', f'internal link {href}', ok, detail)
    for path, href in anchors_needed:
        await page.goto(BASE + path, wait_until='domcontentloaded')
        ok = await page.evaluate(f'!!document.getElementById({json.dumps(href[1:])})')
        record('Links', f'in-page anchor {href} on {path}', ok)

    r = await page.request.get(BASE + '/this-page-does-not-exist')
    record('Pages', 'unknown URL returns 404 page', r.status == 404, str(r.status))
    r = await page.request.get(BASE + '/products/not-a-product')
    record('Pages', 'unknown product URL returns 404', r.status == 404, str(r.status))
    await ctx.close()
    return page_meta


def seo_checks(page_meta):
    titles = {}
    for path, m in page_meta.items():
        record('SEO', f'{path} has a title (10-70 chars)', 10 <= len(m['title']) <= 70, f"{len(m['title'])}: {m['title']}")
        record('SEO', f'{path} meta description 50-170 chars', 50 <= len(m['desc']) <= 170, f"{len(m['desc'])}: {m['desc'][:90]}")
        record('SEO', f'{path} exactly one h1', len(m['h1']) == 1, str(m['h1']))
        skips = [f'h{a}->h{b}' for a, b in zip(m['headings'], m['headings'][1:]) if b > a + 1]
        record('Accessibility', f'{path} heading levels do not skip', not skips, ', '.join(skips))
        record('SEO', f'{path} has og:image', bool(m['ogImage']), m['ogImage'])
        record('SEO', f'{path} html lang set', m['lang'] == 'en', m['lang'])
        record('SEO', f'{path} JSON-LD valid', 'INVALID' not in m['jsonld'] and len(m['jsonld']) >= 1, str(m['jsonld']))
        if path not in ('/privacy', '/terms', '/careers', '/careers/jobs', '/careers/workshops'):
            exp = BASE + (path if path != '/' else '')
            ok = m['canonical'].replace('https://veginn.rw', BASE).rstrip('/') == exp.rstrip('/')
            record('SEO', f'{path} canonical URL correct', ok, m['canonical'])
        titles.setdefault(m['title'], []).append(path)
    dups = {t: p for t, p in titles.items() if len(p) > 1}
    record('SEO', 'page titles are unique', not dups, json.dumps(dups))


async def og_images(browser, page_meta):
    ctx = await browser.new_context()
    for img in sorted({m['ogImage'] for m in page_meta.values() if m['ogImage']}):
        url = img.replace('https://veginn.rw', BASE)
        r = await ctx.request.get(url)
        record('SEO', f'og:image reachable {urlparse(img).path}', r.status == 200 and 'image' in r.headers.get('content-type', ''), str(r.status))
    await ctx.close()


async def responsive(browser, paths):
    for name, w, h in [('mobile', 375, 812), ('tablet', 768, 1024), ('desktop', 1440, 900)]:
        ctx = await browser.new_context(viewport={'width': w, 'height': h})
        page = await ctx.new_page()
        for path in paths:
            await page.goto(BASE + path, wait_until='networkidle')
            over = await page.evaluate('''() => {
                const vw = document.documentElement.clientWidth;
                const offenders = [...document.querySelectorAll('body *')].filter(el => {
                    const r = el.getBoundingClientRect();
                    return r.width > 0 && (r.right > vw + 1) && getComputedStyle(el).position !== 'fixed'
                        && !el.closest('.leaflet-container');
                }).slice(0, 3).map(el => el.tagName + '.' + (el.className || '').toString().slice(0, 50));
                return { scroll: document.documentElement.scrollWidth > vw, offenders };
            }''')
            record('Responsive', f'{name} {w}px {path} no horizontal overflow', not over['scroll'], str(over['offenders']))
            # tap targets on mobile: buttons/links in main nav & CTAs at least 40px
            if name == 'mobile':
                small = await page.evaluate('''() => [...document.querySelectorAll('header a, header button, .btn-primary, .btn-outline, .btn-whatsapp, form button')]
                    .filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.height < 40; })
                    .map(el => (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30) + ':' + Math.round(el.getBoundingClientRect().height))''')
                record('Responsive', f'mobile {path} tap targets >= 40px tall', not small, str(small))
            if path in ('/', '/products', '/products/stir-fry-mix', '/partners', '/contact'):
                await page.screenshot(path=f"{OUT}/shots/{name}_{(path.strip('/').replace('/', '_') or 'home')}.png", full_page=True)
        await ctx.close()


async def mobile_nav(browser):
    ctx = await browser.new_context(viewport={'width': 375, 'height': 812})
    page = await ctx.new_page()
    await page.goto(BASE + '/', wait_until='networkidle')
    desktop_nav_hidden = not await page.locator('nav[aria-label=Main]').is_visible()
    record('Navigation', 'mobile: desktop nav hidden, menu button shown', desktop_nav_hidden and await page.get_by_role('button', name='Open menu').is_visible())
    await page.get_by_role('button', name='Open menu').click()
    menu = page.locator('#mobile-menu')
    record('Navigation', 'mobile: menu opens', await menu.is_visible())
    expanded = await page.get_by_role('button', name='Close menu').get_attribute('aria-expanded')
    record('Accessibility', 'mobile: menu button reports aria-expanded=true', expanded == 'true', str(expanded))
    labels = await menu.locator('a').all_inner_texts()
    want = ['Home', 'About Us', 'Our Products', 'Farmers & Impact', 'Business Partnerships', 'Recipes', 'Contact', 'Order Now']
    record('Navigation', 'mobile: menu has all 7 pages + Order Now', all(any(w in l for l in labels) for w in want), str(labels))
    await menu.get_by_role('link', name='Recipes').click()
    await page.wait_for_url('**/recipes')
    await page.wait_for_timeout(300)
    record('Navigation', 'mobile: tapping a link navigates and closes menu', page.url.endswith('/recipes') and not await menu.is_visible())
    await page.get_by_role('button', name='Open menu').click()
    await page.keyboard.press('Escape')
    await page.wait_for_timeout(200)
    record('Accessibility', 'mobile: Escape closes the menu', not await page.locator('#mobile-menu').is_visible())
    current = await page.locator('nav a[aria-current=page]').count()
    record('Navigation', 'current page is marked (aria-current)', current >= 1)

    # desktop nav: every link navigates
    await ctx.close()
    ctx = await browser.new_context(viewport={'width': 1440, 'height': 900})
    page = await ctx.new_page()
    await page.goto(BASE + '/', wait_until='networkidle')
    for label, path in [('About Us', '/about'), ('Our Products', '/products'), ('Farmers & Impact', '/farmers'),
                        ('Business Partnerships', '/partners'), ('Recipes', '/recipes'), ('Contact', '/contact'), ('Home', '/')]:
        await page.locator('nav[aria-label=Main]').get_by_role('link', name=label, exact=True).click()
        try:
            await page.wait_for_url(lambda u: urlparse(u).path == path, timeout=8000)
        except Exception:
            pass
        await page.wait_for_load_state('networkidle')
        ok = urlparse(page.url).path == path
        h1 = await page.locator('h1').first.inner_text()
        record('Navigation', f'desktop nav "{label}" opens {path}', ok, f'{page.url} h1={h1}')
    await page.get_by_role('link', name='Order Now').first.click()
    try:
        await page.wait_for_url('**/products', timeout=8000)
    except Exception:
        pass
    record('Navigation', 'Order Now button opens products', urlparse(page.url).path == '/products', page.url)
    # skip link
    await page.goto(BASE + '/about')
    await page.keyboard.press('Tab')
    focused = await page.evaluate('document.activeElement.textContent')
    record('Accessibility', 'first Tab focuses "Skip to main content"', 'Skip to main content' in focused, focused)
    await ctx.close()


def check_wa(href, must_contain=None):
    u = urlparse(href)
    if u.netloc != 'wa.me' or u.path.strip('/') != WA_NUMBER:
        return False, f'bad target {href}'
    text = parse_qs(u.query).get('text', [''])[0]
    if must_contain and not all(m in text for m in must_contain):
        return False, f'message "{text}" missing {must_contain}'
    return True, text


async def whatsapp(browser):
    ctx = await browser.new_context(viewport={'width': 1280, 'height': 900})
    page = await ctx.new_page()
    # every wa.me link on every page points at the right number
    count = 0
    for path in ['/', '/products', '/products/stir-fry-mix', '/contact', '/recipes', '/partners', '/farmers', '/about']:
        await page.goto(BASE + path, wait_until='domcontentloaded')
        hrefs = await page.evaluate('''() => [...document.querySelectorAll('a[href*="wa.me"]')].map(a => [a.href, a.target, a.rel])''')
        for href, target, rel in hrefs:
            ok, detail = check_wa(href)
            count += 1
            record('WhatsApp', f'{path} link targets +{WA_NUMBER}', ok, detail)
            record('WhatsApp', f'{path} WhatsApp link opens safely in new tab', target == '_blank' and 'noopener' in rel, f'{target} {rel}')
    record('WhatsApp', f'WhatsApp links found across site ({count})', count >= 10)

    # product card order buttons carry the product name
    await page.goto(BASE + '/products', wait_until='domcontentloaded')
    for name in ['Stir-Fry Mix', 'Everyday Vegetable Mix', 'Soup Mix', 'Carrot Cuts', 'Green Beans']:
        href = await page.get_by_role('link', name=f'Order {name} on WhatsApp').get_attribute('href')
        ok, detail = check_wa(href, [name])
        record('WhatsApp', f'card "Order" pre-fills message for {name}', ok, detail)

    # order panel: size + quantity flow into message
    await page.goto(BASE + '/products/stir-fry-mix', wait_until='networkidle')
    btn = page.get_by_test_id('order-whatsapp')
    ok, detail = check_wa(await btn.get_attribute('href'), ['Stir-Fry Mix', '250 g', 'quantity: 1'])
    record('WhatsApp', 'detail page default message: 250 g x1', ok, detail)
    await page.locator('fieldset label', has_text='500 g').click()
    await page.get_by_role('button', name='Increase quantity').click()
    await page.get_by_role('button', name='Increase quantity').click()
    ok, detail = check_wa(await btn.get_attribute('href'), ['Stir-Fry Mix', '500 g', 'quantity: 3'])
    record('WhatsApp', 'changing size to 500 g and quantity to 3 updates message', ok, detail)
    await page.get_by_role('button', name='Decrease quantity').click()
    ok, detail = check_wa(await btn.get_attribute('href'), ['quantity: 2'])
    record('WhatsApp', 'decrease quantity updates message', ok, detail)
    await page.fill('#qty', '999')
    val = await page.input_value('#qty')
    record('WhatsApp', 'quantity is capped at 50', val == '50', val)
    await page.fill('#qty', '0')
    val = await page.input_value('#qty')
    record('WhatsApp', 'quantity cannot go below 1', val == '1', val)
    # clicking actually opens a wa.me tab (we intercept so nothing leaves the machine)
    await ctx.route('https://wa.me/**', lambda route: route.fulfill(status=200, body='intercepted'))
    async with ctx.expect_page() as new_page_info:
        await btn.click()
    newp = await new_page_info.value
    await newp.wait_for_load_state()
    record('WhatsApp', 'clicking Order opens wa.me in a new tab', newp.url.startswith(f'https://wa.me/{WA_NUMBER}'), newp.url[:120])
    await ctx.close()


async def forms(browser):
    ctx = await browser.new_context(viewport={'width': 1280, 'height': 900})
    page = await ctx.new_page()

    # --- Partnership form: empty submit -> server field errors shown next to fields
    await page.goto(BASE + '/partners', wait_until='networkidle')
    form = page.locator('form[aria-label="Business partnership enquiry"]')
    labels = await form.evaluate('''f => [...f.querySelectorAll('input,select,textarea')].map(el => {
        const l = f.querySelector(`label[for="${el.id}"]`); return [el.id, !!l, l ? l.textContent.trim() : ''] })''')
    record('Forms', 'partnership form: every field has a linked label', all(x[1] for x in labels), str(labels))
    want = ['Business name', 'Contact person', 'Email', 'Phone number', 'Business category', 'Products or services required', 'Estimated quantities', 'Additional message']
    texts = ' '.join(x[2] for x in labels)
    record('Forms', 'partnership form has all 8 required fields from the brief', all(w in texts for w in want), texts)
    await form.get_by_role('button', name='Partner With VegInn').click()
    await page.wait_for_selector('#businessName-error')
    errs = await form.locator('.field-error').all_inner_texts()
    record('Forms', 'partnership form: empty submit shows field errors', len(errs) >= 5, str(errs))
    inv = await page.get_attribute('#businessName', 'aria-invalid')
    record('Accessibility', 'partnership form: invalid fields marked aria-invalid', inv == 'true', str(inv))
    alert = await form.locator('[role=alert]').inner_text()
    record('Forms', 'partnership form: summary error announced (role=alert)', 'check the highlighted fields' in alert.lower(), alert)

    # valid data -> real API. No RESEND_API_KEY locally, so the honest outcome is 503 + fallback
    await page.fill('#businessName', 'QA Test Supermarket')
    await page.fill('#contactPerson', 'QA Tester')
    await page.fill('#email', 'qa@example.com')
    await page.fill('#phone', '+250 788 000 000')
    await page.select_option('#businessCategory', 'Restaurant or hotel')
    await page.fill('#productsRequired', 'Carrots and stir-fry mix')
    await page.fill('#estimatedQuantities', '40 kg per week')
    async with page.expect_response('**/api/partner') as resp_info:
        await form.get_by_role('button', name='Partner With VegInn').click()
    resp = await resp_info.value
    alert = await form.locator('[role=alert]').inner_text()
    record('Forms', 'partnership form: valid data passes validation, reaches email step (503 without API key locally)', resp.status == 503, f'{resp.status} {alert[:120]}')
    record('Forms', 'partnership form: failure shows WhatsApp + email fallback', 'WhatsApp us' in alert and 'info@veginn.rw' in alert, alert)

    # success UI: mock the API returning 200 to verify the success state and reset
    await page.route('**/api/partner', lambda r: r.fulfill(status=200, content_type='application/json', body='{"message":"ok"}'))
    await form.get_by_role('button', name='Partner With VegInn').click()
    st = await form.locator('[role=status]').inner_text()
    cleared = await page.input_value('#businessName')
    record('Forms', 'partnership form: success message shown and form cleared (API mocked 200)', 'Thank you' in st and cleared == '', st)
    await page.unroute('**/api/partner')

    # timeout handling: API that never answers within 15s
    await page.fill('#businessName', 'Slow Network Co')
    async def hang(route):
        await asyncio.sleep(17)
        try:
            await route.fulfill(status=200, body='{}')
        except Exception:
            pass
    await page.route('**/api/partner', hang)
    await page.fill('#contactPerson', 'QA'); await page.fill('#email', 'qa@example.com'); await page.fill('#phone', '+250788000000')
    await page.select_option('#businessCategory', 'Other'); await page.fill('#productsRequired', 'Cabbage')
    await form.get_by_role('button', name='Partner With VegInn').click()
    busy = await form.get_by_role('button', name=re.compile('Sending')).is_disabled()
    record('Forms', 'partnership form: button disabled while sending (no double submit)', busy)
    await page.wait_for_selector('form[aria-label="Business partnership enquiry"] [role=alert]', timeout=20000)
    alert = await form.locator('[role=alert]').inner_text()
    record('Forms', 'partnership form: slow network times out after 15s with clear message', 'taking too long' in alert, alert[:120])
    await page.unroute('**/api/partner')

    # --- Farmer form
    await page.goto(BASE + '/farmers', wait_until='networkidle')
    f2 = page.locator('form[aria-label="Farmer partnership request"]')
    await f2.get_by_role('button', name='Send my request').click()
    await page.wait_for_selector('#farmer-name-error')
    errs = await f2.locator('.field-error').all_inner_texts()
    record('Forms', 'farmer form: empty submit shows errors for name, phone, location', len(errs) == 3, str(errs))
    await page.fill('#farmer-name', 'Test Farmer'); await page.fill('#farmer-phone', '0788000000'); await page.fill('#farmer-location', 'Rwamagana, Karenge')
    async with page.expect_response('**/api/partner') as ri:
        await f2.get_by_role('button', name='Send my request').click()
    r = await ri.value
    record('Forms', 'farmer form: valid data without email accepted by validation (503 locally, no API key)', r.status == 503, str(r.status))

    # --- Contact form
    await page.goto(BASE + '/contact', wait_until='networkidle')
    f3 = page.locator('form[aria-label="Customer enquiry"]')
    await page.fill('#name', 'A'); await page.fill('#email', 'not-an-email'); await page.fill('#message', 'short')
    await f3.get_by_role('button', name='Send message').click()
    await page.wait_for_selector('#email-error')
    errs = await f3.locator('.field-error').all_inner_texts()
    record('Forms', 'contact form: invalid name/email/short message rejected with messages', len(errs) == 3, str(errs))
    await page.fill('#name', 'QA Customer'); await page.fill('#email', 'qa@example.com')
    await page.select_option('#enquiryType', 'Product order or question')
    await page.fill('#message', 'Do you deliver Stir-Fry Mix to Kicukiro?')
    async with page.expect_response('**/api/contact') as ri:
        await f3.get_by_role('button', name='Send message').click()
    r = await ri.value
    record('Forms', 'contact form: valid message passes validation (503 locally, no API key)', r.status == 503, str(r.status))
    await ctx.close()

    # --- API directly: injection-safe & bad JSON
    ctx = await browser.new_context()
    h = lambda ip: {'content-type': 'application/json', 'x-forwarded-for': ip}
    r = await ctx.request.post(BASE + '/api/partner', data='not json', headers=h('10.0.0.1'))
    record('Forms', 'API rejects malformed JSON with 400 (no crash)', r.status == 400, str(r.status))
    r = await ctx.request.post(BASE + '/api/partner', data=json.dumps({'partnerType': 'hacker'}), headers=h('10.0.0.2'))
    record('Forms', 'API rejects unknown partner type with 400', r.status == 400, str(r.status))
    statuses = []
    for _ in range(6):
        r = await ctx.request.post(BASE + '/api/contact', data=json.dumps({}), headers=h('10.0.0.3'))
        statuses.append(r.status)
    record('Forms', 'spam protection: 6th request in a minute from one visitor gets 429', statuses[:5] == [400] * 5 and statuses[5] == 429, str(statuses))
    await ctx.close()


async def accessibility(browser, paths):
    ctx = await browser.new_context(viewport={'width': 1280, 'height': 900})
    page = await ctx.new_page()
    for path in paths:
        await page.goto(BASE + path, wait_until='networkidle')
        await page.add_script_tag(content=AXE)
        res = await page.evaluate('''async () => {
            const r = await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'],
                                               exclude: [['.leaflet-container']] });
            return r.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length,
                    sample: v.nodes.slice(0, 2).map(n => n.target.join(' ') + ' :: ' + (n.failureSummary || '').slice(0, 160)) }));
        }''')
        serious = [v for v in res if v['impact'] in ('serious', 'critical')]
        record('Accessibility', f'{path} axe: no serious/critical WCAG issues', not serious, json.dumps(serious)[:900])
        minor = [f"{v['id']}({v['n']})" for v in res if v['impact'] not in ('serious', 'critical')]
        record('Accessibility', f'{path} axe: no moderate/minor issues', not minor, ', '.join(minor))
    await ctx.close()


async def branding(browser):
    ctx = await browser.new_context(viewport={'width': 1280, 'height': 900})
    page = await ctx.new_page()
    for path in ['/', '/products', '/about', '/partners', '/recipes', '/contact', '/farmers', '/products/soup-mix']:
        await page.goto(BASE + path, wait_until='networkidle')
        b = await page.evaluate('''() => {
            const h1 = getComputedStyle(document.querySelector('h1'));
            const body = getComputedStyle(document.body);
            const btn = document.querySelector('.btn-primary');
            return { h1Font: h1.fontFamily, h1Color: h1.color, bodyFont: body.fontFamily, bodyBg: body.backgroundColor,
                     btnBg: btn ? getComputedStyle(btn).backgroundColor : null,
                     oldLogo: !!document.querySelector('img[src*="Logo.png"], img[srcset*="Logo.png"]'),
                     headerLogo: !!document.querySelector('header img[alt=VegInn]'),
                     fontsLoaded: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family) };
        }''')
        ok = ('poppins' in b['h1Font'].lower() and 'inter' in b['bodyFont'].lower()
              and b['h1Color'] == 'rgb(36, 88, 61)' and (b['btnBg'] in (None, 'rgb(36, 88, 61)'))
              and not b['oldLogo'] and b['headerLogo'])
        record('Branding', f'{path} Poppins headings, Inter body, Forest Green, new logo', ok, json.dumps(b)[:300])
    await page.goto(BASE + '/')
    loaded = await page.evaluate('''async () => { await document.fonts.ready; return [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family))] }''')
    record('Branding', 'self-hosted brand fonts load (Poppins, Inter, Lora)', len(loaded) >= 3, str(loaded))
    await ctx.close()


async def performance(browser):
    ctx = await browser.new_context(viewport={'width': 375, 'height': 812})
    page = await ctx.new_page()
    for path in ['/', '/products', '/products/stir-fry-mix']:
        sizes = []
        page.on('response', lambda r, s=sizes: s.append((r.url, r.request.resource_type, int(r.headers.get('content-length') or 0))))
        await page.goto(BASE + path, wait_until='load')
        timing = await page.evaluate('''() => { const n = performance.getEntriesByType('navigation')[0];
            const lcp = new Promise(res => new PerformanceObserver(l => { const e = l.getEntries(); res(e[e.length-1].startTime) }).observe({type:'largest-contentful-paint', buffered:true}));
            return lcp.then(v => ({ lcp: Math.round(v), dcl: Math.round(n.domContentLoadedEventEnd) })) }''')
        imgs = [s for s in sizes if s[1] == 'image']
        img_bytes = sum(s[2] for s in imgs)
        unoptimised = [u for u, t, _ in imgs if t == 'image' and '/_next/image' not in u and not u.endswith('.svg') and 'icon' not in u]
        record('Performance', f'mobile {path}: images served through Next.js optimiser', not unoptimised, str(unoptimised[:3]))
        record('Performance', f'mobile {path}: initial image weight under 1.5 MB', img_bytes < 1_500_000, f'{img_bytes/1024:.0f} KB in {len(imgs)} images')
        record('Performance', f'mobile {path}: LCP under 2.5 s (local server)', timing['lcp'] < 2500, f"LCP {timing['lcp']} ms, DCL {timing['dcl']} ms")
        page.remove_listener('response', page._events['response'][0] if hasattr(page, '_events') else None) if False else None
    await ctx.close()


async def main():
    only = sys.argv[1:] or ['crawl', 'responsive', 'nav', 'whatsapp', 'forms', 'a11y', 'brand', 'perf']
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page_meta = {}
        if 'crawl' in only:
            page_meta = await crawl(browser)
            seo_checks(page_meta)
            await og_images(browser, page_meta)
        key_paths = ['/', '/about', '/products', '/products/stir-fry-mix', '/products/soup-mix', '/farmers',
                     '/partners', '/recipes', '/recipes/quick-vegetable-stir-fry', '/contact', '/careers', '/privacy']
        if 'responsive' in only:
            await responsive(browser, key_paths)
        if 'nav' in only:
            await mobile_nav(browser)
        if 'whatsapp' in only:
            await whatsapp(browser)
        if 'forms' in only:
            await forms(browser)
        if 'a11y' in only:
            await accessibility(browser, key_paths)
        if 'brand' in only:
            await branding(browser)
        if 'perf' in only:
            await performance(browser)
        await browser.close()
    fails = [r for r in results if not r['ok']]
    json.dump(results, open(f'{OUT}/qa_results.json', 'w'), indent=1)
    print(f'\nTOTAL {len(results)} checks, {len(results) - len(fails)} passed, {len(fails)} failed')

asyncio.run(main())
