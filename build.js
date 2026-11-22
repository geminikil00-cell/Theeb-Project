const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist');
const parts = ['part1.js', 'part2.js', 'part3.js'];

let combined = '';

for (const part of parts) {
  const partPath = path.join(distDir, part);
  combined += fs.readFileSync(partPath, 'utf8') + '\n\n';
}

fs.writeFileSync(path.join(distDir, 'app.js'), combined, 'utf8');
console.log('Combined app.js: ' + combined.length + ' chars');

// Sync files to android-app/www if it exists
const androidWwwDir = path.join(__dirname, 'android-app', 'www');
if (fs.existsSync(androidWwwDir)) {
  const filesToCopy = [
    'app.js', 'api.js', 'boot.js', 'env.js', 'index.html', 'login.html',
    'part1.js', 'part2.js', 'part3.js', 'styles.css', 'favicon.svg', 'step fitness gym logo.png'
  ];
  for (const file of filesToCopy) {
    const src = path.join(distDir, file);
    const dest = path.join(androidWwwDir, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dest);
    }
  }
  console.log('Synced files to android-app/www');
}

// Sync files to android-app native assets if it exists
const androidAssetsDir = path.join(__dirname, 'android-app', 'android', 'app', 'src', 'main', 'assets', 'public');
if (fs.existsSync(androidAssetsDir)) {
  const filesToCopy = [
    'app.js', 'api.js', 'boot.js', 'env.js', 'index.html', 'login.html',
    'part1.js', 'part2.js', 'part3.js', 'styles.css', 'favicon.svg', 'step fitness gym logo.png'
  ];
  for (const file of filesToCopy) {
    const src = path.join(distDir, file);
    const dest = path.join(androidAssetsDir, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dest);
    }
  }
  console.log('Synced files to android-app native assets/public');
}