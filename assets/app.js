
(function(){
  // Scroll-reveal observer
  var els = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function(el){ io.observe(el); });
  } else {
    els.forEach(function(el){ el.classList.add('revealed'); });
  }

  // Filter buttons (events / countries / categories)
  document.querySelectorAll('[data-filter-group]').forEach(function(group){
    var targetId = group.getAttribute('data-filter-group');
    var container = document.getElementById(targetId);
    if (!container) return;
    group.querySelectorAll('.filter-btn').forEach(function(btn){
      btn.addEventListener('click', function(){
        group.querySelectorAll('.filter-btn').forEach(function(b){ b.classList.remove('active'); });
        btn.classList.add('active');
        var val = btn.getAttribute('data-filter');
        container.querySelectorAll('[data-cat]').forEach(function(card){
          card.style.display = (val === 'all' || card.getAttribute('data-cat') === val) ? '' : 'none';
        });
      });
    });
  });

  // Ambient desert sand particles on homepage hero
  var canvas = document.getElementById('sand-canvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var ctx = canvas.getContext('2d');
    var particles = [];
    function resize(){
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);
    for (var i = 0; i < 48; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.2 + 0.6,
        vx: Math.random() * 0.9 + 0.35,
        vy: (Math.random() - 0.5) * 0.25,
        a: Math.random() * 0.55 + 0.15
      });
    }
    function tick(){
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x > canvas.width) p.x = -5;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.fillStyle = 'rgba(244,213,141,' + p.a + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
})();
