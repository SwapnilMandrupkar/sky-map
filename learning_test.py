from playwright.sync_api import sync_playwright
from pathlib import Path
import re
p=Path(__file__).resolve().parent
html=(p/'index.html').read_text()
html=re.sub(r'<script src="https:[^>]+></script>','',html)
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+(p/'style.css').read_text()+'</style>')
html=re.sub(r'<script src="([\w.-]+)"></script>',lambda m:'<script>'+(p/m[1]).read_text()+'</script>',html)
html=html.replace('<script>','<script>window.RealDate=Date;window.baseDate=RealDate.now();window.Date=class extends RealDate{constructor(...a){super(...(a.length?a:[Date.now()]))}static now(){return RealDate.parse("2026-12-14T16:30:00Z")+RealDate.now()-baseDate}};</script><script>',1)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
 errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.route('**/*',lambda r:r.abort());pg.set_default_timeout(4000);pg.evaluate("()=>{const store={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v)}})}");pg.set_content(html,wait_until='load')
 pg.evaluate("setLocation(18.63,73.8,'Simulated')");assert pg.evaluate('lDark()');assert pg.evaluate('LEARN.lessons.length')==50
 assert pg.evaluate("LEARN.lessons.every(l=>l.steps.every(s=>[...$('find').options].some(o=>o.value===s[0])))")
 pg.click('#navDiscover');pg.click('#navSkyReading');assert pg.locator('#navDiscover').get_attribute('aria-current')=='page';pg.screenshot(path=str(p/'reading-test.png'))
 pg.get_by_role('button',name=re.compile('Saptarshi to Dhruva')).click();assert 'Step 1 of 4' in pg.locator('#learnContent').inner_text();pg.screenshot(path=str(p/'lesson-test.png'))
 for _ in range(3):pg.get_by_role('button',name='Next step',exact=True).click()
 pg.get_by_role('button',name='Finish chart practice').click();assert pg.locator('#learnBox').is_visible();assert pg.evaluate('LEARN.data.completed.dipper.chart');assert pg.evaluate('Universe.data.observations.length')==0
 pg.get_by_role('button',name='Continue exploring').click();pg.get_by_role('button',name=re.compile('Find north with Dhruva')).click();pg.get_by_role('button',name='Start live guided lesson').click();assert pg.locator('#lessonHud').is_visible();assert pg.evaluate("$('find').value==='Polaris'")
 def target():return pg.evaluate("()=>{const v=targetVector($('find').value);return {a:(Math.atan2(v[0],v[1])/R+360)%360,e:Math.asin(v[2])/R}}")
 def move(a,e):
  pg.evaluate("([a,e])=>{for(let i=0;i<45;i++)window.dispatchEvent(Object.assign(new Event('deviceorientationabsolute'),{alpha:(360-a+360)%360,beta:e+90,gamma:0,absolute:true}))}",[a,e]);pg.wait_for_timeout(100)
 q=target();move(q['a']-25,q['e']);assert 'right' in pg.locator('#lessonDirection').inner_text(),pg.locator('#lessonDirection').inner_text();pg.screenshot(path=str(p/'live-reading-test.png'));move(q['a']+25,q['e']);assert 'left' in pg.locator('#lessonDirection').inner_text();move(q['a'],q['e']-12);assert 'up' in pg.locator('#lessonDirection').inner_text();move(q['a'],q['e']);assert pg.locator('#lessonNext').is_enabled();pg.click('#lessonNext');assert pg.evaluate('LEARN.data.completed.north.live');assert pg.locator('#learnBox').is_visible();assert pg.evaluate('Universe.data.observations.length')==0
 pg.get_by_role('button',name='Continue exploring').click();pg.get_by_role('button',name=re.compile('Find north with Dhruva')).click();pg.get_by_role('button',name=re.compile('Try without arrows')).click();assert pg.evaluate('learningBlind()');move(q['a']-20,q['e']);pg.click('#lessonNext');assert pg.evaluate('learnRun.index===0');pg.screenshot(path=str(p/'challenge-test.png'));pg.click('#lessonHint');assert not pg.evaluate('learningBlind()');pg.click('#lessonExit');assert pg.evaluate('!!learnPaused&&!learnRun');pg.get_by_role('button',name=re.compile('Resume paused session')).click();assert pg.locator('#lessonHud').is_visible();pg.click('#lessonSkip');assert not pg.evaluate('LEARN.data.completed.north.challenge===true');
 pg.click('#navDiscover');pg.click('#navSkyReading');pg.get_by_role('button',name=re.compile('Mriga to Lubdhaka')).click();pg.get_by_role('button',name='Start live guided lesson').click()
 for n in ['Orion','Mintaka','Alnitak','Sirius']:
  assert pg.evaluate("$('find').value")==n; q2=target();assert q2['e']>0;move(q2['a'],q2['e']);assert pg.locator('#lessonNext').is_enabled();
  if n=='Alnitak':pg.screenshot(path=str(p/'starhop-test.png'))
  pg.click('#lessonNext')
 assert pg.evaluate('LEARN.data.completed.sirius.live');assert pg.locator('#learnBox').is_visible();assert pg.evaluate('Universe.data.observations.length')==0
 print('PASS: 50 lesson definitions; original interactive routes, chart steps and persistence, live left/right/up alignment, no false sighting, challenge/hint, pause/resume and skip.')
 pg.click('#navDiscover');pg.click('#navLearning');pg.get_by_role('button',name=re.compile('Guided Sky Journeys')).click();pg.get_by_role('button',name='Build journey').click();assert pg.get_by_role('button',name='Start journey').count()==1;pg.screenshot(path=str(p/'journey-test.png'));pg.get_by_role('button',name='Start journey').click();assert pg.evaluate("learnRun.kind==='tour'&&learnRun.steps.length<=5");pg.click('#navDiscover');assert pg.evaluate('!learnRun&&!!learnPaused');assert pg.locator('#lessonHud').is_hidden();
 pg.click('#navLearning');pg.get_by_role('button',name=re.compile('Little Astronaut')).click();pg.screenshot(path=str(p/'kids-test.png'));pg.get_by_role('button',name=re.compile('Connect the stars')).click();forbidden=0
 for n in ['Alkaid','Mizar','Alioth','Megrez','Dubhe','Merak','Phecda','Megrez']:
  pg.locator(f'#learnContent svg [aria-label="{n}"]').dispatch_event('click')
 assert pg.evaluate('LEARN.data.games.connect===1');pg.screenshot(path=str(p/'game-test.png'))
 pg.click('#learnBack');pg.get_by_role('button',name=re.compile('Guess the planet')).click();pg.get_by_role('button',name='Mercury',exact=True).click();assert 'Correct!' in pg.locator('#learnContent').inner_text();pg.get_by_role('button',name='Next clue').click();assert 'Hottest planet' in pg.locator('#learnContent').inner_text()
 pg.click('#learnBack');pg.get_by_role('button',name=re.compile('Moon phase challenge')).click();
 for n in ['New Moon','Waxing crescent','First quarter','Waxing gibbous','Full Moon','Waning gibbous','Last quarter','Waning crescent']:pg.get_by_role('button',name=n,exact=True).click()
 assert pg.evaluate('LEARN.data.games.moon===1');pg.click('#learnBack');pg.get_by_role('button',name=re.compile('Real Sky Treasure Hunt')).click();assert pg.get_by_role('button',name='Start treasure hunt').count()==1
 pg.click('#navDiscover');pg.click('#navUniverse');pg.get_by_role('button',name=re.compile('Universe Passport')).click();assert 'Sky-reading practice' in pg.locator('#universeContent').inner_text()
 pg.click('#navDiscover');pg.click('#navLearning');pg.get_by_role('button',name=re.compile('Voice guidance')).click();assert 'Marathi' in pg.locator('#learnContent').inner_text();pg.screenshot(path=str(p/'voice-test.png'))
 # Speech adapter fixture: verify language, direction throttling and cancellation without claiming audible output.
 pg.evaluate("""()=>{window.spoken=[];window.cancelled=0;Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speak:u=>spoken.push({text:u.text,lang:u.lang,rate:u.rate}),cancel:()=>cancelled++,speaking:false,pending:false}});LEARN.save(d=>d.lang='mr-IN');learnVoiceKey='';learnVoiceAt=0;lDirectionSpeech('right');lDirectionSpeech('left');lCancelVoice();}""");assert pg.evaluate("spoken.length===1&&spoken[0].lang==='mr-IN'&&cancelled===1")
 pg.click('#navDiscover');pg.click('#navSkyReading');pg.get_by_role('button',name=re.compile('Find north with Dhruva')).click();pg.get_by_role('button',name='Start live guided lesson').click();q=target();move(q['a']-20,q['e']);
 for w,h in [(320,568),(844,390),(390,844)]:
  pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(100);assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth');assert pg.locator('#lessonNext').is_visible();assert pg.evaluate("()=>{let a=$('c').getBoundingClientRect(),b=$('lessonHud').getBoundingClientRect();let x=a.left+a.width/2,y=a.top+a.height/2;return !(x>b.left&&x<b.right&&y>b.top&&y<b.bottom)}")
 pg.click('#lessonExit');assert not errors,errors
 print('PASS: tour, navigation pause, kids, connect game, planet game, lunar game, treasure hunt, passport learning progress, voice screen; no JS page errors.')
 b.close()
