# 🚀 Among Us: Number Guessing Game

A fun, timed number-guessing game inspired by **Among Us**, built using HTML, CSS, and JavaScript.

Your mission is simple: guess the secret number before the timer runs out. But there's a catch — your crewmate might lie about the hints! Keep an eye on its color, think carefully, and don't trust every clue you receive. 😈

## 🎮 Features

- 🔢 **Number Guessing:** Find the randomly generated secret number.
- ⏱️ **Three Difficulty Levels:**
  - Easy — 5 minutes, numbers from 0 to 1,000.
  - Medium — 3 minutes, numbers from 0 to 10,000.
  - Hard — 1 minute, numbers from 0 to 100,000.
- 😈 **Random Deception:** The crewmate has a 30% chance of lying about a hint.
- 🔴 **Visual Lie Indicator:** The crewmate turns red when it lies.
- 💬 **Animated Instructions:** Instructions appear with a typewriter effect.
- ⏭️ **Skip Instructions:** Skip the introduction and get to the game.
- 📊 **Game Statistics:** View your result, final guess, correct number, elapsed time, and total attempts.
- 🔄 **Reset Game:** Restart and challenge yourself again.
- 🎨 **Custom UI:** A dark-themed interface with neon accents and a CSS-created Among Us character.

## 🕹️ How to Play

1. Read the instructions or skip them.
2. Select your preferred difficulty.
3. Enter your guess in the input field.
4. Press **Enter** to submit your guess.
5. Use the hints to narrow down the secret number.
6. Watch the crewmate carefully:
   - **Normal color:** The hint is intended to be truthful.
   - **Red color:** The crewmate is lying. Don't trust the hint!
7. Guess correctly before time runs out to win.

## 🛠️ Technologies Used

- **HTML5** — Game structure and interface.
- **CSS3** — Layout, styling, gradients, and character design.
- **JavaScript (Vanilla JS)** — Game logic, random number generation, timers, DOM manipulation, event handling, and asynchronous operations.

No external libraries or frameworks are required.

## 📂 Project Structure

```text
among-us-number-guess/
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🚀 Getting Started

### Run Locally

1. Clone this repository:

   ```bash
   git clone https://github.com/YOUR-USERNAME/among-us-number-guess.git
   ```

2. Open the project folder:

   ```bash
   cd among-us-number-guess
   ```

3. Open `index.html` in your browser.

You can also use the **Live Server** extension in Visual Studio Code for a convenient development experience.

## 🧠 What I Learned

This project gave me hands-on practice with:

- DOM selection and manipulation.
- Event listeners and keyboard input.
- Promises and asynchronous JavaScript.
- `async` / `await` for sequential operations.
- `setInterval()` and `setTimeout()` for timers and animations.
- Random number generation and conditional game logic.
- Dynamic CSS styling through JavaScript.
- Building an interactive browser game without external frameworks.

## 🔮 Future Improvements

- [ ] Add sound effects and background music.
- [ ] Improve mobile responsiveness.
- [ ] Add difficulty selection with clearer number-range indicators.
- [ ] Track the best score and fewest attempts.
- [ ] Add more deception patterns and visual feedback.
- [ ] Improve input validation and timer synchronization.
- [ ] Add a live demo using GitHub Pages.

## 📜 License

This project is open source. A license has not yet been selected; add a license file if you intend to specify reuse and distribution permissions.

---

**Made with ❤️, JavaScript, and a suspicious crewmate.**

*Trust the logic, question the hints, and catch the impostor!* 🚀
