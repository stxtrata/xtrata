import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {Cl} from '@stacks/transactions';
import {beforeEach,describe,it,expect} from 'vitest';
const a=simnet.getAccounts(),admin=a.get('deployer')!,alice=a.get('wallet_1')!,bob=a.get('wallet_2')!,carol=a.get('wallet_3')!,dave=a.get('wallet_4')!;
const name='radio-plays-v2-test',V1='xtrata-radio-plays-v1-0',MAINNET='SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X';
const file=(path:string)=>readFileSync(path,'utf8');
const SOURCE=file('../drafts/xtrata-radio-plays-v2.0.clar');
const call=(fn:string,args:any[],sender=bob)=>simnet.callPublicFn(name,fn,args,sender);
const read=(fn:string,args:any[])=>simnet.callReadOnlyFn(name,fn,args,alice).result;
const balance=(who:string)=>simnet.getAssetsMap().get('STX')!.get(who) ?? 0n;
const std=Cl.standardPrincipal;
let n=0;
function mint(core:string,owner:string){
 const data=Buffer.from('song '+(++n)),hash=createHash('sha256').update(Buffer.concat([Buffer.alloc(32),data])).digest();
 expect(simnet.callPublicFn(core,'begin-inscription',[Cl.buffer(hash),Cl.stringAscii('audio/mpeg'),Cl.uint(data.length),Cl.uint(1)],owner).result).toBeOk(Cl.bool(true));
 simnet.callPublicFn(core,'add-chunk-batch',[Cl.buffer(hash),Cl.list([Cl.buffer(data)])],owner);
 return Number((simnet.callPublicFn(core,'seal-inscription',[Cl.buffer(hash),Cl.stringAscii('data:audio/mpeg,'+n)],owner).result as any).value.value);
}
const move=(id:number,from:string,to:any)=>expect(simnet.callPublicFn('xtrata-v3-2-3','transfer',[Cl.uint(id),std(from),typeof to==='string'?std(to):to],from).result).toBeOk(Cl.bool(true));
let s1=0,s2=0; // s1 is alice's song, s2 is carol's
function setup(clarityVersion:3|4){
 // Version 2 adds version 1's count to its own (get-total-all), so version 1 has to be there first, under its real name.
 expect(simnet.deployContract(V1,file('../live/xtrata-radio-plays-v1.0.clar').replaceAll(MAINNET,admin),{clarityVersion:4},admin).result).toBeBool(true);
 expect(simnet.deployContract(name,SOURCE.replaceAll(MAINNET,admin),{clarityVersion},admin).result).toBeBool(true);
 simnet.callPublicFn('xtrata-v3-2-3','set-paused',[Cl.bool(false)],admin);
 s1=mint('xtrata-v3-2-3',alice);s2=mint('xtrata-v3-2-3',carol);
}
type Play=[id:number,core?:number];
const receipt=(k:number)=>Buffer.alloc(16,k);
const many=(count:number,id=s1)=>Array.from({length:count},()=>[id] as Play);
/** The written-out call. `max` is the most the payer signed for; `source` is their label for the settlement. */
const settle=(plays:Play[],k:number,max:number,sender=bob,source=0)=>call('settle',[Cl.list(plays.map(([id,core=3])=>Cl.tuple({core:Cl.uint(core),id:Cl.uint(id)}))),Cl.buffer(receipt(k)),Cl.uint(max),Cl.uint(source)],sender);
/** The packed call: max rate (2) + source (1) + receipt (16) + core (1) and id (4) per play. */
const pack=(plays:Play[],k:number,max:number,source=0)=>Buffer.concat([Buffer.from([max>>8,max&255,source]),receipt(k),...plays.map(([id,core=3])=>{const b=Buffer.alloc(5);b[0]=core;b.writeUInt32BE(id,1);return b;})]);
const packed=(plays:Play[],k:number,max:number,sender=bob,source=0)=>call('settle-packed',[Cl.buffer(pack(plays,k,max,source))],sender);
const settings=(rate:number,batch:number,sender=admin)=>call('set-settings',[Cl.uint(rate),Cl.uint(batch)],sender);
const sum=(paid:number,skipped:number,amount:number)=>Cl.tuple({paid:Cl.uint(paid),skipped:Cl.uint(skipped),amount:Cl.uint(amount)});
const kept=(plays:number,paid:number,skipped:number,amount:number,rate:number,source=0)=>Cl.some(Cl.tuple({plays:Cl.uint(plays),paid:Cl.uint(paid),skipped:Cl.uint(skipped),amount:Cl.uint(amount),rate:Cl.uint(rate),source:Cl.uint(source)}));
const kept1=(k:number,who=bob)=>read('get-receipt',[std(who),Cl.buffer(receipt(k))]);
/** The fields of every event of one kind a call printed, in order. */
const printed=(r:any,event:string):Record<string,any>[]=>r.events.filter((e:any)=>e.event==='print_event').map((e:any)=>e.data.value?.value ?? {}).filter((v:any)=>v.event?.value===event);
const prints=(r:any,event:string)=>printed(r,event).length;
const total=(id:number,core=3)=>read('get-total',[Cl.uint(core),Cl.uint(id)]);
const totalAll=(id:number,core=3)=>read('get-total-all',[Cl.uint(core),Cl.uint(id)]);
const earned=(id:number,core=3)=>read('get-earned',[Cl.uint(core),Cl.uint(id)]);
const played=(who:string)=>read('get-played',[std(who)]);
const payout=(id:number,holder:string)=>read('get-payout',[Cl.uint(3),Cl.uint(id),std(holder)]);
const setPayout=(id:number,to:any,sender:string,core=3)=>call('set-payout',[Cl.uint(core),Cl.uint(id),typeof to==='string'?std(to):to],sender);
const clearPayout=(id:number,sender:string,core=3)=>call('clear-payout',[Cl.uint(core),Cl.uint(id)],sender);
const config=()=>(read('get-config',[]) as any).value.value;
const contractHolds=()=>simnet.getAssetsMap().get('STX')!.get(`${admin}.${name}`) ?? 0n;

describe.each([3,4] as const)('paid plays v2, Clarity %i',(version)=>{
 beforeEach(()=>setup(version));

 it('starts where version 1 is: 50 a play, with the fixed limits and both settings published',()=>{
  const c=config();
  expect(c.version).toBeUint(2);expect(c.rate).toBeUint(50);expect(c.batch).toBeUint(1);
  expect(c['rate-min']).toBeUint(50);expect(c['rate-max']).toBeUint(10000);expect(c['batch-max']).toBeUint(25);
  expect(c.owner).toBePrincipal(admin);expect(c['pending-owner']).toBeNone();
  expect(c['plays-v1']).toBePrincipal(`${admin}.${V1}`);
  const before=balance(bob),owner=balance(alice);
  const r=settle([[s1]],1,50);
  expect(r.result).toBeOk(sum(1,0,50));
  expect(balance(bob)).toBe(before-50n);expect(balance(alice)).toBe(owner+50n);
  expect(total(s1)).toBeUint(1);expect(earned(s1)).toBeUint(50);
  expect(kept1(1)).toEqual(kept(1,1,0,50,50));
  expect(prints(r,'radio-paid-play')).toBe(1);
 });

 it('the owner switches to six plays at 300 each: one transaction pays every holder',()=>{
  expect(settings(300,6).result).toBeOk(Cl.tuple({rate:Cl.uint(300),batch:Cl.uint(6)}));
  expect(config().rate).toBeUint(300);expect(config().batch).toBeUint(6);
  const b=balance(bob),al=balance(alice),ca=balance(carol);
  const r=settle([[s1],[s2],[s1],[s2],[s1],[s2]],1,300);
  expect(r.result).toBeOk(sum(6,0,1800));
  expect(balance(bob)).toBe(b-1800n);expect(balance(alice)).toBe(al+900n);expect(balance(carol)).toBe(ca+900n);
  expect(total(s1)).toBeUint(3);expect(total(s2)).toBeUint(3);
  expect(earned(s1)).toBeUint(900);expect(earned(s2)).toBeUint(900);
  expect(prints(r,'radio-paid-play')).toBe(6);
  expect(settle([[s1]],2,300).result).toBeOk(sum(1,0,300));               // fewer is fine: a listener who stops early still pays
  expect(settle([],3,300).result).toBeErr(Cl.uint(108));                  // none is not a settlement
 });

 it('takes no fee: every microSTX the payer spends reaches a payee, and the contract never holds money',()=>{
  settings(300,6);
  const who=[bob,alice,carol,dave,admin],before=who.map(balance);
  expect(packed([[s1],[s2],[s1],[999999],[s2]],1,300).result).toBeOk(sum(4,1,1200));
  const after=who.map(balance);
  expect(after[0]).toBe(before[0]-1200n);
  expect(after[1]+after[2]).toBe(before[1]+before[2]+1200n);             // the two holders, and nobody else
  expect(after[3]).toBe(before[3]);expect(after[4]).toBe(before[4]);     // the owner of the contract gets nothing
  expect(contractHolds()).toBe(0n);
  // And the source has one transfer in it, to the payee, with nothing that could take or hold a share.
  expect(SOURCE.match(/stx-transfer\?/g)).toHaveLength(1);
  expect(SOURCE).toContain('(try! (stx-transfer? pay tx-sender who))');
  expect(SOURCE).not.toMatch(/as-contract|stx-burn|stx-transfer-memo|ft-transfer|nft-transfer/);
 });

 it('the packed call does exactly what the written-out one does',()=>{
  settings(300,5);
  const b=balance(bob),al=balance(alice),ca=balance(carol);
  const r=packed([[s1],[s2],[s1],[s2],[s1]],1,300);
  expect(r.result).toBeOk(sum(5,0,1500));
  expect(balance(bob)).toBe(b-1500n);expect(balance(alice)).toBe(al+900n);expect(balance(carol)).toBe(ca+600n);
  expect(total(s1)).toBeUint(3);expect(total(s2)).toBeUint(2);
  expect(prints(r,'radio-paid-play')).toBe(5);
  expect(kept1(1)).toEqual(kept(5,5,0,1500,300));
  expect(pack([[s1]],1,300).length).toBe(24);
  expect(pack([[s1],[s2],[s1],[s2],[s1]],1,300).length).toBe(44);
  expect(packed([[s1]],2,300).result).toBeOk(sum(1,0,300));
  // One receipt covers both ways of calling.
  expect(settle([[s1]],1,300).result).toBeErr(Cl.uint(103));
  expect(packed([[s1]],2,300).result).toBeErr(Cl.uint(103));
  // The two ways print the same events, field for field.
  const one=settle([[s1],[s2]],3,300),two=packed([[s1],[s2]],4,300);
  const strip=(r:any)=>printed(r,'radio-paid-play').map(({receipt:_r,total:_t,...rest})=>rest);
  expect(strip(two)).toEqual(strip(one));
 });

 it('ten plays, and the full twenty-five, in one transaction either way',()=>{
  expect(settings(500,10).result.type).toBe('ok');
  const b=balance(bob),al=balance(alice);
  expect(settle(many(10),1,500).result).toBeOk(sum(10,0,5000));
  const ten=pack(many(10),2,500);
  expect(ten.length).toBe(69);
  expect(call('settle-packed',[Cl.buffer(ten)]).result).toBeOk(sum(10,0,5000));
  expect(settle(many(25),3,500).result).toBeOk(sum(25,0,12500));
  const most=pack(many(25),4,500);
  expect(most.length).toBe(144);
  const r=call('settle-packed',[Cl.buffer(most)]);
  expect(r.result).toBeOk(sum(25,0,12500));
  expect(prints(r,'radio-paid-play')).toBe(25);
  expect(balance(bob)).toBe(b-35000n);expect(balance(alice)).toBe(al+35000n);
  expect(total(s1)).toBeUint(70);expect(played(bob)).toBeUint(70);
  expect(kept1(4)).toEqual(kept(25,25,0,12500,500));
 });

 it('the batch setting is advice to players, never a rule: ten plays settle after it is lowered to 5',()=>{
  settings(300,10);
  const signed=pack(many(10),1,300);                                     // signed while the setting was ten
  expect(settings(300,5).result.type).toBe('ok');
  expect(call('settle-packed',[Cl.buffer(signed)]).result).toBeOk(sum(10,0,3000));
  expect(settle(many(10),2,300).result).toBeOk(sum(10,0,3000));
  settings(300,1);
  expect(packed(many(25),3,300).result).toBeOk(sum(25,0,7500));          // only the fixed 25 is enforced
 });

 it('twenty-six plays are refused, either way, and nothing is paid',()=>{
  settings(300,25);
  const b=balance(bob);
  // The fixed limit is the size of the argument itself ((list 25 ..), (buff 144)), so an over-long one is refused
  // before the contract's code runs: there is no error code to read, and no u108. The simulation throws.
  expect(()=>settle(many(26),1,300)).toThrow(/settle/);
  expect(()=>packed(many(26),1,300)).toThrow(/settle-packed/);
  expect(pack(many(26),1,300).length).toBe(149);
  expect(SOURCE).toContain('(define-public (settle (plays (list 25 {core: uint, id: uint}))');
  expect(SOURCE).toContain('(define-public (settle-packed (data (buff 144)))');
  expect(balance(bob)).toBe(b);expect(total(s1)).toBeUint(0);expect(played(bob)).toBeUint(0);
  expect(kept1(1)).toBeNone();
  expect(packed(many(25),1,300).result).toBeOk(sum(25,0,7500));          // the receipt was never used
 });

 it('the payer signs a maximum: a rate cut still settles (at the lower rate), a rise above the maximum does not',()=>{
  settings(300,6);
  const b=balance(bob),al=balance(alice);
  const signed=pack([[s1],[s1]],1,300);                                  // signed at a maximum of 300
  expect(settings(200,6).result.type).toBe('ok');                        // the owner cuts the rate
  expect(call('settle-packed',[Cl.buffer(signed)]).result).toBeOk(sum(2,0,400));
  expect(settle([[s1],[s1]],2,300).result).toBeOk(sum(2,0,400));
  expect(balance(bob)).toBe(b-800n);expect(balance(alice)).toBe(al+800n);
  expect(kept1(1)).toEqual(kept(2,2,0,400,200));                         // the receipt keeps the rate that was paid
  expect(settle([[s1]],3,10000).result).toBeOk(sum(1,0,200));            // a generous maximum never pays more than the current rate
  expect(settle([[s1]],4,200).result).toBeOk(sum(1,0,200));              // exactly the current rate is enough
  expect(settings(400,6).result.type).toBe('ok');                        // the owner raises it above what was signed
  const mid=balance(bob);
  expect(settle([[s1],[s1]],5,300).result).toBeErr(Cl.uint(107));
  expect(packed([[s1],[s1]],5,300).result).toBeErr(Cl.uint(107));
  expect(settle([[s1]],5,399).result).toBeErr(Cl.uint(107));
  expect(balance(bob)).toBe(mid);
  expect(kept1(5)).toBeNone();
  expect(packed([[s1],[s1]],5,400).result).toBeOk(sum(2,0,800));         // the same receipt, once the payer agrees to 400
 });

 it('only the owner changes settings, only inside the fixed limits, and only by calling directly',()=>{
  expect(settings(300,5,bob).result).toBeErr(Cl.uint(110));
  expect(settings(49,5).result).toBeErr(Cl.uint(111));
  expect(settings(10001,5).result).toBeErr(Cl.uint(111));
  expect(settings(300,0).result).toBeErr(Cl.uint(112));
  expect(settings(300,26).result).toBeErr(Cl.uint(112));
  expect(config().rate).toBeUint(50);expect(config().batch).toBeUint(1);  // a refused change changes nothing
  expect(settings(50,1).result.type).toBe('ok');expect(settings(10000,25).result.type).toBe('ok');
  expect(settle([[s1]],1,10000).result).toBeOk(sum(1,0,10000));          // the top of the range pays in full
  expect(prints(settings(400,5),'radio-plays-settings')).toBe(1);
  const proxy=`(define-public (go) (contract-call? .${name} set-settings u9999 u1))
(define-public (hand (to principal)) (contract-call? .${name} set-owner to))
(define-public (take) (contract-call? .${name} accept-owner))`;
  expect(simnet.deployContract('owner-proxy',proxy,{clarityVersion:version},admin).result).toBeBool(true);
  expect(simnet.callPublicFn('owner-proxy','go',[],admin).result).toBeErr(Cl.uint(100));
  expect(simnet.callPublicFn('owner-proxy','hand',[std(bob)],admin).result).toBeErr(Cl.uint(100));
  expect(config().rate).toBeUint(400);expect(config()['pending-owner']).toBeNone();
 });

 it('the owner does not change until the new owner accepts',()=>{
  expect(call('set-owner',[std(carol)],bob).result).toBeErr(Cl.uint(110));
  const proposed=call('set-owner',[std(carol)],admin);
  expect(proposed.result).toBeOk(std(carol));
  expect(prints(proposed,'radio-plays-owner-proposed')).toBe(1);
  expect(config().owner).toBePrincipal(admin);                           // nothing has changed yet
  expect(config()['pending-owner']).toBeSome(std(carol));
  expect(settings(300,6).result.type).toBe('ok');                        // the owner still runs the settings
  expect(settings(300,6,carol).result).toBeErr(Cl.uint(110));            // and the proposed owner does not, yet
  expect(call('accept-owner',[],bob).result).toBeErr(Cl.uint(116));      // nobody else can take it
  // A mistyped address is no disaster: the owner proposes again and the first proposal is gone.
  expect(call('set-owner',[std(dave)],admin).result).toBeOk(std(dave));
  expect(call('accept-owner',[],carol).result).toBeErr(Cl.uint(116));
  expect(call('set-owner',[std(carol)],admin).result).toBeOk(std(carol));
  expect(call('accept-owner',[],dave).result).toBeErr(Cl.uint(116));
  simnet.deployContract('owner-proxy',`(define-public (take) (contract-call? .${name} accept-owner))`,{clarityVersion:version},admin);
  expect(simnet.callPublicFn('owner-proxy','take',[],carol).result).toBeErr(Cl.uint(100));
  expect(config().owner).toBePrincipal(admin);
  const accepted=call('accept-owner',[],carol);
  expect(accepted.result).toBeOk(std(carol));
  expect(printed(accepted,'radio-plays-owner')[0].previous).toBePrincipal(admin);
  expect(config().owner).toBePrincipal(carol);expect(config()['pending-owner']).toBeNone();
  expect(settings(300,5).result).toBeErr(Cl.uint(110));                  // the old owner is out
  expect(call('set-owner',[std(admin)],admin).result).toBeErr(Cl.uint(110));
  expect(call('accept-owner',[],carol).result).toBeErr(Cl.uint(116));    // an acceptance works once
  expect(settings(300,5,carol).result.type).toBe('ok');
 });

 it('a receipt works once, per payer, and a refused settlement leaves nothing behind',()=>{
  settings(300,5);
  const b=balance(bob);
  expect(settle([[s1],[s1]],1,300).result).toBeOk(sum(2,0,600));
  expect(settle([[s1]],1,300).result).toBeErr(Cl.uint(103));
  expect(packed([[s1]],1,300).result).toBeErr(Cl.uint(103));
  expect(balance(bob)).toBe(b-600n);
  expect(settle([[s1]],1,300,carol).result.type).toBe('ok');   // receipts are per payer
  expect(settle([[s1],[s1,4]],2,300).result).toBeErr(Cl.uint(101)); // an unknown core aborts the lot: the first play is not paid
  expect(balance(bob)).toBe(b-600n);
  expect(kept1(2)).toBeNone();
  expect(settle([[s1]],2,300).result.type).toBe('ok');         // so the receipt is still free to use
 });

 it('a play that cannot be paid is reported and skipped; the rest of the settlement still pays',()=>{
  settings(300,5);
  const mine=mint('xtrata-v3-2-3',bob);                       // the listener holds this one
  const held=mint('xtrata-v3-2-3',alice);                     // this one goes into a contract
  move(held,alice,Cl.contractPrincipal(admin,name));
  const b=balance(bob),al=balance(alice),ca=balance(carol);
  for (const [way,k] of [[settle,1],[packed,2]] as const){
   const r=way([[s1],[mine],[999999],[held],[s2]],k,300);
   expect(r.result).toBeOk(sum(2,3,600));
   const skipped=printed(r,'radio-play-skipped');
   expect(skipped.map((e)=>[Number(e.n.value),Number(e.why.value)])).toEqual([[1,105],[2,104],[3,106]]);
   expect(printed(r,'radio-paid-play').map((e)=>Number(e.n.value))).toEqual([0,4]); // each play keeps its place in the settlement
   expect(kept1(k)).toEqual(kept(5,2,3,600,300));
  }
  expect(balance(bob)).toBe(b-1200n);expect(balance(alice)).toBe(al+600n);expect(balance(carol)).toBe(ca+600n);
  expect(total(mine)).toBeUint(0);expect(total(held)).toBeUint(0);
  expect(settle([[mine]],3,300).result).toBeOk(sum(0,1,0));    // all skipped is still a clean result
  expect(kept1(3)).toEqual(kept(1,0,1,0,300));
  expect(contractHolds()).toBe(0n);                            // the contract never holds money
 });

 it('a payout address equal to the payer is skipped (113) and the rest of the settlement still pays',()=>{
  settings(300,6);
  // carol points her song at bob. If bob were the house wallet, the transfer to itself would fail and take the
  // whole house settlement with it: so the play is skipped before any transfer is tried.
  expect(setPayout(s2,bob,carol).result).toBeOk(std(bob));
  const b=balance(bob),al=balance(alice),ca=balance(carol);
  for (const [way,k] of [[settle,1],[packed,2]] as const){
   const r=way([[s1],[s2],[s1]],k,300);
   expect(r.result).toBeOk(sum(2,1,600));
   const skipped=printed(r,'radio-play-skipped');
   expect(skipped).toHaveLength(1);
   expect(skipped[0].why).toBeUint(113);expect(skipped[0].n).toBeUint(1);expect(skipped[0].id).toBeUint(s2);
  }
  expect(balance(bob)).toBe(b-1200n);expect(balance(alice)).toBe(al+1200n);expect(balance(carol)).toBe(ca);
  expect(total(s2)).toBeUint(0);expect(earned(s2)).toBeUint(0);expect(played(bob)).toBeUint(4);
  // Anyone else's plays of that song pay the payout address as carol asked.
  expect(settle([[s2]],1,300,dave).result).toBeOk(sum(1,0,300));
  expect(balance(bob)).toBe(b-900n);expect(balance(carol)).toBe(ca);
 });

 it('a payout entry stops applying after a transfer, applies again if the song returns, and stays gone once cleared',()=>{
  settings(300,6);
  const set=setPayout(s1,dave,alice);
  expect(set.result).toBeOk(std(dave));
  const told=printed(set,'radio-payout-set')[0];
  expect(told.holder).toBePrincipal(alice);expect(told.payout).toBePrincipal(dave);expect(told.id).toBeUint(s1);expect(told.core).toBeUint(3);
  expect(payout(s1,alice)).toBeSome(std(dave));
  let k=0;
  /** One play of s1 by bob: who got the 300? */
  const paid=()=>{const was=[alice,carol,dave].map(balance);const r=packed([[s1]],++k,300);expect(r.result).toBeOk(sum(1,0,300));return {r,got:[alice,carol,dave].map((w,i)=>Number(balance(w)-was[i]))};};
  const first=paid();
  expect(first.got).toEqual([0,0,300]);                                  // the payout address, not the holder
  const event=printed(first.r,'radio-paid-play')[0];
  expect(event.recipient).toBePrincipal(dave);expect(event.holder).toBePrincipal(alice); // both are in the event: who was paid, and whose song it was
  move(s1,alice,carol);                                                  // the song moves
  expect(paid().got).toEqual([0,300,0]);                                 // alice's entry no longer matches: the new holder is paid
  expect(payout(s1,alice)).toBeSome(std(dave));                          // it was not cleaned up, it just stopped applying
  expect(clearPayout(s1,alice).result).toBeErr(Cl.uint(115));            // and only the current holder can touch an entry
  move(s1,carol,alice);                                                  // the song returns
  expect(paid().got).toEqual([0,0,300]);                                 // the old entry applies again (the known quirk)
  const cleared=clearPayout(s1,alice);
  expect(cleared.result).toBeOk(Cl.bool(true));
  expect(printed(cleared,'radio-payout-cleared')[0].holder).toBePrincipal(alice);
  expect(payout(s1,alice)).toBeNone();
  expect(paid().got).toEqual([300,0,0]);
  move(s1,alice,carol);move(s1,carol,alice);                             // away and back once more
  expect(paid().got).toEqual([300,0,0]);                                 // it stays gone
  expect(clearPayout(s1,alice).result).toBeOk(Cl.bool(false));           // clearing nothing is harmless
  expect(total(s1)).toBeUint(5);expect(earned(s1)).toBeUint(1500);       // the song's count never cared who was paid
  // A new holder sets their own.
  move(s1,alice,carol);
  expect(setPayout(s1,bob,carol).result).toBeOk(std(bob));
  expect(settle([[s1]],1,300,dave).result).toBeOk(sum(1,0,300));
  expect(payout(s1,carol)).toBeSome(std(bob));
 });

 it('a non-holder cannot set a payout address, and neither can a holder acting through another contract',()=>{
  expect(setPayout(s1,bob,bob).result).toBeErr(Cl.uint(115));            // bob does not hold s1
  expect(setPayout(s1,carol,carol).result).toBeErr(Cl.uint(115));        // nor does carol, who holds another song
  expect(setPayout(s1,admin,admin).result).toBeErr(Cl.uint(115));        // the contract's owner has no say either
  expect(clearPayout(s1,bob).result).toBeErr(Cl.uint(115));
  expect(setPayout(999999,alice,alice).result).toBeErr(Cl.uint(115));    // no such song
  expect(setPayout(s1,alice,alice,7).result).toBeErr(Cl.uint(115));      // no such core
  const proxy=`(define-public (point (id uint) (to principal)) (contract-call? .${name} set-payout u3 id to))
(define-public (unpoint (id uint)) (contract-call? .${name} clear-payout u3 id))`;
  expect(simnet.deployContract('payout-proxy',proxy,{clarityVersion:version},admin).result).toBeBool(true);
  expect(simnet.callPublicFn('payout-proxy','point',[Cl.uint(s1),std(bob)],alice).result).toBeErr(Cl.uint(100));
  expect(payout(s1,alice)).toBeNone();
  expect(setPayout(s1,dave,alice).result).toBeOk(std(dave));             // the holder, directly, can
  expect(simnet.callPublicFn('payout-proxy','unpoint',[Cl.uint(s1)],alice).result).toBeErr(Cl.uint(100));
  expect(payout(s1,alice)).toBeSome(std(dave));
  settings(300,6);
  const al=balance(alice),da=balance(dave);
  expect(settle([[s1]],1,300).result).toBeOk(sum(1,0,300));
  expect(balance(alice)).toBe(al);expect(balance(dave)).toBe(da+300n);
 });

 it('a contract holder with no payout address is skipped (106); one that sets its own is paid there',()=>{
  settings(300,6);
  // A contract that holds songs and can speak for itself. Clarity 3's way of doing that, which a Clarity 4 contract cannot use.
  const vault=`(define-public (point (id uint) (to principal)) (as-contract (contract-call? .${name} set-payout u3 id to)))
(define-public (unpoint (id uint)) (as-contract (contract-call? .${name} clear-payout u3 id)))`;
  expect(simnet.deployContract('song-vault',vault,{clarityVersion:3},admin).result).toBeBool(true);
  const held=mint('xtrata-v3-2-3',alice),home=Cl.contractPrincipal(admin,'song-vault');
  move(held,alice,home);
  const vaultHolds=()=>simnet.getAssetsMap().get('STX')!.get(`${admin}.song-vault`) ?? 0n;
  const b=balance(bob),al=balance(alice),da=balance(dave);
  for (const [way,k] of [[settle,1],[packed,2]] as const){
   const r=way([[held],[s1]],k,300);
   expect(r.result).toBeOk(sum(1,1,300));
   expect(printed(r,'radio-play-skipped')[0].why).toBeUint(106);
  }
  expect(total(held)).toBeUint(0);expect(vaultHolds()).toBe(0n);         // nothing was paid into the contract
  expect(setPayout(held,dave,alice).result).toBeErr(Cl.uint(115));       // the wallet that put it there no longer holds it
  expect(simnet.callPublicFn('song-vault','point',[Cl.uint(held),std(dave)],bob).result).toBeOk(std(dave));
  const r=packed([[held],[s1]],3,300);
  expect(r.result).toBeOk(sum(2,0,600));
  expect(printed(r,'radio-paid-play')[0].recipient).toBePrincipal(dave);
  expect(printed(r,'radio-paid-play')[0].holder).toBePrincipal(`${admin}.song-vault`);
  expect(printed(r,'radio-paid-play')[1].holder).toBePrincipal(alice);expect(printed(r,'radio-paid-play')[1].recipient).toBePrincipal(alice); // with no payout address the two are the same
  expect(balance(dave)).toBe(da+300n);expect(vaultHolds()).toBe(0n);
  expect(simnet.callPublicFn('song-vault','unpoint',[Cl.uint(held)],bob).result).toBeOk(Cl.bool(true));
  expect(settle([[held]],4,300).result).toBeOk(sum(0,1,0));              // and it is skipped again
  // A contract may also name itself, and is then paid like any other payout address.
  expect(simnet.callPublicFn('song-vault','point',[Cl.uint(held),home],bob).result).toBeOk(home);
  expect(settle([[held]],5,300).result).toBeOk(sum(1,0,300));
  expect(vaultHolds()).toBe(300n);
  expect(balance(bob)).toBe(b-1500n);expect(balance(alice)).toBe(al+900n);
  expect(contractHolds()).toBe(0n);
  // A Clarity 4 contract speaks for itself another way (as-contract?), and that works just the same.
  expect(simnet.deployContract('song-vault-4',`(define-public (point (id uint) (to principal)) (as-contract? () (try! (contract-call? .${name} set-payout u3 id to))))`,{clarityVersion:4},admin).result).toBeBool(true);
  const newer=mint('xtrata-v3-2-3',alice);
  move(newer,alice,Cl.contractPrincipal(admin,'song-vault-4'));
  expect(settle([[newer]],6,300).result).toBeOk(sum(0,1,0));
  expect(simnet.callPublicFn('song-vault-4','point',[Cl.uint(newer),std(dave)],bob).result).toBeOk(std(dave));
  expect(settle([[newer]],7,300).result).toBeOk(sum(1,0,300));
  expect(balance(dave)).toBe(da+600n);
 });

 it('the same song several times in one settlement is paid each time and counted each time',()=>{
  settings(300,6);
  const b=balance(bob),al=balance(alice),ca=balance(carol);
  for (const [way,k] of [[settle,1],[packed,2]] as const){
   const before=Number((total(s1) as any).value);
   const r=way([[s1],[s1],[s2],[s1],[s1]],k,300);
   expect(r.result).toBeOk(sum(5,0,1500));
   const events=printed(r,'radio-paid-play');
   expect(events.map((e)=>Number(e.n.value))).toEqual([0,1,2,3,4]);
   expect(events.filter((e)=>Number(e.id.value)===s1).map((e)=>Number(e.total.value))).toEqual([1,2,3,4].map((x)=>before+x)); // a running count, one step a play
  }
  expect(balance(bob)).toBe(b-3000n);expect(balance(alice)).toBe(al+2400n);expect(balance(carol)).toBe(ca+600n);
  expect(total(s1)).toBeUint(8);expect(earned(s1)).toBeUint(2400);
  expect(total(s2)).toBeUint(2);expect(earned(s2)).toBeUint(600);
  expect(played(bob)).toBeUint(10);
 });

 it('the payer running out of money part-way aborts everything and leaves the receipt unused',()=>{
  settings(300,6);
  const poor='ST000000000000000000002AMW42H';
  simnet.transferSTX(700,poor,bob);                                      // enough for two plays, not three
  const al=balance(alice),ca=balance(carol);
  for (const way of [settle,packed]){
   const r=way([[s1],[s2],[s1]],1,300,poor);
   expect(r.result).toBeErr(Cl.uint(1));                                 // the network's own "not enough money"
   expect(balance(poor)).toBe(700n);expect(balance(alice)).toBe(al);expect(balance(carol)).toBe(ca); // the two plays it could afford were not paid either
   expect(total(s1)).toBeUint(0);expect(total(s2)).toBeUint(0);expect(earned(s1)).toBeUint(0);
   expect(played(poor)).toBeUint(0);
   expect(read('get-receipt',[std(poor),Cl.buffer(receipt(1))])).toBeNone();
  }
  simnet.transferSTX(200,poor,bob);                                      // a top-up
  expect(packed([[s1],[s2],[s1]],1,300,poor).result).toBeOk(sum(3,0,900)); // the very same plays, the same receipt
  expect(balance(poor)).toBe(0n);expect(balance(alice)).toBe(al+600n);expect(balance(carol)).toBe(ca+300n);
  expect(played(poor)).toBeUint(3);
 });

 it('the source tag appears in every event and on the receipt',()=>{
  settings(300,6);
  const mine=mint('xtrata-v3-2-3',bob);
  const plain=packed([[s1]],1,300);
  expect(printed(plain,'radio-paid-play')[0].source).toBeUint(0);        // a listener, unless the payer says otherwise
  const house=packed([[s1],[mine],[s2]],2,300,bob,1);
  expect(house.result).toBeOk(sum(2,1,600));
  expect(printed(house,'radio-paid-play').map((e)=>Number(e.source.value))).toEqual([1,1]);
  expect(printed(house,'radio-play-skipped').map((e)=>Number(e.source.value))).toEqual([1]);
  expect(kept1(2)).toEqual(kept(3,2,1,600,300,1));
  expect(pack([[s1]],2,300,1)[2]).toBe(1);                               // the third byte of the packed data
  const artist=settle([[s1],[s2]],3,300,bob,2);
  expect(printed(artist,'radio-paid-play').map((e)=>Number(e.source.value))).toEqual([2,2]);
  expect(kept1(3)).toEqual(kept(2,2,0,600,300,2));
  // The tag is one byte and the contract reads nothing into it: a reserved value is carried as given.
  expect(printed(packed([[s1]],4,300,bob,255),'radio-paid-play')[0].source).toBeUint(255);
  expect(settle([[s1]],5,300,bob,255).result).toBeOk(sum(1,0,300));
  expect(settle([[s1]],6,300,bob,256).result).toBeErr(Cl.uint(114));     // more than a byte cannot be said the packed way either
  // It is a label, not proof: house plays are told apart by the payer's address, which is in the same event.
  expect(printed(house,'radio-paid-play')[0].payer).toBePrincipal(bob);
 });

 it('get-played and get-total-all add up, including with version 1 plays present',()=>{
  settings(300,6);
  const v1=(id:number,k:number,sender:string,core=3)=>simnet.callPublicFn(V1,'play',[Cl.uint(core),Cl.uint(id),Cl.buffer(receipt(k))],sender);
  expect(totalAll(s1)).toBeUint(0);expect(played(bob)).toBeUint(0);
  expect(v1(s1,1,bob).result.type).toBe('ok');expect(v1(s1,2,bob).result.type).toBe('ok');expect(v1(s2,3,dave).result.type).toBe('ok');
  expect(total(s1)).toBeUint(0);expect(totalAll(s1)).toBeUint(2);expect(totalAll(s2)).toBeUint(1); // version 1's plays, read through version 2
  expect(played(bob)).toBeUint(0);                                       // get-played is this contract's plays only
  const mine=mint('xtrata-v3-2-3',bob);
  expect(packed([[s1],[s1],[mine],[s1]],1,300).result).toBeOk(sum(3,1,900));
  expect(settle([[s1],[s2]],1,300,dave).result).toBeOk(sum(2,0,600));
  expect(total(s1)).toBeUint(4);expect(totalAll(s1)).toBeUint(6);
  expect(total(s2)).toBeUint(1);expect(totalAll(s2)).toBeUint(2);
  expect(played(bob)).toBeUint(3);                                       // paid plays: the skipped one is not counted
  expect(played(dave)).toBeUint(2);expect(played(alice)).toBeUint(0);
  expect(settle([[mine]],2,300).result).toBeOk(sum(0,1,0));              // nothing paid, nothing added
  expect(played(bob)).toBeUint(3);
  expect(packed([[s2],[s2]],3,300).result).toBeOk(sum(2,0,600));
  expect(played(bob)).toBeUint(5);expect(totalAll(s2)).toBeUint(4);
  expect(v1(s1,9,carol).result.type).toBe('ok');                         // version 1 keeps counting while both are live
  expect(totalAll(s1)).toBeUint(7);
  expect(totalAll(mine)).toBeUint(0);expect(totalAll(999999)).toBeUint(0);
  expect(totalAll(s1,2)).toBeUint(0);                                    // the same id in another core is another song
 });

 it('pays whoever holds the song when the settlement lands',()=>{
  settings(300,5);
  move(s1,alice,carol);
  const al=balance(alice),ca=balance(carol);
  expect(packed([[s1],[s1]],1,300).result).toBeOk(sum(2,0,600));
  expect(balance(alice)).toBe(al);expect(balance(carol)).toBe(ca+600n);
 });

 it('rejects malformed input and a call made through another contract',()=>{
  settings(300,5);
  const b=balance(bob);
  expect(call('settle',[Cl.list([Cl.tuple({core:Cl.uint(3),id:Cl.uint(s1)})]),Cl.buffer(Buffer.alloc(15,1)),Cl.uint(300),Cl.uint(0)]).result).toBeErr(Cl.uint(102));
  const good=pack([[s1],[s1]],1,300);
  expect(good.length).toBe(29);
  for (const bad of [good.subarray(0,28),good.subarray(0,25),good.subarray(0,23),good.subarray(0,18),good.subarray(0,5),Buffer.alloc(0)]) expect(call('settle-packed',[Cl.buffer(bad)]).result).toBeErr(Cl.uint(109));
  expect(call('settle-packed',[Cl.buffer(good.subarray(0,19))]).result).toBeErr(Cl.uint(108)); // a whole header and no plays
  expect(packed([[s1],[s1,7]],1,300).result).toBeErr(Cl.uint(101));
  expect(packed([[s1],[s1,0]],1,300).result).toBeErr(Cl.uint(101));
  const proxy=`(define-public (go (data (buff 144))) (contract-call? .${name} settle-packed data))
(define-public (go2 (plays (list 25 {core: uint, id: uint})) (receipt (buff 16)) (rate uint)) (contract-call? .${name} settle plays receipt rate u0))`;
  expect(simnet.deployContract('plays-proxy-'+version,proxy,{clarityVersion:version},admin).result).toBeBool(true);
  expect(simnet.callPublicFn('plays-proxy-'+version,'go',[Cl.buffer(good)],bob).result).toBeErr(Cl.uint(100));
  expect(simnet.callPublicFn('plays-proxy-'+version,'go2',[Cl.list([Cl.tuple({core:Cl.uint(3),id:Cl.uint(s1)})]),Cl.buffer(receipt(1)),Cl.uint(300)],bob).result).toBeErr(Cl.uint(100));
  expect(balance(bob)).toBe(b);
  expect(kept1(1)).toBeNone();
 });

 it.each([[1,'xtrata-v1-1-1'],[2,'xtrata-v2-1-0']] as const)('settles songs in legacy core %i, either way',(selector,core)=>{
  settings(300,5);
  simnet.callPublicFn(core,'set-paused',[Cl.bool(false)],admin);
  const legacy=mint(core,alice);
  const al=balance(alice),da=balance(dave);
  expect(settle([[legacy,selector],[s1]],1,300).result).toBeOk(sum(2,0,600));
  expect(packed([[legacy,selector],[s1]],2,300).result).toBeOk(sum(2,0,600));
  expect(balance(alice)).toBe(al+1200n);
  expect(total(legacy,selector)).toBeUint(2);
  // A payout address belongs to one song in one core.
  expect(setPayout(legacy,dave,alice,selector).result).toBeOk(std(dave));
  expect(packed([[legacy,selector],[s1]],3,300).result).toBeOk(sum(2,0,600));
  expect(balance(dave)).toBe(da+300n);expect(balance(alice)).toBe(al+1500n);
 });
});
