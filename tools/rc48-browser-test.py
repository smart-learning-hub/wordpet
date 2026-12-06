"""Local release smoke: actual Chromium, synthetic data, offline reload, two tabs."""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/lib/chromium/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'],timeout=10000)
    context=browser.new_context(viewport={'width':768,'height':1024})
    page=context.new_page(); errors=[]
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.goto(url,timeout=15000);page.wait_for_function('!!navigator.serviceWorker.controller',timeout=20000)
    assert 'RC 48' in page.locator('footer').inner_text()
    page.evaluate("s.coins=17; if(!save())throw Error('save failed')")
    second=context.new_page();second.goto(url,timeout=10000)
    second.evaluate("s.coins=29;if(!save())throw Error('save failed')")
    assert page.evaluate('save()===false && storageConflict')
    assert second.evaluate('JSON.parse(localStorage.getItem(KEY)).coins')==29
    page.close();context.set_offline(True);second.reload(timeout=15000)
    assert second.evaluate('s.coins')==29
    assert 'RC 48' in second.locator('footer').inner_text()
    assert not errors,errors
    browser.close()
print('RC48 Chromium: load, SW, two-tab conflict, offline reload passed')
