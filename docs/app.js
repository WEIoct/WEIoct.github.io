import {h as createElement,render} from './preact.js'
import {email,research,papers,projects} from './content.js?v=230b9b3cba350837'
function h(tag,props,...children){
   return createElement(tag,props,...children.map(child=>Array.isArray(child?.styledParts)?child.styledParts.map(([text,style])=>style?createElement('span',{style},text):text):child))
  }
  const a=(href,text,cls)=>h('a',{href,class:cls},text)
const p=(...parts)=>h('p',{},...parts)
const cv='Wei-Wang-CV.pdf', gh='https://github.com/WEIoct'
const media = {
  0: ['seljalandsfoss.webp','Sunlight through the waterfall, seen from a cave lined with green crystals',2048,1536],
  1: ['friendpass.jpg','FriendPass map of example rides with group availability at Zürich HB',840,630],
  2: ['vr-demo.jpg','A player wearing a VR headset during the live rhythm game demo, with the game mirrored on a laptop',1440,1920],
  3: ['light-dance.jpg','Performers outlined in colored lights on the NTUEE Light Dance stage',480,360]
}
function viewRender(i){
 if(i===2){
  const dialog=document.getElementById('game-view')
  const video=dialog.querySelector('video')
  dialog.showModal()
  video.currentTime=0
  video.play().catch(()=>video.focus())
  return
 }
 const dialog=document.getElementById('render-view')
 const image=dialog.querySelector('img')
 image.src=media[i][0]
 image.alt=media[i][1]
 dialog.setAttribute('aria-label',image.alt)
 dialog.showModal()
}
function entries(items){
 return items.map(([title,meta,desc,label,url],i)=>{
   const asset=items===projects && media[i]
   let picture=null
   if(asset){
    const [src,alt,width,height]=asset
    const image=h('img',{src,alt,width,height,loading:'lazy'})
    const action=i===2||i===3?h('span',{class:'media-action'},i===2?'Play demo':label):null
    picture=i!==3?h('button',{type:'button',class:i===2?'picture vr':'picture',onClick:()=>viewRender(i),'aria-label':(i===2?'Play demo of ':'Enlarge ')+(title.text??title)},image,action)
                 :h('a',{class:'picture',href:url,'aria-label':'Watch the NTUEE Light Dance performance'},image,action)
   }
   return h('article',{class:asset?'featured':''},picture,h('div',{},h('small',{},meta),h('h3',{},title),p(desc),url&&!(asset&&i===3)&&a(url,label)))
 })
}
function section(id,title,children){return h('section',{id},h('h2',{},title),h('div',{class:id},children))}
render([
 h('header',{id:'top'},h('nav',{},...['Research','Publications','Projects','About'].map(s=>a('#'+s.toLowerCase(),s)),a(cv,'CV','cv'))),
 h('div',{class:'hero'},h('div',{class:'wrap'},
 h('div',{class:'intro'},h('h1',{},"Wei Wang"),
 p({"styledParts":[["I’m a master’s student in ",null],["Robotics, Systems and Control",{"fontWeight":"600"}],[" at ",null],["ETH Zürich",{"fontWeight":"600"}],[". Before coming to Zürich, I earned my bachelor’s degree in ",null],["Electrical Engineering",{"fontWeight":"600"}],[" from ",null],["National Taiwan University",{"fontWeight":"600"}],[".",null]],"text":"I’m a master’s student in Robotics, Systems and Control at ETH Zürich. Before coming to Zürich, I earned my bachelor’s degree in Electrical Engineering from National Taiwan University."}),
 p({"styledParts":[["My research interests span ",null],["embodied AI",{"fontWeight":"600"}],[", ",null],["human-robot interaction, robot learning, and computer vision",{"fontWeight":"600"}],[".",null]],"text":"My research interests span embodied AI, human-robot interaction, robot learning, and computer vision."}),
 h('div',{class:'links'},a('mailto:'+email,'Email'),a(cv,'CV (PDF)'),a(gh,'GitHub'))),
 h('img',{src:'wei-wang.webp',alt:"Wei Wang",width:298,height:298,style:{aspectRatio:'1 / 1',objectFit:'cover',objectPosition:'56% center'}}))),
 section('research','Research',entries(research)),
 section('publications','Publications',papers.map(([title,authors,venue,label,url])=>h('article',{},h('h3',{},title),p('Yu-Hsiang Huang*, ',h('b',{},'Wei Wang*'),authors),p(venue),a(url,label)) ).concat(h('small',{},'* Equal contribution'))),
 section('projects','Selected Projects',entries(projects)),
 section('about','Background',[
 ["Education","ETH Zürich · MSc in Robotics, Systems and Control · 2024–present","National Taiwan University · BSc in Electrical Engineering · 2020–2024"],
 ["Industry","Taiwan Semiconductor Manufacturing Company (TSMC) · Summer Intern · 2022"],
 ["Teaching","National Taiwan University · Teaching Assistant, Signals and Systems"],
 ["Beyond Engineering","I enjoy baking, knitting, singing and playing the guitar."]
 ].map(([title,...lines])=>h('article',{},h('h3',{},title),h('div',{},lines.map(t=>p(t)))))),
 h('dialog',{id:'render-view','aria-label':'Seljalandsfoss rendering',onClick:e=>{if(e.target===e.currentTarget)e.currentTarget.close()}},
 h('button',{type:'button',onClick:e=>e.currentTarget.closest('dialog').close()},'Close'),
 h('img',{src:media[0][0],alt:media[0][1]})),
 h('dialog',{id:'game-view','aria-label':'VR rhythm game live demo',
 onClick:e=>{if(e.target===e.currentTarget)e.currentTarget.close()},
 onClose:e=>{const v=e.currentTarget.querySelector('video');v.pause();v.currentTime=0}},
 h('button',{type:'button',onClick:e=>e.currentTarget.closest('dialog').close()},'Close'),
 h('video',{src:'vr-demo.mp4',controls:true,playsInline:true,preload:'none',width:720,height:960,'aria-label':'Player wearing a VR headset with gameplay mirrored on the laptop'})),
 h('footer',{},h('div',{class:'wrap'},a('mailto:'+email,email),a('#top','Back to top')))
],document.querySelector('main'))
