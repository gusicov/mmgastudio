const $=s=>document.querySelector(s);
const scenes={
  "overview": {
    "file": "11",
    "name": "Overview",
    "zones": [
      {
        "id": "a",
        "name": "Residences",
        "tag": "A",
        "x": 50.7,
        "y": 78,
        "to": "homes",
        "polygons": [
          "270,286.67 285.33,273.33 298.67,262.67 318,258.67 335.33,270.67 345.33,282 347.33,310 337.33,318.67 319.33,326 309.33,324 296,329.33 278.67,319.33 277.33,306 271.33,302",
          "318,340.67 336.67,324 352,310 370.67,308 390.67,318.67 395.33,327.33 396.67,370.67 386,382.67 371.33,390 353.33,384 353.33,378.67 336.67,375.33 332,366 332.67,358 320,353.33",
          "388.67,381.33 407.33,364 422,350.67 445.33,347.33 468,364 468,422 450.67,434 436.67,438.67 424.67,429.33 406,422.67 393.33,412 393.33,402 390,398",
          "466.67,424.67 486,406 500,390.67 524,390 547.33,408.67 547.33,458.67 536,469.33 520.67,480 508,475.33 494,472.67 470.67,460.67 470,448.67 467.33,443.33",
          "549.33,470 569.33,450 585.33,432 611.33,434 634,452 632.67,500 620,515.33 603.33,528.67 588,520 570,514 550.67,502 550,489.33",
          "583.33,403.33 602,385.33 616,372 640.67,370.67 662,387.33 662.67,428.67 654,439.33 640.67,452 633.33,446 611.33,434 596.67,433.33 584,426 583.33,412.67",
          "602.67,342.67 617.33,327.33 631.33,314 652.67,312 674.67,327.33 673.33,355.33 664,369.33 653.33,376.67 640,370 620,368 605.33,357.33"
        ]
      },
      {
        "id": "b",
        "name": "Residential court",
        "tag": "B",
        "x": 43.9,
        "y": 44,
        "to": "rear",
        "polygons": [
          "253.33,218 271.33,206 286.67,194 303.33,193.33 320.67,206 324.67,212.67 324.67,243.33 316,254 303.33,258 294.67,253.33 280,256.67 258.67,248 258,234 254.67,230.67",
          "275.33,154.67 292,142 305.33,131.33 320.67,140.67 325.33,149.33 334,148 350.67,159.33 353.33,168.67 360,172 360.67,198 347.33,210 335.33,212.67 322.67,207.33 314,202.67 312,190 295.33,184.67 282,174.67 280.67,166 275.33,164",
          "320.67,120 339.33,107.33 348,103.33 362,113.33 368,117.33 382.67,112 396,110 405.33,120.67 405.33,132.67 415.33,132.67 415.33,157.33 402,166.67 389.33,172.67 376,166 366.67,160.67 365.33,148.67 346.67,144.67 327.33,137.33 326.67,128.67 322.67,126.67",
          "377.33,82 392.67,72 405.33,64.67 416,71.33 423.33,70 433.33,78.67 438,79.33 448.67,89.33 447.33,98 452,103.33 450.67,130.67 440,140.67 425.33,138 412.67,128 409.33,114 394,108 384,96.67 381.33,90 377.33,88.67",
          "411.33,53.33 428.67,44.67 444,40 459.33,44 464.67,55.33 462.67,83.33 452.67,92 448,87.33 433.33,78 424,76.67 422,68 413.33,62.67",
          "472.67,74 488.67,62 500,58.67 517.33,72.67 520.67,80 532,77.33 542.67,90 547.33,98 546.67,129.33 534,138 515.33,130 500,120 484.67,114.67 474,106.67",
          "395.33,226.67 412,212 430,195.33 446,194 460.67,207.33 462,216.67 471.33,222.67 470.67,233.33 486,237.33 486,273.33 470.67,290.67 455.33,298.67 443.33,290.67 430.67,282 427.33,274 410.67,268.67 402,262.67 400.67,248 395.33,242.67",
          "446.67,180 463.33,166.67 476,160 488.67,163.33 502,180 512,180 526.67,193.33 528,201.33 538,205.33 538,231.33 526.67,244.67 516,253.33 498.67,244.67 491.33,234.67 478,226.67 471.33,216.67 458,204.67 451.33,195.33 450,186",
          "516.67,164 531.33,152.67 546.67,142.67 561.33,145.33 568.67,159.33 568.67,166 584.67,162.67 598,174.67 598,182 606.67,186.67 605.33,209.33 594.67,222.67 585.33,229.33 570.67,222.67 556,212.67 552,199.33 538,191.33 527.33,180 522.67,172.67",
          "594.67,154 609.33,142 625.33,132.67 638,140.67 648.67,152 657.33,153.33 670,150.67 678.67,161.33 680,169.33 680.67,195.33 670.67,208.67 656.67,214 642,202.67 630,196 623.33,184.67 610.67,177.33 600,165.33",
          "641.33,128.67 656.67,116.67 672,110 684,112 698.67,124 698,140.67 688,157.33 678.67,160.67 669.33,150 659.33,152.67 648.67,146.67 644,139.33",
          "567.33,250 586,232.67 602.67,225.33 618,235.33 620,243.33 632.67,238.67 646.67,234 663.33,239.33 672.67,250 672.67,260.67 679.33,266 676.67,289.33 662.67,301.33 649.33,305.33 637.33,296 623.33,290 614.67,281.33 598.67,277.33 587.33,268.67 574.67,264 572,256",
          "611.33,220 626,205.33 641.33,197.33 658.67,196.67 671.33,209.33 672.67,224 666,239.33 653.33,234.67 636,238 627.33,234 612.67,229.33",
          "484.67,288.67 503.33,272 520,260 535.33,259.33 550,274 554.67,277.33 568.67,264.67 578,260 588.67,270.67 588.67,280.67 596.67,283.33 596,319.33 582.67,334 568.67,346 551.33,336.67 540.67,324.67 534.67,320.67 518.67,336.67 500,328 486,320.67"
        ]
      },
      {
        "id": "c",
        "name": "Community spaces",
        "tag": "C",
        "x": 60.6,
        "y": 17.5,
        "to": "public",
        "polygons": [
          "460,43.33 478,37.33 506,52 516,58.67 502,58.67 490.67,65.33 474,76 465.33,70.67",
          "536,77.33 559.33,63.33 574.67,67.33 596.67,77.33 608,78 636.67,86 635.33,92.67 630.67,97.33 630,110 622,117.33 612,116 592.67,110.67 583.33,105.33 577.33,97.33 557.33,94 545.33,89.33 545.33,83.33"
        ]
      }
    ]
  },
  "homes": {
    "file": "6",
    "name": "Residential view",
    "zones": [
      {
        "id": "a1",
        "name": "Building A1",
        "tag": "A1",
        "x": 58,
        "y": 64,
        "polygons": [
          "456,350 490,335.33 522.67,324.67 540,320.67 576.67,308 629.33,291.33 682,333.33 678.67,373.33 669.33,376 666.67,387.33 656.67,392 653.33,405.33 640,406.67 635.33,418.67 622,422.67 620.67,432.67 610.67,435.33 610,451.33 604,458.67 603.33,487.33 594.67,495.33 597.33,521.33 583.33,531.33 568.67,522 555.33,520 538.67,512 518.67,502 496.67,492 466.67,478 462.67,464.67 458,463.33 458,430.67 462.67,428.67 461.33,410.67 457.33,407.33 456.67,386"
        ]
      },
      {
        "id": "a2",
        "name": "Building A2",
        "tag": "A2",
        "x": 40,
        "y": 49,
        "polygons": [
          "309.33,284 334,274.67 353.33,270 353.33,264 382.67,252.67 433.33,237.33 454.67,238.67 491.33,272 490,325.33 480,328 474.67,338 462,340.67 458.67,356.67 446.67,366 439.33,377.33 430,384 424.67,408 423.33,423.33 401.33,433.33 386,426 365.33,414.67 363.33,402 352,396.67 349.33,379.33 340,374.67 340,362.67 326.67,354.67 322,342 316,336 314,324 310,320"
        ]
      },
      {
        "id": "a3",
        "name": "Building A3",
        "tag": "A3",
        "x": 68,
        "y": 47,
        "polygons": [
          "578.67,284.67 601.33,275.33 622,269.33 637.33,262 662.67,253.33 710.67,241.33 752,272 740.67,372.67 720.67,383.33 693.33,399.33 690,386 678.67,372 682,333.33 629.33,291.33 606,298.67 579.33,306"
        ]
      }
    ]
  },
  "rear": {
    "file": "12",
    "name": "Reverse view",
    "zones": [
      {
        "id": "b1",
  "name": "H02",
  "tag": "B1",
  "to": "apartment",
  "x": 45.2,
  "y": 40.5,
  "polygons": [
    "294.53,222.43 310.16,203.82 336.72,209.25 364.06,220.88 389.84,217.00 421.88,194.53 437.50,196.85 468.75,210.03 471.88,222.43 487.50,227.07 487.50,245.68 471.88,242.57 431.25,234.82 421.09,236.38 392.19,265.82 401.56,274.35 389.84,274.35 382.03,281.32 374.22,279.00 372.66,288.30 359.38,292.18 354.69,300.70 342.19,302.25 342.19,293.73 332.03,294.50 332.81,285.20 321.88,283.65 323.44,272.80 314.06,272.02 316.41,262.73 309.38,261.18 312.50,248.78 303.91,243.35 308.59,232.50 298.44,231.72"
  ]
      },
      {
        "id": "b2",
        "name": "Building B2",
        "tag": "B2",
        "x": 68,
        "y": 28,
        "polygons": [
          "604.67,157.33 634.67,131.33 668,132 686.67,147.33 697.33,145.33 717.33,128.67 751.33,132.67 767.33,146 768.67,164 778,165.33 776.67,176 770.67,179.33 777.33,185.33 776,196.67 770,200 774.67,204.67 774,214.67 765.33,218 762.67,228 745.33,234 731.33,231.33 726.67,223.33 718,226 707.33,222.67 696,234.67 687.33,241.33 670,249.33 660,242.67 652,240 646.67,233.33 636,232.67 628.67,226.67 618,224.67 610.67,227.33 604,222.67"
        ]
      },
      {
        "id": "public",
        "name": "Community spaces",
        "tag": "C",
        "x": 82,
        "y": 44,
        "to": "public",
        "polygons": [
          "672,270 722,254.67 726.67,247.33 801.33,214 870.67,227.33 881.33,237.33 885.33,259.33 880,277.33 870.67,281.33 864.67,291.33 852.67,295.33 844.67,302.67 827.33,308.67 817.33,314.67 806.67,322 798,332.67 787.33,337.33 773.33,345.33 754.67,356 738.67,356.67 722.67,348 702.67,339.33 699.33,326.67 690,320 688.67,306 684.67,301.33 684.67,281.33",
          "814,210 872,182.67 972,204.67 970,212 958.67,220 956.67,238 944,250 924,259.33 910,270.67 897.33,275.33 885.33,259.33 881.33,237.33 870.67,227.33 820,218.67"
        ]
      }
    ]
  },
  "public": {
    "file": "9",
    "name": "Community",
    "zones": [
      {
        "id": "p1",
        "name": "Community pavilion",
        "tag": "01",
        "x": 72,
        "y": 49,
        "polygons": [
          "308,271.33 353.33,242.67 391.33,222.67 689.33,46 990.67,173.33 990.67,188.67 902,213.33 902,266 896,267.33 895.33,442 855.33,448 803.33,454.67 780.67,457.33 734,453.33 702,450 663.33,448 633.33,449.33 619.33,444 603.33,446 574,442.67 546.67,444 522,442 494.67,443.33 472,439.33 445.33,435.33 418.67,437.33 390,432.67 370,429.33 352,432 329.33,426 308.67,426.67"
        ]
      },
      {
        "id": "p2",
        "name": "Pedestrian walk",
        "tag": "02",
        "x": 32,
        "y": 69,
        "polygons": [
          "33.33,414.67 55.33,411.33 74.67,416.67 88.67,424 114,426.67 140.67,434.67 159.33,443.33 180,448.67 204,464 220.67,476.67 245.33,490.67 271.33,510 300.67,527.33 333.33,540 371.33,552.67 387.33,558 283.33,558 254,544.67 227.33,529.33 201.33,510 182.67,492.67 166.67,482.67 150,469.33 132,460.67 113.33,450 98.67,442 80.67,432.67 65.33,430 50.67,422.67"
        ]
      }
    ]
  }
};
for (const id of Object.keys(scenes)) scenes[id].file = id;
const [house,,gym] = scenes.rear.zones;

Object.assign(gym, {name:'Sports pavilion'});
// Marker coordinates are measured on the 1280 × 720 reverse-view frame.
const rearHousePins = [
  [610,351], [578,291], [573,229], [570,172], [566,131],
  [644,138], [331,275], [287,212], [300,174], [470,173],
  [463,142], [423,143], [356,152], [183,243], [145,187],
  [48,216], [839,203], [960,174], [901,153], [841,160],
  [747,143], [703,137]
];
scenes.rear.zones = rearHousePins.map(([px,py],index) => {
  const code='A'+(index===1?1:index===0?2:index+1);
  const available=index===1;
  return {
    ...(available ? house : {id:code,polygons:[]}),
    x:px/1280*100, y:py/720*100, tag:code, name:code,
    houseStatus:available?'Available':'Unavailable'
  };
});
scenes.rear.zones.push(gym);
for (const zone of scenes.homes.zones) {
  zone.name=zone.tag;
  zone.houseStatus=zone.tag==='A1'?'Available':'Unavailable';
  if(zone.tag==='A1') zone.to='apartment';
}
scenes.apartment = {name:'A1',file:'apartment',zones:[{
 id:'attic',to:'living',tag:'A1',name:'Attic apartment',x:35,y:51,
 polygons:['124,286 332,164 496,230 496,283 480,282 480,322 591,322 599,337 596,373 455,399 146,390 145,300']
}]};
// Use the same inventory codes for the visible footprints in the aerial view.
const aerialCodes = [15,14,16,13,12,11,10,7,8,3,1,2,17,9,4,5,6,18,20,19,21];
const aerialGroups=scenes.overview.zones;
const footprints=aerialGroups.slice(0,2).flatMap(group=>group.polygons);
scenes.overview.zones=footprints.map((polygon,index)=>{
  const points=polygon.split(' ').map(pair=>pair.split(',').map(Number));
  const xs=points.map(p=>p[0]), ys=points.map(p=>p[1]);
  const code='A'+aerialCodes[index];
  return {id:code,tag:code,name:code,polygons:[polygon],
    x:(Math.min(...xs)+Math.max(...xs))/20,y:(Math.min(...ys)+Math.max(...ys))/11.16,
    houseStatus:code==='A1'?'Available':'Unavailable',to:code==='A1'?'rear':undefined};
});
scenes.overview.zones.push({...aerialGroups[2],name:gym.name,tag:gym.tag});
scenes.public.zones=[];
scenes.public.file='9';
scenes.public.name='Sports pavilion';
function door(to,name,x,y){
 return {id:to,to,name,tag:'A1',x,y,polygons:[]};
}
scenes.living={name:'A1 · Living room',file:'living',zones:[door('bedroom','Bedroom',23,51),door('bathroom','Bathroom',77,53)]};
scenes.bedroom={name:'A1 · Bedroom',file:'bedroom',zones:[door('living','Living room',25,50),door('bathroom','Bathroom',79,52)]};
scenes.bathroom={name:'A1 · Bathroom',file:'bathroom',zones:[door('bedroom','Bedroom',20,48),door('living','Living room',80,50)]};
const paths={left:'m14 5-7 7 7 7',right:'m10 5 7 7-7 7',back:'m10 5-7 7 7 7M3 12h18',plus:'M12 5v14M5 12h14',minus:'M5 12h14',close:'m6 6 12 12M6 18 18 6',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',layers:'m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',reset:'M3 10a9 9 0 1 1 2 8M3 3v7h7',fullscreen:'M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5',focus:'M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5M12 8v8M8 12h8',arrow:'M5 19 19 5M6 5h13v13'};
const icon=name=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
const ids=Object.keys(scenes);let current='overview',zoom=1,pan={x:0,y:0},selected=null,showZones=true,loadToken=0,frame={w:0,h:0,sw:0,sh:0};
$('#views').innerHTML=ids.map((id,i)=>`<button data-view="${id}" aria-label="${scenes[id].name}"><img src="assets/${scenes[id].file}.jpg" alt=""><span>${String(i+1).padStart(2,'0')} &nbsp; ${scenes[id].name}</span></button>`).join('');
function fit(){const w=$('#viewport').clientWidth,h=$('#viewport').clientHeight,ratio=16/9,sw=w/h<1?Math.min(w,h*ratio):Math.max(w,h*ratio),sh=sw/ratio;frame={w,h,sw,sh};pan={x:0,y:0};Object.assign($('#scene').style,{width:sw+'px',height:sh+'px',left:(w-sw)/2+'px',top:(h-sh)/2+'px',transform:`translate(${pan.x}px,${pan.y}px) scale(${zoom})`});let lines='';document.querySelectorAll('.marker').forEach(m=>{const z=scenes[current].zones.find(z=>z.id===m.dataset.zone),x=w/2+pan.x+(z.x/100-.5)*sw*zoom,y=h/2+pan.y+(z.y/100-.5)*sh*zoom,half=m.offsetWidth/2;const visible=x>-20&&x<w+20&&y>30&&y<h-75;m.style.visibility=visible?'visible':'hidden';const mx=Math.max(half+14,Math.min(w-half-14,x));if(z.houseStatus){
 m.style.left=x+'px';m.style.top=y+'px';m.style.visibility=x>8&&x<w-8&&y>10&&y<h-32?'visible':'hidden';return;
}m.style.left=mx+'px';m.style.top=(y-22)+'px';if(visible)lines+=`<line x1="${mx}" y1="${y-23}" x2="${x}" y2="${y}"/><circle cx="${x}" cy="${y}" r="3"/>`});$('#leaders').innerHTML=lines}
function highlight(id,on){document.querySelectorAll('[data-zone]').forEach(e=>{if(e.dataset.zone===id)e.classList.toggle('hover',on)})}
function closeDetail(){selected=null;$('#detail').hidden=true;document.querySelectorAll('.selected').forEach(e=>e.classList.remove('selected'));$('#hint').textContent=!showZones?'Interactive areas hidden':['living','bedroom','bathroom'].includes(current)?'Choose a room':current==='apartment'?'Select the attic apartment':'Select a building'}
function activate(id){const z=scenes[current].zones.find(z=>z.id===id);if(z.houseStatus==='Unavailable'){
 closeDetail();
 $('#hint').textContent=z.tag+' · Unavailable';
 const marker=document.querySelector('.marker[data-zone="'+id+'"]');
 marker?.focus();
 return;
}if(z.to)navigate(z.to);}
function render(){const s=scenes[current];closeDetail();zoom=1;pan={x:0,y:0};$('#photo').src=`assets/${s.file}.jpg`;$('#photo').alt=s.name+' architectural rendering';$('#back').hidden=current==='overview';$('#view-name').textContent=s.name;$('#view-number').textContent=String(ids.indexOf(current)+1).padStart(2,'0');$('#outlines').innerHTML=s.zones.filter(z=>z.polygons.length).map(z=>`<path class="zone" data-zone="${z.id}" d="${z.polygons.map(p=>'M'+p.replaceAll(' ',' L')+' Z').join(' ')}" role="button" tabindex="${showZones?0:-1}" aria-label="${z.name}"></path>`).join('');$('#markers').innerHTML=s.zones.map(z=>z.houseStatus ?
 '<button class="marker house-pin '+(z.to?'available':'unavailable')+'" data-zone="'+z.id+'" aria-label="'+z.tag+', '+z.houseStatus+'"><span>'+z.tag+'</span><small>'+z.houseStatus+'</small></button>' :`<button class="marker" data-zone="${z.id}" aria-label="${z.name}"><span class="marker-code">${z.tag}</span><span>${z.name}</span>${icon(z.to?'arrow':'plus')}</button>`).join('');document.querySelectorAll('[data-zone]').forEach(e=>{e.onclick=()=>activate(e.dataset.zone);e.onpointerenter=()=>highlight(e.dataset.zone,true);e.onpointerleave=()=>highlight(e.dataset.zone,false);e.onfocus=()=>highlight(e.dataset.zone,true);e.onblur=()=>highlight(e.dataset.zone,false);e.onkeydown=ev=>{if(e.tagName.toLowerCase()==='path'&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();activate(e.dataset.zone)}}});document.querySelectorAll('[data-view]').forEach(e=>e.setAttribute('aria-current',String(e.dataset.view===current)));fit()}
let initialized = false;
let entryView='rear', pavilionEntry='rear';
let cancelFlight = null;
const films = {
 'living/bedroom':'suite','bedroom/living':'guest-back',
 'bedroom/bathroom':'bath','bathroom/bedroom':'bath-back',
 'bathroom/living':'return','living/bathroom':'return-back',
 'overview/rear':'overview-rear', 'rear/overview':'overview-rear-back',
 'rear/apartment':'rear-apartment', 'apartment/rear':'rear-apartment-back'
};
function createFilm(file, loop) {
 const video = document.createElement('video');
 video.className = 'scene-film';
 video.muted = true;
 video.playsInline = true;
 video.loop = loop;
 video.setAttribute('aria-hidden','true');
 video.src = 'media/' + file + '.mp4';
 return video;
}
function travel(file) {
 return new Promise(resolve => {
   const video = createFilm(file,false);
   video.id = 'flight';
   $('#outlines').before(video);
   let timer;
   function finish() {
     clearTimeout(timer);
     video.pause();
     cancelFlight = null;
     resolve();
   }
   cancelFlight = finish;
   video.onended = video.onerror = finish;
   timer = setTimeout(finish,18000);
   video.play().catch(finish);
 });
}
let ambientTimer;
function cycleExterior(view) {
 const app=$('#app');
 const video=createFilm(view,false);
 $('#outlines').before(video);
 video.hidden=true;
 function rest() {
   video.hidden=true;
   app.classList.remove('camera-moving');
   ambientTimer=setTimeout(start,8000);
 }
 function start() {
   if(current!==view || app.classList.contains('travelling'))return;
   if(document.querySelector('.marker:hover,.marker:focus-visible,.zone:hover,.zone:focus-visible') || !$('#view-panel').hidden){
     ambientTimer=setTimeout(start,1500);
     return;
   }
   video.hidden=false;
   video.currentTime=0;
   app.classList.add('camera-moving');
   video.play().catch(()=>{video.hidden=true;app.classList.remove('camera-moving');});
 }
 video.onended=rest;
 video.onerror=()=>{video.hidden=true;app.classList.remove('camera-moving');};
 rest();
}
function resetFilms() {
 clearTimeout(ambientTimer);
 $('#app').classList.remove('camera-moving');
 document.querySelectorAll('video.scene-film').forEach(video => {
   video.onerror = video.onended = null;
   video.pause(); video.removeAttribute('src'); video.load(); video.remove();
 });
}
async function navigate(id,hash=true) {
 id = ids.includes(id) ? id : 'apartment';
 const token = ++loadToken;
 cancelFlight?.();
 document.querySelector('#flight')?.remove();
 setPanel(false);
 closeDetail();
 const flight = initialized && films[current+'/'+id];
 $('#app').classList.add('travelling');
 const img = new Image();
 img.src = 'assets/'+scenes[id].file+'.jpg';
 try { await img.decode(); } catch {}
 if(token!==loadToken)return;
 if(flight){
   zoom=1; pan={x:0,y:0}; fit();
   await travel(flight);
 }
 if(token!==loadToken)return;
 resetFilms();
 if(id==='apartment' && ['homes','rear'].includes(current)) entryView=current;
 if(id==='public' && ['overview','rear'].includes(current)) pavilionEntry=current;
 current=id;
 render();
 $('#app').classList.toggle('photo-only',current==='public');
 if(['overview','homes','rear'].includes(current)){
   cycleExterior(current);
 }
 const back=$('#back');
 const parent=({apartment:entryView,public:pavilionEntry,living:'apartment',bedroom:'living',bathroom:'bedroom'})[current]||'overview';
 back.lastChild.textContent=scenes[parent].name;
 back.title='Return to '+scenes[parent].name;
 back.onclick=()=>navigate(parent);
 $('#loading').hidden=true;
 $('#app').classList.remove('travelling'); fit();
 initialized=true;
 if(hash && location.hash!=='#'+current) history.pushState(null,'','#'+current);
}
function setPanel(open){$('#view-panel').hidden=!open;$('#view-toggle').setAttribute('aria-expanded',String(open))}
$('#views').onclick=e=>{const b=e.target.closest('[data-view]');if(b)navigate(b.dataset.view)};$('#view-toggle').onclick=()=>{const open=$('#view-panel').hidden;closeDetail();setPanel(open)};$('#close-views').onclick=()=>setPanel(false);$('#back').onclick=()=>navigate('overview');$('#prev').onclick=()=>navigate(ids[(ids.indexOf(current)+ids.length-1)%ids.length]);$('#next').onclick=()=>navigate(ids[(ids.indexOf(current)+1)%ids.length]);$('#toggle').onclick=()=>{showZones=!showZones;$('#app').classList.toggle('hide-zones',!showZones);$('#toggle').setAttribute('aria-pressed',String(showZones));document.querySelectorAll('.zone').forEach(e=>e.setAttribute('tabindex',showZones?'0':'-1'));closeDetail()};$('#fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('#app').requestFullscreen()}catch{$('#hint').textContent='Use F11 to enter fullscreen'}};document.addEventListener('fullscreenchange',()=>{$('#fullscreen').setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Enter fullscreen');fit()});
window.onresize=fit;
window.onhashchange=()=>navigate(location.hash.slice(1),false);
document.onkeydown=e=>{
 if(e.key==='Escape'){
   if(current==='public') $('#back').click();
   else {closeDetail();setPanel(false);}
 }
 if(e.target===document.body && current!=='public'){
   if(e.key==='ArrowLeft')$('#prev').click();
   if(e.key==='ArrowRight')$('#next').click();
 }
};
$('#viewport').onclick=()=>{if(current==='public')$('#back').click();};
navigate(location.hash.slice(1)||'apartment',false);

