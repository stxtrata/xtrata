# Live catalogue: the shop loads /music/shop/catalogue, learns real running lengths from the chain and reports them,
# keeps explicit songs off its radio, and falls back to the built-in snapshot when the catalogue is unavailable.
import asyncio,json,sys,re,os,threading,functools
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
sys.path.insert(0,'test')
from common import *
R={}
def ok(n,c,i=''):
    R[n]=bool(c); print(('PASS ' if c else 'FAIL ')+n,i if (not c or (i!='' and len(str(i))<200)) else '')
FX=os.path.join(os.path.dirname(__file__),'fixtures'); DIST=os.path.join(os.path.dirname(__file__),'..','dist')
class Q(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=DIST)); threading.Thread(target=srv.serve_forever,daemon=True).start()
PAGE='http://127.0.0.1:%d/shop/'%srv.server_address[1]   # no index file: exercises the "page sits in a folder" address
os.makedirs(os.path.join(DIST,'shop'),exist_ok=True)
import shutil; shutil.copy(os.path.join(DIST,'Xtrata-Record-Shop-3D.html'),os.path.join(DIST,'shop','index.html'))
T=lambda n,i,s,title,**k: dict({'n':n,'id':i,'seconds':s,'img':'i%d'%i,'title':title},**k)
LIVE={'albums':[{'id':'alb_live000001','type':'ep','artist':'Live Band','title':'Live LP','trust':'chain','minutes':6.2,'cover':'i3089','flags':[],
        'tracks':[T(1,3089,180,'Long One',est=True),T(2,2830,12,'Short One')]}],
      'singles':[{'id':'sgl_live000002','type':'single','artist':'Rude Boy','title':'Rude','trust':'chain','minutes':3,'cover':'i1107','flags':[],'tracks':[T(1,1107,180,'Rude',est=True,explicit=True)]},
                 {'id':'sgl_live000003','type':'single','artist':'Clean Kid','title':'Clean','trust':'chain','minutes':3.3,'cover':'i3091','flags':[],'tracks':[T(1,3091,200,'Clean')]}],
      'images':{},'feed_songs':4,'source':'chain','generated':1,'lengths':{'known':2,'estimated':2}}
FILES={'1107':'1107.html','2830':'2830.html','3089':'3089.html','3091':'3091.html'}
POSTS=[]; CAT=[]
async def chain(route):
    m=re.search(r'/i/(\d+)',route.request.url); i=m.group(1) if m else ''
    f=FILES.get(i); p=os.path.join(FX,f) if f else None
    if not p or not os.path.exists(p): return await route.fulfill(status=404,body='')
    data=open(p,'rb').read(); h={'content-type':'text/html','access-control-allow-origin':'*','accept-ranges':'bytes','access-control-expose-headers':'Content-Range'}
    rg=route.request.headers.get('range')
    if rg:
        a,b=re.match(r'bytes=(\d+)-(\d*)',rg).groups(); a=int(a); b=min(int(b) if b else len(data)-1,len(data)-1)
        h['content-range']=f'bytes {a}-{b}/{len(data)}'; await route.fulfill(status=206,headers=h,body=data[a:b+1])
    else: await route.fulfill(status=200,headers=h,body=data)
def catalogue(mode):
    async def f(route):
        CAT.append(route.request.url)
        if mode=='live': return await route.fulfill(status=200,headers={'content-type':'application/json'},body=json.dumps(LIVE))
        if mode=='down': return await route.fulfill(status=503,headers={'content-type':'application/json'},body='{"error":"x"}')
        return await route.fulfill(status=200,headers={'content-type':'text/html'},body='<!doctype html><title>home</title>')  # a site that answers with its homepage
    return f
async def lengths(route):
    POSTS.append(json.loads(route.request.post_data or '{}')); await route.fulfill(status=200,headers={'content-type':'application/json'},body='{"stored":true}')
async def start(p,mode,crate=None):
    b=await p.chromium.launch(headless=True,**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {'channel':'chrome'}),args=ARGS)
    page=await (await b.new_context(viewport={'width':1280,'height':800})).new_page(); errs=[]
    page.on('pageerror',lambda e: errs.append(str(e)))
    # World copy: it reads the old shop's catalogue by full address and sends no lengths unless told to (world.js); this suite tells it to
    await page.add_init_script('window.XTRATA_SHOP_CONFIG={cdPreviewSeconds:5,radioSeconds:6,reportLengths:true,lengthsUrl:"https://xtrata.xyz/music/shop/lengths"}')
    if crate: await page.add_init_script('try{localStorage.setItem("xtrata-music/crate-v1",%s)}catch(e){}'%json.dumps(json.dumps(crate)))
    await page.route('https://xtrata.xyz/**',chain); await page.route('**/shop/catalogue',catalogue(mode)); await page.route('**/shop/lengths',lengths)
    await page.goto(PAGE+'?qa=1&nolock=1&sky=rain'); await page.wait_for_function('window.__QA && !document.getElementById("intro").hidden',timeout=90000)
    await page.click('#enterBtn'); return b,page,errs
async def main():
    async with async_playwright() as p:
        b,page,errs=await start(p,'live'); E=page.evaluate
        info=await E("(()=>{const a=__QA.app;return {src:a.catalogSource,ids:a.catalog.releases.map(r=>r.id).sort(),order:a.relById['alb_live000001'].tracks.map(t=>t.id),radio:a.radio.order.map(x=>x.t.id)}})()")
        ok('the shop loads the live catalogue from beside its page',info['src']=='live catalogue' and info['ids']==['alb_live000001','sgl_live000002','sgl_live000003'] and CAT and CAT[0].endswith('/shop/catalogue'),(info,CAT))
        ok('tracks keep the catalogue order (inscription order)',info['order']==[3089,2830])
        ok('explicit songs are never played by the shop radio',1107 not in info['radio'] and 3091 in info['radio'],info['radio'])
        # pick up the EP's CD case: the cued opening of #3089 carries its real length in the WebM header
        await E("(()=>{const a=__QA.app,s=a.stock.primary['alb_live000001'];__QA.teleport(s.pos.x+1,s.pos.z,0,0);a.stock.extract(s,{autoOpen:true})})()")
        await page.wait_for_function("!__QA.app.relById['alb_live000001'].tracks[0].est",timeout=60000)
        await page.wait_for_timeout(500)
        rel=await E("(()=>{const r=__QA.app.relById['alb_live000001'];return {s:r.seconds,t:r.tracks.map(t=>[t.id,t.seconds,!!t.est])}})()")
        panel=await page.inner_text('#insp')
        ok('a song\'s real running length is learnt the first time it is loaded (274.9 s from the chain, not the 3:00 estimate)',rel['t'][0]==[3089,274.9,False] and abs(rel['s']-286.9)<.01,rel)
        ok('the learnt length is reported to the shop server once, and known lengths are not re-reported',[x for x in POSTS if x.get('id')==3089]==[{'id':3089,'seconds':274.9}] and not any(x.get('id')==2830 for x in POSTS),POSTS)
        ok('the case shows the real length once learnt',  '4:34' in panel and '~3:00' not in panel,panel[:300])
        await E("__QA.app.inspector.close()"); await page.wait_for_function("__QA.state().mode==='room'&&!__QA.state().extract&&!__QA.state().inspect",timeout=60000)
        n=len(POSTS)
        await E("(()=>{const a=__QA.app,s=a.stock.primary['alb_live000001'];a.stock.extract(s,{autoOpen:true})})()"); await page.wait_for_timeout(4000)
        ok('picking the same CD up again sends nothing more',len(POSTS)==n,POSTS[n:])
        ok('live run: no page errors',not errs,errs[:3]); await b.close()
        for mode,label in [('down','server unavailable'),('html','a page that is not the catalogue')]:
            b,page,errs=await start(p,mode); src=await page.evaluate("[__QA.app.catalogSource,__QA.app.catalog.releases.length]")
            ok('falls back to the built-in snapshot when the catalogue is %s'%label,src[0]=='embedded snapshot' and src[1]>=20,src); await b.close()
        # a crate saved against the old built-in catalogue carries over to the live ids (matched by first track)
        b,page,errs=await start(p,'down'); old=await page.evaluate("__QA.app.catalog.releases.find(r=>r.tracks[0].id===2830).id"); await b.close()
        LIVE['singles'].append({'id':'sgl_live000010','type':'single','artist':'X','title':'First Light','trust':'chain','minutes':.2,'cover':'i2830','flags':[],'tracks':[T(1,2830,12,'First Light')]}); LIVE['albums'][0]['tracks'].pop()
        b,page,errs=await start(p,'live',crate=[{'id':old,'format':'cd'},{'id':'alb_gone','format':'cd'}]); cr=await page.evaluate("__QA.app.shop.crate"); await b.close()
        ok('a crate saved against the built-in catalogue keeps its releases under the live ids',cr==[{'id':'sgl_live000010','format':'cd'}],(old,cr))
        print(json.dumps({'passed':sum(R.values()),'total':len(R),'failed':[k for k,v in R.items() if not v]}))
asyncio.run(main())
