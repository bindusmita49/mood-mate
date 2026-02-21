const fs = require('fs');
const path = require('path');

function bundle() {
    const dir = 'c:/Users/bindu/.gemini/antigravity/playground/triple-comet';
    const htmlPath = path.join(dir, 'index.html');
    const cssPath = path.join(dir, 'style.css');
    const jsPath = path.join(dir, 'script.js');

    let html = fs.readFileSync(htmlPath, 'utf-8');
    const css = fs.readFileSync(cssPath, 'utf-8');
    const js = fs.readFileSync(jsPath, 'utf-8');

    if (html.includes('<link rel="stylesheet" href="style.css">')) {
        html = html.replace('<link rel="stylesheet" href="style.css">', `<style>\n${css}\n</style>`);
    }

    if (html.includes('<script src="script.js"></script>')) {
        html = html.replace('<script src="script.js"></script>', `<script>\n${js}\n</script>`);
    }

    fs.writeFileSync(htmlPath, html, 'utf-8');
    console.log("Bundled successfully!");
}

bundle();
