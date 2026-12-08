# Simple HTML5 Calculator

A small calculator built with plain HTML, CSS and JavaScript: no frameworks, no build step, no dependencies.

## Features

- Addition, subtraction, multiplication and division
- Clear (AC), sign toggle (±), percent (%) and decimals
- Chained operations: `2 + 3 ×` works out `5` before applying `×`
- Hides floating-point noise, so `0.1 + 0.2` shows `0.3`
- Shows `Error` on division by zero
- The pending calculation is shown above the result, and the active operator is highlighted
- Does its own arithmetic instead of using `eval`

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `0`–`9` | Enter a digit |
| `+` `-` `*` `/` | Choose an operator |
| `.` or `,` | Decimal point |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete the last digit |
| `Esc` | Clear everything |
| `%` | Percent |

## Usage

Clone the repository and open `index.html` in any modern browser:

```bash
git clone https://github.com/seemoreAI/simple-html5-calculator.git
cd simple-html5-calculator
```

Because it is a static page, it can also be hosted on GitHub Pages: in the repository's **Settings → Pages**, choose the `main` branch and the root folder.

## Files

- `index.html`: the page layout and buttons
- `style.css`: the dark theme and button grid
- `script.js`: the calculator logic and keyboard handling
