# VoteWise AI 2.0 - Civic Intelligence Platform

VoteWise AI is a premium, single-page civic assistant that helps people understand elections in a clear, beginner-friendly, interactive way. It combines a cinematic landing page, personalized onboarding, a conversational AI assistant, election timeline visuals, guided voting steps, a civic quiz, myth-versus-fact cards, searchable FAQ content, and mobile-friendly interactions.

The project is intentionally lightweight: it uses only HTML, CSS, vanilla JavaScript, Google Gemini API, and GSAP for motion when available. There is no framework, build step, or backend server required.

## What The App Does

VoteWise AI is designed to answer common civic questions such as:

- Am I eligible to vote?
- What documents do I need?
- How do elections work?
- When should I vote?
- How are votes counted?
- What should I do if I am voting for the first time?

The application also gives users an interactive experience through:

- A premium hero section with floating civic cards and animated background layers
- A multi-step onboarding flow for age, country, region, voter status, and language
- A chat assistant that persists conversation history in `sessionStorage`
- Safe fallback answers when Gemini is unavailable or the API key is missing
- An election timeline covering registration, campaigning, voting day, and counting/results
- A step-by-step voting guide with progress tracking
- Quick action cards for common civic prompts
- A quiz mode for basic civic literacy
- A myth-versus-fact section to reduce misinformation
- FAQ search and civic tips for fast discovery
- Theme switching, voice narration, and speech-to-text support when the browser allows it

## Tech Stack

- HTML5
- Modern CSS3 with CSS custom properties
- Vanilla JavaScript
- Google Gemini API
- GSAP animation library from CDN

## Project Structure

```text
VoteWise AI – Smart Civic Guide/
├── index.html
├── style.css
├── script.js
├── README.md
├── SPEC.md
├── components/
│   └── README.md
├── utils/
│   └── README.md
├── animations/
│   └── README.md
├── styles/
│   └── README.md
└── assets/
    └── README.md
```

The folders are currently scaffolding placeholders so the repository already reflects the modular structure requested in the master prompt. The app still runs from the three root files.

## File Guide

### `index.html`

Contains the full page structure:

- Skip link for accessibility
- Header with brand, navigation, and settings buttons
- Hero section with the premium landing experience
- Search/readiness strip
- Onboarding panel
- AI assistant panel
- Timeline panel
- Voting guide panel
- Quiz panel
- Myth-versus-fact panel
- FAQ and civic tips panel
- Settings dialog for Gemini key, language, narration, and reduced motion

### `style.css`

Contains the full design system:

- Dark and light theme variables
- Glassmorphism surfaces
- Responsive grid layouts
- Hero visuals, floating cards, and background gradients
- Chat bubbles and composer sizing
- Button states and focus states
- Timeline, guide, quiz, FAQ, and settings styling
- Reduced-motion and touch-device handling

### `script.js`

Contains the application runtime:

- State management
- Onboarding flow
- Message rendering and persistence
- Gemini API integration
- Local fallback responses
- Timeline, guide, quiz, myth, FAQ, and statistics rendering
- Voice narration and speech-to-text hooks
- Theme switching
- In-page navigation scrolling
- Reduced-motion and touch-device motion handling

## How To Run

### Option 1: Open Directly

1. Open `index.html` in a browser.
2. Wait for the page to load fully.
3. Use the onboarding cards or the Assistant navigation link.
4. Ask a question or use one of the quick prompts.

### Option 2: Use A Static Server

If you prefer a local server, serve the folder with any simple static hosting tool. Examples:

- VS Code Live Server
- Python `http.server`
- Any local preview or static hosting platform

## Gemini Setup

VoteWise AI uses Google Gemini for dynamic responses when an API key is configured.

### Configure The Key

1. Click **AI Settings** in the header.
2. Paste your Gemini API key into the field.
3. Click **Save settings**.

Free Google AI Studio keys are supported. You do not need a paid plan for the basic assistant flow, and the app will try multiple compatible Gemini models before falling back to built-in guidance.

### Behavior Without A Key

If you leave the key empty, the app still works. It will use safe fallback responses that explain civic topics in clear language and avoid hallucinating local legal rules.

### Safety Notes

- The assistant does not claim legal accuracy for every location.
- Local election rules should always be verified with official election authorities.
- The app prefers simple explanations and avoids unsupported claims.

## User Flow

### 1. First Visit

The page opens on the hero section. The onboarding panel explains that your answers will personalize the civic guidance.

### 2. Onboarding

You enter:

- Age
- Country
- State or region
- First-time voter status
- Preferred language

This data is used only inside the browser session unless you change settings.

### 3. Assistant Usage

You can:

- Type a question in the chat composer
- Click a quick prompt card
- Use the microphone button if speech recognition is available
- Open the guide, timeline, quiz, FAQ, or settings dialog

### 4. Guided Learning

The page gives visual civic education across:

- Election phases
- Voting steps
- Quick answers
- Common myths
- Tips and FAQs

## Responsive Behavior

The layout is built to work across:

- Small phones
- Larger phones
- Tablets
- Laptops
- Desktop monitors
- Ultra-wide screens

Responsive behavior includes:

- Stacked sections on narrow screens
- Full-width buttons and inputs on mobile
- Larger hit targets for touch devices
- Reduced visual motion for coarse pointers and reduced-motion preferences
- Scaled hero visuals and cleaner layout spacing on smaller screens

## Accessibility

VoteWise AI includes:

- Skip link
- Clear heading hierarchy
- Keyboard-accessible buttons and cards
- Focus-visible outlines
- aria labels for key controls
- Reduced-motion support
- Good contrast in both themes

## Browser Support

Best experience:

- Chromium-based browsers
- Firefox
- Safari

Some advanced features depend on browser APIs:

- Voice narration uses `speechSynthesis`
- Speech-to-text uses `SpeechRecognition` or `webkitSpeechRecognition` where available

## Troubleshooting

### I only see part of the page

- Hard-refresh the browser.
- Make sure you opened the root `index.html` file from this workspace.
- If you are viewing a cached tab, close it and reopen the file.

### The chat input feels too small

- The composer has been expanded to be taller and easier to type in on desktop and mobile.
- If it still looks narrow, hard-refresh to load the updated CSS.

### The assistant seems hidden or not moving correctly

- Use the in-page **Assistant** navigation link.
- Scroll slightly if needed.
- Check that your browser has loaded the updated `script.js` file.

### The chat box feels too small

- The composer has been sized to be more comfortable on desktop and mobile.
- If it still looks cramped, hard-refresh the page so the latest CSS loads.

### Gemini responses do not appear

- Add your API key in **AI Settings**.
- If the key is missing or the request fails, the app falls back to built-in civic guidance.

### Voice features do not work

- Your browser may not support speech APIs.
- Mic permissions may be blocked.
- Voice narration and speech-to-text are optional enhancements, not required for the core experience.

## Design Notes

The visual language is intentionally premium and futuristic:

- Dark navy backgrounds
- Frosted glass cards
- Electric cyan and violet accents
- Floating orb hero art
- Soft gradients and glow effects
- Smooth section spacing and alignment

Touch-device users get a simplified motion profile so the page stays stable and readable.

## Performance Notes

The app is optimized to stay lightweight:

- No heavy frontend framework
- Static content and native DOM rendering
- Lazy reveal behavior for sections
- Reduced motion on supported devices
- Minimal dependency surface

## Known Limitations

- This is a frontend demo, not a legal election authority.
- Election rules are generic unless you adapt the content for a specific country or region.
- Gemini answers depend on network availability and a valid API key.

## Future Enhancements

- Country-specific election datasets
- Better localization and language switching
- Region-aware document checklists
- More detailed civic quiz modes
- Persisted user profiles across sessions
- Optional offline content bundles
- Custom illustrations or Lottie assets

## Contributing

If you want to evolve the project further, the best next step is to split the runtime into the scaffolded folders:

- `components/` for reusable UI fragments
- `utils/` for helpers and formatting logic
- `animations/` for motion presets
- `styles/` for shared design tokens and modular CSS
- `assets/` for images or icons

## Quick Summary

VoteWise AI 2.0 is a polished civic assistant demo that blends AI guidance, civic education, and modern UI design into a single responsive page.
