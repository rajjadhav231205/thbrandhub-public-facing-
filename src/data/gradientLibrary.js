import { COLORS, GRADIENTS } from './colors.js';

const [cream,ink,yellow,tint,grey,line] = COLORS.map(c=>c.hex);
const presetPairs = [
  ['Sunrise', [cream,yellow], 'Choose Ink type for welcome messages and itinerary headers.'],
  ['Daylight', [yellow,tint,cream], 'Keep the Yellow edge near the image and set the headline on Cream.'],
  ['After hours', [ink,grey], 'Use Cream text for evening events and dark covers.'],
];

const presets = [90,180].flatMap(angle=>presetPairs.map(([name,colors,note])=>({
  id:name+'-'+angle,label:name+' · '+(angle===90?'Horizontal':'Vertical'),colors,note,
  css:'linear-gradient('+angle+'deg, '+colors.join(', ')+')'
})));

const heroes = [
  ['Mountain pass',[ink,grey,cream,yellow,tint], 'M-80 670 C440 740 480 210 1070 370 S1450 420 1700 -70', 'Set a short Cream headline in the upper left, above the ridge.'],
  ['Sand dunes',[tint,yellow,cream,line,yellow], 'dunes', 'Use Ink type across the open sky for destination covers.'],
  ['Switchback',[yellow,cream,grey,ink,yellow], 'M-80 800 C400 870 670 960 780 440 S1250 60 1700 250', 'Anchor Ink type on the left and keep the bend clear.'],
  ['High tide',[cream,line,ink,grey,tint], 'M-80 350 Q460 -70 820 420 T1700 470', 'Use a short Ink title at the top right. Keep supporting copy outside the artwork.'],
  ['Night train',[ink,grey,yellow,cream,ink], 'M-80 1020 C600 970 1290 410 1700 100', 'Keep Cream titles in the dark upper left. Let the diagonal lead to a photograph.'],
  ['First light',[yellow,tint,cream,yellow,cream], 'sun', 'Use Ink throughout for social announcements and welcome screens.'],
];

// Layer translucent, offset contours around a single travel-inspired curve.
function artwork(colors,path) {
  const [sky,haze,edge,mid,base]=colors;
  if(path==='sun'||path==='dunes') {
    const sun=path==='sun';
    const layers=Array.from({length:sun?16:7},(_,i)=>sun
      ? `<path transform="rotate(${-9*i} 1300 715)" fill="url(#silk)" d="M1300 715 Q520 270 1040 -980 L2050 -980 Q800 120 1300 715"/>`
      : `<path transform="translate(${-i*90} ${i*87})" fill="url(#silk)" d="M-100 560 C590 720 1000 -320 2500 180 V1600 H-100Z"/>`
    ).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1600 900" preserveAspectRatio="none">
      <defs><linearGradient id="silk" x2="${sun?1:0.12}" y2="${sun ? .25 : .34}">
        <stop stop-color="${cream}"/><stop offset=".3" stop-color="${tint}"/>
        <stop offset=".74" stop-color="${yellow}"/><stop offset="1" stop-color="${sun?cream:line}"/>
      </linearGradient></defs><rect width="1600" height="900" fill="${sky}"/>${layers}</svg>`;
  }
  const bands = [[-160,haze,90],[-55,edge,46],[0,mid,5],[48,edge,21],[150,base,64]];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1600 900" preserveAspectRatio="none">
    <defs>${bands.map(([,color,blur],i)=>`<filter id="b${i}" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="${blur}"/></filter>
      <linearGradient id="g${i}" x2="1" y2=".3"><stop stop-color="${color}"/><stop offset=".58" stop-color="${colors[(i+2)%5]}"/><stop offset="1" stop-color="${color}"/></linearGradient>`).join('')}</defs>
    <rect width="1600" height="900" fill="${sky}"/>
    ${bands.map(([dy],i)=>`<path transform="translate(0 ${dy})" fill="url(#g${i})" filter="url(#b${i})" d="${path} L2000 1500 H-400 Z"/>`).join('')}
  </svg>`;
}
export const svgURL = svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
const covers=heroes.map(([label,colors,path,note])=>{
  const svg=artwork(colors,path);
  return {id:'hero-'+label,label,colors,note,svg,css:'url("'+svgURL(svg)+'") center / 100% 100% no-repeat'};
});
const fills = [
  ['Chai break','15% 95%',[yellow,tint,cream]],
  ['Valley mist','50% 115%',[cream,line,grey]],
  ['Late checkout','95% 5%',[yellow,grey,ink]],
  ['Courtyard','50% 50%',[cream,tint,yellow]],
  ['Moonrise','50% 110%',[tint,grey,ink]],
  ['Paper trail','0% 0%',[line,cream,tint]]
].map(([label,origin,colors])=>({
  label,id:'fill-'+label,colors,css:'radial-gradient(ellipse at '+origin+', '+colors.join(', ')+')',
  note:colors.includes(grey)?'Use the changing light behind imagery. Place text on a separate solid surface.':'Use Ink for captions and headings across this warm background.'
}));

const pairs=GRADIENTS.map(g=>({
  ...g,css:'linear-gradient(135deg, '+g.colors.join(', ')+')',
  note:g.colors.every(c=>[ink,grey].includes(c))?'Use Cream text over the entire blend.':
    g.colors.some(c=>[ink,grey].includes(c))?'Keep copy on a solid panel beside this transition.':'Ink text stays readable from corner to corner.'
}));

export const collections = [
  ['Presets','Match the direction to the format. Horizontal blends suit banners, vertical blends suit stories.',presets],
  ['Hero gradients','Original artwork for covers and campaigns. Select a preview for placement guidance and full-size files.',covers],
  ['Backgrounds','Soft radial fills for presentation slides, social cards and quieter supporting areas.',fills],
  ['Colour pairs','All 30 original combinations at 135°. The first colour starts at the upper left.',pairs],
];
