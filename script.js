const NS="http://www.w3.org/2000/svg",$=id=>document.getElementById(id);
const SIZES=[[16,"favicon"],[32,"favicon"],[64,""],[128,""],[180,"apple"],[256,""],[512,"app icon"],[1024,"hi-res"]];
function preset(n){const S=400/n,o=(n-4)/2,d={};
 [[1,1,.3],[2,1,.22],[2,2,.34],[1,2,.2]].forEach(([c,r,f])=>d[(c+o)+","+(r+o)]=Math.round(f*S));return d}
function def(n=4){const d=preset(n);return{n,d,active:Object.keys(d)[2],base:Math.round(.3*400/n),reach:5,smooth:6,cd:"#6ea8ff",bgOn:false,cb:"#111111",size:512}}
let st=def();
const SZ=()=>400/st.n,pos=k=>{const [c,r]=k.split(",").map(Number),s=SZ();return[(c+.5)*s,(r+.5)*s]};
function el(t,a,p){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e}
const f=v=>+v.toFixed(2);
function bridge(c1,r1,c2,r2){
 const reach=st.reach/10*SZ(),v=st.smooth/10,H=Math.PI/2;
 const dx=c2[0]-c1[0],dy=c2[1]-c1[1],d=Math.hypot(dx,dy);
 if(reach<=0||d>r1+r2+reach||d<=Math.abs(r1-r2))return"";
 const cl=x=>Math.max(-1,Math.min(1,x));
 let u1=0,u2=0;
 if(d<r1+r2){u1=Math.acos(cl((r1*r1+d*d-r2*r2)/(2*r1*d)));u2=Math.acos(cl((r2*r2+d*d-r1*r1)/(2*r2*d)))}
 const a=Math.atan2(dy,dx),ms=Math.acos(cl((r1-r2)/d));
 const a1a=a+u1+(ms-u1)*v,a1b=a-u1-(ms-u1)*v,a2a=a+Math.PI-u2-(Math.PI-u2-ms)*v,a2b=a-Math.PI+u2+(Math.PI-u2-ms)*v;
 const P=(c,r,t)=>[c[0]+r*Math.cos(t),c[1]+r*Math.sin(t)],V=(p,t,l)=>[p[0]+l*Math.cos(t),p[1]+l*Math.sin(t)];
 const p1a=P(c1,r1,a1a),p1b=P(c1,r1,a1b),p2a=P(c2,r2,a2a),p2b=P(c2,r2,a2b);
 let k=Math.min(v*2.4,Math.hypot(p1a[0]-p2a[0],p1a[1]-p2a[1])/(r1+r2));
 k*=Math.min(1,d*2/(r1+r2));const q1=r1*k,q2=r2*k;
 const s=p=>f(p[0])+" "+f(p[1]);
 return"M"+s(p1a)+"C"+s(V(p1a,a1a-H,q1))+" "+s(V(p2a,a2a+H,q2))+" "+s(p2a)+"L"+s(p2b)+"C"+s(V(p2b,a2b-H,q2))+" "+s(V(p1b,a1b+H,q1))+" "+s(p1b)+"Z";
}
function artwork(parent){
 const g=el("g",{fill:st.cd},parent),ks=Object.keys(st.d);
 for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){
  const d=bridge(pos(ks[i]),st.d[ks[i]],pos(ks[j]),st.d[ks[j]]);if(d)el("path",{d},g)}
 ks.forEach(k=>{const [x,y]=pos(k);el("circle",{cx:f(x),cy:f(y),r:st.d[k]},g)});
}
function render(){
 const s=SZ(),g=$("grid");g.innerHTML="";
 for(let i=0;i<st.n;i++){const v=(i+.5)*s;
  el("line",{x1:s/2,y1:v,x2:400-s/2,y2:v,stroke:"var(--grid)","stroke-width":1},g);
  el("line",{x1:v,y1:s/2,x2:v,y2:400-s/2,stroke:"var(--grid)","stroke-width":1},g)}
 $("bgr").setAttribute("fill",st.bgOn?st.cb:"none");
 const a=$("art");a.innerHTML="";artwork(a);
 const h=$("hits");h.innerHTML="";
 for(let r=0;r<st.n;r++)for(let c=0;c<st.n;c++){
  const k=c+","+r,[x,y]=pos(k),on=k in st.d;
  if(k==st.active&&on)el("circle",{cx:x,cy:y,r:st.d[k]+4,fill:"none",stroke:"var(--acc)","stroke-width":1.5,"stroke-dasharray":"4 3"},h);
  el("circle",{cx:x,cy:y,r:on?3.5:2.5,fill:on?"var(--canvas)":"var(--mute)",stroke:on?"var(--acc)":"none","stroke-width":1.5},h);
  el("circle",{cx:x,cy:y,r:s/2-1,fill:"transparent",style:"cursor:pointer"},h).onclick=()=>{
   if(!on){st.d[k]=st.base;st.active=k}
   else if(st.active!=k)st.active=k;
   else{delete st.d[k];const ks=Object.keys(st.d);st.active=ks.length?ks[ks.length-1]:null}
   render()}}
 const has=st.active in st.d;
 $("ds").max=Math.round(s*.9);$("ds").disabled=!has;
 $("dsL").textContent=has?"Selected dot size":"Selected dot size (pick a dot)";
 $("ds").value=has?st.d[st.active]:st.base;$("dsO").textContent=$("ds").value;
 $("reach").value=st.reach;$("smooth").value=st.smooth;$("reachO").textContent=st.reach;$("smoothO").textContent=st.smooth;
 $("cd").value=st.cd;$("cb").value=st.cb;
 $("bgB").classList.toggle("on",st.bgOn);$("bgB").textContent=st.bgOn?"On":"None";
 document.querySelectorAll("#sizes button").forEach(b=>b.classList.toggle("on",+b.dataset.s==st.size));
 document.querySelectorAll("#grids button").forEach(b=>b.classList.toggle("on",+b.dataset.n==st.n));
}
function svgString(px){
 const s=document.createElementNS(NS,"svg");
 s.setAttribute("xmlns",NS);s.setAttribute("viewBox","0 0 400 400");s.setAttribute("width",px);s.setAttribute("height",px);
 if(st.bgOn)el("rect",{width:400,height:400,fill:st.cb},s);
 artwork(s);return new XMLSerializer().serializeToString(s);
}
function save(blob,name){const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}
$("svgB").onclick=()=>save(new Blob([svgString(st.size)],{type:"image/svg+xml"}),"logoo.svg");
$("pngB").onclick=()=>{
 const img=new Image();
 img.onload=()=>{const c=document.createElement("canvas");c.width=c.height=st.size;c.getContext("2d").drawImage(img,0,0,st.size,st.size);c.toBlob(b=>save(b,"logoo-"+st.size+".png"))};
 img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svgString(st.size))};
SIZES.forEach(([s,l])=>{const b=document.createElement("button");b.dataset.s=s;b.innerHTML=s+(l?"<small>"+l+"</small>":"");b.onclick=()=>{st.size=s;render()};$("sizes").appendChild(b)});
[4,6,8].forEach(n=>{const b=document.createElement("button");b.dataset.n=n;b.textContent=n+"×"+n;
 b.onclick=()=>{const keep={size:st.size,cd:st.cd,bgOn:st.bgOn,cb:st.cb,reach:st.reach,smooth:st.smooth};st=Object.assign(def(n),keep);render()};$("grids").appendChild(b)});
const bind=(id,k,num)=>$(id).oninput=e=>{st[k]=num?+e.target.value:e.target.value;render()};
bind("reach","reach",1);bind("smooth","smooth",1);bind("cd","cd");bind("cb","cb");
$("ds").oninput=e=>{if(st.active in st.d){st.d[st.active]=+e.target.value;st.base=+e.target.value;render()}};
$("allB").onclick=()=>{const v=+$("ds").value;for(const k in st.d)st.d[k]=v;st.base=v;render()};
$("bgB").onclick=()=>{st.bgOn=!st.bgOn;render()};
$("clear").onclick=()=>{st.d={};st.active=null;render()};
$("reset").onclick=()=>{st=def();render()};
function theme(t){document.documentElement.dataset.theme=t;$("theme").textContent=t=="dark"?"☀ Light":"☾ Dark";try{localStorage.setItem("lc-theme",t)}catch(e){}}
$("theme").onclick=()=>theme(document.documentElement.dataset.theme=="dark"?"light":"dark");
try{const t=localStorage.getItem("lc-theme");if(t)theme(t)}catch(e){}
render();
