// Indian (traditional) names. Nakshatra marker stars follow common identifications; traditions differ.
'Sheratan,1.911,20.81,2.64;Bharani,2.833,27.26,3.6;Meissa,5.586,9.93,3.4;Asellus Australis,8.745,18.15,3.9;Epsilon Hya,8.780,6.42,3.4;Algorab,12.498,-16.52,2.95;Zubenelgenubi,14.848,-16.04,2.75;Kaus Media,18.350,-29.83,2.7;Nunki,18.921,-26.30,2.05;Rotanev,20.626,14.60,3.6;Lambda Aqr,22.877,-7.58,3.7;Zeta Psc,1.229,7.58,5.2;Alcor,13.420,54.99,4.0'
.split(';').forEach(s=>{const [n,r,d,m]=s.split(',');S.push({n,ra:r*15,dec:+d,m:+m})});
const IN={Sheratan:'Ashwini अश्विनी',Bharani:'Bharani भरणी',Alcyone:'Krittika कृत्तिका',Aldebaran:'Rohini रोहिणी',Meissa:'Mrigashira मृगशीर्ष',Betelgeuse:'Ardra आर्द्रा',Pollux:'Punarvasu पुनर्वसू','Asellus Australis':'Pushya पुष्य','Epsilon Hya':'Ashlesha आश्लेषा',Regulus:'Magha मघा',Zosma:'P. Phalguni पूर्वा फाल्गुनी',Denebola:'U. Phalguni उत्तरा फाल्गुनी',Algorab:'Hasta हस्त',Spica:'Chitra चित्रा',Arcturus:'Swati स्वाती',Zubenelgenubi:'Vishakha विशाखा',Dschubba:'Anuradha अनुराधा',Antares:'Jyeshtha ज्येष्ठा',Shaula:'Mula मूळ','Kaus Media':'P. Ashadha पूर्वाषाढा',Nunki:'U. Ashadha उत्तराषाढा',Altair:'Shravana श्रवण',Rotanev:'Dhanishta धनिष्ठा','Lambda Aqr':'Shatabhisha शततारका',Markab:'P. Bhadrapada पूर्वाभाद्रपदा',Algenib:'U. Bhadrapada उत्तराभाद्रपदा','Zeta Psc':'Revati रेवती',
Vega:'Abhijit अभिजित',Polaris:'Dhruva ध्रुव',Canopus:'Agastya अगस्त्य',Sirius:'Lubdhaka व्याध',Capella:'Brahmahridaya ब्रह्महृदय',Mizar:'Vasishtha वसिष्ठ',Alcor:'Arundhati अरुंधती'};
const RASHI={Aries:'Mesha मेष',Taurus:'Vrishabha वृषभ',Gemini:'Mithuna मिथुन',Cancer:'Karka कर्क',Leo:'Simha सिंह',Virgo:'Kanya कन्या',Libra:'Tula तूळ',Scorpius:'Vrishchika वृश्चिक',Sagittarius:'Dhanu धनु',Capricornus:'Makara मकर',Aquarius:'Kumbha कुंभ',Pisces:'Meena मीन',Orion:'Mriga मृग'};
// Names are aliases, not new astronomical objects. Rashi names are cultural labels,
// not a claim that the zodiac sectors equal IAU constellation boundaries.
const PLANET_IN={Sun:'Surya सूर्य',Moon:'Chandra चंद्र',Mercury:'Budha बुध',Venus:'Shukra शुक्र',Mars:'Mangal मंगळ',Jupiter:'Guru गुरु',Saturn:'Shani शनि',Uranus:'Arun अरुण',Neptune:'Varun वरुण'};
const EXTRA_ALIASES={Jupiter:'Brihaspati बृहस्पति बृहस्पती गुरू',Mars:'Mangala मंगल',Saturn:'Shani शनी',Moon:'Chand चन्द्र',Polaris:'Dhruva Tara Dhruv ध्रुवतारा', 'Big Dipper':'Saptarshi Saptarishi सप्तर्षी सप्तऋषि',Aldebaran:'Rohini',Meissa:'Mrigashirsha Mrigashira मृगशिरा',Mizar:'Vashistha Vasistha वशिष्ठ',Sirius:'Lubdhaka लुब्धक व्याध'};
const PATTERNS={'Big Dipper':'Saptarshi सप्तर्षी'};
// Preserve the built-in Ursa Major drawing and add a distinct seven-star target.
const dipper=C.find(k=>k.n==='Ursa Major');
C.push({n:'Big Dipper',l:dipper.l,t:'The seven-star asterism in Ursa Major, called Saptarshi in Indian tradition.'});
const indian=()=>$('culture').value==='in';
const traditional=n=>PLANET_IN[n]||PATTERNS[n]||IN[n]||'';
const label=n=>{if(!indian())return n;const v=PLANET_IN[n]||PATTERNS[n]||(show.indNames&&IN[n]&&!REF_LABELS[n]&&(n!=='Vega'||show.abhijit)?IN[n]:'')||(show.nak&&REF_LABELS[n]?IN[n]:'');return v?formatIndian(v,n):n;};
const displayName=n=>{const o=indObject(n);return o?groupName(o):indian()&&traditional(n)?formatIndian(traditional(n),n):n;};
const aliases=n=>{const o=indObject(n);return o?groupAliases(o):[n,traditional(n),EXTRA_ALIASES[n]||'',typeof hipAliases!=='undefined'?hipAliases.get(n)||'':'',globalThis.advancedAliases?.(n)||''].join(' ')};
function relabel(){
  for(const o of $('find').options||[]){if(o.value)o.text=displayName(o.value)}
  $('modeIndian').setAttribute?.('aria-pressed',String(indian()));
  $('modeWestern').setAttribute?.('aria-pressed',String(!indian()));
  $('q').placeholder=indian()?'Guru, Dhruva, सप्तर्षी…':'Jupiter, Polaris, Big Dipper…';
}
const conName=n=>indian()&&PATTERNS[n]?formatIndian(PATTERNS[n],n):n;
