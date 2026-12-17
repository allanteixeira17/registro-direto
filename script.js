/* Interações do site Registro Direto. */
(() => {
  'use strict';
  document.documentElement.classList.add('js-ready');
  const WHATSAPP_NUMBER = '5584994541063'; /* +55 84 99454-1063 */
  const DEFAULT_MESSAGE = 'Olá! Gostaria de verificar a disponibilidade da minha marca no INPI.';
  const FIELD_LABELS = {
    nome: 'Nome',
    email: 'E-mail',
    telefone: 'Telefone / WhatsApp',
    marca: 'Marca',
    mensagem: 'Mensagem'
  };
  const FORM_INTROS = {
    viabilidade: '*Solicitação de análise de viabilidade — Registro Direto*',
    contato: '*Novo contato pelo site — Registro Direto*'
  };
  const yearNodes = document.querySelectorAll('[data-year]');
  yearNodes.forEach((node) => { node.textContent = String(new Date().getFullYear()); });

  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.main-nav');
  const closeMenu = () => {
    if (!menuButton || !menu) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
    menuButton.setAttribute('aria-label', 'Abrir menu');
  };
  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      menu.classList.toggle('is-open', open);
    });
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', (event) => {
      if (menu.classList.contains('is-open') && !menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  const whatsappUrl = (message) => {
    if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) return null;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message || DEFAULT_MESSAGE)}`;
  };
  document.querySelectorAll('.js-whatsapp').forEach((link) => {
    const url = whatsappUrl(link.dataset.message);
    if (url) {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        const href = link.getAttribute('href') || '';
        const target = href.startsWith('#') ? document.querySelector(href) : null;
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          const message = target.querySelector('.form-message');
          if (message) {
            message.textContent = 'O WhatsApp será ativado após a configuração do número oficial da empresa.';
            message.dataset.state = 'error';
          }
        } else if (href) {
          window.location.assign(href);
        }
      });
    }
  });

  const setFormMessage = (form, text, state) => {
    const output = form.querySelector('.form-message');
    if (!output) return;
    output.textContent = text;
    output.dataset.state = state;
  };
  const validateForm = (form) => {
    const fields = [...form.querySelectorAll('input[required],textarea[required]')];
    let firstInvalid = null;
    fields.forEach((field) => {
      const valid = field.checkValidity();
      field.setAttribute('aria-invalid', String(!valid));
      if (!valid && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      setFormMessage(form, firstInvalid.validity.typeMismatch ? 'Informe um e-mail válido.' : 'Confira os campos obrigatórios antes de continuar.', 'error');
      return false;
    }
    const honeypot = form.querySelector('.honeypot');
    if (honeypot && honeypot.value.trim()) return false;
    return true;
  };
  document.querySelectorAll('.js-lead-form').forEach((form) => {
    form.addEventListener('input', (event) => {
      if (event.target.matches('input,textarea')) {
        event.target.removeAttribute('aria-invalid');
        if (form.querySelector('[aria-invalid="true"]') === null) setFormMessage(form, 'Preencha os dados para iniciar seu atendimento.', '');
      }
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validateForm(form)) return;
      if (!WHATSAPP_NUMBER) {
        setFormMessage(form, 'O envio pelo WhatsApp ainda não está ativo. Fale conosco pelo Instagram enquanto isso.', 'error');
        return;
      }
      const values = new FormData(form);
      const summary = [...values.entries()]
        .filter(([key, value]) => key !== 'website' && key !== 'consentimento' && String(value).trim())
        .map(([key, value]) => `${FIELD_LABELS[key] || key}: ${String(value).trim()}`)
        .join('\n');
      const intro = FORM_INTROS[form.dataset.formKind] || FORM_INTROS.contato;
      const url = whatsappUrl(`${intro}\n\n${summary}\n\n*Enviado pelo site registrodireto.com.br*`);
      if (url) {
        const opened = window.open(url, '_blank');
        if (opened) {
          try { opened.opener = null; } catch (_) { /* noop */ }
          setFormMessage(form, 'Tudo certo! O WhatsApp foi aberto com sua mensagem pronta — é só enviar para concluir.', 'success');
        } else {
          setFormMessage(form, 'Abrindo o WhatsApp para concluir o envio…', 'success');
          window.location.assign(url);
        }
      }
    });
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const sections = [...document.querySelectorAll('main section[id]')];
  const navAnchors = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  if (sections.length && navAnchors.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navAnchors.forEach((anchor) => {
          if (anchor.getAttribute('href') === `#${entry.target.id}`) anchor.setAttribute('aria-current', 'location');
          else anchor.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    sections.forEach((section) => spy.observe(section));
  }

  const cookieBanner = document.querySelector('[data-cookie-banner]');
  const cookieButton = document.querySelector('[data-cookie-accept]');
  const cookieInfoButton = document.querySelector('[data-cookie-info]');
  const cookieDialog = document.querySelector('[data-cookie-dialog]');
  if (cookieInfoButton && cookieDialog) cookieInfoButton.addEventListener('click', () => cookieDialog.showModal());
  if (cookieDialog) cookieDialog.addEventListener('click', (event) => {
    if (event.target === cookieDialog) cookieDialog.close();
  });
  try {
    if (cookieBanner && localStorage.getItem('rd-cookie-notice') !== 'accepted') cookieBanner.hidden = false;
    if (cookieButton) cookieButton.addEventListener('click', () => {
      localStorage.setItem('rd-cookie-notice', 'accepted');
      cookieBanner.hidden = true;
    });
  } catch (_) {
    if (cookieBanner) cookieBanner.hidden = false;
    if (cookieButton) cookieButton.addEventListener('click', () => { cookieBanner.hidden = true; });
  }

  document.querySelectorAll('details.faq-item').forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) document.querySelectorAll('details.faq-item[open]').forEach((other) => { if (other !== item) other.open = false; });
    });
  });

  const categoryButtons = document.querySelectorAll('[data-category-filter]');
  const categoryArticles = document.querySelectorAll('[data-article-category]');
  categoryButtons.forEach((button) => button.addEventListener('click', () => {
    const category = button.dataset.categoryFilter;
    categoryButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    categoryArticles.forEach((article) => {
      article.hidden = category !== 'all' && article.dataset.articleCategory !== category;
    });
  }));
})();

/* Rastro de luz do mouse no fundo (verde e azul da marca): transparente e some por completo */
(function(){
  var fine=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var calm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!fine||calm)return;
  var cv=document.createElement('canvas');
  cv.className='trail-canvas';cv.setAttribute('aria-hidden','true');
  document.body.appendChild(cv);
  var ctx=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2),W=0,H=0;
  function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
  size();addEventListener('resize',size);
  var pts=[],last=null,raf=null,LIFE=900;
  function dot(x,y,r,a,rgb){
    var g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,6.2832);ctx.fill();
  }
  function frame(now){
    ctx.clearRect(0,0,W,H);
    pts=pts.filter(function(p){return now-p.t<LIFE});
    for(var i=0;i<pts.length;i++){
      var p=pts[i],k=1-(now-p.t)/LIFE;k=k*k;
      dot(p.x,p.y,34*(.6+.4*k),.05*k,'89,164,81');
      dot(p.x,p.y,16,.03*k,'120,170,230');
    }
    raf=pts.length?requestAnimationFrame(frame):null;
    if(!pts.length)ctx.clearRect(0,0,W,H);
  }
  addEventListener('pointermove',function(e){
    var x=e.clientX,y=e.clientY,t=performance.now();
    if(last){
      var dx=x-last.x,dy=y-last.y,d=Math.sqrt(dx*dx+dy*dy),n=Math.max(1,Math.ceil(d/14));
      for(var k=1;k<=n;k++)pts.push({x:last.x+dx*k/n,y:last.y+dy*k/n,t:t});
    }
    last={x:x,y:y};
    if(pts.length>180)pts.splice(0,pts.length-180);
    if(!raf)raf=requestAnimationFrame(frame);
  },{passive:true});
  document.addEventListener('pointerleave',function(){last=null});
})();
