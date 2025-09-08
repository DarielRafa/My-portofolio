 // Smooth active state on scroll
    const sections = [...document.querySelectorAll('section[id]')];
    const navLinks = [...document.querySelectorAll('.nav-link')];
    const toTop = document.getElementById('toTop');

    // Reveal on view
    const revealObs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('visible');
          revealObs.unobserve(e.target);
        }
      })
    },{threshold:.18});
    document.querySelectorAll('[data-reveal]').forEach(el=>revealObs.observe(el));

    // Nav active + back to top visibility
    const sectionObs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        const id = e.target.id;
        const link = navLinks.find(a=>a.getAttribute('href') === '#$ {id}');
        if(e.isIntersecting){
          navLinks.forEach(a=>a.classList.remove('active'));
          if(link) link.classList.add('active');
        }
        const showTop = window.scrollY > 600 || (sections[0] && !sections[0].isIntersecting);
        toTop.classList.toggle('show', showTop);
      })
    },{threshold:.6});
    sections.forEach(s=>sectionObs.observe(s));

    // Back to top action
    toTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

    // Animate skill bars & numbers when visible
    const skills = document.querySelectorAll('.skill');
    const skillObs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(!e.isIntersecting) return;
        const skill = e.target;
        const target = +skill.dataset.skill;
        const fill = skill.querySelector('.fill');
        const val = skill.querySelector('.val');
        // width animation
        fill.animate([{width:'0%'},{width: target+'%'}], {duration: 1200, fill:'forwards', easing:'cubic-bezier(.22,.61,.36,1)'});
        // text counter
        let n = 0; const dur = 1200; const start = performance.now();
        function step(t){
          const p = Math.min(1, (t-start)/dur); n = Math.round(p*target); val.textContent = n + '%'; if(p<1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        skillObs.unobserve(skill);
      })
    },{threshold:.5});
    skills.forEach(s=>skillObs.observe(s));

    // Count up stats
    const counters = document.querySelectorAll('[data-count]');
    const countObs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(!e.isIntersecting) return;
        const el = e.target; const to = +el.dataset.count; const start = performance.now(); const dur = 1300;
        function frame(t){ const p = Math.min(1, (t-start)/dur); el.textContent = Math.floor(p*to) + (to >= 10 ? '+' : ''); if(p<1) requestAnimationFrame(frame); }
        requestAnimationFrame(frame);
        countObs.unobserve(el);
      })
    },{threshold:.8});
    counters.forEach(c=>countObs.observe(c));

    // Smooth anchor scroll for internal links (without hash jump flicker)
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', e=>{
        const href = a.getAttribute('href');
        if(href.length > 1){
          e.preventDefault();
          document.querySelector(href).scrollIntoView({behavior:'smooth'});
          history.pushState(null, '', href);
        }
      });
    });