# VoteWise AI – Smart Election Assistant

## Project Overview

**Project Name:** VoteWise AI  
**Type:** Single-page web application  
**Core Functionality:** An intelligent civic assistant that helps users understand election processes, timelines, and voting steps through interactive chat and guided workflows.  
**Target Users:** First-time voters, general citizens seeking election information, civic educators

---

## UI/UX Specification

### Layout Structure

**Page Sections:**
1. **Header** - App logo/title, tagline
2. **Welcome Screen** - Initial user onboarding with personalization form
3. **Main Chat Interface** - Primary interaction area with messages
4. **Quick Actions Panel** - Floating action buttons
5. **Guided Mode Modal** - Step-by-step voting guide overlay
6. **Timeline Modal** - Election timeline visualization
7. **Footer** - Minimal credits

**Responsive Breakpoints:**
- Mobile: < 640px (single column, full-width cards)
- Tablet: 640px - 1024px (centered content, 80% width)
- Desktop: > 1024px (centered content, max-width 900px)

### Visual Design

**Color Palette:**
- Background Primary: `#0a0e17` (deep navy black)
- Background Secondary: `#111827` (dark slate)
- Accent Primary: `#3b82f6` (vibrant blue)
- Accent Secondary: `#8b5cf6` (purple)
- Accent Gradient: `linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)`
- Glass Background: `rgba(17, 24, 39, 0.7)`
- Glass Border: `rgba(59, 130, 246, 0.2)`
- Text Primary: `#f9fafb` (off-white)
- Text Secondary: `#9ca3af` (muted gray)
- Success: `#10b981` (emerald)
- Warning: `#f59e0b` (amber)
- Error: `#ef4444` (red)
- User Message Bubble: `#1e3a5f` (dark blue)
- AI Message Bubble: `rgba(59, 130, 246, 0.15)` (translucent blue)

**Typography:**
- Font Family: `'Outfit', sans-serif` (headings), `'DM Sans', sans-serif` (body)
- Heading 1: 2.5rem, weight 700
- Heading 2: 1.75rem, weight 600
- Heading 3: 1.25rem, weight 600
- Body: 1rem, weight 400
- Small: 0.875rem, weight 400
- Line height: 1.6

**Spacing System:**
- Base unit: 4px
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

**Visual Effects:**
- Glassmorphism: `backdrop-filter: blur(12px)`, semi-transparent backgrounds
- Card shadows: `0 8px 32px rgba(0, 0, 0, 0.3)`
- Hover glow: `box-shadow: 0 0 20px rgba(59, 130, 246, 0.3)`
- Border radius: 16px (cards), 12px (buttons), 24px (message bubbles)
- Transitions: 0.3s ease for all interactive elements

### Components

**1. Welcome Card**
- Glassmorphism container
- Three input fields: Age (number), Country (dropdown), First-time voter (toggle)
- Animated submit button
- States: default, filled, error

**2. Chat Container**
- Scrollable message area with fade edges
- Message bubbles with distinct styling for user/AI
- Typing indicator animation (three bouncing dots)
- Timestamp on hover

**3. Input Area**
- Fixed at bottom
- Text input with placeholder animation
- Send button with loading state
- Character counter (optional)

**4. Quick Action Buttons**
- Floating pill buttons below input
- Icons + text labels
- Hover: scale up, glow effect
- Active: pressed state

**5. Guided Mode Modal**
- Full-screen overlay with blur background
- Progress stepper (horizontal, 4 steps)
- Step content area with animations
- Previous/Next navigation
- Close button

**6. Timeline Component**
- Horizontal scrollable on mobile
- Four main phases with icons
- Connecting line with animated dots
- Expandable details on click

**7. Buttons**
- Primary: Gradient background, white text
- Secondary: Transparent with border
- Ghost: No background, text only
- States: default, hover, active, disabled, loading

---

## Functionality Specification

### Core Features

**1. User Onboarding (Personalization)**
- Collect: age (number 0-120), country (dropdown), first-time voter (boolean)
- Validation: age must be valid number, country required
- Conditional logic:
  - Age < 18: Show eligibility guidance, block guided voting
  - Age >= 18: Enable full features
- Store in JavaScript state object
- Persist in sessionStorage

**2. Interactive Chat**
- Send messages via input or quick actions
- Display user messages immediately
- Show typing indicator during AI response
- Stream AI response with character-by-character animation
- Auto-scroll to new messages
- Message history stored in array

**3. Gemini API Integration**
- Endpoint: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`
- Include API key in request
- System prompt: "You are VoteWise, a civic assistant. Explain elections in simple English. Break answers into steps. Be clear, concise, and beginner-friendly."
- Fallback responses if API fails
- Rate limiting consideration (simple delay)

**4. Guided Voting Mode**
- 4-step process:
  1. Check Eligibility (age, citizenship, residency)
  2. Register to Vote (ID, online/physical registration)
  3. Verify Details (polling station, voter list)
  4. Voting Day (ID, queue, ballot, verify)
- Progress indicator with completion states
- Can navigate back/forward
- Completion celebration animation

**5. Election Timeline**
- 4 phases:
  1. Announcement (election called, dates set)
  2. Campaign Period (candidates, rallies, voting info)
  3. Voting Day (polls open, cast vote)
  4. Results (counting, winners declared)
- Each phase expandable with details
- Visual timeline with icons

**6. Quick Actions**
- "Check Eligibility" → triggers eligibility check logic
- "How to Vote" → sends pre-crafted prompt to AI
- "Election Timeline" → opens timeline modal
- "Documents Required" → sends prompt to AI

**7. Error Handling**
- Network errors: Show retry option
- API errors: Show fallback message
- Invalid input: Inline validation messages
- Empty states: Helpful prompts

### User Interactions and Flows

**Flow 1: First Visit**
1. User sees welcome card
2. Fills personalization form
3. Submits → transitions to chat view
4. AI sends greeting with personalized tips

**Flow 2: Ask Question**
1. User types in input or clicks quick action
2. Message appears in chat
3. Typing indicator shows
4. AI response streams in
5. User can continue or use other features

**Flow 3: Guided Voting**
1. User clicks "Guide Me to Vote" button
2. Modal opens with Step 1
3. User progresses through steps
4. Can go back anytime
5. Completion shows success state

**Flow 4: View Timeline**
1. User clicks "Election Timeline"
2. Modal shows timeline visualization
3. User can click phases for details
4. Close returns to chat

### Edge Cases

- User enters age < 0: Show error, require correction
- API timeout: Show retry after 10 seconds
- Empty message submission: Prevent, show hint
- Very long messages: Truncate display, show "show more"
- Rapid submissions: Debounce, show loading state

---

## Acceptance Criteria

### Visual Checkpoints
- [ ] Dark theme with navy/black gradient visible
- [ ] Glassmorphism effect on cards (blur, transparency)
- [ ] Smooth transitions on all interactive elements
- [ ] Chat bubbles clearly distinguishable (user vs AI)
- [ ] Typing indicator animates correctly
- [ ] Quick action buttons have hover effects
- [ ] Modal overlays have backdrop blur
- [ ] Timeline displays horizontally with icons
- [ ] Mobile responsive at all breakpoints

### Functional Checkpoints
- [ ] Personalization form validates and stores data
- [ ] Age < 18 shows different guidance
- [ ] Chat messages send and display correctly
- [ ] AI responses appear with typing animation
- [ ] Quick actions trigger correct behaviors
- [ ] Guided mode progresses through all 4 steps
- [ ] Timeline modal opens and closes
- [ ] Error states display appropriately

### Performance Checkpoints
- [ ] Initial load under 2 seconds
- [ ] Smooth 60fps animations
- [ ] No layout shifts during load
- [ ] Total bundle under 1MB

---

## Technical Notes

- Use CSS custom properties for theming
- Implement Intersection Observer for scroll animations
- Use CSS keyframes for all animations (no JS animation libraries)
- Fetch API for Gemini calls
- sessionStorage for state persistence
- No external dependencies except Google Fonts