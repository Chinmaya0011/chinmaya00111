const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const OUT_DIR = path.join(__dirname, '..', 'public', 'icons');

function wrapIconSvg(innerContent) {
  return `<svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="plateGrad" x1="48" y1="48" x2="464" y2="464" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#16161A"/>
      <stop offset="100%" stop-color="#070709"/>
    </linearGradient>
    <linearGradient id="silverGrad" x1="120" y1="96" x2="392" y2="416" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="55%" stop-color="#D4D4D8"/>
      <stop offset="100%" stop-color="#71717A"/>
    </linearGradient>
    <linearGradient id="fillDarkGrad" x1="120" y1="100" x2="392" y2="412" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#27272A" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#0B0B0D" stop-opacity="0.98"/>
    </linearGradient>
    <pattern id="dotGrid" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="1.4" fill="#FFFFFF" fill-opacity="0.14"/>
    </pattern>
  </defs>

  <!-- Architectural dark plate -->
  <rect x="32" y="32" width="448" height="448" rx="14" fill="url(#plateGrad)" stroke="#27272A" stroke-width="4"/>
  <rect x="44" y="44" width="424" height="424" rx="10" fill="url(#dotGrid)"/>
  <rect x="44" y="44" width="424" height="424" rx="10" stroke="#1F1F24" stroke-width="2"/>

  <!-- Corner registration ticks -->
  <path d="M56 76 V56 H76" stroke="#71717A" stroke-width="3" stroke-linecap="square"/>
  <path d="M436 56 H456 V76" stroke="#71717A" stroke-width="3" stroke-linecap="square"/>
  <path d="M56 436 V456 H76" stroke="#71717A" stroke-width="3" stroke-linecap="square"/>
  <path d="M436 456 H456 V436" stroke="#71717A" stroke-width="3" stroke-linecap="square"/>

  ${innerContent}
</svg>`;
}

const icons = {
  '01-application-security.png': wrapIconSvg(`
    <!-- Shield silhouette -->
    <path d="M256 96L388 144V250C388 332 330 398 256 424C182 398 124 332 124 250V144L256 96Z"
          fill="url(#fillDarkGrad)" stroke="url(#silverGrad)" stroke-width="10" stroke-linejoin="round"/>
    <path d="M256 122L364 161V248C364 316 316 372 256 396C196 372 148 316 148 248V161L256 122Z"
          fill="none" stroke="#3F3F46" stroke-width="3" stroke-linejoin="round"/>
    <!-- Code brackets </> -->
    <path d="M214 218L172 256L214 294" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M298 218L340 256L298 294" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M270 202L242 310" stroke="#D4D4D8" stroke-width="12" stroke-linecap="round"/>
  `),

  '02-ai-llm-security.png': wrapIconSvg(`
    <!-- Chip pins -->
    <g stroke="#A1A1AA" stroke-width="8" stroke-linecap="round">
      <line x1="176" y1="88" x2="176" y2="124"/>
      <line x1="228" y1="88" x2="228" y2="124"/>
      <line x1="284" y1="88" x2="284" y2="124"/>
      <line x1="336" y1="88" x2="336" y2="124"/>
      <line x1="176" y1="388" x2="176" y2="424"/>
      <line x1="228" y1="388" x2="228" y2="424"/>
      <line x1="284" y1="388" x2="284" y2="424"/>
      <line x1="336" y1="388" x2="336" y2="424"/>
      <line x1="88" y1="176" x2="124" y2="176"/>
      <line x1="88" y1="228" x2="124" y2="228"/>
      <line x1="88" y1="284" x2="124" y2="284"/>
      <line x1="88" y1="336" x2="124" y2="336"/>
      <line x1="388" y1="176" x2="424" y2="176"/>
      <line x1="388" y1="228" x2="424" y2="228"/>
      <line x1="388" y1="284" x2="424" y2="284"/>
      <line x1="388" y1="336" x2="424" y2="336"/>
    </g>
    <!-- Chip body -->
    <rect x="128" y="128" width="256" height="256" rx="20" fill="url(#fillDarkGrad)" stroke="url(#silverGrad)" stroke-width="10"/>
    <rect x="150" y="150" width="212" height="212" rx="12" fill="none" stroke="#3F3F46" stroke-width="3"/>
    <!-- Circuit traces -->
    <g stroke="#71717A" stroke-width="3" stroke-linecap="round">
      <path d="M168 188H198L212 202"/>
      <path d="M344 188H314L300 202"/>
      <path d="M168 324H198L212 310"/>
      <path d="M344 324H314L300 310"/>
      <circle cx="168" cy="188" r="4" fill="#A1A1AA" stroke="none"/>
      <circle cx="344" cy="188" r="4" fill="#A1A1AA" stroke="none"/>
      <circle cx="168" cy="324" r="4" fill="#A1A1AA" stroke="none"/>
      <circle cx="344" cy="324" r="4" fill="#A1A1AA" stroke="none"/>
    </g>
    <!-- Central lock -->
    <path d="M222 242V214C222 195 237 180 256 180C275 180 290 195 290 214V242"
          stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>
    <rect x="202" y="238" width="108" height="86" rx="10" fill="#0B0B0D" stroke="#FFFFFF" stroke-width="10"/>
    <circle cx="256" cy="274" r="10" fill="#FFFFFF"/>
    <path d="M256 282V298" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>
  `),

  '03-full-stack-engineering.png': wrapIconSvg(`
    <!-- Bottom database/infra layer -->
    <path d="M256 284L396 344L256 404L116 344L256 284Z"
          fill="#101014" stroke="#71717A" stroke-width="8" stroke-linejoin="round"/>
    <!-- Middle API/logic layer -->
    <path d="M256 206L396 266L256 326L116 266L256 206Z"
          fill="#18181D" stroke="#D4D4D8" stroke-width="8" stroke-linejoin="round"/>
    <!-- Top UI/client layer -->
    <path d="M256 116L396 176L256 236L116 176L256 116Z"
          fill="url(#fillDarkGrad)" stroke="#FFFFFF" stroke-width="10" stroke-linejoin="round"/>
    <!-- Inner UI grid lines on top layer -->
    <path d="M180 176L256 144L332 176L256 208L180 176Z"
          fill="none" stroke="#A1A1AA" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="256" cy="176" r="8" fill="#FFFFFF"/>
    <!-- Vertical spine connectors -->
    <line x1="256" y1="236" x2="256" y2="266" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="4 4"/>
    <line x1="256" y1="326" x2="256" y2="344" stroke="#A1A1AA" stroke-width="4" stroke-dasharray="4 4"/>
  `),

  '04-threat-modeling.png': wrapIconSvg(`
    <!-- Radar / threat surface rings -->
    <circle cx="256" cy="256" r="154" fill="url(#fillDarkGrad)" stroke="url(#silverGrad)" stroke-width="9"/>
    <circle cx="256" cy="256" r="112" fill="none" stroke="#52525B" stroke-width="4"/>
    <circle cx="256" cy="256" r="70" fill="none" stroke="#71717A" stroke-width="4"/>
    <circle cx="256" cy="256" r="28" fill="none" stroke="#D4D4D8" stroke-width="5"/>
    <!-- Crosshairs -->
    <line x1="256" y1="84" x2="256" y2="428" stroke="#71717A" stroke-width="4" stroke-linecap="round"/>
    <line x1="84" y1="256" x2="428" y2="256" stroke="#71717A" stroke-width="4" stroke-linecap="round"/>
    <!-- Sweep sector line -->
    <line x1="256" y1="256" x2="344" y2="168" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
    <!-- Detected ping node -->
    <circle cx="332" cy="180" r="18" fill="#FFFFFF" fill-opacity="0.2"/>
    <circle cx="332" cy="180" r="10" fill="#FFFFFF"/>
    <circle cx="256" cy="256" r="6" fill="#FFFFFF"/>
  `),

  '05-access-code-review.png': wrapIconSvg(`
    <!-- Code window -->
    <rect x="96" y="116" width="272" height="236" rx="12" fill="url(#fillDarkGrad)" stroke="#A1A1AA" stroke-width="8"/>
    <line x1="96" y1="162" x2="368" y2="162" stroke="#3F3F46" stroke-width="4"/>
    <circle cx="126" cy="139" r="5" fill="#71717A"/>
    <circle cx="146" cy="139" r="5" fill="#A1A1AA"/>
    <circle cx="166" cy="139" r="5" fill="#FFFFFF"/>
    <!-- Code lines -->
    <g stroke="#52525B" stroke-width="8" stroke-linecap="round">
      <line x1="128" y1="198" x2="220" y2="198"/>
      <line x1="128" y1="230" x2="196" y2="230"/>
      <line x1="128" y1="262" x2="234" y2="262"/>
      <line x1="128" y1="294" x2="188" y2="294"/>
    </g>
    <!-- Magnifying glass with key -->
    <circle cx="302" cy="274" r="76" fill="#0B0B0D" stroke="#FFFFFF" stroke-width="10"/>
    <line x1="358" y1="330" x2="412" y2="384" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round"/>
    <!-- Key symbol inside lens -->
    <circle cx="282" cy="274" r="18" fill="none" stroke="#FFFFFF" stroke-width="8"/>
    <path d="M300 274H340M326 274V292M340 274V288" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  `),

  '06-practical-remediation.png': wrapIconSvg(`
    <!-- Clean open-end wrench behind shield -->
    <g stroke="#A1A1AA" stroke-linecap="round" stroke-linejoin="round">
      <line x1="158" y1="158" x2="364" y2="364" stroke-width="20"/>
      <path d="M108 124C104 142 114 162 132 168C144 172 158 168 166 158L138 130L154 114L182 142C190 132 192 116 184 102C176 88 156 80 138 86L154 102L126 130L108 124Z"
            fill="#0B0B0D" stroke-width="8"/>
    </g>
    <!-- Shield foreground -->
    <path d="M256 108L376 152V248C376 322 324 382 256 406C188 382 136 322 136 248V152L256 108Z"
          fill="url(#fillDarkGrad)" stroke="#FFFFFF" stroke-width="10" stroke-linejoin="round"/>
    <path d="M256 132L354 168V246C354 307 311 357 256 378C201 357 158 307 158 246V168L256 132Z"
          fill="none" stroke="#3F3F46" stroke-width="3" stroke-linejoin="round"/>
    <!-- Crisp checkmark -->
    <path d="M206 254L242 290L314 214" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
  `),
};

async function run() {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const [filename, svg] of Object.entries(icons)) {
    const outPath = path.join(OUT_DIR, filename);
    await sharp(Buffer.from(svg))
      .resize(512, 512)
      .png({ compressionLevel: 9 })
      .toFile(outPath);
    console.log('Generated:', outPath);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
