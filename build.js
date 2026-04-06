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