#!/usr/bin/env python3
"""بيبني نسخة التشغيل الحقيقي في مجلد prod/ (من غير توكن مدمج ومن غير شارة «نسخة تجريبية»)."""
import os, re, shutil, sys

SRC = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(SRC, 'prod')
FILES = ['index.html', 'app.js', 'engine.js', 'styles.css', 'sw.js', 'manifest.webmanifest',
         'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'icon-mark.png',
         'apple-touch-icon.png', 'favicon.ico', 'favicon-32.png', 'mido.jpg', 'OneSignalSDKWorker.js']

os.makedirs(OUT, exist_ok=True)
for f in FILES:
    shutil.copyfile(os.path.join(SRC, f), os.path.join(OUT, f))

app = open(os.path.join(OUT, 'app.js'), encoding='utf-8').read()
app, n1 = re.subn(r"var DEMO_MODE = true;", "var DEMO_MODE = false;", app, count=1)
app, n2 = re.subn(r"var DEFAULT_FEED = '[^']*';", "var DEFAULT_FEED = '';", app, count=1)
if n1 != 1 or n2 != 1:
    sys.exit('build: تعذّر تعديل app.js (DEMO_MODE=%d DEFAULT_FEED=%d)' % (n1, n2))
if re.search(r"t=[0-9a-f]{32}", app):
    sys.exit('build: لسه فيه توكن في app.js')
open(os.path.join(OUT, 'app.js'), 'w', encoding='utf-8').write(app)
print('prod build ok:', len(FILES), 'files')
