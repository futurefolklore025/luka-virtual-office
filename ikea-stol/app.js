const main = document.querySelector('main');
document.body.classList.add('editorial-trial');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let disposePoemFilm = null;
main.tabIndex = -1;
document.querySelector('.skip').addEventListener('click', e => { e.preventDefault(); main.focus(); main.scrollIntoView(); });
const imageSizes = {"vogue-8": [1650, 2200], "klisab-2": [1500, 2000], "poem-still-1": [1280, 656], "ikea-rac-axstad": [2200, 1238], "thumb-ikea-800": [800, 500], "klisab-process-07": [1620, 2160], "vogue-10": [1650, 2200], "ikea-dining-tonstad": [1800, 1800], "ikea-l3-dishwasher": [2200, 2200], "thumb-klisab": [1600, 1000], "vogue-4": [1650, 2200], "final-offer-film-poster": [1280, 720], "thumb-culture": [1600, 1000], "ira-7": [1275, 1700], "culture-photo-11": [1760, 2200], "ikea-l4-draft": [1400, 1400], "culture-photo-07": [1760, 2200], "ikea-outdoor-small-space": [1800, 1800], "dubrovnik-3": [558, 779], "dubrovnik-2": [557, 779], "klisab-selection-02": [1650, 2200], "ikea-rac-enhet": [2200, 1238], "world-storyboard": [435, 245], "ira-6": [1275, 1700], "ikea-rac-render": [1800, 2400], "klisab-bts": [1500, 2000], "vogue-5": [1650, 2200], "thumb-poem": [1600, 1000], "ikea-cooking-poster": [1080, 1080], "thumb-world-800": [800, 500], "dlji-photo-1": [1760, 2200], "vogue-9": [1650, 2200], "klisab-3": [1500, 2000], "vogue-2": [1500, 2000], "foul-2": [1333, 2000], "ira-1": [1275, 1700], "ikea-outdoor-balcony": [1800, 1800], "final-offer-1": [1920, 1080], "klisab-final-03": [1650, 2200], "world-app-film-poster": [1280, 722], "thumb-vogue": [1600, 1000], "ikea-tonstad-poster": [1080, 1080], "ikea-l4-oven": [2200, 2200], "thumb-ira-800": [800, 500], "ikea-dining-nasinge": [1800, 1800], "klisab-selection-09": [1650, 2200], "ikea-l3-hob": [2200, 2200], "culture-2": [1920, 1080], "klisab-process-16": [1650, 2200], "culture-3": [1920, 1080], "klisab-selection-08": [1650, 2200], "ikea-l3-draft": [1400, 1400], "ikea-oven-silver": [2200, 2200], "ikea-outdoor-courtyard": [1800, 1800], "poem-hero": [1920, 1080], "final-offer-mark": [87, 91], "world-clay": [1659, 933], "klisab-final-14": [1650, 2200], "klisab-selection-04": [1650, 2200], "klisab-final-02": [1650, 2200], "culture-photo-16": [1760, 2200], "final-offer-hero": [1650, 2200], "foul-3": [1333, 2000], "vogue-3": [1500, 2000], "culture-photo-03": [1760, 2200], "thumb-vogue-800": [800, 500], "klisab-selection-11": [1650, 2200], "world-orb-study-poster": [1280, 720], "ikea-oven-open": [2200, 2200], "ikea-tonstad-detail": [1080, 1080], "ira-3": [1275, 1700], "world-orb-study-end": [1280, 720], "ikea-tonstad-action": [1080, 1080], "ikea-l4-microwave": [2200, 2200], "thumb-ira": [1272, 795], "klisab-process-15": [1650, 2200], "culture-photo-19": [1650, 2200], "world-materials": [435, 245], "final-offer-film-end": [1280, 720], "ikea-rac-havstorp": [2200, 1238], "poem-still-4": [1280, 656], "ikea-l3-final": [1400, 1400], "vogue-review": [825, 1610], "thumb-ikea": [1080, 675], "ikea-kitchen": [2200, 2200], "klisab-final-20": [1650, 2200], "ikea-l3-hood": [2200, 2200], "poem-script": [1500, 2000], "culture-1": [1920, 1080], "thumb-final-offer-800": [800, 500], "thumb-poem-800": [800, 500], "vogue-1": [1500, 2000], "foul-1": [1024, 1536], "foul-context": [2200, 1467], "ira-2": [1275, 1700], "thumb-dubrovnik": [1408, 880], "ikea-oven-black": [2200, 2200], "foul-object": [1467, 2200], "thumb-final-offer": [1152, 720], "final-offer-2": [1920, 1080], "culture-photo-09": [1760, 2200], "ikea-l4-hood": [2200, 2200], "klisab-process-05": [1650, 2200], "dlji-photo-2": [1760, 2200], "world-app-film-end": [1280, 722], "poem-still-3": [1280, 656], "foul-wide": [2200, 1467], "dubrovnik-1": [1472, 880], "culture-photo-05": [1760, 2200], "klisab-process-09": [2200, 1238], "klisab-selection-01": [1650, 2200], "ikea-dining-dark": [1800, 1800], "ira-5": [1275, 1700], "thumb-klisab-800": [800, 500], "vogue-6": [1650, 2200], "ikea-l4-final": [1400, 1400], "thumb-world": [1152, 720], "vogue-7": [1650, 2200], "ira-4": [1300, 1608], "ikea-cooking-detail": [1080, 1080], "ikea-l4-hood-detail": [2200, 2200], "ikea-cooking-action": [1080, 1080], "ikea-rac-blockout": [721, 965], "klisab-1": [1500, 2000], "poem-still-2": [1280, 656], "thumb-culture-800": [800, 500], "klisab-selection-20": [1650, 2200], "dlji-photo-3": [1760, 2200], "klisab-process-04": [1650, 2200], "culture-photo-08": [1760, 2200], "thumb-dubrovnik-800": [800, 500]};
imageSizes["thumb-vogue-summer"]=[1600,1000];imageSizes["vogue-summer-paper"]=[1760,2200];imageSizes["vogue-summer-red"]=[1760,2200];imageSizes["vogue-summer-yellow"]=[1650,2200];
imageSizes["thumb-culture-people"]=[1600,1000];
imageSizes["vogue-summer-study-a"]=[436, 545];imageSizes["vogue-summer-study-b"]=[436, 545];imageSizes["vogue-summer-cutout-final"]=[900, 1200];
imageSizes["process-klisab-plan"]=[765, 200];imageSizes["process-culture-person-notes"]=[743, 990];imageSizes["process-culture-red-person"]=[743, 990];imageSizes["process-culture-group-notes"]=[734, 978];imageSizes["process-culture-red-group"]=[734, 978];
imageSizes["klisab-led-set-wide"]=[970, 728];
imageSizes["klisab-social-space"]=[613, 765];imageSizes["klisab-social-portrait"]=[313, 418];imageSizes["klisab-social-cloth"]=[349, 465];
imageSizes["klisab-social-portrait-hq"]=[1256,1675];imageSizes["klisab-social-cloth-hq"]=[1256,1675];
imageSizes["ikea-dining-kitchen-hq"]=[1800,1800];
imageSizes["ira-kneeling-hq"]=[1511, 2017];imageSizes["ira-kneeling-wide-hq"]=[1511, 1137];imageSizes["ira-onset-left-hq"]=[1010, 1350];imageSizes["ira-onset-center-hq"]=[1010, 1352];imageSizes["ira-onset-right-hq"]=[1006, 1350];imageSizes["ira-taillight-hq"]=[1511, 2017];imageSizes["ira-alt2-1-hq"]=[1510, 2016];imageSizes["ira-alt2-2-hq"]=[1511, 2017];imageSizes["ira-alt-1-hq"]=[1364, 1832];imageSizes["ira-alt-2-hq"]=[1364, 1832];imageSizes["ira-open-1-hq"]=[1518, 2022];imageSizes["ira-open-2-hq"]=[1520, 2026];imageSizes["ira-open-3-hq"]=[1511, 2017];imageSizes["ira-silver-pose-hq"]=[1500, 2000];imageSizes["ira-blue-portrait-hq"]=[1500, 2000];imageSizes["ira-glove-portrait-hq"]=[1500, 2000];imageSizes["ira-garment-detail-hq"]=[1500, 2000];imageSizes["ira-nose-portrait-hq"]=[1500, 2000];imageSizes["ira-bts-styling-hq"]=[1500, 2000];imageSizes["ira-bts-preparation-hq"]=[1500, 2000];imageSizes["ira-edit-review-hq"]=[2000, 1322];
imageSizes['culture-red-portrait-hq']=[1760,2200];
imageSizes['culture-blue-book-hq']=[1760,2200];
imageSizes['culture-sofa-gradient']=[484,646];imageSizes['culture-group-outline']=[734,978];
imageSizes['final-offer-street']=[2160,2880];imageSizes['final-offer-city-model']=[2160,2880];
imageSizes['poem-inside-car']=[2000,1500];imageSizes['poem-night-performance']=[1500,2000];
imageSizes['world-storyboard']=[1737,980];imageSizes['world-materials']=[1737,980];imageSizes['vogue-summer-cutout-final']=[2250,3000];
imageSizes['rise-world-glass-1']=[1024,1365];imageSizes['rise-world-glass-2']=[1024,1365];imageSizes['process-world-storyboard']=[1600,428];imageSizes['process-world-storyboard-en']=[1600,428];
imageSizes['ikea-mobile-l3']=[968,1988];imageSizes['ikea-mobile-l4']=[968,1988];
imageSizes['ikea-mobile-kitchen']=[968,1988];
imageSizes['ikea-phone-clean-shell']=[968,1988];imageSizes['ikea-frillesbo-open-still']=[1080,1080];imageSizes['ikea-frillesbo-still']=[1080,1080];
imageSizes["skyn-product"]=[1800, 2400];
imageSizes["skyn-red"]=[1800, 2400];
imageSizes["skyn-hand"]=[1024, 768];
imageSizes["skyn-desktop"]=[1524, 872];
imageSizes["skyn-mobile"]=[1080, 1350];
imageSizes["thumb-skyn"]=[1600, 1000];
imageSizes["thumb-skyn-800"]=[800, 500];
imageSizes['pet-pak-01']=[2048,2560];imageSizes['pet-pak-03']=[2048,2560];imageSizes['pet-pak-04']=[2048,2560];imageSizes['pet-pak-05']=[2048,2560];imageSizes['thumb-pet-pak']=[1600,1000];imageSizes['thumb-pet-pak-800']=[800,500];
Object.assign(imageSizes,{"mammii-gold": [2000, 2500], "mammii-red": [2000, 2500], "mammii-pink": [1440, 1700], "supplement-posters": [1405, 580], "supplement-keychain": [699, 873], "supplement-stickers": [699, 873], "thumb-mammii": [1600, 1000], "thumb-supplement": [1600, 1000]});
Object.assign(imageSizes,{'supplement-poster-blue':[463,580],'supplement-poster-pink':[463,580],'supplement-poster-names':[463,580],'supplement-type-rule':[660,500]});
Object.assign(imageSizes,{"mammii-silver-scene": [2048, 2560], "mammii-red-total": [2048, 2560], "supplement-matches": [916, 880], "supplement-figure": [779, 880], "supplement-pattern": [1053, 554], "klisab-mobile-collage": [627, 1287], "klisab-mobile-device": [627, 1287], "klisab-mobile-panels": [627, 1287]});
Object.assign(imageSizes,{"mammii-colour-1":[3277,4096],"mammii-colour-2":[3277,4096],"mammii-colour-3":[3277,4096]});
Object.assign(imageSizes,Object.fromEntries([1,2,3,4,5].map(i=>[`mammii-opening-${i}`,[1800,2250]])));
imageSizes["mammii-treatment-mobile-adapted"]=[1125,2751];
Object.assign(imageSizes,{'one618-gallery':[1000,1250],'one618-tripod':[1600,2000],'one618-poster':[960,1200],'thumb-one618':[1600,1000],'thumb-one618-800':[800,500]});
const imagePath = key => key.startsWith('one618-')?`trial-media/one618/${key.slice(7)}.webp`:key.startsWith('thumb-one618')?`trial-media/one618/${key.endsWith('-800')?'thumb-800':'thumb'}.webp`:key==='thumb-supplement-new-photo'?'trial-media/thumb-supplement-clean-strip.webp':key==='thumb-supplement-new-photo-800'?'trial-media/thumb-supplement-clean-strip-800.webp':`assets/${key}.${key==='thumb-vogue-summer-hq'||key.startsWith('vogue-summer-')?'webp':key.endsWith('-hq')?'jpg':'webp'}`;
const img = (key, alt, attrs = '') => {const [w,h]=imageSizes[key]||[1500,2000];return `<img src="${imagePath(key)}?v=44" width="${w}" height="${h}" alt="${alt}" ${attrs}>`;};
let lastRoute = '', observer, mediaObserver, frame = 0, disposeRise, disposeScroll, disposeCaptions;
const external = (url, label, cls = 'text-link') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener">${label}</a>`;
const cv = () => external('assets/Luka-Kedzo-CV.pdf?v=20261207-v11', 'CV (PDF)');
const linkedIn='https://www.linkedin.com/in/lukakedzo/';
const instagram='https://www.instagram.com/k_dz.o/';
const social=()=>`${external(instagram,'Instagram')}${external(linkedIn,'LinkedIn')}${cv()}`;
function contact(){return `<section class="contact" id="contact"><p class="eyebrow">Contact</p><div><h2>Let’s make<br>something matter.</h2><a class="contact-email" href="mailto:luka@future-folklore.com">luka@future-folklore.com</a><p class="contact-note">Based in Zagreb, Croatia. Working internationally.</p><div class="contact-links">${social()}${external('https://future-folklore.com/','Future Folklore')}</div></div></section>`;}
imageSizes["thumb-skyn-hand"]=[2000,1250];imageSizes["thumb-culture-red"]=[1467,917];
imageSizes["thumb-supplement-matches"]=[916,880];
imageSizes["thumb-pet-pak-screen"]=[1600,1000];
imageSizes["thumb-supplement-waiting"]=[1080,1350];
imageSizes["thumb-supplement-landscape"]=[1600,1000];
imageSizes["thumb-supplement-photo-outline"]=[1600,1000];
imageSizes["thumb-supplement-original-diptych"]=[1600,1000];
imageSizes["thumb-supplement-diptych-clean"]=[1600,1000];
imageSizes["thumb-supplement-crespo-outline"]=[1600,1000];
imageSizes["thumb-supplement-new-photo"]=[2560,1600];
Object.assign(imageSizes,{"supplement-final-poster-names": [1389, 1740], "supplement-final-poster-blue": [1389, 1740]});
Object.assign(imageSizes,{"supplement-final-lollipop": [1405, 903], "supplement-final-lift": [2096, 2619], "supplement-final-matchbox": [2096, 2619]});
Object.assign(imageSizes,{"supplement-palette-final":[1405,675]});
Object.assign(imageSizes,{"supplement-final-wordmark": [1405, 781], "supplement-final-chess": [1536, 1536], "supplement-final-jersey": [1536, 1920], "supplement-final-sofa": [960, 768], "supplement-final-stickers": [1077, 1350], "supplement-final-keychain": [2214, 2767], "supplement-final-waiting": [2160, 2700]});
imageSizes["thumb-dubrovnik-gesture"]=[1600,1000];
imageSizes["thumb-vogue-summer-hq"]=[2400,1500];imageSizes["vogue-summer-paper-hq"]=[3000,3750];imageSizes["vogue-summer-red-hq"]=[3000,3750];imageSizes["vogue-summer-yellow-hq"]=[2812, 3750];
imageSizes['mammii-treatment-desktop']=[1440,1074];imageSizes['mammii-treatment-mobile']=[375,814];
const featuredMedia = {
 'one618':{thumb:'one618',alt:'Sculptural tripod structure in cool blue light'},
 'mammii':{thumb:'mammii',alt:'Sculptural gold jewellery in light and shadow'},
 'supplement-works':{thumb:'supplement-new-photo',alt:'Supplement Works original photograph and socks detail with white outline Supplement Crespo lettering and lime brand strip'},
 'pet-pak':{thumb:'pet-pak-screen',video:'pet-pak-presentation.mp4',alt:'Pet Pak presentation loop within a small screen'},
 'skyn':{thumb:'skyn-hand',alt:'A hand and suspended droplets in cool blue light'},
 'klisab':{thumb:'klisab'},'vogue-adria':{thumb:'vogue-summer-hq',alt:'Amber perfume photograph assembled from fragments on a warm red surface'},
 'ikea':{thumb:'ikea',video:'ikea-tonstad.mp4',position:'50% 20%'},
 'flabbergast-culture':{thumb:'culture-red',alt:'Red cut-out visual proposal showing the Flabbergast team'},
 'world-world-app':{thumb:'world',video:'world-app-film.mp4'},
 'final-offer':{thumb:'final-offer',video:'final-offer-film.mp4'},
 'dubrovnik-summer-festival':{thumb:'dubrovnik-gesture',alt:'Cactus pads shaped by directional light, resembling an upright figure and gesture'},'ira-rumora':{thumb:'ira'},'a-poem-unfair':{thumb:'poem'}
};
const featuredLabels={'one618':'Film · Art direction · Sound','mammii':'Visual direction · CGI','supplement-works':'Art direction · Visual identity','pet-pak':'Art direction · Photography · Film','skyn':'Brand direction · Digital','klisab':'Fashion · Photography · Motion','vogue-adria':'Art direction · Photography','ikea':'Product imagery · Film','flabbergast-culture':'People · Photography · Film','world-world-app':'Concept · CGI art direction','final-offer':'Concept · Brand motion','dubrovnik-summer-festival':'Photography · Culture','ira-rumora':'Fashion · Image experiments','a-poem-unfair':'Performance · Film'};
function featured(p,i){
 const m=featuredMedia[p.slug],key='thumb-'+m.thumb,[w,h]=imageSizes[key];
 const media=m.video?`<video width="${w}" height="${h}" style="object-position:${m.position||'50% 50%'}" muted loop playsinline preload="none" poster="assets/${key}.webp" aria-label="${p.name}: selected film" data-video="assets/${m.video}"${m.mobileSrc?` data-video-mobile="assets/${m.mobileSrc}"`: ''}></video>`:img(key,m.alt||p.alt[0],`srcset="${imagePath(key+'-800')}?v=44 800w, ${imagePath(key)}?v=44 ${w}w" sizes="100vw" ${i===0?'fetchpriority="high"':'loading="lazy"'} decoding="async"`);
 return `<article class="featured-work featured-${p.slug}"><a class="featured-media landscape-thumb" href="#/work/${p.slug}" aria-label="Open ${p.name}">${media}</a><div class="featured-label-rail"><div class="featured-meta"><h3><a href="#/work/${p.slug}">${p.name}</a></h3><p>${featuredLabels[p.slug]||p.kind}</p><a class="case-entry" href="#/work/${p.slug}" aria-label="Explore ${p.name}"><span>View case</span></a></div></div></article>`;
}
function referenceIndex(){return `<section class="reference-index" aria-label="Practice at a glance"><details class="index-group" open><summary>Areas of work</summary><div class="index-content"><ul>${profile.services.map(c=>`<li>${c}</li>`).join('')}</ul></div></details><details class="index-group"><summary>Selected commissions & collaborations</summary><div class="index-content"><ul>${profile.commissions.map(c=>`<li>${c}</li>`).join('')}</ul><p class="index-note">Across Future Folklore and contract roles; commissioned directly and through agencies.</p></div></details><details class="index-group"><summary>Online press</summary><div class="index-content"><ul>${profile.press.filter(c=>c[3]).map(c=>`<li>${external(c[3],c[2].split(' · ')[0]+' · '+c[0],'index-link')}</li>`).join('')}</ul><h2>Print publications</h2><ul>${profile.press.filter(c=>!c[3]).map(c=>`<li>${c[1]}</li>`).join('')}</ul></div></details><details class="index-group"><summary>Collections</summary><div class="index-content"><ul>${profile.collections.map(c=>`<li>${external(c[2],c[0],'index-link')}</li>`).join('')}</ul><h2>Recognition</h2><ul><li>Ivan Kožarić Award · First prize, 2021</li><li>Grand Prix · 33rd Youth Salon, 2016</li></ul></div></details><details class="index-group"><summary>Teaching & mentoring</summary><div class="index-content"><ul><li>Drugi kadar — School of Art Photography</li><li>Tošo Dabac Archive / MSU Zagreb</li><li>University of Dubrovnik</li></ul></div></details><details class="index-group"><summary>Selected collaborators</summary><div class="index-content"><ul>${profile.collaborators.map(c=>`<li>${c}</li>`).join('')}</ul><p class="index-note">Project-specific contributions are credited within each case.</p></div></details></section>`;}
function riseOverview(){return `<section class="rise-overview" aria-label="Selected moments"><div class="reel"><div class="stage" tabindex="0" aria-label="Animated work overview. Use left and right arrow keys to browse."></div><div class="transport"><div class="caption"><span id="project-name">IKEA · TONSTAD</span><span id="project-type">Concept · Script · Shooting plan</span></div><div class="buttons"><button id="previous" aria-label="Previous scene">Previous</button><button id="toggle" aria-label="Pause animation">Pause</button><button id="next" aria-label="Next scene">Next</button></div></div><div class="timeline" aria-label="Choose a scene"></div></div></section>`;}
function homeProjects(){
 const ordered=[...projects];
 const cultureIndex=ordered.findIndex(p=>p.slug==='flabbergast-culture');
 const iraIndex=ordered.findIndex(p=>p.slug==='ira-rumora');
 if(cultureIndex>iraIndex && iraIndex>=0){const [culture]=ordered.splice(cultureIndex,1);ordered.splice(iraIndex,0,culture);}
 const oneIndex=ordered.findIndex(p=>p.slug==='one618');
 if(oneIndex>=0){const [one]=ordered.splice(oneIndex,1);ordered.splice(ordered.findIndex(p=>p.slug==='flabbergast-culture')+1,0,one);}
 return ordered;
}
function selectedWork(){
 const ordered=homeProjects(), compact=new URLSearchParams(location.search).get('layout')==='compact';
 const label='<div class="editorial-label all-works-heading"><h2><a href="#/work">All Works</a></h2><p>Concepts, images, films and objects.</p></div>';
 if(!compact)return `<section id="work" class="featured-section">${label}${ordered.map(featured).join('')}</section>`;
 return `<section id="work" class="featured-section hierarchy-preview">${label}${ordered.slice(0,8).map(featured).join('')}<section class="further-work" aria-label="Further selected work"><div class="editorial-label"><h2>Further selected work</h2></div><div class="further-work-grid">${ordered.slice(8).map((p,i)=>featured(p,i+8)).join('')}</div></section></section>`;
}
function workIndex(){
 return `<section class="work-index"><header class="work-index-heading"><h1>All Works</h1><p>Concepts, images, films and objects.</p></header><div class="work-index-grid">${homeProjects().map((p,i)=>{const m=featuredMedia[p.slug],key='thumb-'+m.thumb,[w]=imageSizes[key];return `<article class="work-index-card"><a class="work-index-image" href="#/work/${p.slug}" aria-label="Open ${p.name}">${img(key,m.alt||p.alt[0],`srcset="${imagePath(key+'-800')}?v=44 800w, ${imagePath(key)}?v=44 ${w}w" sizes="(max-width:600px) 50vw,33vw" ${i<6?'loading="eager"':'loading="lazy"'} decoding="async"`)}</a><h2><a href="#/work/${p.slug}">${p.name}</a></h2><p>${featuredLabels[p.slug]||p.kind}</p></article>`;}).join('')}</div></section>`;
}
function home(){return `<section class="editorial-intro"><h1 class="name-window" aria-label="Luka Kedžo"><span class="name-track" aria-hidden="true"><span>Luka Kedžo</span><span>Luka Kedžo</span></span></h1><div class="intro-statement"><p class="eyebrow">Art direction<br>& image-making</p><div><p>I shape ideas through visual and physical experimentation.</p><p class="intro-detail">Artist & co-founder of Future Folklore. Zagreb.</p></div></div></section>${riseOverview()}${selectedWork()}<section class="home-info"><p class="eyebrow">The practice</p><div><h2>Between the image<br>and the physical world.</h2><p>My background in photography and cinematography connects commissioned image-making with an independent practice of installations, objects and performance.</p><div class="intro-links"><a class="text-link" href="#/about">Experience & full profile</a>${external('https://lukakedzo.com/','Independent art practice')}</div></div></section>${contact()}${referenceIndex()}`;}
function motion(m, title, hero=false) {
 if(m.driveId) return `<figure class="case-film ${hero?'case-opening-film':''}"><iframe class="case-drive-film" src="https://drive.google.com/file/d/${m.driveId}/preview" title="${title}: ${m.label}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe><figcaption>${m.label}</figcaption></figure>`;
 const frame = hero && m.src === "ikea-tonstad.mp4";
 const boardScreen = hero && m.src === 'final-offer-film.mp4';
 const air = boardScreen && document.documentElement.dataset.mockup === 'air';
 const finalFold = boardScreen && !air && document.documentElement.dataset.mockup !== 'board';
 const foldedDevice = finalFold || (frame && document.documentElement.dataset.mockup === 'fold');
 let device = '';
 if (foldedDevice) device = 'tonstad-device foldable-device';
 else if (frame) device = 'tonstad-device';
 else if (boardScreen) device = 'final-offer-board-screen';
 let foldFrames = '';
 if (foldedDevice) {
   const times = finalFold ? [0.6,2,3.8,5.5] : [2,6,10,15];
   const prefix = finalFold ? 'final-offer-frame' : 'tonstad-detail';
   foldFrames = `<div class="tonstad-frames" role="group" aria-label="${title} film frames">${times.map(t => `<button type="button" data-seek="${t}" aria-label="Play from ${t} seconds"><img src="assets/${prefix}-${t}.jpg" alt=""></button>`).join('')}</div>`;
 }

 return `<figure${m.id?` id="case-${m.id}"`:''} class="case-film ${hero?'case-opening-film':''}">${air?'<div class="air-stage"><div class="air-computer">':device?`<div class="${device}">`:''}<video width="${m.width}" height="${m.height}" ${m.controls===false?'':'controls'} ${m.resilient?'data-resilient-film':'autoplay'} muted loop playsinline webkit-playsinline preload="none"${m.autoplayOnly?' data-autoplay-only':''} poster="${m.posterPath||'assets/'+(m.posterSrc||m.poster+'.webp')}" aria-label="${title?title+': ':''}${m.label}" data-video="${m.srcPath||'assets/'+m.src}"${m.mobileSrc?` data-video-mobile="assets/${m.mobileSrc}"`: ''}></video>${foldFrames}${air?'</div></div>':device?'</div>':''}<figcaption>${m.soundToggle?`<span>${m.label}</span><button type="button" class="text-link film-sound-toggle" aria-pressed="false" aria-label="Turn on ONE.618 sound">Sound on</button>`:m.label}${m.credit?`<br>${m.credit}`:''}</figcaption></figure>`;
}
function mediaFigure(x){
 if(x.supDevice)return `<figure class="sup-device" aria-label="Supplement colour palette on a small device screen"><div class="sup-device-crop"><span class="sd-contact" aria-hidden="true"></span><div class="sup-device-stage"><div class="sd-screen"><span class="sd-colour"></span><video class="sd-video" muted playsinline preload="none" poster="assets/supplement-monogram-poster.webp" data-src="assets/supplement-monogram.mp4" hidden></video></div><img class="sd-housing" src="assets/supplement-device-housing.webp" alt="Small device showing the Supplement palette" loading="lazy" decoding="async"><img class="sd-glass" src="assets/supplement-device-glass.webp" alt="" loading="lazy" decoding="async"><button class="sd-key sd-key-colour" type="button" aria-label="Next colour"></button><button class="sd-key sd-key-mark" type="button" aria-label="Play the mark"></button></div></div></figure>`;
 if(x.deviceVideo)return `<figure class="trial-device-figure"><div class="trial-device-composite">${img(x.key,'','aria-hidden="true" loading="lazy" decoding="async"')}<div class="trial-device-screen"><video class="trial-device-video" width="1080" height="1350" muted loop autoplay playsinline webkit-playsinline preload="none" poster="${x.deviceVideo.poster}" aria-label="${x.alt}" data-video="${x.deviceVideo.src}"></video></div>${img(x.key,'','class="trial-device-hardware" aria-hidden="true" loading="lazy" decoding="async"')}</div><figcaption><span>${x.caption}</span><button class="text-link trial-device-toggle" type="button" aria-label="${reduce.matches?'Play':'Pause'} KLISAB collage motion">${reduce.matches?'Play':'Pause'}</button></figcaption></figure>`;
 return `<figure>${x.srcPath?`<img src="${x.srcPath}" width="${imageSizes[x.key][0]}" height="${imageSizes[x.key][1]}" alt="${x.alt}" loading="lazy" decoding="async">`:x.svg?`<img src="assets/${x.key}.svg?v=78" width="${imageSizes[x.key][0]}" height="${imageSizes[x.key][1]}" alt="${x.alt}" loading="lazy" decoding="async">`:img(x.key,x.alt,'loading="lazy" decoding="async"')}${x.caption||x.link?`<figcaption>${x.caption||''}${x.link?` · ${external(x.link,x.linkLabel||'View project')}`:''}</figcaption>`:''}</figure>`;
}
function phoneMockup(x){
 if(!x.phoneMedia)return img(x.key,x.alt,'loading="lazy" decoding="async"');
 const shell=img('ikea-phone-clean-shell','','class="phone-shell" loading="lazy" decoding="async"');
 const media=x.video?`<video class="phone-post" width="1080" height="1080" muted loop autoplay playsinline webkit-playsinline preload="none" poster="assets/${x.key}.webp" aria-label="${x.alt}" data-video="assets/${x.video}"></video>`:img(x.key,x.alt,'class="phone-post" loading="lazy" decoding="async"');
 return `<div class="phone-composite">${shell}${media}<img class="phone-post-actions" src="assets/ikea-phone-clean-actions.webp" alt="" loading="lazy" decoding="async"></div>`;
}
function nasingeProductInterface(){
 const icons = {
  user: '<circle cx="12" cy="7" r="3.5"/><path d="M4 20c0-6.5 4-8 8-8s8 1.5 8 8"/>',
  heart: '<path d="M12 20S3 14 3 8a4.8 4.8 0 0 1 9-2 4.8 4.8 0 0 1 9 2c0 6-9 12-9 12Z"/>',
  basket: '<path d="M2 9h20l-3 10H5L2 9Z"/><rect x="9" y="3" width="6" height="10" rx="3"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  search: '<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/>'
 };
 const icon = key => `<svg class="pip-icon pip-icon-${key}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`;
 return `<div class="nasinge-head">
  <img class="nasinge-brand" src="assets/ikea-brand.svg" width="100" height="40" alt="IKEA">
  <div class="nasinge-nav"><span>Products</span><span>Rooms</span><span>Deals</span><span>Design &amp; ideas</span><span>Services</span></div>
  <span class="nasinge-search">${icon('search')}What are you looking for?</span>
  <div class="nasinge-tools">${icon('user')}<span>Hej! Log in or sign up</span>${icon('heart')}${icon('basket')}${icon('menu')}</div>
 </div>
 <div class="nasinge-crumbs">Products › Tables &amp; chairs › Dining furniture › Dining chairs › Upholstered chairs › NÄSINGE Chair</div>
 <div class="nasinge-details">
  <u>More from the NÄSINGE series</u>
  <strong class="nasinge-blue">IKEA Family price</strong>
  <b>NÄSINGE</b><span>Chair, dark-brown stained/Kilanda light beige</span>
  <strong class="nasinge-price">$52<sup>.00</sup></strong>
  <strong class="nasinge-blue">20% off, save $13.00</strong>
  <small>Regular price: $65.00<br>Price valid Dec 1, 2026 – Dec 21, 2026 or while supply lasts</small>
  <span class="nasinge-rating">★★★★☆ &nbsp; (242)</span>
  <small>A bit screwdriver is required to assemble this chair, sold separately as a part of TRIXIG 15-piece toolset. To help protect floors from scratches, complete with TRIXIG stick-on floor protectors, sold separately.</small>
  <b class="nasinge-choice">Choose color</b><span>Dark brown stained/Kilanda light beige</span>
  <span class="nasinge-swatches" role="img" aria-label="Two chair finishes"></span>
  <b>How to get it</b><u>Check delivery and in-stock availability</u>
  <div class="nasinge-order"><span>− &nbsp; 1 &nbsp; +</span><b>Add to bag</b></div>
 </div>`;
}
function ikeaProductPage(section){
 const product=section.productPage, moving=!!section.video;
 const h=product==='tonstad'?877:837;
 const media=moving?`<video class="ikea-pip-motion" width="1080" height="1080" muted loop autoplay playsinline webkit-playsinline preload="none" poster="assets/${section.video.poster}.webp" aria-label="NÄSINGE chair motion within IKEA’s product-page interface" data-video="assets/${section.video.src}"></video>`:'<img class="ikea-pip-mobile-photo" src="assets/ikea-dining-tonstad.webp" width="1800" height="1800" alt="TONSTAD room imagery in IKEA’s mobile product gallery" loading="lazy" decoding="async">';
 const footer=section.compactInterface&&product==='nasinge'
  ? '<div class="pip-mobile-product"><p class="pip-product-name">NÄSINGE</p><p class="pip-product-description">Chair, dark-brown stained/Kilanda light beige</p></div>'
  : `<div class="pip-mobile-footer-crop"><img class="ikea-pip-mobile-footer" src="assets/ikea-${product}-pip-mobile-footer.webp" width="375" height="${product==='tonstad'?173:303}" alt="${product==='tonstad'?'TONSTAD':'NÄSINGE'} product details on IKEA" loading="lazy" decoding="async"></div>`;
 const label=moving?'NÄSINGE · Chair motion · 00:15':'TONSTAD · Room imagery';
 return `<section id="case-${section.id}" class="case-chapter application-chapter">${section.title?`<div class="case-chapter-heading"><h2>${section.title}</h2></div>`:''}<figure class="ikea-pip-figure"><div class="ikea-pip-screen ikea-pip-${product}${section.compactInterface?' ikea-pip-compact':''}"><picture><img src="assets/ikea-${product}-pip-desktop.webp" width="1425" height="${h}" alt="${product==='tonstad'?'TONSTAD dining room photograph in IKEA’s actual product page, with its gallery and product details':'IKEA’s actual NÄSINGE product page with its image gallery and chair information'}" loading="lazy" decoding="async"></picture>${product==='nasinge'?nasingeProductInterface():`<div class="pip-mobile-header-crop"><img class="ikea-pip-mobile-header" src="assets/ikea-${product}-pip-mobile-header.webp" width="375" height="280" alt="IKEA mobile website header" loading="lazy" decoding="async"></div>`}${media}${footer}</div><figcaption><span class="pip-caption-text"><span class="pip-caption-title">${label}</span><span class="pip-caption-source">IKEA product-page interface · ${external(section.sourceUrl,'View on IKEA')}</span></span>${moving?`<button class="text-link pip-motion-toggle" type="button" aria-label="${reduce.matches?'Play':'Pause'} NÄSINGE motion">${reduce.matches?'Play':'Pause'}</button>`:''}</figcaption></figure>${section.text||section.video?.credit?`<div class="case-chapter-copy">${section.text?`<p>${section.text}</p>`:''}${section.video?.credit?`<p class="pip-credit">${section.video.credit}</p>`:''}</div>`:''}</section>`;
}
function mountPipControls(){
 document.querySelectorAll('.ikea-pip-figure').forEach(figure=>{
  const video=figure.querySelector('video'),button=figure.querySelector('.pip-motion-toggle');if(!video||!button)return;
  const label=()=>{const verb=video.paused?'Play':'Pause';button.textContent=verb;button.setAttribute('aria-label',`${verb} NÄSINGE motion`);};
  button.addEventListener('click',()=>{if(video.paused){delete video.dataset.userPaused;if(!video.getAttribute('src')){video.src=video.dataset.video;video.load();}video.play().catch(()=>{});}else video.pause();});
  video.addEventListener('play',label);video.addEventListener('pause',label);label();
 });
}
function websiteTreatment(section){
 const [desktop,mobile]=section.images;
 return `<section id="case-${section.id}" class="case-chapter application-chapter treatment-chapter"><div class="case-chapter-heading treatment-heading"><h2>${section.title}</h2><p>${section.text}</p></div><div class="treatment-views"><figure class="treatment-desktop"><a href="assets/${desktop.key}.webp" target="_blank" rel="noopener" aria-label="View desktop website treatment at full size">${img(desktop.key,desktop.alt,'loading="lazy" decoding="async"')}</a><figcaption>${desktop.caption} · ${external('assets/'+desktop.key+'.webp','View full size')}</figcaption></figure><figure class="treatment-mobile"><div class="treatment-phone-shell"><div class="treatment-phone-screen"><div class="treatment-phone-status" aria-hidden="true"><span>11:49</span><span class="treatment-status-icons"><span class="treatment-cell"><i></i><i></i><i></i><i></i></span><span class="treatment-wifi"></span><span class="treatment-battery"></span></span></div>${img(mobile.key,mobile.alt,'loading="lazy" decoding="async"')}</div></div><figcaption>${mobile.caption}</figcaption></figure></div></section>`;
}
function applicationSequence(section){
 if(section.application==='treatment')return websiteTreatment(section);
 if(section.application==='ikea-pip')return ikeaProductPage(section);
 if(section.application==='browser')return `<section id="case-${section.id}" class="case-chapter application-chapter">${section.title?`<div class="case-chapter-heading"><h2>${section.title}</h2></div>`:''}<figure class="application-browser actual-browser"><div class="browser-address"><span class="browser-lights" aria-hidden="true"><i></i><i></i><i></i></span><span>${section.browserUrl}</span></div><img src="assets/${section.images[0].key}.webp?v=47" alt="${section.images[0].alt}" width="880" height="830" loading="lazy" decoding="async"><figcaption><span class="application-caption-label">${section.images[0].caption||'Archived website view.'}</span>${external(section.sourceUrl,'View case on Flabbergast')}</figcaption></figure>${section.text?`<div class="case-chapter-copy"><p>${section.text}</p></div>`:''}</section>`;

 const phones=section.application==='phones';
 const cards=section.images.map(x=>phones?`<figure>${phoneMockup(x)}${x.caption?`<figcaption>${x.caption}</figcaption>`:''}</figure>`:`<figure class="application-laptop"><div class="laptop-display"><div class="laptop-screen"><img src="assets/${x.key}.webp?v=44" alt="${x.alt}" loading="lazy" decoding="async"></div></div><div class="laptop-base" aria-hidden="true"></div><figcaption>${x.caption||''}</figcaption></figure>`).join('');
 return `<section id="case-${section.id}" class="case-chapter application-chapter">${section.title?`<div class="case-chapter-heading"><h2>${section.title}</h2></div>`:''}<div class="${phones?'application-phones':'application-laptops'}">${cards}</div>${section.text?`<div class="case-chapter-copy"><p>${section.text}</p></div>`:''}</section>`;
}
function cameraSection(section){
 const frames=section.images.map((x,i)=>`<img class="exp-frame${i?'':' on'}" src="${imagePath(x.key)}?v=44" alt="${x.alt}" data-caption="${x.caption||''}" ${i?'loading="lazy"':'fetchpriority="low"'} decoding="async">`).join('');
 return `<section id="case-${section.id}" class="case-chapter exp-camera-chapter">${section.title?`<div class="case-chapter-heading"><h2>${section.title}</h2></div>`:''}<figure class="exp-wall"><div class="exp-camera exp-camera-3d" role="button" tabindex="0" aria-label="Camera screen showing image experiments. Activate to see the next image."><img class="ec-cord" src="assets/camera-device-cord.webp" alt="" decoding="async"><div class="exp-screen">${frames}<div class="exp-flash"></div><span class="exp-count">01/${String(section.images.length).padStart(2,'0')}</span></div><img class="ec-body" src="assets/camera-device-body.webp" alt="" decoding="async"><img class="ec-glare" src="assets/camera-device-glare.webp" alt="" decoding="async"></div><figcaption>${section.images[0].caption||''}</figcaption></figure></section>`;
}
function mediaSequence(section){
 if(section.camera)return cameraSection(section);
 if(section.group)return `<section id="case-${section.id}" class="case-chapter trial-group">${section.title?`<div class="case-chapter-heading"><h2>${section.title}</h2></div>`:''}<div class="trial-group-content">${section.group.map(mediaSequence).join('')}</div></section>`;
 if(section.application)return applicationSequence(section);
 const items=section.images||[],rows=[];
 if(section.layout==='storyboard')rows.push(`<div class="case-media-row world-storyboard"><figure><div class="world-storyboard-track" tabindex="0" role="region" aria-label="Four storyboard panels. Scroll horizontally to explore.">${img(items[0].key,items[0].alt,'loading="lazy" decoding="async"')}</div><figcaption><span>${items[0].caption}</span><span class="world-storyboard-hint">Swipe to explore</span></figcaption></figure></div>`);
 else if(section.layout==='brand-reveal')rows.push(`<div class="case-media-row case-media-single final-offer-reveal">${items.map(mediaFigure).join('')}</div>`);
 else if(section.layout==='pair')rows.push(`<div class="case-media-row case-media-pair ${section.mediaClass||''}">${items.map(mediaFigure).join('')}</div>`);
 else if(section.layout==='trio')rows.push(`<div class="case-media-row case-media-trio">${items.map(mediaFigure).join('')}</div>`);
 else for(let i=0;i<items.length;){
  const a=items[i],size=imageSizes[a.key];
  const pair=size[0]<=size[1] && items[i+1] && imageSizes[items[i+1].key][0]<=imageSizes[items[i+1].key][1];
  const row=items.slice(i,i+(pair?2:1));i+=row.length;
  rows.push(`<div class="case-media-row ${pair?'case-media-pair':'case-media-single'+(size[0]<size[1]?' case-portrait-single':'')}">${row.map(mediaFigure).join('')}</div>`);
 }
 return `<section ${section.id?`id="case-${section.id}"`:''} class="case-chapter ${section.process?'case-development':''}${section.mobileOnly?' case-mobile-only':''}">${section.title?`<div class="case-chapter-heading"><h2>${section.title}</h2>${section.text&&!section.copyBelow?`<p>${section.text}</p>`:''}</div>`:''}${section.video?motion(section.video,section.title).replace('class="case-film ',section.video.mockup==='tablet'?'class="case-film mammii-tablet-film ':'class="case-film '):''}${rows.join('')}${section.copyBelow&&section.text?`<div class="case-chapter-copy"><p>${section.text}</p></div>`:''}</section>`;
}
function projectVideo(p){
 const film=motion({src:p.video,poster:p.videoPoster||p.cover,width:p.slug==='klisab'?720:1280,height:p.slug==='klisab'?1280:722,label:p.videoLabel},p.name);
 return p.videoCompanion?`<div class="case-film-pair">${film}${mediaFigure(p.videoCompanion)}</div>`:film;
}
function worldDevice(m){return `<figure class="world-device case-film" aria-label="World App · selected film in a glass screen device"><div class="world-device-stage"><span class="wd-contact" aria-hidden="true"></span><video class="wd-film" width="${m.width}" height="${m.height}" muted loop autoplay playsinline webkit-playsinline preload="none" poster="assets/${m.poster}.webp" aria-label="${m.label}" data-video="assets/${m.src}"></video><img class="wd-body" src="assets/world-device-body.webp" alt="Device with a ribbed glass screen showing the World App film" decoding="async" fetchpriority="high"><img class="wd-glare" src="assets/world-device-glare.webp" alt="" decoding="async"></div><figcaption>${m.label}</figcaption></figure>`;}
function project(p) {
 const ordered=homeProjects();
 const next=ordered[(ordered.indexOf(p)+1)%ordered.length];
 const hero=p.hero||p.cover;
 const stripHtml=p.heroStrip?`<section class="mammii-opening-strip" aria-label="Mammii jewellery image studies"><div class="mammii-opening-track" tabindex="0" role="region" aria-label="Five jewellery studies. Scroll horizontally to explore.">${p.heroStrip.map((x,i)=>`<figure>${img(x.key,x.alt,`${i===0?'fetchpriority="high"':'loading="eager"'} decoding="async"`)}</figure>`).join('')}</div></section>`:'';
 const trayOpening=p.slug==='mammii'?`<section class="mammii-tray-opening" aria-label="Mammii box, tray and polaroids"><div class="mammii-tray-stage"><img class="mt-tray" src="assets/mammii-tray-tray.webp" alt="" decoding="async" fetchpriority="high"><img class="mt-box" src="assets/mammii-tray-box.webp" alt="Mammii box with embossed silver loop" decoding="async" fetchpriority="high"><img class="mt-pol" src="assets/mammii-tray-polaroids.webp" alt="Two small CGI polaroids" decoding="async"></div></section>`:'';
 const opening=p.slug==='mammii'?trayOpening:p.heroStrip?stripHtml:p.heroPair?`<div class="project-hero-pair">${p.heroPair.map(x=>`<figure>${img(x.key,x.alt,'fetchpriority="high" decoding="async"')}${x.caption?`<figcaption>${x.caption}</figcaption>`:''}</figure>`).join('')}</div>`:p.heroVideo?motion(p.heroVideo,p.name,true):`<figure class="project-hero case-opening-image ${p.landscape?'landscape':'portrait'}" style="--hero-source-width:${imageSizes[hero]?.[0]||1920}px">${p.heroMobile?`<picture class="case-responsive-opening"><source media="(max-width:600px)" srcset="assets/${p.heroMobile}.webp" width="463" height="580">${img(hero,p.heroAlt||p.alt[0],'fetchpriority="high" decoding="async"')}</picture>`:img(hero,p.heroAlt||p.alt[0],'fetchpriority="high" decoding="async"')}${p.heroCaption?`<figcaption>${p.heroCaption}</figcaption>`:''}</figure>`;
 const contents=p.contents?`<nav class="case-contents" aria-label="${p.name} project chapters">${p.contents.map(([label,id])=>`<a href="#/work/${p.slug}/${id}" ${location.hash.endsWith('/'+id)?'aria-current="location"':''}>${label}</a>`).join('')}</nav>`:'';
 const facts=`<dl class="case-facts"><div><dt>${p.clientLabel||'Client'}</dt><dd>${p.client}</dd></div>${p.brand?`<div><dt>Brand</dt><dd>${p.brand}</dd></div>`:''}<div><dt>Services</dt><dd>${p.services}</dd></div><div><dt>${p.studioLabel||(p.slug==='foul-plays'?'Artist':'Studio')}</dt><dd>${p.studio}</dd></div></dl>`;
 return `<div class="case-route${['mammii','supplement-works'].includes(p.slug)?'':' case-editorial'}" data-project="${p.slug}"><section class="project-header"><h1>${p.slug==='world-world-app'&&document.body.classList.contains('editorial-trial')?p.name.replace('World App','<span class="world-name">World App</span>'):p.name}</h1><p class="subtitle">${p.subtitle}</p>${facts}${contents}</section>${p.slug==='world-world-app'&&p.heroVideo?worldDevice(p.heroVideo):opening}
 <div class="project-content"><section class="project-overview"><div class="mammii-info-row"><h2 class="label">About the project</h2><p class="summary">${p.intro}</p></div><div class="mammii-info-row"><h2 class="label">${p.slug==='a-poem-unfair'?'Concept & direction':'Art direction'}</h2><div class="project-story"><p>${p.role}</p>${p.status?`<p class="project-context">${p.status}</p>`:''}${p.link?external(p.link,p.linkLabel):''}</div></div></section>
 ${p.slug==='mammii'?stripHtml:''}
 ${p.video?projectVideo(p):''}
 ${p.sections.map(mediaSequence).join('')}
 <section class="decisions">${p.decisions.map(([h,t])=>`<div><h2>${h}</h2><p>${t}</p></div>`).join('')}</section>
 <section class="credits"><span class="label">Credits</span>${p.creditGroups?`<div class="credit-groups">${p.creditGroups.map(g=>`<section class="credit-group"><h2>${g.title}</h2>${g.items.map(c=>`<p>${c}</p>`).join('')}</section>`).join('')}</div>`:(['mammii','supplement-works'].includes(p.slug)?p.credits.map(c=>`<p>${c}</p>`).join(''):`<div class="credit-lines">${p.credits.map(c=>`<p>${c}</p>`).join('')}</div>`)}</section><a href="../index.html" class="text-link back-work">Back to the table</a></div></div>`;
}
function archiveRows(rows){return rows.map(c=>`<li><span class="archive-year">${c[0]}</span><div>${c[3]?external(c[3],c[1],'index-link'):c[1]}${c[2]?`<span class="archive-context">${c[2]}</span>`:''}</div></li>`).join('');}

let disposeBoris=null;
function mountBoris(){
 const SAY={'Drag':'You scroll, I walk. Fair deal.','Touch':'Prints, cards, objects. I prefer the objects.','Magnifier':'It makes me look bigger. I allow it.','Little car':'I was told about the car. I keep my distance.','Model in the middle':'The maquette. Turn it. Gently.','MOMENT table':'MOMENT. I have walked all of it.','Spaghetti 109':'Nobody lets me sit on it.','Spring lamp':'A moth and a lamp. Obviously.','IKEA':'Start here.','Vogue Adria':'Dressed up for this one.','Klisab':'Cut paper. I approve.','SKYN':'Soft. Very soft.','Mammii':'Small hands, big work.','Supplement Works':'Pictograms, in good order.','Pet Pak':'I know a few pets. None of them like me.','Flabbergast Culture':'Say it three times fast.','World / World App':'The marble is in the middle of the table. Find it.','Dubrovnik Summer Festival':'Summer. Stone. Light.','A Poem Unfair':'Words on a table.','Final Offer':'Studies, one by one.','Ira Rumora':'Loud name, quiet page.'};
 const HEAD='Take your time. I am just walking.',STUD1='The whole room. The table is somewhere in the middle.',STUD2='The Spring lamp. Moths know lamps.',STUD3='Orange cable. I did not do that.';
 addEventListener('scroll',()=>{lastScroll=performance.now();},{passive:true});
 const st=document.createElement('style');
 st.textContent='.boris-guide{position:absolute;left:0;top:0;z-index:20;pointer-events:none;display:flex;align-items:flex-start;gap:8px;will-change:transform}.boris-guide.is-flip{flex-direction:row-reverse}.boris-rig{position:relative;width:84px;height:90px;flex:none;filter:drop-shadow(0 6px 5px rgba(0,0,0,.18))}.boris-rig img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;will-change:transform}.boris-guide span{margin-top:14px;max-width:220px;padding:8px 13px;border-radius:2px;background:rgba(246,246,244,.96);color:#151515;font:400 14px/1.35 "Instrument Sans",Arial,sans-serif;box-shadow:0 14px 34px -14px rgba(20,24,28,.45),0 0 0 1px rgba(21,21,21,.06);transition:opacity .25s}.boris-guide span.is-swap,.boris-guide span.is-quiet,.boris-cap.is-quiet{opacity:0}.boris-cap{position:absolute;left:0;top:0;z-index:21;max-width:210px;padding:9px 12px;border-radius:2px;background:rgba(246,246,244,.96);color:#151515;font:400 14px/1.35 "Instrument Sans",Arial,sans-serif;box-shadow:0 14px 34px -14px rgba(20,24,28,.45),0 0 0 1px rgba(21,21,21,.06);pointer-events:none;transition:opacity .25s}.boris-cap.is-swap,.boris-cap:empty{opacity:0}@media(max-width:700px){.boris-rig{width:52px;height:56px}.boris-guide span{max-width:150px;font-size:12px;padding:6px 10px;margin-top:8px}}';
 const el=document.createElement('div');el.className='boris-guide';el.setAttribute('aria-hidden','true');
 const P='assets/boris/';
 el.innerHTML='<div class="boris-rig">'+['mothLeg0','mothLeg1','mothLeg2','mothLeg3','mothBody'].map(n=>'<img src="'+P+n+'.webp" alt="">').join('')+'</div><span></span>';
 document.head.append(st);document.body.append(el);
 const rig=el.querySelector('.boris-rig'),imgs=[...rig.querySelectorAll('img')],legs=imgs.slice(0,4),body=imgs[4],bub=el.querySelector('span');
 if(innerWidth<=700){bub.className='boris-cap is-quiet';document.body.append(bub);}
 ['47.6% 35.2%','38.2% 43.7%','38.8% 48.1%','68.5% 46%'].forEach((o,i)=>legs[i].style.transformOrigin=o);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,mob=()=>innerWidth<=700;

/* Isti hod kao moljac na stolu (index.html): ista brzina, okretanje i noge koje stoje na podlozi.
    Podloga je stranica, pa ga scroll ne vuče. Ako ostane izvan kadra, ušeta s lijevog ruba. */
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),smooth=t=>t*t*(3-2*t),R=(a,b)=>a+Math.random()*(b-a);
 const rotate=(px,py,a)=>({x:px*Math.cos(a)-py*Math.sin(a),y:px*Math.sin(a)+py*Math.cos(a)}),FACE=122*Math.PI/180;
 const hip=[[.476,.352],[.382,.437],[.388,.481],[.685,.46]],toe=[[.511,.179],[.255,.487],[.184,.674],[.778,.408]],offsets=[0,.5,0,.5];
 const mw=mob()?72:98,mh=mw*983/925;rig.style.width=mw+'px';rig.style.height=mh+'px';
 const free=()=>mob()?innerWidth:innerWidth*.5;
 let lastScroll=performance.now(),x=mob()?innerWidth*.62:free()*.45,y=scrollY+innerHeight*(mob()?.74:.6),heading=R(-2.6,-.5),speed=0,phase=0,pause=.8,goal=null,age=0,last=0,raf=0,cur=null,talkUntil=0;
 let contacts=legs.map(()=>({stance:false,foot:null,from:null,landing:null}));
 const angle=()=>heading+FACE;
 const l2w=p=>{const v=rotate((p[0]-.5)*mw,(p[1]-.5)*mh,angle());return {x:x+v.x,y:y+v.y};};
 const w2l=p=>{const v=rotate(p.x-x,p.y-y,-angle());return {x:v.x+mw*.5,y:v.y+mh*.5};};
 bub.classList.add('is-quiet');
 function say(t){if(!t)return;bub.textContent=t;bub.classList.remove('is-quiet');talkUntil=performance.now()+2200+t.length*70;}
 function topic(){
  const vh=innerHeight,line=vh*.45;let best=null,bd=1e9;
  document.querySelectorAll('.info-header,.archive-list li,.atlas-studio figure').forEach(n=>{const r=n.getBoundingClientRect();if(r.bottom<60||r.top>vh-60)return;const d=Math.abs((r.top+r.bottom)/2-line);if(d<bd){bd=d;best=n;}});
  return best;
 }
 function words(n){
  if(n.matches('li'))return SAY[n.querySelector('a,div').childNodes[0].textContent.trim()]||'';
  if(n.matches('figure')){const i=[...document.querySelectorAll('.atlas-studio figure')].indexOf(n);return [STUD1,STUD2,STUD3][i]||'';}
  return HEAD;
 }
 function chooseGoal(){
  const m=mw*.55,W=free(),H=innerHeight;
  for(let i=0;i<12;i++){goal={x:R(m,W-m),y:scrollY+R(70+m,H-m-(mob()?70:20))};if(Math.hypot(goal.x-x,goal.y-y)>Math.min(W,H)*.4)break;}
  age=0;
 }
 function drawLegs(walking){
  const stride=mw*.032;
  legs.forEach((leg,i)=>{
   const s=contacts[i],p=(phase+offsets[i])%1,stance=p<.69,natural=l2w(toe[i]),fx=Math.cos(heading)*stride*.34,fy=Math.sin(heading)*stride*.34;
   if(!s.foot){s.foot={...natural};s.stance=stance;s.from={...natural};s.landing={...natural};}
   if(walking){
    if(stance){if(!s.stance)s.foot=s.landing||natural;}
    else{if(s.stance){s.from={...s.foot};s.landing={x:natural.x+fx,y:natural.y+fy};}
     const t=smooth((p-.69)/.31);s.foot={x:s.from.x+(s.landing.x-s.from.x)*t,y:s.from.y+(s.landing.y-s.from.y)*t};}
    s.stance=stance;
   }
   const target=w2l(s.foot),h={x:hip[i][0]*mw,y:hip[i][1]*mh},o={x:(toe[i][0]-hip[i][0])*mw,y:(toe[i][1]-hip[i][1])*mh};
   const turn=clamp(wrap(Math.atan2(target.y-h.y,target.x-h.x)-Math.atan2(o.y,o.x)),-.27,.27),v=rotate(o.x,o.y,turn);
   const dx=clamp(target.x-h.x-v.x,-mw*.04,mw*.04),dy=clamp(target.y-h.y-v.y,-mw*.04,mw*.04);
   leg.style.transform=`translate(${dx.toFixed(3)}px,${dy.toFixed(3)}px) rotate(${turn.toFixed(5)}rad)`;
  });
  rig.style.transform=`rotate(${angle().toFixed(6)}rad)`;
 }
 function place(){
  const flip=!mob()&&x>free()-mw/2-235;el.classList.toggle('is-flip',flip);
  el.style.transform=`translate(${(flip?x+mw/2-el.offsetWidth:x-mw/2).toFixed(2)}px,${(y-mh/2).toFixed(2)}px)`;
 }
 function update(dt){
  if(!goal)chooseGoal();age+=dt;
  const d=Math.hypot(goal.x-x,goal.y-y);
  if(d<mw*.09||age>Math.max(45,d/(mw*.10)*3)){pause=.55+Math.random()*1.25;chooseGoal();}
  if(pause>0)pause-=dt;
  const delta=wrap(Math.atan2(goal.y-y,goal.x-x)-heading),stopped=pause>0,turn=stopped?0:clamp(delta,-.92*dt,.92*dt);
  heading+=turn;
  const desired=stopped?0:mw*.10*Math.pow(Math.max(0,Math.cos(delta)),2)*clamp(d/(mw*.28),.25,1);
  speed+=(desired-speed)*(1-Math.exp(-dt*5));if(stopped&&speed<.1)speed=0;
  const step=speed*dt;x+=Math.cos(heading)*step;y+=Math.sin(heading)*step;
  const travelled=step+Math.abs(turn)*mw*.1;phase=(phase+travelled/(mw*.032))%1;
  drawLegs(travelled>.00001);
 }
 function frame(now){
  raf=requestAnimationFrame(frame);
  const dt=Math.min(.035,last?(now-last)/1000:0),H=innerHeight,sy=y-scrollY,calm=now-lastScroll;last=now;
  /* Govori samo dok se cijeli vidi. */
  const seen=x>mw*.4&&x<innerWidth-mw*.4&&sy>64+mh*.4&&sy<H-mh*.45;
  if(now>talkUntil||!seen)bub.classList.add('is-quiet');
  if(sy<-mh*.6||sy>H+mh*.6){
   bub.classList.add('is-quiet');if(calm<400)return;
   x=-mw*.5;y=scrollY+R(H*.3,H*.7);heading=R(-.4,.4);speed=mw*.10;pause=0;goal=null;contacts=legs.map(()=>({stance:false,foot:null,from:null,landing:null}));
  }
  if(calm>400&&seen){const n=topic();if(n&&n!==cur){cur=n;say(words(n));}}
  if(!reduce&&!document.hidden)update(dt);
  place();
  if(bub.className.includes('boris-cap')){const w=bub.offsetWidth,h=bub.offsetHeight,up=sy-mh*.5-h-6>66;bub.style.transform=`translate(${clamp(x-w/2,12,innerWidth-w-12).toFixed(1)}px,${(up?y-mh*.5-h-6:y+mh*.5+6).toFixed(1)}px)`;}
 }
 drawLegs(false);place();raf=requestAnimationFrame(frame);
 return ()=>{cancelAnimationFrame(raf);el.remove();bub.remove();st.remove();};
}
function atlas(){
 const sym=p=>`<svg class="atlas-sym" viewBox="0 0 30 30" aria-hidden="true">${p}</svg>`;
 const SYM={drag:'<path d="M4 15h22M8 11l-4 4 4 4M22 11l4 4-4 4"/>',touch:'<path d="M12 14V7a2 2 0 014 0v7M16 12a2 2 0 014 0v3M20 14a2 2 0 014 0v4c0 5-3 8-8 8h-1c-3 0-5-2-7-5l-2-4a2 2 0 013-2l2 2"/>',lens:'<circle cx="13" cy="13" r="7.5"/><path d="M18.5 18.5L26 26"/>',car:'<rect x="9.5" y="4" width="11" height="22" rx="4"/><path d="M11.5 11.5c2-1.2 5-1.2 7 0M12 20.5h6M9.5 9H8M22 9h-1.5M9.5 21H8M22 21h-1.5"/>',model:'<circle cx="15" cy="15" r="6"/><path d="M4.5 15A10.5 10.5 0 0124 9.5M25.5 15A10.5 10.5 0 016 20.5M24.5 5v5h-5M5.5 25v-5h5"/>',table:'<rect x="2.5" y="9" width="25" height="12" rx="1.5"/><path d="M8.5 9v12M21.5 9v12"/>',chair:'<path d="M9 5h12v13H9zM5.5 5v15M24.5 5v15M8 22c4 3 10 3 14 0"/>',lamp:'<circle cx="15" cy="10" r="7"/><path d="M10 19.5c0-2 10-2 10 0s-10 2-10 4 10 2 10 0"/>'};
 const rows=a=>a.map((r,i)=>`<li><span class="archive-year">${r[3]?sym(SYM[r[3]]):String(i+1).padStart(2,'0')}</span><div>${r[2]?`<a class="index-link" href="${r[2]}">${r[0]}</a>`:r[0]}<span class="archive-context">${r[1]}</span></div></li>`).join('');
 const reading=[['Drag','The table is long. Pull it sideways to see the rest.','','drag'],['Touch','Every print, card and object opens the work it belongs to.','','touch'],['Magnifier','It slides across the glass and shows what lies beneath.','','lens'],['Little car','It can be driven. It will not drive over Boris.','','car'],['Model in the middle','Open it and turn it around.','','model']];
 const furniture=[['MOMENT table','Niels Gammelgaard for IKEA, 1986. Glass on a steel frame. The original is two metres long. This one is twice that, to fit the work.','','table'],['Spaghetti 109','Giandomenico Belotti for Alias, 1979. Chromed steel with leather seat, back and arms, in green and blue. Pushed slightly under the glass.','','chair'],['Spring lamp','Ingo Maurer. An opal glass globe on a coiled chrome spring. The switch on the cable works.','','lamp']];
 const index=[['IKEA','','#/work/ikea'],['Vogue Adria','','#/work/vogue-adria'],['Klisab','','#/work/klisab'],['SKYN','','#/work/skyn'],['Mammii','','#/work/mammii'],['Supplement Works','','#/work/supplement-works'],['Pet Pak','','#/work/pet-pak'],['Flabbergast Culture','','#/work/flabbergast-culture'],['World / World App','','#/work/world-world-app'],['Dubrovnik Summer Festival','','#/work/dubrovnik-summer-festival'],['A Poem Unfair','','#/work/a-poem-unfair'],['Final Offer','','#/work/final-offer'],['Ira Rumora','','#/work/ira-rumora']];
 return `<div class="route-enter"><section class="info-header"><h1>Atlas</h1><div class="intro-statement"><p class="eyebrow">Boris, a moth</p><div><p>This table is Luka’s portfolio, seen from above. I live on it, so I will show you around. I do not move for cars.</p></div></div></section>${infoSection('Reading the table',`<ul class="archive-list">${rows(reading)}</ul>`)}${infoSection('The furniture',`<ul class="archive-list">${rows(furniture)}</ul>`)}${infoSection('The studio',`<div class="atlas-studio" style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><div style="grid-column:1/-1"><figure style="margin:0"><img src="assets/atlas/studio-wide.webp" alt="The studio, wide view" loading="lazy" style="width:100%;height:auto;display:block"><figcaption style="font-size:12px;opacity:.6;margin-top:6px">The room, from the front.</figcaption></figure></div><figure style="margin:0"><img src="assets/atlas/studio-lamp.webp" alt="The studio from above" loading="lazy" style="width:100%;aspect-ratio:4/5;object-fit:cover;display:block"><figcaption style="font-size:12px;opacity:.6;margin-top:6px">The Spring lamp.</figcaption></figure><figure style="margin:0"><img src="assets/atlas/studio-cable.webp" alt="Under the table, an orange cable" loading="lazy" style="width:100%;aspect-ratio:4/5;object-fit:cover;display:block"><figcaption style="font-size:12px;opacity:.6;margin-top:6px">Under the table. The cable is staying.</figcaption></figure></div>`)}${infoSection('Work, by object',`<ul class="archive-list">${rows(index)}</ul>`)}</div>`;}
function infoSection(title,content){return `<section class="info-section" id="info-${title.toLowerCase().replace(/&/g,'').trim().replace(/\s+/g,'-')}"><h2>${title}</h2><div>${content}</div></section>`;}
function about(){return `<div class="route-enter"><section class="info-header"><p class="eyebrow">Luka Kedžo</p><h1>About</h1><nav class="info-contents" aria-label="Profile sections"><a href="#/about/experience">Experience</a><a href="#/about/solo-exhibitions">Exhibitions</a><a href="#/about/awards-residencies">Recognition</a><a href="#/about/press-publications">Press</a></nav><div class="intro-statement"><p class="eyebrow">About the practice</p><div><p>I’m Luka Kedžo, an independent art director working across ideas, images and experiences. I’m currently an external art director for IKEA of Sweden, where I help shape and bring creative ideas to life.</p><p class="info-body">I’m drawn to the space between what’s happening now and what could come next: the shifts in culture, behaviour and everyday life that give new ideas their meaning. In my practice, I use creative exploration to make sense of those shifts, find a point of view and turn it into work people can see, feel and connect with.</p><p class="info-body">I work from the first question through to the final image: developing concepts and visual worlds, bringing the right people together, and guiding the work through production. I like staying curious, making room for unexpected perspectives and giving an idea enough care to become real.</p><p class="info-body">My practice is called Future Folklore: a way of looking at how the future grows out of the stories, rituals and choices of everyday life.</p><div class="intro-links">${cv()}${external(linkedIn,'LinkedIn')}${external('https://lukakedzo.com/','Art practice')}</div></div></div></section>
 ${infoSection('Experience',`<div class="experience-list">${profile.experience.map(c=>`<article><p class="experience-date">${c[0]}</p><h3>${c[1]}</h3><p class="experience-role">${c[2]}</p><p>${c[3]}</p></article>`).join('')}</div>`)}
 ${infoSection('Education',`<ul class="archive-list">${archiveRows([['2014','MA Photography','Academy of Dramatic Art, University of Zagreb'],['2011','BA Cinematography','Academy of Dramatic Art, University of Zagreb']])}</ul><p class="info-language">Croatian · Native<br>English · Fluent</p>`)}
 ${infoSection('Collections',`<ul class="collection-list">${profile.collections.map(c=>`<li>${external(c[2],c[0],'index-link')}<span>${c[1]}</span></li>`).join('')}</ul>`)}
 ${infoSection('Awards & residencies',`<ul class="archive-list">${archiveRows(profile.awards.map(c=>[c[0],c[1],'',c[2]]))}</ul>`)}
 ${infoSection('Solo exhibitions',`<ul class="archive-list">${archiveRows(profile.solo)}</ul>`)}
 ${infoSection('Selected group exhibitions',`<ul class="archive-list">${archiveRows(profile.groups)}</ul>`)}
 ${infoSection('Press & publications',`<ul class="archive-list">${archiveRows(profile.press)}</ul>`)}
 ${infoSection('Art commissions',`<ul class="archive-list">${archiveRows([['2021','Why Do You Sing?','Film for Artists about Art, Art Collection Telekom','https://lukakedzo.com/why-do-you-sing'],['2020','Misao za dan','Visual for MSU Zagreb social media']])}</ul>`)}
 ${contact()}${referenceIndex()}</div>`;}
function observe() {
 observer?.disconnect();mediaObserver?.disconnect();
 observer = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) {e.target.classList.add('visible');observer.unobserve(e.target);} }), {threshold:.05});
 document.querySelectorAll('.reveal').forEach(e => observer.observe(e));
 mediaObserver = new IntersectionObserver(entries => entries.forEach(e => {
  const video = e.target;
  if(e.isIntersecting) {
   video.dataset.inView='true';
   if(video.hasAttribute('data-autoplay-only')) {video.muted=true;video.defaultMuted=true;}
   if(!video.getAttribute('src')) {video.src=(matchMedia('(max-width:600px)').matches&&video.dataset.videoMobile)||video.dataset.video;video.load();}
   if(!reduce.matches && !video.dataset.userPaused) video.play().catch(()=>{});
  } else {video.dataset.inView='false';video.dataset.autoPaused='true';video.pause();}
 }), {rootMargin:'100px'});
 document.querySelectorAll('video[data-video]:not([data-resilient-film])').forEach(v => {
  v.addEventListener('pause',()=>{if(v.hasAttribute('data-autoplay-only'))return;if(v.dataset.autoPaused){delete v.dataset.autoPaused;return;}if(v.dataset.inView==='true'&&v.readyState>=2&&v.currentTime>0)v.dataset.userPaused='true';});
  v.addEventListener('play',()=>{delete v.dataset.userPaused;delete v.dataset.autoPaused;});
  if(reduce.matches) {v.autoplay=false;v.loop=false;}
  if(v.hasAttribute('data-autoplay-only')) {v.muted=true;v.defaultMuted=true;v.addEventListener('loadeddata',resumeAmbientVideos);v.addEventListener('canplay',resumeAmbientVideos);}
  mediaObserver.observe(v);
 });
 document.querySelectorAll('.trial-device-figure').forEach(figure=>{
  const video=figure.querySelector('video'),button=figure.querySelector('.trial-device-toggle');
  if(!video||!button)return;
  const label=()=>{const verb=video.paused?'Play':'Pause';button.textContent=verb;button.setAttribute('aria-label',`${verb} KLISAB collage motion`);};
  button.addEventListener('click',()=>{
   if(video.paused){delete video.dataset.userPaused;if(!video.getAttribute('src')){video.src=video.dataset.video;video.load();}video.play().catch(()=>{});}
   else{video.dataset.userPaused='true';video.pause();}
  });
  video.addEventListener('play',label);video.addEventListener('pause',label);label();
 });
}
// Silent ambient films retry after loading or a page/scroll resume without a Play control.
function resumeAmbientVideos(){
 if(reduce.matches||document.hidden)return;
 document.querySelectorAll('video[data-autoplay-only]').forEach(v=>{if(v.dataset.inView==='true'&&v.paused){v.muted=true;v.defaultMuted=true;v.play().catch(()=>{});}});
}
window.addEventListener('scroll',resumeAmbientVideos,{passive:true});
window.addEventListener('pageshow',resumeAmbientVideos);
document.addEventListener('visibilitychange',resumeAmbientVideos);
function updateNavigation(route) {
 document.querySelectorAll('.nav nav a').forEach(a => {
  const active = a.hash==='#'+route || (route.startsWith('/work/') && a.hash==='#/work') || (route.startsWith('/about/') && a.hash==='#/about');
  if(active) a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
}
// Scroll remains native. Media starts only within the viewport.
reduce.addEventListener('change',()=>document.querySelectorAll('video').forEach(v=>{v.autoplay=!reduce.matches&&!v.hasAttribute('data-resilient-film');v.loop=!reduce.matches;if(reduce.matches)v.pause();}));
function mountScrollPresentation(){
 const cards=[...main.querySelectorAll('.featured-work:not(.featured-caption-below):not(.further-work-grid .featured-work)')].map(card=>({card,meta:card.querySelector('.featured-meta')}));
 let raf=0,stopped=false;
 const contrastCards=document.body.classList.contains('editorial-trial')?cards.filter(({card})=>card.matches('.featured-mammii,.featured-skyn')).map(({card,meta})=>{
  const labels=[];
  for(const field of meta.querySelectorAll('h3 a,p,.case-entry span')){
   const fragment=document.createDocumentFragment(),text=field.textContent,accessible=document.createElement('span'),visual=document.createElement('span');
   accessible.className='sr-only';accessible.textContent=text;visual.setAttribute('aria-hidden','true');fragment.append(accessible,visual);
   for(const character of text){if(/\s/.test(character)){visual.append(document.createTextNode(character));continue;}const letter=document.createElement('span');letter.className='thumbnail-ink-letter';letter.textContent=character;visual.append(letter);labels.push(letter);}
   field.replaceChildren(fragment);
  }
  return {card,img:card.querySelector('.featured-media img'),labels,pixels:null};
 }):[];
 function contrastInk(){
  for(const entry of contrastCards){
   if(!entry.pixels)continue;
   const r=entry.img.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;
   for(const label of entry.labels){
    const b=label.getBoundingClientRect(),samples=[];
    for(let y=1;y<4;y++)for(let x=1;x<4;x++){
     const px=Math.max(0,Math.min(319,Math.floor((b.left+b.width*x/4-r.left)/r.width*320)));
     const py=Math.max(0,Math.min(199,Math.floor((b.top+b.height*y/4-r.top)/r.height*200)));
     const i=(py*320+px)*4,linear=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;};
     samples.push(.2126*linear(entry.pixels[i])+.7152*linear(entry.pixels[i+1])+.0722*linear(entry.pixels[i+2]));
    }
    samples.sort((a,b)=>a-b);
    const luminance=samples[Math.floor(samples.length/2)],wasWhite=label.style.getPropertyValue('--thumbnail-label-ink')==='#fff';
    label.style.setProperty('--thumbnail-label-ink',luminance<(wasWhite?.23:.17)?'#fff':'#151515');
   }
  }
 }
 const indexViewport=matchMedia('(max-width:600px)'),groups=[...main.querySelectorAll('.index-group')];
 const arrangeIndex=()=>groups.forEach((group,i)=>{group.open=!indexViewport.matches||i===0;});
 arrangeIndex();indexViewport.addEventListener('change',arrangeIndex);
 function position(){raf=0;if(stopped)return;const vh=window.innerHeight;const bounds=cards.map(({card,meta})=>({meta,r:card.getBoundingClientRect(),h:meta.offsetHeight}));bounds.forEach(({meta,r,h})=>{const y=reduce.matches?(r.height-h)/2:Math.max(12,Math.min(r.height-h-12,vh*.5-r.top-h*.5));meta.style.transform=`translate3d(0,${y}px,0)`;});contrastInk();}
 const queue=()=>{if(!raf)raf=requestAnimationFrame(position);};
 for(const entry of contrastCards)entry.img.decode().then(()=>{if(stopped)return;const canvas=document.createElement('canvas');canvas.width=320;canvas.height=200;const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(entry.img,0,0,320,200);entry.pixels=context.getImageData(0,0,320,200).data;queue();}).catch(()=>{});
 window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);position();document.fonts.ready.then(queue);
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('copy-visible');const target=e.target;setTimeout(()=>{if(target.isConnected)target.classList.add('copy-settled');},1000);revealObserver.unobserve(target);}}),{threshold:.12});
 const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 main.querySelectorAll('.intro-statement>div>p:first-child,.home-info h2,.home-info>div>p,.contact h2').forEach(el=>{const text=el.innerHTML.replace(/<br\s*\/?\s*>/gi,'\n').replace(/<[^>]*>/g,'');const original=text.replace(/\n/g," ");let i=0;el.innerHTML=`<span class="sr-only">${esc(original)}</span>`+text.split(/(\s+)/).map(word=>{if(!word.trim())return word.includes('\n')?'<br>':' ';return `<span class="mask-word" aria-hidden="true"><span style="transition-delay:${Math.min(i++*15,210)}ms">${esc(word)}</span></span>`;}).join('');el.classList.add('masked-copy');if(reduce.matches)el.classList.add('copy-visible','copy-settled');else revealObserver.observe(el);});
 return ()=>{stopped=true;indexViewport.removeEventListener('change',arrangeIndex);cancelAnimationFrame(raf);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);revealObserver.disconnect();};
}
// Legacy media can be narrower than their figure when viewport-height capped.
// Align captions to the actual media edges; preserve intentional full-bleed insets.
function mountCaptionAlignment(){
 const targets=[...main.querySelectorAll('.case-opening-image,.case-film,.case-media-row>figure,.project-hero-pair>figure')].map(figure=>({figure,caption:figure.querySelector('figcaption'),media:figure.querySelector(':scope > img,:scope > video,:scope > picture')})).filter(x=>x.caption&&x.media);
 if(!targets.length)return ()=>{};
 let frame=0,stopped=false;const events=new AbortController();
 function align(){frame=0;if(stopped)return;const desktop=innerWidth>600;const measurements=targets.map(x=>{const painted=x.media.tagName==='PICTURE'?x.media.querySelector('img'):x.media;const rect=painted.getBoundingClientRect(),style=getComputedStyle(painted);let width=rect.width,left=rect.left;const iw=painted.naturalWidth||painted.videoWidth,ih=painted.naturalHeight||painted.videoHeight;if(iw&&ih&&['contain','scale-down'].includes(style.objectFit)){const scale=Math.min(rect.width/iw,rect.height/ih,style.objectFit==='scale-down'?1:Infinity);width=iw*scale;const horizontal=style.objectPosition.split(' ')[0];const position=horizontal.endsWith('%')?parseFloat(horizontal)/100:horizontal==='left'?0:horizontal==='right'?1:.5;left+=(rect.width-width)*position;}return {...x,outer:x.figure.getBoundingClientRect(),box:{width,left}};});for(const {figure,caption,outer,box} of measurements){const narrow=desktop&&box.width>0&&box.width<outer.width-2;caption.classList.toggle('media-edge-caption',narrow);if(narrow){caption.style.setProperty('--media-caption-width',box.width+'px');caption.style.setProperty('--media-caption-left',(box.left-outer.left)+'px');}}}
 const queue=()=>{if(!frame)frame=requestAnimationFrame(align);};
 const resize=new ResizeObserver(queue);targets.forEach(({media})=>{resize.observe(media);media.addEventListener('load',queue,{signal:events.signal});media.addEventListener('loadedmetadata',queue,{signal:events.signal});});
 window.addEventListener('resize',queue,{signal:events.signal});document.fonts.ready.then(queue);queue();
 return ()=>{stopped=true;cancelAnimationFrame(frame);events.abort();resize.disconnect();};
}
const stableTrialCases=new Set(['one618','klisab','skyn','flabbergast-culture','ira-rumora','vogue-adria','world-world-app','pet-pak','dubrovnik-summer-festival','final-offer','a-poem-unfair']);
function prepareTrialCaseLayout(){
 const root=main.querySelector('.case-route[data-project]');
 if(!root||!stableTrialCases.has(root.dataset.project))return;
 if(!root||!document.body.classList.contains('editorial-trial'))return;
 root.querySelectorAll('img[width][height],video[width][height]').forEach(image=>{
  const width=Number(image.getAttribute('width')),height=Number(image.getAttribute('height'));
  if(width>0&&height>0)image.style.setProperty('--source-aspect',`${width}/${height}`);
 });
}
function jumpToTrialCaseChapter(route){
 const root=main.querySelector('.case-route[data-project]');
 if(!root||!stableTrialCases.has(root.dataset.project))return;
 const chapter=route.split('/')[3];
 const targetChapter=root.dataset.project==='final-offer'&&chapter==='application'?'sequence':root.dataset.project==='pet-pak'&&['material','form'].includes(chapter)?'photography':chapter;
 const activeRoute=targetChapter?`/work/${root.dataset.project}/${targetChapter}`:route;
 root.querySelectorAll('.case-contents a').forEach(link=>{
  if(link.hash==='#'+activeRoute)link.setAttribute('aria-current','location');
  else link.removeAttribute('aria-current');
 });
 document.fonts.ready.then(()=>requestAnimationFrame(()=>{
  if((location.hash||'#/').slice(1)!==route||lastRoute!==route.split('/')[2])return;
  if(targetChapter)document.getElementById('case-'+targetChapter)?.scrollIntoView({behavior:'instant',block:'start'});
  else window.scrollTo({top:0,left:0,behavior:'instant'});
 }));
}
main.addEventListener('click',event=>{
 const link=event.target.closest('.case-contents a');
 if(link&&link.hash===location.hash&&stableTrialCases.has(lastRoute)&&document.body.classList.contains('editorial-trial')){
  event.preventDefault();jumpToTrialCaseChapter(location.hash.slice(1));
 }
});
function render() {
 disposeBoris?.();disposeBoris=null;
 const route=(location.hash||'#/').slice(1),isHome=route==='/';
 updateNavigation(route);
 if(stableTrialCases.has(lastRoute)&&route.split('/')[2]===lastRoute&&/^\/work\/(?:klisab|skyn|flabbergast-culture|ira-rumora|vogue-adria|world-world-app|pet-pak|dubrovnik-summer-festival|final-offer|a-poem-unfair)(?:\/[^/]+)?$/.test(route)&&document.body.classList.contains('editorial-trial')){
  jumpToTrialCaseChapter(route);return;
 }
 if(isHome && lastRoute==='home') {document.querySelector(route==='/work'?'#work':route==='/contact'?'#contact':'.editorial-intro')?.scrollIntoView({behavior:reduce.matches?'instant':'smooth'});return;}
 disposeRise?.();disposeScroll?.();disposeCaptions?.();disposeRise=disposeScroll=disposeCaptions=null;
 disposePoemFilm?.();disposePoemFilm=null;
 document.querySelectorAll('video').forEach(v=>v.pause());
 document.body.classList.toggle('home-scroll',isHome);
 if(isHome) {main.innerHTML=home();lastRoute='home';document.title='Luka Kedžo — Art direction & image-making';}
 else if(route==='/work') {main.innerHTML=workIndex();lastRoute='work-index';document.title='All Works — Luka Kedžo';}
 else if(route==='/atlas') {main.innerHTML=atlas();lastRoute='atlas';document.title='Atlas — Luka Kedžo';disposeBoris=mountBoris();}
 else if(route==='/contact') {main.innerHTML=`<div class="route-enter contact-page">${contact()}${referenceIndex()}</div>`;lastRoute='contact';document.title='Contact — Luka Kedžo';}
 else if(route==='/about'||route.startsWith('/about/')) {main.innerHTML=about();lastRoute='about';document.title='About — Luka Kedžo';}
 else {const p=[...projects,...archivedProjects].find(p=>route==='/work/'+p.slug||route.startsWith('/work/'+p.slug+'/'));if(p){main.innerHTML=project(p);lastRoute=p.slug;document.title=p.name+' — Luka Kedžo';}else{main.innerHTML=`<section class="intro"><h1>Page not found.</h1><a class="text-link" href="#/work">Explore selected work</a></section>`;lastRoute='404';}}
 prepareTrialCaseLayout();
 document.documentElement.style.scrollBehavior='auto';window.scrollTo({top:0,left:0,behavior:'instant'});requestAnimationFrame(()=>{document.documentElement.style.scrollBehavior='';});
 observe();mountPipControls();disposeCaptions=mountCaptionAlignment();
 disposePoemFilm=window.mountPoemFilm?.(main,reduce);
 if(isHome){disposeRise=window.mountRise(main.querySelector('.reel'));disposeScroll=mountScrollPresentation();}
 if(location.hash)main.focus({preventScroll:true});
 if(route.startsWith('/about/'))requestAnimationFrame(()=>document.getElementById('info-'+route.split('/')[2])?.scrollIntoView({behavior:'instant'}));
 if(route.startsWith('/work/')&&route.split('/')[3]){
  if(stableTrialCases.has(lastRoute)&&document.body.classList.contains('editorial-trial'))jumpToTrialCaseChapter(route);
  else document.fonts.ready.then(()=>requestAnimationFrame(()=>document.getElementById('case-'+route.split('/')[3])?.scrollIntoView({behavior:'instant',block:'start'})));
 }
 if(isHome && route!=='/')requestAnimationFrame(()=>document.querySelector(route==='/work'?'#work':'#contact')?.scrollIntoView({behavior:'instant'}));
}
window.addEventListener('hashchange',render);render();






(function(){const cols=['#D6FF3C','#FCC3E1','#EE2868','#640046','#B7DCFF','#2A68FF'];let i=0;
document.addEventListener('click',e=>{const k=e.target.closest&&e.target.closest('.sd-key');if(!k)return;
 const st=k.closest('.sup-device-stage'),c=st.querySelector('.sd-colour'),v=st.querySelector('.sd-video');
 c.style.animation='none';
 if(k.classList.contains('sd-key-colour')){v.pause();v.hidden=true;c.hidden=false;c.style.background=cols[i];i=(i+1)%cols.length;}
 else{if(!v.src)v.src=v.dataset.src;v.hidden=false;v.currentTime=0;v.play().catch(()=>{v.hidden=true;});}
});})();
