const fs = require('fs');
const path = require('path');
const impl = require('next/dist/server/lib/squoosh/impl');
const ImageData = require('next/dist/server/lib/squoosh/image_data').default;

(async () => {
  const srcPath = path.join(__dirname, '..', 'fixed-logo', 'color-trademark.webp');
  const buf = fs.readFileSync(srcPath);
  const decoded = await impl.decodeBuffer(buf);
  const data = decoded._data || decoded.data;
  const { width, height } = decoded;

  let minX = width, minY = height, maxX = 0, maxY = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      if (data[idx + 3] > 10) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  // Add 16px horizontal and 12px vertical padding
  const padX = 16;
  const padY = 12;
  const startX = Math.max(0, minX - padX);
  const startY = Math.max(0, minY - padY);
  const endX = Math.min(width - 1, maxX + padX);
  const endY = Math.min(height - 1, maxY + padY);

  const newW = endX - startX + 1;
  const newH = endY - startY + 1;
  const newData = new Uint8ClampedArray(newW * newH * 4);

  for (let y = 0; y < newH; y++) {
    for (let x = 0; x < newW; x++) {
      const srcIdx = ((startY + y) * width + (startX + x)) * 4;
      const dstIdx = (y * newW + x) * 4;
      newData[dstIdx] = data[srcIdx];
      newData[dstIdx + 1] = data[srcIdx + 1];
      newData[dstIdx + 2] = data[srcIdx + 2];
      newData[dstIdx + 3] = data[srcIdx + 3];
    }
  }

  const croppedImage = ImageData.from({
    width: newW,
    height: newH,
    data: newData,
  });

  const webpBuffer = await impl.encodeWebp(croppedImage, { quality: 100 });
  const outPath = path.join(__dirname, '..', 'public', 'logo', 'color-trademark.webp');
  fs.writeFileSync(outPath, Buffer.from(webpBuffer));
  console.log('Successfully cropped and saved color-trademark.webp!');
  console.log(`Original: ${width}x${height} -> Cropped: ${newW}x${newH} (Aspect ratio: ${(newW / newH).toFixed(2)} : 1)`);

  // Also create a tight SVG for vector crispness
  const svgSrc = fs.readFileSync(path.join(__dirname, '..', 'fixed-logo', 'color-trademark.svg'), 'utf8');
  // color-trademark.svg has elements from x=127..673, y=348..450
  // Inner viewBox can be viewBox="120 340 560 120"
  const tightSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${startX} ${startY} ${newW} ${newH}" width="${newW}" height="${newH}">\n` +
    svgSrc.replace(/<svg[^>]*>/, '').replace(/<\/svg>/, '').trim() +
    '\n</svg>';
  fs.writeFileSync(path.join(__dirname, '..', 'public', 'logo', 'color-trademark.svg'), tightSvg, 'utf8');
  console.log('Successfully created tight color-trademark.svg!');
})();

