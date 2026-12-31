// 카드마다 페이지 안에 const D=[[아이콘,제목,설명] x7] 를 먼저 정의합니다. 퀴즈는 cards.json 의 quiz 를 읽습니다.
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
document.head.insertAdjacentHTML('beforeend',`<style>
.house{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:14px;overscroll-behavior-x:contain;scrollbar-width:none;padding:0;background:none;clip-path:none}
.house::-webkit-scrollbar{display:none}
.slide{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always;background:var(--light);color:var(--ink);border:4px solid var(--red);border-radius:120px 120px 18px 18px;padding:34px 22px 30px;text-align:center}
.slide i{display:block;font-style:normal;font-size:52px}
.slide h3{font-size:22px;color:var(--red);margin:6px 0 14px}
.slide p{font-size:16px;text-align:left}
.nav{display:flex;justify-content:center;gap:18px;align-items:center;margin-top:16px;font-weight:700}
.nav button{width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:var(--navy);font-size:24px;line-height:1;cursor:pointer}
.nav button:disabled{opacity:.35;cursor:default}
.quiz{background:var(--sand);text-align:left;padding:48px 22px}
.quiz h2{font-size:24px;color:var(--navy);text-align:center}
.quiz .q{background:#fff;border-radius:18px;padding:18px;margin-top:16px}
.quiz .q>b{display:block;margin-bottom:6px}
.quiz .opt{display:flex;gap:12px;align-items:center;width:100%;text-align:left;margin-top:8px;padding:11px 12px;border:2px solid #e6e1d3;border-radius:12px;background:#fff;color:var(--ink);font:400 15px/1.5 'Noto Sans KR',sans-serif;cursor:pointer}
.quiz .opt span{flex:none;width:28px;height:28px;border-radius:50%;background:var(--navy);color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px}
.quiz .opt.ok{border-color:#1f5b44;background:#e3f2e8}.quiz .opt.ok span{background:#1f5b44}
.quiz .opt.no{border-color:#a62b24;background:#fbe4e2}.quiz .opt.no span{background:#a62b24}
.quiz .result{margin-top:10px;font-weight:700}
.quiz .again{display:block;margin:18px auto 0;border:0;background:none;color:var(--navy);font:700 14px 'Noto Sans KR',sans-serif;text-decoration:underline;cursor:pointer}
main svg [fill="#151a45"]{fill:var(--navy)}main svg [stroke="#151a45"]{stroke:var(--navy)}main svg [fill="#a62b24"]{fill:var(--red)}main svg [fill="#fbf4e2"]{fill:var(--light)}
.rows b{color:var(--accent,#d9f3c4)}
.season{display:table;margin:0 auto 10px;background:var(--gold);color:var(--navy);border-radius:40px;padding:3px 16px;font-size:13px;font-weight:700}
.p-star .argyle{background-image:radial-gradient(circle,#ffffff66 1px,transparent 2px),radial-gradient(circle,#f2c14e66 1.5px,transparent 3px);background-size:46px 46px,86px 86px;background-position:0 0,22px 34px}
.p-snow .argyle{background-image:radial-gradient(circle,#ffffff80 2.5px,transparent 3.5px),radial-gradient(circle,#ffffff4d 1.5px,transparent 2.5px);background-size:74px 74px,42px 42px;background-position:0 0,18px 24px}
.pager{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;padding:28px 16px;background:var(--light)}
.pager>*{border:2px solid var(--navy);border-radius:40px;padding:11px 14px;text-align:center;text-decoration:none;color:var(--navy);background:#fff;font-weight:700;font-size:14px}
.pager .list{background:var(--navy);color:#fff}.pager .off{opacity:.3}
</style>`);

// 일곱 문: 한 화면에 하나씩 넘기는 슬라이드
const house=document.querySelector('.house');
house.className='house';
document.getElementById('open').remove();
document.querySelector('.doors .lead').textContent='옆으로 넘기며 말씀을 하나씩 읽어 보세요.';
D.forEach((d,i)=>{const s=el('article','slide');s.innerHTML=`<i aria-hidden="true">${d[0]}</i><h3>${i+1}. ${d[1]}</h3><p>${d[2]}</p>`;house.append(s)});
const nav=el('div','nav'),prev=el('button','','‹'),page=el('span'),next=el('button','','›');
prev.type=next.type='button';prev.setAttribute('aria-label','이전 문');next.setAttribute('aria-label','다음 문');
nav.append(prev,page,next);house.after(nav);
const step=()=>house.clientWidth+14;
function mark(){const i=Math.round(house.scrollLeft/step());page.textContent=`${i+1} / ${D.length}`;prev.disabled=i<=0;next.disabled=i>=D.length-1}
prev.onclick=()=>house.scrollBy({left:-step(),behavior:'smooth'});
next.onclick=()=>house.scrollBy({left:step(),behavior:'smooth'});
house.addEventListener('scroll',mark,{passive:true});mark();

// 링크 복사
const main=document.querySelector('.copy'),label=main.textContent;
function copy(){const done=t=>{main.textContent=t;setTimeout(()=>main.textContent=label,2200)};
(navigator.clipboard?navigator.clipboard.writeText(location.href.split('#')[0]):Promise.reject()).then(()=>done('링크를 복사했어요'),()=>done('주소창의 링크를 복사해 주세요'))}
main.onclick=copy;document.querySelector('.share').onclick=copy;

// 말씀 퀴즈 (카드 맨 끝)
function quiz(list){
  const sec=el('section','quiz');sec.append(el('h2','','말씀 퀴즈'));
  const draw=()=>{
    sec.querySelectorAll('.q,.again').forEach(e=>e.remove());
    list.forEach((item,n)=>{
      const box=el('div','q'),result=el('p','result');result.setAttribute('aria-live','polite');
      box.append(el('b','',`Q${n+1}. ${item.q}`));
      const buttons=item.options.map((text,i)=>{
        const b=el('button','opt');b.type='button';b.append(el('span','',i+1),text);
        b.onclick=()=>{
          if(result.textContent)return;
          const right=i===item.answer;
          buttons[item.answer].classList.add('ok');if(!right)b.classList.add('no');
          result.textContent=right?'⭕ 정답입니다!':`❌ 오답입니다. 정답은 ${item.answer+1}번입니다.`;
          result.style.color=right?'#1f5b44':'#a62b24';
        };
        return b});
      box.append(...buttons,result);sec.append(box)});
    const again=el('button','again','다시 풀기');again.type='button';again.onclick=draw;sec.append(again)};
  draw();document.querySelector('main').append(sec)}
const file=location.pathname.split('/').pop().replace(/(\.html)?$/,'.html');
// 절기·설교에 맞춘 색과 무늬 (cards.json 의 season, theme, pattern)
function paint(c){
  const root=document.documentElement;
  Object.entries(c.theme||{}).forEach(([k,v])=>root.style.setProperty('--'+k,v));
  if(c.theme&&c.theme.bg)document.body.style.background=c.theme.bg;
  if(c.pattern)document.body.classList.add('p-'+c.pattern);
  if(c.season)document.querySelector('.hero small').before(el('div','season',c.season))}

// 맨 끝: 이전(지난 주) · 전체 목록 · 다음(다음 주)
function pager(cards,c){
  const sorted=[...cards].sort((a,b)=>a.date.localeCompare(b.date)),i=c?sorted.indexOf(c):-1;
  const link=(item,text)=>{const e=el(item?'a':'span',item?'':'off',text);if(item)e.href='../'+item.file;return e};
  const list=el('a','list','전체 목록');list.href='../';
  const nav=el('nav','pager');nav.append(link(sorted[i-1],'‹ 이전'),list,link(i>=0?sorted[i+1]:null,'다음 ›'));
  document.querySelector('main').append(nav)}

fetch('../cards.json',{cache:'no-cache'}).then(r=>r.json()).then(cards=>{
  const c=cards.find(c=>c.file.endsWith(file));
  if(c){paint(c);if(c.quiz)quiz(c.quiz)}
  pager(cards,c)}).catch(()=>pager([],null));
