# FIR — File It Responsibly

> **Voice-powered, AI-guided FIR filing assistant.**  
> Speak in your language — we handle the paperwork. No typing needed.

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3-88ce02?logo=greensock&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🎯 What is FIR?

**FIR (File It Responsibly)** is a web-based tool that makes filing First Information Reports accessible to **everyone** — regardless of literacy, language, or technical skill. Instead of filling out complex paper forms, users simply **speak** into their phone or computer, and the AI assistant collects all necessary details through a guided conversation.

### The Problem

Filing an FIR in India can be intimidating — especially for people who:
- Are not literate or comfortable with written forms
- Speak regional languages and struggle with English-only interfaces
- Don't know what information is needed for a proper FIR
- Feel overwhelmed by the process during an already stressful time

### The Solution

FIR provides:
- **🎙️ Voice input** — Tap to speak in your own language. No typing required.
- **🌐 Multilingual support** — Telugu, Hindi, Tamil, Kannada, and English.
- **🤖 AI-guided conversation** — The assistant asks questions one-by-one, so you never miss a detail.
- **📄 Instant report generation** — A structured, professional FIR document ready to download or print.

---

## ✨ Features

| Feature | Description |
|---|---|
| **Voice Input (STT)** | Browser-native Speech-to-Text via Web Speech API. Supports Telugu, Hindi, Tamil, Kannada, English. |
| **Text-to-Speech (TTS)** | The assistant reads questions aloud — ideal for users who prefer listening. |
| **Guided Conversation** | Collects 10 fields one at a time: complainant details, incident info, accused description, witnesses, evidence. |
| **Live FIR Report** | Generates a structured FIR report with a unique FIR number, filing date/time, and all collected data. |
| **Export Options** | Download as **PDF** (via print dialog), **TXT**, or **DOC**. Print directly from the browser. |
| **Responsive Design** | Fully responsive — works on desktop, tablet, and mobile. |
| **Dark UI** | Polished dark theme with glassmorphism cards, GSAP scroll animations, and smooth transitions. |
| **No Backend Required** | Runs entirely in the browser. No server, no API keys, no data leaves your device. |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev/) with JSX |
| **Build Tool** | [Vite 7](https://vitejs.dev/) with SWC (fast compilation) |
| **Animations** | [GSAP 3](https://greensock.com/gsap/) + ScrollTrigger |
| **Speech** | Web Speech API (SpeechRecognition + SpeechSynthesis) |
| **Styling** | Pure CSS — custom properties, glassmorphism, responsive grid |
| **Fonts** | [Inter](https://rsms.me/inter/) (body) · [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (display) · [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (code) |

---

## 📁 Project Structure

```
FIR/
├── index.html                  # Entry HTML — loads Google Fonts
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite config with @ alias
├── eslint.config.js            # ESLint flat config
├── public/
│   └── vite.svg
└── src/
    ├── main.jsx                # React DOM root
    ├── App.jsx                 # Root component — assembles all sections
    ├── index.css               # All styles — pure CSS, no framework
    │
    ├── components/
    │   ├── Navbar.jsx           # Fixed nav with scroll-aware active state
    │   ├── HeroSection.jsx      # Animated hero — "File It Responsibly" expansion
    │   ├── HowItWorks.jsx       # 4-step cards with scroll-triggered animations
    │   ├── ChatSection.jsx      # Voice-powered chat UI with mic/send/TTS
    │   ├── ReportSection.jsx    # Generated FIR display + export buttons
    │   └── Footer.jsx           # Site footer with links and credits
    │
    ├── config/
    │   └── constants.js         # Languages, FIR fields, section labels, system prompt
    │
    ├── lib/
    │   └── utils.js             # Utility functions (classname helper)
    │
    └── services/
        ├── chatService.js       # FIR chatbot logic — question flow + report generation
        ├── speechServices.js    # STT and TTS service wrappers
        └── reportGenerator.js   # Export to TXT, DOC, PDF, and print
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9 (or pnpm/yarn)
- A modern browser (Chrome or Edge recommended for best Speech API support)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/FIR.git
cd FIR

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build      # Outputs to dist/
npm run preview    # Preview the production build locally
```

---

## 📖 How It Works

### User Flow

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  1. SPEAK    │ ──→ │  2. AI ASKS  │ ──→ │  3. REVIEW   │ ──→ │  4. DOWNLOAD │
│  your problem│     │  follow-ups  │     │  your FIR    │     │  or print    │
└──────────────┘     └──────────────┘     └──────────────┘     └──────────────┘
```

1. **Hero section** loads with an animated "F I R → File It Responsibly" title expansion.
2. User scrolls to the **Chat section**, which auto-starts a guided conversation.
3. The chatbot asks **10 questions** one at a time:
   - Complainant name, address, phone
   - Incident date, time, location, description
   - Accused description
   - Witness and evidence details
4. Each question is spoken aloud (TTS). The user can reply via **voice** or **text**.
5. After all fields are collected, a **structured FIR report** is generated with:
   - A unique FIR number (e.g., `FIR-20260218-4827`)
   - Filing date and time
   - All collected information organized by section
6. The user can **download** the report as PDF, TXT, or DOC, or **print** it directly.

### Information Collected

| Section | Fields |
|---|---|
| **Complainant** | Full name, address, phone number |
| **Incident** | Date, time, location, detailed description |
| **Accused** | Physical description or identifying details |
| **Witnesses** | Names and details of any witnesses |
| **Evidence** | Photos, videos, documents, or other evidence |

---

## 🌐 Supported Languages

| Language | Code | STT | TTS |
|---|---|---|---|
| English | `en-US` | ✅ | ✅ |
| English (India) | `en-IN` | ✅ | ✅ |
| Telugu | `te-IN` | ✅ | ✅ |
| Hindi | `hi-IN` | ✅ | ✅ |
| Tamil | `ta-IN` | ✅ | ✅ |
| Kannada | `kn-IN` | ✅ | ✅ |

> **Note:** Speech recognition quality depends on the browser. Chrome and Edge provide the best support for Indian languages via the Web Speech API.

---

## 🎨 UI Design

The interface follows a **dark glassmorphism** aesthetic:

- **Background:** Deep navy (`#07070e`) with a subtle CSS grid overlay
- **Cards:** Semi-transparent glass cards with blur and border effects
- **Animations:** GSAP-powered — hero title expansion, scroll-triggered card reveals, typing indicators
- **Typography:** Clean hierarchy — Space Grotesk for headings, Inter for body text
- **Responsive:** Adapts from 4-column grid (desktop) to single column (mobile)

---

## 🔧 Configuration

### Adding a New Language

Edit `src/config/constants.js`:

```javascript
export const LANGUAGES = [
  // ... existing languages
  { code: "ml-IN", label: "Malayalam", shortLabel: "മലയാളം" },
];
```

Then add the corresponding question translations in `src/services/chatService.js` inside the `_getQuestions()` method.

### Connecting a Real AI Backend

The current chatbot (`chatService.js`) uses a **local rule-based** question flow. To connect a real LLM:

1. Replace the `getNextResponse()` method with an API call to your backend
2. Use the `SYSTEM_PROMPT` from `constants.js` as the system message
3. Parse the AI's response for the JSON `firReport` block
4. The rest of the UI (chat bubbles, TTS, report display) works the same

### Upgrading Speech Services

The Web Speech API is free but limited. For production, consider:

- **STT:** [OpenAI Whisper API](https://platform.openai.com/docs/guides/speech-to-text), [Google Cloud Speech-to-Text](https://cloud.google.com/speech-to-text), or [Azure Speech Services](https://azure.microsoft.com/en-us/products/ai-services/speech-to-text)
- **TTS:** [Google Cloud Text-to-Speech](https://cloud.google.com/text-to-speech), [ElevenLabs](https://elevenlabs.io/), or [Azure TTS](https://azure.microsoft.com/en-us/products/ai-services/text-to-speech)

---

## 🔒 Privacy

- **No data leaves your device.** All processing happens in the browser.
- Speech recognition uses the browser's built-in Web Speech API — audio is processed by the browser engine (Chrome sends to Google servers for recognition; Edge uses Microsoft services).
- No analytics, no tracking, no cookies.
- Generated reports exist only in your browser until you download them.

---

## 🤝 Contributing

Contributions are welcome! Here are some areas that could use help:

- [ ] Add more Indian language support (Malayalam, Bengali, Marathi, Gujarati, etc.)
- [ ] Integrate a real LLM backend (OpenAI, Gemini, or local model)
- [ ] Add production-grade STT/TTS services
- [ ] Offline support via Service Worker
- [ ] Add form-based input as an alternative to voice
- [ ] Proper PDF generation (jsPDF or similar) instead of browser print dialog
- [ ] Unit and integration tests
- [ ] Accessibility audit (screen readers, keyboard navigation)

### Development

```bash
npm run dev       # Start dev server with HMR
npm run build     # Production build
npm run lint      # Run ESLint
npm run preview   # Preview production build
```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- Built with the belief that **justice should have no barriers**
- Inspired by the need to make legal processes accessible to every citizen
- Fonts: [Inter](https://rsms.me/inter/), [Space Grotesk](https://floriankarsten.github.io/space-grotesk/), [JetBrains Mono](https://www.jetbrains.com/lp/mono/)
- Animations: [GSAP](https://greensock.com/) by GreenSock

---

<p align="center">
  <strong>Made with ❤️ for accessible justice</strong><br>
  <em>File It Responsibly</em>
</p>
