const marks = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06dc\u06df-\u06e4\u06e7-\u06e8\u06ea-\u06ed]/gu;
export const strip = text => text.normalize('NFC').replace(marks,'');
export const normalize = (text, fold=true) => {
  const clean = strip(text).replace(/ـ/g,'');
  return fold ? clean.replace(/[أإآٱ]/g,'ا') : clean;
};
const letter = c => /\p{Script=Arabic}/u.test(c) && /\p{L}/u.test(c) && !/[\uFB50-\uFDFF\uFE70-\uFEFF]/u.test(c);
export function tokenize(text) {
  const result=[]; let word='';
  for(const c of strip(text).replace(/ـ/g,'')) {
    if(letter(c)) word+=c;
    else if(word){result.push(word);word='';}
  }
  if(word)result.push(word);
  return result;
}
export function frequency(text) {
  const counts=new Map();
  for(const word of tokenize(text))counts.set(word,(counts.get(word)||0)+1);
  return [...counts];
}
export function csv(text) {
  return '\uFEFFword,count\r\n'+frequency(text).map(([word,count])=>'"'+word.replace(/"/g,'""')+'",'+count).join('\r\n');
}
