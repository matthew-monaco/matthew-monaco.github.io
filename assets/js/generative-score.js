
(function () {

  // =====================================
  // SETTINGS
  // =====================================

  const HOLD_TIME = 1500;
  const FADE_TIME = 1500;

  const WIDTH = 1000;
  const HEIGHT = 100;
  const BASELINE = 50;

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

// =====================================
// CUSTOM HARMONIC NOTEHEAD
// =====================================



function createHarmonicNotehead(x, centerY, size) {

  const notehead = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "g"
  );

  const scale = size / 507;

  // Centre the original 507 x 507 SVG viewport
    notehead.setAttribute(
      "transform",
      `translate(${x}, ${centerY}) scale(${scale}) translate(-253.5, -253.5)`
  );

  // Preserve the original SVG group transformation
  const artwork = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "g"
  );

  artwork.setAttribute(
    "transform",
    "translate(-350, -128)"
  );

  const shapes = [
    "M351.196 381.33 602.952 129.574 630.105 156.727 378.349 408.483Z",
    "M576.178 606.191 827.834 354.534 854.987 381.687 603.331 633.344Z",
    "M602.8 129.64 854.352 381.192 800.047 435.498 548.494 183.945Z"
  ];

  shapes.forEach(function (pathData) {

    const path = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );

    path.setAttribute("d", pathData);
    path.setAttribute("fill", "#000000");
    path.setAttribute("stroke", "none");

    artwork.appendChild(path);

  });

  notehead.appendChild(artwork);
  
// DEBUG: mark the calculated centre

const marker = document.createElementNS(
  "http://www.w3.org/2000/svg",
  "circle"
);

marker.setAttribute("cx", 253.5);
marker.setAttribute("cy", 253.5);
marker.setAttribute("r", 25);
marker.setAttribute("fill", "red");
marker.setAttribute("stroke", "none");

notehead.appendChild(marker);
  
  return notehead;
  
}

    
    const svg = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg"
    );

    svg.setAttribute("viewBox", `0 0 ${WIDTH} ${HEIGHT}`);
    svg.setAttribute("aria-hidden", "true");

    // Main horizontal line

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

    const clusters = [];

    for (let i = 0; i < clusterCount; i++) {

      clusters.push({
        width: random(
          MIN_CLUSTER_WIDTH,
          MAX_CLUSTER_WIDTH
        )
      });

    }

    // Calculate available space

    const totalClusterWidth = clusters.reduce(
      (sum, cluster) => sum + cluster.width,
      0
    );

    const minimumGaps =
      EDGE_MARGIN * 2 +
      MIN_CLUSTER_GAP * (clusterCount - 1);

    const freeSpace =
      WIDTH - totalClusterWidth - minimumGaps;

    // Randomly distribute additional space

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

    // Position clusters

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
    // FOUR UNIQUE VERTICAL POSITIONS
    // Shared across the entire composition
    // =====================================

    const availablePositions = [
      BASELINE - 8,
      BASELINE - 16,
      BASELINE + 8,
      BASELINE + 16
    ];

    // =====================================
    // GENERATE ELEMENTS INSIDE CLUSTERS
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

        // Three possible line lengths

const lineLengths = [8, 13, 21];

const h = lineLengths[
  Math.floor(random(0, lineLengths.length))
];

// Three possible line thicknesses

const lineThicknesses = [0.8, 1.3, 2.1];

const thickness = lineThicknesses[
  Math.floor(random(0, lineThicknesses.length))
];

// Random vertical alignment

const top = BASELINE - h * random(0.4, 1);
const bottom = BASELINE + h * random(0.2, 1);

        const mark = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "path"
        );

        mark.setAttribute("d", `M${x} ${top} V${bottom}`);
        mark.setAttribute("stroke-width", thickness);

        svg.appendChild(mark);

      }

// =====================================
// HARMONIC NOTEHEADS
// =====================================

const noteheadCount = Math.floor(random(1, 2));

for (let i = 0; i < noteheadCount; i++) {

  const x = getSpacedPosition();

  if (x === null) continue;

  // 50/50 chance of large or small

  const isLarge = Math.random() < 0.5;

  const size = isLarge ? 22 : 14;

  // Select a unique vertical position

  let centerY = BASELINE;

  if (availablePositions.length > 0) {

    const verticalIndex = Math.floor(
      random(0, availablePositions.length)
    );

    centerY = availablePositions.splice(
      verticalIndex, 1
    )[0];

  }

  const notehead = createHarmonicNotehead(
    x,
    centerY,
    size
  );

  svg.appendChild(notehead);

}

    });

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
