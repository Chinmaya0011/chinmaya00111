import * as THREE from "three";

/**
 * Convert geographic latitude / longitude (degrees) to 3D Cartesian coordinates
 * on a sphere of given radius (matching Three.js SphereGeometry UV mapping).
 */
export function latLonToVector3(lat, lon, radius = 4.0, target = new THREE.Vector3()) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);

  return target.set(x, y, z);
}

/**
 * Simplified real-world continental & major island coastline polygons ([lon, lat]).
 * Used to draw illuminated geographical boundaries and generate the procedural
 * monochrome landmass texture with zero external image/3D asset dependencies.
 */
export const CONTINENT_POLYGONS = [
  // North & Central America
  [
    [-168, 65], [-162, 70], [-140, 70], [-125, 71], [-110, 72], [-95, 70],
    [-82, 68], [-78, 62], [-64, 60], [-56, 52], [-60, 46], [-67, 45],
    [-70, 42], [-75, 38], [-80, 32], [-80, 25], [-82, 27], [-88, 30],
    [-95, 29], [-97, 26], [-96, 19], [-90, 21], [-87, 21], [-88, 16],
    [-83, 14], [-83, 9], [-78, 8], [-80, 7], [-85, 10], [-92, 14],
    [-100, 17], [-105, 20], [-110, 24], [-114, 31], [-117, 32], [-122, 37],
    [-124, 42], [-124, 48], [-130, 54], [-137, 58], [-148, 60], [-156, 57],
    [-164, 55], [-166, 60], [-168, 65],
  ],
  // Greenland
  [
    [-55, 68], [-50, 76], [-32, 82], [-18, 79], [-20, 70], [-36, 65],
    [-44, 60], [-52, 64], [-55, 68],
  ],
  // South America
  [
    [-78, 9], [-72, 12], [-62, 10], [-52, 5], [-48, 0], [-35, -6],
    [-38, -14], [-40, -22], [-48, -26], [-53, -34], [-58, -38], [-64, -42],
    [-67, -50], [-68, -55], [-74, -52], [-74, -42], [-72, -33], [-70, -20],
    [-77, -12], [-81, -5], [-79, 2], [-78, 9],
  ],
  // Africa
  [
    [-17, 15], [-16, 21], [-12, 28], [-6, 36], [10, 37], [12, 33],
    [25, 32], [32, 31], [34, 27], [40, 16], [43, 12], [51, 12],
    [48, 4], [41, -2], [40, -11], [35, -20], [33, -26], [28, -33],
    [18, -35], [15, -26], [12, -16], [12, -6], [9, 4], [2, 6],
    [-8, 5], [-15, 11], [-17, 15],
  ],
  // Madagascar
  [
    [49, -12], [50, -17], [47, -25], [44, -24], [45, -16], [49, -12],
  ],
  // Europe (Western, Central, Nordic)
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54],
    [8, 57], [10, 58], [5, 61], [11, 66], [20, 70], [28, 71],
    [32, 69], [28, 60], [20, 59], [14, 54], [21, 55], [24, 59],
    [30, 60], [42, 66], [58, 69], [60, 55], [48, 46], [39, 47],
    [33, 45], [29, 41], [23, 37], [20, 40], [16, 38], [12, 42],
    [13, 45], [8, 44], [3, 42], [-5, 36], [-9, 37],
  ],
  // Great Britain & Ireland
  [
    [-5, 50], [-4, 55], [-5, 58], [-2, 58], [1, 53], [1, 51], [-5, 50],
  ],
  // Asia & Middle East & India & SE Asia
  [
    [29, 41], [36, 37], [35, 31], [35, 28], [43, 13], [54, 17],
    [59, 22], [55, 25], [50, 29], [57, 26], [66, 25], [70, 22],
    [73, 19], [77, 8], [80, 14], [86, 20], [91, 22], [96, 16],
    [100, 12], [104, 2], [103, 10], [109, 13], [108, 21], [114, 22],
    [121, 25], [122, 31], [120, 36], [124, 40], [129, 35], [129, 40],
    [135, 44], [141, 52], [139, 57], [150, 60], [162, 60], [178, 66],
    [172, 70], [140, 73], [105, 77], [82, 73], [68, 70], [58, 69],
    [60, 55], [48, 46], [39, 47], [29, 41],
  ],
  // Japan
  [
    [130, 32], [134, 34], [139, 35], [141, 41], [145, 44], [141, 45],
    [139, 39], [135, 36], [130, 33], [130, 32],
  ],
  // Indonesia / Borneo / Java (stylized archipelagos)
  [
    [96, 5], [104, -1], [106, -6], [114, -8], [110, -7], [103, -2], [96, 5],
  ],
  [
    [109, 1], [117, 6], [118, 0], [114, -3], [109, -2], [109, 1],
  ],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [136, -15], [142, -11],
    [146, -18], [153, -26], [151, -34], [146, -39], [138, -36], [131, -32],
    [122, -34], [115, -34], [114, -27], [114, -22],
  ],
  // New Zealand
  [
    [173, -35], [178, -38], [172, -43], [167, -46], [171, -41], [173, -35],
  ],
];

/**
 * Real-world cyber / cloud / network infrastructure hubs ([lat, lon]).
 * Index 0 is Bhubaneswar, Odisha, India — highlighted as the network origin.
 */
export const BHUBANESWAR_HUB = {
  name: "Bhubaneswar, Odisha",
  label: "BHUBANESWAR, ODISHA",
  lat: 20.2961,
  lon: 85.8245,
};

export const GLOBAL_HUBS = [
  BHUBANESWAR_HUB,
  { name: "San Francisco", lat: 37.77, lon: -122.41 },
  { name: "Seattle", lat: 47.61, lon: -122.33 },
  { name: "New York", lat: 40.71, lon: -74.01 },
  { name: "Ashburn", lat: 39.04, lon: -77.49 },
  { name: "Dallas", lat: 32.78, lon: -96.80 },
  { name: "Toronto", lat: 43.65, lon: -79.38 },
  { name: "Mexico City", lat: 19.43, lon: -99.13 },
  { name: "São Paulo", lat: -23.55, lon: -46.63 },
  { name: "Santiago", lat: -33.45, lon: -70.66 },
  { name: "London", lat: 51.51, lon: -0.13 },
  { name: "Dublin", lat: 53.35, lon: -6.26 },
  { name: "Frankfurt", lat: 50.11, lon: 8.68 },
  { name: "Amsterdam", lat: 52.37, lon: 4.90 },
  { name: "Paris", lat: 48.86, lon: 2.35 },
  { name: "Stockholm", lat: 59.33, lon: 18.07 },
  { name: "Warsaw", lat: 52.23, lon: 21.01 },
  { name: "Lagos", lat: 6.52, lon: 3.38 },
  { name: "Cairo", lat: 30.04, lon: 31.24 },
  { name: "Johannesburg", lat: -26.20, lon: 28.05 },
  { name: "Dubai", lat: 25.20, lon: 55.27 },
  { name: "Mumbai", lat: 19.08, lon: 72.88 },
  { name: "Bengaluru", lat: 12.97, lon: 77.59 },
  { name: "Singapore", lat: 1.35, lon: 103.82 },
  { name: "Bangkok", lat: 13.76, lon: 100.50 },
  { name: "Tokyo", lat: 35.68, lon: 139.69 },
  { name: "Seoul", lat: 37.57, lon: 126.98 },
  { name: "Hong Kong", lat: 22.32, lon: 114.17 },
  { name: "Sydney", lat: -33.87, lon: 151.21 },
  { name: "Melbourne", lat: -37.81, lon: 144.96 },
];

/**
 * Generates an equirectangular monochrome landmass CanvasTexture in memory.
 * Oceans = pure black/obsidian; landmasses = subtle charcoal with dot-grid texture
 * and crisp white/silver coastline highlights.
 */
export function createMonochromeEarthTexture(width = 1024, height = 512) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  // Pitch-dark ocean base
  ctx.fillStyle = "#030304";
  ctx.fillRect(0, 0, width, height);

  const toX = (lon) => ((lon + 180) / 360) * width;
  const toY = (lat) => ((90 - lat) / 180) * height;

  // Create subtle dot-matrix pattern for landmass interior
  const patCanvas = document.createElement("canvas");
  patCanvas.width = 8;
  patCanvas.height = 8;
  const patCtx = patCanvas.getContext("2d");
  patCtx.fillStyle = "#1b1b21";
  patCtx.fillRect(0, 0, 8, 8);
  patCtx.fillStyle = "rgba(255, 255, 255, 0.18)";
  patCtx.fillRect(1, 1, 1.6, 1.6);
  const landPattern = ctx.createPattern(patCanvas, "repeat");

  ctx.save();
  for (const poly of CONTINENT_POLYGONS) {
    if (poly.length < 3) continue;
    ctx.beginPath();
    ctx.moveTo(toX(poly[0][0]), toY(poly[0][1]));
    for (let i = 1; i < poly.length; i++) {
      ctx.lineTo(toX(poly[i][0]), toY(poly[i][1]));
    }
    ctx.closePath();

    ctx.fillStyle = landPattern || "#1c1c22";
    ctx.fill();

    ctx.lineWidth = Math.max(1.4, width / 560);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
    ctx.stroke();
  }
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Builds 3D LineSegments geometry for all continental coastlines sitting just above
 * the globe surface for crisp illuminated geographical boundaries.
 */
export function createCoastlineGeometry(radius = 4.018) {
  const positions = [];
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();

  for (const poly of CONTINENT_POLYGONS) {
    for (let i = 0; i < poly.length - 1; i++) {
      latLonToVector3(poly[i][1], poly[i][0], radius, a);
      latLonToVector3(poly[i + 1][1], poly[i + 1][0], radius, b);
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return geom;
}
