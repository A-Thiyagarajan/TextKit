const groups = [
  { id: 'case', name: 'Text Case Converter', color: 'purple' },
  { id: 'counter', name: 'Text Counter & Analyzer', color: 'green' },
  { id: 'formatter', name: 'Text Formatter', color: 'coral' },
  { id: 'comparison', name: 'Text Comparison', color: 'gold' },
  { id: 'encoder', name: 'Encoder & Decoder', color: 'teal' },
  { id: 'advanced', name: 'Advanced Text Utilities', color: 'pink' }
];

const definitions = [
  ['uppercase','Uppercase','Convert every letter to uppercase.','case'],['lowercase','Lowercase','Convert every letter to lowercase.','case'],['title-case','Title Case','Capitalize the first letter of each word.','case'],['sentence-case','Sentence case','Capitalize the beginning of each sentence.','case'],['capitalize-words','Capitalize Each Word','Capitalize each word and preserve spacing.','case'],['toggle-case','Toggle Case','Swap uppercase and lowercase letters.','case'],['camel-case','camelCase','Join words in lower camel case.','case'],['pascal-case','PascalCase','Join words in upper camel case.','case'],['snake-case','snake_case','Join words with underscores.','case'],['kebab-case','kebab-case','Join words with hyphens.','case'],['constant-case','CONSTANT_CASE','Join uppercase words with underscores.','case'],['inverse-case','Inverse Case','Invert the case of each letter.','case'],
  ['word-counter','Word counter','Count words in your text.','counter'],['character-counter','Character counter','Count characters with and without spaces.','counter'],['sentence-counter','Sentence counter','Count sentences in your text.','counter'],['paragraph-counter','Paragraph counter','Count non-empty paragraphs.','counter'],['line-counter','Line counter','Count lines, including blank lines.','counter'],['reading-time','Reading time','Estimate reading time using words per minute.','counter'],['speaking-time','Speaking time','Estimate speaking time using words per minute.','counter'],['average-word-length','Average word length','Calculate the mean number of letters per word.','counter'],['longest-word','Longest word','Find the longest word in the text.','counter'],['frequent-words','Most frequent words','Rank words by frequency, ignoring punctuation.','counter'],
  ['remove-extra-spaces','Remove extra spaces','Collapse repeated spaces and tabs.','formatter'],['remove-duplicate-lines','Remove duplicate lines','Keep the first occurrence of each line.','formatter'],['remove-empty-lines','Remove empty lines','Remove blank and whitespace-only lines.','formatter'],['trim-lines','Trim every line','Remove leading and trailing whitespace per line.','formatter'],['sort-az','Sort lines A–Z','Sort lines alphabetically from A to Z.','formatter'],['sort-za','Sort lines Z–A','Sort lines alphabetically from Z to A.','formatter'],['reverse-lines','Reverse line order','Reverse the order of lines.','formatter'],['reverse-text','Reverse entire text','Reverse text by Unicode code point.','formatter'],['add-line-numbers','Add line numbers','Prefix each line with its line number.','formatter'],['remove-line-numbers','Remove line numbers','Remove common numeric line prefixes.','formatter'],['add-prefix','Add prefix to lines','Add custom text to the start of every line.','formatter'],['add-suffix','Add suffix to lines','Add custom text to the end of every line.','formatter'],['find-replace','Find and replace','Replace every occurrence of a phrase.','formatter'],['remove-punctuation','Remove punctuation','Remove Unicode punctuation characters.','formatter'],['remove-numbers','Remove numbers','Remove numeric characters.','formatter'],['remove-special-characters','Remove special characters','Keep letters, numbers and whitespace.','formatter'],
  ['text-difference','Text difference checker','Compare two texts with word-level changes.','comparison'],['side-by-side','Side-by-side comparison','Review two text versions in parallel.','comparison'],['highlight-added','Highlight added text','Show words present only in the new version.','comparison'],['highlight-removed','Highlight removed text','Show words present only in the original version.','comparison'],['similarity','Similarity percentage','Measure word-level similarity between texts.','comparison'],['duplicate-text','Duplicate text detector','Check whether two text versions are identical.','comparison'],
  ['base64-encode','Base64 encoder','Encode UTF-8 text as Base64.','encoder'],['base64-decode','Base64 decoder','Decode Base64 as UTF-8 text.','encoder'],['url-encode','URL encoder','Percent-encode text for a URL component.','encoder'],['url-decode','URL decoder','Decode percent-encoded URL text.','encoder'],['html-encode','HTML entity encoder','Escape HTML-sensitive characters.','encoder'],['html-decode','HTML entity decoder','Decode common and numeric HTML entities.','encoder'],['unicode-escape','Unicode escape converter','Convert text to Unicode code point escapes.','encoder'],['binary-to-text','Binary to text','Decode space-separated UTF-8 binary bytes.','encoder'],['text-to-binary','Text to binary','Convert UTF-8 bytes to binary.','encoder'],['hex-to-text','Hexadecimal to text','Decode hexadecimal UTF-8 bytes.','encoder'],['text-to-hex','Text to hexadecimal','Convert UTF-8 bytes to hexadecimal.','encoder'],['rot13','ROT13 converter','Rotate ASCII letters by 13 places.','encoder'],
  ['lorem-generator','Lorem Ipsum generator','Generate placeholder paragraphs locally.','advanced'],['random-text','Random text generator','Generate repeatable random-word text.','advanced'],['random-words','Random word generator','Generate a list of random words.','advanced'],['deduplicator','Text deduplicator','Remove repeated words while preserving order.','advanced'],['email-extractor','Email extractor','Extract unique email addresses.','advanced'],['url-extractor','URL extractor','Extract unique web addresses.','advanced'],['hashtag-extractor','Hashtag extractor','Extract unique hashtags.','advanced'],['mention-extractor','Mention extractor','Extract unique @mentions.','advanced'],['keyword-extractor','Keyword extractor','Rank meaningful words by frequency.','advanced'],['text-to-slug','Text to slug','Create a URL-friendly slug.','advanced'],['slug-to-text','Slug to text','Turn a slug into readable title text.','advanced'],['markdown-preview','Markdown preview','Render a safe basic Markdown preview.','advanced'],['text-statistics','Text statistics analyzer','Review a complete set of text statistics.','advanced'],['character-frequency','Character frequency analyzer','Rank characters by occurrence.','advanced'],
  ['random-sentence','Random sentence generator','Generate locally composed sample sentences.','advanced'],['random-paragraph','Random paragraph generator','Generate a paragraph from a local word list.','advanced'],['placeholder-text','Placeholder text generator','Create configurable placeholder copy.','advanced'],['random-username','Random username generator','Create a sample username from local words.','advanced'],['random-slug','Random slug generator','Create a random URL-safe sample slug.','advanced'],['random-number-list','Random number list','Generate a list of bounded random integers.','advanced'],['dummy-email','Dummy email generator','Create safe sample addresses under example.test.','advanced'],['random-hashtag','Random hashtag generator','Create sample hashtags from local words.','advanced'],['normalize-whitespace','Normalize whitespace','Normalize line endings and repeated horizontal whitespace.','formatter'],['strip-html-tags','Strip HTML tags','Remove tags and decode basic entities from markup.','formatter'],['remove-emoji','Remove emoji','Remove common emoji and pictographic symbols.','formatter'],['remove-repeated-characters','Remove repeated characters','Collapse repeated characters to one.','formatter'],['indent-text','Indent text','Add configurable indentation to each line.','formatter'],['bullet-list','Format as bullet list','Prefix each non-empty line with a bullet.','formatter'],['numbered-list','Format as numbered list','Prefix each non-empty line with a number.','formatter'],['format-paragraphs','Format paragraphs','Trim lines and normalize paragraph spacing.','formatter'],['json-format','Format JSON','Parse and pretty-print valid JSON.','encoder'],['json-minify','Minify JSON','Parse and compact valid JSON.','encoder'],['json-validate','Validate JSON','Check JSON syntax and report the result.','encoder'],['html-to-text','HTML to plain text','Remove markup and decode common entities.','encoder'],['regex-test','Regex tester','Test a regular expression against each input line.','encoder'],['regex-explain','Regex explanation helper','Validate a pattern and summarize common tokens.','encoder']
];

export const TOOL_GROUPS = groups;
export const TOOLS = definitions.map(([id, name, description, group]) => ({ id, name, description, group, keywords: `${name} ${description} ${id.replaceAll('-', ' ')}`.toLowerCase() }));
export const TOOL_BY_ID = new Map(TOOLS.map(tool => [tool.id, tool]));

const wordsOf = text => text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || [];
const characterCount = text => [...text].length;
const countSentences = text => text.trim() ? Math.max(1, (text.match(/[.!?]+(?:[”’"')\]]*)?(?=\s|$)/gu) || []).length) : 0;
const countParagraphs = text => text.trim() ? text.trim().split(/\n\s*\n/u).filter(part => part.trim()).length : 0;
const countLines = text => text === '' ? 0 : text.split(/\r\n|\n|\r/u).length;
const escapeHtml = text => text.replace(/[&<>"']/gu, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[ch]);
const unique = values => [...new Set(values)];
const normalizeWords = text => wordsOf(text).map(word => word.toLocaleLowerCase());
const tokenize = text => text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*|[^\p{L}\p{N}]+/gu) || [];

function diffTokens(oldText, newText) {
  const a = tokenize(oldText), b = tokenize(newText);
  if (a.length * b.length > 1_500_000) {
    const aSet = new Set(a), bSet = new Set(b);
    return [...a.map(text => ({ text, type: bSet.has(text) ? 'same' : 'removed' })), ...b.filter(text => !aSet.has(text)).map(text => ({ text, type: 'added' }))];
  }
  const width = b.length + 1, matrix = new Uint32Array((a.length + 1) * width);
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) matrix[i * width + j] = a[i] === b[j] ? matrix[(i + 1) * width + j + 1] + 1 : Math.max(matrix[(i + 1) * width + j], matrix[i * width + j + 1]);
  const segments = []; let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { segments.push({ text:a[i++], type:'same' }); j++; }
    else if (matrix[(i + 1) * width + j] >= matrix[i * width + j + 1]) segments.push({ text:a[i++], type:'removed' });
    else segments.push({ text:b[j++], type:'added' });
  }
  while (i < a.length) segments.push({ text:a[i++], type:'removed' });
  while (j < b.length) segments.push({ text:b[j++], type:'added' });
  return segments;
}
const asResult = (text, meta = null, segments = null) => ({ text: String(text ?? ''), meta, segments });

function caseConvert(id, text) {
  const splitWords = value => value.match(/[\p{L}\p{N}]+/gu) || [];
  const titleWord = word => word ? word[0].toLocaleUpperCase() + word.slice(1).toLocaleLowerCase() : word;
  switch (id) {
    case 'uppercase': return text.toLocaleUpperCase();
    case 'lowercase': return text.toLocaleLowerCase();
    case 'title-case': return text.toLocaleLowerCase().replace(/(^|[^\p{L}\p{N}])([\p{L}\p{N}])/gu, (_match,separator,letter) => separator+letter.toLocaleUpperCase());
    case 'sentence-case': { let start = true; return [...text].map(ch => { if (start && /\p{L}/u.test(ch)) { start = false; return ch.toLocaleUpperCase(); } if (/[.!?]/u.test(ch)) start = true; return ch.toLocaleLowerCase(); }).join(''); }
    case 'capitalize-words': return text.replace(/[\p{L}\p{N}][\p{L}\p{N}'’]*/gu, titleWord);
    case 'toggle-case': return [...text].map(ch => ch === ch.toLocaleUpperCase() ? ch.toLocaleLowerCase() : ch.toLocaleUpperCase()).join('');
    case 'camel-case': { const w = splitWords(text); return w.length ? w[0].toLocaleLowerCase() + w.slice(1).map(titleWord).join('') : ''; }
    case 'pascal-case': return splitWords(text).map(titleWord).join('');
    case 'snake-case': return splitWords(text).map(w => w.toLocaleLowerCase()).join('_');
    case 'kebab-case': return splitWords(text).map(w => w.toLocaleLowerCase()).join('-');
    case 'constant-case': return splitWords(text).map(w => w.toLocaleUpperCase()).join('_');
    case 'inverse-case': return [...text].map(ch => ch === ch.toLocaleUpperCase() ? ch.toLocaleLowerCase() : ch.toLocaleUpperCase()).join('');
    default: throw new Error('Unsupported case conversion.');
  }
}

function htmlDecode(text) {
  const entities = { amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:'\u00a0',copy:'©',reg:'®',trade:'™',mdash:'—',ndash:'–',hellip:'…',rsquo:'’',lsquo:'‘',rdquo:'”',ldquo:'“',euro:'€',pound:'£',cent:'¢',times:'×',divide:'÷' };
  return text.replace(/&(#x[\da-f]+|#\d+|[a-z][a-z\d]+);/giu, (full, body) => {
    if (body[0] === '#') { const cp = body[1].toLowerCase() === 'x' ? parseInt(body.slice(2),16) : parseInt(body.slice(1),10); if (!Number.isInteger(cp) || cp < 0 || cp > 0x10ffff || (cp >= 0xd800 && cp <= 0xdfff)) throw new Error(`Invalid HTML numeric entity: ${full}`); return String.fromCodePoint(cp); }
    return entities[body.toLowerCase()] ?? full;
  });
}
const encoder = new TextEncoder();
function bytesToBase64(bytes) { let binary=''; for (let i=0;i<bytes.length;i+=0x8000) binary += String.fromCharCode(...bytes.subarray(i,Math.min(i+0x8000,bytes.length))); return btoa(binary); }
function base64ToBytes(value) { const clean=value.replace(/\s+/gu,''); if (!/^(?:[A-Za-z\d+/]{4})*(?:[A-Za-z\d+/]{2}==|[A-Za-z\d+/]{3}=)?$/u.test(clean)) throw new Error('Invalid Base64 input.'); const binary=atob(clean); return Uint8Array.from(binary,ch=>ch.charCodeAt(0)); }
function decodeUtf8(bytes, label) { try { return new TextDecoder('utf-8',{fatal:true}).decode(bytes); } catch { throw new Error(`${label} is not valid UTF-8 text.`); } }
const bytesToHex = bytes => [...bytes].map(byte=>byte.toString(16).padStart(2,'0')).join('');
const wordsToFrequencies = text => { const counts=new Map(); for (const word of normalizeWords(text)) counts.set(word,(counts.get(word)||0)+1); return [...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])); };
const commonStopWords = new Set('a an and are as at be been but by can could did do does for from had has have he her hers him his how i if in into is it its may me might more most must my no not of on or our ours she should so some than that the their theirs them then there these they this those through to too up us was we were what when where which who will with would you your yours'.split(' '));

export function processTool(id, text = '', options = {}) {
  text = String(text ?? '');
  const lines = text.split(/\r\n|\n|\r/u);
  if (TOOL_BY_ID.get(id)?.group === 'case') return asResult(caseConvert(id,text));
  switch (id) {
    case 'word-counter': { const words=wordsOf(text); return asResult(`${words.length} words`,{words:words.length,characters:characterCount(text),charactersWithoutSpaces:[...text].filter(ch=>!/\s/u.test(ch)).length,sentences:countSentences(text),paragraphs:countParagraphs(text),lines:countLines(text)}); }
    case 'character-counter': return asResult(`${characterCount(text)} characters`,{characters:characterCount(text),charactersWithoutSpaces:[...text].filter(ch=>!/[\s\u00a0]/u.test(ch)).length,unicodeCodePoints:characterCount(text),utf16CodeUnits:text.length,bytes:encoder.encode(text).length});
    case 'sentence-counter': return asResult(`${countSentences(text)} sentences`,{sentences:countSentences(text)});
    case 'paragraph-counter': return asResult(`${countParagraphs(text)} paragraphs`,{paragraphs:countParagraphs(text)});
    case 'line-counter': return asResult(`${countLines(text)} lines`,{lines:countLines(text),nonEmptyLines:lines.filter(line=>line.trim()).length});
    case 'reading-time': case 'speaking-time': { const wpm=Math.max(1,Number(options.wpm)|| (id==='reading-time'?200:130)),words=wordsOf(text).length,seconds=Math.ceil(words/wpm*60); return asResult(`${Math.floor(seconds/60)} min ${seconds%60} sec`,{words,wpm,seconds}); }
    case 'average-word-length': { const words=wordsOf(text),letters=words.reduce((n,w)=>n+(w.match(/[\p{L}\p{N}]/gu)||[]).length,0),average=words.length?letters/words.length:0; return asResult(average.toFixed(2),{average,words:words.length,letters}); }
    case 'longest-word': { const words=wordsOf(text),longest=words.reduce((a,b)=>[...b].length>[...a].length?b:a,''); return asResult(longest,{longest,length:[...longest].length}); }
    case 'frequent-words': case 'keyword-extractor': { const ranked=wordsToFrequencies(text).filter(([word])=>id==='keyword-extractor'?!commonStopWords.has(word):true).slice(0,Number(options.limit)||20); return asResult(ranked.map(([w,n])=>`${w}\t${n}`).join('\n'),{items:ranked.map(([word,count])=>({word,count})),count:ranked.length}); }
    case 'remove-extra-spaces': return asResult(text.replace(/[\t\u00a0 ]+/gu,' ').replace(/ *\n */gu,'\n').trim());
    case 'remove-duplicate-lines': { const seen=new Set(); return asResult(lines.filter(line=>seen.has(line)?false:(seen.add(line),true)).join('\n')); }
    case 'remove-empty-lines': return asResult(lines.filter(line=>line.trim()).join('\n'));
    case 'trim-lines': return asResult(lines.map(line=>line.trim()).join('\n'));
    case 'sort-az': case 'sort-za': { const sorted=[...lines].sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:'base',numeric:true})); return asResult((id==='sort-za'?sorted.reverse():sorted).join('\n')); }
    case 'reverse-lines': return asResult(lines.reverse().join('\n'));
    case 'reverse-text': return asResult([...text].reverse().join(''));
    case 'add-line-numbers': return asResult(lines.map((line,i)=>`${i+1}. ${line}`).join('\n'));
    case 'remove-line-numbers': return asResult(lines.map(line=>line.replace(/^\s*(?:\d+[.)]|\[\d+\])\s*/u,'')).join('\n'));
    case 'add-prefix': return asResult(lines.map(line=>`${options.prefix??''}${line}`).join('\n'));
    case 'add-suffix': return asResult(lines.map(line=>`${line}${options.suffix??''}`).join('\n'));
    case 'find-replace': { const find=String(options.find??''); if (!find) return asResult(text,{error:'Enter text to find.'}); let count=0; const escaped=find.replace(/[.*+?^${}()|[\]\\]/gu,'\\$&'),flags=options.caseSensitive?'gu':'giu',out=text.replace(new RegExp(escaped,flags),()=>{count++;return String(options.replace??'')}); return asResult(out,{replacements:count}); }
    case 'remove-punctuation': return asResult(text.replace(/[\p{P}]/gu,''));
    case 'remove-numbers': return asResult(text.replace(/[\p{N}]/gu,''));
    case 'remove-special-characters': return asResult(text.replace(/[^\p{L}\p{N}\s]/gu,''));
    case 'text-difference': case 'highlight-added': case 'highlight-removed': case 'similarity': case 'duplicate-text': case 'side-by-side': {
      const other=String(options.otherText??'');
      if (id==='side-by-side') return asResult(`ORIGINAL\n${text}\n\nNEW VERSION\n${other}`,{left:text,right:other});
      if (id==='duplicate-text') { const same=text===other; return asResult(same?'Texts are identical.':'Texts are different.',{identical:same}); }
      const segments=diffTokens(text,other),added=segments.filter(s=>s.type==='added').length,removed=segments.filter(s=>s.type==='removed').length,same=segments.filter(s=>s.type==='same').length,similarity=(same+added+removed)?Math.round((same/(same+added+removed))*100):100;
      if (id==='similarity') return asResult(`${similarity}%`,{similarity,added,removed,unchanged:same});
      const filtered=id==='highlight-added'?segments.filter(s=>s.type==='added'):id==='highlight-removed'?segments.filter(s=>s.type==='removed'):segments;
      return asResult(filtered.map(s=>s.text).join(''),{added,removed,unchanged:same,similarity},filtered);
    }
    case 'base64-encode': return asResult(bytesToBase64(encoder.encode(text)));
    case 'base64-decode': return asResult(decodeUtf8(base64ToBytes(text),'Base64 input'));
    case 'url-encode': return asResult(encodeURIComponent(text));
    case 'url-decode': try { return asResult(decodeURIComponent(text.replace(/\+/gu,' '))); } catch { throw new Error('Invalid URL encoding. Check percent-escape sequences.'); }
    case 'html-encode': return asResult(escapeHtml(text));
    case 'html-decode': return asResult(htmlDecode(text));
    case 'unicode-escape': { if(options.mode!=='decode')return asResult([...text].map(ch=>`\\u{${ch.codePointAt(0).toString(16)}}`).join(''));const pattern=/\\u\{([\da-f]{1,6})\}|\\u([\da-f]{4})/giu;const decoded=text.replace(pattern,(match,a,b)=>{const cp=parseInt(a||b,16);if(cp>0x10ffff||(a&&cp>=0xd800&&cp<=0xdfff))throw new Error(`Invalid Unicode escape: ${match}`);return b?String.fromCharCode(cp):String.fromCodePoint(cp);});if(/\\u/iu.test(decoded))throw new Error('Malformed Unicode escape. Use \\u1234 or \\u{1f331}.');for(let i=0;i<decoded.length;i++){const unit=decoded.charCodeAt(i);if(unit>=0xd800&&unit<=0xdbff){const next=decoded.charCodeAt(i+1);if(next<0xdc00||next>0xdfff)throw new Error('Unicode escape contains an unmatched high surrogate.');i++;}else if(unit>=0xdc00&&unit<=0xdfff)throw new Error('Unicode escape contains an unmatched low surrogate.');}return asResult(decoded); }
    case 'binary-to-text': { const compact=text.trim(); if(!compact)return asResult(''); const items=compact.split(/[\s,]+/u); if(items.some(item=>! /^[01]{8}$/u.test(item))) throw new Error('Use groups of exactly 8 binary digits, separated by spaces.'); return asResult(decodeUtf8(Uint8Array.from(items,part=>parseInt(part,2)),'Binary input')); }
    case 'text-to-binary': return asResult([...encoder.encode(text)].map(byte=>byte.toString(2).padStart(8,'0')).join(' '));
    case 'hex-to-text': { const compact=text.replace(/\s+/gu,''); if(!compact)return asResult(''); if(!/^(?:[\da-f]{2})+$/iu.test(compact))throw new Error('Use an even number of hexadecimal digits.'); return asResult(decodeUtf8(Uint8Array.from(compact.match(/../gu),part=>parseInt(part,16)),'Hexadecimal input')); }
    case 'text-to-hex': return asResult(bytesToHex(encoder.encode(text)));
    case 'rot13': return asResult(text.replace(/[a-z]/giu,ch=>String.fromCharCode(ch.charCodeAt(0)+(ch.toLowerCase()<='m'?13:-13))));
    case 'lorem-generator': { const paragraph='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo at neque varius consequat. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'; return asResult(Array.from({length:Math.max(1,Math.min(50,Number(options.paragraphs)||3))},()=>paragraph).join('\n\n')); }
    case 'random-text': case 'random-words': { const dictionary='amber apple atlas brisk cedar cloud coral create drift earth ember field focus forest fresh gentle glow green harbor honest island kind lantern meadow mellow metric moon native ocean olive orbit paper pebble quiet river saffron signal silver soft spring story studio sunny texture thought timber useful velvet vivid warm willow window wonder'.split(' '),count=Math.max(1,Math.min(10000,Number(options.count)|| (id==='random-words'?20:50))),seed=Number(options.seed)||0; let state=seed||crypto.getRandomValues(new Uint32Array(1))[0]||1; const random=()=>{state=(1664525*state+1013904223)>>>0;return state/4294967296};const generated=Array.from({length:count},()=>dictionary[Math.floor(random()*dictionary.length)]); return asResult(generated.join(id==='random-text'?' ':'\n')); }
    case 'deduplicator': { const seen=new Set(); return asResult(wordsOf(text).filter(word=>{const key=word.toLocaleLowerCase();if(seen.has(key))return false;seen.add(key);return true;}).join(' ')); }
    case 'email-extractor': return extractMatches(text,/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/giu,value=>value,value=>value.toLocaleLowerCase());
    case 'url-extractor': return extractMatches(text,/(?:https?:\/\/|www\.)[^\s<>"']+/giu,match=>match.replace(/[),.;!?]+$/u,''));
    case 'hashtag-extractor': return extractMatches(text,/(?<![\p{L}\p{N}_])#[\p{L}\p{N}_]+/gu);
    case 'mention-extractor': return extractMatches(text,/(?<![\p{L}\p{N}_])@[\p{L}\p{N}_.-]+/gu);
    case 'text-to-slug': return asResult(text.toLocaleLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-+|-+$/gu,''));
    case 'slug-to-text': return asResult(text.replace(/[-_]+/gu,' ').replace(/\s+/gu,' ').trim().replace(/\b\p{L}/gu,ch=>ch.toLocaleUpperCase()));
    case 'markdown-preview': return asResult(text,{html:markdownToSafeHtml(text)});
    case 'text-statistics': { const ws=wordsOf(text),freq=wordsToFrequencies(text),sentences=countSentences(text),letters=ws.reduce((n,w)=>n+(w.match(/[\p{L}\p{N}]/gu)||[]).length,0),syllables=ws.reduce((sum,word)=>sum+Math.max(1,(word.toLowerCase().match(/[aeiouy]+/gu)||[]).length-(/e$/iu.test(word)?1:0)),0),readingScore=ws.length?Math.round(206.835-1.015*(ws.length/Math.max(1,sentences))-84.6*(syllables/ws.length)):null,stats={words:ws.length,characters:characterCount(text),charactersWithoutSpaces:[...text].filter(ch=>!/[\s\u00a0]/u.test(ch)).length,lines:countLines(text),paragraphs:countParagraphs(text),sentences,readingMinutes:Math.ceil(ws.length/200),averageWordLength:ws.length?Number((letters/ws.length).toFixed(2)):0,longestWord:ws.reduce((a,b)=>[...b].length>[...a].length?b:a,''),shortestWord:ws.reduce((a,b)=>!a||[...b].length<[...a].length?b:a,''),readingScore,readingLevel:readingScore===null?'—':readingScore>=80?'Easy':readingScore>=60?'Standard':readingScore>=30?'Difficult':'Very difficult',topWords:freq.slice(0,10)};return asResult(JSON.stringify(stats,null,2),stats); }
    case 'character-frequency': { const freq=new Map();for(const char of text)freq.set(char,(freq.get(char)||0)+1);const ranked=[...freq].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));return asResult(ranked.map(([char,n])=>`${char===' '?'[space]':char==='\n'?'[newline]':char}\t${n}`).join('\n'),{items:ranked.map(([character,count])=>({character,count}))}); }
    case 'normalize-whitespace': return asResult(text.replace(/\r\n?/gu,'\n').split('\n').map(line=>line.replace(/[\t\u00a0 ]+/gu,' ').trim()).join('\n').replace(/\n{3,}/gu,'\n\n'));
    case 'strip-html-tags': case 'html-to-text': return asResult(htmlDecode(text.replace(/<!--.*?-->/gsu,' ').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/giu,' ').replace(/<[^>]*>/gu,' ').replace(/\s+/gu,' ').trim()));
    case 'remove-emoji': return asResult(text.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu,''));
    case 'remove-repeated-characters': return asResult(text.replace(/(.)\1{1,}/gsu,'$1'));
    case 'indent-text': { const indent=' '.repeat(Math.max(0,Math.min(16,Number(options.spaces)||2)));return asResult(lines.map(line=>line?indent+line:line).join('\n')); }
    case 'bullet-list': return asResult(lines.filter(line=>line.trim()).map(line=>`• ${line.trim()}`).join('\n'));
    case 'numbered-list': { let n=0;return asResult(lines.filter(line=>line.trim()).map(line=>`${++n}. ${line.trim()}`).join('\n')); }
    case 'format-paragraphs': return asResult(text.split(/\n\s*\n/u).map(p=>p.split(/\r?\n/u).map(line=>line.trim()).filter(Boolean).join(' ')).filter(Boolean).join('\n\n'));
    case 'json-format': case 'json-minify': case 'json-validate': { let value;try{value=JSON.parse(text)}catch(error){throw new Error(`Invalid JSON: ${error.message}`)}if(id==='json-validate')return asResult('Valid JSON.',{valid:true});return asResult(JSON.stringify(value,null,id==='json-format'?2:undefined),{valid:true}); }
    case 'regex-test': { const pattern=String(options.pattern??'');if(!pattern)throw new Error('Enter a regular expression pattern.');let regex;try{regex=new RegExp(pattern,options.flags||'gu')}catch(error){throw new Error(`Invalid regular expression: ${error.message}`)}const matches=line=>{regex.lastIndex=0;return regex.test(line)};return asResult(lines.map((line,index)=>`${matches(line)?'MATCH':'NO MATCH'}\t${index+1}\t${line}`).join('\n'),{matches:lines.filter(matches).length}); }
    case 'regex-explain': { const pattern=String(options.pattern??text);try{new RegExp(pattern)}catch(error){throw new Error(`Invalid regular expression: ${error.message}`)}const tokens=[];if(pattern.includes('^'))tokens.push('^ anchors to the start');if(pattern.includes('$'))tokens.push('$ anchors to the end');if(pattern.includes('\\d'))tokens.push('\\d matches a digit');if(pattern.includes('\\w'))tokens.push('\\w matches a word character');if(pattern.includes('\\s'))tokens.push('\\s matches whitespace');if(pattern.includes('+'))tokens.push('+ repeats the preceding token one or more times');if(pattern.includes('*'))tokens.push('* repeats the preceding token zero or more times');if(pattern.includes('?'))tokens.push('? makes the preceding token optional or lazy');if(pattern.includes('['))tokens.push('Square brackets define a character class');if(pattern.includes('('))tokens.push('Parentheses group tokens or capture text');return asResult(tokens.length?tokens.join('\n'):'Pattern is syntactically valid; no common tokens were recognized.',{valid:true,heuristic:true}); }
    case 'random-sentence': case 'random-paragraph': case 'placeholder-text': case 'random-username': case 'random-slug': case 'random-number-list': case 'dummy-email': case 'random-hashtag': { const dict='amber apple atlas brisk cedar cloud coral drift ember field focus forest fresh gentle glow green harbor honest island kind lantern meadow mellow metric moon native ocean olive orbit paper pebble quiet river saffron signal silver soft spring story studio sunny texture thought timber useful velvet vivid warm willow window wonder'.split(' '),count=Math.max(1,Math.min(1000,Number(options.count)|| (id==='random-number-list'?10:8))),seed=Number(options.seed)||0;let state=seed||crypto.getRandomValues(new Uint32Array(1))[0]||1;const random=()=>{state=(1664525*state+1013904223)>>>0;return state/4294967296},pick=()=>dict[Math.floor(random()*dict.length)],list=()=>Array.from({length:count},pick);let result;if(id==='random-username')result=`${pick()}${pick()}${Math.floor(random()*900+100)}`;else if(id==='random-slug')result=list().join('-');else if(id==='random-hashtag')result=list().map(w=>`#${w}`).join(' ');else if(id==='dummy-email')result=Array.from({length:count},()=>`${pick()}.${pick()}@example.test`).join('\n');else if(id==='random-number-list'){const min=Number(options.min)||1,max=Math.max(min,Number(options.max)||100);result=Array.from({length:count},()=>String(Math.floor(random()*(max-min+1))+min)).join('\n')}else{const sentence=()=>`${list().join(' ')}.`;result=id==='random-sentence'?sentence():Array.from({length:id==='random-paragraph'?Math.min(30,count):count},sentence).join(' ')}return asResult(result,{count}); }
    default: throw new Error(`Unknown tool: ${id}`);
  }
}
function extractMatches(text, regex, clean = value => value, key = value => value) { const seen=new Set(),items=[];for(const match of text.match(regex)||[]){const value=clean(match),normalized=key(value);if(value&&!seen.has(normalized)){seen.add(normalized);items.push(value)}}return asResult(items.join('\n'),{items,count:items.length}); }
function markdownToSafeHtml(text) {
  let escaped=escapeHtml(text);
  escaped=escaped.replace(/^###### (.*)$/gmu,'<h6>$1</h6>').replace(/^##### (.*)$/gmu,'<h5>$1</h5>').replace(/^#### (.*)$/gmu,'<h4>$1</h4>').replace(/^### (.*)$/gmu,'<h3>$1</h3>').replace(/^## (.*)$/gmu,'<h2>$1</h2>').replace(/^# (.*)$/gmu,'<h1>$1</h1>');
  escaped=escaped.replace(/\*\*(.+?)\*\*/gu,'<strong>$1</strong>').replace(/\*(.+?)\*/gu,'<em>$1</em>').replace(/`([^`]+)`/gu,'<code>$1</code>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/gu,'<a href="$2" rel="noopener noreferrer">$1</a>');
  return escaped.split(/\n{2,}/u).map(block=>/^<h[1-6]>/.test(block)?block:`<p>${block.replace(/\n/gu,'<br>')}</p>`).join('\n');
}

export const TOOL_COUNT = TOOLS.length;
