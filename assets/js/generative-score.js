
(function () {

  // =====================================
  // SETTINGS
  // =====================================

  const HOLD_TIME = 3000;
  const FADE_TIME = 1000;

  const WIDTH = 1000;
  const HEIGHT = 100;
  const BASELINE = 50;

  const MOBILE_BREAKPOINT = 600;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // Random number helper

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  // =====================================
  // GENERATE RANDOM SCORE
  // =====================================

  function generateScore() {

    const isMobile = window.innerWidth <= MOBILE_BREAKPOINT;

    // 20% desktop / 10% mobile

    const zoneWidth = isMobile ? 100 : 200;

    const MIN_SPACING = 12;
    const MAX_ATTEMPTS = 30;

    const zones = [
      { min: 5, max: zoneWidth - 5 },
      { min: WIDTH - zoneWidth + 5, max: WIDTH - 5 }
    ];

    const svg = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg"
    );

    svg.setAttribute(
      "viewBox",
      `0 0 ${WIDTH} ${HEIGHT}`
    );

    svg.setAttribute("aria-hidden", "true");

    // Main horizontal line

    const line = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );

    line.setAttribute(
      "d",
      `M0 ${BASELINE} H${WIDTH}`
    );

    svg.appendChild(line);


// Generate marks in both edge zones

zones.forEach(function (zone) {

  const clusterCount = Math.floor(random(1, 3));

  // Remember all generated horizontal positions
  const positions = [];

  function getSpacedPosition() {

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {

      const x = random(zone.min, zone.max);

      const isSpaced = positions.every(function (existing) {
        return Math.abs(x - existing) >= MIN_SPACING;
      });

      if (isSpaced) {
        positions.push(x);
        return x;
      }

    }

    return null;
  }

  // Generate clusters

  for (let c = 0; c < clusterCount; c++) {

    const markCount = Math.floor(random(2, 4));

    for (let i = 0; i < markCount; i++) {

      const x = getSpacedPosition();

      if (x === null) continue;

      const h = random(12, 38);

      const top = BASELINE - h * random(0.4, 1);
      const bottom = BASELINE + h * random(0.2, 1);

      const mark = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path"
      );

      mark.setAttribute(
        "d",
        `M${x} ${top} V${bottom}`
      );

      svg.appendChild(mark);

    }

  }

  // Generate isolated dots

  const dotCount = Math.floor(random(0, 2));

  for (let i = 0; i < dotCount; i++) {

    const x = getSpacedPosition();

    if (x === null) continue;

    const dot = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "circle"
    );

    dot.setAttribute("cx", x);
    dot.setAttribute("cy", BASELINE);
    dot.setAttribute("r", random(1.5, 3));

    svg.appendChild(dot);

  }

});


  // =====================================
  // ANIMATE EACH SCORE CONTAINER
  // =====================================

  function animateScore(container) {

    let current = generateScore();

    current.classList.add("score-visible");

    container.appendChild(current);

    // Reduced motion: show one static composition

    if (reducedMotion.matches) return;

    function nextScore() {

      const next = generateScore();

      next.classList.add("score-hidden");

      container.appendChild(next);

      // Allow browser to register initial opacity

      requestAnimationFrame(function () {

        requestAnimationFrame(function () {

          current.classList.remove("score-visible");
          current.classList.add("score-hidden");

          next.classList.remove("score-hidden");
          next.classList.add("score-visible");

        });

      });

      // Wait for crossfade, remove previous score,
      // then begin the next five-second hold

      setTimeout(function () {

        current.remove();
        current = next;

        setTimeout(nextScore, HOLD_TIME);

      }, FADE_TIME);

    }

    // Initial five-second hold

    setTimeout(nextScore, HOLD_TIME);

  }

  // =====================================
  // INITIALISE HEADER AND FOOTER
  // =====================================

  function init() {

    const header = document.getElementById("header-score");
    const footer = document.getElementById("footer-score");

    if (header) animateScore(header);
    if (footer) animateScore(footer);

  }

  if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", init);

  } else {

    init();

  }

})();
