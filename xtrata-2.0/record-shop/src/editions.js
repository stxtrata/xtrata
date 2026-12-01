import * as THREE from 'three';
import {fitText,typeName} from './util.js';
import {CD} from './cdstock.js';
import {JK} from './models.js';
import {priceText,editionState,formatName} from './catalog.js';
import {primaryName} from './bns.js';

// Artist editions: a dedicated wall unit on the right-hand wall, apart from the automatic catalogue.
// Each edition is a numbered, limited run an artist released and put in the shop (claude/editions-design.md):
// CD cases and vinyl sleeves stand face-out on three shelves, newest first, each with a shelf tag
// (price, copies left, edition name). The shop only shows editions and sends buyers to the radio's own order page;
// it never numbers copies, takes payments or holds money.
export const ED_UNIT={x:7.93,front:7.325,z0:-.35,z1:3.35};
const CD_ROWS=[1.44,1.82,1.06];            // fill order: eye level first
const PITCH_CD=.27,PITCH_V12=.37,PITCH_V7=.27;
export const buyUrl=(rel,cfg={})=>String(cfg.editionBuyUrl||'https://radio.xtrata.xyz/radio?release={id}&buy=1&return=shop').replace('{id}',encodeURIComponent(rel.edition.release));
export const shortAddr=a=>typeof a==='string'&&a.length>12?a.slice(0,5)+'…'+a.slice(-4):String(a||'unavailable');

export function initEditions(app){
  const {scene,art,mats:M,box,plane}=app,cat=app.catalog,ST=app.stock,V=app.vinyl,cfg=window.XTRATA_SHOP_CONFIG||{};
  const ED={state:cat.editionsState,list:cat.editions||[],cd:[],vinyl:[],unshelved:[],names:{}};app.editions=ED;
  const g=new THREE.Group();scene.add(g);
  const basic=t=>new THREE.MeshBasicMaterial({map:t,toneMapped:false});
  const {x:BX,front:FRONT,z0:Z0,z1:Z1}=ED_UNIT,LEN=Z1-Z0,ZC=(Z0+Z1)/2,RY=-Math.PI/2;

  // ---------- the unit (mirrors the CD wall, in a darker finish with a cyan trim so it reads as its own section) ----------
  const trim=new THREE.MeshStandardMaterial({color:0x58d7e8,emissive:0x2aa9bd,emissiveIntensity:.8,roughness:.4});
  box(g,.04,2.35,LEN,M.dark,BX,1.175,ZC);
  for(const z of [Z0,Z1])box(g,.62,2.35,.06,M.walnut,BX-.295,1.175,z);
  box(g,.66,.06,LEN+.06,M.walnut,BX-.3,2.35,ZC);box(g,.62,.5,LEN-.06,M.dark,BX-.295,.25,ZC);
  box(g,.03,.012,LEN-.06,trim,FRONT-.004,.505,ZC,{cast:false});
  for(const y of CD_ROWS){box(g,.6,.04,LEN-.06,M.walnut,BX-.305,y,ZC);box(g,.012,.016,LEN-.06,trim,FRONT-.004,y+.026,ZC,{cast:false});}
  app.addCollider(FRONT-.02,8,Z0-.05,Z1+.05);app.addOccluder(.3,2.35,LEN,BX-.17,1.175,ZC); // behind the items only: it stops clicks reaching through the unit, never the items' own targets

  const strip=new THREE.MeshBasicMaterial({color:0xcff6ff});box(g,.03,.012,LEN-.2,strip,FRONT-.03,2.06,ZC,{cast:false});
  const lamp=new THREE.PointLight(0xe6f7ff,6,4.2,1.7);lamp.position.set(FRONT-.45,2.15,ZC);scene.add(lamp);
  // header sign: what makes these different, in plain words
  const head=art.neon('ARTIST EDITIONS','Released by the artists · numbered · limited · paid straight to the artists','#58d7e8',1536,170);
  box(g,.03,.28,LEN-.12,M.black,FRONT-.012,2.205,ZC,{cast:false});
  const hp=plane(g,LEN-.16,.26,basic(head),FRONT-.03,2.205,ZC,RY);
  app.addPick(hp,{id:'sign:editions',title:'Artist editions',sub:'Signed, numbered, limited runs',hint:'Click to read how artist editions work',reach:7,click:()=>app.ui.openEditions()});

  // free-standing board at the end of the unit, readable from the middle of the shop
  const board=art.panel(512,400,(x,w,h)=>{x.fillStyle='#0d0b0a';x.fillRect(0,0,w,h);x.strokeStyle='#58d7e8';x.lineWidth=6;x.strokeRect(8,8,w-16,h-16);
    x.textAlign='center';x.fillStyle='#58d7e8';x.font='800 50px system-ui,sans-serif';x.fillText('NEW',w/2,72);x.fillStyle='#f4ead8';x.font='800 46px system-ui,sans-serif';x.fillText('ARTIST EDITIONS',w/2,130);
    x.font='500 27px system-ui,sans-serif';x.fillStyle='#d9cdb8';['Limited runs released by the','artists themselves. Every copy','is numbered. Artists set the','price and are paid directly.'].forEach((l,i)=>x.fillText(l,w/2,188+i*38));
    x.fillStyle='#f2b84b';x.font='700 26px system-ui,sans-serif';x.fillText('Tap to read more ▸',w/2,h-30);});
  const SX=6.95,SZ=Z0-.32;app.cyl(g,.16,.2,.04,M.dark,SX,.02,SZ);app.cyl(g,.014,.014,1.06,M.black,SX,.55,SZ,8);
  const TH=Math.atan2(-1,.55),bt=basic(board);                                           // faces the middle of the shop and the entrance
  box(g,.54,.43,.02,M.black,SX,1.25,SZ,{cast:false}).rotation.y=TH;
  const bp=plane(g,.5,.39,bt,SX+Math.sin(TH)*.012,1.25,SZ+Math.cos(TH)*.012,TH);
  const bpB=plane(g,.5,.39,bt,SX-Math.sin(TH)*.012,1.25,SZ-Math.cos(TH)*.012,TH+Math.PI);
  for(const m of [bp,bpB])app.addPick(m,{id:'sign:editions-board',title:'Artist editions',sub:'What they are',hint:'Click to read how artist editions work',reach:6,click:()=>app.ui.openEditions()});
  app.addCollider(SX-.2,SX+.2,SZ-.2,SZ+.2);

  // ---------- shelf tags (price · copies left · edition) ----------
  function tagFor(rel){const e=rel.edition;return art.panel(320,96,(x,w,h)=>{const s=editionState(e);x.fillStyle=s.can?'#f4ead8':'#2a2522';x.fillRect(0,0,w,h);
    x.fillStyle=s.can?'#0f6f7d':'#f2b84b';x.fillRect(0,0,10,h);x.textAlign='left';x.textBaseline='middle';
    x.fillStyle=s.can?'#17120f':'#f4ead8';x.font='800 30px system-ui,sans-serif';x.fillText(fitText(x,(s.can?priceText(e.price)+' · ':'')+s.text,w-30),22,30);
    x.font='600 21px system-ui,sans-serif';x.fillStyle=s.can?'#4a4038':'#c9bca6';x.fillText(fitText(x,(e.human?'✋ Human made · ':'')+e.name+' · '+formatName(e.format)+' · '+e.sold+' of '+e.size+' sold',w-30),22,70);});}
  const tags=new Map();

  // looking at an edition starts loading its first song, so pressing play (or picking it up) starts at once
  const warmed=new Set();ED.warmed=warmed;
  const warm=rel=>{const c=app.chain;if(warmed.has(rel.id)||!c||!c.enabled)return;warmed.add(rel.id);const t=rel.tracks[0];
    if(rel.edition.format==='cd')c.cue(t.id,t.seconds).catch(()=>{});else c.prefetch(t.id);};
  // ---------- the editions, newest first, face-out on the three shelves (eye level, then below, then the top) ----------
  // CD editions are cases (the stock module's pull-out and case inspector); vinyl editions are sleeves leaning on the
  // shelf (the vinyl module's inspect / pick up / turntable). A 12-inch sleeve is too tall for the top shelf.
  const rows=CD_ROWS.map((y,ri)=>({y,i:ri,items:[],used:0,R:{y0:y+.02,y1:y+.215,slots:[],lipTop:y+.034,ceilY:ri===1?2.06:CD_ROWS.filter(v=>v>y).sort()[0]-.02,front:FRONT,edition:true}}));
  const W=LEN-.14,widthOf=rel=>rel.edition.format==='cd'?PITCH_CD:rel.vinyl===7?PITCH_V7:PITCH_V12;
  for(const rel of ED.list){const w=widthOf(rel),tall=rel.edition.format==='vinyl'&&rel.vinyl!==7;
    const row=rows.find(r=>r.used+w<=W&&!(tall&&r.y===CD_ROWS[1]));if(!row){ED.unshelved.push(rel);continue;}row.items.push(rel);row.used+=w;}
  const lane={id:'edlane',edition:true,items:[],page:0,pages:1,aim:-1,force:-1,forceT:0,label:'ARTIST EDITIONS',j:JK[12],x:FRONT,zFront:Z1};
  for(const row of rows){let z=ZC-row.used/2;                                                // each row centred, newest on the left (−Z is the viewer's left here)
    for(const rel of row.items){const w=widthOf(rel),zc=z+w/2;z+=w;const y=row.y;
      if(rel.edition.format==='cd'){
        const m=new THREE.Mesh(ST.geo(rel),ST.caseMats(rel));m.castShadow=true;g.add(m);
        app.models.stick(rel,m,CD.W/2-.036,CD.H/2-.036,(rel.type==='single'?CD.TS:CD.TA)/2+.0008,.062);   // "human made" sticker
        const s=ST.addSlot({fixture:'edition',kind:'face',own:true,rel,row:row.R,mesh:m,pos:new THREE.Vector3(FRONT+.035+CD.TA/2,y+.02+CD.H/2,zc),rotY:RY,normal:new THREE.Vector3(-1,0,0),z0:zc-w/2,z1:zc+w/2});
        row.R.slots.push(s);ST.primary[rel.id]=s;ED.cd.push(s);ST.place(s,0,false);
        const pm=new THREE.Mesh(new THREE.PlaneGeometry(CD.W+.02,CD.H+.02),M.pick);pm.position.set(FRONT-.03,s.pos.y,zc);pm.rotation.y=RY;g.add(pm);
        app.addPick(pm,{reach:3.3,resolve:()=>{warm(rel);return ST.slotTarget(s);}});
      }else{
        const size=rel.vinyl===7?7:12,j=JK[size];
        const piv=new THREE.Group();piv.rotation.order='YXZ';piv.position.set(FRONT+.1,y+.02,zc);piv.rotation.y=RY;piv.rotation.x=-.14;g.add(piv);
        const m=V.makeJacketMesh(rel,size);m.position.y=j.s/2;piv.add(m);app.models.stick(rel,m,j.s/2-j.s*.13,j.s/2-j.s*.13,j.t/2+.0008,j.s*.2);
        const it={id:'edlane-'+lane.items.length,rel,lane,idx:lane.items.length,pos:lane.items.length,pg:0,out:false,piv,mesh:m,ang:-.14,lift:0,edition:true};
        lane.items.push(it);V.items.push(it);if(!V.primary[rel.id])V.primary[rel.id]=it;ED.vinyl.push(it);
        const pm=new THREE.Mesh(new THREE.PlaneGeometry(j.s+.02,j.s+.02),M.pick);pm.position.set(FRONT-.03,y+.02+j.s/2,zc);pm.rotation.y=RY;g.add(pm);
        app.addPick(pm,{reach:3.3,resolve:()=>{if(it.out)return null;warm(rel);return V.itemTarget(it);}});
      }
      const t=tagFor(rel);tags.set(rel,t);const tp=plane(g,.24,.072,basic(t),FRONT-.03,y-.05,zc,RY);
      app.addPick(tp,{id:'edtag:'+rel.id,get title(){return rel.title+' · '+rel.edition.name;},get sub(){const s=editionState(rel.edition);return s.can?priceText(rel.edition.price)+' · '+s.text:s.text;},
        get hint(){return editionState(rel.edition).can?'Click to buy — opens the order page':'Click to look at it';},reach:3.6,click:()=>{if(!ED.buy(rel,true))app.shop.openRelease(rel);}});}
    row.R.slots.sort((a,b)=>a.z0-b.z0);}

  // ---------- nothing to show: say why, never an empty shelf that looks like "none" by mistake ----------
  if(!ED.list.length){const msg=ED.state==='ok'?['No artist editions in the shop yet','Artists add them from the Masters tab of their player']:['Artist editions can’t be shown right now','Please come back a little later'];
    const c=art.panel(1024,200,(x,w,h)=>{x.fillStyle='#14110f';x.fillRect(0,0,w,h);x.strokeStyle='#58d7e8';x.lineWidth=4;x.strokeRect(6,6,w-12,h-12);x.textAlign='center';x.fillStyle='#f4ead8';x.font='800 52px system-ui,sans-serif';x.fillText(msg[0],w/2,84);x.fillStyle='#9eeaf4';x.font='500 34px system-ui,sans-serif';x.fillText(msg[1],w/2,148);});
    ED.notice=plane(g,1.6,.31,basic(c),FRONT-.01,1.62,ZC,RY);ED.notice.userData.msg=msg[0];}

  // ---------- who released it: primary BNS name of the signing address when it has one ----------
  ED.seller=rel=>{const a=rel.edition.seller;return ED.names[a]||shortAddr(a);};
  let bases=[];try{bases=[cfg.hiroBase||new URL(app.chain&&app.chain.base||'https://xtrata.xyz/i/').origin+'/hiro/mainnet'];}catch(e){}
  if(app.chain&&app.chain.enabled)for(const a of new Set(ED.list.map(r=>r.edition.seller)))primaryName(a,bases).then(n=>{if(n){ED.names[a]=n;app.emit('editions');}}).catch(()=>{});

  ED.buyUrl=rel=>buyUrl(rel,cfg);
  ED.buy=(rel,quiet)=>{const e=rel&&rel.edition,s=editionState(e);if(!s.can){if(!quiet)app.toast(s.text);return false;}
    const url=ED.buyUrl(rel);ED.lastBuy=url;const w=window.open(url,'_blank');if(w){try{w.opener=null;}catch(err){}}else location.href=url; // a blocked pop-up: go there in this tab
    app.toast('Opening the order page for “'+rel.title+'” — your copy is numbered there once it is paid for.');return true;};
  ED.describe=rel=>{const e=rel.edition;return {label:e.label||[rel.title,e.name,formatName(e.format)].join(' · '),kind:typeName(rel.type),price:priceText(e.price),sold:e.sold+' of '+e.size+' sold',left:e.soldOut?'Sold out':e.remaining+' left',state:editionState(e),by:ED.seller(rel)};};
  ED.qa=()=>({warmed:[...warmed],state:ED.state,count:ED.list.length,cd:ED.cd.length,vinyl:ED.vinyl.length,unshelved:ED.unshelved.length,notice:ED.notice?ED.notice.userData.msg:null,names:{...ED.names},lastBuy:ED.lastBuy||null});
  return ED;
}
