# QR Code Generator - Web App

A simple web app that turns any link or text into a QR code. Paste a URL, press one button, and download the result as a PNG or JPG image. Built with plain HTML, CSS, and JavaScript, so it runs in any modern browser without a build step.

## Features

- **Instant QR Code:** Paste a link or text and generate the QR code in one click.
- **Auto https://:** Type `example.com` and the app adds `https://` for you.
- **Custom Options:** Choose the image size (200 to 480 px) and the error correction level (low, medium, high).
- **Image Download:** Save the result as PNG or JPG, with a white margin so it scans well when printed.
- **Dual Theme:** Follows your device's light or dark mode automatically.
- **Responsive:** Works on phones, tablets, and desktops.

## Tech Stack

- **Language:** HTML, CSS, JavaScript (vanilla)
- **QR Library:** [qrcodejs](https://github.com/davidshimjs/qrcodejs) 1.0.0, loaded from cdnjs
- **Hosting:** GitHub Pages

## Interface

| Light Theme | Dark Theme |
|-------------|------------|
| ![Light Theme](screenshots/light_theme.png) | ![Dark Theme](screenshots/dark_theme.png) |

## How to Run

### Option 1: Open the Live Demo

Open the app directly in your browser: [Live Demo](https://fitria-lm.github.io/qr-generator/)

### Option 2: Run from Source

1. Clone this repository:
   ```bash
   git clone https://github.com/fitria-lm/qr-generator.git
   cd qr-generator
   ```
2. Open `index.html` in your browser.

No installation or build step is needed. An internet connection is required on first load because the QR library comes from a CDN. To use it offline, download `qrcode.min.js`, put it in the project folder, and change the `src` in `index.html` to point to it.

## Project Structure

```
qr-generator/
├── index.html    # Page structure
├── style.css     # Styling and light/dark theme
├── script.js     # QR generation and image download
└── README.md
```

## License

This project is licensed under the MIT License.

---

**Developed by:** Fitria LM
**Build Date:** 5 December 2026