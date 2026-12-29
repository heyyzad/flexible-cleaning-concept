const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const {wa:WA,item:ITEM}=JSON.parse($('#data').textContent),tenang=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pilih=new Set(),kira={};
// ---- Tingkap bersabun
(()=>{const tg=$('.tg'),cv=$('#sabun'),c=cv.getContext('2d',{willReadFrequently:true}),lap=$('#lap'),arah=$('#arah');let W,H,d,akhir=null,siap=false,auto=0,n=0,sentuh=false;
 const buih=()=>{const r=tg.getBoundingClientRect();d=Math.min(devicePixelRatio||1,1.5);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);c.globalCompositeOperation='source-over';
  c.fillStyle='rgba(255,247,251,.9)';c.fillRect(0,0,W,H);let s=7;const a=()=>(s=(s*16807)%2147483647)/2147483647;
  const N=Math.round(W*H/520);for(let i=0;i<N;i++){const x=a()*W,y=a()*H,b=a(),k=W/600*(b<.8?5+a()*13:b<.97?18+a()*16:34+a()*22);const g=c.createRadialGradient(x-k*.3,y-k*.35,k*.1,x,y,k);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.72,'rgba(255,236,245,.55)');g.addColorStop(.93,'rgba(247,186,214,.6)');g.addColorStop(1,'rgba(255,255,255,.25)');c.fillStyle=g;c.beginPath();c.arc(x,y,k,0,7);c.fill();c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(x-k*.35,y-k*.4,Math.max(1,k*.16),0,7);c.fill()}
  c.globalCompositeOperation='destination-out';siap=false;tg.classList.remove('siap');cv.style.opacity=1;akhir=null;n=0};
 const gosok=(x,y)=>{const L=W*.22;if(!akhir)akhir=[x,y];c.lineCap='round';c.lineJoin='round';c.strokeStyle='#000';c.lineWidth=L;c.beginPath();c.moveTo(...akhir);c.lineTo(x+.01,y);c.stroke();akhir=[x,y];letak(x,y);if(++n%14===0)semak()};
 const letak=(x,y)=>{const w=lap.clientWidth;lap.style.opacity=1;lap.style.transform=`translate(${x-w/2}px,${y-w*.1}px)`};
 const semak=()=>{const m=c.getImageData(0,0,cv.width,cv.height).data;let k=0,t=0;for(let i=3;i<m.length;i+=4*97){t++;if(m[i]<40)k++}if(k/t>.72)habis()};
 const habis=()=>{siap=true;cv.style.opacity=0;lap.style.opacity=0;tg.classList.add('siap');arah.textContent='Bersih! Ini kerja sebenar kami'};
 const titik=e=>{const r=tg.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 const mula=()=>{cancelAnimationFrame(auto);sentuh=true};
 tg.addEventListener('pointermove',e=>{if(siap)return;if(!sentuh){mula();akhir=null}gosok(...titik(e))});tg.addEventListener('pointerdown',e=>{if(siap)return;mula();akhir=null;gosok(...titik(e))});tg.addEventListener('pointerleave',()=>{akhir=null;if(sentuh)lap.style.opacity=0});tg.addEventListener('pointercancel',()=>{akhir=null;lap.style.opacity=0});
 // satu laluan pembuka: tunjuk caranya, kemudian berhenti
 const demo=()=>{if(tenang){gosok(W*.1,H*.2);gosok(W*.9,H*.2);akhir=null;lap.style.opacity=0;return}const P=[[.08,.16],[.88,.16],[.88,.4],[.12,.4]],t0=performance.now();const f=t=>{const u=Math.min(1,(t-t0)/2300),e=u<.5?2*u*u:1-(-2*u+2)**2/2,q=e*3,i=Math.min(2,q|0),k=q-i;gosok(W*(P[i][0]+(P[i+1][0]-P[i][0])*k),H*(P[i][1]+(P[i+1][1]-P[i][1])*k));if(u<1)auto=requestAnimationFrame(f);else akhir=null};auto=requestAnimationFrame(f)};
 const sedia=ulang=>{cancelAnimationFrame(auto);buih();arah.textContent='Lap buih, lihat kerja kami';if(!ulang){sentuh=false;demo()}else{sentuh=false;lap.style.opacity=0}};
 sedia();$('#semula').onclick=()=>sedia(true);let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;if(!siap)sedia(true)}})})();
// ---- Rumah
const peta=$('#peta');$$('.pin g').forEach(g=>g.innerHTML='<circle r="19"/><path d="M-8 0H8M0-8V8"/>');
const zon=z=>{peta.dataset.on=z;$$('[data-z]').forEach(e=>e.tagName==='BUTTON'?e.setAttribute('aria-pressed',e.dataset.z===z):e.classList.toggle('on',e.dataset.z===z));$$('[data-p]').forEach(p=>p.hidden=p.dataset.p!==z);const b=$(`.zc [data-z=${z}]`),r=b.parentElement;r.scrollTo({left:b.offsetLeft-r.offsetLeft-r.clientWidth/2+b.offsetWidth/2,behavior:tenang?'auto':'smooth'})};
$('#rumahku').addEventListener('click',e=>{const z=e.target.closest('[data-z]');z&&zon(z.dataset.z)});zon('sofa');
// ---- Hasil kerja
$$('[data-kj]').forEach(b=>b.onclick=()=>{$$('[data-kj]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-kp]').forEach(p=>p.hidden=p.dataset.kp!==b.dataset.kj)});
// ---- Pilihan, harga dan mesej
const baju=()=>Object.keys(ITEM).filter(k=>kira[k]),jumlah=()=>baju().reduce((a,k)=>a+kira[k]*ITEM[k][1],0),servis=()=>[...pilih].filter(s=>!(s==='Gosok baju'&&baju().some(k=>k[0]==='g'))&&!(s==='Lipat baju'&&baju().some(k=>k[0]==='b')));
const nilai=id=>$('#'+id).value.trim(),tarikh=v=>v?new Date(v+'T00:00').toLocaleDateString('ms-MY',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'belum pasti';
const mesej=()=>{const L=['Hi Flexible Cleaning, saya nak buat tempahan.',''];if(nilai('fn'))L.push('Nama: '+nilai('fn'));const s=servis();if(s.length)L.push('Servis: '+s.join(', '));baju().forEach(k=>L.push(`${ITEM[k][0]}: ${kira[k]} x RM${ITEM[k][1]}`));if(baju().length)L.push('Anggaran gosok dan lipat: RM'+jumlah());L.push('Tempat: '+$('[name=t]:checked').value+(nilai('fk')?', '+nilai('fk'):''),'Tarikh: '+tarikh(nilai('ft'))+(nilai('fm')?', '+nilai('fm'):''));if(nilai('fc'))L.push('Catatan: '+nilai('fc'));return L.join('\n')};
const kemas=()=>{for(const k in ITEM){const o=$(`[data-o=${k}]`);o.value=kira[k]||0;$(`[data-k=${k}][data-d="-1"]`).disabled=!kira[k]}
 $('#senarai').innerHTML=baju().map(k=>`<li><span>${ITEM[k][0]} x ${kira[k]}</span><span>RM${kira[k]*ITEM[k][1]}</span></li>`).join('');$('#kosong').hidden=!!baju().length;$('#jumlah').textContent='RM'+jumlah();
 $$('[data-s]').forEach(b=>b.setAttribute('aria-pressed',pilih.has(b.dataset.s)));$$('[data-tambah]').forEach(b=>{const a=pilih.has(b.dataset.tambah);b.classList.toggle('ok',a);b.textContent=a?'Dipilih, tekan untuk batal':'Pilih servis ini'});
 $('#dipilih').replaceChildren(...[...servis().map(s=>[s,()=>pilih.delete(s)]),...(baju().length?[[`Gosok dan lipat, RM${jumlah()}`,()=>baju().forEach(k=>delete kira[k])]]:[])].map(([t,f])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-label','Buang '+t);b.onclick=()=>{f();kemas()};return b}));
 const n=servis().length+(baju().length?1:0);$$('[data-kira]').forEach(i=>{i.hidden=!n;i.textContent=n});if(n)$('#es').hidden=true;$('#mesej').textContent=mesej()};
const tukar=s=>{pilih.has(s)?pilih.delete(s):pilih.add(s);kemas()};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s)tukar(b.dataset.s);else if(b.dataset.tambah)tukar(b.dataset.tambah);else if(b.dataset.k){const k=b.dataset.k;kira[k]=Math.min(99,Math.max(0,(kira[k]||0)+ +b.dataset.d));kemas()}});
$('#fs').onchange=e=>{if(e.target.value){pilih.add(e.target.value);e.target.value='';kemas()}};
const kini=new Date();$('#ft').min=new Date(kini-kini.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const f=$('#borang');f.addEventListener('input',e=>{const r=e.target.closest('.fd')?.querySelector('.er');if(r&&e.target.value.trim()){r.hidden=true;e.target.removeAttribute('aria-invalid')}$('#mesej').textContent=mesej()});
f.addEventListener('submit',e=>{e.preventDefault();const S=[];if(!servis().length&&!baju().length){$('#es').hidden=false;S.push($('#fs'))}for(const i of['fk','fn']){const x=$('#'+i),k=!x.value.trim();x.nextElementSibling.hidden=!k;k?x.setAttribute('aria-invalid','true'):x.removeAttribute('aria-invalid');if(k)S.push(x)}if(S.length)return S[0].focus();window.open(`https://wa.me/${WA}?text=${encodeURIComponent(mesej())}`,'_blank','noopener')});
kemas();
// ---- Bar bawah untuk telefon
const bar=$('.bar'),nampak=new Set();
const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?nampak.add(e.target):nampak.delete(e.target));bar.classList.toggle('on',!nampak.size)});io.observe($('.hero'));io.observe($('#tempah'));
