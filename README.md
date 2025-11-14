# 🧮 Fee Calculator

**Automate tedious fee calculations with a single photo — powered by local OCR and a offline first approach.**

---

> [!NOTE]
> **CURRENTLY UNDER DEVELOPMENT**
> This project is in a **NON** buildable state and it is discouraged to be tested

<!-- TODO: TOC -->

## Table of Contents <a id="toc"></a>

- [Overview](#overview)
- [Story Time](#story-time)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Build](#build)
- [Learning Objectives](#learning-objectives)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

## 📖 Overview <a id="overview"></a>

Fee Calculator is a lightweight, **single-file web app** that reads payment lists from a photo and automatically calculates the total fees. <a id="Fee "></a>
It’s designed to run **completely offline**, without servers or external dependencies — perfect for quick, on-the-go calculations.

Built for real-world needs and personal learning, it aims to:

- Eliminate repetitive manual fee calculations,
- Explore image preprocessing and OCR with **Tesseract.js**,
- Learn efficient local data persistance with **LocalStorage**,
- Practice Agile project organization using **GitHub Projects**.

## 📚 Story Time <a id="story-time"></a>

On my current day job there is a "fee table" that has to be applied to the each bill payment.
Manually calculating dozens of these every day is repetitive and error-prone.
Said table is composed as follows:

| Minimum | Maximun | Fee |
| ------- | ------- | --- |
| 1       | 500     | 100 |

As a first attempt of automating this task I've been using Google Lens (as an OCR engine) and a Google Sheet (as the text proccesor)
The problem with this approach is it feels disjointed, since I have to manually copy the text from Lens and paste into Sheet.
So, the need for this app was born

The app extracts all values from the image, applies the fee table, and returns the total — instantly.

## ⚙️ Features <a id="features"></a>

✅ **Offline-first:** Works entirely in the browser, even without Internet.  
✅ **Single HTML file:** Structure, style, and logic are fully self-contained.  
✅ **OCR processing:** Uses [Tesseract.js][tesseract-js] for local text recognition.  
✅ **Configurable fee ranges:** Stored and editable using **LocalStorage** behind the scenes.

✅ **Smart error handling:** Skips unreadable entries and indicates discrepancies via operation count.  
✅ **Data persistence:** Keeps only the last result and lookup table between sessions.  
✅ **Lightweight preprocessing:** Enhances image contrast and clarity before OCR.

## 🧩 Tech Stack <a id="tech-stack"></a>

| Area                | Technology                   | Notes                             |
| :------------------ | :--------------------------- | :-------------------------------- |
| **Frontend**        | HTML5, CSS3, JavaScript      | All embedded in one file          |
| **OCR Engine**      | [Tesseract.js][tesseract-js] | Runs locally, no API calls        |
| **Storage**         | `LocalStorage`               | Stores fee table + last result    |
| **Architecture**    | Offline SPA                  | No external assets or network use |
| **Dev Environment** | [Vite][vite]                 | Fast and comfortable development  |

## 🏗️📝📐 Architecture Diagram

```mermaid
---
title: Main modules and its interactions
---

flowchart TD;
    main(Fee Calculator)
    calc(Calculation)
    img(Image Processing)
    db("StrDB (LocalStorage)")
    format("Formatting")
    ocr("Tesseract.js
     (OCR Engine)")

    main -->|user input|img
    main-->|last result|db
    main-->|convertion table|db
    img -->|cleanup image|ocr
    ocr-->|recognized text|format
    format-->|number list|calc
    db-->|convertion table|calc
    calc-->|results|main
```

## 🧱 Build <a id="build"></a>

1. clone the repo
1. `npm run build`
1. open `dist/index.html` in your favorite browser

## 🔬 Learning Objectives <a id="learning-objectives"></a>

> Build small, learn big.

This project doubles as a learning journey into:

- Building self-contained, offline web apps,
- Understanding OCR pipelines and preprocessing,
- Using LocalStorage for persistent storage,
- Using `ArrayBuffers` to manipulate binary data
- Applying Agile methods to personal software projects,
- Managing development transparently with GitHub Projects.

## 🤝 Contributing <a id="contributing"></a>

This is an open learning project — feedback, ideas, and discussions are welcome!
If you’d like to contribute or suggest improvements:

Open an issue describing your idea.

Label it appropriately (feature, bug, learning, etc.).

Join the discussion in the GitHub Project board.

## 📜 License <a id="license"></a>

This project is released under the MIT License.
You’re free to use, modify, and distribute it for personal or educational purposes.

## 🧍Author <a id="author"></a>

Matías Barzaghi
🧩 Backend Developer & Automation Enthusiast
[🌐 LinkedIn][MGB-linkedin] · [🐙 GitHub][MGB-github]

"Curiosity, as the main reason" — M.B.

<!-- Link Reference-->

[FE-project]: https://github.com/users/mgb-dev/projects/2
[tesseract-js]: https://github.com/naptha/tesseract.js
[vite]: https://vite.dev/
[MGB-linkedin]: https://www.linkedin.com/in/matias-barzaghi
[MGB-github]: github.com/mgb-dev
