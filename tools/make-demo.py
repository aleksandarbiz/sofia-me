#!/usr/bin/env python3
"""Pravi DEMO prikaz (bez servera) iz ovog repozitorijuma — za pregled izmjena prije objave.
   Demo radi u pregledaču (localStorage), sa probnim podacima; kod sajta i aplikacije je isti kao na serveru.
   Pokretanje:  python3 tools/make-demo.py /putanja/do/izlaznog/foldera
   Izlaz: index.html (okvir Sajt / Aplikacija, Desktop / Tablet / Telefon), site/, app/"""
import os, re, shutil, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(root, '..', 'sofia-demo'))
os.makedirs(out, exist_ok=True)
for d in ('site', 'app'):
    shutil.rmtree(os.path.join(out, d), ignore_errors=True)
shutil.copytree(os.path.join(root, 'assets'), os.path.join(out, 'site', 'assets'))
os.makedirs(os.path.join(out, 'app'))
h = open(os.path.join(root, 'index.html'), encoding='utf8').read()
h, n1 = re.subn(r"<script>window\.SOFIA_ENV = \{[^<]*\};</script>\n<script src=\"api/\?a=boot\"></script>\n", '', h)
open(os.path.join(out, 'site', 'index.html'), 'w', encoding='utf8').write(h)
a = open(os.path.join(root, 'admin', 'index.html'), encoding='utf8').read()
a, n2 = re.subn(r"<script>window\.SOFIA_ENV = \{[^<]*\};</script>\n", '', a)
a = a.replace('../assets/', '../site/assets/').replace('href="../" id="siteLink"', 'href="../site/index.html" id="siteLink"')
open(os.path.join(out, 'app', 'index.html'), 'w', encoding='utf8').write(a)
for f in ('app.js', 'app.css'):
    shutil.copy(os.path.join(root, 'admin', f), os.path.join(out, 'app', f))
shutil.copy(os.path.join(root, 'tools', 'demo-wrapper.html'), os.path.join(out, 'index.html'))
assert n1 == 1 and n2 == 1, 'SOFIA_ENV red nije pronađen — provjeri index.html / admin/index.html'
print('demo →', out)
