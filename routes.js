export const PAGES=[
  {id:'home',path:'/',title:'Overview',description:'Your calm, colorful workspace for working with text.'},
  {id:'categories',path:'/categories',title:'Tool categories',description:'Browse TextKit tools by the kind of work you need to do.'},
  {id:'tools',path:'/tools',title:'All tools',description:'Find a tool for every text task.'},
  {id:'editor',path:'/editor',title:'Text editor',description:'Write, count, and shape a draft in one private workspace.'},
  {id:'analyzer',path:'/analyzer',title:'Text analyzer',description:'Review detailed statistics and reading insights for your text.'},
  {id:'compare',path:'/compare',title:'Text comparison',description:'Compare versions and inspect word-level changes.'},
  {id:'generator',path:'/generator',title:'Text generator',description:'Generate useful placeholder text, usernames, slugs, and lists locally.'},
  {id:'cleaner',path:'/cleaner',title:'Text cleaner',description:'Remove clutter and normalize text with a safe before-and-after preview.'},
  {id:'developer-tools',path:'/developer-tools',title:'Developer text tools',description:'Format data and encode text with browser-native utilities.'},
  {id:'writing',path:'/writing',title:'Writing assistant',description:'Use transparent heuristic checks to review a draft.'},
  {id:'favorites',path:'/favorites',title:'Favorites',description:'Quickly reopen your saved tools.'},
  {id:'history',path:'/history',title:'History',description:'Review recent tools and any sessions you chose to save.'},
  {id:'workspace',path:'/workspace',title:'My workspace',description:'Manage local documents, snippets, workflows, and writing goals.'},
  {id:'documents',path:'/documents',title:'Document management',description:'Create, reopen, rename, and manage local text documents.'},
  {id:'snippets',path:'/snippets',title:'Saved snippets',description:'Save and organize reusable text snippets on this device.'},
  {id:'workflows',path:'/workflows',title:'Saved workflows',description:'Build and reuse multi-step text processing workflows.'},
  {id:'batch',path:'/batch',title:'Batch processing',description:'Process multiple plain-text files together in your browser.'},
  {id:'goals',path:'/goals',title:'Writing goals',description:'Set and track a local daily word-count target.'},
  {id:'formatting',path:'/formatting',title:'Text formatting studio',description:'Combine formatting steps into reusable local workflows.'},
  {id:'word-counter',path:'/word-counter',title:'Word counter',description:'Count words and characters and track a writing goal.'},
  {id:'about',path:'/about',title:'About TextKit',description:'A local-first text productivity studio.'},
  {id:'privacy',path:'/privacy',title:'Privacy policy',description:'What this static app stores and how it processes text.'},
  {id:'terms',path:'/terms',title:'Terms of use',description:'Practical terms for using TextKit.'},
  {id:'contact',path:'/contact',title:'Contact',description:'Contact information and a client-side message draft.'}
];
export const CATEGORY_PAGES=[
  {id:'category-text-editing',path:'/categories/text-editing',slug:'text-editing',title:'Text Editing',description:'Edit, clean, organize, and reshape lines of text.',groups:['formatter']},
  {id:'category-text-formatting',path:'/categories/text-formatting',slug:'text-formatting',title:'Text Formatting',description:'Change letter case and apply consistent text formatting.',groups:['case','formatter']},
  {id:'category-text-conversion',path:'/categories/text-conversion',slug:'text-conversion',title:'Text Conversion',description:'Convert text between encodings, representations, and URL-safe formats.',groups:['case','encoder']},
  {id:'category-text-analysis',path:'/categories/text-analysis',slug:'text-analysis',title:'Text Analysis',description:'Count, compare, and inspect text statistics and patterns.',groups:['counter','comparison']},
  {id:'category-developer-tools',path:'/categories/developer-tools',slug:'developer-tools',title:'Developer Tools',description:'Format data and test or convert developer-facing text.',groups:['encoder']},
  {id:'category-writing-tools',path:'/categories/writing-tools',slug:'writing-tools',title:'Writing Tools',description:'Generate, inspect, and prepare writing and placeholder content.',groups:['advanced']}
];
PAGES.push(...CATEGORY_PAGES);
export const PAGE_BY_ID=new Map(PAGES.map(page=>[page.id,page]));
export function parseRoute(hash=location.hash){try{if(hash.startsWith('#tool/'))return {page:'tools',toolId:decodeURIComponent(hash.slice(6))};const match=hash.match(/^#\/([^?]*)(?:\?(.*))?$/u);if(!match)return {page:'home'};const path=match[1]?`/${match[1]}`:'/';if(path.startsWith('/tools/'))return {page:'tools',toolId:decodeURIComponent(path.slice('/tools/'.length))};const page=PAGES.find(item=>item.path===path);const params=new URLSearchParams(match[2]||'');return page?{page:page.id,category:params.get('category')}:{page:'not-found'};}catch{return {page:'not-found'}}}
export function routeHref(page,toolId=''){return toolId?`#/tools/${encodeURIComponent(toolId)}`:`#${PAGE_BY_ID.get(page)?.path||'/'}`;}
