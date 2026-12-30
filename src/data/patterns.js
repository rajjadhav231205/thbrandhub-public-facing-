// Original TH vectors. Keep the old shape keys for existing files and contour gradients.
const files=import.meta.glob('../motifs/*/*.svg',{query:'?raw',import:'default',eager:true});
const names={hello:'encounter',door:'waypoint',bend:'shared-route',ponytail:'detour',circle:'circle',bunk:'horizontal-capsule',strap:'vertical-capsule',someone:'quarter-disc',table:'half-disc',ripple:'open-arch',bag:'soft-corner','half-turn':'half-turn'};
const labels=['Two touching circles','Solid arch','Quarter-turn band','S-shaped band','Full disc','Horizontal pill','Upright pill','Quarter circle','Semicircle','Open doorway','Rounded corner','Half-circle band'];
export const motifs=Object.entries(names).map(([id,file],i)=>{
 const name=file[0].toUpperCase()+file.slice(1).replaceAll('-',' ');
 return {id,name,svg:files['../motifs/shapes/'+file+'.svg'],geo:labels[i],noun:name,role:labels[i],from:i<4?'Core motifs':'Supporting motifs'};
});
const vector=id=>files['../motifs/shapes/'+(names[id]||'encounter')+'.svg'].replace(/^.*?<svg[^>]*>|<\/svg>\s*$/gs,'');
export const designs=[
 ['the-gathering','The Gathering','A modular mosaic of arcs and discs.','Walls and posters'],
 ['arrivals','Arrivals','Alternating arches on cream.','Key cards and signs'],
 ['arrivals-after-hours','Arrivals / After Hours','Arches and capsules against ink.','Evening events'],
 ['social-rhythm','Social Rhythm','Circles and long horizontal bars.','Social posts and stationery'],
 ['crosspaths','Crosspaths','Interlocking quarter turns.','Wrap and textiles'],
 ['the-detour','The Detour','Continuous ribbons in cream and yellow.','Banners and posters'],
 ['side-by-side','Side by Side','Pairs of upright capsules.','Totes and curtains'],
 ['meeting-point','Meeting Point','Large arcs meet at the centre.','Murals and signage']
];
const tiles=designs.map(([id])=>files['../motifs/tiles/'+id+'.svg']);
export const isTile=p=>Number.isInteger(p.tile)&&!!tiles[p.tile];
export function source(p){
 if(isTile(p))return tiles[p.tile];
 const list=p.shapes?.length?p.shapes:['hello'];
 let body='<rect width="256" height="256" fill="#FAFAEF"/>';
 for(let i=0;i<16;i++){
   const x=i%4,y=i>>2,k=i+y+(p.seed||0);
   const angle=p.turn==='random'?90*((k*7+x*y)%4):p.turn==='alternate'?90*(k%2):p.turn==='centre'?90*Math.round(Math.atan2(1.5-y,1.5-x)*2/Math.PI):0;
   const art=vector(list[k%list.length]).replaceAll('#181818',(x+y)%2?'#FFE700':'#181818');
   body+='<g transform="translate('+64*x+' '+64*y+') scale(.5) rotate('+angle+' 64 64)">'+art+'</g>';
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">'+body+'</svg>';
}
