export function hex2rgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255)}
const lin=c=>c<=0.03928?c/12.92:((c+0.055)/1.055)**2.4;
export function lum(h){const [r,g,b]=hex2rgb(h).map(lin);return 0.2126*r+0.7152*g+0.0722*b}
export function cr(a,b){const x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)}
