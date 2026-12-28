/* Hand-built pixel scenery. All drawing takes place once per scene change. */
const Art = (() => {
  'use strict';
  const ink='#233651', dark='#215665', brown='#744e40';
  let c, w, h, seed;
  const rng = n => ((seed=seed*16807%2147483647)/2147483647*n)|0;
  function use(el,width,height,initial=27){
    el.width=w=width;el.height=h=height;
    c=el.getContext('2d',{willReadFrequently: el.id==='tiles'});
    c.imageSmoothingEnabled=false;seed=initial;
  }
  function box(x,y,a,b,f){c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))}
  const dot=(x,y,f)=>box(x,y,1,1,f);
  function oval(x,y,a,b,f){
    for(let j=-b;j<=b;j++){
      const line=Math.round(a*Math.sqrt(1-(j/(b+.35))**2));
      box(x-line,y+j,line*2+1,1,f);
    }
  }
  function oct(x,y,a,b,r,f){
    box(x+r,y,a-2*r,b,f);box(x,y+r,a,b-2*r,f);
    for(let i=1;i<r;i++) box(x+r-i,y+i,a-2*r+i*2,b-i*2,f);
  }
  function line(x,y,x2,y2,f,n=1){
    let l=Math.max(Math.abs(x2-x),Math.abs(y2-y),1);
    for(let i=0;i<=l;i++)box(x+(x2-x)*i/l,y+(y2-y)*i/l,n,n,f)
  }
  function flower(x,y,t=0,k=1){
    const [a,b]=[['#fffef0','#f29027'],['#ff85a0','#fff4a7'],['#fff168','#f28c29'],['#d9b9ff','#fffadd']][t];
    box(x,y,k,5*k,'#268158');box(x-2*k,y+3*k,2*k,k,'#41974a');box(x+k,y+2*k,2*k,k,'#268158');
    box(x-k,y-k,3*k,3*k,a);box(x-2*k,y,k*5,k,a);box(x,y-k*2,k,k*5,a);box(x,y,k,k,b);
  }
  function grass(x,y,k=1){
    const f=rng(3)?'#84be70':'#bee392';
    box(x-k,y,4*k,k,f);box(x,y-2*k,k,2*k,f);box(x+2*k,y-k,k,k,f);
    box(x-k,y-k,k,k,'#def37d');
  }
  function fence(x,y,n){
    for(const j of [3,9]){
      box(x,y+j,n,4,brown);box(x,y+j,n,3,'#df9864');box(x,y+j,n,1,'#ffe0a0')
    }
    for(let i=0;i<n;i+=11){
      oct(x+i,y,6,16,2,brown);box(x+i+1,y+1,4,13,'#f9c482');box(x+i+1,y+1,2,13,'#ffe3a3');
      dot(x+i+3,y+4,brown);dot(x+i+3,y+11,brown)
    }
  }
  const leafPal=[['#356559','#479569','#6bb575','#9ed679','#d1ed95'],['#3f6863','#45977f','#61b487','#89ce80','#b3e58f'],['#446961','#569a6b','#88bf6b','#bedb7c','#e2eea1']];
  function bush(x,y,r,t=0){
    const p=leafPal[t],sp=[[0,-.7,.7],[-.55,-.32,.5],[.54,-.28,.51],[-.05,-.2,.65]];
    for(let i=0;i<4;i++){
      for(const [a,b,v] of sp){
        const radius=Math.max(1,Math.round(v*r-i*.08*r));
        oval(x+r*a-i*.042*r,y+b*r-i*.08*r,radius,radius,p[i]);
      }
    }
    for(let j=0;j<r*1.55;j++){
      const dx=rng(r*1.65)-r*.85,dy=rng(r*.84)-r*1.06;
      if(Math.abs(dx)>r*.48&&dy<-r*.69)continue;
      let f=dy< -r*.65?p[4]:p[2+rng(2)];
      box(x+dx,y+dy,1+rng(3),2,f);dot(x+dx+2,y+dy-1,f)
    }
  }
  function tree(x,y,k=1,t=0,fruit=false){
    oval(x,y,10*k,3*k,'#70b35b');box(x-3*k,y-16*k,7*k,17*k,brown);
    box(x-2*k,y-11*k,4*k,11*k,'#aa6044');box(x-2*k,y-11*k,k,10*k,'#d58950');
    line(x,y-7*k,x+6*k,y-12*k,brown,k*2);
    box(x-4*k,y-1,9*k,2,brown);bush(x,y-13*k,13*k,t);
    if(fruit)for(let [i,j] of [[-6,-18],[6,-16],[0,-23]]){
      oval(x+i*k,y+j*k,2*k,2*k,'#bc493d');oval(x+i*k,y+j*k-1,k,k,'#ff7851');box(x+i*k-1,y+j*k-k,k,k,'#ffe67c')
    }
  }
  function pane(x,y,k){
    box(x-1,y-1,6*k+2,7*k+2,brown);box(x,y,6*k,7*k,'#47789b');box(x+k,y+k,4*k,5*k,'#89daeb');
    box(x+k,y+k,2*k,k,'#edffff');box(x+3*k,y,1,7*k,'#ffebba');box(x,y+3*k,6*k,1,'#ffebba');box(x-1,y+7*k,6*k+2,k,'#c37a4e')
  }
  function roof(x,y,a,r,p){
    for(let j=0;j<r;j++){
      let d=Math.floor(j*.85);
      box(x-a-d,y+j,a*2+2*d+1,1,brown);
      if(j>1&&j<r-2){
        box(x-a-d+2,y+j,a*2+2*d-3,1,p[j%4==0?0:1]);
        box(x-a-d+2,y+j,2,1,p[2]);box(x+a+d-3,y+j,2,1,p[0]);
        if(j%4>0)for(let i=-a-d+5;i<a+d-4;i+=7)dot(x+i+Math.floor(j/4)%2*3,y+j,p[0]);
      }
    }
    box(x-a-1,y+1,a*2+3,1,p[2]);
  }
  const red=['#c84b3e','#f18c68','#ffb966'],blue=['#a85440','#ec8464','#ffbe98'];
  function house(x,y,k=1,p=red){
    c.save();c.translate(Math.round(x),Math.round(y));c.scale(k,k);
    box(-17,-20,35,21,brown);box(-16,-20,33,18,'#ffdf9c');box(-16,-17,33,2,'#e4ac65');
    box(-15,-14,28,11,'#ffedba');box(7,-30,5,10,brown);box(8,-30,3,7,'#efb680');box(6,-31,7,3,brown);
    roof(0,-30,10,13,p);
    pane(-13,-13,1);pane(8,-13,1);oct(-4,-13,9,14,2,brown);oct(-3,-12,7,12,2,'#a86444');
    box(-2,-10,5,3,'#ffa864');box(1,-6,2,2,'#ffe57b');box(-6,0,13,2,'#b3805c');
    box(-5,0,11,1,'#ffe9a3');c.restore()
  }
  function windmill(x,y){
    for(let j=0;j<43;j++){
      const r=8+Math.floor(j/7);box(x-r,y-43+j,2*r+1,1,brown);
      box(x-r+2,y-43+j,2*r-3,1,'#ffefbc');box(x+r-6,y-43+j,5,1,'#e2a776')
    }
    roof(x,y-52,2,13,red);pane(x-3,y-25,1);oct(x-4,y-11,9,11,2,brown);
    oct(x-3,y-10,7,10,2,'#b66445');
    for(let j=0;j<4;j++){
      c.save();c.translate(x,y-38);c.rotate(j*Math.PI/2);
      for(let i=0;i<26;i++){
        let d=Math.round(i*.48);
        box(d,-i,i<7?2:8,2,brown);
        if(i>7&&i<25)box(d+2,-i,5,1,i%6?'#fff7d9':'#eeb874')
      }
      c.restore()
    }
    oval(x,y-38,4,4,brown);oval(x,y-38,2,2,'#ffcb71')
  }
  function school(x,y){
    box(x-51,y-41,103,42,brown);box(x-50,y-38,101,36,'#f5c081');
    box(x-49,y-34,99,31,'#ffe5a2');box(x-51,y-20,103,2,'#b47655');
    roof(x,y-46,47,10,blue);
    for(const side of [-1,1])for(let i=0;i<3;i++)for(let j=0;j<2;j++)
      pane(x+side*(21+12*i)-3,y-31+j*15,1);
    box(x-15,y-47,31,48,brown);box(x-14,y-47,29,45,'#efa367');
    box(x-11,y-46,23,43,'#ffefc3');roof(x,y-58,8,15,red);
    oval(x,y-33,8,8,brown);oval(x,y-33,6,6,'#fffde1');box(x,y-37,1,5,ink);box(x,y-33,4,1,ink);
    box(x-9,y-18,19,18,brown);box(x-7,y-16,15,15,'#4692a7');
    box(x-6,y-15,13,8,'#98e2ec');box(x,y-17,1,17,brown);box(x-12,y,25,3,'#a87551');box(x-12,y,25,1,'#fff2b8')
  }
  function bench(x,y){
    box(x-9,y-6,3,7,brown);box(x+7,y-6,3,7,brown);
    for(let j=0;j<3;j++){box(x-11,y-13+4*j,23,4,brown);box(x-10,y-12+4*j,21,2,'#eb9250');box(x-10,y-12+4*j,21,1,'#ffd48c')}
  }
  function pond(x,y){
    for(let [a,b,f] of [[28,17,'#549d64'],[27,16,'#e6d698'],[24,14,'#377fad'],[23,12,'#55c4e2'],[22,10,'#66def4']])oval(x,y,a,b,f);
    for(let i=0;i<11;i++)box(x-17+rng(30),y-7+rng(16),2+rng(4),1,'#bffaff');
    oval(x-7,y+5,4,2,'#49ae63');oval(x+11,y-4,5,2,'#339960');flower(x+12,y-8,1)
  }
  function plot(el,zone,obstacles,cloudPos) {
    use(el,312,192,701+zone*125);
    box(0,0,w,h,['#badd8c','#aadd8c','#c6df96'][zone]);
    for(let i=0;i<1100;i++)box(rng(w),rng(h),rng(4)+1,1,i%3?'#c8e69c':'#99cc7c');
    for(let i=0;i<180;i++)grass(rng(w),rng(h));
    const path=(x,y,a,l)=>{
      for(let [margin,f] of [[2,'#abc978'],[1,'#e1bd86'],[0,'#ffdfac']])oct(x-margin,y-margin,a+margin*2,l+margin*2,3,f)
    }
    path(141,18,30,180);path(47,73,215,23);path(47,83,24,66);path(241,79,23,62);path(48,121,216,22);
    const d=c.getImageData(0,0,w,h).data;
    for(let i=0;i<1300;i++){
      let x=rng(w),y=rng(h);
      if(d[(y*w+x)*4+1]===223)box(x,y,1+rng(4),1,i%3?'#efc791':'#ffefce')
    }
    for(let i=0;i<326;i+=8)bush(i,24,8+rng(7),rng(3));
    fence(0,32,124);fence(187,32,122);
    for(let j=0;j<2;j++){
      const x=j?301:10;
      for(let i=3;i<9;i++)bush(x,i*24,13+rng(6),i%2);
      tree(x,59,1,1);tree(x,120,1,2,true);tree(x,173,1,0,true);
      for(let i=0;i<8;i++)bush(i*15+j*205,192,10+rng(5),i%3);
    }
    if(zone===0){school(156,62);house(246,47,1,red);tree(48,52,2,2,true)}
    if(zone===1){windmill(156,58);tree(62,54,2,0);tree(248,58,2,1,true)}
    if(zone===2){house(156,62,2,red);tree(235,51,2,2,true);house(59,51,1,blue)}
    for(let x of [30,84,219,279])bush(x,52,7,x%3);
    for(let [x,y] of obstacles){
      const a=24*x+12,b=24*y+12;
      if(x===3&&y===4&&zone===1){pond(a+10,b-1);continue}
      if(x===4&&y===4&&zone===1)continue;
      if((x+y)%3===0)tree(a,b+10,1,zone,true);
      else if(x%2)bench(a,b+5);
      else{bush(a,b+5,10,zone);flower(a-3,b-1,zone);flower(a+5,b-2,2)}
    }
    for(let x of [33,82,102,185,214,275])for(let y of [67,152,173]){
      if(rng(3))flower(x+rng(6),y+rng(6),rng(4));
    }
    if(cloudPos){
      let [x,y]=cloudPos;x=x*24+12;y=y*24+12;
      for(let [dx,dy,r] of [[-6,-6,5],[2,-10,6],[7,-4,4],[0,0,6],[-5,5,3]]){
        oval(x+dx,y+dy,r,r,'#7b809a');oval(x+dx,y+dy-1,r-1,r-1,'#c9c7d7')
      }
      oct(x-6,y+1,13,13,3,'#fffcef');line(x-3,y+4,x+3,y+10,'#a14a52',2);line(x+3,y+4,x-3,y+10,'#a14a52',2)
    }
  }
  return {plot};
})();
