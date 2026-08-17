const THEME_KEY = 'mg-theme';
let storedTheme = localStorage.getItem(THEME_KEY);
let currentTheme = storedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.documentElement.setAttribute('data-theme', currentTheme);

document.addEventListener('DOMContentLoaded', function() {
  document.body.classList.add('page-loaded');
  
  const themeBtn = document.querySelector('#theme-toggle-btn');
  if(themeBtn) {
    themeBtn.addEventListener('click', function() {
      let nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      try {
        localStorage.setItem(THEME_KEY, nextTheme);
      } catch(e) {
        console.log("Error saving theme", e);
      }
    });
  }
});

const PROJECTS = [
  {id:1, title:"EBS Logo", cat:"logo", catLabel:"Logo", year:'2026', client:"EBS Logo", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786743458/LOGO1.jpg", desc:"EBS Logo design", level:"Junior"},
  {id:2, title:"AK Monogram Logo", cat:"logo", catLabel:"Logo", year:'2026', client:"AK Monogram Logo", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786743453/logo.jpg", desc:"AK monogram logo design", level:"Junior"},
  {id:3, title:"Temer Properties Promo", cat:"flyer", catLabel:"Flyer", year:'2026', client:"Temer Properties", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786976541/Temer1.png ", desc:"Temer Properties promo design", level:"Junior"},
  {id:4, title:"Burger Special Promo", cat:"social", catLabel:"Social Media", year:'2026', client:"Burger Special", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786740909/Burger.png", desc:"Burger special social media design", level:"Junior"},
  {id:5, title:"Gentle Marketing Consultant", cat:"social", catLabel:"Social Media", year:'2026', client:"Gentle Marketing Consultant", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786743462/Service.png", desc:"Social media design for a marketing consultant", level:"Junior"},
  {id:6, title:"9th Birthday Wish", cat:"social", catLabel:"Social Media", year:'2026', client:"Birthday Wish", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786740894/Birthday.png", desc:"Birthday social media design", level:"Junior"},
  {id:7, title:"Yoga Fitness", cat:"poster", catLabel:"Poster", year:'2026', client:"Yoga Fitness", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786740904/Fitness.jpg", desc:"Yoga fitness promotional poster design", level:"Junior"},
  {id:8, title:"Cafe Promo", cat:"social", catLabel:"Social Media", year:'2026', client:"Cafe Promo", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786740898/Cafe.jpg", desc:"Cafe promotion social media design", level:"Medium"},
  {id:9, title:"Coffee Time Promo", cat:"social", catLabel:"Social Media", year:'2026', client:"Coffee Time", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786740899/Cofee_time.jpg", desc:"Coffee time social media design", level:"Medium"},
  {id:10, title:"Nike Big Sell", cat:"social", catLabel:"Social Media", year:'2026', client:"Nike Big Sell", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786743518/Nike.png", desc:"Nike sales campaign design", level:"Medium"},
  {id:11, title:"Wireless Headphones Promo", cat:"social", catLabel:"Social Media", year:'2026', client:"Wireless Headphones", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786784536/Port3.png", desc:"Wireless headphones promo design", level:"Medium"},
  {id:12, title:"Kids Shoe Promo", cat:"social", catLabel:"Social Media", year:'2026', client:"Kids Shoe", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786743458/Shoe.png", desc:"Kids shoe social media design", level:"Medium"},
  {id:13, title:"Ananika Medical Center Promo", cat:"social", catLabel:"Social Media", year:'2026', client:"Ananika Medical Center", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786784550/20260815_115634.png", desc:"Medical center promo design", level:"Advanced"},
  {id:14, title:"Coin Market Logo", cat:"logo", catLabel:"Logo", year:'2026', client:"Coin Market", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786740906/Coinmarket_logo.jpg", desc:"Coin Market logo design", level:"Advanced"},
  {id:15, title:"Fitness Training Promo", cat:"social", catLabel:"Social Media", year:'2026', client:"Fitness Training", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786740899/Fitness2.jpg", desc:"Fitness training promo design", level:"Advanced"},
  {id:16, title:"Goora Delivery Logo", cat:"logo", catLabel:"Logo", year:'2026', client:"Goora Delivery", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786743467/Guzo_logo.png", desc:"Goora Delivery logo design", level:"Advanced"},
  {id:17, title:"Goora Delivery Promo 1", cat:"social", catLabel:"Social Media", year:'2026', client:"Goora Delivery", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786743453/Goora1.jpg", desc:"Goora Delivery promo design 1", level:"Advanced"},
  {id:18, title:"Neke Tewled Logo", cat:"logo", catLabel:"Logo", year:'2026', client:"Neke Tewled", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786740912/Generation_logo.png", desc:"Neke Tewled logo design", level:"Advanced"},
  {id:19, title:"Goora Delivery Promo 2", cat:"social", catLabel:"Social Media", year:'2026', client:"Goora Delivery", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786743453/Goora3.jpg", desc:"Goora Delivery promo design 2", level:"Advanced"},
  {id:20, title:"Temer Properties Flyer 2", cat:"flyer", catLabel:"Flyer", year:'2026', client:"Temer Properties", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786743528/Temer1.png", desc:"Temer Properties flyer design 2", level:"Advanced"},
  {id:21, title:"Guzo Automotive Logo", cat:"logo", catLabel:"Logo", year:'2026', client:"Guzo Automotive", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786976461/Enat_burger1.png", desc:"Guzo Automotive logo design", level:"Advanced"},
  {id:22, title:"Master Graphics Logo", cat:"logo", catLabel:"Logo", year:'2026', client:"Master Graphics", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786743453/Master_logo.jpg", desc:"Master Graphics logo design", level:"Advanced"},
  {id:23, title:"Enat Burger 20% OFF", cat:"social", catLabel:"Social Media", year:'2026', client:"Enat Burger", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786976533/Enat_burger2.png", desc:"Enat Burger promotional social media campaign", level:"Advanced"},
  {id:24, title:"Enat Burger Promo", cat:"social", catLabel:"Social Media", year:'2026', client:"Enat Burger", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786976461/Enat_burger1.png", desc:"Enat Burger promotional social media campaign", level:"Advanced"},
  {id:25, title:"Go To America", cat:"flyer", catLabel:"Flyer", year:'2026', client:"Go To America", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786976475/goto_america.png", desc:"Study and travel promotional flyer", level:"Advanced"},
  {id:26, title:"Social Media Prison", cat:"thumbnail", catLabel:"Thumbnail", year:'2026', client:"Social Media Campaign", img:"https://res.cloudinary.com/b8srslvg/image/upload/v1786976476/Thumbnail_of_prison.png", desc:"High-impact YouTube thumbnail concept", level:"Advanced"}
];


const LEVELS = {
  junior: { label: 'Junior', text: 'The work I created when I first started learning graphic design.' },
  medium: { label: 'Medium', text: 'Projects I created after gaining some experience and building on what I learned at the beginning.' },
  advanced: { label: 'Advanced', text: 'More refined projects that reflect stronger skills, experience, and confidence in graphic design.' }
};

function createCardHTML(p, i) {
  return '<article class="project-card" data-reveal style="--d:'+((i%6)*0.06)+'s" data-id="'+p.id+'">'+
    '<div class="card-image-wrapper"><img src="'+p.img+'" alt="'+p.title+'" loading="lazy">'+
    '<button class="card-overlay-btn" data-lb="'+p.id+'" aria-label="Preview"><span>⤢</span></button></div>'+
    '<div class="card-content"><span class="badge-outline badge-gradient" style="align-self:flex-start">'+p.catLabel+'</span>'+
    '<h3>'+p.title+'</h3><p>'+p.desc+'</p>'+
    '<div class="card-footer"><a class="card-view-link" href="#" onclick="event.preventDefault();viewProject('+p.id+')">View Project →</a>'+
    '<span class="badge-outline">'+p.year+'</span></div></div></article>';
}

document.addEventListener('DOMContentLoaded', function() {
  
  // Hero typing animation logic
  const heroTypedText = document.querySelector('#hero-typed-text');
  if (heroTypedText) {
    const typingPhrases = [
      'graphics designs',
      'Telegram bots',
      'modern websites',
      'logos',
      'social media graphics',
      'thumbnails'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeLoop() {
      const currentPhrase = typingPhrases[phraseIndex];

      if (isDeleting) {
        heroTypedText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        heroTypedText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        typingSpeed = 1800; // Pause briefly after phrase is fully typed
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % typingPhrases.length;
        typingSpeed = 400; // Brief pause before typing next word
      }

      setTimeout(typeLoop, typingSpeed);
    }

    typeLoop();
  }

  // Journey section
  const journeyGrid = document.querySelector('#journey-grid');

  if (journeyGrid) {
    const journeyLevels = ['junior', 'medium', 'advanced'];

    function renderJourney() {
      journeyGrid.innerHTML = journeyLevels.map(function(level) {
        const items = PROJECTS.filter(function(p) {
          return p.level.toLowerCase() === level;
        });
        const levelInfo = LEVELS[level];
        return '<section class="journey-level-section" data-level-section="' + level + '">' +
          '<div class="journey-level-heading"><h3>' + levelInfo.label + '</h3><p>' + levelInfo.text + '</p></div>' +
          '<div class="journey-level-grid">' +
            items.map(function(item, index) {
              return '<article class="journey-card" data-reveal data-lb="' + item.id + '" style="--d:' + (index * 0.05) + 's">' +
                '<div class="journey-image"><img src="' + item.img + '" alt="' + item.title + '" loading="lazy"></div>' +
                '<div class="journey-card-body"><span class="badge-outline badge-gradient">' + item.catLabel + '</span>' +
                '<h3>' + item.title + '</h3><p>' + item.desc + '</p></div></article>';
            }).join('') +
          '</div></section>';
      }).join('');
      journeyGrid.querySelectorAll('[data-reveal]').forEach(function(el) {
        requestAnimationFrame(function() { el.classList.add('is-revealed'); });
      });
    }
    renderJourney();
  }

  const featGrid = document.querySelector('#featured-grid-id');
  if (featGrid) {
    let n = parseInt(featGrid.getAttribute('data-featured')) || 3;
    let featHTML = '';
    for(let i=0; i<n; i++) {
        if(PROJECTS[i]) featHTML += createCardHTML(PROJECTS[i], i);
    }
    featGrid.innerHTML = featHTML;
    
    document.querySelectorAll('#featured-grid-id [data-reveal]').forEach(function(el) {
        el.classList.add('is-revealed');
    });
  }

  const portfolioGrid = document.querySelector('#portfolio-grid-id');
  if (portfolioGrid) {
    let state = { filter: 'all', q: '', shown: PROJECTS.length };
    const loadMoreBtn = document.querySelector('#load-more-btn-id');
    const emptyMsg = document.querySelector('#empty-msg-id');
    
    function checkMatch(p) {
      let isCat = (state.filter === 'all' || p.cat === state.filter);
      let query = state.q.toLowerCase();
      let isQuery = !query || (p.title + ' ' + p.desc + ' ' + p.catLabel).toLowerCase().includes(query);
      return isCat && isQuery;
    }

    function renderPortfolio() {
      let filteredList = PROJECTS.filter(checkMatch);
      let htmlOutput = '';
      let limit = Math.min(state.shown, filteredList.length);
      
      for(let i = 0; i < limit; i++) {
          htmlOutput += createCardHTML(filteredList[i], i);
      }
      
      portfolioGrid.innerHTML = htmlOutput;
      
      if(emptyMsg) {
          emptyMsg.hidden = (filteredList.length > 0);
      }
      
      if(loadMoreBtn) {
          if(filteredList.length > state.shown) {
              loadMoreBtn.style.display = 'inline-flex';
          } else {
              loadMoreBtn.style.display = 'none';
          }
      }
      
      portfolioGrid.querySelectorAll('[data-reveal]').forEach(function(el){
          requestAnimationFrame(function() { el.classList.add('is-revealed'); });
      });
    }

    const filterContainer = document.querySelector('#portfolio-filters-id');
    if(filterContainer) {
        filterContainer.addEventListener('click', function(e) {
          const btn = e.target.closest('.filter-btn');
          if(!btn) return;
          
          document.querySelectorAll('.filter-btn').forEach(function(x) { 
              x.classList.remove('nav-active'); 
          });
          btn.classList.add('nav-active');
          state.filter = btn.getAttribute('data-filter');
          state.shown = PROJECTS.length;
          renderPortfolio();
        });
    }

    const searchInput = document.querySelector('#search-input-id');
    if(searchInput) {
        searchInput.addEventListener('input', function(e) {
          state.q = e.target.value.trim();
          state.shown = PROJECTS.length;
          renderPortfolio();
        });
    }

    if(loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            state.shown = PROJECTS.length;
            renderPortfolio();
        });
    }

    renderPortfolio();
  }

  const SERVICES = [
    {
      i:'M4 4h16v16H4z M8 8h8v8H8z M9 2v4 M15 18v4 M2 9h4 M18 15h4',
      t:'Website Development',
      d:'Modern, responsive websites built for businesses, brands, portfolios, and creators.'
    },
    {
      i:'M21.5 3.5 2.8 10.8c-.9.35-.9 1.6 0 1.95l4.8 1.85 1.85 4.8c.35.9 1.6.9 1.95 0L18.7 3.5c.3-.8-.4-1.55-1.2-1.25z',
      t:'Telegram Bot Development',
      d:'Custom Telegram bots for automation, customer support, marketing, and business workflows.'
    },
    {
      i:'M12 19l7-7 3 3-7 7-3-3z M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z M2 2l7.586 7.586 M11 11a2 2 0 1 0 4 0 2 2 0 1 0-4 0', 
      t:'Logo Design', 
      d:'Simple logos that are easy to use and remember.'
    },
    {
      i:'M4 4h16v16H4z M4 9h16 M9 4v16', 
      t:'Flyer', 
      d:'Flyers for products, events, offers, and campaigns.'
    },
    {
      i:'M17 2h-10a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-16a2 2 0 0 0-2-2z M12 18h.01', 
      t:'Social Media', 
      d:'Social media graphics that keep your brand consistent.'
    },
    {
      i:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M17 8l-5-5-5 5 M12 3v12', 
      t:'Thumbnails', 
      d:'Thumbnails made to look clear, strong, and clickable.'
    },
    {
      i:'M4 5h16v14H4z M8 3v4 M16 3v4 M7 12h10 M7 16h6', 
      t:'Poster Design', 
      d:'Promotional posters for brands, products, events, and campaigns.'
    }
  ];
  
  const servicesGrid = document.querySelector('#services-grid-id');
  if(servicesGrid) {
      let svcHTML = '';
      for(let i=0; i<SERVICES.length; i++) {
          let s = SERVICES[i];
          svcHTML += '<div class="glass-panel service-card" data-reveal style="--d:'+(i*0.1)+'s">'+
            '<div class="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="'+s.i+'"/></svg></div>'+
            '<h3>'+s.t+'</h3><p>'+s.d+'</p></div>';
      }
      servicesGrid.innerHTML = svcHTML;
  }

  const header = document.querySelector('#site-header');
  window.addEventListener('scroll', function() {
    if(window.scrollY > 40) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }
  });

  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', function() {
      let scrollPos = window.scrollY + window.innerHeight / 2;
      sections.forEach(function(sec) {
          if (scrollPos >= sec.offsetTop && scrollPos < (sec.offsetTop + sec.offsetHeight)) {
              let id = sec.getAttribute('id');
              const currentActive = document.querySelector('.nav-menu a.nav-active');
              if(currentActive) currentActive.classList.remove('nav-active');
              
              const newActive = document.querySelector('.nav-menu a[href="#' + id + '"]');
              if(newActive) newActive.classList.add('nav-active');
          }
      });
  });

  const modal = document.querySelector('#lightbox-modal');
  const lbImg = document.querySelector('#lightbox-img-id');
  const lbCap = document.querySelector('#lightbox-cap-id');
  let currentLbIndex = 0;
  
  function openLightbox(id) {
      let index = -1;
      for(let i = 0; i < PROJECTS.length; i++) {
          if(PROJECTS[i].id == id) { index = i; break; }
      }
      if(index === -1) return;
      currentLbIndex = index;
      
      let p = PROJECTS[currentLbIndex];
      lbImg.src = p.img;
      lbImg.alt = p.title;
      lbCap.textContent = p.title + ' — ' + p.catLabel;
      
      modal.classList.add('lightbox-active');
      document.body.style.overflow = 'hidden';
  }

  function nextImage(step) {
      currentLbIndex += step;
      if (currentLbIndex >= PROJECTS.length) currentLbIndex = 0;
      if (currentLbIndex < 0) currentLbIndex = PROJECTS.length - 1;
      
      let p = PROJECTS[currentLbIndex];
      lbImg.src = p.img;
      lbImg.alt = p.title;
      lbCap.textContent = p.title + ' — ' + p.catLabel;
  }

  if(modal) {
      const closeBtn = document.querySelector('.lightbox-close');
      const prevBtn = document.querySelector('.lightbox-prev');
      const nextBtn = document.querySelector('.lightbox-next');
      
      if(closeBtn) {
          closeBtn.addEventListener('click', function() {
              modal.classList.remove('lightbox-active');
              document.body.style.overflow = '';
          });
      }
      
      modal.addEventListener('click', function(e) {
          if(e.target === modal) {
              modal.classList.remove('lightbox-active');
              document.body.style.overflow = '';
          }
      });
      
      if(prevBtn) prevBtn.addEventListener('click', function() { nextImage(-1); });
      if(nextBtn) nextBtn.addEventListener('click', function() { nextImage(1); });
  }

  document.addEventListener('click', function(e) {
      const lbBtn = e.target.closest('[data-lb]');
      if(lbBtn) {
          let id = lbBtn.getAttribute('data-lb');
          openLightbox(id);
      }
  });

  if ('IntersectionObserver' in window) {
      const revealObs = new IntersectionObserver(function(entries) {
          entries.forEach(function(entry) {
              if (entry.isIntersecting) {
                  entry.target.classList.add('is-revealed');
                  revealObs.unobserve(entry.target);
              }
          });
      }, { threshold: 0.1 });
      
      document.querySelectorAll('[data-reveal]').forEach(function(el) {
          revealObs.observe(el);
      });
  } else {
      document.querySelectorAll('[data-reveal]').forEach(function(el) {
          el.classList.add('is-revealed');
      });
  }

  const copyButtons = document.querySelectorAll('.copy-btn');
  const toast = document.querySelector('#toast-msg');
  
  copyButtons.forEach(function(btn) {
      btn.addEventListener('click', function() {
          let text = btn.getAttribute('data-copy');
          navigator.clipboard.writeText(text).then(function() {
              if(toast) {
                  toast.textContent = "Copied: " + text;
                  toast.classList.add('toast-active');
                  setTimeout(function() {
                      toast.classList.remove('toast-active');
                  }, 2500);
              }
          }).catch(function(err) {
              console.log('Error copying text:', err);
          });
      });
  });

  const scrollBtns = document.querySelectorAll('[data-scroll]');
  scrollBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
          let targetSel = btn.getAttribute('data-scroll');
          let targetEl = document.querySelector(targetSel);
          if(targetEl) {
              window.scrollTo({
                  top: targetEl.offsetTop - 70,
                  behavior: 'smooth'
              });
          }
      });
  });
  
  const mobileBtn = document.querySelector('#mobile-menu-btn');
  if(mobileBtn) {
      mobileBtn.addEventListener('click', function() {
          document.body.classList.toggle('mobile-menu-open');
      });
  }
  
  const navLinks = document.querySelectorAll('.nav-menu a');
  navLinks.forEach(function(link) {
      link.addEventListener('click', function() {
          document.body.classList.remove('mobile-menu-open');
      });
  });

  const progressBar = document.querySelector('#scroll-progress');
  window.addEventListener('scroll', function() {
      if(!progressBar) return;
      let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      let scrolled = (winScroll / height) * 100;
      progressBar.style.width = scrolled + "%";
  });
});
