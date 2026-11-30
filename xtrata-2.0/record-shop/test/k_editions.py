# Artist editions: the dedicated wall, what each edition shows, the sale-state rules, Buy (opens the radio's order page,
# never pays here), playing an edition's songs, and the "none" vs "can't be shown" states.
# Data: the real /radio/release/shop answer of 30 Nov 2026 ("Test Pressing"), mapped by the server's own code, plus a few
# made-up editions to cover CD, priced, paused and sold-out. Nothing here talks to the live site, a wallet or the chain.
import asyncio,json,sys,re,os,threading,functools,copy,shutil
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
sys.path.insert(0,'test')
from common import *
R={}
def ok(n,c,i=''):
    R[n]=bool(c); print(('PASS ' if c else 'FAIL ')+n,i if (not c or (i!='' and len(str(i))<220)) else '')
FX=os.path.join(os.path.dirname(__file__),'fixtures'); DIST=os.path.join(os.path.dirname(__file__),'..','dist'); SHOTS=os.environ.get('SHOTS','test')
class Q(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=DIST)); threading.Thread(target=srv.serve_forever,daemon=True).start()
os.makedirs(os.path.join(DIST,'shop'),exist_ok=True); shutil.copy(os.path.join(DIST,'Xtrata-Record-Shop-3D.html'),os.path.join(DIST,'shop','index.html'))
PAGE='http://127.0.0.1:%d/shop/'%srv.server_address[1]
SELLER='SP3FZPXJQEWZB7YNFH472WJYXZ3F4Q4WSF5S5K0Q8'
# functions/lib/shop-catalogue.ts editionRelease() applied to GET /radio/release/shop (30 Nov 2026)
TEST_PRESSING={"id":"ed_2c9463a0cb64411f","type":"single","artist":"Xtrata Arcade","title":"Test Pressing","trust":"artist","minutes":3,"cover":"i3648","flags":[],
  "tracks":[{"n":1,"id":6344,"seconds":180,"img":"i6344","title":"Astro Blaster in the Sky","est":True}],
  "edition":{"release":"2c9463a0cb64411f","name":"First Edition","label":"Test Pressing · First Edition · Vinyl","format":"vinyl","editionNo":1,"size":3,"price":"0","status":"on-sale","endedReason":None,
    "sold":0,"reserved":0,"remaining":3,"soldOut":False,"seller":SELLER,"notes":{},"contentHash":"556e904dd8548312894750be72357f414959e69242d852dbebac156b7e418d9a","issued":1795998291530}}
def ed(i,title,fmt,kind,tracks,price,status='on-sale',sold=0,size=100,reason=None,notes=None,reserved=0):
    e=copy.deepcopy(TEST_PRESSING); e['id']='ed_%016x'%(0xabc000+i); e['title']=title; e['type']=kind; e['artist']='Demo Artist'; e['cover']='i%d'%tracks[0]
    e['tracks']=[{"n":k+1,"id":t,"seconds":200,"img":"i%d"%t,"title":"Song %d"%t} for k,t in enumerate(tracks)]
    rem=size-sold-reserved; e['edition'].update({"release":'%016x'%(0xabc000+i),"label":"%s · First Edition · %s"%(title,'CD' if fmt=='cd' else 'Vinyl'),"format":fmt,"size":size,"price":price,"status":status,"endedReason":reason,
      "sold":sold,"reserved":reserved,"remaining":rem,"soldOut":rem==0,"seller":'SP000000000000000000002Q6VF78',"notes":notes or {}}); return e
MORE=[ed(1,'Night Shift','cd','ep',[2830,3089,3091,317],'2500000',sold=37,notes={"genre":"Synthwave","released":"2026-11-30","description":"Four songs for the late bus.","credits":"Mixed by Demo Artist"}),
      ed(2,'Paused Thing','cd','single',[1107],'1000000',status='paused',sold=2,size=10),
      ed(3,'Gone Already','vinyl','album',[2830,3089,3091,317,1107,315,134],'5000000',status='ended',reason='sold-out',sold=25,size=25)]
FILES={'1107':('1107.html','text/html'),'2830':('2830.html','text/html'),'3089':('3089.html','text/html'),'317':('317.html','text/html'),'315':('315.bin','audio/webm'),'134':('134.bin','image/jpeg'),'6344':('6344.html','text/html'),'3648':('3648.bin','image/webp')}
OPENED=[]; HIRO=[]; THUMBS=[]; INDEXED=[]; THUMBED={6344,2830,3089}
NAME_HEX='0x070a0c00000002046e616d65020000000665647465737409'+'6e616d657370616365'+'0200000003627463'   # (ok (some {name "edtest", namespace "btc"}))
async def chain(route):
    req=route.request; H={'access-control-allow-origin':'*','access-control-allow-headers':'content-type','access-control-allow-methods':'GET,POST,OPTIONS'}
    if '/hiro/' in req.url:
        if req.method=='OPTIONS': return await route.fulfill(status=204,headers=H)
        HIRO.append(req.post_data or ''); return await route.fulfill(status=200,headers={**H,'content-type':'application/json'},body='{"okay":true,"result":"%s"}'%(NAME_HEX if HIRO_NAME[0] else '0x0709'))
    if '/index/page' in req.url:   # the Explorer index: small stored thumbnails exist for a few songs
        ids=[int(x) for x in re.search(r'ids=([\d,]+)',req.url).group(1).split(',')]; INDEXED.append(len(ids))
        if len(ids)>90: return await route.fulfill(status=500,headers={**H,'content-type':'application/json'},body='{"error":"D1_ERROR: too many SQL variables"}')   # as the live index answers
        return await route.fulfill(status=200,headers={**H,'content-type':'application/json'},body=json.dumps({'tokens':[{'id':i,'thumb':'v%d'%i} for i in ids if i in THUMBED]}))
    if '/index/' in req.url: return await route.fulfill(status=200,headers={**H,'content-type':'application/json'},body='{"mintedCount":0,"tokens":[]}')
    if '/thumb/' in req.url:
        THUMBS.append(req.url); return await route.fulfill(status=200,headers={**H,'content-type':'image/webp'},body=open(os.path.join(FX,'3648.bin'),'rb').read())
    m=re.search(r'/i/(\d+)',req.url); f=FILES.get(m.group(1) if m else '',FILES['2830'])   # songs without a fixture play #2830
    if not f or not os.path.exists(os.path.join(FX,f[0])): return await route.fulfill(status=404,headers=H,body='')
    data=open(os.path.join(FX,f[0]),'rb').read(); h={**H,'content-type':f[1],'accept-ranges':'bytes','access-control-expose-headers':'Content-Range'}
    rg=req.headers.get('range')
    if rg:
        a,b=re.match(r'bytes=(\d+)-(\d*)',rg).groups(); a=int(a); b=min(int(b) if b else len(data)-1,len(data)-1)
        h['content-range']=f'bytes {a}-{b}/{len(data)}'; await route.fulfill(status=206,headers=h,body=data[a:b+1])
    else: await route.fulfill(status=200,headers=h,body=data)
BASE=json.load(open(os.path.join(FX,'catalogue-live.json')))
HIRO_NAME=[False]
async def start(p,editions,w=1280,h=800,touch=False):
    cat=dict(BASE); cat['editions']=editions
    b=await p.chromium.launch(headless=True,**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {'channel':'chrome'}),args=ARGS)
    page=await (await b.new_context(viewport={'width':w,'height':h},has_touch=touch)).new_page(); errs=[]
    page.on('pageerror',lambda e: errs.append(str(e)))
    await page.add_init_script('window.XTRATA_SHOP_CONFIG={cdPreviewSeconds:5,radio:false};window.open=(u,t,f)=>{(window.__opened=window.__opened||[]).push(u);window.__openArgs=[t,f||null];return {};}')
    await page.route('https://xtrata.xyz/**',chain)
    async def catr(route): await route.fulfill(status=200,headers={'content-type':'application/json'},body=json.dumps(cat))
    await page.route('**/shop/catalogue',catr); await page.route('**/shop/lengths',lambda r: r.fulfill(status=200,headers={'content-type':'application/json'},body='{}'))
    await page.goto(PAGE+'?qa=1&nolock=1&sky=rain'); await page.wait_for_function('window.__QA && !document.getElementById("intro").hidden',timeout=90000)
    await page.click('#enterBtn'); return b,page,errs
S='__QA.state()'
# stand in front of a point on the editions wall with the centre dot on it, exactly as a visitor aims
AIM='''((x,y,z)=>{__QA.teleport(x-1.05,z,-Math.PI/2,0);__QA.step(.05);const c=__QA.app.camera.position;__QA.teleport(x-1.05,z,-Math.PI/2,Math.atan2(y-c.y,x-c.x));__QA.step(.05);const h=__QA.state().hover;return h?h.id:null;})'''
async def art_done(page):
    await page.wait_for_function("(()=>{const c=__QA.state().chain;return c.artDone+c.artFail>=c.artTotal})()",timeout=120000)
async def main():
    async with async_playwright() as p:
        # ---------------- 1. the live data: Test Pressing only ----------------
        HIRO_NAME[0]=False
        b,page,errs=await start(p,[TEST_PRESSING]); E=page.evaluate
        st=(await E(S))['editions']
        ok('1 the live Test Pressing reaches the shop and sits on the artist-editions wall',st['state']=='ok' and st['count']==1 and st['vinyl']==1 and st['cd']==0 and st['notice'] is None,st)
        auto=await E("(()=>{const c=__QA.app.catalog;return {inAuto:c.releases.some(r=>r.id.startsWith('ed_')),autoCount:c.releases.length,stockEd:Object.keys(__QA.app.stock.primary).filter(k=>k.startsWith('ed_'))}})()")
        ok('2 the automatic catalogue stays as it is (editions are kept apart)',not auto['inAuto'] and auto['autoCount']==len(BASE['albums'])+len(BASE['singles']),auto)
        await art_done(page)
        cov=await E("(()=>{const r=__QA.app.relById['ed_2c9463a0cb64411f'];return {fallback:__QA.app.art.cover(r).fallback}})()")
        ok('3 cover: image inscription #3648 is loaded as the sleeve art',cov['fallback'] is False,cov)
        ch=(await E(S))['chain']
        ok('fast art: the edition wall loads before everything else',ch['artFirst'][:1]==['i3648'],ch['artFirst'])
        ok('fast art: songs with a stored thumbnail use it (index looked up in batches of 60, ~10 KB each) instead of the player page',ch['artThumbs']>=2 and INDEXED and all('?v=v' in u for u in THUMBS) and len(INDEXED)<=3 and max(INDEXED)<=60,(ch['artThumbs'],INDEXED,THUMBS[:2]))
        # wide shot of the wall
        await E("__QA.teleport(5.1,1.5,-Math.PI/2,-0.12)"); await E('__QA.step(.1)'); await page.wait_for_timeout(900)
        await page.screenshot(path=SHOTS+'/shot_editions_wall.png')
        # sign opens the explainer
        await E("__QA.app.ui.openEditions()"); txt=await page.inner_text('#modalBox')
        ok('2 the explainer says how editions differ (artist, numbered, limited, artist price, paid straight to them)',all(k in txt for k in ['Released by the artist','Numbered and limited','Paid straight to the artist','Test Pressing · First Edition · Vinyl'])
           and not any(w in txt.lower() for w in ['on-chain','blockchain','crypto','wallet','passkey']),txt[:300])
        await page.screenshot(path=SHOTS+'/shot_editions_explainer.png')
        await page.click('#modalBox button[data-m="close"]')
        await page.mouse.move(640,400); await page.wait_for_timeout(200)
        # a real click with the centre dot on the sleeve opens it (this is what failed live: a blocking box sat on top)
        hov=await E("(()=>{const it=__QA.app.vinyl.primary['ed_2c9463a0cb64411f'],p=it.piv.position;return (%s)(7.32,p.y+.1,p.z)})()"%AIM)
        await page.mouse.click(640,400)
        await page.wait_for_function("__QA.state().inspect&&__QA.state().inspect.rel==='ed_2c9463a0cb64411f'",timeout=30000); await page.wait_for_timeout(1500)
        ok('5 clicking the sleeve on the wall (centre dot) opens it',hov and hov.startswith('vin:edlane'),hov)
        ok('looking at an edition starts loading its song',(await E(S))['editions']['warmed']==['ed_2c9463a0cb64411f'])
        panel=await page.inner_text('#insp'); short=SELLER[:5]+'…'+SELLER[-4:]
        ok('3 the sleeve shows title, edition name and format, kind, price, sold / left and who released it',all(k in panel for k in ['Test Pressing · First Edition · Vinyl','Single','Free','0 of 3 sold','3 left','edition of 3','Released by '+short]),panel[:500])
        ok('3 no crate button on an edition; a Buy button instead',('Add to Crate' not in panel) and ('Buy · Free' in panel))
        await page.screenshot(path=SHOTS+'/shot_editions_test_pressing.png')
        await page.click('#insp button[data-a="buy"]'); op=await E("window.__opened||[]")
        args=await E("window.__openArgs"); href=await E("location.href")
        ok('5 Buy opens the radio order page for that release in a new tab, and the shop stays open',op==['https://radio.xtrata.xyz/radio?release=2c9463a0cb64411f&buy=1&return=shop'] and args==['_blank',None] and href.startswith(PAGE),(op,args,href))
        # the shelf tag is a Buy button too
        await E("__QA.app.inspector.close()"); await page.wait_for_function("__QA.state().mode==='room'&&!__QA.state().inspect",timeout=30000)
        await E("window.__opened=[]")
        hov=await E("(()=>{const it=__QA.app.vinyl.primary['ed_2c9463a0cb64411f'],p=it.piv.position;return (%s)(7.3,p.y-.07,p.z)})()"%AIM)
        await page.mouse.click(640,400); await page.wait_for_timeout(400); op=await E("window.__opened||[]")
        ok('5 clicking the price tag under it opens the order page straight away',hov=='edtag:ed_2c9463a0cb64411f' and op==['https://radio.xtrata.xyz/radio?release=2c9463a0cb64411f&buy=1&return=shop'],(hov,op))
        # play it: pick up, put it on the turntable, drop the stylus
        await E("(()=>{const V=__QA.app.vinyl,it=V.primary['ed_2c9463a0cb64411f'];__QA.teleport(4.3,-3.45,0,-.35);V.pickUp(it);V.focus()})()")
        await page.wait_for_function("__QA.state().vinyl.phase==='ready'&&__QA.app.focus.t>=1",timeout=30000)
        for c,ph in [("V.placeSleeve()","sleeved"),("V.extract()","loose"),("V.placeOnSpindle()","parked")]:
            await E("(()=>{const V=__QA.app.vinyl;"+c+"})()"); await page.wait_for_function(f"__QA.state().vinyl.phase==='{ph}'",timeout=30000)
        await page.wait_for_function("(async()=>await __QA.app.vinyl.cueTo(1))()",timeout=30000,polling=500)
        await page.wait_for_function("__QA.state().chain.cur===6344&&__QA.state().chain.ready&&!__QA.state().chain.paused&&__QA.state().chain.time>1",timeout=90000)
        st=await E(S); learnt=await E("(()=>{const t=__QA.app.relById['ed_2c9463a0cb64411f'].tracks[0];return [t.seconds,!!t.est]})()")
        ok('6 the edition plays from its song (#6344) on the turntable like any record',st['chain']['cur']==6344 and st['playback']['playing'],st['chain'])
        ok('6 its running length is learnt like any song',learnt[1] is False and 60<learnt[0]<1200,learnt)
        ok('live run: no page errors',not errs,errs[:3]); await b.close()

        # ---------------- 2. phone width ----------------
        b,page,errs=await start(p,[TEST_PRESSING],390,844,True); E=page.evaluate
        await art_done(page)
        await E("__QA.teleport(5.4,1.5,-Math.PI/2,-0.12)"); await E('__QA.step(.1)'); await page.wait_for_timeout(900); await page.screenshot(path=SHOTS+'/shot_editions_wall_phone.png')
        await E("(()=>{const it=__QA.app.vinyl.primary['ed_2c9463a0cb64411f'];__QA.teleport(6.0,it.piv.position.z,-Math.PI/2,-0.25);__QA.app.vinyl.inspect(it)})()"); await page.wait_for_timeout(1800)
        await page.screenshot(path=SHOTS+'/shot_editions_test_pressing_phone.png'); panel=await page.inner_text('#insp')
        ok('phone: the sleeve panel shows the edition and Buy',('Test Pressing · First Edition · Vinyl' in panel) and ('Buy · Free' in panel))
        ok('phone run: no page errors',not errs,errs[:3]); await b.close()

        # ---------------- 3. more editions: CD, priced, paused, sold out; a primary name ----------------
        HIRO_NAME[0]=True
        b,page,errs=await start(p,[TEST_PRESSING]+MORE); E=page.evaluate
        await page.mouse.move(640,400); await page.wait_for_timeout(200)
        st=(await E(S))['editions']
        ok('CD cases and vinyl sleeves share the edition shelves',st['cd']==2 and st['vinyl']==2 and st['unshelved']==0,st)
        await page.wait_for_function("Object.keys(__QA.state().editions.names).length>0",timeout=30000); names=(await E(S))['editions']['names']
        ok('3 the artist shows by primary name when it has one',names.get('SP000000000000000000002Q6VF78')=='edtest.btc' or names.get(SELLER)=='edtest.btc',names)
        await art_done(page)
        await E("__QA.teleport(5.1,1.5,-Math.PI/2,-0.12)"); await E('__QA.step(.1)'); await page.wait_for_timeout(900); await page.screenshot(path=SHOTS+'/shot_editions_wall_full.png')
        async def panel_of(rid):
            await E("(()=>{const a=__QA.app,s=a.stock.primary['%s'];__QA.teleport(s.pos.x-1.3,s.pos.z,-Math.PI/2,-.1);a.stock.extract(s,{autoOpen:true})})()"%rid)
            await page.wait_for_function("__QA.state().inspect&&__QA.state().inspect.open>.99",timeout=30000); t=await page.inner_text('#insp')
            return t
        sharp0=(await E(S))['chain']['artSharp']
        night=await panel_of('ed_0000000000abc001')
        await page.wait_for_function("__QA.state().chain.artSharp>%d"%sharp0,timeout=30000)
        ok('opening a case whose cover came from a thumbnail sharpens it to full size',True)
        ok('3 a priced CD EP: price in STX, counts, notes',all(k in night for k in ['Night Shift · First Edition · CD','EP','2.5 STX','37 of 100 sold','63 left','Released by edtest.btc','Synthwave','Four songs for the late bus.','Mixed by Demo Artist','Buy · 2.5 STX']),night[:600])
        await page.screenshot(path=SHOTS+'/shot_editions_cd_priced.png')
        await E("__QA.app.inspector.playTile(0)"); await page.wait_for_function("__QA.state().chain.cur===2830&&__QA.state().chain.ready",timeout=60000)
        ok('6 a CD edition auditions its first track (content order) like any CD',(await E(S))['chain']['cur']==2830)
        await E("__QA.app.playback.stop();__QA.app.inspector.close()"); await page.wait_for_function("__QA.state().mode==='room'&&!__QA.state().extract&&!__QA.state().inspect",timeout=60000)
        hov=await E("(()=>{const s=__QA.app.stock.primary['ed_0000000000abc002'];return (%s)(7.32,s.pos.y-.135,s.pos.z)})()"%AIM)
        await E("window.__opened=[]"); await page.mouse.click(640,400)
        await page.wait_for_function("__QA.state().inspect&&__QA.state().inspect.rel==='ed_0000000000abc002'",timeout=30000); op=await E("window.__opened")
        ok('4 the tag of a paused edition opens the case instead of buying',hov=='edtag:ed_0000000000abc002' and op==[],(hov,op))
        await E("__QA.app.inspector.close()"); await page.wait_for_function("__QA.state().mode==='room'&&!__QA.state().extract&&!__QA.state().inspect",timeout=60000)
        hov=await E("(()=>{const s=__QA.app.stock.primary['ed_0000000000abc002'];return (%s)(7.32,s.pos.y,s.pos.z)})()"%AIM)
        await page.mouse.click(640,400); await page.wait_for_function("__QA.state().inspect&&__QA.state().inspect.rel==='ed_0000000000abc002'",timeout=30000)
        ok('clicking a CD edition case on the wall (centre dot) pulls it out',hov and hov.startswith('cd:edition'),hov)
        await E("__QA.app.inspector.close()"); await page.wait_for_function("__QA.state().mode==='room'&&!__QA.state().extract&&!__QA.state().inspect",timeout=60000)
        paused=await panel_of('ed_0000000000abc002')
        ok('4 paused: "Not on sale right now", no Buy',('Not on sale right now' in paused) and ('Buy' not in paused),paused[:500])
        await E("__QA.app.inspector.close()"); await page.wait_for_function("__QA.state().mode==='room'&&!__QA.state().extract&&!__QA.state().inspect",timeout=60000)
        await E("(()=>{const it=__QA.app.vinyl.primary['ed_0000000000abc003'];__QA.teleport(6.0,it.piv.position.z,-Math.PI/2,-0.25);__QA.app.vinyl.inspect(it)})()"); await page.wait_for_timeout(1200)
        gone=await page.inner_text('#insp')
        ok('4 sold out (ended): kept as a record with "Sold out", no Buy',('Sold out' in gone) and ('Buy' not in gone) and ('25 of 25 sold' in gone),gone[:500])
        await E("__QA.app.inspector.close()"); await page.wait_for_function("__QA.state().mode==='room'&&!__QA.state().inspect",timeout=60000)
        bought=await E("[__QA.app.editions.buy(__QA.app.relById['ed_0000000000abc002']),__QA.app.editions.buy(__QA.app.relById['ed_0000000000abc003']),(window.__opened||[]).length]")
        ok('4 Buy refuses paused and sold-out editions',bought==[False,False,0],bought)
        await E("__QA.app.ui.openFinder('','editions')"); fr=await page.inner_text('#modalBox')
        ok('finder: an "Artist editions" filter lists every edition with its state',all(k in fr for k in ['Test Pressing','Night Shift','Paused Thing','Gone Already','Not on sale right now','Sold out']),fr[:400])
        await page.click('#modalBox button[data-m="close"]')
        cr=await E("(()=>{__QA.app.shop.toggleCrate(__QA.app.relById['ed_0000000000abc001'],'cd');return __QA.app.shop.crate.length})()")
        ok('editions never go in the crate (no basket yet)',cr==0)
        ok('full run: no page errors',not errs,errs[:3]); await b.close()

        # ---------------- 4. none vs unavailable ----------------
        for eds,want,label in [([],'No artist editions in the shop yet','none listed'),(None,'Artist editions can’t be shown right now','server could not read them')]:
            b,page,errs=await start(p,eds); st=(await page.evaluate(S))['editions']
            ok('empty wall says why: %s'%label,st['notice']==want and st['count']==0,st)
            if eds is None:
                await page.evaluate("__QA.teleport(5.1,1.5,-Math.PI/2,-0.12)"); await page.evaluate('__QA.step(.1)'); await page.wait_for_timeout(700); await page.screenshot(path=SHOTS+'/shot_editions_unavailable.png')
            await b.close()
        print(json.dumps({'passed':sum(R.values()),'total':len(R),'failed':[k for k,v in R.items() if not v]}))
asyncio.run(main())
