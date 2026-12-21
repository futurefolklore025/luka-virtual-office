// Approved portfolio refinements, 11 December 2026.
{
 const supplement=projects.find(p=>p.slug==='supplement-works');
 supplement.sections=supplement.sections.filter(section=>section.id!=='stop-motion');
 const klisab=projects.find(p=>p.slug==='klisab');
 const k=Object.fromEntries(klisab.sections.map(s=>[s.id,structuredClone(s)]));
 klisab.client='KLISAB';
 klisab.intro='The collection’s mix of materials and textures shaped a campaign built through layering and reworking images.';
 klisab.role='At Future Folklore, I co-developed the concept and visual approach, working across art direction, photography and filming.';
 klisab.status='PATCHPATCH2 × Lexus ES · 2026';
 klisab.credits=['Concept, art direction, photography & filming — Future Folklore.'];
 klisab.contents=[['Application','applications'],['Campaign','series'],['Development','process']];
 klisab.sections=[
  {...k.applications,title:'On screen',text:'The campaign collage as it moves in a mobile feed: the same material, made for the phone.',mediaClass:'case-device-views trial-phone-single',images:[{
   ...k.applications.images[0],
   key:'klisab-mobile-device',
   alt:'KLISAB campaign collage motion within the mobile presentation',
   caption:'Campaign collage · Motion.',
   deviceVideo:{src:'trial-media/klisab-collage-original.mp4',poster:'trial-media/klisab-collage-poster.webp'}
  }]},
  {...k.series,title:'Campaign',text:'',layout:'trio',images:k.series.images.filter(x=>x.key!=='klisab-selection-20')},
  {id:'process',title:'From capture to backdrop',process:true,copyBelow:true,
   text:'We reworked captures into spatial images, garment details and fragmented portraits, then returned them to the LED backdrop during the shoot. The background could transform; the clothes had to stay clear.',
   images:[k.process.images[0],...k.rework.images.filter(x=>/cloth|portrait/.test(x.key)),...k['on-set'].images]}
 ];
 klisab.decisions=[];

 const skyn=projects.find(p=>p.slug==='skyn');
 const s=Object.fromEntries(skyn.sections.map(section=>[section.id,structuredClone(section)]));
 skyn.subtitle='Touch, material and light';
 skyn.studio='Future Folklore';
 skyn.intro='Photography, CGI and digital design shaped a softer visual language for SKYN.';
 skyn.role='Within Future Folklore’s joint creative direction, I focused on brand consistency and production across photography, CGI and digital design.';
 skyn.status='Website redesign in progress.';
 skyn.contents=[['Image-making','images'],['Digital','digital']];
 skyn.sections=[
  {...s.images,title:'Image-making',text:'',images:s.images.images.map(im=>im.key==='skyn-product'?{...im,caption:'Original pack on yellow fabric, lit by long diagonal shadows.'}:im.key==='skyn-red'?{...im,caption:'CGI study: the same softness and controlled light, without the product.'}:im)},
  {id:'digital',title:'Digital',group:[
   {...s.digital,id:'desktop',title:'',text:'',video:{...s.digital.video,srcPath:'trial-media/skyn-desktop-portfolio.mp4',label:'Desktop website motion · Redesign in progress'}},
   {...s.mobile,title:'',text:'',video:{...s.mobile.video,label:'Mobile website motion · Redesign in progress'}}
  ]}
 ];
 skyn.credits=[
  'Joint creative direction — Future Folklore',
  'Photography & CGI — Future Folklore and production collaborators',
  'Additional art direction & set design, SKYN photography — Paula Šantić, Dorja Horvatić',
  'Website design studies — Future Folklore and collaborating designers'
 ];

 const culture=projects.find(p=>p.slug==='flabbergast-culture');
 const c=Object.fromEntries(culture.sections.map(section=>[section.id,structuredClone(section)]));
 culture.intro='A culture film and photographic series for Flabbergast’s new website, connecting physical and digital worlds.';
 culture.role='I led script and shooting-plan development with Nikola. We shared on-set direction and photography; I coordinated agency communication and guided the edit through Frame.io.';
 culture.status='';
 culture.contents=[['Photography','photography'],['Red proposal','process']];
 const culturePhotos=['culture-photo-05','culture-photo-08','culture-blue-book-hq','culture-red-portrait-hq'];
 culture.sections=[
  {...c.photography,title:'Office life',text:'',images:culturePhotos.map(key=>c.photography.images.find(image=>image.key===key))},
  {...c.process,title:'Red cut-out proposal',layout:'trio',text:'An alternative direction I developed, moving people between photographs, red silhouettes and gradients. The proposal was not selected.',images:[
   ...c.process.images.map((image,index)=>index===0?{...image,key:'culture-group-outline',srcPath:'trial-media/culture-group-outline.webp',alt:'Group photograph with soft red outlines around the people',caption:'Red outline study.'}:{...image,caption:'Red silhouette study.'}),
   {key:'culture-sofa-gradient',srcPath:'trial-media/culture-sofa-gradient.png',alt:'Two people seated on a yellow sofa with red gradients fading into the original photograph',caption:'Red gradient study.'}
  ]}
 ];
 culture.credits=[
  'Concept, direction & photography — Future Folklore',
  'Additional art direction — Ivana Šilić',
  'Film camera — David Bučić, Filip Kos',
  'Editing — Vanja Klopotan',
  'Red cut-out proposal — Luka Kedžo'
 ];

 const ira=projects.find(p=>p.slug==='ira-rumora');
 const r=Object.fromEntries(ira.sections.map(section=>[section.id,structuredClone(section)]));
 ira.intro='Survival Tactics explores clothing as protection. We translated Ira Rumora’s collection into a cast of characters.';
 ira.role='Alongside our shared art direction and photography at Future Folklore, I\u00a0developed my own post-production experiments.';
 ira.contents=[['Campaign','campaign'],['On set','on-set'],['Image experiments','process']];
 const iraCaptions={
  'ira-silver-pose-hq':'Silver look.',
  'ira-glove-portrait-hq':'Gloved portrait.',
  'ira-taillight-hq':'Tail light.',
  'ira-3':'Seated portrait.'
 };
 ira.sections=[
  {...r.campaign,title:'Campaign',text:'',images:r.campaign.images.map(image=>image.key==='ira-garment-detail-hq'
   ?{key:'ira-nose-portrait-hq',alt:'Campaign portrait with a silver pointed hat and a physical nose prosthetic against a green backdrop',caption:'Prosthetic portrait.'}
   :{...image,caption:iraCaptions[image.key]||image.caption})},
  {...r['on-set'],title:'On set',text:'',layout:'trio',images:[{key:'ira-onset-left-hq',alt:'Two members of the team seen from behind, adjusting the silver pointed hat of the model',caption:''},{key:'ira-onset-center-hq',alt:'Close view of the model in a silver pointed hat while two team members work on the lace and costume',caption:''},{key:'ira-onset-right-hq',alt:'The model between two team members during styling against a green wall',caption:''}]},
  {id:'process',title:'Image experiments',camera:true,images:[{key:'ira-1',alt:'Finished yellow-hat portrait with repeated facial features',caption:'Repeated facial features.'},{key:'ira-7',alt:'Finished full-length figure transformed through yellow-green colour and light',caption:'Colour study.'},{key:'ira-edit-review-hq',alt:'Original working comparison of a yellow-hat portrait and a blurred image treatment',caption:'Working comparison.'},{key:'ira-exp-01',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-02',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-03',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-04',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-05',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-06',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-07',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-08',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-09',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-10',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-11',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-12',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-13',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-14',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-15',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-16',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-17',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-18',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-19',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-20',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'},{key:'ira-exp-21',alt:'Image experiment from the Survival Tactics photographs',caption:'Image experiments.'}],groupOld:[
   {...r.process,id:'working-comparison',title:'',text:'',images:r.process.images.map(image=>({...image,caption:'Working comparison.'}))},
   {...r.finals,title:'',text:'',images:r.finals.images.map((image,index)=>({...image,caption:index===0?'Repeated facial features.':'Colour study.'}))}
  ]}
 ];
 ira.credits=ira.credits.map(credit=>credit.startsWith('Art direction, photography & post-production')?'Art direction, photography & post-production — Future Folklore':credit);

 const vogue=projects.find(p=>p.slug==='vogue-adria');
 const v=structuredClone(vogue.sections);
 vogue.subtitle='Paper, light and ice';
 vogue.intro='Two beauty editorials exploring paper, ice and light.';
 vogue.role='For both editorials, I\u00a0shared art direction and photography at Future Folklore. For Beauty held in ice, we coordinated the ice with ARCTIC Luxury Ice and reviewed retouching with Studio Gessner.';
 vogue.sections=[
  {...v[0],layout:'trio',images:[...v[0].images,...v[1].images],text:'Paper, layered photographs and hard light.'},
  {...v[2],layout:'trio',text:'Light, ice and the physical presence of beauty products.'},
  v[3]
 ];
 vogue.contents=[['Summer of Music','summer'],['Beauty held in ice','ice']];
 for(const sec of vogue.sections)for(const im of sec.images||[])if(im.caption)im.caption=im.caption.replace(/^(Summer of Music|Beauty held in ice)\s*·\s*/,'');

 const world=projects.find(p=>p.slug==='world-world-app');
 const w=structuredClone(world.sections);
 world.intro='We proposed privacy as the central idea, using refractive glass to reveal and obscure the sphere.';
 world.role='At Future Folklore, I\u00a0co-developed the concept and art direction with Nikola, guiding an external CGI artist across shots, materials and motion.';
 world.status='';
 world.credits=world.credits.map(credit=>credit.startsWith('CGI execution')?'CGI execution — Mirta Filipović':credit);
 world.contents=[['World / Orb','orb'],['On screen','application'],['Development','development']];
 world.sections=[
  {id:'glass',layout:'pair',images:[
   {key:'rise-world-glass-1',alt:'Detail of parallel refractive glass fins with luminous blue edges',caption:'Refractive glass · Detail.'},
   {key:'rise-world-glass-2',alt:'Curved refractive glass revealing and obscuring the dark sphere',caption:'Glass and sphere · Detail.'}
  ]},
  {...w[1],id:'orb',text:'',video:{...w[1].video,label:'World / Orb · Motion study'}},
  {...w[2],title:'On screen',text:'',images:w[2].images.map(image=>({...image,caption:'Archived website · Design & development by Flabbergast.'}))},
  {id:'development',title:'Developing the sequence',process:true,group:[
   {id:'storyboard',layout:'storyboard',images:[{key:'process-world-storyboard-en',alt:'Four original storyboard panels showing the sphere, upward-moving glass layers and the transition back into a loop',caption:'Storyboard · Movement notes.'}]},
   {id:'clay',process:true,images:[{key:'world-clay',alt:'Clay preview of the sphere and layered screen forms',caption:'Clay preview.'}]}
  ]}
 ];
 world.decisions=[];

 const pet=projects.find(p=>p.slug==='pet-pak');
 const petPhotos=pet.sections.flatMap(section=>section.images||[]);
 pet.intro='A film and photographic series for Bornfight’s Pet Pak website, exploring the rhythm of production and the material itself.';
 pet.role='At Future Folklore, I\u00a0co-developed the direction with Nikola, helped shape the script and shooting plan, and photographed the stills. I\u00a0guided the edit’s story and pacing.';
 pet.status='';
 pet.heroVideo={...pet.heroVideo,id:'film'};
 pet.contents=[['Film','film'],['Photography','photography']];
 pet.sections=[{id:'photography',title:'Photography',images:petPhotos}];
 pet.credits=[
  'Creative direction & production — Future Folklore',
  'Photography — Luka Kedžo',
  'Film cinematography — Filip Tot',
  'Agency & website — Bornfight'
 ];

 const finalOffer=projects.find(p=>p.slug==='final-offer');
 finalOffer.credits=finalOffer.credits.map(credit=>credit.startsWith('CGI execution')?'CGI execution — Petar Mikulić':credit);
 finalOffer.intro='A city built around an existing brand mark, revealed through the camera’s movement.';
 finalOffer.role='I\u00a0co-developed the concept and art direction at Future Folklore, coordinated communication with Flabbergast and helped refine the camera movement and pace.';
 finalOffer.status='';
 finalOffer.heroVideo={...finalOffer.heroVideo,id:'film',label:'Final Offer · Film'};
 finalOffer.contents=[['Film','film'],['Sequence','sequence']];
 finalOffer.sections=[{id:'sequence',title:'From street to sign',group:[
  {id:'city',layout:'pair',images:[
   {key:'final-offer-street',srcPath:'trial-media/final-offer-street.webp',alt:'Street-level view of translucent cars and buildings in the Final Offer city',caption:'City · Street view.'},
   {key:'final-offer-city-model',srcPath:'trial-media/final-offer-city-model.webp',alt:'The complete Final Offer city model on a circular base',caption:'City · Complete model.'}
  ]},
  {id:'reveal',layout:'brand-reveal',images:[
   {key:'final-offer-hero',alt:'The complete city seen from above, revealing the supplied Final Offer mark'}
  ]}
 ]}];
 finalOffer.decisions=[];

 const poem=projects.find(p=>p.slug==='a-poem-unfair');
 const poemFilm=structuredClone(poem.sections.find(section=>section.video));
 const poemScript=structuredClone(poem.sections.find(section=>section.images?.some(image=>image.key==='poem-script')));
 poem.intro='A performance exploring how an ordinary encounter around a car escalates into conflict and everyday violence.';
 poem.role='I\u00a0developed the concept and script, directed the performers and guided the editor on the rhythm of the spoken text.';
 poem.status='Part one of Fortune After Difficulties · Garaža Kamba, 23 December 2022';
 poem.heroCaption='Performance view.';
 poem.contents=[['Film','film'],['Photographs','photographs'],['Working script','script']];
 poem.sections=[
  {...poemFilm,id:'film',title:'Performance for the camera',text:'Full film available on request.',video:{...poemFilm.video,resilient:true,label:'Film excerpt · 00:32 · Unmute for dialogue'}},
  {id:'photographs',title:'Performance photographs',layout:'pair',images:[
   {key:'poem-inside-car',srcPath:'trial-media/poem-inside-car.webp',alt:'View from inside the car as a performer in red approaches the windscreen, surrounded by the occupants’ gestures',caption:'View from inside the car.'},
   {key:'poem-night-performance',srcPath:'trial-media/poem-night-performance.webp',alt:'A performer on a ladder outside the garage at night, holding a bright light towards the audience',caption:'Night performance.'}
  ]},
  {...poemScript,id:'script',title:'The working script',text:'',images:poemScript.images.map(image=>({...image,caption:'Rehearsal notes.'}))}
 ];
 poem.decisions=[];
 poem.credits=poem.credits.filter(credit=>!credit.startsWith('Camera, editing, colour & sound'));
 poem.credits.splice(poem.credits.length-1,0,'Photography, car interior — Zvonimir Ferina','Photography, night performance — Luka Kedžo');

 const dlji=projects.find(p=>p.slug==='dubrovnik-summer-festival');
 const d=structuredClone(dlji.sections);
 dlji.studio='Future Folklore';
 dlji.intro='Botanical photography for Dubrovnik Summer Festival, developed within ĐKĆ’s visual identity.';
 dlji.role='At Future Folklore, Nikola and I\u00a0built each photograph together, shaping light and shadow to emphasise form, volume and delicacy.';
 dlji.status='';
 dlji.contents=[['Photography','photography'],['Application','application']];
 dlji.sections=[
  {...d[0],id:'photography',layout:'pair',images:d[0].images.filter(image=>image.key!=='dlji-photo-1')},
  {...d[1],id:'application',layout:'pair'}
 ];
 dlji.decisions=[];

 const ikea=projects.find(p=>p.slug==='ikea');
 const i=Object.fromEntries(ikea.sections.filter(s=>s.id).map(s=>[s.id,structuredClone(s)]));
 const cooking=structuredClone(ikea.sections.find(s=>s.video?.src==='ikea-cooking.mp4'));
 const quiet=(section,id)=>({...section,id:id||section.id,title:'',text:''});
 ikea.contents=[['Dining','dining'],['Rooms & outdoor','rooms'],['Appliances & film','appliances']];
 ikea.sections=[
  {id:'dining',title:'Dining',group:[quiet(i.dining,'dining-images'),quiet(i['nasinge-motion'])]},
  {id:'rooms',title:'Rooms & outdoor',group:[quiet(i.rooms,'room-images'),quiet(i.process),quiet(i.outdoor)]},
  {id:'appliances',title:'Appliances & film',group:[
   quiet(i['appliances-l3']),
   {...cooking,id:'cooking',title:'',copyBelow:true,text:'I defined the model’s actions, framing and light, directed the shoot remotely and guided the edit.'},
   quiet(i.application),quiet(i['appliances-l4'])
  ]}
 ];
}
