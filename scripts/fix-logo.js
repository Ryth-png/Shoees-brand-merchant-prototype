const fs = require('fs');
const path = require('path');

const originalPath = path.join(__dirname, '..', 'fixed-logo', 'shoees-high-resolution-logo.svg');
const content = fs.readFileSync(originalPath, 'utf8');

const match = content.match(/<svg xml:space="preserve"[^>]*viewBox="0 0 751 132"[^>]*>([\s\S]*?)<\/svg>\s*<\/svg>/);

if (!match) {
  console.error('Could not find inner SVG content');
  process.exit(1);
}

const innerContent = match[1].trim();

// 1. Primary tight SVG
const primarySvg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 751 132" width="751" height="132">\n${innerContent}\n</svg>`;
fs.writeFileSync(path.join(__dirname, '..', 'public', 'logo', 'shoees-logo-primary.svg'), primarySvg, 'utf8');
fs.writeFileSync(path.join(__dirname, '..', 'public', 'logo', 'shoees-high-resolution-logo.svg'), primarySvg, 'utf8');
console.log('Created shoees-logo-primary.svg and updated shoees-high-resolution-logo.svg');

// 2. White tight SVG for dark backgrounds
const whiteContent = innerContent
  .replace(/stop-color="#022680"/g, 'stop-color="#FFFFFF"')
  .replace(/stop-color="#005bf9"/g, 'stop-color="#93C5FD"')
  .replace(/fill="#022680"/g, 'fill="#FFFFFF"');
const whiteSvg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 751 132" width="751" height="132">\n${whiteContent}\n</svg>`;
fs.writeFileSync(path.join(__dirname, '..', 'public', 'logo', 'shoees-logo-white.svg'), whiteSvg, 'utf8');
console.log('Created shoees-logo-white.svg');

// 3. Grayscale tight SVG
const grayPath = path.join(__dirname, '..', 'fixed-logo', 'shoees-high-resolution-logo-grayscale.svg');
const grayContent = fs.readFileSync(grayPath, 'utf8');
const grayMatch = grayContent.match(/<svg xml:space="preserve"[^>]*viewBox="0 0 751 132"[^>]*>([\s\S]*?)<\/svg>\s*<\/svg>/);

if (grayMatch) {
  const grayInner = grayMatch[1].trim();
  const graySvg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 751 132" width="751" height="132">\n${grayInner}\n</svg>`;
  fs.writeFileSync(path.join(__dirname, '..', 'public', 'logo', 'shoees-logo-grayscale.svg'), graySvg, 'utf8');
  fs.writeFileSync(path.join(__dirname, '..', 'public', 'logo', 'shoees-high-resolution-logo-grayscale.svg'), graySvg, 'utf8');
  console.log('Created shoees-logo-grayscale.svg and updated shoees-high-resolution-logo-grayscale.svg');
}

