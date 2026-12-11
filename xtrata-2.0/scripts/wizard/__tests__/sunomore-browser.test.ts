import { it, expect } from 'vitest';
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { installSunoFunding, sha256 } from '../suno-funding.mjs';

// The same check as suno-browser.test.ts, on SUNO More simplified (/sunomore/): a single song and a list both go
// through the local funding bridge with the hashes of the exact players, and the browser wallet is never touched.
it.runIf(process.env.XTRATA_BROWSER_TESTS==='1')('real simplified Suno page routes single and list deposits through the local bridge, never the extension',async()=>{
  const browser=await chromium.launch({headless:true, channel:process.env.PLAYWRIGHT_CHANNEL || 'chrome'});
  try {
    const page=await browser.newPage();
    const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
    const address='SP3JB6BCKV14CG25NF017CR7KRVSM8RAGHB52DWHX';
    const deposit='SP350M055TC2KYXHC2DTD616XB3FNT0YZHS3XDXVQ';
    const url='https://suno-harness.test/sunomore/';
    const html=readFileSync(new URL('../../../xtrata-agent-one/wizard/sunomore.html',import.meta.url),'utf8');
    await page.route('**/*',route=>route.fulfill({status:200,contentType:route.request().url()===url?'text/html':'application/javascript',body:route.request().url()===url?html:''}));
    const payments:any[]=[];
    await installSunoFunding(page,{url,address,fund:async request=>{payments.push(request);throw new Error('SIMULATION: no deposit sent');}});
    await page.addInitScript(({deposit})=>{
      const w=window as any;
      w.extensionCalls=0;
      w.XtrataWallet={getAddress:()=>{w.extensionCalls++;return 'PERSONAL';},connect:()=>{w.extensionCalls++;},pay:()=>{w.extensionCalls++;}};
      w.XAO_AGENT_BUILD='2026-09-11';
      let job:any=null;
      w.XtrataAgent={health:async()=>({net:'mainnet',mock:false}),listJobs:async()=>[],
        estimate:async()=>({requiredUstx:'100000'}),estimateBatch:async()=>({requiredUstx:'100000'}),
        createJob:async(payload:any)=>{w.lastPayload={user:payload.user,expectedFunder:payload.expectedFunder,origin:payload.origin,items:payload.items?payload.items.length:0};
          job={...w.lastPayload,jobId:'job-ui-test',status:'AWAITING_DEPOSIT',depositAddress:deposit,requiredUstx:'100000'};return job;},
        getJob:async()=>({job,status:{funded:false}})};
      const result=()=>({playerFile:new File(['<html>test song</html>'],'song.html',{type:'text/html'}),html:'<html>test song</html>',title:'Test song',artist:'Disposable wizard',lyrics:'Test lyrics',hasCover:true,hasTitle:true,hasArtist:true,hasLyrics:true});
      w.buildXtrataAudioPlayerHtml=()=>'';
      w.XtrataSuno={probe:async()=>result(),build:async()=>result()};
    },{deposit});
    await page.goto(url);
    await page.locator('#picker').setInputFiles({name:'song.mp3',mimeType:'audio/mpeg',buffer:Buffer.from('fixture')});
    const ready=()=>page.waitForFunction(()=>{const b=document.querySelector('#foot [data-act=begin]') as HTMLButtonElement|null;return !!b&&!b.disabled;});
    await ready();
    // A child player cannot invoke the local funding capability. "Play it" opens the real preview frame.
    await page.locator('[data-act=preview]').click();
    await page.waitForSelector('#sheet iframe.player');
    const child=page.frames().find(f=>f!==page.mainFrame());
    if(!child) throw new Error('Expected the real preview iframe');
    const asked={recipient:deposit,amount:'100000',network:'mainnet',jobId:'job-ui-test',expectedFunder:address,user:address,playerHashes:[sha256('<html>test song</html>')]};
    await expect(child.evaluate(request=>(window as any).__xtrataWizardPay(request),asked)).rejects.toThrow();
    expect(payments).toEqual([]);
    await page.locator('#sheet [data-act=close]').click();
    // One song: Continue makes the job, and the harness is asked to fund it at once.
    await page.locator('#foot [data-act=begin]').click();
    await page.waitForFunction(()=>document.querySelector('#foot')?.textContent?.includes('SIMULATION'));
    expect(payments).toEqual([expect.objectContaining({recipient:deposit,expectedFunder:address,user:address,playerHashes:[sha256('<html>test song</html>')]})]);
    expect(await page.evaluate(()=>(window as any).lastPayload)).toEqual({user:address,expectedFunder:address,origin:'suno',items:0});
    expect(await page.evaluate(()=>(window as any).extensionCalls)).toBe(0);
    // A list: two prepared players, one payment, both hashes.
    await page.evaluate(()=>{
      // @ts-ignore: classic-script state belongs to the real page
      startOver(); S.list=true; S.est={requiredUstx:'100000'};
      // @ts-ignore
      S.songs=[0,1].map(()=>({file:new File(['x'],'song.mp3'),p:{},r:{playerFile:new File(['<html>test song</html>'],'song.html',{type:'text/html'}),title:'Song',artist:'A',hasCover:true},e:null,cover:undefined,state:'ready',err:'',needs:[],draft:null,asked:false}));
      // @ts-ignore
      render();
    });
    await ready();
    await page.locator('#foot [data-act=begin]').click();
    for(let i=0;i<50&&payments.length<2;i++) await page.waitForTimeout(100);
    expect(payments.length).toBe(2);
    expect(payments[1].playerHashes).toEqual([sha256('<html>test song</html>'),sha256('<html>test song</html>')]);
    expect(await page.evaluate(()=>(window as any).lastPayload)).toEqual({user:address,expectedFunder:address,origin:'suno',items:2});
    // Disconnecting goes through the harness too, never the extension.
    await page.locator('#walletBtn').click();
    await page.locator('#sheet [data-act=disconnect]').click();
    expect(await page.evaluate(()=>(window as any).XtrataWizardFunding.getAddress())).toBe(null);
    expect(await page.evaluate(()=>(window as any).extensionCalls)).toBe(0);
    expect(errors).toEqual([]);
  } finally {await browser.close();}
},30000);
