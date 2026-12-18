// Zadani raspored stola (jedinice plana 4000 x 800). Spremljeni raspored iz tlocrta u pregledniku ima prednost.
window.LK_DEFAULT_PLAN=[
 {id:'moth',n:'Moljac',x:107,y:223,w:120,h:110,r:0,k:'thing'},
 {id:'sphere',n:'Kugla',x:512,y:80,w:318,h:106,r:0,k:'thing'},
 {id:'klisab',n:'KLISAB',x:430,y:430,w:261,h:348,r:-3,k:'photo'},
 {id:'lexus',n:'Lexus ES',x:654,y:492,w:150,h:76,r:-25,k:'thing'},
 {id:'poem',n:'A Poem Unfair',x:775,y:115,w:131,h:131,r:-25,k:'photo'},
 {id:'ikea',n:'IKEA • TONSTAD',x:990,y:410,w:400,h:390,r:0,k:'photo'},
 {id:'business-card',n:'Žuta vizitka',x:1232,y:415,w:170,h:110,r:-8,k:'photo'},
 {id:'world',n:'World • print',x:1455,y:275,w:208,h:277,r:-5,k:'photo'},
 {id:'vogue',n:'Vogue Adria',x:1691,y:619,w:619,h:438,r:0,k:'photo'},
 {id:'cube',n:'Mliječni kubus',x:2040,y:300,w:550,h:550,r:0,k:'thing'},
 {id:'supplement',n:'Supplement Works',x:2344,y:181,w:275,h:262,r:0,k:'thing'},
 {id:'candy',n:'Bomboni',x:2213,y:233,w:118,h:90,r:0,k:'thing'},
 {id:'mammii',n:'MAMMII • tacna',x:2525,y:638,w:238,h:229,r:3,k:'photo'},
 {id:'skyn',n:'SKYN',x:2750,y:540,w:170,h:255,r:-10,k:'photo'},
 {id:'petpak',n:'Pet Pak',x:2800,y:185,w:238,h:178,r:5,k:'photo'},
 {id:'culture',n:'Culture',x:3500,y:160,w:212,h:266,r:2,k:'photo'},
 {id:'culturebase',n:'Culture • donja 56',x:3480,y:652,w:212,h:266,r:3,k:'photo'},
 {id:'ira',n:'Ira Rumora',x:2990,y:553,w:340,h:425,r:3,k:'photo'},
 {id:'dlji',n:'Dubrovačke ljetne igre',x:2120,y:644,w:462,h:352,r:0,k:'photo'},
 {id:'final',n:'Final Offer',x:3234,y:245,w:207,h:276,r:-5,k:'photo'},
 {id:'magnifier',n:'Lupa',x:1100,y:590,w:190,h:190,r:0,k:'thing'},
 {id:'stone',n:'Kamen',x:631,y:602,w:150,h:150,r:0,k:'thing'}
];

// Privremeno: casevi se ne otvaraju sa stola (true = zaključano).
window.LK_CASES_LOCKED=!/[?&]otkljucaj=1/.test(location.search);
