import test from 'node:test';
import assert from 'node:assert/strict';
import { TOOLS, TOOL_GROUPS, TOOL_COUNT, processTool } from '../tools.js';

const defaults={ 'regex-test':{pattern:'.',flags:'gu'},'regex-explain':{pattern:'\\w+'},
 'add-prefix':{prefix:'> '},'add-suffix':{suffix:'!'},'find-replace':{find:'world',replace:'there'},
 'text-difference':{otherText:'Hello brave world!'},'side-by-side':{otherText:'Hello brave world!'},
 'highlight-added':{otherText:'Hello brave world!'},'highlight-removed':{otherText:'Hello brave world!'},
 'similarity':{otherText:'Hello brave world!'},'duplicate-text':{otherText:'Hello brave world!'},
 'reading-time':{wpm:200},'speaking-time':{wpm:130},'random-text':{count:8,seed:4},'random-words':{count:8,seed:4},
 'lorem-generator':{paragraphs:2},'unicode-escape':{mode:'encode'}
};
const sample='Hello world! The quick fox 42.\nOne more line.\n\nSecond paragraph.';
function validInput(id,text){switch(id){case'base64-decode':return Buffer.from(text,'utf8').toString('base64');case'url-decode':return encodeURIComponent(text);case'binary-to-text':return [...new TextEncoder().encode(text)].map(b=>b.toString(2).padStart(8,'0')).join(' ');case'hex-to-text':return Buffer.from(text,'utf8').toString('hex');case'unicode-escape':return [...text].map(ch=>`\\u{${ch.codePointAt(0).toString(16)}}`).join('');case'json-format':case'json-minify':case'json-validate':return JSON.stringify({text});default:return text}}

test('catalog contains all 92 utilities in the six category sizes',()=>{
  assert.equal(TOOL_COUNT,92);assert.equal(new Set(TOOLS.map(t=>t.id)).size,92);
  assert.deepEqual(TOOL_GROUPS.map(g=>TOOLS.filter(t=>t.group===g.id).length),[12,10,24,6,18,22]);
});

test('added generator, cleaner, developer and formatting tools perform their advertised work',()=>{
  assert.equal(processTool('json-format','{"a":1}').text,'{\n  "a": 1\n}');
  assert.equal(processTool('json-minify','{ "a": 1 }').text,'{"a":1}');
  assert.equal(processTool('json-validate','[1,true]').meta.valid,true);
  assert.throws(()=>processTool('json-format','{'),/Invalid JSON/u);
  assert.equal(processTool('html-to-text','<p>Hello&nbsp;world</p>').text,'Hello world');
  assert.equal(processTool('normalize-whitespace',' a\t b\n\n\n c ').text,'a b\n\nc');
  assert.equal(processTool('bullet-list','one\n\ntwo').text,'• one\n• two');
  assert.equal(processTool('numbered-list','one\ntwo').text,'1. one\n2. two');
  assert.equal(processTool('remove-repeated-characters','soooo coool').text,'so col');
  assert.match(processTool('dummy-email','',{count:3,seed:4}).text,/@example\.test/u);
  assert.equal(processTool('random-number-list','',{count:4,min:5,max:5,seed:1}).text,'5\n5\n5\n5');
  assert.equal(processTool('regex-test','alpha\nbeta',{pattern:'^a',flags:'u'}).meta.matches,1);
  assert.equal(processTool('regex-explain','',{pattern:'^\\d+$'}).meta.valid,true);
  assert.throws(()=>processTool('regex-test','x',{pattern:'['}),/Invalid regular expression/u);
  const generated=['random-sentence','random-paragraph','placeholder-text','random-username','random-slug','random-number-list','dummy-email','random-hashtag'];
  for(const id of generated){const options={count:3,min:10,max:10,seed:123};const first=processTool(id,'',options),second=processTool(id,'',options);assert.equal(first.text,second.text,`${id} is repeatable with a seed`);assert.ok(first.text.length,`${id} returns output`)}
  assert.equal(processTool('strip-html-tags','<b>text</b>').text,'text');
  assert.equal(processTool('remove-emoji','Hello 🌱!').text,'Hello !');
  assert.equal(processTool('indent-text','a\n\nb',{spaces:3}).text,'   a\n\n   b');
  assert.equal(processTool('format-paragraphs',' one\n two\n\n three ').text,'one two\n\nthree');
  assert.match(processTool('regex-test','one\ntwo',{pattern:'^o',flags:'gu'}).text,/NO MATCH\t2/u);
  assert.equal(processTool('json-validate','{"a":1}').text,'Valid JSON.');
  assert.throws(()=>processTool('regex-explain','',{pattern:'('}),/Invalid regular expression/u);
});

test('every registered tool handles normal, empty, Unicode, multiline, punctuation, and large input',()=>{
  const cases=[sample,'','नमस्ते 🌱 café 東京\nline two','first\n\nthird','<tag> & "quoted" #tag @name 1,234.50'];
  for(const tool of TOOLS){
    for(const text of cases){assert.doesNotThrow(()=>processTool(tool.id,validInput(tool.id,text),defaults[tool.id]||{}),`${tool.id} failed on ${JSON.stringify(text)}`)}
    const large='x'.repeat(10_000);assert.doesNotThrow(()=>processTool(tool.id,validInput(tool.id,large),defaults[tool.id]||{}),`${tool.id} failed on large text`);
  }
});

test('case conversions preserve Unicode and expected separators',()=>{
  assert.equal(processTool('uppercase','héllo 世界').text,'HÉLLO 世界');
  assert.equal(processTool('lowercase','HELLO 世界').text,'hello 世界');
  assert.equal(processTool('title-case','élan déjà vu').text,'Élan Déjà Vu');
  assert.equal(processTool('camel-case','Hello, beautiful 🌱 world').text,'helloBeautifulWorld');
  assert.equal(processTool('pascal-case','hello-world').text,'HelloWorld');
  assert.equal(processTool('snake-case','Hello World').text,'hello_world');
  assert.equal(processTool('kebab-case','Hello World').text,'hello-world');
  assert.equal(processTool('constant-case','Hello World').text,'HELLO_WORLD');
  assert.equal(processTool('toggle-case','AbÇ').text,'aBç');
});

test('text counters report the specified metrics and empty text is zeroed',()=>{
  const result=processTool('word-counter','One two.\nThree!');
  assert.equal(result.meta.words,3);assert.equal(result.meta.characters,15);assert.equal(result.meta.sentences,2);assert.equal(result.meta.paragraphs,1);assert.equal(result.meta.lines,2);
  assert.deepEqual(processTool('word-counter','').meta,{words:0,characters:0,charactersWithoutSpaces:0,sentences:0,paragraphs:0,lines:0});
  assert.equal(processTool('character-counter','a 🌱').meta.unicodeCodePoints,3);
  assert.equal(processTool('longest-word','a remarkable word').text,'remarkable');
  assert.match(processTool('frequent-words','Cat, cat! dog.').text,/cat\t2/u);
});

test('formatters work across lines and preserve blank-line behavior where applicable',()=>{
  assert.equal(processTool('remove-duplicate-lines','a\nb\na').text,'a\nb');
  assert.equal(processTool('remove-empty-lines','a\n \nb').text,'a\nb');
  assert.equal(processTool('trim-lines',' a \n b ').text,'a\nb');
  assert.equal(processTool('sort-az','z\nA\nb').text,'A\nb\nz');
  assert.equal(processTool('reverse-lines','a\nb\nc').text,'c\nb\na');
  assert.equal(processTool('reverse-text','🌱ab').text,'ba🌱');
  assert.equal(processTool('add-line-numbers','a\nb').text,'1. a\n2. b');
  assert.equal(processTool('add-prefix','a\nb',{prefix:'- '}).text,'- a\n- b');
  assert.equal(processTool('find-replace','A.* a.*',{find:'.*',replace:'x'}).text,'Ax ax');
});

test('comparison utilities return word-level added and removed segments',()=>{
  const result=processTool('text-difference','one old phrase',{otherText:'one new phrase'});
  assert.equal(result.meta.added,1);assert.equal(result.meta.removed,1);
  assert.ok(result.segments.some(s=>s.type==='added'&&s.text==='new'));
  assert.ok(result.segments.some(s=>s.type==='removed'&&s.text==='old'));
  assert.equal(processTool('similarity','same words',{otherText:'same words'}).text,'100%');
  assert.equal(processTool('duplicate-text','same',{otherText:'same'}).meta.identical,true);
});

test('encoders round-trip Unicode and reject malformed input',()=>{
  const value='Hello 🌱 café 東京';
  assert.equal(processTool('base64-decode',processTool('base64-encode',value).text).text,value);
  assert.equal(processTool('url-decode',processTool('url-encode',value).text).text,value);
  assert.equal(processTool('hex-to-text',processTool('text-to-hex',value).text).text,value);
  assert.equal(processTool('binary-to-text',processTool('text-to-binary',value).text).text,value);
  const escaped=processTool('unicode-escape',value).text;
  assert.equal(processTool('unicode-escape',escaped,{mode:'decode'}).text,value);
  assert.equal(processTool('unicode-escape','\\uD83C\\uDF31',{mode:'decode'}).text,'🌱');
  assert.equal(processTool('rot13',processTool('rot13',value).text).text,value);
  assert.throws(()=>processTool('base64-decode','%%%'),/Invalid Base64/u);
  assert.throws(()=>processTool('url-decode','%ZZ'),/Invalid URL/u);
  assert.throws(()=>processTool('html-decode','&#x110000;'),/Invalid HTML numeric entity/u);
  assert.throws(()=>processTool('hex-to-text','0xz'),/hexadecimal digits/u);
  assert.throws(()=>processTool('binary-to-text','001'),/exactly 8/u);
  assert.throws(()=>processTool('unicode-escape','\\u{110000}',{mode:'decode'}),/Invalid Unicode/u);
  assert.throws(()=>processTool('unicode-escape','\\uZZZZ',{mode:'decode'}),/Malformed Unicode/u);
});

test('extractors deduplicate results and markdown preview escapes active HTML',()=>{
  const found=processTool('email-extractor','A a@b.test, a@b.test and C c@d.io');
  assert.deepEqual(found.meta.items,['a@b.test','c@d.io']);
  const html=processTool('markdown-preview','# Hi\n\n<script>alert(1)</script> **bold**').meta.html;
  assert.match(html,/<h1>Hi<\/h1>/u);assert.match(html,/&lt;script&gt;/u);assert.doesNotMatch(html,/<script>/u);assert.match(html,/<strong>bold<\/strong>/u);
  const unsafeLink=processTool('markdown-preview','[click](javascript:alert(1))').meta.html;assert.doesNotMatch(unsafeLink,/<a\b/iu,'unsafe URL schemes must not become active links');assert.match(unsafeLink,/javascript:/u);
});

test('random generators are deterministic when a seed is provided',()=>{
  assert.equal(processTool('random-text','',{count:20,seed:77}).text,processTool('random-text','',{count:20,seed:77}).text);
  assert.equal(processTool('random-words','',{count:7,seed:3}).text.split('\n').length,7);
});

test('large editor drafts remain processable',()=>{
  const large='A 🌱\n'.repeat(25_000);
  assert.equal(processTool('word-counter',large).meta.words,25_000);
  assert.equal(processTool('text-to-hex',large).text.length,new TextEncoder().encode(large).length*2);
});
