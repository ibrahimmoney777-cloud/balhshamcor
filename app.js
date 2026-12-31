const $=s=>document.querySelector(s), el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
$('#menu').onclick=()=>$('#links').classList.toggle('open');
$('#links').onclick=()=>$('#links').classList.remove('open');
for (let i = 1; i <= 7; i++) {
  const m = el('img');
  m.src = `./img/p${i}.webp`;
  m.alt = 'بلح شام مقرمش';
  m.loading = 'lazy';

  m.onerror = () => {
    console.error(`Image not found: img/p${i}.webp`);
    m.alt = `تعذر تحميل الصورة p${i}.webp`;
  };

  $(i <= 4 ? '.slides' : '.grid').append(m);
}
document.addEventListener('click',e=>{if(e.target.matches('.slides img,.grid img')){$('dialog img').src=e.target.src;$('dialog').showModal()}});
$('dialog').onclick=()=>$('dialog').close();
// Testimonials: [question, [replies], time]. To add an approved review: ['', ['the review'], ''],
[['رايك في البلح شام',['شغل بتختلف ، نفس بلحشام السودان، و طاقات جدا والله\nتجيب معو لبن، تحلي بيو بعد الطقة شغل حقيقي والله\n\nمن الان regular customer ❤️'],'1:27 am'],
['رايك بس بالله',['الطعم حكاية تانية التوازن في الحلاوة والقوام والقرمشة من الخارج والطراوة من الداخل كلها تفاصيل بتخلي التجربة مختلفة ما مجرد بلح شام دي حاجة معمولة بذوق وإتقان ومن الحاجات البتخليك تستمتع بكل قطعة وكأنها الأولى ما شاء الله إبداع يستحق الإشادة'],'12:53 am'],
['رايك بصراحه',['كنت بقول عصام بطبل بس الصراحة عصام ما اداك حقك\nاسطوري الطعم اقسم بالله','ترليون من عشرة'],'6:58 pm'],
['رايك في البلح شام بصراحة',['لا والله ما شاء الله حاجه معموله يعني باخلاص باخلاص\nجدد حاجه معموله بحب'],'8:55 pm'],
['رايك في البلح شام بصراحة',['يامان انت م بتصنع بلح شام انت بتصنع تاريخ عديل 😂 🤷🏻‍♂️\nتسلم يدك ي سيدا'],'10:06 pm'],
['البلح شام طلع كيف',['ظابط والله ولا كلمة','نطالب بالبسبوسة'],'11:15 pm'],
['رايك في البلح شام',['تمام و ممتاز جدا و طعم سمح احلى بلح شام'],'9:36 pm'],
['كيف الشغل طلع بصراحة ؟',['ظابط والله ي هيما استمر'],'7:36 pm'],
['اديني رايك كتابة',['ما شاء الله تبارك الله شغل عجيب'],'9:02 pm'],
['رايك بالله',['درعة والله'],'9:28 pm']].forEach(([q,r,t])=>{const c=el('article','chat');if(q)c.append(el('div','msg me',q));r.forEach(x=>c.append(el('div','msg',x)));const s=el('small','',t);s.dir='ltr';c.lastChild.append(s);$('.chats').append(c)});
function carousel(box){
 const t=box.querySelector('.track'),ctl=el('div','ctl'),dots=el('span','ctl dots');let i=0,hold=0;
 const off=s=>{const a=s.getBoundingClientRect(),b=t.getBoundingClientRect();return a.left+a.width/2-b.left-b.width/2};
 const mark=()=>[...dots.children].forEach((d,k)=>d.classList.toggle('on',k==i));
 const go=n=>{const s=t.children;i=(n+s.length)%s.length;t.scrollBy({left:off(s[i]),behavior:'smooth'});mark()};
 const btn=(x,label,f,c)=>{const b=el('button',c,x);b.ariaLabel=label;b.onclick=()=>{hold=Date.now();f()};return b};
 const build=()=>{dots.replaceChildren(...[...t.children].map((_,k)=>btn('',`شريحة ${k+1}`,()=>go(k),'dot')));mark()};
 ctl.append(btn('›','السابق',()=>go(i-1)),dots,btn('‹','التالي',()=>go(i+1)));box.append(ctl);build();
 ['pointerdown','touchstart','touchmove','wheel'].forEach(v=>t.addEventListener(v,()=>hold=Date.now(),{passive:true}));
 t.onscroll=()=>{if(Date.now()-hold<3000){const d=[...t.children].map(s=>Math.abs(off(s)));i=d.indexOf(Math.min(...d));mark()}};
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{const r=t.getBoundingClientRect();if(Date.now()-hold>7000&&!box.matches(':hover,:focus-within')&&!$('dialog').open&&r.top<innerHeight&&r.bottom>0)go(i+1)},4000);
 }
carousel($('#gcar'));carousel($('#tcar'));
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('on')),{threshold:.05});
document.querySelectorAll('section:not(.hero)').forEach(s=>{s.classList.add('rv');io.observe(s)});
$('#rf').onsubmit=e=>{e.preventDefault();const f=e.target,o=$('#out'),body=f.body.value.trim();
 if(!body){o.textContent='اكتب رأيك أولاً.';f.body.focus();return}
 const name=f.who.value.trim(),n=+f.rating.value;
 const text=['السلام عليكم ❤️','رأيي عن بلح الشام:',body,name&&`الاسم: ${name}`,n&&`التقييم: ${'★'.repeat(n)} (${n}/5)`].filter(Boolean).join('\n\n');
 const url='https://wa.me/249117577675?text='+encodeURIComponent(text);
 o.textContent='حنفتح ليك الواتساب عشان ترسل رأيك ❤️ اضغط إرسال هناك. ';
 const link=el('a','',' لو ما فتح اضغط هنا');link.href=url;o.append(link);
 setTimeout(()=>location.href=url,900)};
