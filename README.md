from pathlib import Path

content = """# 🧠 ESCAPE THE MIND

**ESCAPE THE MIND** is a browser-based puzzle game where players solve different brain challenges across five levels before the timer runs out.

## 🎮 How to Play

- Start with **3 lives**.
- You have **5 minutes** to complete all five levels.
- Every wrong answer costs **1 life**.
- Every correct answer earns **100 points**.
- Complete all five levels to win.
- If you lose all your lives or run out of time, the game ends.
- Puzzles are randomly selected when a new game starts.

## 🧩 Game Levels

1. **Mystery Word** – Unscramble the letters.
2. **Colour Memory** – Remember and enter the colour sequence.
3. **BODMAS Maths** – Solve a maths question.
4. **Mystery Detective** – Use the clues to solve a mystery.
5. **Final Escape** – Solve a number puzzle to find the final password.

## 🛠️ Technologies Used

- HTML
- CSS
- JavaScript

## ▶️ How to Run the Game

1. Download or clone this repository.
2. Keep `index.html`, `style.css`, and `script.js` in the same folder.
3. Open `index.html` in a web browser.

## 🌐 Play Online

Once GitHub Pages is enabled, add your published game link here.

---

**Have fun, think carefully, and escape the mind!** 🧠
"""
path = Path("/mnt/data/README.md")
path.write_text(content, encoding="utf-8")
print(f"Created: {path}")
