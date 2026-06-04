# KahootV2 🎯

Eine webbasierte Quiz-App zum Erstellen und Laden von Quizzen – mit lokalem Node.js-Server und JSON-Datenspeicherung.

---

## 📋 Beschreibung

KahootV2 ermöglicht es, eigene Quizze zu erstellen, zu speichern und wieder zu laden. Die Quizze werden serverseitig in einer `.json`-Datei gespeichert. Das Frontend läuft über den VS Code Live Server, das Backend über einen Express-Server.

---

## ⚙️ Voraussetzungen

- [Node.js](https://nodejs.org/) (empfohlen: v18 oder höher)
- [Visual Studio Code](https://code.visualstudio.com/)
- VS Code Extension: **Live Server** (von Ritwick Dey)
- npm-Pakete: `express`, `cors`

---

## 📦 Installation

1. Repository klonen oder herunterladen:
   ```bash
   git clone https://github.com/dein-username/KahootV2.git
   cd KahootV2
   ```

2. In den `js`-Ordner wechseln und Abhängigkeiten installieren:
   ```bash
   cd js
   npm install express cors
   ```

---

## 🚀 Verwendung

### Schritt 1 – Frontend starten

1. Die Datei `index.html` in VS Code öffnen
2. Mit der VS Code Live Server Extension starten  
   → Rechtsklick auf `index.html` → **"Open with Live Server"**
3. Die App öffnet sich automatisch im Browser unter:
   ```
   http://127.0.0.1:5500
   ```
   > ⚠️ **Wichtig:** Der Live Server muss auf **Port 5500** laufen. Standardmäßig ist das der Fall. Falls nicht, den Port in den VS Code-Einstellungen unter `liveServer.settings.port` auf `5500` setzen.

### Schritt 2 – Backend starten

1. Ein neues Terminal öffnen und in den `js`-Ordner navigieren:
   ```bash
   cd js
   ```

2. Den Node.js-Server starten:
   ```bash
   node server.js
   ```

3. Der Server läuft nun lokal (z. B. auf `http://localhost:3000`).

> Beide Schritte müssen aktiv sein, damit die App vollständig funktioniert.

---



---

## 🛠️ Technologien

| Bereich    | Technologie              |
|------------|--------------------------|
| Frontend   | HTML, CSS, JavaScript    |
| Backend    | Node.js, Express         |
| CORS       | cors (npm-Paket)         |
| Datenspeicherung | JSON-Datei         |
| Dev-Server | VS Code Live Server      |

---

## ❓ Häufige Probleme

**Der Server startet nicht:**  
→ Sicherstellen, dass `npm install express cors` im `js`-Ordner ausgeführt wurde.

**Die App lädt keine Quizze:**  
→ Prüfen, ob `node server.js` läuft und der Live Server auf Port **5500** ist.

**CORS-Fehler im Browser:**  
→ Das `cors`-Paket muss im Server eingebunden sein (`const cors = require('cors'); app.use(cors());`).

---

## 📄 Lizenz

Dieses Projekt ist für den privaten/schulischen Gebrauch bestimmt.
