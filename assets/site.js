(() => {
  const artworks = [
    {
      src: '/public/assets/aistudio/web-background_8539c30b.png',
      title: 'Hubaka Universe Key Art',
      caption:
        'Low-poly battleground featuring the crowned tank boss, jetpack shooter, undead horde, and spiked arena.',
      alt: 'Low-poly sci-fi game battleground with a crowned blue tank boss, jetpack shooter, and survivor facing zombies',
    },
    {
      src: '/preview.png',
      title: 'Jetpack Build Scene',
      caption: 'Original build key art — armored jetpack shooter navigating industrial spiked pipes.',
      alt: 'Jetpack character in green armor firing toward spiked industrial pipes',
    },
    {
      src: '/background.jpg',
      title: 'Hubaka Game Archive Collage',
      caption:
        'Artwork collage featuring #stayhome, Isekai Manager, An Amateur Being, Ding Dong Dong, and arcade experiments.',
      alt: 'Collage of Hubaka indie games including Isekai Manager, #stayhome, An Amateur Being, and golden knight art',
    },
  ];

  const tabs = Array.from(document.querySelectorAll('[data-filter-tab]'));
  const cards = Array.from(document.querySelectorAll('[data-destination-card]'));
  const resetTriggers = Array.from(document.querySelectorAll('[data-reset-filter]'));

  const setCategory = (category) => {
    tabs.forEach((tab) => {
      const isActive = tab.getAttribute('data-filter-tab') === category;
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      if (isActive) {
        tab.classList.add('bg-[#F2B705]', 'text-[#080B12]');
        tab.classList.remove('text-zinc-300', 'hover:bg-white/10', 'hover:text-zinc-50');
      } else {
        tab.classList.remove('bg-[#F2B705]', 'text-[#080B12]');
        tab.classList.add('text-zinc-300', 'hover:bg-white/10', 'hover:text-zinc-50');
      }
    });

    cards.forEach((card) => {
      const cardCat = card.getAttribute('data-category');
      const show = category === 'all' || cardCat === category;
      card.classList.toggle('hidden', !show);
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-filter-tab') || 'all';
      setCategory(cat);
    });
  });

  resetTriggers.forEach((link) => {
    link.addEventListener('click', () => setCategory('all'));
  });

  const lightbox = document.getElementById('artwork-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  let activeIndex = null;

  const renderLightbox = () => {
    if (!lightbox || activeIndex === null) return;
    const item = artworks[activeIndex];
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
    }
    if (lightboxCounter) {
      lightboxCounter.textContent = `0${activeIndex + 1} / 0${artworks.length}`;
    }
    if (lightboxTitle) {
      lightboxTitle.textContent = item.title;
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = item.caption;
    }
  };

  const openLightbox = (index) => {
    if (!lightbox) return;
    activeIndex = index;
    renderLightbox();
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    activeIndex = null;
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
  };

  document.querySelectorAll('[data-open-artwork]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-open-artwork') || 0);
      openLightbox(idx);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (activeIndex === null) return;
      activeIndex = (activeIndex - 1 + artworks.length) % artworks.length;
      renderLightbox();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (activeIndex === null) return;
      activeIndex = (activeIndex + 1) % artworks.length;
      renderLightbox();
    });
  }
  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  window.addEventListener('keydown', (event) => {
    if (activeIndex === null) return;
    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowRight') {
      activeIndex = (activeIndex + 1) % artworks.length;
      renderLightbox();
    } else if (event.key === 'ArrowLeft') {
      activeIndex = (activeIndex - 1 + artworks.length) % artworks.length;
      renderLightbox();
    }
  });
})();
