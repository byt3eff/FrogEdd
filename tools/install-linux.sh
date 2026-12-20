#!/usr/bin/env bash
# Kaplumbağa Quiz'i sudo gerekmeden ~/.local altına kurar ve uygulama menüsüne ekler.
# Önce: npm run dist:linux
set -e
cd "$(dirname "$0")/.."
SRC=dist/linux-unpacked
[ -x "$SRC/kaplumbaga-quiz" ] || { echo "Önce paketi oluştur: npm run dist:linux"; exit 1; }
DEST="$HOME/.local/share/kaplumbaga-quiz"
rm -rf "$DEST" && mkdir -p "$DEST" && cp -r "$SRC"/. "$DEST"/
install -Dm644 build/icon.png "$HOME/.local/share/icons/hicolor/512x512/apps/kaplumbaga-quiz.png"
mkdir -p "$HOME/.local/share/applications"
cat > "$HOME/.local/share/applications/kaplumbaga-quiz.desktop" <<EOF
[Desktop Entry]
Name=Frog Quiz
Comment=Python output-prediction quizzes
Exec="$DEST/kaplumbaga-quiz" %U
Icon=kaplumbaga-quiz
Terminal=false
Type=Application
Categories=Education;Development;
StartupWMClass=kaplumbaga-quiz
EOF
update-desktop-database "$HOME/.local/share/applications" 2>/dev/null || true
echo "Installed: it appears as 'Frog Quiz' in the app menu."
echo "To uninstall: rm -rf \"$DEST\" ~/.local/share/applications/kaplumbaga-quiz.desktop"
