const fs = require('fs');
const path = require('path');

const scriptTag = '<script src="/dashboard-console-capture.js"></script>';

function injectScript(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  if (content.includes('dashboard-console-capture.js')) {
    console.log(`✓ ${filePath} already has console capture script`);
    return;
  }
  
  if (content.includes('</head>')) {
    content = content.replace('</head>', `  ${scriptTag}\n</head>`);
    fs.writeFileSync(filePath, content);
    console.log(`✓ Injected console capture into ${filePath}`);
  }
}

const outDir = path.join(process.cwd(), '.next/server/app');

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      walkDir(filePath);
    } else if (file.endsWith('.html')) {
      injectScript(filePath);
    }
  });
}

if (fs.existsSync(outDir)) {
  walkDir(outDir);
  console.log('✓ Console capture script injection complete');
} else {
  console.log('ℹ .next/server/app directory not found, skipping injection');
}