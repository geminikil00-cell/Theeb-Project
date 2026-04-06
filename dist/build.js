const fs = require('fs');
const parts = ['part1.js', 'part2.js', 'part3.js'];
let combined = '';
parts.forEach(p => {
  combined += fs.readFileSync(p, 'utf8') + '\n\n';
});
fs.writeFileSync('app.js', combined, 'utf8');
console.log('Combined app.js: ' + combined.length + ' chars');
