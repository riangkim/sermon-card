// 카드마다 페이지 안에 const D=[[아이콘,제목,설명] x7] 를 먼저 정의합니다.
const house=document.querySelector('.house'),open=document.getElementById('open');
function show(i,scroll){[...house.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
open.hidden=false;open.innerHTML=`<h3>${i+1}. ${D[i][1]}</h3><p>${D[i][2]}</p>`;cur=i;if(scroll)open.scrollIntoView({block:'nearest'})}
let cur=-1;
D.forEach((d,i)=>{const b=document.createElement('button');b.type='button';b.className='door';b.setAttribute('aria-pressed','false');b.innerHTML=`<u>${i+1}</u><i aria-hidden="true">${d[0]}</i>${d[1]}`;b.onclick=()=>show(i,true);house.append(b)});
const main=document.querySelector('.copy'),label=main.textContent;
function copy(){const done=t=>{main.textContent=t;setTimeout(()=>main.textContent=label,2200)};
(navigator.clipboard?navigator.clipboard.writeText(location.href.split('#')[0]):Promise.reject()).then(()=>done('링크를 복사했어요'),()=>done('주소창의 링크를 복사해 주세요'))}
main.onclick=copy;document.querySelector('.share').onclick=copy;
const boxes=[...document.querySelectorAll('.check input')];
const state=()=>({d:cur,c:boxes.map(b=>b.checked)});
