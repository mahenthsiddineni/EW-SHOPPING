(function () {
  const track = document.getElementById('track');
  const dotsEl = document.getElementById('dots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const carousel = document.getElementById('carousel');

  const slideCount = track.children.length;
  let index = 0;
  let autoTimer = null;
  const AUTO_MS = 4000;

  // Build one dot per slide automatically
  for (let i = 0; i < slideCount; i++) {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(dot);
  }

  function update() {
    track.style.transform = `translateX(-${index * 100}%)`;
    [...dotsEl.children].forEach((d, i) => d.classList.toggle('active', i === index));
  }

  function goTo(i) {
    index = (i + slideCount) % slideCount;
    update();
    restartAuto();
  }

  function next() { goTo(index + 1); }
  function prev() { goTo(index - 1); }

  function startAuto() { autoTimer = setInterval(next, AUTO_MS); }
  function restartAuto() { clearInterval(autoTimer); startAuto(); }

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  carousel.addEventListener('mouseenter', () => clearInterval(autoTimer));
  carousel.addEventListener('mouseleave', startAuto);

  let touchStartX = 0;
  carousel.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; });
  carousel.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 40) { diff < 0 ? next() : prev(); }
  });

  update();
  startAuto();
})();