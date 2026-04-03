import fs from 'fs';
import path from 'path';

const sourceDir = path.resolve('..', 'stitch');
const destDir = path.resolve('src', 'screens');

const screenMap = {
    'SCREEN_11': '../student_dashboard_final/index.html',
    'SCREEN_20': '../academics_analytics_final/index.html',
    'SCREEN_6': '../smart_attendance_final/index.html',
    'SCREEN_15': '../profile_support_hub_final/index.html',
    // fallback to '#' if unknown
};

// Create dest dir
fs.mkdirSync(destDir, { recursive: true });

const folders = fs.readdirSync(sourceDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

const inputMap = {
    main: path.resolve('index.html')
};

folders.forEach(folder => {
    const srcFolder = path.join(sourceDir, folder);
    const destFolder = path.join(destDir, folder);
    
    fs.mkdirSync(destFolder, { recursive: true });

    // Copy screen.png if exists
    if (fs.existsSync(path.join(srcFolder, 'screen.png'))) {
        fs.copyFileSync(path.join(srcFolder, 'screen.png'), path.join(destFolder, 'screen.png'));
    }

    // Process HTML if exists
    const codeHtmlPath = path.join(srcFolder, 'code.html');
    if (fs.existsSync(codeHtmlPath)) {
        let html = fs.readFileSync(codeHtmlPath, 'utf-8');

        // Replace CDN
        html = html.replace(
            /<script src="https:\/\/cdn\.tailwindcss\.com\?plugins=forms,container-queries"><\/script>/,
            '<link rel="stylesheet" href="../../style.css"><link rel="stylesheet" href="../../../src/style.css">'
        );

        // Remove inline config script
        html = html.replace(/<script id="tailwind-config">[\s\S]*?<\/script>/, '');

        // Replace links
        html = html.replace(/\{\{DATA:SCREEN:([^}]+)\}\}/g, (match, screenId) => {
            return screenMap[screenId] || '#';
        });

        // Add proper script tag for Vite module loading if needed (optional)
        // Ensure relative stylesheet path points to root src/style.css
        html = html.replace('<link rel="stylesheet" href="../../style.css"><link rel="stylesheet" href="../../../src/style.css">', '<link rel="stylesheet" href="/src/style.css">');

        fs.writeFileSync(path.join(destFolder, 'index.html'), html);
        inputMap[folder] = path.resolve(destFolder, 'index.html');
    }
});

// redirect index to login
const mainHtml = `<!DOCTYPE html>
<html>
<head>
  <meta http-equiv="refresh" content="0; url=src/screens/student_login_final/index.html" />
</head>
<body></body>
</html>`;
fs.writeFileSync('index.html', mainHtml);

// write vite.config.js
const viteConfig = `import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: ${JSON.stringify(inputMap, null, 2)}
    }
  }
});
`;
fs.writeFileSync('vite.config.js', viteConfig);

// write style.css
const styleCss = `@tailwind base;
@tailwind components;
@tailwind utilities;
`;
fs.writeFileSync('src/style.css', styleCss);

console.log('Processing complete!');
