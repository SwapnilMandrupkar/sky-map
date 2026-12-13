// Indian (traditional) names. Nakshatra marker stars follow common identifications; traditions differ.
'Sheratan,1.911,20.81,2.64;Bharani,2.833,27.26,3.6;Meissa,5.586,9.93,3.4;Asellus Australis,8.745,18.15,3.9;Epsilon Hya,8.780,6.42,3.4;Algorab,12.498,-16.52,2.95;Zubenelgenubi,14.848,-16.04,2.75;Kaus Media,18.350,-29.83,2.7;Nunki,18.921,-26.30,2.05;Rotanev,20.626,14.60,3.6;Lambda Aqr,22.877,-7.58,3.7;Zeta Psc,1.229,7.58,5.2;Alcor,13.420,54.99,4.0'
.split(';').forEach(s=>{const [n,r,d,m]=s.split(',');S.push({n,ra:r*15,dec:+d,m:+m})});
const IN={Sheratan:'Ashwini अश्विनी',Bharani:'Bharani भरणी',Alcyone:'Krittika कृत्तिका',Aldebaran:'Rohini रोहिणी',Meissa:'Mrigashira मृगशीर्ष',Betelgeuse:'Ardra आर्द्रा',Pollux:'Punarvasu पुनर्वसू','Asellus Australis':'Pushya पुष्य','Epsilon Hya':'Ashlesha आश्लेषा',Regulus:'Magha मघा',Zosma:'P. Phalguni पूर्वा फाल्गुनी',Denebola:'U. Phalguni उत्तरा फाल्गुनी',Algorab:'Hasta हस्त',Spica:'Chitra चित्रा',Arcturus:'Swati स्वाती',Zubenelgenubi:'Vishakha विशाखा',Dschubba:'Anuradha अनुराधा',Antares:'Jyeshtha ज्येष्ठा',Shaula:'Mula मूळ','Kaus Media':'P. Ashadha पूर्वाषाढा',Nunki:'U. Ashadha उत्तराषाढा',Altair:'Shravana श्रवण',Rotanev:'Dhanishta धनिष्ठा','Lambda Aqr':'Shatabhisha शततारका',Markab:'P. Bhadrapada पूर्वाभाद्रपदा',Algenib:'U. Bhadrapada उत्तराभाद्रपदा','Zeta Psc':'Revati रेवती',
Vega:'Abhijit अभिजित',Polaris:'Dhruva ध्रुव',Canopus:'Agastya अगस्त्य',Sirius:'Lubdhaka व्याध',Capella:'Brahmahridaya ब्रह्महृदय',Mizar:'Vasishtha वसिष्ठ',Alcor:'Arundhati अरुंधती'};
const RASHI={Aries:'Mesha मेष',Taurus:'Vrishabha वृषभ',Gemini:'Mithuna मिथुन',Cancer:'Karka कर्क',Leo:'Simha सिंह',Virgo:'Kanya कन्या',Libra:'Tula तूळ',Scorpius:'Vrishchika वृश्चिक',Sagittarius:'Dhanu धनु',Capricornus:'Makara मकर',Aquarius:'Kumbha कुंभ',Pisces:'Meena मीन','Ursa Major':'Saptarshi सप्तर्षी',Orion:'Mriga मृग'};
const indian=()=>$('culture').value==='in';
const label=n=>indian()&&show.nak&&IN[n]||n;
function relabel(){
  for(const o of $('find').options||[]){const v=o.value,t=indian()&&(IN[v]||RASHI[v]);if(v)o.text=t?`${t} (${v})`:v}
}
const conName=n=>indian()&&show.rashi&&RASHI[n]||n.toUpperCase();
