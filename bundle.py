import os
import sys

def bundle():
    html_path = 'c:/Users/bindu/.gemini/antigravity/playground/triple-comet/index.html'
    css_path = 'c:/Users/bindu/.gemini/antigravity/playground/triple-comet/style.css'
    js_path = 'c:/Users/bindu/.gemini/antigravity/playground/triple-comet/script.js'
    
    with open(html_path, 'r', encoding='utf-8') as f:
        html = f.read()
        
    with open(css_path, 'r', encoding='utf-8') as f:
        css = f.read()
        
    with open(js_path, 'r', encoding='utf-8') as f:
        js = f.read()
        
    # Replace the link tags with the actual content
    if '<link rel="stylesheet" href="style.css">' in html:
        html = html.replace('<link rel="stylesheet" href="style.css">', f'<style>\n{css}\n</style>')
        
    if '<script src="script.js"></script>' in html:
        html = html.replace('<script src="script.js"></script>', f'<script>\n{js}\n</script>')
        
    with open(html_path, 'w', encoding='utf-8') as f:
        f.write(html)
        
    print("Bundled successfully!")

if __name__ == '__main__':
    bundle()
