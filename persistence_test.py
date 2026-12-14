from pathlib import Path
from playwright.sync_api import sync_playwright
import mimetypes,re,json
p=Path(__file__).resolve().parent
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 html=(p/'index.html').read_text()
 html=re.sub(r'<script src="https:[^>]+></script>','',html)
 html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+ (p/'style.css').read_text()+'</style>')
 html=re.sub(r'<script src="([\w.-]+)"></script>',lambda m:'<script>'+ (p/m[1]).read_text()+'</script>',html)
 def makepage(saved=None):
  page=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);page.set_default_timeout(3500)
  page.route('**/*',lambda r:r.abort())
  # The sandbox blocks HTTP navigation. Exercise a storage fixture across fresh documents.
  page.evaluate('''v=>{const data={...v};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=String(v),clear:()=>Object.keys(data).forEach(k=>delete data[k])}});window.savedValues=data;}''',saved or {})
  page.set_content(html,wait_until='load');return page
 def reloadpage(page):
  saved=page.evaluate('window.savedValues');page.close();return makepage(saved)
 pg=makepage();errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));assert pg.evaluate('skyPreset')=='simple';assert not pg.evaluate('show.rashi||show.nakSectors');
 pg.click('#modeIndian');pg.click('#navLayers');pg.locator('#quickPresets [data-preset=standard]').click();pg.click('#applyLayers');pg=reloadpage(pg);assert pg.evaluate("skyPreset==='simple'&&indian()&&!show.nakPatterns&&!show.nakSectors");pg.click('#navLayers');pg.click('#restoreSkyView');assert pg.evaluate("skyPreset==='standard'&&show.nakPatterns");pg.click('#applyLayers');pg.click('#navSet');pg.locator('.setting-group summary').filter(has_text='Sky appearance').click();pg.locator('#rememberSkyView').check();pg.click('#applySettings');pg=reloadpage(pg);assert pg.evaluate("skyPreset==='standard'&&indian()&&show.nakPatterns&&!show.nakSectors")
 pg.click('#navLayers');pg.locator('[data-quick-layer=rashi]').check();pg.click('#applyLayers');pg=reloadpage(pg);assert pg.evaluate("skyPreset==='custom'&&show.rashi")
 pg.click('#navSet');pg.locator('.setting-group summary').filter(has_text='Display').click();pg.locator('#zoomButtons').check();pg.click('#applySettings');assert pg.locator('#in').is_visible();pg=reloadpage(pg);assert pg.locator('#in').is_visible();
 pg.click('#navDiscover');pg.click('#discoverSettings');pg.click('#applySettings');assert pg.locator('#discoverBox').is_visible();
 for w,h in [(320,568),(390,844),(844,390),(1280,720)]:
  pg.set_viewport_size({'width':w,'height':h});pg.click('#navSky');assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth');assert pg.locator('#navFind').is_visible();pg.click('#navDiscover');assert pg.locator('#navIndian').is_visible();pg.click('#navTonight');assert pg.locator('#tonightBox').bounding_box()['height']>h*.72;pg.click('#navSky');pg.click('#navSet');assert pg.locator('#applySettings').is_visible();pg.click('#applySettings');
 assert not errors,errors
 old=makepage({'show':json.dumps({'lines':False,'rashi':True,'nakSectors':True}),'allNames':'true'});assert old.evaluate("skyPreset==='simple'&&show.lines&&!show.rashi&&!show.nakSectors&&!allNames");old.click('#navLayers');old.click('#restoreSkyView');assert old.evaluate("skyPreset==='custom'&&!show.lines&&show.rashi&&show.nakSectors&&allNames");
 print('PASS: fresh Simple defaults; simulated storage persistence of preset, culture, custom layers and zoom buttons; legacy detailed preferences safely restorable; clean startup default and remember opt-in; settings return path; layouts 320px to desktop; no JavaScript page errors.')
 b.close()
