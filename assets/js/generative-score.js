
(function () {

  // =====================================
  // SETTINGS
  // =====================================

  const HOLD_TIME = 1500;
  const FADE_TIME = 1500;

  const WIDTH = 1000;
  const HEIGHT = 100;
  const BASELINE = 50;

  const MOBILE_BREAKPOINT = 600;

  const MIN_SPACING = 12;
  const MAX_ATTEMPTS = 30;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  // =====================================
  // GENERATE RANDOM SCORE
  // =====================================


function generateScore() {

  const svg = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg"
  );

  svg.setAttribute("viewBox", `0 0 ${WIDTH} ${HEIGHT}`);
  svg.setAttribute("aria-hidden", "true");

  // =====================================
  // MAIN HORIZONTAL LINE
  // =====================================

  const line = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path"
  );

  line.setAttribute("d", `M0 ${BASELINE} H${WIDTH}`);

  svg.appendChild(line);

  // =====================================
  // CLUSTER SETTINGS
  // =====================================

  const clusterCount = Math.floor(random(3, 5));

  const MIN_CLUSTER_WIDTH = 100;
  const MAX_CLUSTER_WIDTH = 150;

  const MIN_CLUSTER_GAP = 100;
  const EDGE_MARGIN = 50;

  // Generate cluster widths

  const clusters = [];

  for (let i = 0; i < clusterCount; i++) {

    clusters.push({
      width: random(
        MIN_CLUSTER_WIDTH,
        MAX_CLUSTER_WIDTH
      )
    });

  }

  // Calculate remaining available space

  const totalClusterWidth = clusters.reduce(
    (sum, cluster) => sum + cluster.width,
    0
  );

  const minimumGaps =
    EDGE_MARGIN * 2 +
    MIN_CLUSTER_GAP * (clusterCount - 1);

  const freeSpace =
    WIDTH - totalClusterWidth - minimumGaps;

  // Randomly distribute additional empty space
  // across the outer margins and internal gaps

  const gapWeights = [];

  for (let i = 0; i <= clusterCount; i++) {
    gapWeights.push(random(0.5, 2));
  }

  const totalWeight = gapWeights.reduce(
    (sum, weight) => sum + weight,
    0
  );

  const extraGaps = gapWeights.map(
    weight => freeSpace * weight / totalWeight
  );

  // Calculate actual cluster positions

  let currentX = EDGE_MARGIN + extraGaps[0];

  clusters.forEach(function (cluster, index) {

    cluster.start = currentX;
    cluster.end = currentX + cluster.width;

    currentX =
      cluster.end +
      MIN_CLUSTER_GAP +
      extraGaps[index + 1];

  });

  // =====================================
  // GENERATE MARKS INSIDE EACH CLUSTER
  // =====================================

  clusters.forEach(function (cluster) {

    const positions = [];

    function getSpacedPosition() {

      for (
        let attempt = 0;
        attempt < MAX_ATTEMPTS;
        attempt++
      ) {

        const x = random(cluster.start, cluster.end);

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

    // Vertical marks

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

      mark.setAttribute("d", `M${x} ${top} V${bottom}`);

      svg.appendChild(mark);

    }

    // Isolated dots

    const dotCount = Math.floor(random(1, 2));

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

  return svg;

}


    // =====================================
    // GENERATE EDGE ZONES
    // =====================================

    zones.forEach(function (zone) {

      const clusterCount = Math.floor(random(1, 3));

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

      // Vertical marks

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

          mark.setAttribute("d", `M${x} ${top} V${bottom}`);

          svg.appendChild(mark);

        }

      }

      // Isolated dots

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

    // IMPORTANT: return the completed SVG

    return svg;

  }

  // =====================================
  // ANIMATE EACH SCORE CONTAINER
  // =====================================

  function animateScore(container) {

    let current = generateScore();

    current.classList.add("score-visible");

    container.appendChild(current);

    if (reducedMotion.matches) return;

    function nextScore() {

      const next = generateScore();

      next.classList.add("score-hidden");

      container.appendChild(next);

      requestAnimationFrame(function () {

        requestAnimationFrame(function () {

          current.classList.remove("score-visible");
          current.classList.add("score-hidden");

          next.classList.remove("score-hidden");
          next.classList.add("score-visible");

        });

      });

      setTimeout(function () {

        current.remove();
        current = next;

        setTimeout(nextScore, HOLD_TIME);

      }, FADE_TIME);

    }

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
