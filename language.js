'use strict';
const fields=Array.from(document.querySelectorAll('[data-k]'));
const strings={
  zh:Object.fromEntries(fields.map(el=>[el.dataset.k,el.textContent])),
  en:{study:'Study 01',name:'Lights out',story:'An elevator is going up to floor 8 at a steady speed. The lights go out halfway. All you can see is the floor marker and a brake button.',lit:'Going up',dark:'Power cut',alt:'On the left, an elevator rises toward floor eight. On the right, only the floor marker and the brake button are visible.',key:'Brake',still:'Still image. The button is part of the drawing.',q:'How would you decide when to press the brake?',help:'One sentence is enough. It’s fine to say this is confusing or you wouldn’t play.',reply:'Reply where you found this picture. This page does not collect or send answers.'},
  ja:{study:'試作図 01',name:'明かりが消えたら',story:'エレベーターが一定の速さで8階に向かう途中、突然の停電。見えるのは8階の目印とブレーキボタンだけです。',lit:'上昇中',dark:'停電',alt:'左は8階に向かって上昇するエレベーター。右は暗闇の中で8階の目印とブレーキボタンだけが見えます。',key:'ブレーキ',still:'これは静止画です。ボタンは押せません。',q:'いつブレーキを押すか、どう判断しますか？',help:'一言で大丈夫です。「よく分からない」「遊びたいと思わない」でも構いません。',reply:'この画像を見つけた場所でお答えください。このページで回答を記録・送信することはありません。'}
};
const langs=Array.from(document.querySelectorAll('button[data-lang]'));
function show(k){
 document.documentElement.lang=k==='zh'?'zh-Hans':k;
 document.title=strings[k].name;
 for(const el of fields)el.textContent=strings[k][el.dataset.k];
 for(const b of langs)b.setAttribute('aria-pressed',String(k===b.dataset.lang));
}
for(const b of langs)b.addEventListener('click',()=>show(b.dataset.lang));
const lang=navigator.language.toLowerCase().split('-')[0];
show(lang==='zh'||lang==='ja'?lang:'en');
