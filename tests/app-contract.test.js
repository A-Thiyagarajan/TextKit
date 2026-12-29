import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PAGES, CATEGORY_PAGES, parseRoute } from '../routes.js';
import { TOOL_BY_ID, TOOL_GROUPS } from '../tools.js';

const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
const app=await readFile(new URL('../app.js',import.meta.url),'utf8');

test('all fixed application DOM references exist and app is loaded as a module',()=>{
  const required=[...app.matchAll(/byId\('([^']+)'\)/gu)].map(match=>match[1]);
  const missing=[...new Set(required)].filter(id=>!new RegExp(`\\bid=["']${id}["']`,'u').test(html)&&!app.includes(`id="${id}"`));
  assert.deepEqual(missing,[]);
  assert.match(html,/<script\s+type="module"\s+src="app\.js"><\/script>/u);
  assert.match(html,/<meta\s+name="description"/u);
  assert.match(html,/aria-modal="true"/u);
});

test('30 fixed hash routes are registered and dynamically rendered controls are present',async()=>{
  const routes=await readFile(new URL('../routes.js',import.meta.url),'utf8');
  assert.equal(PAGES.length,30);for(const page of ['home','categories','tools','editor','analyzer','compare','generator','cleaner','developer-tools','writing','favorites','history','workspace','documents','snippets','workflows','batch','goals','formatting','word-counter','about','privacy','terms','contact'])assert.match(routes,new RegExp(`id:'${page}'`,'u'));
  for(const id of ['directorySearch','documentList','workflowBuilder','batchResults','editorDocument','analyzerStats','writingResults','contactMailto'])assert.ok(app.includes(`id="${id}"`),`missing generated control ${id}`);
});

test('six category pages are registered and render tools from valid groups',()=>{
  assert.equal(CATEGORY_PAGES.length,6);
  for(const category of CATEGORY_PAGES){
    assert.match(html,new RegExp(`#${category.path}`,'u'));
    assert.ok(category.groups.length>0);
    assert.ok(category.groups.every(group=>TOOL_GROUPS.some(item=>item.id===group)));
  }
  assert.ok(app.includes('renderCategoryIndex(view)'));
  assert.ok(app.includes('categoryTool'));
});

test('GitHub Pages assets use relative paths',()=>{
  assert.match(html,/href="styles\.css"/u);assert.match(html,/src="\.\/app\.js"|src="app\.js"/u);assert.match(html,/href="favicon\.svg"/u);
  assert.match(html,/src="assets\/textkit-hero\.png"/u);
});

test('every static internal link resolves to a page route or an existing element',()=>{
  const ids=new Set([...html.matchAll(/\bid=["']([^"']+)["']/gu)].map(match=>match[1]));
  const links=[...html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/giu)].map(match=>match[1]);
  for(const href of links){if(!href.startsWith('#'))continue;if(href.startsWith('#/')){const route=parseRoute(href);assert.notEqual(route.page,'not-found',`unregistered route: ${href}`);if(route.category)assert.ok(TOOL_GROUPS.some(group=>group.id===route.category),`unknown category link: ${href}`);continue}assert.ok(ids.has(decodeURIComponent(href.slice(1))),`internal anchor has no target: ${href}`)}
  for(const page of PAGES)assert.equal(parseRoute(`#${page.path}`).page,page.id,`route ${page.path}`);
  for(const toolId of TOOL_BY_ID.keys())assert.deepEqual(parseRoute(`#/tools/${encodeURIComponent(toolId)}`),{page:'tools',toolId});
});
