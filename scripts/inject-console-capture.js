const fs = require('fs');
const path = require('path');

function findHtmlFiles(dir, fileList) {
  fileList = fileList || [];
  const files = fs.readdirSync(dir);

  files.forEach(function(file) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      findHtmlFiles(filePath, fileList);
    } else if (file.endsWith('.html')) {
      fileList.push(filePath);
    }
  });

  return fileList;
}

function injectScript(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  const scriptTag = '<script src="/dashboard-console-capture.js"></script>';

  if (content.includes('dashboard-console-capture.js')) {
    return;
  }

  if (content.includes('</head>')) {
    content = content.replace('</head>', scriptTag + '</head>');
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Injected console capture script into ' + filePath);
  }
}

function main() {
  const buildDir = path.join(process.cwd(), '.next');

  if (!fs.existsSync(buildDir)) {
    console.log('No build directory found, skipping console capture injection.');
    return;
  }

  try {
    const htmlFiles = findHtmlFiles(buildDir, []);
    htmlFiles.forEach(injectScript);
    console.log('Console capture injection complete. Processed ' + htmlFiles.length + ' file(s).');
  } catch (error) {
    console.error('Error during console capture injection:', error.message);
  }
}

main();