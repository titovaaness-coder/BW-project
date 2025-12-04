document.addEventListener("DOMContentLoaded", function () {
  const wrapper = document.querySelector(".portfolio__cards-wrapper");
  const cards = document.querySelectorAll(".portfolio__card");
  const prevBtn = document.querySelector(".slider_button--prev");
  const nextBtn = document.querySelector(".slider_button--next");
  const progressCurrent = document.querySelector(".progress__current");
  const progressBarFill = document.querySelector(".progress-bar-fill");

  const cardsPerPage = 3;
  let currentIndex = 0;
  const totalPages = Math.ceil(cards.length / cardsPerPage);
  const viewport =
    document.querySelector(".portfolio__cards-viewport") ||
    wrapper.parentElement;

  function setWrapperWidth() {
    // Calculate numeric widths using the viewport so we don't rely on
    // percentage CSS that depends on the track width (circular).
    const gap = parseInt(getComputedStyle(wrapper).gap) || 24;
    const viewportWidth = viewport.clientWidth;
    const cardWidth = Math.floor(
      (viewportWidth - gap * (cardsPerPage - 1)) / cardsPerPage
    );

    // Apply exact pixel widths to each card to make sliding predictable
    cards.forEach((c) => {
      c.style.width = cardWidth + "px";
    });

    const totalWidth = (cardWidth + gap) * cards.length - gap;
    wrapper.style.width = totalWidth + "px";
  }

  function updateSlider() {
    const gap = parseInt(getComputedStyle(wrapper).gap) || 24;
    const cardWidth = cards[0] ? cards[0].offsetWidth : 0;
    const offset = -(currentIndex * (cardWidth + gap));
    wrapper.style.transform = `translateX(${offset}px)`;

    // Update progress
    const currentPage = Math.floor(currentIndex / cardsPerPage) + 1;
    const pageStr = String(currentPage).padStart(2, "0");
    progressCurrent.textContent = pageStr;

    if (totalPages > 1) {
      // 50% per page: page 1 = 50% from start, page 2 = 50% from middle
      const fillPercent = 50; // Always 50% width
      const fillStart = (currentPage - 1) * 50; // Offset: page 1 = 0%, page 2 = 50%
      progressBarFill.style.width = fillPercent + "%";
      progressBarFill.style.left = fillStart + "%";
    }

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= cards.length - cardsPerPage;
  }

  window.addEventListener("resize", setWrapperWidth);
  setWrapperWidth();

  prevBtn.addEventListener("click", function () {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  });

  nextBtn.addEventListener("click", function () {
    if (currentIndex < cards.length - cardsPerPage) {
      currentIndex++;
      updateSlider();
    }
  });

  // Initialize
  updateSlider();
});

// Partners carousel - separate logic
document.addEventListener("DOMContentLoaded", function () {
  const partnersWrapper = document.querySelector(".partners__cards-wrapper");
  if (!partnersWrapper) return;

  const partnersCards = document.querySelectorAll(".partners__card");
  const partnersSlider = document.querySelector(".partners__cards-slider");
  const partnersPrevBtn = partnersSlider.querySelector(".slider_button--prev");
  const partnersNextBtn = partnersSlider.querySelector(".slider_button--next");
  const partnersViewport = document.querySelector(".partners__cards-viewport");
  const partnersProgressCurrent = document.querySelector(
    ".partners__progress-current"
  );
  const partnersProgressFill = document.querySelector(
    ".partners__progress-fill"
  );

  const partnersCardsPerPage = 1;
  let partnersCurrentIndex = 0;
  const partnersTotalCards = partnersCards.length;
  const partnersCardWidth = 1680;
  const partnersGap = 24;

  function setPartnersWrapperWidth() {
    const totalWidth =
      (partnersCardWidth + partnersGap) * partnersCards.length - partnersGap;
    partnersWrapper.style.width = totalWidth + "px";
  }

  function updatePartnersSlider() {
    const offset = -(partnersCurrentIndex * (partnersCardWidth + partnersGap));
    partnersWrapper.style.transform = `translateX(${offset}px)`;

    // Update progress
    const currentPage = partnersCurrentIndex + 1;
    const pageStr = String(currentPage).padStart(2, "0");
    partnersProgressCurrent.textContent = pageStr;

    // Progress bar: each card gets 33.33% (100% / 3 cards)
    // Всего страниц столько же, сколько партнёрских карточек
    const segmentWidth = 100 / partnersTotalCards;  // 33.333%
    const fillPercent = segmentWidth;               // полоса всегда одной ширины
    const fillStart = segmentWidth * (currentPage - 1); // смещение

    partnersProgressFill.style.width = fillPercent + "%";
    partnersProgressFill.style.left = fillStart + "%";


    partnersPrevBtn.disabled = partnersCurrentIndex === 0;
    partnersNextBtn.disabled =
      partnersCurrentIndex >= partnersTotalCards - partnersCardsPerPage;
  }

  window.addEventListener("resize", setPartnersWrapperWidth);
  setPartnersWrapperWidth();

  partnersPrevBtn.addEventListener("click", function () {
    if (partnersCurrentIndex > 0) {
      partnersCurrentIndex--;
      updatePartnersSlider();
    }
  });

  partnersNextBtn.addEventListener("click", function () {
    if (partnersCurrentIndex < partnersTotalCards - partnersCardsPerPage) {
      partnersCurrentIndex++;
      updatePartnersSlider();
    }
  });

  // Initialize
  updatePartnersSlider();
});

document.querySelectorAll('.faq__question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq__item');
    const answer = item.querySelector('.faq__answer');
    const expanded = btn.getAttribute('aria-expanded') === 'true';

    btn.setAttribute('aria-expanded', !expanded);
    answer.hidden = expanded;
  });
});

