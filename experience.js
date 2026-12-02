const photos=[...document.querySelectorAll('.photo-open')];
const photoDialog=document.querySelector('#photo-dialog');
let currentPhoto=0;
function displayPhoto(index){currentPhoto=(index+photos.length)%photos.length;const photo=photos[currentPhoto];document.querySelector('#photo-display').src=photo.dataset.photo;document.querySelector('#photo-display').alt=photo.dataset.caption;document.querySelector('#photo-caption').textContent=photo.dataset.caption;}
photos.forEach((photo,index)=>photo.addEventListener('click',()=>{displayPhoto(index);photoDialog.showModal();}));
document.querySelector('.photo-close')?.addEventListener('click',()=>photoDialog.close());
document.querySelector('#photo-next')?.addEventListener('click',()=>displayPhoto(currentPhoto+1));
document.querySelector('#photo-prev')?.addEventListener('click',()=>displayPhoto(currentPhoto-1));
photoDialog?.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();displayPhoto(currentPhoto+1);}if(e.key==='ArrowLeft'){e.preventDefault();displayPhoto(currentPhoto-1);}});
photoDialog?.addEventListener('click',e=>{if(e.target!==photoDialog)return;const r=photoDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)photoDialog.close();});
const delivery={discover:['Start with the problem','Understand before you build.','Map the people, workflows and outcomes. Agree the requirements, access ownership and acceptance criteria before choosing the implementation.'],build:['Turn the brief into something useful','Build around the way people work.','Translate agreed requirements into a practical website, platform or workflow. Review the experience with the people who will use it and refine against the agreed goals.'],connect:['Bring the pieces together','Make information flow.','Identify the integrations, reporting and automation that matter. Agree who owns the data and access, then test how the pieces work together.'],evolve:['Keep the system in good hands','Launch is the start of the relationship.','Plan the handover, maintenance, change process and support responsibilities. Keep a prioritised improvement backlog as the organisation’s needs evolve.']};
document.querySelectorAll('[data-delivery]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-delivery]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));const d=delivery[button.dataset.delivery];document.querySelector('#delivery-kicker').textContent=d[0];document.querySelector('#delivery-title').textContent=d[1];document.querySelector('#delivery-text').textContent=d[2];}));
const progress=document.querySelector('.reading-progress');
let pending=false;
function showProgress(){const height=document.documentElement.scrollHeight-innerHeight;progress.style.width=(height>0?Math.min(100,scrollY/height*100):0)+'%';pending=false;}
window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(showProgress);}},{passive:true});
window.addEventListener('resize',showProgress);showProgress();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('experience-reveal');observer.unobserve(entry.target);}});},{threshold:.08});document.querySelectorAll('.section-heading,.community-stories article,.content-card,.growth-partners article,.closing-cta').forEach(el=>observer.observe(el));}

document.querySelectorAll('[data-slideshow]').forEach(carousel=>{
  const slides=[...carousel.querySelectorAll('.sport-slide')];
  const dots=[...carousel.querySelectorAll('[data-slide-to]')];
  const toggle=carousel.querySelector('[data-slide-toggle]');
  const status=carousel.querySelector('[data-slide-status]');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let index=0,playing=!motion.matches,timer=null,hovered=false,focused=false,onScreen=true;
  function show(next){
    index=(next+slides.length)%slides.length;
    slides.forEach((slide,i)=>{slide.hidden=i!==index;});
    dots.forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===index)));
    status.textContent=`${index+1} / ${slides.length}`;
  }
  function sync(){
    if(timer!==null){clearInterval(timer);timer=null;}
    toggle.textContent=playing?'Pause slideshow':'Play slideshow';
    status.setAttribute('aria-live',playing?'off':'polite');
    if(playing&&!hovered&&!focused&&onScreen&&!document.hidden&&!photoDialog?.open){timer=setInterval(()=>show(index+1),5000);}
  }
  function manual(next){playing=false;show(next);sync();}
  carousel.querySelector('[data-slide-prev]').addEventListener('click',()=>manual(index-1));
  carousel.querySelector('[data-slide-next]').addEventListener('click',()=>manual(index+1));
  dots.forEach(dot=>dot.addEventListener('click',()=>manual(Number(dot.dataset.slideTo))));
  toggle.addEventListener('click',()=>{playing=!playing;sync();});
  carousel.addEventListener('mouseenter',()=>{hovered=true;sync();});
  carousel.addEventListener('mouseleave',()=>{hovered=false;sync();});
  carousel.addEventListener('focusin',()=>{focused=true;sync();});
  carousel.addEventListener('focusout',e=>{focused=carousel.contains(e.relatedTarget);sync();});
  carousel.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();manual(index-1);}if(e.key==='ArrowRight'){e.preventDefault();manual(index+1);}});
  document.addEventListener('visibilitychange',sync);
  photoDialog?.addEventListener('close',sync);
  carousel.querySelectorAll('.photo-open').forEach(button=>button.addEventListener('click',sync));
  motion.addEventListener('change',()=>{if(motion.matches)playing=false;sync();});
  if('IntersectionObserver' in window){
    onScreen=false;
    new IntersectionObserver(entries=>{onScreen=entries[0].isIntersecting;sync();},{threshold:.15}).observe(carousel);
  }
  show(0);sync();
});
