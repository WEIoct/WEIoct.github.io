// Layered, seeded ink wash. Coordinates are in a 1440 x 650 print.
export function landscape(canvas){
 const c=canvas.getContext('2d')
 canvas.width=2880;canvas.height=1300;c.scale(2,2)
 let seed=1729
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const noise=Array.from({length:8192},()=>rand()-.5)
 function rough(x){
  let y=0
  for(let i=1;i<100;i*=2){
   const a=x/i,b=Math.floor(a),f=a-b
   y+=(noise[b%8192]*(1-f)+noise[(b+1)%8192]*f)*Math.pow(i,.83)
  }
  return y
 }
 c.fillStyle='#d86040';c.beginPath();c.arc(1030,143,57,0,7);c.fill()
 const layers=[
 [[400,500],[744,356],[850,316],[955,232],[1000,254],[1125,170],[1190,242],[1360,142],[1440,150]],
 [[310,620],[740,450],[870,367],[1000,328],[1110,260],[1150,269],[1270,130],[1320,186],[1360,203],[1440,286]],
 [[290,610],[690,490],[825,398],[915,412],[1010,340],[1120,421],[1290,333],[1440,300]],
 [[200,640],[650,555],[860,470],[1000,502],[1210,412],[1440,312]],
 [[0,655],[470,615],[660,560],[780,534],[1010,592],[1210,505],[1440,405]],
 [[0,690],[580,660],[900,625],[1170,548],[1440,455]]]
 layers.forEach((pts,l)=>{
  let k=1
  const tone=['#859d96','#52786f','#466f68','#305950','#214942','#102f29'][l]
  c.fillStyle=tone
  for(let x=pts[0][0];x<1440;x+=.5){
   if(x>pts[k][0])k++
   const [a,b]=pts[k-1],[d,e]=pts[k]
   const y=b+(e-b)*(x-a)/(d-a)+rough(x+875*l)*[.85,1,.65,.4,.28,.18][l]
   const fade=Math.min(1,Math.max(0,(x-490)/420)+(y-540)/300*(y>540))
   const h=[140,240,175,186,145,350][l]
   for(let t=0;t<h&&t+y<650;t+=1){
    const ridge=rough(x+t*.67+980*l)+.45*rough(x-t*.45)
    const shade=l<3?.63+.42*Math.sin(x/48+t/72)+ridge/40:1
    c.globalAlpha=fade*Math.max(0,Math.min(1,shade))*[.45,.9,.76,.81,.92,1][l]*Math.pow(1-t/h,l===5?.25:1.35)*(.55+rand()*.45)
    c.fillRect(x,y+t,.62,1.3)
   }
   if(l>=3&&rand()<.23){
    const size=(l-2)**2*(.7+rand()*3.8)
    c.globalAlpha=fade*(.5+rand()*.45)
    c.fillRect(x,y-size,.55,size+2)
    for(let j=0;j<size*2;j++)c.fillRect(x+(rand()-.5)*j*.14,y-size+j*.52,rand()*1.6,.9)
   }
  }
 })
 const data=c.getImageData(0,0,2880,1300),v=data.data
 for(let i=3;i<v.length;i+=4)if(v[i])v[i]+=90*(rand()-.5)
 c.putImageData(data,0,0)
}
