const fs = require('fs');
const path = require('path');

const replaceInFile = (filePath) => {
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/bg-slate-900/g, 'bg-black');
  content = content.replace(/bg-slate-800\/50/g, 'bg-zinc-900/50');
  content = content.replace(/bg-slate-800/g, 'bg-zinc-900');
  content = content.replace(/border-slate-800/g, 'border-zinc-800');
  content = content.replace(/border-slate-700/g, 'border-zinc-800');
  content = content.replace(/bg-slate-900\/50/g, 'bg-zinc-900/50');
  content = content.replace(/bg-slate-900\/60/g, 'bg-black/60');
  content = content.replace(/bg-slate-900\/70/g, 'bg-black/70');
  fs.writeFileSync(filePath, content);
};

['src/pages/Home.tsx', 'src/pages/About.tsx', 'src/pages/Admission.tsx', 'src/pages/Contact.tsx', 'src/components/HowToApply.tsx'].forEach(p => replaceInFile(path.join(__dirname, p)));
