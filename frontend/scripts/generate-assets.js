const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// 1. Create Editorial Monochrome OpenGraph Image SVG (1200 x 630)
function createOgSvg(photoBase64) {
  const width = 1200;
  const height = 630;

  return `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="avatar-clip">
      <rect x="780" y="70" width="350" height="490" rx="4" />
    </clipPath>
    <pattern id="og-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="1" fill="#FFFFFF" fill-opacity="0.12" />
    </pattern>
  </defs>

  <!-- Monochrome Dark Canvas Background (#050505) -->
  <rect width="${width}" height="${height}" fill="#050505"/>
  <rect width="${width}" height="${height}" fill="url(#og-dots)"/>

  <!-- Subtle hairline grid lines -->
  <line x1="70" y1="0" x2="70" y2="${height}" stroke="#26262A" stroke-width="1" />
  <line x1="${width - 70}" y1="0" x2="${width - 70}" y2="${height}" stroke="#26262A" stroke-width="1" />
  <line x1="0" y1="70" x2="${width}" y2="70" stroke="#26262A" stroke-width="1" />
  <line x1="0" y1="${height - 70}" x2="${width}" y2="${height - 70}" stroke="#26262A" stroke-width="1" />

  <!-- Inner Card Frame (#0B0B0D) -->
  <rect x="70" y="70" width="1060" height="490" rx="4" fill="#0B0B0D" stroke="#26262A" stroke-width="1.5"/>

  <!-- Left Content Column -->
  <!-- Top Badge -->
  <g transform="translate(115, 115)">
    <rect width="48" height="44" rx="2" fill="#FFFFFF"/>
    <text x="24" y="29" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="19" fill="#050505" letter-spacing="0.5">CM</text>
    
    <g transform="translate(64, 12)">
      <rect x="0" y="7" width="7" height="7" fill="#FFFFFF" />
      <text x="18" y="15" font-family="monospace" font-size="12" font-weight="600" fill="#A1A1AA" letter-spacing="1.5">
        APPLICATION SECURITY // FULL-STACK ENGINEERING
      </text>
    </g>
  </g>

  <!-- Name -->
  <text x="115" y="232" font-family="system-ui, -apple-system, sans-serif" font-size="44" font-weight="700" fill="#FFFFFF" letter-spacing="-0.5">
    Chinmaya Kumar Mishra
  </text>

  <!-- Professional Title -->
  <text x="115" y="276" font-family="monospace" font-size="19" font-weight="600" fill="#E4E4E7">
    Application Security Engineer &amp; Software Builder
  </text>

  <!-- Tagline -->
  <text x="115" y="334" font-family="Georgia, serif" font-style="italic" font-size="22" fill="#FFFFFF">
    Securing web apps, APIs, and AI-enabled systems.
  </text>

  <!-- Bio Summary -->
  <text x="115" y="384" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="400" fill="#A1A1AA">
    Web &amp; API security assessments, penetration testing, SAST workflows,
  </text>
  <text x="115" y="410" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="400" fill="#A1A1AA">
    AI/LLM security reviews, and production Next.js / Node.js engineering.
  </text>

  <!-- Divider -->
  <line x1="115" y1="452" x2="730" y2="452" stroke="#26262A" stroke-width="1.5"/>

  <!-- Footer Metadata -->
  <g transform="translate(115, 495)">
    <text font-family="monospace" font-size="13" font-weight="600" fill="#FFFFFF">
      www.chinmayakumarmishra.sbs
    </text>
    <text x="255" font-family="monospace" font-size="13" font-weight="500" fill="#A1A1AA">
      •  Bhubaneswar, IN  •  github.com/chinmaya0011
    </text>
  </g>

  <!-- Right Side Photo Card -->
  <g>
    ${photoBase64 ? `<image href="${photoBase64}" x="780" y="70" width="350" height="490" preserveAspectRatio="xMidYMid slice" clip-path="url(#avatar-clip)" />` : ''}
    
    <!-- Photo Border Overlay -->
    <rect x="780" y="70" width="350" height="490" rx="4" fill="none" stroke="#3F3F46" stroke-width="2"/>

    <!-- Photo Floating Location Badge -->
    <g transform="translate(800, 502)">
      <rect width="196" height="36" rx="2" fill="#050505" fill-opacity="0.92" stroke="#3F3F46" stroke-width="1" />
      <rect x="14" y="14" width="7" height="7" fill="#FFFFFF" />
      <text x="30" y="23" font-family="monospace" font-size="12" font-weight="600" fill="#FFFFFF">
        Bhubaneswar, India
      </text>
    </g>
  </g>

</svg>`;
}

// 2. Create Multi-Resolution ICO buffer
function createIco(pngBuffers) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type 1 = ICO
  header.writeUInt16LE(pngBuffers.length, 4);

  let offset = 6 + (16 * pngBuffers.length);
  const dirEntries = [];

  for (const { buffer, size } of pngBuffers) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // width (0 = 256)
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // height (0 = 256)
    entry.writeUInt8(0, 2); // color count
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // planes
    entry.writeUInt16LE(32, 6); // bit count
    entry.writeUInt32LE(buffer.length, 8); // size
    entry.writeUInt32LE(offset, 12); // offset
    dirEntries.push(entry);
    offset += buffer.length;
  }

  return Buffer.concat([header, ...dirEntries, ...pngBuffers.map(b => b.buffer)]);
}

async function buildAll() {
  const publicDir = path.join(__dirname, '..', 'public');
  const imagesDir = path.join(publicDir, 'images');
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });
  if (!fs.existsSync(imagesDir)) fs.mkdirSync(imagesDir, { recursive: true });

  const sourceIconPath = path.join(publicDir, 'chinmaya.png');
  if (!fs.existsSync(sourceIconPath)) {
    throw new Error(`Source icon ${sourceIconPath} not found!`);
  }

  console.log(`Loading source image: ${sourceIconPath}...`);
  const sourceBuffer = fs.readFileSync(sourceIconPath);

  // Extract a square centered on the face for favicons and square icons
  // Image is 824 x 1024. Extract 700x700 starting at x: 62, y: 40.
  console.log('Extracting face-centered square region for icon suite...');
  const squareFaceBuffer = await sharp(sourceBuffer)
    .extract({ left: 62, top: 40, width: 700, height: 700 })
    .png()
    .toBuffer();

  console.log('Generating crisp multi-resolution favicons and touch icons...');

  // Icon sizes needed across standard browsers, Google search, Apple iOS, and Android PWA
  const png16 = await sharp(squareFaceBuffer).resize(16, 16).png().toBuffer();
  const png32 = await sharp(squareFaceBuffer).resize(32, 32).png().toBuffer();
  const png48 = await sharp(squareFaceBuffer).resize(48, 48).png().toBuffer();
  const png96 = await sharp(squareFaceBuffer).resize(96, 96).png().toBuffer();
  const png180 = await sharp(squareFaceBuffer).resize(180, 180).png().toBuffer();
  const png192 = await sharp(squareFaceBuffer).resize(192, 192).png().toBuffer();
  const png256 = await sharp(squareFaceBuffer).resize(256, 256).png().toBuffer();
  const png512 = await sharp(squareFaceBuffer).resize(512, 512).png().toBuffer();

  // 1. Multi-Resolution ICO containing 16x16, 32x32, 48x48, and 256x256
  const icoBuffer = createIco([
    { buffer: png16, size: 16 },
    { buffer: png32, size: 32 },
    { buffer: png48, size: 48 },
    { buffer: png256, size: 256 },
  ]);
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoBuffer);
  console.log(`Saved favicon.ico (${icoBuffer.length} bytes, 4 resolutions)`);

  // 2. Individual PNG favicons and app icons
  const iconFiles = [
    { name: 'favicon-16x16.png', buffer: png16 },
    { name: 'favicon-32x32.png', buffer: png32 },
    { name: 'icon.png', buffer: png32 },
    { name: 'favicon-48x48.png', buffer: png48 },
    { name: 'favicon-96x96.png', buffer: png96 },
    { name: 'apple-icon.png', buffer: png180 },
    { name: 'apple-touch-icon.png', buffer: png180 },
    { name: 'icon-192.png', buffer: png192 },
    { name: 'android-chrome-192x192.png', buffer: png192 },
    { name: 'icon-512.png', buffer: png512 },
    { name: 'android-chrome-512x512.png', buffer: png512 },
  ];

  for (const { name, buffer } of iconFiles) {
    fs.writeFileSync(path.join(publicDir, name), buffer);
    console.log(`Saved ${name} (${buffer.length} bytes)`);
  }

  // 3. Update optimized profile image in public/images/chinmaya.jpg and public/chinmaya.jpg
  const optimizedPhotoJpeg = await sharp(sourceBuffer)
    .resize(824, 1024, { fit: 'cover' })
    .jpeg({ quality: 92, mozjpeg: true })
    .toBuffer();

  fs.writeFileSync(path.join(imagesDir, 'chinmaya.jpg'), optimizedPhotoJpeg);
  console.log(`Updated public/images/chinmaya.jpg (${optimizedPhotoJpeg.length} bytes)`);

  fs.writeFileSync(path.join(publicDir, 'chinmaya.jpg'), optimizedPhotoJpeg);
  console.log(`Updated public/chinmaya.jpg (${optimizedPhotoJpeg.length} bytes)`);

  // Ensure public/images/chinmaya.png is synchronized for src="/images/chinmaya.png"
  const destImagesPng = path.join(imagesDir, 'chinmaya.png');
  fs.copyFileSync(sourceIconPath, destImagesPng);
  console.log(`Synced public/images/chinmaya.png (${fs.statSync(destImagesPng).size} bytes)`);

  // 4. Generate Editorial OpenGraph Image (1200x630)
  console.log('Generating Editorial OpenGraph Image (1200x630)...');
  const ogPhotoBuffer = await sharp(sourceBuffer)
    .resize(350, 490, { fit: 'cover', position: 'top' })
    .grayscale()
    .modulate({ brightness: 0.96 })
    .jpeg({ quality: 92 })
    .toBuffer();
  const photoDataUri = `data:image/jpeg;base64,${ogPhotoBuffer.toString('base64')}`;

  const ogSvg = Buffer.from(createOgSvg(photoDataUri));
  const ogPng = await sharp(ogSvg).resize(1200, 630).png({ quality: 95 }).toBuffer();

  fs.writeFileSync(path.join(publicDir, 'og-image.png'), ogPng);
  fs.writeFileSync(path.join(publicDir, 'opengraph-image.png'), ogPng);
  console.log('Generated og-image.png and opengraph-image.png');

  console.log('All branding, icon suite, and metadata assets updated successfully!');
}

buildAll().catch(err => {
  console.error('Asset generation failed:', err);
  process.exit(1);
});
