# The World shop as an arcade room: the built page framed exactly as the hall frames a room
# (srcdoc, sandbox="allow-scripts allow-pointer-lock allow-downloads", never same-origin) with a stand-in XA_ROOM bridge.
# Checks: it boots, tells the hall it is ready, has an opaque origin, keeps the bottom-left corner clear,
# and a link never navigates the room's frame away. No network: the catalogue is handed in, streaming is off.
import asyncio, json, os, tempfile, html
from playwright.async_api import async_playwright
from common import ARGS

HERE = os.path.dirname(__file__)
SHOP = open(os.path.join(HERE, '..', 'dist', 'Xtrata-Record-Shop-3D.html'), encoding='utf8').read()
CAT = open(os.path.join(HERE, 'fixtures', 'catalogue-live.json'), encoding='utf8').read()
BRIDGE = """<script>
window.__XA_FROM_ARCADE=1;
window.XTRATA_SHOP_CONFIG={stream:false,radio:false,weather:false,randomPosters:false};
window.XTRATA_SHOP_DATA=%s;
window.XA_ROOM=Object.freeze({version:1,title:'XTRATA MUSIC',slug:'shop',runtime:3,network:'mainnet',apiBases:[],
  ready(){parent.postMessage({xa:'room-ready'},'*');},leave(){parent.postMessage({xa:'leave-room'},'*');},
  go(){return Promise.reject(Object.assign(new Error('no'),{code:'not-available'}));},
  call(){return Promise.reject(Object.assign(new Error('no'),{code:'not-available'}));},
  account(){return Promise.resolve(null);}});
</script>""" % CAT
ROOM = SHOP.replace('<head>', '<head>' + BRIDGE, 1)
HOST = """<!doctype html><html><body style="margin:0;background:#000">
<iframe id="room" sandbox="allow-scripts allow-pointer-lock allow-downloads" allow="autoplay; fullscreen; clipboard-write"
 style="border:0;width:100vw;height:100vh" srcdoc="%s"></iframe>
<script>window.msgs=[];addEventListener('message',e=>{if(e.source===document.getElementById('room').contentWindow)msgs.push(e.data);});</script>
</body></html>""" % html.escape(ROOM, quote=True)

async def main():
    res = {}
    path = os.path.join(tempfile.mkdtemp(), 'host.html'); open(path, 'w', encoding='utf8').write(HOST)
    async with async_playwright() as p:
        b = await p.chromium.launch(headless=True, **({'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}), args=ARGS)
        page = await (await b.new_context(viewport={'width': 1280, 'height': 800})).new_page()
        errs = []; page.on('pageerror', lambda e: errs.append(str(e)))
        await page.goto('file://' + path)
        await page.wait_for_function("msgs.some(m=>m&&m.xa==='room-ready')", timeout=90000)
        res['tells the hall it is ready'] = True
        f = page.frames[1]
        res['opaque origin (no same-origin)'] = await f.evaluate('window.origin') == 'null'
        res['marked as in a room'] = await f.evaluate("document.body.classList.contains('in-room')")
        res['booted to the intro'] = await f.evaluate("document.getElementById('loader').hidden && !document.getElementById('intro').hidden")
        res['walk pad moved to the right'] = await f.evaluate("getComputedStyle(document.getElementById('pad')).right") == '14px'
        res['booth panel raised off the corner'] = await f.evaluate("getComputedStyle(document.getElementById('station')).bottom") == '64px'
        before = f.url
        await f.evaluate("""(()=>{const a=document.createElement('a');a.href='https://xtrata.xyz/i/1107';a.target='_blank';a.id='t-link';a.textContent='x';
          a.style.cssText='position:fixed;left:50%;top:50%;z-index:99999';document.body.appendChild(a);})()""")
        await f.click('#t-link')
        await page.wait_for_timeout(800)
        res['a link does not navigate the room away'] = f.url == before and not f.is_detached()
        res['no page errors'] = not errs
        await b.close()
    failed = [k for k, v in res.items() if not v]
    print(json.dumps({'passed': len(res) - len(failed), 'total': len(res), 'failed': failed, 'errors': errs[:5]}))

asyncio.run(main())
