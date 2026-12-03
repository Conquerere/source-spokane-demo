// The Source Spokane demo — small, dependency-free enhancements.
(function(){
  var nav=document.getElementById('site-nav'), toggle=document.querySelector('.menu-toggle'), closeBtn=document.querySelector('.nav-close'), scrim=null;
  function openNav(){nav.classList.add('open');toggle.setAttribute('aria-expanded','true');document.body.classList.add('nav-open');
    scrim=document.createElement('div');scrim.className='scrim';scrim.addEventListener('click',closeNav);document.body.appendChild(scrim);
    var f=nav.querySelector('a,button');f&&f.focus();}
  function closeNav(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');document.body.classList.remove('nav-open');if(scrim){scrim.remove();scrim=null;}toggle.focus();}
  if(toggle){toggle.addEventListener('click',function(){nav.classList.contains('open')?closeNav():openNav();});}
  if(closeBtn){closeBtn.addEventListener('click',closeNav);}
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){
    document.querySelectorAll('.sub-toggle[aria-expanded="true"]').forEach(function(b){b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).classList.remove('open');b.focus();});
    if(nav&&nav.classList.contains('open'))closeNav();}});
  // focus trap in mobile drawer
  if(nav)nav.addEventListener('keydown',function(e){if(e.key!=='Tab'||!nav.classList.contains('open'))return;
    var f=[].filter.call(nav.querySelectorAll('a,button'),function(el){return el.offsetParent!==null;});var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}});
  // dropdowns (disclosure pattern)
  document.querySelectorAll('.sub-toggle').forEach(function(btn){
    var menu=document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click',function(e){e.stopPropagation();var o=btn.getAttribute('aria-expanded')==='true';btn.setAttribute('aria-expanded',String(!o));menu.classList.toggle('open',!o);});
    btn.parentElement.addEventListener('focusout',function(e){if(window.innerWidth>1060&&!btn.parentElement.contains(e.relatedTarget)){btn.setAttribute('aria-expanded','false');menu.classList.remove('open');}});
  });
  document.addEventListener('click',function(e){if(window.innerWidth<=1060)return;document.querySelectorAll('.sub-toggle[aria-expanded="true"]').forEach(function(b){if(!b.parentElement.contains(e.target)){b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).classList.remove('open');}});});

  // Demo forms: validate, never send anything.
  function validate(scope){
    var ok=true,first=null;
    scope.querySelectorAll('input,select,textarea').forEach(function(el){
      if(el.closest('[hidden]'))return;
      var err=document.getElementById(el.id+'-err'); var valid=el.checkValidity();
      if(el.type==='checkbox'&&el.dataset.group){ // at least one in group
        var g=scope.querySelectorAll('[data-group="'+el.dataset.group+'"]'); valid=[].some.call(g,function(c){return c.checked;})||!el.closest('fieldset').dataset.required;
        err=document.getElementById(el.dataset.group+'-err');
      }
      el.setAttribute('aria-invalid',valid?'false':'true');
      if(err)err.textContent=valid?'':(el.dataset.msg||'Please complete this field.');
      if(!valid){ok=false;first=first||el;}
    });
    if(first)first.focus();
    return ok;
  }
  document.querySelectorAll('form[data-demo]').forEach(function(form){
    var status=form.querySelector('.form-status');
    form.setAttribute('novalidate','');
    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(!validate(form))return;
      status.hidden=false;
      status.textContent='Demo only: your form looks good, but nothing was sent. On the live site this would go straight to The Source Spokane.';
      status.focus();
    });
    // multi-step
    var steps=form.querySelectorAll('.step');
    if(steps.length){
      var idx=0, marks=form.querySelectorAll('.steps li');
      function show(i){steps.forEach(function(s,j){s.hidden=j!==i;});marks.forEach(function(m,j){m.classList.toggle('done',j<i);if(j===i)m.setAttribute('aria-current','step');else m.removeAttribute('aria-current');});idx=i;
        var h=steps[i].querySelector('h3');if(h){h.setAttribute('tabindex','-1');h.focus();}}
      form.querySelectorAll('[data-next]').forEach(function(b){b.addEventListener('click',function(){if(validate(steps[idx]))show(idx+1);});});
      form.querySelectorAll('[data-prev]').forEach(function(b){b.addEventListener('click',function(){show(idx-1);});});
    }
  });
})();
// Click-to-load video facade: the third-party player only loads after the user presses play.
document.querySelectorAll('.video-play[data-embed]').forEach(function(btn){
  btn.addEventListener('click',function(){
    var f=document.createElement('iframe');
    f.src=btn.dataset.embed; f.title=btn.dataset.title||'Video'; f.className='video-frame';
    f.setAttribute('allow','autoplay; encrypted-media; picture-in-picture; fullscreen'); f.setAttribute('allowfullscreen','');
    f.setAttribute('tabindex','0');
    btn.replaceWith(f); f.focus();
  });
});
