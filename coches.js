// Coches: ficha, cambio, foto y ajustes de sonido.
// f: [cilindros, desigualdad entre pulsos, desfase de los impares]
// cambio: [marchas, km/h a 1000 rpm en la primera, ídem en la última]
const COCHES=[
 {id:'gt3',marca:'Porsche',name:'911 GT3',motor:'Bóxer 6',cc:'4.0',cv:510,idle:850,red:9000,cambio:[7,7.5,35],paint:'#34485c',tipo:'boxer',
  voz:{f:[6,.09,.004],pipe:[.0027,.0032],fb:.58,w:.013,drive:1.9,rasp:.8,cut:1100},
  foto:'c/c1/Porsche_992_GT3_1X7A0323.jpg',autor:'Alexander Migl',lic:'CC BY-SA 4.0'},
 {id:'mustang',marca:'Ford',name:'Mustang Boss 302',motor:'V8',cc:'5.0',cv:294,idle:750,red:6200,cambio:[4,11.5,34],paint:'#8f3413',tipo:'v',
  voz:{cruz:1,f:[8,.13,0],pipe:[.0043,.0049],fb:.64,w:.021,drive:1.7,rasp:.6,cut:560,jit:1.4},
  foto:'d/d5/1969_Ford_Mustang_Boss_302_%2817080289988%29.jpg',autor:'GPS 56',lic:'CC BY 2.0'},
 {id:'hellcat',marca:'Dodge',name:'Challenger Hellcat',motor:'V8 compresor',cc:'6.2',cv:717,idle:700,red:6200,cambio:[8,9,58],paint:'#5b2a8c',tipo:'v',
  voz:{cruz:1,f:[8,.1,0],pipe:[.0050,.0055],fb:.62,w:.022,drive:2,rasp:.5,cut:520,whine:14},
  foto:'c/c7/2021_Dodge_Challenger_Hellcat.jpg',autor:'Calreyn88',lic:'CC BY-SA 4.0'},
 {id:'f812',marca:'Ferrari',name:'812 Superfast',motor:'V12',cc:'6.5',cv:800,idle:900,red:8900,cambio:[7,8.2,39],paint:'#7d1420',tipo:'v',
  voz:{f:[12,.05,0],pipe:[.0021,.0023],fb:.5,w:.011,drive:1.3,rasp:.35,cut:1300},
  foto:'a/a8/Ferrari_812_Superfast_at_the_2026_Adelaide_Motorsport_Festival_%28DSCF2566%29.jpg',autor:'Yu Chu Chin',lic:'CC BY-SA 4.0'},
 {id:'f458',marca:'Ferrari',name:'458 Italia',motor:'V8 plano',cc:'4.5',cv:570,idle:950,red:9000,cambio:[7,7.5,36],paint:'#a01c1c',tipo:'v',
  voz:{f:[8,.08,0],pipe:[.0019,.0022],fb:.55,w:.012,drive:2.1,rasp:.7,cut:1500},
  foto:'d/df/2011_Ferrari_458_Italia_3.jpg',autor:'Calreyn88',lic:'CC BY-SA 4.0'},
 {id:'lfa',marca:'Lexus',name:'LFA',motor:'V10',cc:'4.8',cv:560,idle:900,red:9000,cambio:[6,8.2,35],paint:'#735600',tipo:'v',
  voz:{f:[10,.04,0],pipe:[.0015,.0017],fb:.6,w:.01,drive:1.5,rasp:.25,cut:1700},
  foto:'9/9d/Lexus_LFA_Yellow_Las_Vegas.jpg',autor:'Motohide Miwa',lic:'CC BY 2.0'},
 {id:'huracan',marca:'Lamborghini',name:'Huracán Evo',motor:'V10',cc:'5.2',cv:640,idle:900,red:8500,cambio:[7,8,38],paint:'#9c3d0a',tipo:'v',
  voz:{f:[10,.14,.006],pipe:[.0026,.0030],fb:.6,w:.012,drive:2.2,rasp:.8,cut:1100},
  foto:'4/44/Lamborghini_Huracan_Evo%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1010%29.jpg',autor:'Matti Blume',lic:'CC BY-SA 4.0'},
 {id:'chiron',marca:'Bugatti',name:'Chiron',motor:'W16',cc:'8.0',cv:1500,idle:750,red:6700,cambio:[7,11,63],paint:'#0b4f96',tipo:'v',
  voz:{f:[16,.12,.003],pipe:[.0046,.0052],fb:.55,w:.011,drive:1.7,rasp:.5,cut:650,turbo:1},
  foto:'6/6c/Bugatti_Chiron_2.jpg',autor:'MrWalkr',lic:'CC BY-SA 4.0'},
 {id:'gtr',marca:'Nissan',name:'GT-R Nismo',motor:'V6 biturbo',cc:'3.8',cv:600,idle:800,red:7000,cambio:[6,8.6,45],paint:'#3d4a63',tipo:'v',
  voz:{f:[6,.1,.005],pipe:[.0036,.0040],fb:.55,w:.016,drive:1.9,rasp:.7,cut:750,turbo:1},
  foto:'d/dc/Nissan_GT-R_Nismo_%28R35%29%2C_2022%2C_front.jpg',autor:'Kazyakuruma',lic:'CC BY-SA 4.0'},
 {id:'supra',marca:'Toyota',name:'Supra',motor:'6 en línea biturbo',cc:'3.0',cv:330,idle:750,red:6800,cambio:[6,8.6,45],paint:'#46505c',tipo:'linea',
  voz:{f:[6,.05,0],pipe:[.0040,.0041],fb:.6,w:.016,drive:1.6,rasp:.45,cut:750,turbo:1.3},
  foto:'b/bc/1996_Toyota_Supra_A80_%28front%29.jpg',autor:'User3204',lic:'CC BY 3.0'},
 {id:'m3',marca:'BMW',name:'M3 CSL',motor:'6 en línea',cc:'3.2',cv:360,idle:880,red:8000,cambio:[6,7.6,33],paint:'#2f4a6b',tipo:'linea',
  voz:{f:[6,.07,0],pipe:[.0025,.0027],fb:.66,w:.014,drive:2.1,rasp:1.1,cut:1000},
  foto:'9/9d/BMW_M3_CSL_Silver.jpg',autor:'MrWalkr',lic:'CC BY-SA 4.0'},
 {id:'rx7',marca:'Mazda',name:'RX-7',motor:'Birrotor',cc:'1.3',cv:280,idle:800,red:8000,cambio:[5,8,37],paint:'#8e1737',tipo:'rotor',
  voz:{f:[4,.12,0],pipe:[.0031,.0033],fb:.68,w:.012,drive:2.6,rasp:1.2,cut:900,jit:2.4,turbo:.8},
  foto:'1/16/Mazda-RX-7-FD.jpg',autor:'IFCAR',lic:'Dominio público'},
 {id:'sti',marca:'Subaru',name:'Impreza WRX STI',motor:'Bóxer 4 turbo',cc:'2.0',cv:280,idle:800,red:8000,cambio:[5,7.5,34],paint:'#1c3fa0',tipo:'boxer',
  voz:{f:[4,.5,.022],pipe:[.0047,.0060],fb:.55,w:.021,drive:2,rasp:.6,cut:650,turbo:1},
  foto:'2/2f/SUBARU_IMPREZA_WRX_STI_%28GM%29_China.jpg',autor:'Dinkun Chen',lic:'CC BY-SA 4.0'},
 {id:'s2000',marca:'Honda',name:'S2000',motor:'4 en línea',cc:'2.0',cv:240,idle:850,red:9000,cambio:[6,6.8,29],paint:'#5f5a14',tipo:'linea',
  voz:{f:[4,.05,0],pipe:[.0029,.0030],fb:.6,w:.015,drive:1.8,rasp:.9,cut:850,vtec:6000},
  foto:'e/e5/Honda_S2000_2006.jpg',autor:'Calreyn88',lic:'CC0'},
 {id:'leon',marca:'SEAT',name:'León TDI Last Edition',motor:'4 en línea TDI',cc:'1.9',cv:100,extra:'filtro cónico',idle:900,red:4700,cambio:[5,9.1,47.6],paint:'#3f5a5e',tipo:'linea',
  voz:{f:[4,.05,0],pipe:[.0052,.0054],fb:.42,w:.026,drive:1.15,rasp:.15,cut:300,turbo:1.9,diesel:.7,cono:2},
  foto:'f/f6/Seat_Leon_1M_TDI.JPG',autor:'Thomas Doerfer',lic:'CC BY-SA 3.0'},
 {id:'beetle',marca:'Volkswagen',name:'Escarabajo',motor:'Bóxer 4',cc:'1.3',cv:40,idle:800,red:4600,cambio:[4,7.2,30],paint:'#1f6378',tipo:'boxer',
  voz:{f:[4,.25,.01],pipe:[.0022,.0026],fb:.72,w:.016,drive:1.6,rasp:1.3,cut:800,jit:1.6},
  foto:'9/97/Volkswagen_K%C3%A4fer_Typ_1_P5201010.jpg',autor:'Ermell',lic:'CC BY-SA 4.0'},
 {id:'roadster',marca:'Tesla',name:'Roadster',motor:'Eléctrico',cc:'',cv:292,idle:0,red:14000,cambio:[1,14,14],paint:'#8a4306',tipo:'ev',
  voz:{ev:true},
  foto:'6/6c/Tesla_Roadster_2011_%2836475175946%29.jpg',autor:'FaceMePLS',lic:'CC BY 2.0'}
];
const GANANCIA={"gt3":1.31,"mustang":1.37,"hellcat":1.14,"f812":1.4,"f458":0.99,"lfa":1.21,"huracan":0.83,"chiron":1.24,"gtr":1.2,"supra":1.13,"m3":0.7,"rx7":0.7,"sti":1.28,"s2000":0.85,"leon":1.21,"beetle":1.14,"roadster":0.42};
const ENGINES={},VOICES={};
for(const c of COCHES){
 const [n,a,b]=c.cambio,v=c.voz;
 c.kmh=Array.from({length:n},(_,i)=>n>1?a*(b/a)**((i/(n-1))**.88):a);
 c.dial=c.red>10000?16:Math.ceil(c.red/1000+.4);
 if(!v.ev){const [k,d,o]=v.f,cruz=[0,1,1,0,1,0,0,1];
  v.fire=Array.from({length:k},(_,i)=>[i/k+(i%2?o:0),v.cruz?cruz[i]:i%2,1+d*(i%2?-1:.4)+d*.5*Math.sin(i*2.3)])}
 v.gain=GANANCIA[c.id];ENGINES[c.id]=c;VOICES[c.id]=v;
}
const fotoUrl=(c,w)=>`https://thumb.wikimedia.org/wikipedia/commons/thumb/${c.foto}/${w}px-${c.foto.split('/').pop()}`;
