import {h,render} from './preact.js'
import {research,papers,projects,email} from './content.js'
import {landscape} from './landscape.js'
const a=(href,text,cls)=>h('a',{href,class:cls},text)
const p=(...parts)=>h('p',{},...parts)
const cv='Wei-Wang-CV.pdf', gh='https://github.com/WEIoct'
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i))
function illustration(n){
 const ink='#1c514a',red='#c64e30',pale='#e8eee8'
 const path=(d,stroke=ink,w=1.5,extra={})=>h('path',{d,stroke,'stroke-width':w,fill:'none',...extra})
 const dot=(cx,cy,r,fill=ink)=>h('circle',{cx,cy,r,fill})
 const ring=(cx,cy,r,stroke=ink)=>h('circle',{cx,cy,r,stroke,fill:'none'})
 const art=[
 ()=>[path('M46 104 Q84 14 144 72 T260 49',red,2,{'stroke-dasharray':'5 5'}),path('M40 105 L124 40 L142 115 Z','none',0,{fill:'#c2d6cd'}),dot(46,104,17),dot(46,104,9,pale),path('M44 99 L52 103 L46 109 Z',ink,2),...repeat(3,i=>h('g',{transform:'translate('+(120+58*i)+' '+[54,88,50][i]+')',opacity:.4+i*.3},dot(0,-13,6,red),path('M0 -4 L0 10 M-10 4 L0 -2 L9 3 M-8 24 L0 10 L8 24',red,4))),path('M146 14v52h19V14Z M202 94v44h19V94Z',ink,1,{fill:'#78968a'})],
 ()=>repeat(5,i=>{const x=i*51+45,k=Math.cos(i*1.4)*17;return h('g',{transform:'translate('+x+' 78)',opacity:.35+i*.16},ring(1,-39,7),path('M0 -30L-3 2 M-3 2l'+k+' 19L'+k+' 47 M-3 2l'+(-k)+' 20L'+(-k-6)+' 47 M0 -24l'+(-k)+' 16l-7 8 M0 -24l'+k+' 17l8 6',ink,3),dot(-3,2,4,red),dot(0,-24,4,red))}),
 ()=>[...repeat(9,i=>[path('M'+(22+16*i)+' '+(84-7*i)+'l128 56 M'+(22+16*i)+' '+(84+7*i)+'l128 -56','#adc4bb',.8)]),path('M60 59l36 -16 36 16v43l-36 16-36-16Z',ink,1.6,{fill:pale}),path('M60 59l36 16 36-16M96 75v43'),dot(182,70,33,red),...repeat(5,i=>h('ellipse',{cx:182,cy:70,rx:6+i*6.5,ry:33,stroke:pale,fill:'none'})),path('M149 70h66',pale)],
 ()=>[...repeat(13,i=>path('M28 '+(27+i*8)+'L96 '+(21+i*9)+' 150 75 204 '+(129-i*9)+' 272 '+(123-i*8),i%3?ink:red,1)),...[96,204].map(cx=>h('ellipse',{cx,cy:75,rx:10,ry:61,stroke:ink,fill:'#a5c8bd',opacity:.68})),dot(150,75,5,red)],
 ()=>[dot(217,41,22,red),...repeat(14,i=>path('M0 '+(40+i*6)+' Q62 '+(4+i*5)+' 110 '+(36+i*2)+'T300 '+(40+i*6),ink,1)),...repeat(25,i=>path('M'+(92+i*3)+' 39 q10 8 8 30 t'+(i-18)+' 86',i%3?'#fcfaf2':'#80a79d',3))],
 ()=>[...repeat(4,i=>ring(164,80,17+i*19,'#9db7ac')),dot(164,80,22),dot(92,36,9),dot(215,109,11),path('M12 128C155 96 87 -25 207 33S204 144 278 71',red,2,{'stroke-dasharray':'4 4'}),path('M268 70l18 -8 -6 18 -3 -8Z',red,2,{fill:red})],
 ()=>repeat(55,i=>{const v=7+Math.abs(46*Math.sin(i/4)*Math.cos(i/9));return path('M'+(15+5*i)+' '+(75-v)+'v'+2*v,i%9<3?red:ink,2.8)}),
 ()=>repeat(21,i=>path('M15 '+(90+i*2)+' C97 '+(-130+i*9)+' 180 '+(270-i*7)+' 285 '+(28+i*3),i%5?ink:red,1.3))
 ]
 return h('svg',{viewBox:'0 0 300 150','aria-hidden':'true'},art[n]())
}
function entries(items,offset){
 return items.map(([title,meta,desc,label,url],i)=>h('article',{},illustration(i+offset),h('div',{},h('small',{},meta),h('h3',{},title),p(desc),url&&a(url,label))))
}
function section(id,title,children){return h('section',{id},h('h2',{},title),h('div',{class:id},children))}
render([
 h('header',{id:'top'},h('nav',{},a('#top','WW','mark'),...['Research','Publications','Projects','About'].map(s=>a('#'+s.toLowerCase(),s)),a(cv,'CV','cv'))),
 h('div',{class:'hero'},h('canvas',{'aria-hidden':true}),h('div',{class:'wrap'},
 h('div',{class:'intro'},h('small',{},'Zürich, Switzerland'),h('h1',{},'Wei Wang'),
 p('I’m finishing my master’s in Robotics, Systems and Control at ETH Zürich. My interests span embodied AI, robot learning and human motion.'),
 p('For my master’s thesis at ',h('b',{},'Disney Research Zürich'),', I studied how robots can follow a person through a crowd. Before ETH, I worked on computational imaging and 3D scene generation at National Taiwan University.'),
 p('I’m looking for research and engineering internships in embodied AI and robotics.'),
 h('div',{class:'links'},a('mailto:'+email,'Email'),a(cv,'CV (PDF)'),a(gh,'GitHub'))),
 h('img',{src:'wei-wang.webp',alt:'Wei Wang',width:298,height:298,style:{aspectRatio:'1 / 1',objectFit:'cover',objectPosition:'56% center'}}))),
 section('research','Selected research',entries(research,0)),
 section('publications','Publications',papers.map(([title,authors,venue,label,url])=>h('article',{},h('h3',{},title),p('Yu-Hsiang Huang*, ',h('b',{},'Wei Wang*'),authors),p(venue),a(url,label)) ).concat(h('small',{},'* Equal contribution'))),
 section('projects','Selected projects',entries(projects,4)),
 section('about','Background',[
 ['Education','ETH Zürich · MSc in Robotics, Systems and Control, 2024–present','National Taiwan University · BSc in Electrical Engineering, 2020–2024'],
 ['Industry','Disney Research Zürich · Master’s thesis in robotics','TSMC · Summer intern, 2022. I automated failure analysis, reducing processing time by 90%. My project placed second in the intern competition.'],
 ['Teaching','National Taiwan University · Teaching assistant for Signals and Systems'],
 ['Beyond research','I enjoy baking, knitting, photography and playing guitar.']
 ].map(([title,...lines])=>h('article',{},h('h3',{},title),h('div',{},lines.map(t=>p(t)))))),
 h('footer',{},h('div',{class:'wrap'},a('mailto:'+email,email),a(gh,'GitHub'),a('#top','Back to top')))
],document.querySelector('main'))
landscape(document.querySelector('canvas'))
