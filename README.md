# 🐸 Frog Quiz

## About
A quiz app for Python. It shows you some code, and you guess what it will print.

## Download
Get the latest version from the **Releases** page on the right.

**Windows:**
1. Download `Frog-Quiz-1.0.0-win-x64.exe`
2. Double-click to run

If Windows shows a warning, click "More info" → "Run anyway".

**Linux:**
1. Download `Frog-Quiz-1.0.0-linux-x86_64.AppImage`
2. Right-click it → Properties → turn on "Executable as Program"
3. Double-click to run

If it doesn't open on Ubuntu, run this once:
```bash
sudo apt install libfuse2t64
```

## Build from source
Requires Node.js.
```bash
npm install
npm run dist:linux
tools/install-linux.sh
```
This adds "Frog Quiz" to your app menu.

## Data
Your quizzes and answers are saved on your computer.
To move them to another computer, use **Save Backup / Load Backup** in Settings.
