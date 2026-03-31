/* site-components.js — 共用導覽列與頁尾注入 */
(function(){
  // ── 判斷目前頁面 ──
  const path = location.pathname;
  const page = path.split('/').pop() || 'index.html';

  const PAGES = [
    { href:'index.html',       label:'首頁',     key:'index'      },
    { href:'about.html',       label:'學校介紹', key:'about'      },
    { href:'departments.html', label:'科別介紹', key:'departments'},
    { href:'admission.html',   label:'入學資訊', key:'admission'  },
  ];

  function isActive(href){
    if(href==='index.html') return page===''||page==='index.html';
    return page===href;
  }

  // ── 頂部導覽列 ──
  const navHTML = `
<nav class="site-nav" id="siteNav">
  <div class="site-nav-inner">
    <a href="index.html" class="site-logo">
      <div class="site-logo-emblem">🏛️</div>
      <div class="site-logo-text">
        <span class="site-logo-tc">國立湘南高級中學</span>
        <span class="site-logo-en">Xiangnan Senior High School</span>
      </div>
    </a>
    <div class="site-nav-links">
      ${PAGES.map(p=>`<a href="${p.href}" class="site-nav-link${isActive(p.href)?' active':''}">${p.label}</a>`).join('')}
      <a href="admission.html#apply" class="site-nav-link site-nav-cta">立即申請</a>
    </div>
    <button class="site-nav-burger" id="navBurger" aria-label="選單">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>
<div class="mobile-menu" id="mobileMenu">
  ${PAGES.map(p=>`<a href="${p.href}"${isActive(p.href)?' class="active"':''}>${p.label}</a>`).join('')}
  <a href="admission.html#apply" style="color:var(--gold-lt);font-weight:700;">✦ 立即申請入學</a>
</div>`;

  // ── 頁尾 ──
  const footerHTML = `
<footer class="site-footer">
  <div class="site-footer-inner">
    <div class="footer-brand">
      <div class="footer-brand-name">國立湘南高級中學</div>
      <div class="footer-brand-en">National Xiangnan Senior High School</div>
      <p class="footer-brand-desc">全台唯一大學制高中，教育部正式認可。<br>國中畢業直接入學，修業5至7年，<br>畢業取得學士學位。</p>
    </div>
    <div>
      <div class="footer-col-title">關於學校</div>
      <ul class="footer-col-links">
        <li><a href="about.html#about">學校簡介</a></li>
        <li><a href="about.html#history">發展歷程</a></li>
        <li><a href="about.html#founders">創辦人與校長</a></li>
        <li><a href="about.html#reform">為何大學制高中</a></li>
        <li><a href="about.html#tram">校園輕軌</a></li>
      </ul>
    </div>
    <div>
      <div class="footer-col-title">學術單位</div>
      <ul class="footer-col-links">
        <li><a href="departments.html">科別總覽</a></li>
        <li><a href="about.html#colleges">十大學院</a></li>
        <li><a href="about.html#science">理學院榮耀</a></li>
        <li><a href="about.html#abroad">留學制度</a></li>
        <li><a href="about.html#grad">外語畢業門檻</a></li>
      </ul>
    </div>
    <div>
      <div class="footer-col-title">入學資訊</div>
      <ul class="footer-col-links">
        <li><a href="admission.html#timeline">重要時程</a></li>
        <li><a href="admission.html#exam">學力測驗</a></li>
        <li><a href="admission.html#apply">申請入學</a></li>
        <li><a href="admission.html#conditions">錄取條件</a></li>
        <li><a href="admission.html#flow">錄取流程</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span class="footer-bottom-copy">© 2024 國立湘南高級中學 教務處招生組 版權所有</span>
    <span class="footer-bottom-notice">本網站資料依113學年度官方簡章整理，如有異動以學校公告為準</span>
  </div>
</footer>`;

  // ── 注入 DOM ──
  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  // ── 漢堡選單 ──
  document.getElementById('navBurger').addEventListener('click', ()=>{
    document.getElementById('mobileMenu').classList.toggle('open');
  });

  // ── scroll fade-in ──
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); });
  }, {rootMargin:'0px 0px -60px 0px'});
  document.querySelectorAll('.fade-in').forEach(el=>obs.observe(el));
})();
