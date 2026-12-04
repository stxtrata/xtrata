import json,os,re,shutil,subprocess,glob
from PIL import Image
R='/home/claude/howto/scripts/howto-recorder/results/'
OUT='/home/claude/howto/out/lib/'
COLUMN={'onboarding','add-plays','find-music','like-songs','come-back','buy-in-shop','release-music','manage-release'}
ITEMS=[
 ('listener',1,'claim-free-player','claim-free-player','Claim a free player','One of the 1,000 free players, from the wall to your first song.','ready',['/players: under "Get my free player"','/players: the "Disc N is yours" screen']),
 ('listener',2,'getting-started','onboarding','Getting started: make your player','Make a player with a passkey, add plays and hear a first song.','ready',['Radio welcome screen, under "Look around first"']),
 ('listener',3,'add-to-home-screen',None,'Put Xtrata Music on your Home Screen','Type the address, add it to your Home Screen, find it again.','waiting on footage',['Add to Home Screen prompt']),
 ('listener',4,'find-music','find-music','Find music','Search by song, artist or number, and what the stations do.','ready',['Browse > Search, under the search box']),
 ('listener',5,'like-songs','like-songs','Like songs','Tap the heart, and play your likes as your own station.','ready',['Liked tab when empty']),
 ('listener',6,'add-plays','add-plays','Add plays','What to do when your plays run out.','ready',['"Previews only" banner','Foot of the Add plays sheet']),
 ('listener',7,'come-back','come-back','Come back another day','Unlock your player and carry on where you left off.','ready',['Locked player banner, beside "Unlock"']),
 ('listener',8,'buy-a-record','buy-in-shop','Buy a record','Buy a numbered record from an artist with your player.','hold',['Browse > Shop intro line','A record\'s sheet, near "Buy"','3D record shop entry screen']),
 ('artist',1,'set-up-a-wallet',None,'Set up a wallet','The wallet that pays for inscriptions and receives payouts.','waiting on footage',['Inscription wizard, beside "Connect wallet"']),
 ('artist',2,'inscribe-your-first-song','inscribe-song','Inscribe your first song','From a master file to a permanent song.','part made',['Top of the inscription wizard']),
 ('artist',3,'release-music','release-music','Release a single, EP, album or compilation','Build a release from your songs, set copies and price.','ready',['You > Release music, top of the builder']),
 ('artist',4,'manage-a-release','manage-release','Manage a release','See sales and look after a release once it is out.','ready',['You > My releases, top of the list']),
]
NOTES={'buy-a-record':'Shows the "Too much" and "Back up your player" warnings caused by the 1 STX player limit. Hold until that is decided, then re-record.',
 'getting-started':'On a phone the flow takes five presses (you are sent back to press "Make my player" twice). Re-record if the flow is shortened.',
 'inscribe-your-first-song':'Only the wizard section (to "Connect wallet"). The finished video needs Jim\'s wallet footage and the cost and payout wording settled.'}
DO={'claim-free-player':('https://xtrata.xyz/players','Get a free player'),'inscribe-your-first-song':('https://xtrata.xyz/music/','Open the song wizard'),'set-up-a-wallet':('https://xtrata.xyz/music/','Open the song wizard')}
def dur(f): return float(subprocess.check_output(['ffprobe','-v','0','-show_entries','format=duration','-of','csv=p=0',f]))
def mmss(t): t=int(round(t)); return f'{t//60}:{t%60:02d}'
def chapters(tl, SHOTDIR):
    cuts=sorted(tl['cuts'],key=lambda c:c['from'])
    def oc(t):
        gone=0
        for c in cuts:
            if t>=c['to']: gone+=c['to']-c['from']
            elif t>c['from']: return c['from']-gone
        return t-gone
    return [{'at':mmss(oc(s['from'])),'seconds':round(oc(s['from']),1),'title':s['caption'],'guide':s.get('guide') or s['caption'],'shot':(SHOTDIR+os.path.basename(s['shot']).replace('.png','.jpg')) if s.get('shot') else None} for s in tl['steps']]
if os.path.exists(OUT): shutil.move(OUT, OUT.rstrip('/')+'-prev-'+str(len(glob.glob(OUT.rstrip('/')+'-prev-*'))))
cat=[]
for aud,n,id_,clip,title,summary,status,places in ITEMS:
    folder=f'{aud}/{n:02d}-{id_}'; d=OUT+folder+'/'; os.makedirs(d)
    e={'id':id_,'title':title,'summary':summary,'for':aud,'order':n,'status':status,'folder':folder,'appears':places,'recorded':'2026-12-04','appVersion':'main b70fe75e6 (PR 791 layout)'}
    if id_ in NOTES: e['note']=NOTES[id_]
    e['doUrl'],e['doLabel']=DO.get(id_,('https://radio.xtrata.xyz/radio.html','Open Xtrata Music'))
    if clip is None:
        open(d+'WAITING.md','w').write(f'# {title}\n\nNot made yet: waiting on phone footage from Jim. See the shot list (claude/how-to-shot-list.md).\n')
        cat.append(e); continue
    for dev,size in (('iphone','phone'),('desktop','desktop')):
        src=R+f'{clip}-{dev}/'; v=src+f'{clip}-{dev}.mp4'
        vn=f'{id_}-{size}.mp4'; shutil.copy(v,d+vn)
        tl=json.load(open(src+'timeline.json'))
        D=dur(v); pn=f'{id_}-{size}-poster.jpg'
        subprocess.check_call(['ffmpeg','-v','0','-y','-ss',str(max(0,D-4)),'-i',v,'-frames:v','1','-q:v','3',d+pn])
        sd=d+f'steps-{size}/'; os.makedirs(sd)
        for s in sorted(glob.glob(src+'shots/*.png')):
            im=Image.open(s)
            if size=='desktop' and clip in COLUMN:
                w,h=im.size; cw=w//2; im=im.crop(((w-cw)//2,0,(w+cw)//2,h))
            im.convert('RGB').save(sd+os.path.basename(s).replace('.png','.jpg'),quality=86,optimize=True)
        g=open(src+f'{clip}-guide.md').read().replace('](shots/',f'](steps-{size}/').replace('.png)','.jpg)')
        g=re.sub(r'^# .*$', f'# {title}', g, count=1, flags=re.M)
        open(d+f'{id_}-{size}-guide.md','w').write(g)
        w,h=Image.open(d+pn).size
        e[size]={'video':vn,'poster':pn,'guide':f'{id_}-{size}-guide.md','steps':f'steps-{size}/','length':mmss(D),'seconds':round(D,1),'width':w,'height':h,'chapters':chapters(tl, f'steps-{size}/')}
    cat.append(e)
os.makedirs(OUT+'_social'); shutil.copy(R+'teaser/claim-teaser-phone.mp4',OUT+'_social/claim-teaser-phone.mp4')
json.dump({'updated':'2026-12-04','note':'The list the How-to page and the in-app "Watch how" links read from. Paths are relative to each folder.','walkthroughs':cat},open(OUT+'catalogue.json','w'),indent=1,ensure_ascii=False)
rd='# Xtrata Music: how-to walkthroughs\n\nUpdated 4 December 2026. Every finished walkthrough, in both sizes, with its written guide.\n\n## How this folder is laid out\n\n- `listener/` and `artist/`: one numbered folder per walkthrough, in the order people meet them.\n- Inside each: `<name>-phone.mp4`, `<name>-desktop.mp4`, a poster still for each, a written guide for each (`...-guide.md`) and the step screenshots (`steps-phone/`, `steps-desktop/`).\n- `_social/`: short clips for posts, not how-tos.\n- `catalogue.json`: the same list in a form the website reads (titles, lengths, chapter times, where each appears in the app).\n\nAll videos have captions, sound and a 3-second fade at the end, and are recorded at double sharpness (2x). Desktop versions of the player clips show just the player column, so the app fills the picture.\n\n## What is here\n\n| # | Walkthrough | Phone | Desktop | State |\n|---|---|---|---|---|\n'
for e in cat:
    rd+=f"| {e['for'][0].upper()}{e['order']} | {e['title']} | {e.get('phone',{}).get('length','-')} | {e.get('desktop',{}).get('length','-')} | {e['status']}{': '+e['note'] if 'note' in e else ''} |\n"
rd+='\nL = listener path, A = artist path.\n\n## Replacing a video\n\nRe-record it, put the new files in the same folder under the same names, and update its entry in `catalogue.json`.\n'
open(OUT+'README.md','w').write(rd)
