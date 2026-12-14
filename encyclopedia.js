// Curated links to the original image publishers. No fabricated pictures.
const ENC_SOL='https://science.nasa.gov/solar-system/';
const ENC_MESS='https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/';
const ENC_PHOTOS={
 Uranus:['https://images-assets.nasa.gov/image/PIA18182/PIA18182~orig.jpg','https://science.nasa.gov/image-detail/amf-pia18182/','NASA/JPL · Voyager 2'],
 Neptune:['https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/09/p/i/a/0/PIA01492-1.jpg','https://science.nasa.gov/image-detail/amf-2a9a3aef-acf0-4334-b13e-9adb839cf331/','NASA/JPL · Voyager 2, processed color'],
 M42:['https://science.nasa.gov/wp-content/uploads/2023/04/orion-nebula-xlarge_web-jpg.webp','https://science.nasa.gov/image-detail/orion-nebula-xlarge_web/','NASA, ESA, M. Robberto (STScI/ESA), Hubble Space Telescope Orion Treasury Project Team · multi-wavelength mosaic'],
 Jupiter:['https://science.nasa.gov/wp-content/uploads/2023/05/jupiter-marble-pia22946-1920x640-1.jpg','https://science.nasa.gov/image-detail/jupiter-marble-pia22946-1920x640/','Kevin M. Gill (CC BY), NASA/JPL-Caltech/SwRI/MSSS · color-enhanced Juno image'],
 Saturn:['https://assets.science.nasa.gov/dynamicimage/assets/science/cds/general/images/2024/03/saturn-farewell-pia21345.jpg','https://science.nasa.gov/image-detail/amf-cda9ff2b-35bd-4a6f-9c87-de73faf68c94/','NASA/JPL-Caltech/Space Science Institute · Cassini'],
 Venus:['https://science.nasa.gov/wp-content/uploads/2024/03/venus-mariner-10-pia23791-fig2.jpg','https://science.nasa.gov/image-detail/venus-mariner-10-pia23791-fig2-2/','NASA/JPL-Caltech · Mariner 10']
};
const ENC_MESS_IDS=[1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,19,20,22,24,27,28,30,31,32,33,35,42,43,44,45,46,48,49,51,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,94,95,96,98,99,100,101,102,104,105,106,107,108,109,110];
const ENC_STAR_GUIDE={Polaris:'Look north in the Northern Hemisphere. Its altitude is approximately your latitude. Use the outer two stars of Saptarshi as pointers.',Sirius:'Find the three stars of Orion’s Belt and extend their line toward Sirius, the brightest night-time star.',Aldebaran:'Extend Orion’s Belt in the opposite direction from Sirius toward the reddish star Aldebaran.',Arcturus:'Follow the curved handle of Saptarshi to Arcturus.',Spica:'Continue the arc beyond Arcturus toward Spica.',Alcyone:'Look for the compact Pleiades cluster; individual stars are easier to see under dark skies.',Canopus:'Look toward the southern sky when it is above the local horizon.',Betelgeuse:'Look for the reddish shoulder of Orion; its brightness varies.'};
const ENC_PLANET_GUIDE={Mercury:'Search only during safe twilight, away from the Sun. Do not use optics near the Sun.',Venus:'Usually a very bright point in morning or evening twilight. A telescope reveals phases.',Mars:'Look for a reddish point. The apparent brightness and disk size change with distance.',Jupiter:'A bright point to the unaided eye. Binoculars can reveal the four Galilean moons; a telescope can show cloud bands.',Saturn:'A steady-looking point to the unaided eye; a telescope is needed to distinguish the rings.',Uranus:'At the limit of unaided-eye visibility under exceptional conditions; binoculars are recommended.',Neptune:'Optical equipment is needed.',Moon:'Craters and the terminator are easier to see through binoculars or a telescope. The naked eye sees the broad maria.',Sun:'Never look directly at the Sun, including through a phone viewfinder or optics, without appropriate certified solar protection.'};
function encLink(text,url){const a=make('a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
function encPhoto(root,n){const photo=ENC_PHOTOS[n],d=deepFind(n);const mn=/^M(\d+)$/.exec(n);const gallery=photo?.[1]||(mn&&ENC_MESS_IDS.includes(+mn[1])?ENC_MESS+'messier-'+mn[1]+'/':d?ENC_MESS:ENC_PLANET_GUIDE[n]?'https://science.nasa.gov/gallery/our-solar-system-images/':null);
 if(!gallery)return;
 const details=make('details','','enc-photo');details.append(make('summary','Photographs & source'));
 if(photo){const b=tonAction('Load photograph',()=>{const img=document.createElement('img');img.alt=n+' — published astronomical photograph';img.referrerPolicy='no-referrer';img.loading='lazy';img.onerror=()=>{img.remove();b.hidden=false;status.textContent='Image unavailable. Use the source link below.';};img.onload=()=>{status.textContent=photo[2];};details.querySelector('.enc-photo-status')?.remove();const status=make('p',photo[2],'hint enc-photo-status');b.hidden=true;details.insertBefore(img,b);details.insertBefore(status,b);img.src=photo[0];});details.append(b);}
 details.append(encLink(photo||mn&&ENC_MESS_IDS.includes(+mn[1])?'Open original astronomy photographs ↗':'Browse reference image gallery ↗',gallery),make('p','Spacecraft and telescope photographs may be processed or color-enhanced. They do not depict the naked-eye view. Internet required. See the source for image credits.','hint'));root.append(details);
}
function encSection(root,n){const s=S.find(s=>s.n===n),d=deepFind(n),group=indObject(n),date=new Date(),[lat,lon]=tonLoc(),p=tonPosition(n,date,lat,lon);if(!p)return;
 const section=make('section','','enc-section');section.append(make('h3','Know this object'));
 const fields=[['Object type',d?.kind||p.kind],['Western / catalogue ID',d?`${d.n}${d.alias?' · '+d.alias:''}`:n]];
 const trad=traditional(n);if(trad&&trad!==n)fields.push(['Indian name',trad]);
 if(s?.hip)fields.push(['Hipparcos ID',s.hip]);
 const distance=EX.stars[n];if(distance)fields.push(['Distance (approx.)',distance+' light-years'],['Light travel time',distance+' years']);
 if(n==='Moon')fields.push(['Mean Earth distance','384,400 km']);
 if(n==='M31')fields.push(['Distance (approx.)','2.5 million light-years']);
 if(EX.planets[n]){fields.push(['Mean diameter (approx.)',EX.planets[n][0].toLocaleString('en')+' km'],['Orbital period',EX.planets[n][1]+' Earth days']);}
 if(Number.isFinite(p.distance))fields.push(['Current distance (approx.)',p.distance.toFixed(3)+' AU']);
 if(d)fields.push(['Integrated magnitude',d.m??'Unknown']);
 tonGrid(section,fields);
 if(ENC_STAR_GUIDE[n]||ENC_PLANET_GUIDE[n]||d||group){section.append(make('h3','How to observe'),make('p',ENC_STAR_GUIDE[n]||ENC_PLANET_GUIDE[n]||(d?'Extended objects are affected by surface brightness. Start with dark skies and binoculars or a telescope; photos often reveal much more than the eye.':'Locate the reference stars first. The pattern or sector is not a single physical object.')));}
 if(!d&&!group&&s&&!s.p&&!s.unnamed)section.append(encLink('Look up scientific measurements in SIMBAD ↗','https://simbad.cds.unistra.fr/simbad/sim-id?Ident='+encodeURIComponent(s.hip||n)));
 if(d)section.append(encLink('SIMBAD catalogue record ↗','https://simbad.cds.unistra.fr/simbad/sim-id?Ident='+encodeURIComponent(d.alias?.split(' · ')[0]||n)));
 if(!distance&&!d&&s&&!s.p)section.append(make('p','Distance, temperature, age and mass are not available in the local catalogue for this object.','hint'));
 encPhoto(section,n);root.append(section);
}
const encOldDetails=tonObjectDetails;tonObjectDetails=function(n){encOldDetails(n);encSection($('tonContent'),n);};
const encOldDeep=advDeepDetail;advDeepDetail=function(d){encOldDeep(d);encSection(ar,d.n);};
// Include deep-sky objects as a dedicated category without expanding the main navigation.
const encSelect=$('libraryFilter');encSelect.append(new Option('Deep-sky objects','deep'));
const encOldLibrary=tonLibrary;tonLibrary=function(root){if(encSelect.value!=='deep'){encOldLibrary(root);return;}const q=$('tonSearch').value.trim().toLowerCase();const hits=DEEP.filter(d=>`${d.n} ${d.name} ${d.alias} ${d.kind}`.toLowerCase().includes(q));for(const d of hits.slice(0,60)){const b=tonAction(d.n+' · '+d.name,()=>tonObjectDetails(d.n));b.className='ton-library-row';root.append(b);}if(!hits.length)root.append(make('p','No matching object.'));};
