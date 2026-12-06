"""Run with Python Playwright and system Chromium from a development checkout."""
import functools
import http.server
import io
import json
import os
from pathlib import Path
import shutil
import subprocess
import tarfile
import tempfile
from threading import Thread
import zipfile

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
BASE = os.environ.get("WORDPET_TEST_BASE", "c0ddaf372572b6d2cea63ff4e46f1d193d84d658")


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def smoke(page, context, url, site):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("dialog", lambda dialog: dialog.accept())
    page.goto(url)
    page.wait_for_function("navigator.serviceWorker.controller")
    assert page.locator("h1").inner_text().endswith(("3.1", "3.2.1"))
    legacy_progress = page.evaluate("""() => {
      s.name = '測試寵物';
      s.coins = 100;
      s.records[bank[0].id] = E.update(null, true, false, 0);
      save();
      return {id: bank[0].id, record: s.records[bank[0].id]};
    }""")

    for filename in ["index.html", "app.js", "sw.js", "manifest.webmanifest", "learning.js", "learning-ui.js"]:
        shutil.copyfile(ROOT / filename, site / filename)
    shutil.copytree(ROOT / "course", site / "course", dirs_exist_ok=True)
    page.evaluate("registration.update()")
    page.wait_for_function("registration.waiting")
    page.get_by_role("button", name="更新新版").click()
    page.wait_for_function("document.querySelector('h1').textContent.includes('3.3.0')")
    assert page.evaluate("s.name === '測試寵物' && s.coins === 100")
    assert page.evaluate("id => s.records[id]", legacy_progress["id"]) == legacy_progress["record"]
    assert page.evaluate("""() => {
      const combined = all();
      return combined.length === bank.length + coursePoints.length &&
        combined.some(p => pointBank(p) === 'legacy') &&
        combined.some(p => pointBank(p) === 'course');
    }""")
    assert page.evaluate("""normalizeCourseAnswer("DON'T  have to") === normalizeCourseAnswer("don’t have to")""")

    page.get_by_role("button", name="英語課程").click()
    menu = page.get_by_label("專項")
    menu.select_option("writing")
    page.locator(".entry").filter(has_text="寫一則簡短邀請").wait_for()
    assert all(label == "寫作" for label in page.locator(".entry > small").all_text_contents())
    page.get_by_role("button", name="B2", exact=True).click()
    page.locator(".entry").filter(has_text="以對等準則比較兩個選項").wait_for()
    empty_combination = page.evaluate("""
      course.levels.flatMap(level => Object.keys(course.modules).map(module => [level, module]))
        .find(([level, module]) => !courseUnits.some(unit => unit.level === level && unit.module === module))
    """)
    if empty_combination:
        empty_level, empty_module = empty_combination
        page.get_by_role("button", name=empty_level, exact=True).click()
        menu.select_option(empty_module)
        page.get_by_text("這個級別與專項目前沒有教材。").wait_for()
    menu.select_option("writing")
    page.get_by_role("button", name="C2", exact=True).click()
    page.locator(".entry").filter(has_text="用限定語修訂過強的專業結論").wait_for()
    menu.select_option("")
    page.get_by_role("button", name="C2", exact=True).click()
    page.locator(".entry").filter(has_text="區分制度用語的承諾與保留").get_by_role("button").click()
    assert page.get_by_role("heading", name="區分制度用語的承諾與保留").is_visible()
    page.get_by_role("button", name="返回課程目錄").click()
    page.get_by_role("button", name="B2", exact=True).click()
    page.locator(".entry").filter(has_text="區分文本證據與因果推論").get_by_role("button").click()
    page.get_by_role("button", name="找出報導中的比較基準").click()
    assert page.get_by_role("heading", name="找出報導中的比較基準").is_visible()
    page.get_by_role("button", name="返回課程目錄").click()
    page.get_by_role("button", name="A1", exact=True).click()
    page.locator(".entry").filter(has_text="沒聽清楚時請對方重說").get_by_role("button").click()
    assert page.get_by_role("heading", name="口說任務").is_visible()
    assert page.get_by_role("heading", name="寫作任務").is_visible()
    page.get_by_role("button", name="開始本節練習").click()

    context.set_offline(True)
    page.evaluate("document.querySelector('audio').play()")
    page.wait_for_function("document.querySelector('audio').currentTime > 0")
    assert page.evaluate(
        """async () => {
          const response = await fetch('course/repeat.mp3', {headers: {Range:'bytes=0-31'}});
          const assets = new Set(coursePoints.flatMap(point => point.questions.map(q => q.audioFile).filter(Boolean)));
          const offline = await Promise.all([...assets].map(async path => {
            const asset = await fetch(path);
            return asset.ok && (await asset.arrayBuffer()).byteLength > 0;
          }));
          return response.status === 206 && (await response.arrayBuffer()).byteLength === 32 && offline.every(Boolean);
        }"""
    )
    for variant in range(5):
        assert page.evaluate("current.i") == variant
        correct = page.evaluate("current.q.answer")
        if page.locator("#typed").count():
            page.locator("#typed").fill(correct)
            page.get_by_role("button", name="確認", exact=True).click()
        else:
            page.locator(".options button").filter(has_text=correct).click()
        assert page.get_by_text("答對了！", exact=False).is_visible()
        page.get_by_role("button", name="下一題").click()
    assert page.get_by_text("已練習 5/5", exact=False).is_visible()
    assert page.evaluate("""
      s.coins === 108 && s.records['course:a1-request-repeat'].attempts === 5 &&
      s.records['course:a1-request-repeat'].due > Date.now()
    """)

    page.get_by_role("button", name="返回課程目錄").click()
    page.locator(".entry").filter(has_text="讀懂出入口的簡短告示").get_by_role("button").click()
    draft = "Please use the door on the right. <Exit>"
    page.get_by_label("寫作草稿").fill(draft)
    page.get_by_role("button", name="開始錄音").click()
    page.get_by_text("正在錄音。").wait_for()
    page.wait_for_function("performance.now() - speakingSession.startedAt >= 500")
    page.get_by_role("button", name="停止錄音").click()
    playback = page.get_by_label("口說錄音回聽")
    playback.wait_for()
    page.evaluate("document.querySelector('#course-recorder audio').play()")
    page.wait_for_function("document.querySelector('#course-recorder audio').currentTime > 0")
    assert page.get_by_label("寫作草稿").input_value() == draft
    page.get_by_role("button", name="刪除錄音").click()
    assert not playback.count()
    page.get_by_role("button", name="開始錄音").click()
    page.get_by_text("正在錄音。").wait_for()
    page.evaluate("window.testMic = speakingSession.stream")
    page.get_by_role("button", name="返回課程目錄").click()
    page.wait_for_function("!speakingSession && testMic.getTracks().every(t => t.readyState === 'ended')")
    page.locator(".entry").filter(has_text="讀懂出入口的簡短告示").get_by_role("button").click()
    page.get_by_label("寫作草稿").fill(draft)
    page.get_by_role("button", name="儲存草稿").click()
    page.get_by_text("寫作草稿已儲存").wait_for()

    page.reload()
    assert page.locator("h1").inner_text().endswith("3.3.0 RC 22")
    page.get_by_role("button", name="英語課程").click()
    page.locator(".entry").filter(has_text="讀懂出入口的簡短告示").get_by_role("button").click()
    assert page.get_by_label("寫作草稿").input_value() == draft
    page.get_by_role("button", name="管理").click()
    with page.expect_download() as backup_event:
        page.get_by_role("button", name="下載學習備份 JSON").click()
    backup = backup_event.value.path()
    page.evaluate("s.coins = 4; s.courseDrafts = {}; save()")
    page.locator("#restorefile").set_input_files(str(backup))
    page.locator("button[data-a=restore]").click()
    page.wait_for_function("s.coins === 108 && s.name === '測試寵物'")
    assert page.evaluate("s.courseDrafts['course:a1-door-notices']") == draft
    page.locator("#restorefile").set_input_files({
        "name": "invalid.json", "mimeType": "application/json",
        "buffer": b'{"schema":2,"records":[],"daily":{},"custom":[]}',
    })
    page.locator("button[data-a=restore]").click()
    page.get_by_text("資料格式不符").wait_for()
    assert page.evaluate("s.coins === 108")

    page.get_by_role("button", name="英語課程").click()
    page.get_by_role("button", name="返回課程目錄").click()
    page.get_by_role("button", name="A2", exact=True).click()
    page.locator(".entry").filter(has_text="從時刻表找出可搭的班次").get_by_role("button").click()
    page.get_by_role("button", name="開始本節練習").click()
    page.get_by_role("button", name="09:10").click()
    assert page.evaluate("s.records['course:a2-reading-timetables'].miss === 1")
    assert page.evaluate("s.logs.at(-1).ok === false && s.logs.at(-1).mode === 'course'")
    page.evaluate("s.records['course:a2-reading-timetables'].due = Date.now() - 1000")
    menu_button = page.locator("button[data-a=menu]")
    if menu_button.is_visible():
        menu_button.click()
    page.locator('button[data-a=mode][data-v=review]').click()
    page.get_by_text("需要在 09:00 前抵達 Museum。哪班符合？").wait_for()
    page.get_by_role("button", name="4 號公車").click()
    assert page.evaluate("""
      s.logs.at(-1).ok && s.logs.at(-1).mode === 'review' &&
      s.records['course:a2-reading-timetables'].due > Date.now()
    """)

    export = page.locator("button[data-a=excel]").first
    if not export.count():
        page.get_by_role("button", name="紀錄").click()
    with page.expect_download() as excel_event:
        export.click()
    with zipfile.ZipFile(excel_event.value.path()) as workbook:
        assert workbook.testzip() is None
        assert all(sheet in workbook.read("xl/workbook.xml").decode() for sheet in ("課程進度", "多維掌握", "測試與提示", "專項歷程"))
        assert "course:a1-request-repeat" in workbook.read("xl/worksheets/sheet8.xml").decode()
        assert "course:a2-reading-timetables" in workbook.read("xl/worksheets/sheet4.xml").decode()
    page.get_by_role("button", name="英語課程").click()
    page.get_by_role("button", name="返回課程目錄").click()
    page.get_by_role("button", name="A1", exact=True).click()
    page.locator(".entry").filter(has_text="把開放時間告訴同行者").get_by_role("button").click()
    page.get_by_role("button", name="開始本節練習").click()
    page.get_by_text("哪一天可以到圖書館？").wait_for()
    page.evaluate("document.querySelector('.questionpane audio').play()")
    page.wait_for_function("document.querySelector('.questionpane audio').currentTime > 0")
    page.get_by_role("button", name="星期六。").click()
    assert page.evaluate("s.logs.at(-1).id === 'course:a1-relay-opening-hours' && s.logs.at(-1).ok")
    page.get_by_role("button", name="英語課程").click()
    page.get_by_role("button", name="返回課程目錄").click()
    page.locator(".entry").filter(has_text="用 there is 和 there are 介紹房間").get_by_role("button").click()
    page.get_by_role("button", name="在房間描述中從 a 或 an 改用 the").click()
    page.get_by_role("button", name="開始本知識點練習").click()
    page.get_by_text("哪件東西放在門旁？").wait_for()
    page.get_by_role("button", name="雨傘。").click()
    assert page.evaluate("""
      s.logs.at(-1).id === 'course:a1-room-articles' && s.logs.at(-1).ok &&
      !s.records['course:a1-room-inventory']
    """)
    menu_button = page.locator("button[data-a=menu]")
    if menu_button.is_visible():
        menu_button.click()
    source = page.get_by_label("題庫來源")
    source.select_option("legacy")
    page.wait_for_function("current && pointBank(current.p) === 'legacy'")
    assert page.get_by_text("舊版題庫", exact=False).count() > 0
    if not source.is_visible():
        menu_button.click()
    source.select_option("course")
    page.wait_for_function("current && pointBank(current.p) === 'course' && !rec(current.p)")
    assert page.evaluate("s.practiceBank") == "course"
    page.reload()
    assert page.evaluate("s.practiceBank") == "course"
    assert page.evaluate("id => s.records[id]", legacy_progress["id"]) == legacy_progress["record"]
    page.get_by_role("button", name="英語課程").click()
    if page.get_by_role("button", name="返回課程目錄").is_visible():
        page.get_by_role("button", name="返回課程目錄").click()
    page.get_by_role("button", name="A2", exact=True).click()
    page.locator(".entry").filter(has_text="用 borrow 和 lend 表达借用方向").get_by_role("button").click()
    page.get_by_role("button", name="開始本節練習").click()
    page.get_by_text("尺子原来在谁手上？", exact=False).wait_for()
    page.get_by_role("button", name="Ben。", exact=False).click()
    assert page.evaluate("s.logs.at(-1).id === 'course:a2-borrow-and-lend'")
    page.evaluate("""() => {
      mode='target'; selectedPoint='v:protect'; filter=-1; tab='learn'; choose(); render()
    }""")
    assert not page.locator("#spellingform").count()
    for _ in range(10):
        assert page.evaluate("current.entry.d !== 'spelling'")
        correct = page.evaluate("current.q.answer")
        if page.locator("#typed").count():
            page.locator("#typed").fill(correct)
            page.get_by_role("button", name="確認", exact=True).click()
        else:
            page.locator(".options button").filter(has_text=correct).click()
        page.get_by_role("button", name="下一題").click()
    assert page.locator("#spellingform input").count() == 7
    assert page.get_by_text("動詞 · 7 個字母", exact=False).is_visible()
    counts = []
    for expected in (4, 3, 1, 1, 0):
        slots = page.locator("#spellingform input")
        assert slots.count() == 7
        fixed = page.locator("#spellingform input[readonly]")
        assert fixed.count() == expected
        editable = page.locator("#spellingform input:not([readonly])")
        indices = editable.evaluate_all("fields => fields.map(f => Number(f.dataset.letter))")
        editable.first.focus()
        submit = page.get_by_role("button", name="確認拼寫")
        submit_box = submit.bounding_box()
        if expected == 4:
            page.set_viewport_size({"width": 1024, "height": 768})
            submit_box = submit.bounding_box()
            page.keyboard.type("X")
            page.keyboard.press("Backspace")
            assert editable.first.input_value() == ""
            editable.first.evaluate("""field => {
              const data=new DataTransfer();
              data.setData('text','XROTECT');
              field.dispatchEvent(new ClipboardEvent('paste',{clipboardData:data,bubbles:true,cancelable:true}));
            }""")
            assert page.get_by_role("status").filter(has_text="固定提示不同").is_visible()
            assert [x for x in editable.evaluate_all("fields=>fields.map(f=>f.value)")] == [""] * len(indices)
            editable.first.evaluate("""field => {
              const data=new DataTransfer();
              data.setData('text','PROTECT');
              field.dispatchEvent(new ClipboardEvent('paste',{clipboardData:data,bubbles:true,cancelable:true}));
            }""")
            assert editable.evaluate_all("fields=>fields.map(f=>f.value)") == ["protect"[idx] for idx in indices]
        else:
            for idx in indices:
                page.keyboard.type("PROTECT"[idx])
        submit.click()
        assert page.get_by_text("答對了！", exact=False).is_visible()
        next_button = page.get_by_role("button", name="下一題")
        assert next_button.evaluate("button=>document.activeElement===button")
        if expected == 4:
            next_box = next_button.bounding_box()
            assert abs(submit_box["x"] - next_box["x"]) < 100
            assert abs(submit_box["y"] - next_box["y"]) < 180
        counts.append(page.evaluate("s.logs.at(-1).hintLetters"))
        if expected:
            page.get_by_role("button", name="下一題").click()
    assert counts == [4,3,1,1,0]
    assert page.evaluate("learningPoint(current.p).independent === 1 && learningPoint(current.p).assisted === 4")
    page.evaluate("""() => {
      const p=all().find(p=>p.id==='course:b1-unless-real-condition');
      mode='target';selectedPoint=p.id;presentQuestion(p);render();
    }""")
    for _ in range(3):
        page.evaluate("answer('intentional wrong answer')")
        page.get_by_role("button", name="下一題").click()
    assert page.get_by_role("heading", name="判斷方法").is_visible()
    page.get_by_role("button", name="開始小測").click()
    for _ in range(5):
        page.evaluate("answer(current.q.answer)")
        page.get_by_role("button", name="下一題").click()
    assert page.evaluate("learningPoint(current.p).score === 1 && !learningPoint(current.p).lane")
    assert page.evaluate("bankCounts.legacy + bankCounts.course === 2255")
    page.evaluate("""() => {mode='target';selectedPoint='v:protect';presentQuestion(all().find(p=>p.id===selectedPoint));render()}""")
    for width, height in [(390, 844), (844, 390), (768, 1024), (1024, 768)]:
        page.set_viewport_size({"width": width, "height": height})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    context.set_offline(True)
    page.reload()
    assert page.evaluate("learningData().points['v:protect'].independent === 1")
    context.set_offline(False)
    page.evaluate("""() => {
      const p=all().find(p=>p.id==='v:collect');
      const item=L.point(learningData(),p.id);
      for(const e of L.questions(p).filter(e=>e.d!=='spelling'))L.mark(learningData(),p,e,'correct');
      mode='target'; selectedPoint=p.id; tab='learn';presentQuestion(p);render();
    }""")
    page.get_by_text("輸入其他合理答案").click()
    page.get_by_label("完整拼法").fill("gather")
    page.get_by_role("button", name="檢查其他答案").click()
    assert page.get_by_text("合理答案已接受，不扣分").is_visible()
    assert page.evaluate("!s.records['v:collect'] && learningPoint(current.p).independent===0")
    # Late-round backup contains real independent spelling and remediation data.
    page.locator('button[data-a=tab][data-v=settings]').click()
    valid_backup = json.loads(page.evaluate("JSON.stringify(s)"))
    damaged_backup = json.loads(json.dumps(valid_backup))
    damaged_backup["learning"]["points"]["v:protect"]["dimensions"]["zh"] = 2
    page.locator("#restorefile").set_input_files({
        "name": "damaged-learning.json", "mimeType": "application/json",
        "buffer": json.dumps(damaged_backup).encode(),
    })
    page.locator("button[data-a=restore]").click()
    page.get_by_text("多維學習資料格式不符").wait_for()
    assert page.evaluate("learningPoint(all().find(p=>p.id==='v:protect')).independent === 1")
    page.locator("#restorefile").set_input_files({
        "name": "valid-learning.json", "mimeType": "application/json",
        "buffer": json.dumps(valid_backup).encode(),
    })
    page.locator("button[data-a=restore]").click()
    page.get_by_text("備份已還原").wait_for()
    assert page.evaluate("JSON.stringify(s.learning)") == json.dumps(
        valid_backup["learning"], ensure_ascii=False, separators=(",", ":")
    )
    assert not errors, errors


def spelling_entry_matrix(page):
    # Seed old records whose previous round-robin selection was a spelling item.
    page.evaluate("""() => {
      s.learning = {version:1, points:{}, types:{}, read:{}};
      s.records = Object.fromEntries(bank.filter(p => p.id.startsWith('v:')).map(p => [
        p.id,{attempts:2,miss:1,due:Date.now()-1000,last:Date.now()-86400000,stage:1}
      ]));
      delete s.records['v:adventure'];
      s.levelFilter='all';s.practiceBank='legacy';
      filter=0;tab='learn';current=null;menuOpen=true;render();
    }""")
    for entry in ("daily", "review", "weak", "extra", "new", "diagnostic"):
        page.evaluate("menuOpen=true;render()")
        page.locator(f"button[data-a=mode][data-v={entry}]").click()
        assert page.evaluate("""() => current && mode !== 'course' &&
          !L.unlocked(current.p, learningPoint(current.p), learningConfig) &&
          !L.spelling(current.p,current.entry.q)"""), entry
        assert not page.locator("#spellingform").count(), entry

    page.evaluate("""() => {
      tab='learn';mode='target';selectedPoint='v:adventure';choose();render();
    }""")
    page.locator("button[data-a=studycard]").click()
    page.locator("button[data-a=studytest]").click()
    assert page.evaluate("current.p.id==='v:adventure' && current.entry.d!=='spelling'")

    page.evaluate("""() => {
      s.custom.push(customWord('limerick','五行打油詩',''));
      s.practiceBank='custom';filter=0;tab='learn';mode='extra';choose();render();
    }""")
    assert page.evaluate("current.p.id==='v:limerick' && !L.spelling(current.p,current.entry.q)")

    # An unpublished course fixture with an explicit lexical spelling must
    # remain locked when passed through the same chooser as live coursework.
    assert page.evaluate("""() => {
      const draft=course.lessons.find(p=>p.id==='a1-listen-ship-and-sheep');
      coursePoint={...draft,id:'course:'+draft.id};
      const locked=coursePoint.questions.find(q=>L.spelling(coursePoint,q));
      for(let i=0;i<coursePoint.questions.length;i++){
        courseVariant=i;chooseCourseQuestion();
        if(current?.entry.q===locked)return false;
      }
      return true;
    }""")


def check_memory_display(page):
    assert page.evaluate("""() => {
      const p=all().find(p=>p.id==='v:protect');
      const item=L.point(learningData(),p.id);
      for(const e of L.questions(p).filter(e=>e.d!=='spelling'))L.mark(learningData(),p,e,'correct');
      item.independent=1;
      item.dimensions.review=['2026-10-01','2026-10-05','2026-10-10','2026-10-20'];
      item.dimensions['independent-date']=['2026-10-01','2026-10-05','2026-10-10'];
      item.dimensions['spelling-review']=['2026-10-05','2026-10-10'];
      const now=Date.now();
      const fresh={stability:10,last:now};
      const old={stability:10,last:now-100*E.DAY};
      s.records[p.id]=old;
      const sheet=learningReport([p],[])[0][1];
      const unknown=learningReport([bank.find(x=>x.id==='v:adventure')],[])[0][1][1];
      return learningStatus(p)==='長期掌握' && memorySnapshot(fresh,now).state==='穩定' &&
        memorySnapshot(old,now).state==='需要複習' && sheet[0].includes('目前記憶狀態') &&
        sheet[1].at(-1)==='需要複習' && unknown[4]==='未知' && unknown.at(-1)==='未知';
    }""")


def check_course_filters(page):
    page.locator('button[data-a=tab][data-v=map]').click()
    page.get_by_label('地圖課程專項').select_option('grammar')
    assert page.locator('#map-module option').count() == 16
    realm = page.locator('[data-map-level=B1]')
    expected = page.evaluate("coursePoints.filter(p=>p.level==='B1'&&p.module==='grammar').length")
    assert int(realm.locator('progress').get_attribute('max')) == expected
    realm.get_by_role('button', name='查看課程').click()
    assert page.get_by_label('專項').input_value() == 'grammar'
    assert page.evaluate("courseLevel==='B1' && courseModule==='grammar'")
    page.locator('button[data-a=tab][data-v=grammar]').click()
    page.get_by_label('語法級別').select_option('B1')
    assert page.locator('#grammar-level').input_value() == 'B1'
    expected = page.evaluate("all().filter(p=>grammarTopic31(p)===topic31&&p.level==='B1').length")
    assert int(page.locator('progress').first.get_attribute('max')) == expected
    page.locator('button[data-a=practice31]').click()
    assert page.evaluate("mode==='topic31' && current.p.level==='B1'")


with tempfile.TemporaryDirectory() as directory:
    site = Path(directory)
    archive = subprocess.check_output(["git", "archive", BASE], cwd=ROOT)
    with tarfile.open(fileobj=io.BytesIO(archive)) as tar:
        tar.extractall(site, filter="data")
    handler = functools.partial(Handler, directory=site)
    with http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(
                    executable_path=shutil.which("chromium"),
                    args=["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"],
                )
                context = browser.new_context(accept_downloads=True)
                page = context.new_page()
                page.set_default_timeout(7000)
                smoke(page, context, f"http://127.0.0.1:{server.server_port}/", site)
                spelling_entry_matrix(page)
                check_memory_display(page)
                check_course_filters(page)
                browser.close()
        finally:
            server.shutdown()
print("Passed: base-version migration, service worker update, offline audio, quiz and microphone loopback, JSON restore, Excel, spelling entry matrix, memory display, and course filters.")
