# 🧮 Fee Calculator — Development Documentation

<!--TODO: fix this ai-burf of a file to something mildly coherent-->

https://dev.to/auden/how-to-write-technical-documentation-in-2025-a-step-by-step-guide-1hh1
https://www.atlassian.com/work-management/knowledge-sharing/documentation/software-design-document
https://www.geeksforgeeks.org/business-studies/how-to-create-project-documentation-with-examples/

## 📋 Overview

**Project Name**: Fee Calculator

**Objective**: Automate the calculation of bill payment's fees from photographed lists using OCR, eliminating manual calculations and reducing repetitive work.

**Motivation**:
On my current day job there is a "fee table" that has to be applied to the each bill payment.
Manually calculating dozens of these every day is a repetitive and error-prone task.

## 🧠 Project Scope

- Single-page application contained in one HTML file (structure, style, logic, and assets).
- Local OCR processing via Tesseract.js.
- Local image preprocessing for improved OCR accuracy.
- Offline operation with data persistence using LocalStorage.
- Persistent storage for:
  - Last result
  - Fee lookup table (editable by user)
- Result display:
  - Total number of recognized operations
  - Total fee sum
  - Clear feedback on skipped/faulty entries

- **Out of scope** (Backlog/Future versions):
  - Multiple photo support
  - Exporting or logging results
  - User authentication
  - Cloud sync or online processing

## ⚙️ Functional Requirements

### Input Handling

- The user uploads or captures one photo.
- The photo follows a fixed list format
  </br>
  (`<internal_code> <brand> <price>`).
- The OCR extracts payment amounts using regex:

```regex
/\$\d+\.\d{2}\n/
```

### Processing

1. Local image preprocessing enhances OCR accuracy (e.g., thresholding, grayscale).
1. Extracted text is parsed, matching dollar amounts.
1. Each recognized value is mapped to its corresponding fee based on a configurable range table.

Output:

- Total operations recognized
- Total fees sum

### Storage

Use LocalStorage for:

- Fee lookup table (persistent and editable)
- Last calculation result (for quick access)

### Constraints

- App must work 100% offline.
- Everything (HTML, JS, CSS, images, libraries) lives in a single HTML file.
- Build tools are permited as long the final output is a independant HTML-based app
- App will use JSDOC notation to avoid Typescript as another dependency
- Every dependecy of the project should be self contained in the final app

## 🔒 Non-Functional Requirements

- **Performance**: Should process dozens of entries per image without noticeable delay.
- **Usability**: Simple UI suitable for both technical and non-technical users.
- **Reliability**: Gracefully skip unrecognized entries; no crashes.
- **Portability**: Runs locally in Chrome (desktop or mobile).
- **Scalability**: Not required (MVP target).
- **Maintainability**: Clear modular JS structure, even if embedded in one file.

## 🧩 Architecture Overview

- Frontend:
  - Single HTML file (includes inline CSS and JS)
  - Image input and preview interface
  - Result display section

- Core Logic:
  - Image preprocessing (local, before OCR)
  - OCR using Tesseract.js
  - Regex filtering & amount extraction
  - Fee lookup & calculation

- Storage:
  - LocalStorage interaction layer

## 🚀 Development Methodology (Agile)

This project will follow Agile principles, emphasizing iteration, learning, and adaptability.

## 🛠 Tools

- GitHub Projects: public development board
- GitHub Issues: feature requests, bugs, and backlog
- Git: version control

## 🗄️ Backlog

- Multiple photo input
- Export results to CSV
- Editable OCR preprocessing settings
- Light/Dark theme
- Multi-language UI
- Cloud backup (future research topic)

## 💡Learning Goals

- Building self-contained, offline web apps,
- Understanding OCR pipelines and preprocessing,
- Using LocalStorage for persistent storage,
- Using `ArrayBuffers` to manipulate binary data
- Applying Agile methods to personal software projects,
- Managing development transparently with GitHub Projects.
