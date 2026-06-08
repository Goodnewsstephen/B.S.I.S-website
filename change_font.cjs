const fs = require('fs');
const path = require('path');

function replaceInDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('font-extrabold')) {
        content = content.replace(/font-extrabold/g, 'font-display font-bold');
        fs.writeFileSync(fullPath, content);
      }
    }
  }
}

replaceInDir('./src');
console.log('Done!');
