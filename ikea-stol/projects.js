const projects = [
 {slug:'vogue-adria',name:'Vogue Adria',subtitle:'Beauty held in ice',kind:'Editorial · Art direction · Photography',category:'Image-making',cover:'vogue-1',images:['vogue-1','vogue-2','vogue-3'],
  intro:'Light, ice and the physical presence of beauty products. A winter still-life editorial developed through material experimentation and close collaboration.',
  role:'Joint art direction and photography with Nikola Zelmanović / Future Folklore.',
  decisions:[['Working with the material','With ARCTIC Luxury Ice, we coordinated how much to break up the ice, when to take it out of the freezer and how to melt it for the shoot.'],['Carrying the direction through','Nikola and I reviewed the retouching versions together and provided feedback to Studio Gessner throughout post-production.']],
  credits:['Art direction & photography — Future Folklore','Ice set design — ARCTIC Luxury Ice','Post-production — Studio Gessner + Future Folklore'],status:'Winter beauty editorial',alt:['A beauty product seen through a block of turquoise ice','A Chanel bottle photographed with clear ice and spherical forms','A beauty bottle surrounded by dark blue ice']},
 {slug:'klisab',name:'KLISAB',subtitle:'The collection becomes the image',kind:'Fashion campaign · Photography · Motion',category:'Image-making',cover:'klisab-1',images:['klisab-1','klisab-2','klisab-3','klisab-bts'],
  intro:'The collection’s fragments and textures became an image-making process: captures were reworked and returned to an LED wall during the shoot.',
  role:'As part of Future Folklore, I worked on the concept, art direction, workflow development, photography and filming.',
  decisions:[['Keep the clothes in focus','The backdrop could transform. The clothes had to stay clear.']],
  credits:['Concept, art direction, photography & filming — Luka Kedžo with Future Folklore','Production process documentation — Luka Kedžo with Future Folklore'],status:'PATCHPATCH2 campaign',alt:['Model in front of a fragmented LED backdrop','Fashion image with a dark car and a clear view of the garments','Fashion portrait against a patterned image backdrop','Camera and laptop in front of the physical LED set'],link:'https://www.instagram.com/reel/DeBurjCIogu/',linkLabel:'Watch campaign clip'},
 {slug:'flabbergast-culture',name:'Flabbergast',subtitle:'Between the physical and digital',kind:'Culture film · Photography · Direction',category:'Film & direction',cover:'culture-2',images:['culture-2','culture-1','culture-3'],
  intro:'An agency culture story developed around the movement between analogue and digital worlds, bringing scripted and documentary office situations together.',
  role:'Script and shooting-plan development with Nikola, shared direction on set, and creative feedback through post-production.',
  decisions:[['From treatment to set','I took the lead in developing the script and shooting plan in collaboration with Nikola. On set, we shared responsibility equally for directing the camera crew.'],['Direction through the edit','A collaborator handled editing and post-production. I oversaw the work and provided review comments and creative feedback through Frame.io. Nikola and I also photographed the Culture series together.']],
  credits:['Joint concept & art direction — Future Folklore','Camera, additional art direction & post-production — collaborating specialists'],status:'Selected frames from the completed culture film',alt:['Illuminated hallway in the Flabbergast culture film','A team working in the Flabbergast office','Office scene with a person working at a monitor']},
 {slug:'dubrovnik-summer-festival',name:'Dubrovnik Summer Festival',subtitle:'Form, light and presence',kind:'Cultural identity · Photography',category:'Image-making',cover:'dubrovnik-1',images:['dubrovnik-1','dubrovnik-2','dubrovnik-3'],
  intro:'Botanical imagery developed within ĐKĆ’s identity: an exploration of how light and shadow can give delicate forms a strong visual presence.',
  role:'Joint art direction and photography with Nikola Zelmanović, working within the concept and identity by ĐKĆ.',
  decisions:[['Build the image together','Nikola and I both worked on the photography, building each image together through a tethered shooting process.'],['Let light define the form','We shaped the light and shadows to emphasise the plants’ form, volume, delicacy and presence.']],
  credits:['Concept & visual identity — ĐKĆ','Art direction, photography & post-production — Future Folklore'],status:'Photographic studies and identity applications',alt:['Delicate red flowers against a warm pale background','Festival poster combining botanical photography and typography','Festival identity application featuring red botanical forms']},
 {slug:'ira-rumora',name:'Ira Rumora',subtitle:'Protective superpowers',kind:'Fashion imagery · Image experiments',category:'Image-making',cover:'ira-1',images:['ira-1','ira-2'],
  intro:'Survival Tactics began with Ira Rumora’s collection and its protective superpowers. Together with Nikola, I helped translate that world into fashion imagery.',
  role:'Art direction on set and personal image processing and experimentation in post-production, within the joint work with Nikola.',
  decisions:[['The collection is the starting point','The concept of the collection belongs to Ira. Our image-making built on its characters and protective qualities.'],['Extend the photograph','My contribution included art direction on set and hands-on image processing, exploring the possibilities of the image in post-production.']],
  credits:['Collection & collection concept — Ira Rumora','Joint art direction, photography & post-production — Future Folklore'],status:'Survival Tactics',alt:['Fashion portrait with a yellow hat and repeated facial features','Silver-clad figure in a visually transformed environment']},
 {slug:'foul-plays',name:'Foul Plays',subtitle:'Objects with a stage of their own',kind:'Independent artwork · Ceramics · Space',category:'Independent art',cover:'foul-1',images:['foul-1','foul-2','foul-3'],
  intro:'An independent installation bringing ceramic objects, spatial composition and theatrical lighting into an uncanny encounter.',
  role:'Artwork, ceramic shaping and spatial decisions. Initial lighting idea developed together with lighting technicians.',
  decisions:[['A different status for the objects','I chose to raise the work onto a large plinth rather than leave it on the floor, giving the objects a sense of importance.'],['Shape the atmosphere together','I had an initial idea for the lighting and developed it with lighting technicians. Specialist collaborators handled ceramic firing and glazing, and stage technicians realised the installation.']],
  credits:['Artwork — Luka Kedžo','Ceramic firing & glazing — specialist collaborators','Stage construction & lighting — specialist technicians'],status:'Independent installation',alt:['Green ceramic form under theatrical lighting','Red ceramic form on a textured surface','Ceramic object in a dark red installation setting']}
];

// Media and editorial refinements for the unified portfolio.
Object.assign(projects.find(p=>p.slug==='klisab'), {
 video:'klisab-film.mp4', videoLabel:'Campaign clip · 24 seconds', videoPoster:'klisab-1',
 captions:[null,'The garment stays legible within the image experiment.',null,'Original shoot documentation: capture, processing and the LED backdrop.']
});
Object.assign(projects.find(p=>p.slug==='flabbergast-culture'), {
 video:'culture-film-v7.mp4', videoLabel:'Culture film · selected version', landscape:true,
 status:'Agency culture film and photography',
 captions:[null,'People and the working environment.', 'Office situations combining scripted and documentary approaches.']
});
Object.assign(projects.find(p=>p.slug==='dubrovnik-summer-festival'), {landscape:true});
Object.assign(projects.find(p=>p.slug==='foul-plays'), {
 cover:'foul-wide',hero:'foul-wide',landscape:true,
 subtitle:'An archive becomes a physical world',
 intro:'Television imagery, ceramic forms and second-hand furniture brought together in a theatrical installation. Foul Plays translates the unruly aesthetic of Željko Malnar’s Noćna mora into an encounter with objects and space.',
 images:['foul-wide','foul-object','foul-2','foul-context'],
 alt:['Foul Plays: full installation view in Dvorana Jedinstvo, Zagreb','Green ceramic form within the Foul Plays installation','Red ceramic form on a textured surface','Furniture, ceramic objects and imagery in the theatrical installation'],
 captions:[null,'Ceramic form within the installation.', 'Ceramics and the surfaces of the set.','Objects, furniture and imagery arranged as a single environment.'],
 status:'Galerija Močvara · Dvorana Jedinstvo, Zagreb · 2020',
 link:'https://lukakedzo.com/foul-plays',linkLabel:'Full artwork documentation',
 credits:['Artwork — Luka Kedžo','Curators — Lovro Japundžić + Lea Vene','Installation photography — Karla Jurić','Ceramic firing & glazing — specialist collaborators','Stage construction & lighting — specialist technicians']
});

// An original process document accompanies the final Vogue photographs.
Object.assign(projects.find(p=>p.slug==='vogue-adria'), {
 images:['vogue-1','vogue-2','vogue-3','vogue-review'],
 alt:['A beauty product seen through a block of turquoise ice','A Chanel bottle photographed with clear ice and spherical forms','A beauty bottle surrounded by dark blue ice','Original Vogue retouch review board with image annotations'],
 captions:[null,null,null,'Original retouch review board · Future Folklore. Post-production: Studio Gessner + Future Folklore.']
});

// Every case has its own sequence; final work and production material stay distinct.
const photo = (key,alt,caption='') => ({key,alt,caption});
const caseUpdate = (slug,data) => Object.assign(projects.find(p=>p.slug===slug),data);
caseUpdate('vogue-adria',{
 client:'Vogue Adria',services:'Art direction · Photography',studio:'Future Folklore',
 sections:[
  {images:[photo('vogue-2','Chanel bottle held inside clear ice'),photo('vogue-3','Beauty bottle within dark blue ice')]},
  {title:'One material. Different behaviours.',text:'Ice becomes a lens, a surface and a structure. Each photograph explores a different relationship between the product, the material and the light.',images:[photo('vogue-4','Cosmetic product surrounded by fractured ice blocks'),photo('vogue-5','Dark beauty bottle suspended in a tall block of ice'),photo('vogue-6','Blue cosmetic jar surrounded by clear ice fragments'),photo('vogue-7','Purple cosmetic bottle lit inside a clear ice block')]},
  {images:[photo('vogue-8','Yellow perfume bottle enclosed in broken ice'),photo('vogue-9','Dark cosmetic bottle reflected within a square block of ice'),photo('vogue-10','Purple perfume bottle within sculpted blue ice')]},
  {title:'Through the retouch',text:'We reviewed the retouching versions together and gave feedback to Studio Gessner. The review material below documents that collaboration.',images:[photo('vogue-review','Original retouch review board with image annotations','Original retouch review document · Post-production: Studio Gessner + Future Folklore.')],process:true}
 ]
});
caseUpdate('klisab',{
 client:'KLISAB × Lexus',services:'Concept · Art direction · Photography · Filming',studio:'Future Folklore',
 sections:[
  {images:[photo('klisab-selection-04','Model and Lexus in front of a fragmented photographic backdrop')]},
  {title:'The collection stays visible',text:'The final series moves between an expressive backdrop and a clearer view of the clothes. The balance matters as much as the technique.',images:[photo('klisab-selection-08','Model in a long dark dress against a reworked car image'),photo('klisab-selection-09','Model in a patterned coat against the green LED backdrop'),photo('klisab-selection-11','Fashion image framed through the interior of a car'),photo('klisab-selection-20','Fashion portrait against a fragmented patterned backdrop'),photo('klisab-selection-01','Model in a brown outfit beside a car and pink backdrop'),photo('klisab-2','Model in a brown suit beside a dark car')]},
  {title:'Capture. Rework. Return.',text:'Point-cloud captures and depth studies informed the image-making process. We developed the workflow together, returning processed captures to the physical LED backdrop during the shoot.',images:[photo('klisab-process-09','Landscape point-cloud reconstruction of a figure and car','Point-cloud capture study from the production case.')],process:true},
  {images:[photo('klisab-process-04','Grey depth study of a model standing beside a car'),photo('klisab-process-05','Grey depth study of a standing model'),photo('klisab-process-07','Point-cloud study of a model’s head and hat'),photo('klisab-process-15','Depth study of a model holding a bag')],process:true},
  {images:[photo('klisab-bts','Camera and laptop in front of the physical LED set','Original on-set documentation: capture, processing and the LED backdrop.')],process:true}
 ]
});
caseUpdate('flabbergast-culture',{
 name:'Flabbergast — Culture',client:'Flabbergast',services:'Concept · Direction · Photography',studio:'Future Folklore',
 heroVideo:{src:'culture-film-v7.mp4',poster:'culture-2',width:1280,height:720,label:'Culture film · selected version'},
 video:null,
 credits:['Concept, art direction & photography — Future Folklore','Additional art direction — Ivana Šilić','Camera & post-production — collaborating specialists'],
 sections:[
  {title:'People, with a little friction',text:'A photographic series bringing together observed and staged office situations. Nikola and I took turns behind the camera, working with the people and spaces of the agency.',images:[photo('culture-photo-05','Flabbergast team gathered around an office table'),photo('culture-photo-07','Plants, cabinet and workspaces inside the Flabbergast office')]},
  {images:[photo('culture-photo-08','Seated team member beside an office plant'),photo('culture-photo-09','Team member wearing a yellow sweater in an elevator'),photo('culture-photo-11','Team member playing table tennis'),photo('culture-photo-16','Team member posing with a red ball')]},
  {title:'The working environment',images:[photo('culture-photo-19','Team member working at a monitor in the office'),photo('culture-photo-03','Books and objects on an office table')]}
 ]
});
caseUpdate('dubrovnik-summer-festival',{
 client:'Dubrovnik Summer Festival',services:'Art direction · Photography',studio:'Future Folklore · Identity by ĐKĆ',
 sections:[{title:'Light defines the form',images:[photo('dlji-photo-1','Red botanical form lit against a pale warm background'),photo('dlji-photo-2','Cactus forms shaped by directional light'),photo('dlji-photo-3','Dark botanical form against a pale warm background')]},{title:'Within the identity',images:[photo('dubrovnik-2','Festival poster combining botanical photography and typography'),photo('dubrovnik-3','Festival identity application with botanical photography')]}]
});
caseUpdate('ira-rumora',{
 client:'Ira Rumora',services:'Art direction · Photography · Image experiments',studio:'Future Folklore',
 sections:[{title:'Characters from the collection',images:[photo('ira-2','Silver-clad figure in front of a patterned wall'),photo('ira-3','Silver-clad figure seated in a green room'),photo('ira-4','Portrait of a model wearing a reflective pointed hat'),photo('ira-5','Reflective costume and pointed hat against a green wall')]},{title:'Extend the photograph',text:'My contribution included personal image processing and experiments in post-production, within our joint photographic work.',images:[photo('ira-6','Blurred portrait of a model wearing a yellow hat'),photo('ira-7','Visually transformed fashion figure in a yellow-green environment')]}]
});
caseUpdate('foul-plays',{
 clientLabel:'Context',client:'Galerija Močvara · Dvorana Jedinstvo',services:'Independent artwork · Ceramics · Space',studio:'Luka Kedžo',
 sections:[{images:[photo('foul-object','Green ceramic form within the Foul Plays installation'),photo('foul-2','Red ceramic form on a textured surface')]},{title:'A single environment',images:[photo('foul-context','Furniture, ceramic objects and imagery in the theatrical installation','Installation photography · Karla Jurić.')]}]
});

const worldCase={slug:'world-world-app',name:'World / World App',subtitle:'Privacy as a material idea',kind:'Concept · CGI art direction · Motion',category:'Film & direction',client:'Flabbergast',brand:'World / World App',services:'Concept · Art direction',studio:'Future Folklore',cover:'world-app-film-poster',landscape:true,
 images:['world-app-film-poster'],alt:['Sphere and refractive screen layers from the World App film'],
 heroVideo:{src:'world-app-film.mp4',poster:'world-app-film-poster',width:1280,height:722,label:'World App · selected film'},
 intro:'We proposed privacy as the communication direction, using refractive glass to distort and obscure the sphere. The material behaviour becomes the visual idea.',
 role:'Joint concept and art direction with Nikola, guiding an external CGI artist through shots, materials and motion. The work was developed for Flabbergast.',status:'World App film and a separate related World / Orb motion study',
 decisions:[['Give the material a purpose','The refraction makes privacy visible: the sphere can be present while its image is obscured.'],['Direct the behaviour','We guided how the glass layers distort and reveal the sphere, working with the CGI artist through the development of the images and movement.']],
 sections:[{title:'World App',images:[photo('world-app-film-end','Sphere seen through the refractive screen layers','Selected frame from the World App film.')]},{title:'Developing the sequence',text:'Original production-board material: storyboard, material development and a clay preview. These are development studies, shown separately from the finished film.',images:[photo('world-storyboard','Original World App storyboard frame','Production storyboard frame.'),photo('world-materials','World App material and sequence development board','Production development.'),photo('world-clay','World App clay preview from the production board','Clay preview.')],process:true},{title:'World / Orb',text:'A related motion study centred on the physical sphere. Shown as its own output, distinct from the World App sequence above.',video:{src:'world-orb-study.mp4',poster:'world-orb-study-poster',width:1280,height:720,label:'World / Orb · selected motion study'}}],
 credits:['Concept & art direction — Future Folklore','CGI execution — external collaborating artist','Commissioning agency — Flabbergast']};
const finalOfferCase={slug:'final-offer',name:'Final Offer',subtitle:'A city hidden in a mark',kind:'Concept · CGI art direction · Brand motion',category:'Film & direction',client:'Flabbergast',brand:'Final Offer',services:'Concept · Art direction',studio:'Future Folklore',cover:'final-offer-film-poster',landscape:true,
 images:['final-offer-film-poster'],alt:['Architectural city forms from the Final Offer film'],
 heroVideo:{src:'final-offer-film.mp4',poster:'final-offer-film-poster',width:1280,height:720,label:'Final Offer · selected film'},
 intro:'An existing brand mark became the starting point for a city. The film moves through the architectural forms before resolving them into the original sign.',
 role:'Joint concept and art direction with Nikola for Flabbergast, working with specialist CGI collaborators. The supplied brand identity was the starting point.',status:'City-to-mark motion sequence',
 decisions:[['Make the reveal carry the idea','The city needed to feel believable while leaving room for the central transformation. Architecture supports the mark rather than competing with it.'],['Find the right pace','We refined the camera speed: faster movement made the city feel like a gaming environment. A more measured pace gave the reveal the finesse we wanted for a real-estate brand.']],
 sections:[{title:'From architecture to identity',images:[photo('final-offer-1','Camera moving through the architectural city forms'),photo('final-offer-2','City forms resolving toward the existing Final Offer mark'),photo('final-offer-hero','Architectural forms arranged around the negative-space brand mark','City-to-mark reveal.')]},{title:'The starting point',images:[photo('final-offer-mark','Existing Final Offer brand mark','Existing brand mark · identity design by others.')],process:true}],
 credits:['Concept & art direction — Future Folklore','Additional art direction — Ivana Šilić','CGI execution — collaborating specialists','Existing brand identity — supplied','Commissioning agency — Flabbergast']};
projects.splice(3,0,worldCase,finalOfferCase);

const ikeaCase={
 slug:'ikea',name:'IKEA',subtitle:'Product stories, directed through production',kind:'Product imagery · Film concepts · Art direction',category:'Product & direction',
 client:'IKEA of Sweden',services:'Art direction · Concepts · Film',studioLabel:'Role',studio:'External Art Director',
 cover:'ikea-oven-silver',images:['ikea-oven-silver'],alt:['Silver IKEA oven with food in a kitchen setting'],
 heroVideo:{src:'ikea-cooking.mp4',poster:'ikea-cooking-poster',width:1080,height:1080,label:'Cooking film · 00:37'},
 intro:'Making product stories clear through images and action. My work with IKEA of Sweden spans appliance imagery, film concepts and art direction through production.',
 role:'As an external art director, I worked with product specialists, creative directors, production leaders and image-making teams. Each project involved a different level of responsibility, from guiding CGI imagery to developing a film and directing its shoot remotely.',
 status:'Selected appliance imagery, cooking film and TONSTAD chair film',
 sections:[
  {title:'Cooking film — directing from a distance',text:'I conceived the approach and prepared the complete shooting plan: casting, the model’s movements, camera positions, framing and the direction of light. I directed the shoot remotely, then guided the edit and post-production.',images:[photo('ikea-cooking-detail','Close-up of the cooking surface controls','Cooking film · selected detail frame.'),photo('ikea-cooking-action','Cooking action seen from above','Cooking film · selected action frame.')]},
  {title:'Appliance imagery — choose what the image tells',text:'Working on the CGI set, I guided camera distance, angle, framing and light. The product and its use needed to remain clear, with food and the surrounding interior supporting the story.',images:[photo('ikea-oven-silver','Silver IKEA oven with food visible on its shelves'),photo('ikea-oven-black','Black IKEA oven with food visible inside'),photo('ikea-oven-open','Open silver IKEA oven showing cooking trays'),photo('ikea-kitchen','IKEA appliances integrated into a kitchen interior')]},
  {title:'TONSTAD — a film planned before the set',text:'I developed the concept, script and shooting plan for the chair film, defining how action and detail would introduce the product. The production crew executed the film from that plan.',video:{src:'ikea-tonstad.mp4',poster:'ikea-tonstad-poster',width:1080,height:1080,label:'TONSTAD chair film · 00:20'}},
  {images:[photo('ikea-tonstad-detail','Hand demonstrating the upholstery of the TONSTAD chair','TONSTAD · material detail from the film.'),photo('ikea-tonstad-action','Model demonstrating the TONSTAD chair','TONSTAD · action from the film.')]}
 ],
 decisions:[['Build the action around the product','For the cooking film, I planned the model’s movements together with the framing and lighting. The action demonstrates the product while giving the film a clear sequence.'],['Keep the direction through the edit','After the remote cooking shoot, I continued with the editor, colourist and post-production agency, guiding the work through to the final version.']],
 credits:[
  'Appliance imagery — art direction: Luka Kedžo',
  'Appliance interiors — Jacob Hertzell / IKEA',
  'CGI execution — production artists',
  'Cooking film — concept, shooting plan & remote art direction: Luka Kedžo',
  'TONSTAD film — concept, script & shooting plan: Luka Kedžo',
  'Camera, lighting, cooking, performance & post-production — project-specific production collaborators'
 ]
};
projects.splice(2,0,ikeaCase);
// The leading three follow the personal core selection, with IKEA publicly authorised.
projects.sort((a,b)=>{const lead=['klisab','vogue-adria','ikea'];const ai=lead.indexOf(a.slug),bi=lead.indexOf(b.slug);return ai<0?(bi<0?0:1):(bi<0?-1:ai-bi);});

// Expanded from the complete IKEA source. Studio scope and individual roles stay distinct.
Object.assign(ikeaCase,{
 subtitle:'Rooms, products and the way they are shown',
 kind:'Art direction · CGI imagery · Film',
 services:'Art direction · Image development · Film',
 studio:'External Art Director / Future Folklore',
 cover:'ikea-rac-axstad',hero:'ikea-rac-axstad',heroAlt:'AXSTAD kitchen with olive-green cabinets, a white island and natural light',
 heroVideo:null,landscape:true,
 images:['ikea-rac-axstad'],alt:['AXSTAD kitchen with olive-green cabinets, a white island and natural light'],
 intro:'A collaboration with IKEA of Sweden across room imagery, outdoor furniture, dining and kitchen appliances. The work connects art direction with the practical development of images and films.',
 role:'Working as an external art director through Future Folklore, I collaborate within IKEA’s in-house creative and production structure. The selection brings together studio projects with my specific appliance and film responsibilities, credited below.',
 status:'Selected work across five project groups',
 contents:[['Rooms','rooms'],['Outdoor','outdoor'],['Dining','dining'],['Appliances L3','appliances-l3'],['Appliances L4','appliances-l4']],
 sections:[
  {id:'rooms',title:'Range Area Content — rooms with a point of view',text:'Kitchen and bathroom imagery developed within Future Folklore’s collaboration with IKEA. The room briefs define the living situation and range requirements; the production develops composition, light, materials and propping through successive image reviews.',images:[photo('ikea-rac-havstorp','HAVSTORP kitchen with open and closed storage','HAVSTORP · kitchen imagery.'),photo('ikea-rac-enhet','ENHET bathroom with blue tiles and open storage','ENHET · bathroom imagery.')]},
  {title:'From blockout to render',text:'Production material from the AXSTAD room. The blockout establishes the spatial arrangement; the later render develops the light, materials and objects before final retouching.',images:[photo('ikea-rac-blockout','AXSTAD kitchen blockout showing the room and camera composition','Production blockout.'),photo('ikea-rac-render','AXSTAD kitchen render with developed lighting, materials and propping','Render before retouch.')],process:true},
  {id:'outdoor',title:'NÄMMARÖ — different ways to be outside',text:'From compact balconies to planted courtyards, the image series follows the outdoor range through different spaces. Lighting, materials and propping give each setting its own character while keeping the furniture legible. Art direction and production: Future Folklore, on IKEA’s brief.',layout:'trio',images:[photo('ikea-outdoor-courtyard','NÄMMARÖ lounge furniture in a planted courtyard','Courtyard lounge.'),photo('ikea-outdoor-balcony','Outdoor dining furniture on a narrow city balcony','Small-space setting.'),photo('ikea-outdoor-small-space','Cushion and outdoor furniture detail among plants','Material and product detail.')]},
  {id:'dining',title:'TONSTAD & NÄSINGE — two dining characters',text:'Contemporary TONSTAD and warm, traditional NÄSINGE, each presented through its own palette, materials and room settings. Dining art direction: Cecilia Höglund / IKEA with Luka Kedžo / Future Folklore.',layout:'trio',images:[photo('ikea-dining-tonstad','TONSTAD dining table and upholstered chairs in a bright room','TONSTAD.'),photo('ikea-dining-nasinge','White NÄSINGE dining furniture in a warm kitchen','NÄSINGE · light setting.'),photo('ikea-dining-dark','Dark NÄSINGE dining furniture with warm interior details','NÄSINGE · dark setting.')]},
  {title:'TONSTAD — a film planned before the set',text:'For the chair film, I developed the concept, script and shooting plan, defining how action and detail would introduce the product. The production crew executed the film from that plan.',video:{src:'ikea-tonstad.mp4',poster:'ikea-tonstad-poster',width:1080,height:1080,label:'TONSTAD chair film · 00:20'}},
  {id:'appliances-l3',title:'Appliances L3 — food gives function a context',text:'My art direction connects the appliance with its use: food, steam, open trays and the surrounding kitchen. Working with Jacob Hertzell at IKEA and the production artists, I guided camera distance, angle, framing and light.',images:[photo('ikea-oven-silver','Silver IKEA oven with food visible on its shelves'),photo('ikea-oven-black','Black IKEA oven with food visible inside'),photo('ikea-l3-hob','Extractor hob with food and steam rising from a pan'),photo('ikea-l3-hood','White extractor hood with light and rising steam'),photo('ikea-l3-dishwasher','Open integrated dishwasher in a light kitchen','Product use and the surrounding room.')]},
  {title:'A review becomes visible',text:'An early oven draft and the retouched final from the production sequence. Camera, light, food and propping are reviewed as parts of the same image.',images:[photo('ikea-l3-draft','Early oven image with trays arranged on the kitchen worktop','Early production draft.'),photo('ikea-l3-final','Retouched oven image with food and kitchen propping','Retouched final.')],process:true},
  {title:'Cooking film — directing from a distance',text:'I conceived the approach and prepared the complete shooting plan: casting, the model’s movements, camera positions, framing and the direction of light. I directed the shoot remotely, then guided the edit and post-production.',video:{src:'ikea-cooking.mp4',poster:'ikea-cooking-poster',width:1080,height:1080,label:'Cooking film · 00:37'}},
  {images:[photo('ikea-cooking-detail','Close-up of the cooking surface controls','Cooking film · product detail.'),photo('ikea-cooking-action','Cooking action seen from above','Cooking film · action frame.')]},
  {id:'appliances-l4',title:'Appliances L4 — carry the direction forward',text:'The next appliance range carries the food-led look into further ovens, microwaves and hoods. I continued art direction with Jacob Hertzell at IKEA, reviewing the stills and films with the production team through retouch and grade.',images:[photo('ikea-l4-oven','Dark kitchen with a black appliance stack and an open door'),photo('ikea-l4-microwave','Oven with an open tray of roasted vegetables'),photo('ikea-l4-hood','Black wall hood with cooking steam rising below it'),photo('ikea-l4-hood-detail','Built-in hood and cooking pots in an oak kitchen')]},
  {title:'Refining the finish',text:'The production review sequence shows refinement of the filter reflections and light strip. These stages make the finishing work visible alongside the final range imagery.',images:[photo('ikea-l4-draft','Early render of the underside of an extractor hood','Review draft.'),photo('ikea-l4-final','Finished render of the underside of an extractor hood','Retouched final.')],process:true}
 ],
 decisions:[['A brief becomes an image','IKEA’s teams establish the brief. Art direction carries it into the way the room or product is seen, then follows that direction through production reviews.'],['Different projects, precise responsibilities','The cooking film includes my remote direction of the shoot and creative guidance through post-production. The TONSTAD chair film demonstrates my concept, script and shooting-plan work.']],
 credits:[
  'RAC & outdoor imagery — art direction and production: Future Folklore',
  'Dining art direction — Cecilia Höglund / IKEA + Luka Kedžo / Future Folklore',
  'Appliances L3 & L4 — art direction: Luka Kedžo / Future Folklore',
  'Appliance interior design — Jacob Hertzell / IKEA',
  'CGI execution & retouch — production artists and specialist collaborators',
  'Cooking film — concept, shooting plan & remote art direction: Luka Kedžo',
  'TONSTAD chair film — concept, script & shooting plan: Luka Kedžo',
  'Live-action camera, lighting, cooking, performance & post-production — production collaborators'
 ]
});

// V10: the first film brings people into the IKEA story; project images stay uncropped.
ikeaCase.heroVideo={src:'ikea-tonstad.mp4',poster:'ikea-tonstad-poster',width:1080,height:1080,label:'TONSTAD chair film · 00:20',credit:'Concept, script & shooting plan — Luka Kedžo. Film production — collaborating crew.'};
ikeaCase.cover='ikea-tonstad-poster';
ikeaCase.sections[0].images.unshift(photo('ikea-rac-axstad','AXSTAD kitchen with olive-green cabinets, a white island and natural light','AXSTAD · room imagery.'));
ikeaCase.sections=ikeaCase.sections.filter(s=>!s.video||s.video.src!=='ikea-tonstad.mp4');
const archivedProjects=[projects.find(p=>p.slug==='foul-plays')];
const poemCase={slug:'a-poem-unfair',name:'A Poem Unfair',subtitle:'A script becomes a shared performance',kind:'Independent artwork · Performance · Film',category:'Independent practice',clientLabel:'Context',client:'Garaža Kamba, Zagreb · 2022',studioLabel:'Artist',studio:'Luka Kedžo',services:'Concept · Script · Performance direction',cover:'poem-hero',hero:'poem-hero',landscape:true,alt:['Daylight performance with a red-clad figure on a car'],
intro:'A written situation becomes a performance, shaped with the people who inhabit it. A Poem Unfair moves between script, rehearsal and a separate performance for the camera.',
role:'I developed the concept and script, and directed the performers’ emotions, movement and actions. Rehearsal and improvisation changed the situation; those contributions became part of the script. I also guided the edit creatively, with particular attention to the rhythm of the spoken lines.',
status:'First part of Fortune After Difficulties · Performance at Garaža Kamba, 23 December 2022',link:'https://lukakedzo.com/a-poem-unfair',linkLabel:'More about the artwork',
sections:[{title:'Written, rehearsed, reworked',text:'The script gives the performers a situation to work from. Movement and exchange develop through rehearsal, with choreographic collaboration by Dora Brkarić.',images:[photo('poem-still-1','Two performers inside a car','Still from the public film excerpt.'),photo('poem-still-2','Performer and car in the daylight setting','Still from the public film excerpt.')]},{title:'A performance for the camera',text:'A publicly available excerpt from the film. The complete film remains available through the art practice on request.',video:{src:'poem-public-excerpt.mp4',poster:'poem-still-1',width:1280,height:656,label:'Public film excerpt · 00:32 · Unmute for dialogue'}},{images:[photo('poem-still-3','Action unfolding beside the car','Still from the public film excerpt.'),photo('poem-still-4','Performers in the daylight exterior','Still from the public film excerpt.')]},{title:'The working script',text:'The written material remains part of the process: a place to develop actions, exchanges and their timing.',images:[photo('poem-script','Hands holding an annotated printed script outdoors','Working-script documentation · artist archive.')],process:true}],
decisions:[['Direct the situation','Performance direction connects the words with emotion and movement, leaving room for the performers to affect what happens.'],['Find the rhythm','Creative guidance continued into the edit, refining the timing of the spoken lines with the editor. Editing, colour and sound were executed by collaborators.']],
credits:['Concept, script & performance direction — Luka Kedžo','Choreographic collaboration — Dora Brkarić','Styling & set — Barbara Radelja','Performers — Laura Brcković, Dora Brkarić, Aneta Grabovac, Ema Šunde','Curator — Marija Kamber','Camera, editing, colour & sound — collaborating specialists']};
projects.splice(projects.findIndex(p=>p.slug==='foul-plays'),1,poemCase);

// V17: distinct summer / winter editorials, and a more varied public sequence.
const vogueCombined=projects.find(p=>p.slug==='vogue-adria');
vogueCombined.subtitle='Summer of Music / Beauty held in ice';
vogueCombined.hero='vogue-summer-paper-hq';vogueCombined.heroAlt='Perfume framed by sunlit yellow and peach paper';
vogueCombined.intro='Two beauty editorials for Vogue Adria: Summer of Music and Beauty held in ice. Distinct material worlds, connected through photography and light.';
vogueCombined.role='The summer series brings together paper, colour and hard light. For the winter editorial, Nikola and I worked jointly on art direction and photography, coordinating the ice sets with ARCTIC Luxury Ice and reviewing retouching with Studio Gessner.';
vogueCombined.status='Summer of Music · 2025 / Winter beauty editorial · 2025';
vogueCombined.contents=[['Summer','summer'],['Ice','ice'],['Retouch review','retouch']];
vogueCombined.sections.unshift({id:'summer',title:'Summer of Music',text:'Paper, layered photographs and sunlit surfaces give the summer series its own material world.',images:[photo('vogue-summer-red-hq','Amber perfume photograph rebuilt from fragments on a red surface'),photo('vogue-summer-yellow-hq','Beauty product against yellow paper and bright, graphic reflections')]});
vogueCombined.sections[1].id='ice';vogueCombined.sections[1].title='Beauty held in ice';vogueCombined.sections[1].images.unshift(photo('vogue-1','Beauty product seen through a block of turquoise ice'));
vogueCombined.sections.find(s=>s.title==='Through the retouch').id='retouch';
vogueCombined.credits=['Summer of Music — imagery: Future Folklore','Beauty held in ice — art direction & photography: Future Folklore','Winter ice set design — ARCTIC Luxury Ice','Winter post-production — Studio Gessner + Future Folklore'];
const publicOrder=['klisab','ikea','ira-rumora','vogue-adria','flabbergast-culture','world-world-app','dubrovnik-summer-festival','final-offer','a-poem-unfair'];
projects.sort((a,b)=>publicOrder.indexOf(a.slug)-publicOrder.indexOf(b.slug));

// V18: process lives with its project; the introductory reel shows resolved work.
const klisabProcessCase=projects.find(p=>p.slug==='klisab');
const klisabGallery=klisabProcessCase.sections.find(s=>s.title==='The collection stays visible');
klisabGallery.id='series';
klisabProcessCase.sections=[
 {id:'campaign',images:[photo('klisab-selection-04','Model and Lexus in front of a fragmented photographic backdrop')]},
 {id:'process',title:'Develop the image language',text:'Cut-outs, stretched imagery and software tests explore how the collection could shape the backdrop. These original working materials show development of the image-making approach, before the finished campaign photographs.',images:[photo('process-klisab-plan','Original Figma production board with a model cut-out, image stretch and software test','Original image-development study · Future Folklore.')],process:true},
 {title:'Capture and rework',text:'Point-cloud captures and depth studies became material to work with. We developed the workflow together, moving between the captured image and its transformation.',images:[photo('klisab-process-09','Landscape point-cloud reconstruction of a figure and car','Point-cloud capture study · Future Folklore.'),photo('klisab-process-04','Grey depth study of a model standing beside a car'),photo('klisab-process-05','Grey depth study of a standing model'),photo('klisab-process-07','Point-cloud study of a model’s head and hat'),photo('klisab-process-15','Depth study of a model holding a bag')],process:true},
 {id:'on-set',title:'Bring it back to the set',text:'Processed captures returned to the physical LED backdrop during the shoot. Camera, garment and background became one scene. The final selection balances that experiment with a clear view of the collection.',images:[photo('klisab-led-set-wide','Wide view of the KLISAB LED set with colour studies, lighting and production equipment','Original on-set documentation · Future Folklore.')],process:true},
 klisabGallery
];
klisabProcessCase.contents=[['Campaign','campaign'],['Development','process'],['On set','on-set'],['Final series','series']];

const summerProcessIndex=vogueCombined.sections.findIndex(s=>s.id==='summer')+1;
vogueCombined.sections.splice(summerProcessIndex,0,
 {id:'summer-process',title:'Summer — build the composition',text:'A product photograph and simplified shapes establish the relationship between the bottle, its surroundings and empty space. Moving and scaling those shapes produces different composition studies. Two of the four original Figma variants are shown here.',images:[photo('vogue-summer-study-a','Original L’Oréal composition study with simplified cut-out shapes','Original composition study · Future Folklore.'),photo('vogue-summer-study-b','Second original L’Oréal composition study with a different arrangement','Alternative composition study · Future Folklore.')],process:true},
 {title:'Give the image a physical presence',text:'In the finished L’Oréal photograph, cut paper, textured material and hard shadows give the scene depth. The studies document related development options; the final composition takes its own form.',images:[photo('vogue-summer-cutout-final','Finished L’Oréal photograph with cut paper, textured material and hard shadows','Summer of Music · Finished photograph · Future Folklore.')]}
);
vogueCombined.contents=[['Summer','summer'],['Summer development','summer-process'],['Ice','ice'],['Retouch review','retouch']];

const cultureProcessCase=projects.find(p=>p.slug==='flabbergast-culture');
cultureProcessCase.sections[0].id='photography';
cultureProcessCase.sections.splice(1,0,
 {id:'process',title:'An alternative cut-out direction',text:'Alongside our photographic work, I developed a red cut-out motion proposal. Source annotations map where a person could separate from the photographic scene and how the silhouette could move. This direction was not selected by the client.',images:[photo('process-culture-person-notes','Original source photograph with motion arrows and a red silhouette annotation','Original motion-development notes.'),photo('process-culture-red-person','Original solid-red cut-out treatment of a seated person','Proposed visual treatment · Not selected.')],process:true},
 {title:'Extend the treatment to a group',text:'The same treatment was explored with several people, simplifying the photographed team into graphic silhouettes. This is a development branch of the project, shown separately from the finished Culture film above.',images:[photo('process-culture-group-notes','Original group photograph annotated with movement arrows','Group motion-development notes.'),photo('process-culture-red-group','Original proposed red cut-out group treatment','Red cut-out group proposal · Not selected.')],process:true}
);
cultureProcessCase.contents=[['Photography','photography'],['Cut-out proposal','process']];
cultureProcessCase.credits.push('Red cut-out motion proposal — Luka Kedžo · Not selected');

// IKEA retains its own production story and direct access to source development.
ikeaCase.sections.find(s=>s.title==='From blockout to render').id='process';
ikeaCase.contents.splice(1,0,['Development','process']);

// V21: retain the process sequence; strengthen its imagery from Luka’s Social selection.
const klisabVisualCase=projects.find(p=>p.slug==='klisab');
const klisabDevelop=klisabVisualCase.sections.find(s=>s.id==='process');
klisabDevelop.text='We explored the photographed scene as a spatial image, changing the relationship between the model, the car and the backdrop.';
klisabDevelop.images=[photo('klisab-social-space','Spatial image study with a blue Lexus and a figure inside the reconstructed scene','Spatial image study · Future Folklore.'),photo('klisab-process-04','Depth study of a model standing beside the car','Depth study · Future Folklore.')];
const klisabRework=klisabVisualCase.sections.find(s=>s.title==='Capture and rework');
klisabRework.id='rework';klisabRework.text='The captures became material to rework: the texture of a garment, a face and the edges of a figure could take on a different visual form.';
klisabRework.images=[photo('klisab-social-cloth-hq','Detail of patchwork clothing within a fragmented spatial capture','Reworked capture · Garment detail.'),photo('klisab-social-portrait-hq','Portrait transformed into layered circular fragments','Reworked capture · Portrait study.')];
klisabVisualCase.sections.find(s=>s.id==='on-set').text='Processed captures returned to the LED backdrop during the shoot. Camera, garment and background became one scene.';
klisabVisualCase.sections.find(s=>s.id==='series').text='The finished photographs move between an expressive backdrop and a clearer view of the collection.';
klisabVisualCase.sections.forEach(s=>s.copyBelow=true);
klisabVisualCase.contents=[['Campaign','campaign'],['Development','process'],['Rework','rework'],['On set','on-set'],['Final series','series']];

// V22: concise responsibilities and less repeated process narration.
cultureProcessCase.role='I coordinated communication with Flabbergast and took a leading role in script and shooting-plan development through Future Folklore. Direction on set was shared, followed by my creative review through post-production.';
const iraConcise=projects.find(p=>p.slug==='ira-rumora');
iraConcise.role='Art direction on set and hands-on image processing through Future Folklore.';
iraConcise.sections.find(s=>s.title==='Extend the photograph').text='Blur, repeated features and altered surroundings shift the character of the photographed figure.';
iraConcise.decisions=[iraConcise.decisions[0]];
vogueCombined.role='The summer series explores paper, colour and hard light. For Beauty held in ice, my work through Future Folklore combined art direction and photography.';
vogueCombined.decisions=[vogueCombined.decisions[0]];

// V23: one consistent case column, restrained typography and fewer repeated finals.
klisabVisualCase.heroPair=[photo('klisab-1','Finished KLISAB campaign image with a fragmented LED backdrop'),photo('klisab-3','Finished KLISAB fashion portrait against a patterned backdrop')];
klisabVisualCase.videoCompanion=photo('klisab-selection-04','Model and Lexus in front of a fragmented photographic backdrop','Campaign photograph · Luka Kedžo with Future Folklore.');
klisabVisualCase.sections=klisabVisualCase.sections.filter(s=>s.id!=='campaign');
klisabVisualCase.sections.find(s=>s.id==='series').images=klisabVisualCase.sections.find(s=>s.id==='series').images.filter(x=>['klisab-selection-08','klisab-selection-09','klisab-selection-11','klisab-selection-20'].includes(x.key));
klisabVisualCase.contents=klisabVisualCase.contents.filter(([label,id])=>id!=='campaign');

// V24: restore a single opening photograph and the wide point-cloud study.
klisabVisualCase.heroPair=null;
klisabVisualCase.hero='thumb-klisab';klisabVisualCase.heroAlt='Model beside a Lexus in front of a pink LED backdrop';klisabVisualCase.landscape=true;
klisabVisualCase.videoCompanion=photo('klisab-3','Finished photograph of the black leather look explored in the clip','Same look · Campaign photograph.');
klisabRework.images.unshift(photo('klisab-process-09','Wide point-cloud capture of a model in a brown suit beside the car','Point-cloud capture study · Future Folklore.'));

// V27: a tighter IKEA edit, retaining both films and large native imagery.
ikeaCase.sections=ikeaCase.sections.filter(s=>
 s.title!=='Refining the finish' && s.title!=='A review becomes visible' &&
 !(s.images&&s.images.some(m=>m.key==='ikea-cooking-detail'))
);
const ikeaOutdoorEdit=ikeaCase.sections.find(s=>s.id==='outdoor');
ikeaOutdoorEdit.images=ikeaOutdoorEdit.images.filter(m=>m.key!=='ikea-outdoor-balcony');
delete ikeaOutdoorEdit.layout;
ikeaOutdoorEdit.title='NÄMMARÖ — light, space and material';
ikeaOutdoorEdit.text='Sunlight, planting and tactile detail give the outdoor range a lived-in setting while keeping the furniture clear. Art direction and production: Future Folklore, on IKEA’s brief.';
ikeaCase.sections.find(s=>s.id==='appliances-l3').images=ikeaCase.sections.find(s=>s.id==='appliances-l3').images.filter(m=>m.key!=='ikea-oven-black');
ikeaCase.sections.find(s=>s.id==='appliances-l4').images=ikeaCase.sections.find(s=>s.id==='appliances-l4').images.filter(m=>m.key!=='ikea-l4-oven');

ikeaCase.sections.find(s=>s.id==='appliances-l4').images.find(m=>m.key==='ikea-l4-microwave').alt='Black IKEA oven and microwave stack in a grey kitchen with food visible inside the oven';

// V28: NÄSINGE dark table in the bright kitchen, replacing the striped-wall room.
const ikeaDiningKitchen=ikeaCase.sections.find(s=>s.id==='dining');
ikeaDiningKitchen.images=ikeaDiningKitchen.images.map(m=>m.key==='ikea-dining-dark'?photo('ikea-dining-kitchen-hq','Dark NÄSINGE gateleg table and chairs in a bright kitchen','NÄSINGE · kitchen setting.'):m);

// V30: Ira Rumora — campaign first, supported by real set and post-production material.
Object.assign(iraConcise,{
 subtitle:'Survival Tactics',kind:'Fashion campaign · Art direction · Photography',
 hero:'ira-open-1-hq',heroAlt:'Silver-clad figure in a wide stance against a wall of repeated faces',heroPair:[photo('ira-open-1-hq','Silver-clad figure in a wide stance against a wall of repeated faces'),photo('ira-open-2-hq','Close-up of an eye held open by two long pale nails'),photo('ira-open-3-hq','Portrait of a model in a black bat-winged hat with red eyes')],
 intro:'Ira Rumora’s Survival Tactics turns protective gestures into clothing. Through Future Folklore, we translated the collection into a cast of characters.',
 role:'Within Future Folklore’s joint image-making, I contributed to art direction on set and photography, and personally worked on image processing and post-production experiments.',
 status:'Fall/Winter collection · 2024',
 contents:[['Campaign','campaign'],['On set','on-set'],['Image development','process'],['Final images','finals']],
 sections:[
  {id:'campaign',title:'Give each look a character',text:'Full-length poses, direct portraits and material details give the collection different registers, from the sculptural silver silhouette to the gestures of the gloved figure.',copyBelow:true,images:[
   photo('ira-blue-portrait-hq','Finished campaign portrait with a sculptural black hat, red eyes and blue backdrop'),
   photo('ira-silver-pose-hq','Full-length campaign photograph of the silver-clad figure in a kneeling pose'),
   photo('ira-glove-portrait-hq','Campaign portrait of a model holding a black gloved hand beside her face'),
   photo('ira-garment-detail-hq','Campaign detail of black shorts with blue sides, gloves and boots'),
   photo('ira-3','Silver-clad figure seated in a green room beside a framed portrait')
  ]},
  {id:'on-set',title:'Build the character on set',text:'The photographs begin with physical decisions: the silhouette, makeup, pose and light. These on-set images show the team preparing the silver look before it becomes a finished portrait.',copyBelow:true,images:[
   photo('ira-bts-styling-hq','Styling team adjusting the reflective costume and tall hat on set','On-set styling.'),
   photo('ira-bts-preparation-hq','Team preparing the hat and makeup against the green studio background','Preparing the look.')
  ]},
  {id:'process',title:'Extend the photograph',text:'My hands-on post-production experiments explored blur and repeated facial features. The working comparison shows alternative treatments; the images below show how those investigations change the photographed character.',copyBelow:true,process:true,images:[
   photo('ira-edit-review-hq','Original working comparison of a yellow-hat portrait and a blurred image treatment','Image development · working comparison.'),
   photo('ira-6','Blurred yellow-hat portrait developed through post-production'),
   photo('ira-1','Yellow-hat portrait with repeated facial features')
  ]},
  {id:'finals',title:'The photographed and the altered',text:'The series moves between a character built physically on set and an image transformed in post-production. Ira’s collection remains the starting point throughout.',copyBelow:true,images:[
   photo('ira-nose-portrait-hq','Finished silver-hat portrait with a physical nose prosthetic against a green backdrop'),
   photo('ira-2','Finished silver-clad campaign figure surrounded by repeated facial imagery')
  ]}
 ],decisions:[],
 credits:[
  'Collection & collection concept — Ira Rumora',
  'Art direction, photography & post-production — Luka Kedžo with Future Folklore',
  'Styling — Marcela Vrček',
  'Makeup — Iva Rukavina',
  'Models — Evita Mandić, Lucia Dujić'
 ]
});

iraConcise.kind='Fashion campaign · Image-making';
iraConcise.contents=[['Campaign','campaign'],['On set','on-set'],['Process','process'],['Finals','finals']];

// V31: remove repeated blur and close with the warm image-making pair.
const iraTri=iraConcise.heroPair;iraConcise.heroPair=[photo('ira-alt2-1-hq','Silver-clad figure in a pointed hat kneeling in black and white'),photo('ira-alt2-2-hq','Close portrait of a face under a silver pointed hat with a white pompom')];
const iraVariant=new URLSearchParams(window.LK_SEARCH||location.search).get('ira');
if(iraVariant==='tri'){iraConcise.heroPair=iraTri;}
if(iraVariant==='dva'){iraConcise.heroPair=[photo('ira-alt-1-hq','Model in boxing gloves with long pale nails, one red and one blue eye'),photo('ira-alt-2-hq','Metallic grey shorts with blue fur sides and fingerless gloves')];}
const iraProcessEdit=iraConcise.sections.find(s=>s.id==='process');
iraProcessEdit.images=iraProcessEdit.images.filter(m=>m.key==='ira-edit-review-hq');
iraProcessEdit.text='The working comparison explores different treatments of the same portrait, from altered facial features to blur.';
const iraFinalEdit=iraConcise.sections.find(s=>s.id==='finals');
iraFinalEdit.title='Let the image shift';
iraFinalEdit.images=[photo('ira-1','Finished yellow-hat portrait with repeated facial features'),photo('ira-7','Finished full-length figure transformed through yellow-green colour and light')];
iraFinalEdit.text='The final images move from repeated facial features to a transformed full-length figure, extending the collection’s characters through post-production.';

// V32: Vogue — two material worlds, a tighter winter edit and consistent case rhythm.
const vogueSummer=vogueCombined.sections.find(s=>s.id==='summer');
const vogueSummerProcess=vogueCombined.sections.find(s=>s.id==='summer-process');
const voguePaperFinal=vogueCombined.sections.find(s=>s.title==='Give the image a physical presence');
const vogueRetouch=vogueCombined.sections.find(s=>s.id==='retouch');
vogueCombined.kind='Beauty editorial · Image-making';
vogueCombined.contents=[['Summer','summer'],['Development','summer-process'],['Ice','ice'],['Retouch','retouch']];
vogueCombined.role='For Beauty held in ice, I worked on art direction and photography through Future Folklore. Together, we coordinated the ice with ARCTIC Luxury Ice and reviewed retouching with Studio Gessner.';
vogueSummer.copyBelow=true;
vogueSummerProcess.title='Build the composition';vogueSummerProcess.copyBelow=true;
vogueSummerProcess.text='Original composition studies arrange the product photograph with simplified cut-out shapes. These are development options for the L’Oréal image, rather than a literal before-and-after.';
voguePaperFinal.title='From shapes to a physical image';voguePaperFinal.copyBelow=true;
voguePaperFinal.text='Cut paper, textured material and hard shadows give the finished L’Oréal composition its physical depth.';
vogueRetouch.title='Carry the direction through';vogueRetouch.copyBelow=true;
vogueRetouch.text='We reviewed retouching versions together and gave feedback to Studio Gessner. The marked-up source document shows that collaboration; retouch execution is credited separately.';
vogueCombined.sections=[vogueSummer,vogueSummerProcess,voguePaperFinal,
 {id:'ice',title:'Beauty held in ice',copyBelow:true,text:'Working with ARCTIC Luxury Ice, we coordinated how much to break up the ice, when to take it out of the freezer and how to melt it for the shoot. The material becomes a lens, a surface and a structure.',images:[
  photo('vogue-1','Lancôme beauty product seen through a block of turquoise ice'),
  photo('vogue-2','Chanel bottle held inside clear ice with rounded ice forms'),
  photo('vogue-6','Close-up of a blue Shiseido jar seen through ice and droplets')
 ]},vogueRetouch,
 {title:'Colour held in the cold',copyBelow:true,text:'Yellow and violet shift the palette while the ice keeps the two photographs connected.',images:[
  photo('vogue-8','Yellow Versace perfume bottle among broken ice'),
  photo('vogue-10','Violet perfume bottle enclosed in a clear block of ice')
 ]}
];
vogueCombined.decisions=[];

vogueSummerProcess.text='Original composition studies arrange the product photograph with simplified cut-out shapes, exploring scale, balance and empty space around the bottle.';
vogueRetouch.text='We reviewed retouching versions together and gave feedback to Studio Gessner on the product, the ice and the overall image. The marked-up document records that review process.';
delete vogueCombined.sections[vogueCombined.sections.length-1].title;
delete vogueCombined.sections[vogueCombined.sections.length-1].text;

// V33: one Summer composition study and final; remove retouch notes from the case.
vogueSummerProcess.images=vogueSummerProcess.images.filter(m=>m.key==='vogue-summer-study-a');
vogueSummerProcess.text='A composition study explores the relationship between the bottle, cut-out shapes and empty space. The finished photograph follows below.';
delete voguePaperFinal.title;
delete voguePaperFinal.text;
vogueCombined.sections=vogueCombined.sections.filter(s=>s.id!=='retouch');
vogueCombined.contents=vogueCombined.contents.filter(([,id])=>id!=='retouch');

// v34: Remove the grey composition study at Luka’s request.
vogueCombined.sections=vogueCombined.sections.filter(s=>s.id!=='summer-process');
vogueCombined.contents=vogueCombined.contents.filter(([,id])=>id!=='summer-process');

// V36: Culture — film, six photographs, one original development pair.
cultureProcessCase.intro='A culture film and photographic series moving between analogue and digital worlds, bringing scripted and documentary office situations together.';
cultureProcessCase.role='Through Future Folklore, I coordinated communication with Flabbergast and took the lead on the script and shooting plan. We shared on-set direction and photography; I reviewed the edit and post-production through Frame.io.';
cultureProcessCase.heroVideo.label='Culture film';
cultureProcessCase.decisions=[];
cultureProcessCase.sections=[
 {id:'photography',title:'Office life, staged and observed',copyBelow:true,text:'Direct flash and staged gestures sit alongside everyday office scenes. We photographed the people and spaces of the agency as one series.',images:[
  photo('culture-photo-05','Flabbergast team gathered around an office table'),
  photo('culture-photo-11','Team member playing table tennis in the sunlit office'),
  photo('culture-photo-08','Team member sitting on a stack of chairs beside office plants'),
  photo('culture-photo-09','Team member in a yellow sweater leaning inside an elevator'),
  photo('culture-blue-book-hq','Team member holding a blue book in an elevator lined with lights'),
  photo('culture-red-portrait-hq','Team member in a red sweater with a red book against a red artwork')
 ]},
 {id:'process',title:'Red cut-out studies',copyBelow:true,process:true,text:'I explored how people could move between a photograph and a graphic figure, using red silhouettes to extend the photographic series.',images:[
  photo('process-culture-group-notes','Group photograph with red outlines and arrows indicating proposed motion','Original motion-development notes.'),
  photo('process-culture-red-group','The same group photograph treated as solid red cut-out silhouettes','Red cut-out study.')
 ]}
];
cultureProcessCase.contents=[['Photography','photography'],['Visual studies','process']];
cultureProcessCase.credits=[
 'Concept, art direction & photography — Luka Kedžo with Future Folklore',
 'Additional art direction — Ivana Šilić',
 'Film camera, editing & post-production — collaborating specialists',
 'Red cut-out studies — Luka Kedžo'
];

// V38: verified v6 FINAL GRADE master supplied by Luka, served by its Drive player.
cultureProcessCase.heroVideo={driveId:'1z6muUIabSG7K2aPS7BrDHntfOa2-A0gu',width:1920,height:1080,label:'Culture film'};

// V39: self-hosted web encode from Luka’s v6 FINAL GRADE master.
cultureProcessCase.heroVideo={src:'culture-final-v6.mp4',mobileSrc:'culture-final-v6-mobile.mp4',poster:'culture-2',posterSrc:'culture-final-v6-poster.jpg',width:1920,height:1080,label:'Culture film'};

// V40: silent ambient opening; starts automatically without Play UI.
cultureProcessCase.heroVideo.controls=false;
cultureProcessCase.heroVideo.autoplayOnly=true;

// V41: clarify the website commission and add the verified film camera credit.
cultureProcessCase.intro='A culture film and photographic series for Flabbergast’s new website, moving between analogue and digital worlds through staged and documentary office scenes.';
cultureProcessCase.credits=[
 'Concept, art direction & photography — Luka Kedžo with Future Folklore',
 'Additional art direction — Ivana Šilić',
 'Film camera — David Bučić, Filip Kos',
 'Editing — Vanja Klopotan',
 'Red cut-out studies — Luka Kedžo'
];

// V44: original application mockups; image-making credits remain separate from web design.
const ikeaApplication={id:'application',title:'Images in a mobile context',application:'phones',text:'Original mobile presentation mockups from the Appliances production documents, showing the imagery in a social feed.',images:[
 photo('ikea-mobile-l3','Original IKEA Appliances L3 image presentation in a phone mockup','Appliances L3 · Original presentation mockup.'),
 photo('ikea-mobile-kitchen','Original mobile mockup showing a bright IKEA kitchen with a window, plants and integrated dishwasher','Kitchen setting · Original presentation mockup.')
]};
ikeaCase.sections.unshift(ikeaApplication);
ikeaCase.contents.unshift(['Application','application']);
worldCase.sections.push({id:'application',title:'The imagery in context',application:'laptop',text:'The image-making shown within Flabbergast’s website presentation. Website design and development by Flabbergast.',images:[photo('world-app-web-context','World App imagery within the original Flabbergast case-study website','World App · Website presentation by Flabbergast.')]});
finalOfferCase.sections.push({id:'application',title:'From film to the website',application:'laptop',text:'The city imagery shown within Flabbergast’s website presentation. Website design and development by Flabbergast.',images:[photo('final-offer-web-context','Final Offer city imagery within the original Flabbergast case-study website','Final Offer · Website presentation by Flabbergast.')]});

// V46: original desktop product-page study; placeholder copy is not a launch claim.
const ikeaPageStudy={id:'product-page',title:'The imagery on a product page',application:'product-page',text:'Room imagery, film and product details considered as one sequence. A portfolio mockup developed from the original product-page study.',images:[photo('ikea-dining-tonstad','Final TONSTAD dining imagery shown in a product-page portfolio mockup','TONSTAD · Portfolio mockup.')]};
ikeaCase.sections.splice(ikeaCase.sections.findIndex(s=>s.id==='dining')+1,0,ikeaPageStudy);
ikeaCase.contents.splice(ikeaCase.contents.findIndex(s=>s[1]==='dining')+1,0,['Product page','product-page']);

// V47: group dining and its application before outdoor; avoid repeated World film end frame.
worldCase.sections=worldCase.sections.filter(s=>!(s.images?.length===1 && s.images[0].key==='world-app-film-end'));
const worldWebApplication=worldCase.sections.find(s=>s.id==='application');
Object.assign(worldWebApplication,{title:'On the Flabbergast website',application:'browser',browserUrl:'flabbergast.agency/case-study/world-app/',sourceUrl:'https://flabbergast.agency/case-study/world-app/',text:'The imagery within Flabbergast’s case-study page. Archived website view; website design and development by Flabbergast.',images:[photo('world-app-browser-view','Archived Flabbergast World App case-study page showing its heading and complete glass hero imagery','World App · Flabbergast website.')]});
const nasingeMotion={id:'nasinge-motion',title:'NÄSINGE in motion',text:'Movement carries the room view into the chair’s construction and material detail.',video:{src:'ikea-nasinge-chair.mp4',poster:'ikea-nasinge-motion-poster',width:1080,height:1080,label:'NÄSINGE · Selected chair motion · 00:15',credit:'Dining art direction — Cecilia Höglund / IKEA with Luka Kedžo / Future Folklore. CGI — production artists.'}};
const diningGroup=ikeaCase.sections.filter(s=>s.id==='dining'||s.id==='product-page');
ikeaCase.sections=ikeaCase.sections.filter(s=>s.id!=='dining'&&s.id!=='product-page');
const outdoorIndex=ikeaCase.sections.findIndex(s=>s.id==='outdoor');
ikeaCase.sections.splice(outdoorIndex,0,diningGroup[0],nasingeMotion,diningGroup[1]);
ikeaCase.contents=[['Application','application'],['Rooms','rooms'],['Development','process'],['Dining','dining'],['Motion','nasinge-motion'],['Product page','product-page'],['Outdoor','outdoor'],['Appliances L3','appliances-l3'],['Appliances L4','appliances-l4']];

// V49: a matched still/motion pair from the same silver FRILLESBO sequence.
ikeaApplication.title='Still and motion in a mobile context';
ikeaApplication.text='Matching still and motion from the FRILLESBO product sequence, presented in portfolio mockups.';
ikeaApplication.images=[
 {key:'ikea-frillesbo-still',alt:'Silver FRILLESBO oven and microwave in the same grey kitchen as the matching product motion',phoneMedia:true,caption:'FRILLESBO · Still.'},
 {key:'ikea-frillesbo-still',alt:'Matching silver FRILLESBO product motion in a mobile portfolio mockup',phoneMedia:true,video:'ikea-frillesbo-motion.mp4',caption:'FRILLESBO · Motion.'}
];

// V50: preserve square source media; use the food/function still against moving product views.
ikeaApplication.images[0].key='ikea-frillesbo-open-still';
ikeaApplication.images[0].alt='Silver FRILLESBO oven open with food visible, shown without cropping the square source frame';

// V51: actual IKEA product-page captures; original motion remains a separate media layer.
Object.assign(ikeaPageStudy,{
 application:'ikea-pip',productPage:'tonstad',title:'TONSTAD on the IKEA website',
 sourceUrl:'https://www.ikea.com/us/en/p/tonstad-chair-fridtuna-light-beige-oak-effect-s39599658/',
 text:'Room imagery within IKEA’s published product page. Website interface by IKEA.'
});
Object.assign(nasingeMotion,{
 application:'ikea-pip',productPage:'nasinge',
 sourceUrl:'https://www.ikea.com/us/en/p/naesinge-chair-dark-brown-stained-kilanda-light-beige-00587581/',
 text:'Original chair motion presented within IKEA’s product-page interface. Website interface by IKEA.'
});

// V52: concise, responsibility-led case copy from the approved IKEA application.
ikeaCase.intro='I work with IKEA of Sweden across CGI imagery and film, translating product briefs into visual direction. Framing, light and movement connect the product with everyday use.';
ikeaCase.role='I establish a clear direction for collaborators and guide the work through production and review. My responsibilities vary by project: appliance art direction, concept and shooting-plan development for TONSTAD, and remote direction and edit guidance for the cooking film.';
ikeaCase.status='';
ikeaApplication.text='';
ikeaCase.sections.find(s=>s.id==='rooms').text='Kitchen and bathroom imagery developed through Future Folklore’s collaboration with IKEA, from room briefs to reviews of composition, light, materials and propping.';
ikeaCase.sections.find(s=>s.id==='process').text='The AXSTAD blockout establishes the room and camera position; the later render develops light, materials and propping.';
ikeaCase.sections.find(s=>s.id==='dining').text='TONSTAD and NÄSINGE use distinct palettes, materials and room settings. Dining art direction: Cecilia Höglund / IKEA with Luka Kedžo / Future Folklore.';
nasingeMotion.text='';
delete nasingeMotion.video.credit;
ikeaPageStudy.text='';
ikeaCase.sections.find(s=>s.id==='outdoor').text='A lived-in outdoor setting built through sunlight, planting and material detail. Art direction and production: Future Folklore, on IKEA’s brief.';
ikeaCase.sections.find(s=>s.id==='appliances-l3').text='With Jacob Hertzell at IKEA and the production artists, I guided framing and light to connect each appliance with its use.';
ikeaCase.sections.find(s=>s.video?.src==='ikea-cooking.mp4').text='I developed the concept and shooting plan, defining the model’s actions, framing and light. I directed the shoot remotely and guided the edit and post-production.';
ikeaCase.sections.find(s=>s.id==='appliances-l4').text='I continued appliance art direction with Jacob Hertzell at IKEA, reviewing stills and films through retouch and grade.';
ikeaCase.decisions=[];
ikeaCase.credits.push('Product-page website interface — IKEA');

// V53: one dining application, with project-specific production leadership from the CODs.
ikeaCase.sections=ikeaCase.sections.filter(s=>s.id!=='product-page');
ikeaCase.contents=ikeaCase.contents.filter(c=>c[1]!=='product-page');
const tonstadPhoto=ikeaCase.sections.find(s=>s.id==='dining').images.find(x=>x.key==='ikea-dining-tonstad');
tonstadPhoto.link=ikeaPageStudy.sourceUrl;
tonstadPhoto.linkLabel='View on IKEA';
ikeaCase.credits.splice(4,0,
 'Appliances L3 & L4 production leader (PDL) — Lotta Sundén',
 'TONSTAD & NÄSINGE production leadership — Eva Lindström (Johan Bengtsson)',
 'TONSTAD & NÄSINGE interior design — Anna Cardell, Elin Hermansson, Mette Thoresen, Saša Antić',
 'RAC Bathroom L4 production leader (PDL) — Tobias Carleke'
);

// V54: trim repeated appliance views and group the existing, verified credits.
ikeaCase.sections.find(s=>s.id==='appliances-l3').images=ikeaCase.sections.find(s=>s.id==='appliances-l3').images.filter(x=>x.key!=='ikea-l3-hood');
ikeaCase.sections.find(s=>s.id==='appliances-l4').images=ikeaCase.sections.find(s=>s.id==='appliances-l4').images.filter(x=>x.key!=='ikea-l4-hood');
nasingeMotion.compactInterface=true;
const diningPhotos=ikeaCase.sections.find(s=>s.id==='dining').images;
diningPhotos.forEach(x=>{x.caption=x.caption.replace(/\.$/,'');x.linkLabel='View on IKEA';});
diningPhotos.find(x=>x.key==='ikea-dining-nasinge').link='https://www.ikea.com/us/en/p/naesinge-chair-white-tibbleby-beige-grey-80587582/';
diningPhotos.find(x=>x.key==='ikea-dining-kitchen-hq').link=nasingeMotion.sourceUrl;
ikeaCase.creditGroups=[
 {title:'Rooms & outdoor',items:[0,7].map(i=>ikeaCase.credits[i])},
 {title:'TONSTAD & NÄSINGE',items:[1,5,6,10].map(i=>ikeaCase.credits[i])},
 {title:'Appliances L3 & L4',items:[2,3,4].map(i=>ikeaCase.credits[i])},
 {title:'Cooking film',items:[9].map(i=>ikeaCase.credits[i])},
 {title:'Production & interface',items:[8,11,12].map(i=>ikeaCase.credits[i])}
];

// V56: SKYN joins the selected work; the digital redesign remains in progress.
const skynCase={
 slug:'skyn',name:'SKYN',subtitle:'A sensory world across images and digital',
 kind:'Brand direction · Photography · CGI · Digital',category:'Brand & digital direction',
 cover:'thumb-skyn',hero:'skyn-hand',heroAlt:'A hand and suspended droplets in cool blue light, from the SKYN image-making work',landscape:true,
 client:'SKYN / LifeStyles',services:'Creative direction · Image-making · Digital direction',studio:'Luka Kedžo with Future Folklore',
 intro:'Photography, CGI and digital design brought together through touch, material and light. The work connects SKYN’s products with a softer, more sensory visual world.',
 role:'As part of Future Folklore’s joint creative direction, I monitored alignment with SKYN’s brand aesthetic and looked after production, working with specialist collaborators across the imagery and web development.',
 status:'Website redesign in progress. Digital views shown here are design studies.',
 alt:['SKYN Original packaging on a warm yellow surface with soft shadows'],
 contents:[['Image-making','images'],['Digital','digital'],['Mobile','mobile']],
 sections:[
  {id:'images',title:'Touch, material and light',text:'Warm product photography and sculptural CGI share a focus on softness, texture and controlled light.',images:[photo('skyn-product','SKYN Original packaging on a yellow surface, lit through soft diagonal shadows','Product photography · Future Folklore.'),photo('skyn-red','Abstract red sculptural forms with bright rim light','CGI image study · Future Folklore.')]},
  {id:'digital',title:'Carry the image into the experience',text:'The website studies bring photography, product imagery and the interface into the same visual language.',images:[photo('skyn-desktop','SKYN desktop website design study showing Feel Everything over a close view of an embrace','Desktop design study · Redesign in progress.')]},
  {id:'mobile',title:'The same world, on a smaller screen',text:'Selected mobile layouts connect the product range, editorial content and individual product views.',images:[photo('skyn-mobile','Three mobile SKYN website studies on a blue gradient, showing the product range, editorial content and a product page','Mobile design studies · Redesign in progress.')]}
 ],decisions:[],credits:[
 'Joint creative direction — Future Folklore',
 'Brand-aesthetic alignment & production oversight — Luka Kedžo with Future Folklore',
 'Photography & CGI — Future Folklore and production collaborators',
 'Additional art direction & set design, SKYN photography — Paula Šantić, Dorja Horvatić',
 'Website design studies — Future Folklore and collaborating designers'
 ]
};
projects.splice(projects.findIndex(p=>p.slug==='ikea')+1,0,skynCase);

// V57: original SKYN desktop and mobile motion replace their static posters.
const skynDesktopMotion=skynCase.sections.find(s=>s.id==='digital');
skynDesktopMotion.images=[];
skynDesktopMotion.video={src:'skyn-desktop-motion.mp4',poster:'skyn-desktop',width:1524,height:872,label:'Desktop website motion · Design study',controls:true};
const skynMobileMotion=skynCase.sections.find(s=>s.id==='mobile');
skynMobileMotion.images=[];
skynMobileMotion.video={src:'skyn-mobile-motion.mp4',poster:'skyn-mobile',width:1080,height:1350,label:'Mobile website motion · Design study',controls:true};

// V61: compact Pet Pak case; personal contribution and specialist execution remain distinct.
const petPakCase={
 slug:'pet-pak',name:'Pet Pak',subtitle:'The rhythm of production. The shape of a material.',
 kind:'Art direction · Photography · Film',category:'Film & direction',
 client:'Pet Pak',services:'Art direction · Photography · Film development',studio:'Future Folklore',
 cover:'thumb-pet-pak',landscape:true,
 heroVideo:{src:'pet-pak-film.mp4',mobileSrc:'pet-pak-film-mobile.mp4',poster:'pet-pak-film-poster',width:1920,height:1080,label:'Manufacturing film · 1:45',controls:true},
 intro:'A manufacturing film and photographic series for Bornfight’s Pet Pak website: the rhythm of production meets a closer, more abstract view of the material.',
 role:'Within Future Folklore’s joint creative direction, I contributed to the script and shooting plan, photographed the stills and followed the art direction through the shoot. I guided the collaborating editor through feedback on story and pacing.',
 status:'Commissioned by Bornfight for Pet Pak.',
 alt:['Amber and cobalt-blue packaging photographed as abstract bands of colour'],
 sections:[
  {id:'material',title:'Look closer',text:'Colour, translucency and surface turn familiar packaging into sculptural images.',copyBelow:true,images:[
   photo('pet-pak-04','Close view of amber and cobalt-blue plastic, showing horizontal ridges and translucent colour'),
   photo('pet-pak-03','Amber and cobalt-blue circular packaging bases photographed as opposing sculptural forms')
  ]},
  {id:'form',images:[
   photo('pet-pak-01','A cobalt-blue packaging base and its reflection, photographed against white'),
   photo('pet-pak-05','A polished steel production mould photographed diagonally, revealing repeating forms')
  ]}
 ],decisions:[],credits:[
  'Creative direction & production — Future Folklore',
  'Photography — Luka Kedžo with Future Folklore',
  'Film cinematography — Filip Tot',
  'Agency & website — Bornfight'
 ]
};
projects.splice(projects.findIndex(p=>p.slug==='world-world-app')+1,0,petPakCase);

// V62: concise personal roles, preserving joint authorship and specialist execution.
const conciseRoles={
 'klisab':'Within Future Folklore’s joint authorship, I worked on concept, art direction, photography and filming, and helped develop the workflow that brought reworked captures back onto the LED wall.',
 'ikea':'As an external art director through Future Folklore, I worked on appliance art direction; concept, script and shooting-plan development for TONSTAD; and remote direction and edit guidance for the cooking film.',
 'skyn':'I monitored alignment with SKYN’s brand aesthetic and looked after production within Future Folklore’s joint creative direction, working with specialists in image-making and web development.',
 'ira-rumora':'Through Future Folklore, I contributed to the shared art direction and photography on set, and personally developed image-processing and post-production experiments.',
 'world-world-app':'Joint concept and art direction through Future Folklore for Flabbergast, guiding an external CGI artist through shots, materials and motion.',
 'pet-pak':'Within Future Folklore’s joint creative direction, I contributed to the script and shooting plan, photographed the stills and monitored the art direction on set. I guided the collaborating editor on story and pacing.',
 'dubrovnik-summer-festival':'Joint art direction and photography through Future Folklore, working within ĐKĆ’s concept and visual identity.',
 'final-offer':'Joint concept and art direction through Future Folklore for Flabbergast, working with specialist CGI collaborators from the supplied brand identity.',
 'a-poem-unfair':'I developed the concept and script, directed the performers and guided the edit’s rhythm. Rehearsal and improvisation fed back into the script.'
};
projects.forEach(p=>{if(conciseRoles[p.slug])p.role=conciseRoles[p.slug];});

// V63: every IKEA gallery asset has a concise, factual identifying caption.
const ikeaAssetCaptions={
 'ikea-rac-axstad':'AXSTAD · Kitchen imagery.',
 'ikea-rac-havstorp':'HAVSTORP · Kitchen imagery.',
 'ikea-rac-enhet':'ENHET · Bathroom imagery.',
 'ikea-rac-blockout':'AXSTAD · Production blockout.',
 'ikea-rac-render':'AXSTAD · Render before retouch.',
 'ikea-outdoor-courtyard':'NÄMMARÖ · Courtyard setting.',
 'ikea-outdoor-small-space':'NÄMMARÖ · Material and product detail.',
 'ikea-oven-silver':'Appliances L3 · Oven still.',
 'ikea-l3-hob':'Appliances L3 · Extractor hob still.',
 'ikea-l3-dishwasher':'Appliances L3 · Dishwasher still.',
 'ikea-l4-microwave':'Appliances L4 · Oven and microwave still.',
 'ikea-l4-hood-detail':'Appliances L4 · Hood detail.'
};
ikeaCase.sections.forEach(section=>(section.images||[]).forEach(asset=>{if(ikeaAssetCaptions[asset.key])asset.caption=ikeaAssetCaptions[asset.key];}));

// V64: concise labels identify each final, study or application without adding authorship claims.
const galleryCaptions={
 'klisab-selection-08':'Campaign photograph · Reworked backdrop.',
 'klisab-selection-09':'Campaign photograph · Green backdrop.',
 'klisab-selection-11':'Campaign photograph · View through the car.',
 'klisab-selection-20':'Campaign portrait · Patterned backdrop.',
 'ira-silver-pose-hq':'Survival Tactics · Silver-look campaign photograph.',
 'ira-glove-portrait-hq':'Survival Tactics · Gloved portrait.',
 'ira-garment-detail-hq':'Survival Tactics · Garment detail.',
 'ira-3':'Survival Tactics · Seated portrait.',
 'ira-1':'Finished image · Repeated facial features.',
 'ira-7':'Finished image · Colour and figure study.',
 'vogue-summer-red-hq':'Summer of Music · Reconstructed photograph.',
 'vogue-summer-yellow-hq':'Summer of Music · Paper and reflections.',
 'vogue-1':'Beauty held in ice · Turquoise ice.',
 'vogue-2':'Beauty held in ice · Clear ice.',
 'vogue-6':'Beauty held in ice · Ice and droplets.',
 'vogue-8':'Beauty held in ice · Broken ice.',
 'vogue-10':'Beauty held in ice · Perfume in ice.',
 'culture-photo-05':'Office series · Group portrait.',
 'culture-photo-11':'Office series · Table tennis.',
 'culture-photo-08':'Office series · Stacked chairs.',
 'culture-photo-09':'Office series · Elevator portrait.',
 'culture-blue-book-hq':'Office series · Blue-book portrait.',
 'culture-red-portrait-hq':'Office series · Red portrait.',
 'pet-pak-04':'Product photograph · Colour and translucency.',
 'pet-pak-03':'Packaging bases · Amber and cobalt blue.',
 'pet-pak-01':'Product photograph · Form and reflection.',
 'pet-pak-05':'Production mould · Material detail.',
 'dlji-photo-1':'Botanical photograph · Red form.',
 'dlji-photo-2':'Botanical photograph · Cactus.',
 'dlji-photo-3':'Botanical photograph · Light and shadow.',
 'dubrovnik-2':'Festival poster · Photography within ĐKĆ’s identity.',
 'dubrovnik-3':'Festival identity · Photography in application.',
 'final-offer-1':'Film still · Architectural sequence.',
 'final-offer-2':'Film still · City-to-mark transition.'
};
const openingCaptions={
 'klisab':'KLISAB · Campaign photograph.',
 'skyn':'SKYN · Image-making.',
 'ira-rumora':'Survival Tactics · Campaign portrait.',
 'vogue-adria':'Summer of Music · Paper and light.',
 'dubrovnik-summer-festival':'Dubrovnik Summer Festival · Botanical photography.',
 'a-poem-unfair':'A Poem Unfair · Performance view.'
};
projects.forEach(p=>{
 if(openingCaptions[p.slug])p.heroCaption=openingCaptions[p.slug];
 p.sections.forEach(s=>(s.images||[]).forEach(a=>{if(galleryCaptions[a.key])a.caption=galleryCaptions[a.key];}));
});

// Local review only: Mammii and Supplement Works.
projects.splice(1,0,...[
  {
    "slug": "mammii",
    "heroStrip": [
      {"key":"mammii-opening-1","alt":"Gold jewellery loops and slender edges in clear light"},
      {"key":"mammii-opening-2","alt":"Close study of polished gold jewellery surfaces"},
      {"key":"mammii-opening-3","alt":"Interlocking sculptural gold jewellery forms"},
      {"key":"mammii-opening-4","alt":"Soft light over tubular gold jewellery forms"},
      {"key":"mammii-opening-5","alt":"Defocused gold jewellery highlights and surface detail"}
    ],
    "name": "Mammii",
    "subtitle": "Jewellery, translated through light and form.",
    "kind": "Visual direction / CGI",
    "category": "CGI",
    "cover": "mammii-gold",
    "client": "Mammii",
    "services": "Visual direction · CGI art direction",
    "studio": "Future Folklore",
    "intro": "A handmade jewellery collection becomes a sculptural image world, explored through scanning, CGI, material and light.",
    "role": "I developed the visual direction and website treatment, guiding the 3D artist and designers across imagery, identity and web design.",
    "status": "CGI imagery delivered · Website redesign in progress. Motion shown here is a later portfolio presentation.",
    "sections": [
      {
        "id": "colour",
        "title": "Colour study",
        "text": "",
        "layout": "trio",
        "images": [
          {"key":"mammii-colour-1","alt":"Sculptural gold jewellery against red, close view","caption":"Colour study · Form and shadow."},
          {"key":"mammii-colour-2","alt":"Whole sculptural jewellery piece against deep red","caption":"Colour study · Full form."},
          {"key":"mammii-colour-3","alt":"Gold jewellery edges and curves against deep red","caption":"Colour study · Surface detail."}
        ]
      },
      {
        "id": "motion",
        "title": "Light in motion",
        "text": "",
        "video": {
          "mockup": "tablet",
          "src": "mammii-selected-light-v5.mp4",
          "poster": "mammii-selected-light-v5-poster",
          "width": 1080,
          "height": 1352,
          "label": "Mammii · Portfolio presentation · 00:13"
        }
      },
      {
        "id": "treatment",
        "title": "Website treatment",
        "application": "treatment",
        "text": "A collection index pairing large imagery with numbered navigation and product details.",
        "images": [
          {"key":"mammii-treatment-desktop","alt":"Luka Kedžo’s desktop website treatment: large jewellery image beside a numbered collection index and product details","caption":"My website treatment · Desktop list view"},
          {"key":"mammii-treatment-mobile-adapted","alt":"Luka Kedžo’s Mammii mobile website treatment adapted with sculptural ring CGI and two matching jewellery previews","caption":"Website treatment · Adapted with project imagery"}
        ]
      }
    ],
    "decisions": [],
    "credits": [
      "Visual direction: Luka Kedžo / Future Folklore.",
      "Scanning & CGI: Future Folklore.",
      "Identity & website design direction: Luka Kedžo; design execution — Sara Dumančić."
    ],
    "alt": [
      "Golden sculptural jewellery with strong light and shadow"
    ],
    "heroCaption": "Jewellery CGI · Light and form."
  },
  {
    "slug": "supplement-works",
    "name": "Supplement Works",
    "subtitle": "An extra hand becomes an identity.",
    "kind": "Art direction / Visual identity",
    "category": "Identity",
    "cover": "supplement-posters",
    "landscape": true,
    "client": "Supplement Works",
    "services": "Art direction · Identity development",
    "studio": "Future Folklore",
    "heroCaption": "Identity compositions · Typography and character.",
    "intro": "A playful identity built around an extra hand: a figure moves between letters, graphic compositions and everyday objects.",
    "role": "I guided the visual identity, directing the designers and working with the typographer to develop its character across typography, graphics and applications.",
    "status": "Selected identity work and application visualisations. The case presentation is in final development.",
    "sections": [
      {
        "id": "system",
        "title": "One figure, many expressions",
        "text": "The figure becomes both an individual mark and a repeating pattern, connecting the identity across different scales.",
        "layout": "pair",
        "images": [
          {
            "key": "supplement-figure",
            "alt": "Black human pictogram on a lime background",
            "caption": "Identity system · The figure."
          },
          {
            "key": "supplement-pattern",
            "alt": "Lime human pictograms repeating over a cobalt-blue background",
            "caption": "Identity system · Repetition and pattern."
          }
        ]
      },
      {
        "id": "character",
        "title": "From letter to character",
        "text": "The final system lets typography behave like a character, giving the identity a recognisable voice across different formats.",
        "video": {
          "src": "supplement-monogram.mp4",
          "poster": "supplement-monogram-poster",
          "width": 1080,
          "height": 1350,
          "label": "Supplement Works · Monogram in motion · 00:08"
        }
      },
      {
        "id": "type-rule",
        "title": "The character within the type",
        "text": "In the developed identity, the letter T becomes a figure and a dash extends into an arm. These glyphs allow the character to enter names and words.",
        "images": [
          {
            "key": "supplement-type-rule",
            "alt": "Source identity guideline showing a T-shaped figure and its use within the names Matic and Margareta",
            "caption": "Identity guideline detail · Figure and extended arm within the type."
          }
        ]
      },
      {
        "id": "posters",
        "mobileOnly": true,
        "title": "Across the identity",
        "text": "",
        "images": [
          {
            "key": "supplement-poster-pink",
            "alt": "Pink Supplement Works identity poster with connected figures",
            "caption": "Identity poster · Wordmark and connected figures."
          },
          {
            "key": "supplement-poster-names",
            "alt": "Purple and lime identity composition with names and characters",
            "caption": "Identity poster · The character within names."
          }
        ]
      },
      {
        "id": "applications",
        "title": "Beyond the page",
        "text": "The graphic language extends into small, tactile applications without losing its playful character.",
        "images": [
          {
            "key": "supplement-keychain",
            "alt": "Lavender figure keychain attached to blue jeans",
            "caption": "Keychain application visualisation."
          },
          {
            "key": "supplement-matches",
            "alt": "Supplement Works wordmark and human figure on a matchbox against a pink background",
            "caption": "Matchbox application visualisation."
          }
        ]
      },
      {
        "id": "motion",
        "title": "A moving graphic language",
        "text": "",
        "video": {
          "src": "supplement-phone.mp4",
          "poster": "supplement-phone-poster",
          "width": 1080,
          "height": 1350,
          "label": "Supplement Works · Motion application · 00:06"
        }
      }
    ],
    "decisions": [],
    "credits": [
      "Art direction & designer guidance: Luka Kedžo / Future Folklore.",
      "Graphic design & motion execution — *."
    ],
    "alt": [
      "Three colourful typographic identity compositions for Supplement Works"
    ],
    "heroMobile": "supplement-poster-blue"
  }
]);

// Local r3: source presentation mockups, not claims of social publication.
const klisabApplications=projects.find(p=>p.slug==='klisab');
klisabApplications.sections.push({id:'applications',title:'From the set to the screen',text:'Presentation mockups place the campaign collage and on-set material within a mobile feed.',layout:'pair',mediaClass:'case-device-views',images:[{key:'klisab-mobile-collage',alt:'Phone presentation mockup showing the KLISAB campaign collage',caption:'Mobile presentation mockup · Campaign collage.'},{key:'klisab-mobile-panels',alt:'Phone presentation mockup showing KLISAB material from the LED set',caption:'Mobile presentation mockup · On-set panels.'}]});
klisabApplications.contents.push(['Applications','applications']);

// Local r3: selected homepage covers, matching next-project navigation.
skynCase.cover="thumb-skyn-hand";skynCase.alt[0]="A hand and suspended droplets in cool blue light";
cultureProcessCase.cover="thumb-culture-red";cultureProcessCase.alt[0]="Red cut-out visual proposal showing the Flabbergast team";

projects.find(p=>p.slug==='supplement-works').cover="thumb-supplement-diptych-clean";
projects.find(p=>p.slug==='supplement-works').alt[0]="Supplement Works application concept: original photograph and socks detail with lime brand strip";

// r61: user's role clarified; homepage cover uses the supplied custom Crespo font.
const supplementCrespoCase=projects.find(p=>p.slug==='supplement-works');
supplementCrespoCase.roleTitle='Art direction';
supplementCrespoCase.hero='thumb-supplement-diptych-clean';
supplementCrespoCase.cover='thumb-supplement-new-photo';

// r65: selected final-case material and reviewed Comfy application concepts.
const supplementSelectedCase=projects.find(p=>p.slug==='supplement-works');
Object.assign(supplementSelectedCase,{"hero": "supplement-final-wordmark", "heroAlt": "Supplement wordmark in white against black, from the final identity case", "heroCaption": "Wordmark · Supplement Crespo.", "subtitle": "A visual identity built around an extra hand.", "intro": "A visual identity for a studio that steps in wherever a brand needs an extra hand. A small figure moves from the letter T into names, graphics and objects.", "role": "I guided the visual identity, directing the designers and working with the typographer to develop its character across typography, graphics and applications.", "roleTitle": "Art direction", "status": "Identity and presentation concepts developed through Future Folklore. Applications shown as visualisations.", "sections": [{"id": "type", "title": "Type with character", "text": "A figure steps out of the letter T. An extended arm connects names, words and people within the identity.", "video": {"src": "supplement-monogram.mp4", "poster": "supplement-monogram-poster", "width": 1080, "height": 1350, "label": "Wordmark and character · Motion study · 00:08"}, "images": [{"key": "supplement-type-rule", "alt": "The custom figure-shaped T and extended arm within names", "caption": "Typography detail · The figure within the letter T."}]}, {"id": "posters", "title": "One identity, different moods", "text": "Condensed typography and a high-contrast palette let the expression shift while keeping the same character.", "layout": "pair", "images": [{"key": "supplement-final-poster-names", "alt": "Burgundy and lime poster with names and connected figures", "caption": "Identity composition · Names and character."}, {"key": "supplement-final-poster-blue", "alt": "Blue and lime poster combining the wordmark with repeated figures", "caption": "Identity composition · Repetition and contrast."}]}, {"id": "objects", "title": "From the mark to the object", "text": "The figure carries across small applications, from a keychain to a set of stickers.", "layout": "pair", "images": [{"key": "supplement-final-keychain", "alt": "Lavender figure keychain and Supplement tag attached to blue jeans", "caption": "Application visualisation · Figure keychain."}, {"key": "supplement-final-stickers", "alt": "Heart and connected-figure stickers applied to a phone", "caption": "Application visualisation · Phone stickers."}]}, {"id": "image-world", "title": "Building the image world", "text": "Presentation concepts bring the palette into clothing and everyday situations, extending the identity beyond graphic layouts.", "layout": "pair", "images": [{"key": "supplement-final-waiting", "alt": "Three women seated together wearing socks in the Supplement palette", "caption": "Image concept · Three pairs, one studio."}, {"key": "supplement-final-jersey", "alt": "Pink and burgundy Supplement jersey with lime collar and custom figure", "caption": "Application concept · Typography and figure on a jersey."}]}, {"id": "play", "title": "A palette to play with", "text": "The same colours and character create a shared language across objects and scenes.", "layout": "pair", "mediaClass": "supplement-context-pair", "images": [{"key": "supplement-final-chess", "alt": "Wooden chessboard with coloured squares and Supplement pictograms", "caption": "Application concept · Colour and character on a chessboard."}, {"key": "supplement-final-sofa", "alt": "Three women laughing on a burgundy sofa with socks in the brand palette", "caption": "Image concept · A more playful working day."}]}, {"id": "motion", "title": "The identity in motion", "text": "", "video": {"src": "supplement-phone.mp4", "poster": "supplement-phone-poster", "width": 1080, "height": 1350, "label": "Digital application · Motion presentation · 00:06"}}], "credits": ["Art direction & creative guidance — Luka Kedžo / Future Folklore.", "Graphic design & motion execution — collaborating designers.", "Typefaces — Supplement Crespo by Hot Type; IBM Plex Sans."]});
delete supplementSelectedCase.heroMobile;

// Supplement opens with the existing identity motion; avoid repeating it below.
supplementSelectedCase.heroVideo={...supplementSelectedCase.sections.find(s=>s.id==='type').video};
delete supplementSelectedCase.sections.find(s=>s.id==='type').video;

// Supplement: let the artwork lead; explanations follow the media.
for(const section of supplementSelectedCase.sections){
 section.copyBelow=true;
 if(section.id==='type'){
  section.title='';
  section.images[0].caption='A figure steps out of the letter T, connecting names and people.';
  section.text='';
 }
}

// Supplement: concise captions and a calm, equally weighted introduction.
supplementSelectedCase.status='';
const supplementShortCaptions={
 'supplement-final-poster-names':'Names and character.',
 'supplement-final-poster-blue':'Repetition and contrast.',
 'supplement-final-keychain':'',
 'supplement-final-stickers':'',
 'supplement-final-waiting':'Three pairs, one studio.',
 'supplement-final-jersey':'Supplement jersey.',
 'supplement-final-chess':'Colour and character.',
 'supplement-final-sofa':'A more playful working day.'
};
for(const section of supplementSelectedCase.sections){
 for(const image of section.images||[]){if(image.key in supplementShortCaptions)image.caption=supplementShortCaptions[image.key];}
 if(section.id==='image-world')section.text='The palette carries into clothing and everyday scenes.';
 if(section.video)section.video.label='Digital application · 00:06';
}
supplementSelectedCase.heroVideo.label='Wordmark and character · 00:08';

// User selection: the final Figma case is the sole source for case media.
supplementSelectedCase.sections=supplementSelectedCase.sections.filter(s=>!['type','image-world','play','motion'].includes(s.id));

supplementSelectedCase.sections.push(
 {id:'lollipop',title:'',images:[{key:'supplement-final-lollipop',alt:'Pink SW monogram lollipop on a pale background',caption:'SW lollipop.'}]},
 {id:'everyday-objects',title:'',layout:'pair',images:[{key:'supplement-final-matchbox',alt:'Supplement matchbox on a pink surface',caption:'Matchbox.'},{key:'supplement-final-lift',alt:'Supplement figures and wordmarks as stickers on lift doors',caption:'Stickers in use.'}]}
);

// Palette uses final-source keyframes; stop-motion is the original user-linked sequence.
supplementSelectedCase.sections.unshift({id:'palette',title:'',images:[{key:'supplement-palette-final',svg:true,alt:'Animated Supplement colour palette'}]});
supplementSelectedCase.sections.splice(supplementSelectedCase.sections.findIndex(s=>s.id==='lollipop'),0,{id:'stop-motion',title:'',video:{src:'supplement-stop-motion.mp4',poster:'supplement-stop-motion-poster',width:704,height:882,label:'',controls:false,autoplayOnly:true}});
