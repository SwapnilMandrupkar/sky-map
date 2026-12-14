import swisseph as s, math,json,datetime as dt
from scipy.optimize import brentq,minimize_scalar
import numpy as np
start=s.julday(2025,1,1,0); end=s.julday(2036,1,1,0)
ms=lambda t:round((t-2440587.5)*86400000/60000)*60000
P={'Sun':s.SUN,'Moon':s.MOON,'Mercury':s.MERCURY,'Venus':s.VENUS,'Mars':s.MARS,'Jupiter':s.JUPITER,'Saturn':s.SATURN,'Uranus':s.URANUS,'Neptune':s.NEPTUNE}
flags=s.FLG_MOSEPH
pos=lambda t,n:s.calc_ut(t,P[n],flags)[0]
wrap=lambda a:(a+180)%360-180
E=[]
def add(t,k,name,**kw):
 if start<=t<end:E.append(dict(ms=ms(t),kind=k,title=name,**kw))
def crossing(times,values,fun,angle,kind,title,**kw):
 for i in range(len(times)-1):
  a,b=wrap(values[i]-angle),wrap(values[i+1]-angle)
  if a==0 or (a*b<0 and abs(a-b)<180):
   t=brentq(lambda x:wrap(fun(x)-angle),times[i],times[i+1],xtol=1e-7);add(t,kind,title,**kw)
for k,fn in [('Solar',s.sol_eclipse_when_glob),('Lunar',s.lun_eclipse_when)]:
 t=start
 while True:
  typ,r=fn(t,flags);t=r[0]+1
  if r[0]>=end:break
  label=next(n for f,n in [(s.ECL_TOTAL,'Total'),(s.ECL_ANNULAR_TOTAL,'Hybrid'),(s.ECL_ANNULAR,'Annular'),(s.ECL_PARTIAL,'Partial'),(s.ECL_PENUMBRAL,'Penumbral')] if typ&f)
  a,b=(r[2],r[3]) if k=='Solar' else (r[6],r[7]); add(r[0],'eclipse',label+' '+k.lower()+' eclipse',body=k,subtype=label,start=ms(a),end=ms(b),rare=label in ('Total','Annular','Hybrid'))
times=np.arange(start,end+.25,.25); vals={n:np.array([pos(t,n)[:3] for t in times]) for n in P}
phase=(vals['Moon'][:,0]-vals['Sun'][:,0])%360
for a,n in [(0,'New Moon'),(90,'First quarter Moon'),(180,'Full Moon'),(270,'Last quarter Moon')]:crossing(times,phase,lambda t:pos(t,'Moon')[0]-pos(t,'Sun')[0],a,'moon',n,targets=['Moon'])
for a,n in [(0,'March equinox'),(90,'June solstice'),(180,'September equinox'),(270,'December solstice')]:crossing(times,vals['Sun'][:,0],lambda t:pos(t,'Sun')[0],a,'season',n)
for n in ['Mars','Jupiter','Saturn','Uranus','Neptune']:
 crossing(times,vals[n][:,0]-vals['Sun'][:,0],lambda t:pos(t,n)[0]-pos(t,'Sun')[0],180,'planet',n+' at opposition',targets=[n])
def sep(a,b):
 l1,b1=np.radians(np.array(a)[...,0]),np.radians(np.array(a)[...,1]);l2,b2=np.radians(np.array(b)[...,0]),np.radians(np.array(b)[...,1]);return np.degrees(np.arccos(np.clip(np.sin(b1)*np.sin(b2)+np.cos(b1)*np.cos(b2)*np.cos(l1-l2),-1,1)))
for n in ['Mercury','Venus']:
 a=sep(vals[n],vals['Sun']);
 for i in np.where((a[1:-1]>a[:-2])&(a[1:-1]>=a[2:]))[0]+1:
  f=lambda t:float(sep(pos(t,n),pos(t,'Sun')));base=times[i];t=base+minimize_scalar(lambda d:-f(base+d),bounds=(-.25,.25),method='bounded',options={'xatol':1e-7}).x
  side='eastern' if wrap(pos(t,n)[0]-pos(t,'Sun')[0])>0 else 'western';add(t,'planet',n+' greatest '+side+' elongation',targets=[n],angle=round(f(t),2))
import itertools
for n,m in itertools.combinations([x for x in P if x!='Sun'],2):
 a=sep(vals[n],vals[m]); limit=3 if n=='Moon' else 5
 for i in np.where((a[1:-1]<a[:-2])&(a[1:-1]<=a[2:])&(a[1:-1]<limit+.6))[0]+1:
  f=lambda t:float(sep(pos(t,n),pos(t,m)));base=times[i];t=base+minimize_scalar(lambda d:f(base+d),bounds=(-.25,.25),method='bounded',options={'xatol':1e-7}).x
  if f(t)>limit or min(sep(pos(t,n),pos(t,'Sun')),sep(pos(t,m),pos(t,'Sun')))<12:continue
  add(t,'approach',n+' & '+m+' close approach',targets=[n,m],angle=round(f(t),2),rare=n!='Moon' and f(t)<.5)
# solar-longitude peak based on 2026 AMS reference parameters; annual estimate not year-specific activity forecast.
meteor=[('QUA','Quadrantids',283.25,230,49.7,120,8,13,'2003 EH1 (likely)'),('LYR','Lyrids',32.3,272,33.3,18,5,4,'C/1861 G1 Thatcher'),('ETA','Eta Aquariids',44.3,337,-1.4,60,20,22,'1P/Halley'),('SDA','Southern Delta Aquariids',126.9,340,-16.4,25,11,14,'96P/Machholz (possible)'),('PER','Perseids',140.5,49.25,58.1,100,27,16,'109P/Swift–Tuttle'),('ORI','Orionids',209.5,96.25,15.8,20,21,20,'1P/Halley'),('LEO','Leonids',235.4,154,21.8,15,21,19,'55P/Tempel–Tuttle'),('GEM','Geminids',261.85,113.25,32.4,120,13,7,'3200 Phaethon'),('URS','Ursids',270.65,219.5,75.3,10,9,2,'8P/Tuttle'),('CAP','Alpha Capricornids',126.9,305.5,-9.3,4,23,14,'169P/NEAT'),('STA','Southern Taurids',222.2,53.5,14.5,5,22,23,'2P/Encke complex'),('NTA','Northern Taurids',226.5,55.75,22.2,5,27,23,'2P/Encke complex'),('ACE','Alpha Centaurids',319.4,211,-58.2,6,5,12,'Uncertain'),('ELY','Eta Lyrids',50.2,290.5,43.5,3,5,4,'C/1983 H1 IRAS–Araki–Alcock'),('KCG','Kappa Cygnids',141.5,286.5,50.2,3,22,13,'Uncertain')]
M={}
for code,n,l,ra,dec,zhr,before,after,parent in meteor:
 M[code]=dict(code=code,name=n,ra=ra,dec=dec,zhr=zhr,before=before,after=after,parent=parent,longitude=l)
 crossing(times,vals['Sun'][:,0],lambda t:pos(t,'Sun')[0],l,'meteor',n+' · estimated peak',code=code)
E.sort(key=lambda o:o['ms'])
with open('event-data.js','w') as f:f.write('// Calculated event catalogue 2025–2035 (UTC); see DATA_SOURCES.md.\nconst EVENT_DATA='+json.dumps(E,separators=(',',':'),ensure_ascii=False)+';\nconst METEOR_DATA='+json.dumps(M,separators=(',',':'),ensure_ascii=False)+';\n')
print('Generated',len(E),'events', {k:sum(o['kind']==k for o in E) for k in set(o['kind'] for o in E)})
for o in E:
 if o['kind']=='eclipse' and dt.datetime.fromtimestamp(o['ms']/1000,dt.timezone.utc).year==2027:print(o['title'],dt.datetime.fromtimestamp(o['ms']/1000,dt.timezone.utc))
