import sys, os
from playwright.sync_api import sync_playwright
D="/workspace/crispladew-build/_story"
mode=sys.argv[1]
os.makedirs(D+"/frames",exist_ok=True); os.makedirs(D+"/prev",exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox","--allow-file-access-from-files","--force-device-scale-factor=1"])
    pg=b.new_page(viewport={"width":1280,"height":720})
    pg.goto("file://"+D+"/story.html", wait_until="networkidle")
    pg.evaluate("document.fonts.ready")
    if mode=="prev":
        ts=[float(x) for x in sys.argv[2].split(",")]
        for t in ts:
            pg.evaluate(f"window.seek({t})")
            pg.screenshot(path=f"{D}/prev/t{t:05.2f}.png")
    else:
        for n in range(450):
            t=n/30
            pg.evaluate(f"window.seek({t})")
            pg.screenshot(path=f"{D}/frames/f{n:04d}.png")
    print(pg.evaluate("[...document.fonts].filter(f=>f.status=='loaded').map(f=>f.family+f.weight).join(',')"))
    b.close()
