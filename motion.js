(function(){
  var reduce = false; var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- fundo vivo no topo ----------
  var hero = document.getElementById('inicio') || document.querySelector('section');
  if (hero) {
    var wrap = document.createElement('div'); wrap.className = 'hero-wrap';
    hero.parentNode.insertBefore(wrap, hero);
    wrap.innerHTML = '<div class="hero-fx" aria-hidden="true"><div class="grid-bg"></div><div class="halo"></div><div class="orb a"></div><div class="orb b"></div></div>';
    wrap.appendChild(hero); hero.classList.add('hero-in');
  }

  // ---------- menu fixo ----------
  var hd = document.querySelector('header');
  if (hd) { hd.classList.add('sticky'); addEventListener('scroll', function(){ hd.classList.toggle('scrolled', scrollY > 20); }, {passive:true}); }

  // ---------- carrossel de imagens ----------
  function slides(img, list, opts){
    opts = opts || {};
    var holder = document.createElement('div'); holder.className = 'slides';
    img.parentNode.insertBefore(holder, img); holder.appendChild(img);
    var imgs = [img];
    list.slice(1).forEach(function(it){
      var i2 = document.createElement('img'); i2.src = it.src; i2.alt = it.alt || ''; i2.className = 'layer'; i2.style.opacity = 0; i2.loading = 'lazy';
      holder.appendChild(i2); imgs.push(i2);
    });
    var dots = null, label = null;
    if (opts.dotsParent) {
      dots = document.createElement('div'); dots.className = 'dots';
      imgs.forEach(function(_, i){ var d = document.createElement('span'); if (!i) d.className = 'on'; d.addEventListener('click', function(){ go(i); restart(); }); dots.appendChild(d); });
      opts.dotsParent.appendChild(dots);
    }
    if (opts.labelParent) { label = document.createElement('div'); label.className = 'slide-label'; label.textContent = list[0].label || ''; opts.labelParent.appendChild(label); }
    var cur = 0, timer;
    function go(n){
      if (n === cur) return;
      imgs.forEach(function(im, k){ im.style.opacity = k === n ? 1 : 0; });
      cur = n;
      if (dots) [].forEach.call(dots.children, function(d, i){ d.className = i === cur ? 'on' : ''; });
      if (label) { label.style.opacity = 0; setTimeout(function(){ label.textContent = list[cur].label || ''; label.style.opacity = 1; }, 200); }
      if (opts.onChange) opts.onChange(cur);
    }
    function restart(){ clearInterval(timer); if (!reduce) timer = setInterval(function(){ go((cur + 1) % imgs.length); }, opts.every || 3500); }
    restart();
    return {go: go};
  }

  function tilt(area, box){
    if (calm) return;
    area.addEventListener('mousemove', function(ev){
      var r = area.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
      box.style.transform = 'perspective(1200px) rotateY(' + (x * 6) + 'deg) rotateX(' + (-y * 5) + 'deg)';
    });
    area.addEventListener('mouseleave', function(){ box.style.transform = ''; });
  }

  var isHome = !!document.getElementById('inicio');

  if (isHome) {
    // título com brilho
    var g = hero.querySelector('h1 span'); if (g) g.classList.add('grad');
    // frase que se escreve
    var p = hero.querySelector('p');
    var words = ['organizar suas finanças', 'acompanhar seus treinos', 'manter seus estudos em dia', 'ganhar produtividade'];
    if (p && !reduce) {
      p.innerHTML = 'Aplicativos e ferramentas modernas para <span class="rot"></span><span class="caret"></span>';
      var el = p.querySelector('.rot'), wi = 0, ci = 0, del = false;
      (function tick(){ var w = words[wi]; el.textContent = w.slice(0, ci);
        if (!del && ci < w.length) { ci++; setTimeout(tick, 55); }
        else if (!del) { del = true; setTimeout(tick, 1800); }
        else if (ci > 0) { ci--; setTimeout(tick, 28); }
        else { del = false; wi = (wi + 1) % words.length; setTimeout(tick, 300); } })();
    }
    // produtos: telas trocando no navegador e no celular
    var sets = {
      'fin': {w: ['fin-w1', 'fin-w2', 'fin-w4'], m: ['fin-m1', 'fin-m2', 'fin-m3']},
      'tre': {w: ['tre-w1', 'tre-p1', 'tre-p4', 'tre-p3'], m: ['tre-m1', 'tre-m3', 'tre-m2']},
      'est': {w: ['est-w1', 'est-w4', 'est-w6'], m: ['est-m1', 'est-m3', 'est-m2']}
    };
    document.querySelectorAll('#projetos article').forEach(function(a){
      var figs = a.querySelectorAll('figure'); if (!figs.length) return;
      var web = null, ph = null;
      figs.forEach(function(f){ if (f.classList.contains('phone')) ph = f; else if (!web) web = f; });
      if (!web) return;
      var wimg = web.querySelector('img'); var key = (wimg.getAttribute('src') || '').slice(0, 3); var s = sets[key];
      var box = web.parentNode.parentNode; box.classList.add('tilt'); tilt(a, box);
      if (s) {
        slides(wimg, s.w.map(function(k){ return {src: k + '.webp?v=1796148560'}; }), {dotsParent: web.parentNode});
        if (ph) { slides(ph.querySelector('img'), s.m.map(function(k){ return {src: k + '.webp?v=1796148560'}; }), {every: 3500}); }
      }
      if (ph) ph.parentNode.classList.add('float');
    });
  } else if (hero) {
    // páginas de detalhe: vitrine animada no topo com todas as telas
    var webFigs = [], phoneFigs = [];
    document.querySelectorAll('figure').forEach(function(f){ (f.classList.contains('phone') ? phoneFigs : webFigs).push(f); });
    function cap(f){ var t = f.parentNode.querySelector('p'); return t ? t.textContent.trim() : (f.querySelector('img').alt || ''); }
    if (webFigs.length) {
      var sc = document.createElement('div'); sc.className = 'showcase';
      var w = webFigs[0].cloneNode(true); w.classList.remove('zoom-fig'); w.style.boxShadow = '0 40px 100px rgba(0,0,0,.55), 0 0 0 1px #2B2D52';
      var wcol = document.createElement('div'); wcol.className = 'sc-web'; wcol.appendChild(w); sc.appendChild(wcol);
      var pcol = null;
      if (phoneFigs.length) { pcol = document.createElement('div'); pcol.className = 'sc-phone float'; var pclone = phoneFigs[0].cloneNode(true); pclone.style.transform = 'rotate(4deg)'; pcol.appendChild(pclone); sc.appendChild(pcol); }
      hero.appendChild(sc);
      slides(w.querySelector('img'), webFigs.map(function(f){ var i = f.querySelector('img'); return {src: i.getAttribute('src'), alt: i.alt, label: cap(f)}; }), {dotsParent: wcol, labelParent: wcol, every: 3800});
      if (pcol) slides(pcol.querySelector('img'), phoneFigs.map(function(f){ return {src: f.querySelector('img').getAttribute('src')}; }), {every: 3000});
      tilt(sc, wcol);
    }
    webFigs.forEach(function(f){ f.classList.add('zoom-fig'); });
    phoneFigs.forEach(function(f, i){ f.style.animation = 'float 5s ease-in-out ' + (i * 0.6) + 's infinite'; });
  }

  // ---------- aparecer ao rolar ----------
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, {threshold: .12});
  var targets = [];
  if (isHome) {
    document.querySelectorAll('#projetos article, #projetos > div:first-child, #sobre > div, #contato > div').forEach(function(el){ targets.push(el); });
  } else {
    document.querySelectorAll('section').forEach(function(s, i){
      if (s.closest('.hero-wrap')) return;
      s.querySelectorAll('h2').forEach(function(h){ targets.push(h.parentNode); });
      s.querySelectorAll('[style*="display: grid"] > div, [style*="justify-content: center"] > div').forEach(function(c){ targets.push(c); });
    });
  }
  targets.forEach(function(el){
    if (el.classList.contains('reveal')) return;
    el.classList.add('reveal');
    var sib = [].indexOf.call(el.parentNode.children, el);
    el.style.transitionDelay = (el.tagName === 'ARTICLE' ? 0 : Math.min(sib % 3, 2) * 0.1) + 's';
    io.observe(el);
  });
})();
