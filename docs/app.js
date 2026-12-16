import {h,render} from './preact.js'
import {sections,email} from './content.js'
import {landscape} from './landscape.js'
const link=(href,label,cls)=>h('a',{href,class:cls},label)
function row([title,meta,description,label,url]){
 const head=[h('strong',{},title),h('span',{},meta)]
 return description?h('details',{},h('summary',{},head),h('p',{},description,url&&link(url,label))):h('article',{},head)
}
render([
 h('header',{id:'top'},h('nav',{},link('#top','WW','mark'),...sections.map(([name])=>link('#'+name,name)),link('#contact','Contact','contact'))),
 h('div',{class:'hero'},h('canvas',{'aria-hidden':true}),h('div',{class:'wrap'},h('div',{class:'intro'},
 h('div',{class:'location'},'Zürich, Switzerland'),h('h1',{},'Wei Wang'),
 h('p',{},'I’m a master’s student in Robotics, Systems and Control at ETH Zürich. I study how robots perceive people and move alongside them.'),
 h('div',{class:'links'},link('mailto:'+email,'Email me'),h('button',{onclick:()=>window.print()},'Print CV'))))),
 ...sections.map(([name,items])=>h('section',{id:name},h('h2',{},name),h('div',{},items.map(row)))),
 h('footer',{id:'contact'},h('div',{class:'wrap'},h('h2',{},'Get in touch'),link('mailto:'+email,email),h('p',{},'Away from robotics, I enjoy baking, knitting and playing guitar.'),link('#top','Back to top')))
],document.querySelector('main'))
landscape(document.querySelector('canvas'))
let collapsed=[]
window.addEventListener('beforeprint',()=>{
 collapsed=Array.from(document.querySelectorAll('details:not([open])'))
 collapsed.forEach(item=>item.open=true)
})
window.addEventListener('afterprint',()=>collapsed.forEach(item=>item.open=false))
