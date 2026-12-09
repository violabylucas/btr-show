from pathlib import Path

path = Path(__file__).resolve().with_name("script.js")
original = path.read_bytes()
text = original.decode("utf-8")
eol = "\r\n" if "\r\n" in text else "\n"
if "sendLcdStatus" in text or "lcdStatusQueue" in text:
    raise SystemExit("LCD code already present or partially installed; script.js was not changed.")
changes = [('async function playDossier(', 'let lcdStatusQueue = Promise.resolve();\nfunction sendLcdStatus(message) {\n  if (location.origin !== "http://127.0.0.1:8000") return;\n  lcdStatusQueue = lcdStatusQueue.then(async () => {\n    const response = await fetch("/lcd-status", {\n      method: "POST",\n      headers: { "Content-Type": "text/plain" },\n      body: message,\n    });\n    if (!response.ok) throw new Error(`LCD status returned ${response.status}`);\n  }).catch(error => console.warn("LCD update failed:", error));\n}\n\nasync function playDossier('), ('revealDossierPanel(root, openingPanel);', 'revealDossierPanel(root, openingPanel);\n  if (root.dataset.caseNumber) sendLcdStatus(`LCD:OPEN:${root.dataset.caseNumber}`);'), ('root.className = "dossier-stage";', 'root.className = "dossier-stage";\n  root.dataset.caseNumber = folderNumber;'), ('introWindow = panel;', 'introWindow = panel;\n  sendLcdStatus(`LCD:LOADING:${folderNumber}`);'), ('if (run !== introRun || introWindow !== null) return;', 'if (run !== introRun || introWindow !== null) return;\n      sendLcdStatus("LCD:READY");')]
for old, new in changes:
    old, new = old.replace("\n", eol), new.replace("\n", eol)
    if text.count(old) != 1:
        raise SystemExit(f"Could not uniquely locate {old!r}; script.js was not changed.")
    text = text.replace(old, new, 1)

backup = path.with_name("script.before-lcd.js")
with backup.open("xb") as handle:
    handle.write(original)
path.write_bytes(text.encode("utf-8"))
print("LCD support added to script.js. Backup: script.before-lcd.js")
