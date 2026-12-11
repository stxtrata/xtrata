import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {Cl} from '@stacks/transactions';
import {beforeEach,describe,it,expect} from 'vitest';
const a=simnet.getAccounts(),admin=a.get('deployer')!,alice=a.get('wallet_1')!,bob=a.get('wallet_2')!,carol=a.get('wallet_3')!,dave=a.get('wallet_4')!,eve=a.get('wallet_5')!;
const name='radio-plays-v2-test',v1='xtrata-radio-plays-v1-0',core3='xtrata-v3-2-3';
const P=(who:string)=>who.includes('.')?Cl.contractPrincipal(who.split('.')[0],who.split('.')[1]):Cl.standardPrincipal(who);
const call=(fn:string,args:any[],sender=bob)=>simnet.callPublicFn(name,fn,args,sender);
const read=(fn:string,args:any[])=>simnet.callReadOnlyFn(name,fn,args,alice).result;
const balance=(who:string)=>simnet.getAssetsMap().get('STX')!.get(who) ?? 0n;
let n=0;
function mint(core:string,owner:string){
 const data=Buffer.from('song '+(++n)),hash=createHash('sha256').update(Buffer.concat([Buffer.alloc(32),data])).digest();
 expect(simnet.callPublicFn(core,'begin-inscription',[Cl.buffer(hash),Cl.stringAscii('audio/mpeg'),Cl.uint(data.length),Cl.uint(1)],owner).result).toBeOk(Cl.bool(true));
 simnet.callPublicFn(core,'add-chunk-batch',[Cl.buffer(hash),Cl.list([Cl.buffer(data)])],owner);
 return Number((simnet.callPublicFn(core,'seal-inscription',[Cl.buffer(hash),Cl.stringAscii('data:audio/mpeg,'+n)],owner).result as any).value.value);
}
let s1=0,s2=0; // s1 is alice's song, s2 is carol's
function setup(clarityVersion:3|4){
 const source=(file:string)=>readFileSync(file,'utf8').replaceAll('SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X',admin);
 // Version 1 stands in under its mainnet name (and its mainnet Clarity version), so get-total-all has something to add.
 expect(simnet.deployContract(v1,source('../live/xtrata-radio-plays-v1.0.clar'),{clarityVersion:4},admin).result).toBeBool(true);
 expect(simnet.deployContract(name,source('../drafts/xtrata-radio-plays-v2.0.clar'),{clarityVersion},admin).result).toBeBool(true);
 simnet.callPublicFn(core3,'set-paused',[Cl.bool(false)],admin);
 s1=mint(core3,alice);s2=mint(core3,carol);
}
type Play=[id:number,core?:number];
const receipt=(k:number)=>Buffer.alloc(16,k);
const many=(count:number,id:number)=>Array.from({length:count},()=>[id] as Play);
/** The written-out call. `max` is the most per play the payer signs for; `source` is the label they declare. */
const settle=(plays:Play[],k:number,max:number,sender=bob,source=0)=>call('settle',[Cl.list(plays.map(([id,core=3])=>Cl.tuple({core:Cl.uint(core),id:Cl.uint(id)}))),Cl.buffer(receipt(k)),Cl.uint(max),Cl.uint(source)],sender);
/** The packed call: max rate (2) + source (1) + receipt (16) + core (1) and id (4) per play. */
const pack=(plays:Play[],k:number,max:number,source=0)=>Buffer.concat([Buffer.from([max>>8,max&255,source]),receipt(k),...plays.map(([id,core=3])=>{const b=Buffer.alloc(5);b[0]=core;b.writeUInt32BE(id,1);return b;})]);
const packed=(plays:Play[],k:number,max:number,sender=bob,source=0)=>call('settle-packed',[Cl.buffer(pack(plays,k,max,source))],sender);
const settings=(rate:number,batch:number,sender=admin)=>call('set-settings',[Cl.uint(rate),Cl.uint(batch)],sender);
const sum=(paid:number,skipped:number,amount:number)=>Cl.tuple({paid:Cl.uint(paid),skipped:Cl.uint(skipped),amount:Cl.uint(amount)});
const kept=(plays:number,paid:number,skipped:number,amount:number,rate:number,source=0)=>Cl.some(Cl.tuple({plays:Cl.uint(plays),paid:Cl.uint(paid),skipped:Cl.uint(skipped),amount:Cl.uint(amount),rate:Cl.uint(rate),source:Cl.uint(source)}));
const receiptOf=(who:string,k:number)=>read('get-receipt',[Cl.standardPrincipal(who),Cl.buffer(receipt(k))]);
/** The fields of every event of one kind a call printed, in order. */
const events=(r:any,event:string):any[]=>r.events.filter((e:any)=>e.event==='print_event').map((e:any)=>e.data.value).filter((v:any)=>v?.type==='tuple'&&v.value.event?.value===event).map((v:any)=>v.value);
const prints=(r:any,event:string)=>events(r,event).length;
const total=(id:number,core=3)=>read('get-total',[Cl.uint(core),Cl.uint(id)]);
const totalAll=(id:number,core=3)=>read('get-total-all',[Cl.uint(core),Cl.uint(id)]);
const earned=(id:number,core=3)=>read('get-earned',[Cl.uint(core),Cl.uint(id)]);
const played=(who:string)=>read('get-played',[P(who)]);
const transfer=(id:number,from:string,to:string,core=core3)=>expect(simnet.callPublicFn(core,'transfer',[Cl.uint(id),P(from),P(to)],from).result).toBeOk(Cl.bool(true));
const setPayout=(id:number,to:string,sender:string,core=3)=>call('set-payout',[Cl.uint(core),Cl.uint(id),P(to)],sender);
const clearPayout=(id:number,sender:string,core=3)=>call('clear-payout',[Cl.uint(core),Cl.uint(id)],sender);
const payoutOf=(id:number,holder:string,core=3)=>read('get-payout',[Cl.uint(core),Cl.uint(id),P(holder)]);
/** Who a play of this song would pay if `payer` settled it now, as the contract itself answers. */
const payee=(id:number,payer=bob,core=3)=>read('get-payee',[Cl.uint(core),Cl.uint(id),P(payer)]);
const pays=(holder:string|null,recipient:string|null,why=0)=>Cl.tuple({holder:holder?Cl.some(P(holder)):Cl.none(),recipient:recipient?Cl.some(P(recipient)):Cl.none(),why:Cl.uint(why)});
/** A contract that passes every call straight on: what a wallet tricked into calling some other contract looks like. */
const proxyFor=(version:3|4)=>{
 const id='plays-proxy-'+version;
 const source=`(define-public (go (data (buff 144))) (contract-call? .${name} settle-packed data))
(define-public (go2 (plays (list 25 {core: uint, id: uint})) (receipt (buff 16)) (max-rate uint) (source uint)) (contract-call? .${name} settle plays receipt max-rate source))
(define-public (point (core uint) (id uint) (to principal)) (contract-call? .${name} set-payout core id to))
(define-public (unpoint (core uint) (id uint)) (contract-call? .${name} clear-payout core id))
(define-public (tune (rate uint) (batch uint)) (contract-call? .${name} set-settings rate batch))
(define-public (hand (to principal)) (contract-call? .${name} set-owner to))
(define-public (take) (contract-call? .${name} accept-owner))`;
 expect(simnet.deployContract(id,source,{clarityVersion:version},admin).result).toBeBool(true);
 return (fn:string,args:any[],sender:string)=>simnet.callPublicFn(id,fn,args,sender).result;
};

describe.each([3,4] as const)('paid plays v2, Clarity %i',(version)=>{
 beforeEach(()=>setup(version));

 it('starts at version 1\'s price, 50 a play, and publishes its settings and fixed limits',()=>{
  expect(read('get-config',[])).toBeOk(Cl.tuple({version:Cl.uint(2),rate:Cl.uint(50),batch:Cl.uint(1),owner:P(admin),'proposed-owner':Cl.none(),
   'rate-min':Cl.uint(50),'rate-max':Cl.uint(10000),'batch-max':Cl.uint(25),'receipt-bytes':Cl.uint(16),
   'core-1':P(`${admin}.xtrata-v1-1-1`),'core-2':P(`${admin}.xtrata-v2-1-0`),'core-3':P(`${admin}.${core3}`),'plays-v1':P(`${admin}.${v1}`)}));
  const before=balance(bob),owner=balance(alice);
  const r=settle([[s1]],1,50);
  expect(r.result).toBeOk(sum(1,0,50));
  expect(balance(bob)).toBe(before-50n);expect(balance(alice)).toBe(owner+50n);
  expect(total(s1)).toBeUint(1);expect(earned(s1)).toBeUint(50);
  expect(receiptOf(bob,1)).toEqual(kept(1,1,0,50,50));
  expect(prints(r,'radio-paid-play')).toBe(1);
 });

 it('the first live setting, six plays a transaction at 300 each: one transaction pays every holder, and nobody else',()=>{
  expect(settings(300,6).result).toBeOk(Cl.tuple({rate:Cl.uint(300),batch:Cl.uint(6)}));
  const b=balance(bob),al=balance(alice),ca=balance(carol),ad=balance(admin);
  const r=settle([[s1],[s2],[s1],[s2],[s1],[s2]],1,300);
  expect(r.result).toBeOk(sum(6,0,1800));
  expect(balance(bob)).toBe(b-1800n);expect(balance(alice)).toBe(al+900n);expect(balance(carol)).toBe(ca+900n);
  expect(balance(admin)).toBe(ad);                                         // no fee: the owner gets nothing
  expect(balance(`${admin}.${name}`)).toBe(0n);                            // and the contract never holds money
  expect(total(s1)).toBeUint(3);expect(total(s2)).toBeUint(3);
  expect(earned(s1)).toBeUint(900);expect(earned(s2)).toBeUint(900);
  expect(prints(r,'radio-paid-play')).toBe(6);
  expect(settle([[s1]],2,300).result).toBeOk(sum(1,0,300));               // fewer than six is fine: a listener who stops early still pays
  expect(settle([],3,300).result).toBeErr(Cl.uint(108));                   // none is not a settlement
 });

 it('takes no fee: every microSTX the payer spends reaches a payee, the owner gets nothing and the contract holds nothing',()=>{
  settings(300,6);
  expect(setPayout(s2,dave,carol).result).toBeOk(P(dave));                 // s1 pays its holder (alice), s2 pays a payout address (dave)
  const at=`${admin}.${name}`,everyone=[bob,alice,dave,carol,eve,admin,at],before=everyone.map(balance);
  const runs=[packed([[s1],[s2],[s1],[999999],[s2]],1,300),settle([[s2],[s1]],2,300)];
  expect(runs[0].result).toBeOk(sum(4,1,1200));expect(runs[1].result).toBeOk(sum(2,0,600));
  const [payer,holder,payout,pointedAway,bystander,owner,contract]=everyone.map((who,i)=>balance(who)-before[i]);
  expect(payer).toBe(-1800n);
  expect(holder).toBe(900n);expect(payout).toBe(900n);
  expect(holder+payout).toBe(-payer);                                      // all of it reached a payee: nothing went anywhere else
  expect(pointedAway).toBe(0n);expect(bystander).toBe(0n);
  expect(owner).toBe(0n);                                                  // the contract's owner gets nothing
  expect(contract).toBe(0n);expect(balance(at)).toBe(0n);                  // and the contract holds nothing
  // Every movement of money in both transactions is one whole rate, straight from the payer.
  const moved=runs.flatMap((r)=>r.events.filter((e:any)=>e.event==='stx_transfer_event').map((e:any)=>e.data));
  expect(moved).toHaveLength(6);
  for (const m of moved){expect(m.sender).toBe(bob);expect(BigInt(m.amount)).toBe(300n);expect([alice,dave]).toContain(m.recipient);}
  // And the code has exactly one transfer in it, the whole rate to the payee, with nothing else that could take or hold money.
  const code=readFileSync('../drafts/xtrata-radio-plays-v2.0.clar','utf8').split('\n').map((line)=>line.replace(/;;.*$/,'')).join('\n');
  expect(code.match(/stx-transfer\?/g)).toHaveLength(1);
  expect(code).toContain('(try! (stx-transfer? pay tx-sender who))');
  expect(code).not.toMatch(/as-contract|stx-burn|stx-transfer-memo|ft-transfer|ft-mint|ft-burn|nft-transfer|nft-mint|nft-burn|define-fungible-token|define-non-fungible-token/);
  // It calls other contracts only to read (who holds a song, version 1's count): a read-only function cannot move money.
  const calling=code.split(/\n(?=\(define-)/).filter((form)=>form.includes('contract-call?'));
  expect(calling).toHaveLength(2);
  for (const form of calling) expect(form.startsWith('(define-read-only')).toBe(true);
 });

 it('the packed call does exactly what the written-out one does',()=>{
  settings(300,6);
  const b=balance(bob),al=balance(alice),ca=balance(carol);
  const r=packed([[s1],[s2],[s1],[s2],[s1]],1,300);
  expect(r.result).toBeOk(sum(5,0,1500));
  expect(balance(bob)).toBe(b-1500n);expect(balance(alice)).toBe(al+900n);expect(balance(carol)).toBe(ca+600n);
  expect(total(s1)).toBeUint(3);expect(total(s2)).toBeUint(2);
  expect(prints(r,'radio-paid-play')).toBe(5);
  expect(receiptOf(bob,1)).toEqual(kept(5,5,0,1500,300));
  expect(pack([[s1]],1,300).length).toBe(24);
  expect(pack([[s1],[s2],[s1],[s2],[s1]],1,300).length).toBe(44);
  expect(packed([[s1]],2,300).result).toBeOk(sum(1,0,300));
  // One receipt covers both ways of calling.
  expect(settle([[s1]],1,300).result).toBeErr(Cl.uint(103));
  expect(packed([[s1]],2,300).result).toBeErr(Cl.uint(103));
 });

 it('the packed call and the written-out call print the same events, field for field',()=>{
  settings(300,6);
  const mine=mint(core3,bob);                                              // a play that is skipped, so both kinds of event are compared
  expect(setPayout(s2,dave,carol).result).toBeOk(P(dave));                 // and one where the recipient is not the holder
  const plays:Play[]=[[s1],[mine],[s2],[s1]];
  const written=settle(plays,1,300,bob,2),inPacked=packed(plays,2,300,bob,2);
  expect(written.result).toBeOk(sum(3,1,900));expect(inPacked.result).toEqual(written.result);
  const all=(r:any):Record<string,any>[]=>r.events.filter((e:any)=>e.event==='print_event').map((e:any)=>e.data.value.value);
  // Two fields are bound to differ: each settlement has its own receipt, and the song's running total has moved on.
  const comparable=(r:any)=>all(r).map(({receipt:_receipt,total:_total,...rest})=>rest);
  expect(comparable(inPacked)).toEqual(comparable(written));
  expect(all(written).map((e)=>e.event.value)).toEqual(['radio-paid-play','radio-play-skipped','radio-paid-play','radio-paid-play']);
  expect(all(inPacked).map((e)=>e.receipt)).toEqual(plays.map(()=>Cl.buffer(receipt(2))));
  expect(events(written,'radio-paid-play').map((e)=>e.total)).toEqual([1,1,2].map((t)=>Cl.uint(t)));
  expect(events(inPacked,'radio-paid-play').map((e)=>e.total)).toEqual([3,2,4].map((t)=>Cl.uint(t)));
  // The fields themselves, which the readers will rely on.
  for (const r of [written,inPacked]){
   expect(Object.keys(events(r,'radio-paid-play')[0]).sort()).toEqual(['amount','core','event','holder','id','n','payer','receipt','recipient','source','total','version']);
   expect(Object.keys(events(r,'radio-play-skipped')[0]).sort()).toEqual(['core','event','id','n','payer','receipt','source','version','why']);
  }
 });

 it('twenty-five plays at 10,000 each in one transaction, either way: the fixed limits',()=>{
  expect(settings(10000,25).result.type).toBe('ok');
  const b=balance(bob),al=balance(alice);
  expect(settle(many(25,s1),1,10000).result).toBeOk(sum(25,0,250000));
  const data=pack(many(25,s1),2,10000);
  expect(data.length).toBe(144);
  expect(call('settle-packed',[Cl.buffer(data)]).result).toBeOk(sum(25,0,250000));
  expect(balance(bob)).toBe(b-500000n);expect(balance(alice)).toBe(al+500000n);
  expect(total(s1)).toBeUint(50);
 });

 it('ten plays settle after batch is lowered to 5, because batch is published and not enforced; 26 plays are refused',()=>{
  settings(300,10);
  settings(300,5);                                                         // lowered while a player still holds ten owed plays
  const b=balance(bob),al=balance(alice);
  expect(settle(many(10,s1),1,300).result).toBeOk(sum(10,0,3000));
  expect(packed(many(10,s1),2,300).result).toBeOk(sum(10,0,3000));
  settings(300,1);
  expect(packed(many(25,s1),3,300).result).toBeOk(sum(25,0,7500));         // the fixed 25 is the only size rule
  expect(balance(bob)).toBe(b-13500n);expect(balance(alice)).toBe(al+13500n);
  // 26 cannot even be handed to the contract: the list and the packed data are sized for 25, so the network
  // refuses the call before any of the contract's own checks run.
  expect(()=>settle(many(26,s1),4,300)).toThrow();
  expect(()=>packed(many(26,s1),5,300)).toThrow();
  expect(pack(many(26,s1),5,300).length).toBe(149);
  expect(balance(bob)).toBe(b-13500n);
  expect(receiptOf(bob,4)).toBeNone();expect(receiptOf(bob,5)).toBeNone();
  expect(total(s1)).toBeUint(45);
 });

 it('a settlement succeeds after a rate cut, at the new lower rate, and fails after a rise above the signed maximum',()=>{
  settings(300,6);
  const b=balance(bob),al=balance(alice);
  settings(200,6);                                                         // a cut after the payer signed for up to 300
  expect(settle([[s1],[s1]],1,300).result).toBeOk(sum(2,0,400));           // pays the current rate, not the signed maximum
  expect(packed([[s1],[s1]],2,300).result).toBeOk(sum(2,0,400));
  expect(receiptOf(bob,1)).toEqual(kept(2,2,0,400,200));
  expect(balance(bob)).toBe(b-800n);expect(balance(alice)).toBe(al+800n);
  settings(500,6);                                                         // a rise above what the payer signed
  expect(settle([[s1],[s1]],3,300).result).toBeErr(Cl.uint(107));
  expect(packed([[s1],[s1]],3,300).result).toBeErr(Cl.uint(107));
  expect(packed([[s1],[s1]],3,499).result).toBeErr(Cl.uint(107));
  expect(balance(bob)).toBe(b-800n);
  expect(receiptOf(bob,3)).toBeNone();                                     // nothing recorded: the receipt is still free
  expect(packed([[s1],[s1]],3,500).result).toBeOk(sum(2,0,1000));          // once the payer agrees to the new rate
  expect(receiptOf(bob,3)).toEqual(kept(2,2,0,1000,500));
 });

 it('only the owner changes settings, only inside the fixed limits, and only by calling directly',()=>{
  expect(settings(300,5,bob).result).toBeErr(Cl.uint(110));
  expect(settings(49,5).result).toBeErr(Cl.uint(111));
  expect(settings(10001,5).result).toBeErr(Cl.uint(111));
  expect(settings(300,0).result).toBeErr(Cl.uint(112));
  expect(settings(300,26).result).toBeErr(Cl.uint(112));
  expect(settings(50,1).result.type).toBe('ok');expect(settings(10000,25).result.type).toBe('ok');
  expect(prints(settings(400,5),'radio-plays-settings')).toBe(1);
  expect(proxyFor(version)('tune',[Cl.uint(300),Cl.uint(6)],admin)).toBeErr(Cl.uint(100)); // the owner, through another contract
  expect(read('get-config',[])).toBeOk(expect.objectContaining({value:expect.objectContaining({rate:Cl.uint(400),batch:Cl.uint(5)})}));
 });

 it('the owner does not change until the new owner accepts',()=>{
  const owner=()=>(read('get-config',[]) as any).value.value.owner,proposed=()=>(read('get-config',[]) as any).value.value['proposed-owner'];
  const via=proxyFor(version);
  expect(call('set-owner',[P(carol)],bob).result).toBeErr(Cl.uint(110));    // only the owner proposes
  expect(via('hand',[P(bob)],admin)).toBeErr(Cl.uint(100));                 // and never through another contract
  expect(call('accept-owner',[],carol).result).toBeErr(Cl.uint(115));       // nothing proposed yet
  const r=call('set-owner',[P(carol)],admin);
  expect(r.result).toBeOk(P(carol));
  expect(prints(r,'radio-plays-owner-proposed')).toBe(1);expect(prints(r,'radio-plays-owner')).toBe(0);
  expect(owner()).toEqual(P(admin));expect(proposed()).toEqual(Cl.some(P(carol)));
  expect(settings(300,6,carol).result).toBeErr(Cl.uint(110));               // proposed is not owner
  expect(settings(300,6).result.type).toBe('ok');                           // the old owner still is
  expect(call('accept-owner',[],bob).result).toBeErr(Cl.uint(115));         // only the proposed address can accept
  expect(via('take',[],carol)).toBeErr(Cl.uint(100));
  // A mistyped address is put right by proposing again: the first proposal is dropped.
  expect(call('set-owner',[P(dave)],admin).result).toBeOk(P(dave));
  expect(call('accept-owner',[],carol).result).toBeErr(Cl.uint(115));
  expect(call('set-owner',[P(admin)],admin).result).toBeOk(P(admin));       // proposing yourself withdraws it
  expect(proposed()).toEqual(Cl.none());
  expect(call('accept-owner',[],dave).result).toBeErr(Cl.uint(115));
  expect(owner()).toEqual(P(admin));
  call('set-owner',[P(carol)],admin);
  const taken=call('accept-owner',[],carol);
  expect(taken.result).toBeOk(P(carol));
  expect(events(taken,'radio-plays-owner')).toEqual([expect.objectContaining({owner:P(carol),previous:P(admin)})]); // the event names both ends of the handover
  expect(owner()).toEqual(P(carol));expect(proposed()).toEqual(Cl.none());
  expect(settings(300,5).result).toBeErr(Cl.uint(110));                     // the old owner is out
  expect(call('set-owner',[P(admin)],admin).result).toBeErr(Cl.uint(110));
  expect(settings(300,5,carol).result.type).toBe('ok');
  expect(call('accept-owner',[],carol).result).toBeErr(Cl.uint(115));       // an acceptance works once
  // A second handover: the previous owner named is whoever held it last, not whoever deployed the contract.
  expect(call('set-owner',[P(dave)],carol).result).toBeOk(P(dave));
  expect(events(call('accept-owner',[],dave),'radio-plays-owner')).toEqual([expect.objectContaining({owner:P(dave),previous:P(carol)})]);
  expect(owner()).toEqual(P(dave));
 });

 it('a receipt works once, per payer, and a refused settlement leaves nothing behind',()=>{
  settings(300,6);
  const b=balance(bob);
  expect(settle([[s1],[s1]],1,300).result).toBeOk(sum(2,0,600));
  expect(settle([[s1]],1,300).result).toBeErr(Cl.uint(103));
  expect(packed([[s1]],1,300).result).toBeErr(Cl.uint(103));
  expect(balance(bob)).toBe(b-600n);
  expect(settle([[s1]],1,300,carol).result.type).toBe('ok');   // receipts are per payer
  expect(settle([[s1],[s1,4]],2,300).result).toBeErr(Cl.uint(101)); // an unknown core aborts the lot: the first play is not paid
  expect(balance(bob)).toBe(b-600n);
  expect(receiptOf(bob,2)).toBeNone();
  expect(settle([[s1]],2,300).result.type).toBe('ok');         // so the receipt is still free to use
 });

 it('a play that cannot be paid is reported and skipped; the rest of the settlement still pays',()=>{
  settings(300,6);
  const mine=mint(core3,bob);                                 // the payer holds this one (u105)
  const held=mint(core3,alice);                               // this one goes into a contract that has set no payout address (u106)
  transfer(held,alice,`${admin}.${name}`);
  const b=balance(bob),al=balance(alice),ca=balance(carol);
  expect(payee(s1)).toEqual(pays(alice,alice));
  expect(payee(mine)).toEqual(pays(bob,null,105));
  expect(payee(999999)).toEqual(pays(null,null,104));
  expect(payee(held)).toEqual(pays(`${admin}.${name}`,null,106));
  for (const [way,k] of [[settle,1],[packed,2]] as const){
   const r=way([[s1],[mine],[999999],[held],[s2]],k,300);
   expect(r.result).toBeOk(sum(2,3,600));
   expect(events(r,'radio-play-skipped').map((e)=>[e.n,e.why])).toEqual([[Cl.uint(1),Cl.uint(105)],[Cl.uint(2),Cl.uint(104)],[Cl.uint(3),Cl.uint(106)]]);
   expect(events(r,'radio-paid-play').map((e)=>e.n)).toEqual([Cl.uint(0),Cl.uint(4)]);
   expect(receiptOf(bob,k)).toEqual(kept(5,2,3,600,300));
  }
  expect(balance(bob)).toBe(b-1200n);expect(balance(alice)).toBe(al+600n);expect(balance(carol)).toBe(ca+600n);
  expect(total(mine)).toBeUint(0);expect(total(held)).toBeUint(0);
  expect(settle([[mine]],3,300).result).toBeOk(sum(0,1,0));    // all skipped is still a clean result
  expect(balance(`${admin}.${name}`)).toBe(0n);                // the contract never holds money
 });

 it('pays whoever holds the song when the settlement lands',()=>{
  settings(300,6);
  transfer(s1,alice,carol);
  const al=balance(alice),ca=balance(carol);
  expect(packed([[s1],[s1]],1,300).result).toBeOk(sum(2,0,600));
  expect(balance(alice)).toBe(al);expect(balance(carol)).toBe(ca+600n);
 });

 it('the same song several times in one settlement is paid each time and counted each time',()=>{
  settings(300,6);
  const b=balance(bob),al=balance(alice),ca=balance(carol);
  for (const [way,k,from] of [[settle,1,0],[packed,2,4]] as const){
   const r=way([[s1],[s1],[s1],[s2],[s1]],k,300);
   expect(r.result).toBeOk(sum(5,0,1500));
   const paid=events(r,'radio-paid-play');
   expect(paid.map((e)=>e.n)).toEqual([0,1,2,3,4].map((i)=>Cl.uint(i)));            // five separate plays, each with its own place
   expect(paid.filter((e)=>e.id.value===BigInt(s1)).map((e)=>e.total)).toEqual([1,2,3,4].map((i)=>Cl.uint(from+i))); // and its own count
   expect(r.events.filter((e:any)=>e.event==='stx_transfer_event').length).toBe(5);   // and its own payment
  }
  expect(balance(bob)).toBe(b-3000n);expect(balance(alice)).toBe(al+2400n);expect(balance(carol)).toBe(ca+600n);
  expect(total(s1)).toBeUint(8);expect(earned(s1)).toBeUint(2400);
  expect(total(s2)).toBeUint(2);expect(played(bob)).toBeUint(10);
 });

 it('a payout address stops applying after a transfer, applies again if the song returns, and stays gone once cleared',()=>{
  settings(300,6);
  let k=0;
  /** One play of s1 by bob: who got the 300? */
  const paidTo=(who:string,way=packed)=>{const before=balance(who);expect(way([[s1]],++k,300).result).toBeOk(sum(1,0,300));expect(balance(who)).toBe(before+300n);};
  const set=setPayout(s1,dave,alice);
  expect(set.result).toBeOk(P(dave));
  expect(events(set,'radio-payout-set')).toEqual([expect.objectContaining({core:Cl.uint(3),id:Cl.uint(s1),holder:P(alice),payout:P(dave)})]);
  expect(payoutOf(s1,alice)).toBeSome(P(dave));
  expect(payee(s1)).toEqual(pays(alice,dave));
  const al=balance(alice);
  const first=packed([[s1]],++k,300),da=balance(dave);
  expect(events(first,'radio-paid-play')).toEqual([expect.objectContaining({holder:P(alice),recipient:P(dave),amount:Cl.uint(300)})]); // the event names both
  paidTo(dave,settle);
  expect(balance(dave)).toBe(da+300n);expect(balance(alice)).toBe(al);    // the holder's own wallet gets nothing while the address is set
  transfer(s1,alice,carol);                                                // the song moves: alice's entry no longer matches
  expect(payee(s1)).toEqual(pays(carol,carol));
  paidTo(carol);paidTo(carol,settle);
  expect(payoutOf(s1,alice)).toBeSome(P(dave));                            // still on record, with no clean-up, but it pays nobody
  transfer(s1,carol,alice);                                                // it returns: the old entry applies again
  expect(payee(s1)).toEqual(pays(alice,dave));
  paidTo(dave);
  const cleared=clearPayout(s1,alice);
  expect(cleared.result).toBeOk(Cl.bool(true));
  expect(events(cleared,'radio-payout-cleared')).toEqual([expect.objectContaining({core:Cl.uint(3),id:Cl.uint(s1),holder:P(alice)})]);
  expect(payoutOf(s1,alice)).toBeNone();
  paidTo(alice);
  transfer(s1,alice,carol);transfer(s1,carol,alice);                       // away and back once more: it stays gone
  expect(payee(s1)).toEqual(pays(alice,alice));
  paidTo(alice);paidTo(alice,settle);
  expect(total(s1)).toBeUint(k);expect(earned(s1)).toBeUint(300*k);        // the song's own count never depended on who was paid
 });

 it('only the holder sets or clears a payout address, and never through another contract',()=>{
  const via=proxyFor(version);
  expect(setPayout(s1,dave,bob).result).toBeErr(Cl.uint(114));             // not the holder
  expect(clearPayout(s1,bob).result).toBeErr(Cl.uint(114));
  expect(setPayout(s1,dave,admin).result).toBeErr(Cl.uint(114));           // not even the contract's owner
  expect(setPayout(999999,dave,alice).result).toBeErr(Cl.uint(104));       // no such song
  expect(setPayout(s1,dave,alice,4).result).toBeErr(Cl.uint(101));         // no such core
  expect(via('point',[Cl.uint(3),Cl.uint(s1),P(dave)],alice)).toBeErr(Cl.uint(100));   // the holder, acting through another contract
  expect(payoutOf(s1,alice)).toBeNone();
  expect(setPayout(s1,dave,alice).result).toBeOk(P(dave));
  expect(via('unpoint',[Cl.uint(3),Cl.uint(s1)],alice)).toBeErr(Cl.uint(100));
  expect(via('point',[Cl.uint(3),Cl.uint(s1),P(bob)],alice)).toBeErr(Cl.uint(100));
  expect(payoutOf(s1,alice)).toBeSome(P(dave));
  transfer(s1,alice,carol);                                                // a former holder can no longer touch it
  expect(setPayout(s1,bob,alice).result).toBeErr(Cl.uint(114));
  expect(clearPayout(s1,alice).result).toBeErr(Cl.uint(114));
  expect(setPayout(s1,eve,carol).result).toBeOk(P(eve));                   // the new holder sets their own
  expect(payoutOf(s1,carol)).toBeSome(P(eve));expect(payoutOf(s1,alice)).toBeSome(P(dave));
  expect(payee(s1)).toEqual(pays(carol,eve));
 });

 it('a payout address equal to the payer is skipped (u113) and the rest of the settlement still pays',()=>{
  settings(300,6);
  expect(setPayout(s1,bob,alice).result).toBeOk(P(bob));                   // alice points her song at the payer: a house wallet, say
  expect(payee(s1)).toEqual(pays(alice,null,113));
  expect(payee(s1,carol)).toEqual(pays(alice,bob));                        // for any other payer it is an ordinary payout address
  const b=balance(bob),al=balance(alice),ca=balance(carol);
  for (const [way,k] of [[settle,1],[packed,2]] as const){
   const r=way([[s1],[s2],[s1]],k,300);
   expect(r.result).toBeOk(sum(1,2,300));
   expect(events(r,'radio-play-skipped').map((e)=>e.why)).toEqual([Cl.uint(113),Cl.uint(113)]);
   expect(receiptOf(bob,k)).toEqual(kept(3,1,2,300,300));
  }
  expect(balance(bob)).toBe(b-600n);expect(balance(carol)).toBe(ca+600n);expect(balance(alice)).toBe(al);
  expect(total(s1)).toBeUint(0);expect(total(s2)).toBeUint(2);
  expect(packed([[s1]],3,300,carol).result).toBeOk(sum(1,0,300));          // another payer's play of the same song reaches the address
  expect(balance(bob)).toBe(b-300n);
 });

 it('a contract that holds a song is skipped (u106) until it sets a payout address itself, written the Clarity 3 way or the Clarity 4 way',()=>{
  settings(300,6);
  // Two contracts that hold songs and can speak for themselves. Clarity 3 does that with as-contract, which Clarity 4 took
  // away; Clarity 4 does it with as-contract?. Both are tried in every run, whichever version the plays contract is.
  const vaults:[string,3|4,string][]=[
   ['song-vault-3',3,`(define-public (point (id uint) (to principal)) (as-contract (contract-call? .${name} set-payout u3 id to)))
(define-public (unpoint (id uint)) (as-contract (contract-call? .${name} clear-payout u3 id)))`],
   ['song-vault-4',4,`(define-public (point (id uint) (to principal)) (as-contract? () (try! (contract-call? .${name} set-payout u3 id to))))
(define-public (unpoint (id uint)) (as-contract? () (try! (contract-call? .${name} clear-payout u3 id))))`]];
  let k=0;
  for (const [vault,clarity,source] of vaults){
   const at=`${admin}.${vault}`;
   expect(simnet.deployContract(vault,source,{clarityVersion:clarity},admin).result).toBeBool(true);
   const held=mint(core3,alice);
   transfer(held,alice,at);
   const b=balance(bob),al=balance(alice),da=balance(dave);
   for (const way of [settle,packed]){                                     // no payout address: skipped, and nothing is paid into the contract
    const r=way([[held],[s1]],++k,300);
    expect(r.result).toBeOk(sum(1,1,300));
    expect(events(r,'radio-play-skipped').map((e)=>e.why)).toEqual([Cl.uint(106)]);
   }
   expect(payee(held)).toEqual(pays(at,null,106));
   expect(total(held)).toBeUint(0);expect(balance(at)).toBe(0n);
   expect(setPayout(held,dave,alice).result).toBeErr(Cl.uint(114));        // the wallet that put it there no longer holds it
   expect(simnet.callPublicFn(vault,'point',[Cl.uint(held),P(dave)],carol).result).toBeOk(P(dave)); // the contract can, as itself
   expect(payoutOf(held,at)).toBeSome(P(dave));
   expect(payee(held)).toEqual(pays(at,dave));
   const paid=packed([[held],[s1]],++k,300);
   expect(paid.result).toBeOk(sum(2,0,600));
   expect(events(paid,'radio-paid-play').map((e)=>[e.holder,e.recipient])).toEqual([[P(at),P(dave)],[P(alice),P(alice)]]); // with no payout address the two are the same
   expect(balance(dave)).toBe(da+300n);expect(balance(at)).toBe(0n);       // it was paid at its payout address, not into the contract
   expect(simnet.callPublicFn(vault,'unpoint',[Cl.uint(held)],carol).result).toBeOk(Cl.bool(true)); // cleared through the contract
   expect(payoutOf(held,at)).toBeNone();
   const again=settle([[held]],++k,300);
   expect(again.result).toBeOk(sum(0,1,0));                                // and the song is skipped again
   expect(events(again,'radio-play-skipped').map((e)=>e.why)).toEqual([Cl.uint(106)]);
   // A contract may name itself, and is then paid like any other payout address.
   expect(simnet.callPublicFn(vault,'point',[Cl.uint(held),P(at)],carol).result).toBeOk(P(at));
   expect(payee(held)).toEqual(pays(at,at));
   expect(packed([[held]],++k,300).result).toBeOk(sum(1,0,300));
   expect(balance(at)).toBe(300n);
   expect(balance(bob)).toBe(b-1500n);expect(balance(alice)).toBe(al+900n);expect(balance(dave)).toBe(da+300n);
   expect(total(held)).toBeUint(2);expect(earned(held)).toBeUint(600);
  }
  expect(balance(`${admin}.${name}`)).toBe(0n);                            // the plays contract itself never held any of it
 });

 it('the payer running out of money part-way aborts everything and leaves the receipt unused',()=>{
  settings(300,6);
  simnet.transferSTX(balance(eve)-750n,admin,eve);                         // eve can pay for two plays and half a third
  expect(balance(eve)).toBe(750n);
  const al=balance(alice),ca=balance(carol);
  for (const way of [settle,packed]){
   const r=way([[s1],[s2],[s1]],1,300,eve);
   expect(r.result).toBeErr(Cl.uint(1));                                   // the transfer's own "not enough" error
   expect(r.events.length).toBe(0);
  }
  expect(balance(eve)).toBe(750n);expect(balance(alice)).toBe(al);expect(balance(carol)).toBe(ca); // the first two payments were undone
  expect(total(s1)).toBeUint(0);expect(total(s2)).toBeUint(0);expect(earned(s1)).toBeUint(0);expect(played(eve)).toBeUint(0);
  expect(receiptOf(eve,1)).toBeNone();
  simnet.transferSTX(150n,eve,bob);                                        // a top-up
  expect(packed([[s1],[s2],[s1]],1,300,eve).result).toBeOk(sum(3,0,900));  // the same plays, the same receipt
  expect(balance(eve)).toBe(0n);expect(balance(alice)).toBe(al+600n);expect(balance(carol)).toBe(ca+300n);
  expect(played(eve)).toBeUint(3);
 });

 it('the source tag appears in events, and on the receipt',()=>{
  settings(300,6);
  const mine=mint(core3,bob);
  const house=packed([[s1],[mine],[s2]],1,300,bob,1);
  expect(house.result).toBeOk(sum(2,1,600));
  expect(events(house,'radio-paid-play').map((e)=>e.source)).toEqual([Cl.uint(1),Cl.uint(1)]);
  expect(events(house,'radio-play-skipped').map((e)=>e.source)).toEqual([Cl.uint(1)]);
  expect(receiptOf(bob,1)).toEqual(kept(3,2,1,600,300,1));
  const sponsored=settle([[s1]],2,300,bob,2);
  expect(events(sponsored,'radio-paid-play').map((e)=>e.source)).toEqual([Cl.uint(2)]);
  expect(receiptOf(bob,2)).toEqual(kept(1,1,0,300,300,2));
  expect(events(packed([[s1]],3,300),'radio-paid-play').map((e)=>e.source)).toEqual([Cl.uint(0)]); // a listener
  expect(events(packed([[s1]],4,300,bob,255),'radio-paid-play').map((e)=>e.source)).toEqual([Cl.uint(255)]); // reserved values are carried, not judged
  expect(settle([[s1]],5,300,bob,255).result).toBeOk(sum(1,0,300));
  expect(settle([[s1]],6,300,bob,256).result).toBeErr(Cl.uint(116));       // it is one byte, however the call is made
 });

 it('get-played and get-total-all add up, including with version 1 plays present',()=>{
  settings(300,6);
  const old=(id:number,k:number,sender=bob)=>expect(simnet.callPublicFn(v1,'play',[Cl.uint(3),Cl.uint(id),Cl.buffer(receipt(k))],sender).result.type).toBe('ok');
  const mine=mint(core3,bob),quiet=mint(core3,carol),fresh=mint(core3,alice);
  old(s1,1);old(s1,2);old(s2,3);old(quiet,4);old(s1,5,dave);                // version 1: s1 three plays, s2 one, quiet one
  expect(totalAll(s1)).toBeUint(3);expect(total(s1)).toBeUint(0);         // before version 2 has any: just version 1's count
  expect(played(bob)).toBeUint(0);                                         // version 1 plays are not in get-played
  expect(packed([[s1],[s1],[s2],[mine]],1,300).result).toBeOk(sum(3,1,900)); // the same receipt bytes as a version 1 play: separate contracts
  expect(played(bob)).toBeUint(3);                                         // the skipped play is not counted
  expect(settle([[s1],[fresh]],2,300).result).toBeOk(sum(2,0,600));
  expect(settle([[mine]],3,300).result).toBeOk(sum(0,1,0));
  expect(played(bob)).toBeUint(5);
  expect(packed([[s1]],1,300,dave).result).toBeOk(sum(1,0,300));
  expect(played(dave)).toBeUint(1);expect(played(carol)).toBeUint(0);
  expect(total(s1)).toBeUint(4);expect(totalAll(s1)).toBeUint(7);         // 4 here + 3 in version 1
  expect(total(s2)).toBeUint(1);expect(totalAll(s2)).toBeUint(2);
  expect(total(quiet)).toBeUint(0);expect(totalAll(quiet)).toBeUint(1);   // only ever played through version 1
  expect(total(fresh)).toBeUint(1);expect(totalAll(fresh)).toBeUint(1);   // only ever played through version 2
  expect(totalAll(mine)).toBeUint(0);expect(totalAll(999999)).toBeUint(0);
  expect(simnet.callReadOnlyFn(v1,'get-total',[Cl.uint(3),Cl.uint(s1)],alice).result).toBeUint(3); // version 1's own record is untouched
 });

 it('rejects malformed input and a call made through another contract',()=>{
  settings(300,6);
  const b=balance(bob);
  expect(call('settle',[Cl.list([Cl.tuple({core:Cl.uint(3),id:Cl.uint(s1)})]),Cl.buffer(Buffer.alloc(15,1)),Cl.uint(300),Cl.uint(0)]).result).toBeErr(Cl.uint(102));
  const good=pack([[s1],[s1]],1,300);
  expect(good.length).toBe(29);
  // Ragged (part of an entry left over) or shorter than the header: malformed.
  for (const bad of [good.subarray(0,28),good.subarray(0,25),good.subarray(0,23),good.subarray(0,20),good.subarray(0,18),good.subarray(0,5),Buffer.alloc(0)]) expect(call('settle-packed',[Cl.buffer(bad)]).result).toBeErr(Cl.uint(109));
  // The whole header and no plays: a settlement of none, the same answer an empty list gets.
  expect(call('settle-packed',[Cl.buffer(good.subarray(0,19))]).result).toBeErr(Cl.uint(108));
  expect(settle([],1,300).result).toBeErr(Cl.uint(108));
  expect(receiptOf(bob,1)).toBeNone();                                     // and neither uses up the receipt
  expect(packed([[s1],[s1,7]],1,300).result).toBeErr(Cl.uint(101));
  const via=proxyFor(version);
  expect(via('go',[Cl.buffer(good)],bob)).toBeErr(Cl.uint(100));
  expect(via('go2',[Cl.list([Cl.tuple({core:Cl.uint(3),id:Cl.uint(s1)})]),Cl.buffer(receipt(1)),Cl.uint(300),Cl.uint(0)],bob)).toBeErr(Cl.uint(100));
  expect(balance(bob)).toBe(b);
 });

 it.each([[1,'xtrata-v1-1-1'],[2,'xtrata-v2-1-0']] as const)('settles songs in legacy core %i, either way, payout address included',(selector,core)=>{
  settings(300,6);
  simnet.callPublicFn(core,'set-paused',[Cl.bool(false)],admin);
  const legacy=mint(core,alice);
  const al=balance(alice),da=balance(dave);
  expect(settle([[legacy,selector],[s1]],1,300).result).toBeOk(sum(2,0,600));
  expect(packed([[legacy,selector],[s1]],2,300).result).toBeOk(sum(2,0,600));
  expect(balance(alice)).toBe(al+1200n);
  expect(total(legacy,selector)).toBeUint(2);
  expect(setPayout(legacy,dave,alice,selector).result).toBeOk(P(dave));    // an address is set per core and song
  expect(packed([[legacy,selector],[s1]],3,300).result).toBeOk(sum(2,0,600));
  expect(balance(dave)).toBe(da+300n);expect(balance(alice)).toBe(al+1500n);
 });

 it('25 plays use a small part of what one block allows (run with: vitest run -- --costs)',(ctx)=>{
  settings(300,6);
  const runs=[1,6,10,25].map((count,i)=>({count,r:packed(Array.from({length:count},(_,j)=>[j%2?s1:s2] as Play),i+1,300)}));
  for (const {count,r} of runs) expect(r.result).toBeOk(sum(count,0,300*count));
  if (!runs[0].r.costs) return ctx.skip();                                 // costs are only tracked when asked for
  const kinds=['runtime','readCount','readLength','writeCount','writeLength'];
  // Printed so the figures in docs/music/PLAYS-V2-DRAFT.md can be checked: look for "simulated cost" in the output.
  for (const {count,r} of runs) console.log(`simulated cost, Clarity ${version}, ${count} plays: `+kinds.map((k)=>`${k} ${(r.costs as any).total[k]}`).join(', '));
  const {total:used,limit}=runs[3].r.costs as any;
  for (const k of kinds) expect(used[k]/limit[k],k).toBeLessThan(0.05);
 });
});
