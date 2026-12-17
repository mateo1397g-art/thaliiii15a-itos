// ✏️ Personaliza aquí el texto
const LETTER = `Thali, hoy cumples 15 años y yo no podía dejar pasar este día sin decirte lo mucho que te quiero.

Contigo todo se siente más ligero. Tu risa me arregla los días malos, tu forma de ser me hace querer ser mejor y tu cariño es de las cosas más lindas que me han pasado.

Gracias por estar, por escucharme, por tantas fotos y tantas locuras. Eres especial de verdad, y mereces todo lo bonito del mundo.

Que este año te traiga sueños cumplidos, abrazos grandes y muchas razones para sonreír. Y aquí voy a estar yo, aplaudiéndote siempre.`;

const REASONS = [
 'Por tu sonrisa que ilumina todo','Porque contigo nunca me aburro','Por cómo me escuchas sin juzgar',
 'Por tu mirada tan linda','Porque me haces reír hasta llorar','Por ser tan auténtica',
 'Por tu cariño sincero','Porque eres valiente y fuerte','Por tu estilo único',
 'Porque siempre estás cuando te necesito','Por las fotos y locuras que compartimos','Por tu ternura',
 'Porque haces especial lo simple','Por ser tú, sin cambiar nada','Porque te quiero mucho, Thali'
];

const $ = s => document.querySelector(s);
const fx = $('#fx'), ctx = fx.getContext('2d');
let parts = [], raf = 0;
function size(){ fx.width = innerWidth; fx.height = innerHeight; }
addEventListener('resize', size); size();

function burst(x = innerWidth/2, y = innerHeight/2, n = 70){
  const emo = ['💖','🎀','⭐','🤍','🎉','💗','✨'];
  for(let i=0;i<n;i++){
    const a = Math.random()*Math.PI*2, v = 4+Math.random()*9;
    parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-6,e:emo[i%emo.length],s:16+Math.random()*18,l:1,r:Math.random()*6});
  }
  if(!raf) raf = requestAnimationFrame(tick);
}
function tick(){
  ctx.clearRect(0,0,fx.width,fx.height);
  parts = parts.filter(p => p.l > 0 && p.y < fx.height + 40);
  for(const p of parts){
    p.vy += .28; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.l -= .006; p.r += .05;
    ctx.save(); ctx.globalAlpha = Math.max(p.l,0); ctx.translate(p.x,p.y); ctx.rotate(p.r);
    ctx.font = p.s+'px serif'; ctx.textAlign='center'; ctx.fillText(p.e,0,0); ctx.restore();
  }
  raf = parts.length ? requestAnimationFrame(tick) : 0;
  if(!raf) ctx.clearRect(0,0,fx.width,fx.height);
}

function typeLetter(){
  const el = $('#typed'); let i = 0;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){ el.textContent = LETTER; return; }
  (function step(){ el.textContent = LETTER.slice(0,++i); if(i < LETTER.length) setTimeout(step, 28); })();
}

$('#open').addEventListener('click', e => {
  document.body.classList.add('opened');
  $('#site').hidden = false;
  scrollTo(0,0);
  burst(innerWidth/2, innerHeight/2, 110);
  setTimeout(() => burst(innerWidth*.25, innerHeight*.4, 50), 400);
  setTimeout(() => burst(innerWidth*.75, innerHeight*.4, 50), 700);
  new IntersectionObserver((en,ob) => { if(en[0].isIntersecting){ typeLetter(); ob.disconnect(); } }, {threshold:.4}).observe($('.letter'));
});

$('#cards').innerHTML = REASONS.map((t,i) =>
  `<button class="card" aria-label="Razón ${i+1}"><div class="in"><div class="face front"><b>${i+1}</b></div><div class="face back">${t}</div></div></button>`).join('');
$('#cards').addEventListener('click', e => {
  const c = e.target.closest('.card'); if(!c) return;
  c.classList.toggle('on');
  if(c.classList.contains('on')){ const r = c.getBoundingClientRect(); burst(r.left+r.width/2, r.top+r.height/2, 10); }
});

document.querySelectorAll('figure').forEach(f => {
  f.tabIndex = 0;
  const open = () => { const lb = $('#lb'); lb.querySelector('img').src = f.querySelector('img').src; lb.hidden = false; };
  f.addEventListener('click', open);
  f.addEventListener('keydown', e => { if(e.key==='Enter') open(); });
});
$('#lb').addEventListener('click', () => $('#lb').hidden = true);
addEventListener('keydown', e => { if(e.key==='Escape') $('#lb').hidden = true; });

const WISHES = ['Tu deseo ya va en camino. Yo también lo pedí por ti.','Que se cumpla todo lo que sueñas, Thali.','Pase lo que pase, cuentas conmigo siempre.'];
let w = 0;
$('#cake').addEventListener('click', () => {
  const c = $('#cake'); c.classList.add('out');
  $('#wishmsg').textContent = WISHES[w++ % WISHES.length];
  const r = c.getBoundingClientRect(); burst(r.left+r.width/2, r.top, 90);
  setTimeout(() => c.classList.remove('out'), 2500);
});
$('#again').addEventListener('click', () => { burst(innerWidth/2, innerHeight*.6, 120); });
document.querySelectorAll('.big img').forEach(i => i.addEventListener('click', e => burst(e.clientX, e.clientY, 40)));
