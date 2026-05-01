(function () {
  const STORAGE_KEYS = {
    session: 'votewise-session-v2',
    settings: 'votewise-settings-v2'
  };

  const GEMINI_PREFERRED_MODELS = ['gemini-2.0-flash', 'gemini-1.5-flash', 'gemini-2.0-flash-lite'];
  const GEMINI_ENDPOINT_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
  const SYSTEM_PROMPT = [
    'You are VoteWise AI, a civic assistant for beginners.',
    'Explain elections in simple English with clear steps and short paragraphs.',
    'Do not guess legal requirements. When uncertain, say the user should verify with their official election authority.',
    'Prefer practical guidance, friendly tone, and concise answers.',
    'If the user asks for voting eligibility, document requirements, election phases, or how to vote, answer with plain language and safe civic advice.'
  ].join(' ');

  const DATA = {
    heroStats: [
      { value: 4, label: 'core election phases' },
      { value: 24, label: '7 civic guidance' },
      { value: 1, label: 'guided voting journey' },
      { value: 0, label: 'jargon-first answers' }
    ],
    onboardingSteps: [
      {
        title: 'Age check',
        kicker: 'Step 1',
        copy: 'Tell VoteWise your age so it can explain eligibility and next steps without guessing.',
        fields: ['age']
      },
      {
        title: 'Location context',
        kicker: 'Step 2',
        copy: 'Choose your country and region so the assistant can keep the guidance practical and country-aware.',
        fields: ['country', 'region']
      },
      {
        title: 'Voting profile',
        kicker: 'Step 3',
        copy: 'Set your first-time voter status and preferred language. That helps tailor the tone and depth.',
        fields: ['firstTimeVoter', 'language']
      },
      {
        title: 'Review and launch',
        kicker: 'Step 4',
        copy: 'Review the profile summary. Then jump into the assistant, timeline, quiz, and step-by-step guidance.',
        fields: []
      }
    ],
    quickPrompts: [
      {
        key: 'eligibility',
        title: 'Am I eligible?',
        hint: 'Check age, residency, and voting basics.'
      },
      {
        key: 'documents',
        title: 'What documents do I need?',
        hint: 'See ID and registration basics.'
      },
      {
        key: 'timeline',
        title: 'How do elections work?',
        hint: 'View the election phases and flow.'
      },
      {
        key: 'vote-day',
        title: 'When should I vote?',
        hint: 'Learn the best voting-day checklist.'
      },
      {
        key: 'counting',
        title: 'How are votes counted?',
        hint: 'Understand the result phase safely.'
      }
    ],
    guideSteps: [
      {
        title: 'Check Eligibility',
        detail: 'Confirm age, citizenship, residency, and any local registration rules before election day.',
        checklist: ['Verify your legal voting age.', 'Check if your country requires registration.', 'Keep your voter info accessible.']
      },
      {
        title: 'Register to Vote',
        detail: 'If your system requires registration, use the official election website or local office.',
        checklist: ['Use an official source only.', 'Enter your name and address carefully.', 'Save any confirmation numbers.']
      },
      {
        title: 'Verify Documents',
        detail: 'Find out which documents are required and confirm your polling place, hours, and accessibility options.',
        checklist: ['Bring valid ID if required.', 'Check your polling place in advance.', 'Review any deadline to update details.']
      },
      {
        title: 'Vote Successfully',
        detail: 'Arrive early, follow staff instructions, cast your vote privately, and keep your documents ready for checks.',
        checklist: ['Arrive with enough time.', 'Follow the local ballot instructions.', 'Use trusted election sources for results.']
      }
    ],
    timelinePhases: [
      {
        title: 'Registration',
        badge: 'Phase 1',
        icon: '01',
        detail: 'Voters register or verify their status. Election offices publish deadlines, eligibility rules, and local instructions.',
        bullets: ['Watch for official registration dates.', 'Check your eligibility early.', 'Fix address or name errors quickly.']
      },
      {
        title: 'Campaigning',
        badge: 'Phase 2',
        icon: '02',
        detail: 'Candidates share their plans, debates happen, and voters compare issues before making a choice.',
        bullets: ['Compare policy positions.', 'Use reliable sources.', 'Avoid rumor-heavy social posts.']
      },
      {
        title: 'Voting Day',
        badge: 'Phase 3',
        icon: '03',
        detail: 'Polls open and voters cast ballots in person, by mail, or through other approved local methods.',
        bullets: ['Bring required documents.', 'Know your polling place.', 'Vote before polls close.']
      },
      {
        title: 'Counting & Results',
        badge: 'Phase 4',
        icon: '04',
        detail: 'Ballots are checked and counted. Official results may take time, especially when verification is required.',
        bullets: ['Expect results to take time.', 'Use official election updates.', 'Be patient during verification.']
      }
    ],
    quizQuestions: [
      {
        question: 'What should you confirm before voting?',
        options: [
          'Your eligibility and registration details',
          'The election winner',
          'The weather forecast'
        ],
        answer: 0,
        explanation: 'Start with eligibility, registration, and official polling details before election day.'
      },
      {
        question: 'What is the safest source for local voting rules?',
        options: [
          'An official election authority',
          'A random meme page',
          'A forwarded rumor'
        ],
        answer: 0,
        explanation: 'Official election authorities publish the most reliable instructions.'
      },
      {
        question: 'What is the best approach on voting day?',
        options: [
          'Arrive prepared and follow instructions',
          'Guess the ballot format',
          'Skip the ID check'
        ],
        answer: 0,
        explanation: 'Preparation and patience keep the process smooth and secure.'
      }
    ],
    mythFacts: [
      {
        myth: 'Myth: You can only vote if you understand every policy in detail.',
        fact: 'Fact: You can still learn the basics and use trusted sources to make an informed choice.',
        note: 'VoteWise keeps the language simple so you can understand the essentials quickly.'
      },
      {
        myth: 'Myth: Election day is the only chance to prepare.',
        fact: 'Fact: You should check registration, documents, and polling information before election day.',
        note: 'Early preparation prevents last-minute stress.'
      },
      {
        myth: 'Myth: Results should be instant after polls close.',
        fact: 'Fact: Counting and verification can take time, especially for larger elections.',
        note: 'Official results are more important than fast rumors.'
      }
    ],
    faqs: [
      {
        question: 'How do I know if I am eligible to vote?',
        answer: 'Check the official rules for your country or region. In many places, age, citizenship, and residency are the main factors. If you are under the voting age, VoteWise can still help you prepare.'
      },
      {
        question: 'What documents are commonly required?',
        answer: 'Some places ask for a photo ID, voter registration proof, or address verification. Always verify the exact list with your election authority because requirements differ by location.'
      },
      {
        question: 'How does the voting process work?',
        answer: 'The typical flow is: check your eligibility, register if needed, verify your polling place, bring the right documents, and vote privately according to local instructions.'
      },
      {
        question: 'What if I am voting for the first time?',
        answer: 'Start early, read the official guide, and keep your documents ready. First-time voters often need only a simple checklist and a calm step-by-step walkthrough.'
      },
      {
        question: 'How are votes counted?',
        answer: 'Votes are counted after polls close and may pass through verification steps before results are certified. Use official election updates rather than social speculation.'
      }
    ],
    civicTips: [
      'Save your election authority website before election week.',
      'Take a screenshot or note of your polling place and opening hours.',
      'Bring the same name and address that match your registration details.',
      'If you are unsure, ask the assistant for a beginner-friendly breakdown.'
    ],
    stats: [
      { label: 'Guided steps', value: 4 },
      { label: 'Quick actions', value: 5 },
      { label: 'Quiz prompts', value: 3 },
      { label: 'FAQ answers', value: 5 }
    ]
  };

  const DEFAULT_STATE = {
    profile: {
      age: '',
      country: '',
      region: '',
      firstTimeVoter: true,
      language: 'English'
    },
    onboardingStep: 0,
    onboardingComplete: false,
    timelineIndex: 0,
    guideIndex: 0,
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    quickActionCount: 0,
    searchQuery: '',
    chat: [],
    settings: {
      theme: 'dark',
      apiKey: '',
      voiceNarration: false,
      reducedMotion: false,
      language: 'English'
    }
  };

  const state = clone(DEFAULT_STATE);
  const els = {};

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    cacheElements();
    loadState();
    bindEvents();
    renderAll();
    initMotion();
    initGsapIntro();
    ensureGreeting();
    syncInitialScroll();
    persistState();
  }

  function cacheElements() {
    const ids = [
      'pageShell', 'cursorGlow', 'themeToggle', 'voiceToggle', 'settingsButton', 'watchDemoButton',
      'scrollToAssistantButton', 'heroStats', 'searchForm', 'knowledgeSearch', 'statusBadge',
      'onboardingHint', 'onboardingProgress', 'onboardingStage', 'onboardingBack', 'onboardingNext',
      'profileSummary', 'assistant', 'chatMessages', 'typingIndicator', 'quickPromptGrid',
      'composerForm', 'messageInput', 'micButton', 'sendButton', 'resetConversationButton',
      'timelineTrack', 'timelineDetail', 'guideProgress', 'guideDetail', 'guideBack', 'guideNext',
      'quizScore', 'quizCard', 'mythGrid', 'faqList', 'faqCount', 'tipsRail', 'statsCard',
      'settingsDialog', 'settingsForm', 'apiKeyInput', 'languageInput', 'voiceNarrationToggle',
      'reducedMotionToggle', 'clearDataButton'
    ];

    ids.forEach((id) => {
      els[id] = document.getElementById(id);
    });
  }

  function loadState() {
    const saved = safeParse(sessionStorage.getItem(STORAGE_KEYS.session), null);
    const settings = safeParse(localStorage.getItem(STORAGE_KEYS.settings), null);

    if (saved) {
      mergeState(state, saved);
      if (Array.isArray(saved.chat)) {
        state.chat = saved.chat;
      }
    }

    if (settings) {
      mergeState(state.settings, settings);
    }

    applyTheme();
  }

  function bindEvents() {
    els.themeToggle.addEventListener('click', toggleTheme);
    els.voiceToggle.addEventListener('click', toggleVoiceNarration);
    els.settingsButton.addEventListener('click', openSettings);
    els.watchDemoButton.addEventListener('click', startDemoTour);
    els.scrollToAssistantButton.addEventListener('click', () => scrollToSection('assistant'));

    els.searchForm.addEventListener('submit', handleSearch);
    els.knowledgeSearch.addEventListener('input', handleSearchInput);

    els.onboardingBack.addEventListener('click', () => changeOnboardingStep(-1));
    els.onboardingNext.addEventListener('click', () => advanceOnboarding());

    els.composerForm.addEventListener('submit', handleComposerSubmit);
    els.resetConversationButton.addEventListener('click', resetConversation);
    els.micButton.addEventListener('click', startSpeechInput);

    els.guideBack.addEventListener('click', () => changeGuideStep(-1));
    els.guideNext.addEventListener('click', () => changeGuideStep(1));

    els.voiceNarrationToggle.addEventListener('click', toggleVoiceNarration);
    els.reducedMotionToggle.addEventListener('click', toggleReducedMotion);
    els.clearDataButton.addEventListener('click', clearSavedData);
    els.settingsForm.addEventListener('submit', saveSettingsFromDialog);

    document.addEventListener('click', handleGlobalClick);
    document.addEventListener('click', handleAnchorNavigation);
    document.addEventListener('keydown', handleGlobalKeydown);
    window.addEventListener('beforeunload', persistState);
  }

  function renderAll() {
    renderHeroStats();
    renderOnboarding();
    renderChat();
    renderQuickPrompts();
    renderTimeline();
    renderGuide();
    renderQuiz();
    renderMyths();
    renderFaq();
    renderTips();
    renderStats();
    renderStatus();
    renderSettingsInputs();
    revealSections();
  }

  function renderHeroStats() {
    els.heroStats.innerHTML = DATA.heroStats.map((item, index) => `
      <article class="stat-pill reveal-on-load">
        <strong class="count-up" data-target="${item.value}" data-prefix="${index === 1 ? '+' : ''}">${item.value}</strong>
        <span>${escapeHTML(item.label)}</span>
      </article>
    `).join('');
    animateCounters(els.heroStats);
  }

  function renderOnboarding() {
    const step = DATA.onboardingSteps[state.onboardingStep];
    els.onboardingHint.textContent = `Step ${state.onboardingStep + 1} of ${DATA.onboardingSteps.length}`;
    els.onboardingProgress.style.width = `${((state.onboardingStep + 1) / DATA.onboardingSteps.length) * 100}%`;

    els.onboardingStage.innerHTML = buildOnboardingStage(step);
    els.onboardingBack.disabled = state.onboardingStep === 0;
    if (state.onboardingStep === DATA.onboardingSteps.length - 1) {
      els.onboardingNext.textContent = state.onboardingComplete ? 'Update profile' : 'Launch Civic Guide';
    } else {
      els.onboardingNext.textContent = 'Continue';
    }

    els.profileSummary.innerHTML = buildProfileSummary();
    syncOnboardingInputs();
  }

  function buildOnboardingStage(step) {
    if (state.onboardingComplete && state.onboardingStep === DATA.onboardingSteps.length - 1) {
      return `
        <div class="wizard-step">
          <p class="eyebrow">Profile complete</p>
          <h4>${escapeHTML(step.title)}</h4>
          <p class="wizard-copy">${escapeHTML(step.copy)}</p>
          <div class="profile-summary">
            <strong>${escapeHTML(state.profile.language)} guidance ready</strong>
            <p>Ask about eligibility, documents, timing, or how elections work. VoteWise will keep the answer beginner-friendly.</p>
          </div>
        </div>
      `;
    }

    switch (state.onboardingStep) {
      case 0:
        return `
          <div class="wizard-step">
            <p class="eyebrow">${escapeHTML(step.kicker)}</p>
            <h4>${escapeHTML(step.title)}</h4>
            <p class="wizard-copy">${escapeHTML(step.copy)}</p>
            <label class="field-group">
              <span>Your age</span>
              <input id="profileAge" type="number" min="0" max="120" placeholder="Enter age" value="${escapeHTML(state.profile.age)}">
              <small>Used to explain voting eligibility and age-based guidance.</small>
            </label>
          </div>
        `;
      case 1:
        return `
          <div class="wizard-step">
            <p class="eyebrow">${escapeHTML(step.kicker)}</p>
            <h4>${escapeHTML(step.title)}</h4>
            <p class="wizard-copy">${escapeHTML(step.copy)}</p>
            <div class="wizard-grid two-col">
              <label class="field-group">
                <span>Country</span>
                <select id="profileCountry">
                  ${buildCountryOptions(state.profile.country)}
                </select>
              </label>
              <label class="field-group">
                <span>State / Region</span>
                <input id="profileRegion" type="text" placeholder="Example: California, Ontario, NSW" value="${escapeHTML(state.profile.region)}">
              </label>
            </div>
          </div>
        `;
      case 2:
        return `
          <div class="wizard-step">
            <p class="eyebrow">${escapeHTML(step.kicker)}</p>
            <h4>${escapeHTML(step.title)}</h4>
            <p class="wizard-copy">${escapeHTML(step.copy)}</p>
            <div class="wizard-grid two-col">
              <div class="field-group">
                <span>First-time voter?</span>
                <div class="choice-row" role="radiogroup" aria-label="First-time voter">
                  <button type="button" class="secondary-btn ${state.profile.firstTimeVoter ? 'active' : ''}" data-first-time="yes">Yes</button>
                  <button type="button" class="secondary-btn ${state.profile.firstTimeVoter === false ? 'active' : ''}" data-first-time="no">No</button>
                </div>
              </div>
              <label class="field-group">
                <span>Preferred language</span>
                <select id="profileLanguage">
                  ${buildLanguageOptions(state.profile.language)}
                </select>
              </label>
            </div>
          </div>
        `;
      default:
        return `
          <div class="wizard-step">
            <p class="eyebrow">${escapeHTML(step.kicker)}</p>
            <h4>${escapeHTML(step.title)}</h4>
            <p class="wizard-copy">${escapeHTML(step.copy)}</p>
            <div class="profile-summary">
              ${buildProfileSummary()}
            </div>
          </div>
        `;
    }
  }

  function buildCountryOptions(selectedCountry) {
    const countries = ['United States', 'United Kingdom', 'Canada', 'Australia', 'India', 'Germany', 'France', 'South Africa', 'Brazil', 'Other'];
    return ['<option value="">Select country</option>'].concat(countries.map((country) => `<option ${selectedCountry === country ? 'selected' : ''}>${escapeHTML(country)}</option>`)).join('');
  }

  function buildLanguageOptions(selectedLanguage) {
    const languages = ['English', 'Spanish', 'French', 'Hindi', 'Arabic', 'Portuguese'];
    return languages.map((language) => `<option ${selectedLanguage === language ? 'selected' : ''}>${escapeHTML(language)}</option>`).join('');
  }

  function syncOnboardingInputs() {
    const ageInput = document.getElementById('profileAge');
    const countryInput = document.getElementById('profileCountry');
    const regionInput = document.getElementById('profileRegion');
    const languageInput = document.getElementById('profileLanguage');

    if (ageInput) {
      ageInput.addEventListener('input', (event) => {
        state.profile.age = event.target.value;
        persistState();
      });
    }

    if (countryInput) {
      countryInput.addEventListener('change', (event) => {
        state.profile.country = event.target.value;
        persistState();
        renderProfileSummary();
      });
    }

    if (regionInput) {
      regionInput.addEventListener('input', (event) => {
        state.profile.region = event.target.value;
        persistState();
      });
    }

    if (languageInput) {
      languageInput.addEventListener('change', (event) => {
        state.profile.language = event.target.value;
        state.settings.language = event.target.value;
        persistState();
        renderProfileSummary();
      });
    }

    document.querySelectorAll('[data-first-time]').forEach((button) => {
      button.addEventListener('click', () => {
        state.profile.firstTimeVoter = button.dataset.firstTime === 'yes';
        persistState();
        renderOnboarding();
      });
    });
  }

  function buildProfileSummary() {
    const ageValue = state.profile.age || 'not set';
    const countryValue = state.profile.country || 'not set';
    const regionValue = state.profile.region || 'not set';
    const voterText = state.profile.firstTimeVoter ? 'Yes' : 'No';

    const eligibility = getEligibilityText();

    return `
      <strong>${escapeHTML(countryValue)} civic profile</strong>
      <p>Age: ${escapeHTML(String(ageValue))} | Region: ${escapeHTML(regionValue)} | First-time voter: ${escapeHTML(voterText)} | Language: ${escapeHTML(state.profile.language)}</p>
      <p>${escapeHTML(eligibility)}</p>
    `;
  }

  function getEligibilityText() {
    const age = Number(state.profile.age);

    if (!Number.isFinite(age)) {
      return 'Add your age to receive eligibility guidance.';
    }

    if (age < 18) {
      return 'You are likely below voting age in many places. VoteWise can still explain how to prepare for future elections.';
    }

    return 'You may be eligible if you also meet citizenship and residency rules in your country or region.';
  }

  function renderChat() {
    const messages = state.chat.filter((message) => message.role !== 'system');
    if (!messages.length) {
      els.chatMessages.innerHTML = `
        <article class="message-bubble assistant">
          <div class="bubble-avatar">AI</div>
          <div class="bubble-content">
            <div class="bubble-text">Hello, I am VoteWise AI. Ask me about eligibility, documents, election phases, or how to vote. I will keep the answer beginner-friendly.</div>
            <div class="bubble-meta">VoteWise AI</div>
          </div>
        </article>
      `;
      return;
    }

    els.chatMessages.innerHTML = messages.map((message) => renderMessage(message)).join('');
    scrollChatToBottom();
  }

  function renderMessage(message) {
    const avatar = message.role === 'user' ? 'You' : 'AI';
    const html = message.role === 'user'
      ? `<div class="bubble-text">${escapeHTML(message.content)}</div>`
      : `<div class="bubble-text">${markdownToHTML(message.content)}</div>`;

    return `
      <article class="message-bubble ${message.role}">
        <div class="bubble-avatar">${avatar}</div>
        <div class="bubble-content">
          ${html}
          <div class="bubble-meta">${message.role === 'user' ? 'You' : 'VoteWise AI'} · ${escapeHTML(message.time)}</div>
        </div>
      </article>
    `;
  }

  function renderQuickPrompts() {
    els.quickPromptGrid.innerHTML = DATA.quickPrompts.map((prompt) => `
      <button class="prompt-card reveal-on-load" type="button" data-prompt="${escapeHTML(prompt.key)}">
        <strong>${escapeHTML(prompt.title)}</strong>
        <small>${escapeHTML(prompt.hint)}</small>
      </button>
    `).join('');
  }

  function renderTimeline() {
    els.timelineTrack.innerHTML = DATA.timelinePhases.map((phase, index) => `
      <button class="timeline-card ${index === state.timelineIndex ? 'active' : ''}" type="button" data-timeline-index="${index}">
        <span class="myth-badge">${escapeHTML(phase.badge)}</span>
        <strong class="timeline-title">${escapeHTML(phase.title)}</strong>
        <p>${escapeHTML(phase.detail)}</p>
      </button>
    `).join('');

    const active = DATA.timelinePhases[state.timelineIndex];
    els.timelineDetail.innerHTML = `
      <strong>${escapeHTML(active.icon)} ${escapeHTML(active.title)}</strong>
      <p>${escapeHTML(active.detail)}</p>
      <ul>
        ${active.bullets.map((bullet) => `<li>${escapeHTML(bullet)}</li>`).join('')}
      </ul>
    `;
  }

  function renderGuide() {
    els.guideProgress.innerHTML = DATA.guideSteps.map((step, index) => `
      <button class="guide-step ${index === state.guideIndex ? 'active' : ''} ${index < state.guideIndex ? 'complete' : ''}" type="button" data-guide-index="${index}">
        <span class="myth-badge">${index + 1}</span>
        <strong class="guide-title">${escapeHTML(step.title)}</strong>
        <small>${escapeHTML(step.detail)}</small>
      </button>
    `).join('');

    const active = DATA.guideSteps[state.guideIndex];
    els.guideDetail.innerHTML = `
      <strong>${escapeHTML(active.title)}</strong>
      <p>${escapeHTML(active.detail)}</p>
      <ul>
        ${active.checklist.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}
      </ul>
    `;

    els.guideBack.disabled = state.guideIndex === 0;
    els.guideNext.textContent = state.guideIndex === DATA.guideSteps.length - 1 ? 'Finish' : 'Next';
  }

  function renderQuiz() {
    const question = DATA.quizQuestions[state.quizIndex];
    els.quizScore.textContent = `${state.quizScore} / ${DATA.quizQuestions.length}`;
    els.quizCard.innerHTML = `
      <article class="quiz-card">
        <p class="eyebrow">Question ${state.quizIndex + 1}</p>
        <div class="quiz-question">${escapeHTML(question.question)}</div>
        <div class="quiz-options">
          ${question.options.map((option, index) => `
            <button class="quiz-option ${state.quizAnswered && index === question.answer ? 'active' : ''}" type="button" data-quiz-answer="${index}">
              ${escapeHTML(option)}
            </button>
          `).join('')}
        </div>
        <div class="quiz-feedback" id="quizFeedback">${state.quizAnswered ? escapeHTML(question.explanation) : 'Pick the best answer to test your civic knowledge.'}</div>
        <div class="wizard-actions">
          <button class="secondary-btn" type="button" id="quizReset">Reset Quiz</button>
          <button class="primary-btn" type="button" id="quizNext">${state.quizIndex === DATA.quizQuestions.length - 1 ? 'Restart' : 'Next Question'}</button>
        </div>
      </article>
    `;

    const feedback = document.getElementById('quizFeedback');
    const quizReset = document.getElementById('quizReset');
    const quizNext = document.getElementById('quizNext');

    document.querySelectorAll('[data-quiz-answer]').forEach((button) => {
      button.addEventListener('click', () => handleQuizAnswer(Number(button.dataset.quizAnswer), feedback));
    });

    quizReset.addEventListener('click', resetQuiz);
    quizNext.addEventListener('click', nextQuizQuestion);
  }

  function renderMyths() {
    els.mythGrid.innerHTML = DATA.mythFacts.map((item) => `
      <article class="myth-card reveal-on-load">
        <span class="myth-badge">Myth</span>
        <strong>${escapeHTML(item.myth)}</strong>
        <div class="profile-summary"><strong>Fact</strong><p>${escapeHTML(item.fact)}</p></div>
        <small>${escapeHTML(item.note)}</small>
      </article>
    `).join('');
  }

  function renderFaq() {
    const query = state.searchQuery.trim().toLowerCase();
    const filtered = DATA.faqs.filter((item) => {
      if (!query) {
        return true;
      }

      return [item.question, item.answer].some((text) => text.toLowerCase().includes(query));
    });

    els.faqCount.textContent = `${filtered.length} result${filtered.length === 1 ? '' : 's'}`;
    els.faqList.innerHTML = filtered.map((item, index) => `
      <article class="faq-card ${index === 0 && !query ? 'open' : ''}" tabindex="0" data-faq-item>
        <div class="faq-question">
          <strong>${escapeHTML(item.question)}</strong>
          <span aria-hidden="true">+</span>
        </div>
        <div class="faq-answer">
          <p>${escapeHTML(item.answer)}</p>
        </div>
      </article>
    `).join('') || '<div class="profile-summary">No FAQ results matched that search. Try a different term like eligibility, documents, or voting day.</div>';

    els.faqList.querySelectorAll('[data-faq-item]').forEach((card) => {
      card.addEventListener('click', () => card.classList.toggle('open'));
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          card.classList.toggle('open');
        }
      });
    });
  }

  function renderTips() {
    els.tipsRail.innerHTML = DATA.civicTips.map((tip) => `
      <div class="tip-item">${escapeHTML(tip)}</div>
    `).join('');
  }

  function renderStats() {
    els.statsCard.innerHTML = `
      <div>
        ${DATA.stats.map((item) => `
          <div class="stat-row">
            <strong class="count-up" data-target="${item.value}">${item.value}</strong>
            <small>${escapeHTML(item.label)}</small>
          </div>
        `).join('')}
      </div>
    `;
    animateCounters(els.statsCard);
  }

  function renderStatus() {
    if (!state.profile.country || !state.profile.age) {
      els.statusBadge.textContent = 'Needs setup';
      return;
    }

    const age = Number(state.profile.age);
    if (Number.isFinite(age) && age < 18) {
      els.statusBadge.textContent = 'Learning mode';
      return;
    }

    els.statusBadge.textContent = state.onboardingComplete ? 'Ready to guide' : 'Profile in progress';
  }

  function renderSettingsInputs() {
    els.apiKeyInput.value = state.settings.apiKey || '';
    els.languageInput.value = state.settings.language || state.profile.language || 'English';
    updateToggleButton(els.voiceNarrationToggle, state.settings.voiceNarration);
    updateToggleButton(els.reducedMotionToggle, state.settings.reducedMotion);
    updateToggleButton(els.voiceToggle, state.settings.voiceNarration);
    updateToggleButton(els.themeToggle, state.settings.theme === 'light');
  }

  function updateToggleButton(button, active) {
    if (!button) {
      return;
    }

    button.setAttribute('aria-pressed', String(Boolean(active)));
  }

  function handleSearch(event) {
    event.preventDefault();
    state.searchQuery = els.knowledgeSearch.value.trim();
    renderFaq();
    persistState();

    if (state.searchQuery) {
      scrollToSection('faq');
    }
  }

  function handleSearchInput(event) {
    state.searchQuery = event.target.value.trim();
    renderFaq();
    persistState();
  }

  function changeOnboardingStep(delta) {
    state.onboardingStep = clamp(state.onboardingStep + delta, 0, DATA.onboardingSteps.length - 1);
    renderOnboarding();
    persistState();
  }

  function advanceOnboarding() {
    if (!validateOnboardingStep()) {
      return;
    }

    if (state.onboardingStep < DATA.onboardingSteps.length - 1) {
      changeOnboardingStep(1);
      return;
    }

    state.onboardingComplete = true;
    state.quickActionCount += 1;
    persistState();
    renderOnboarding();
    renderStatus();
    scrollToSection('assistant');
    queueAssistantMessage(buildLaunchMessage());
  }

  function validateOnboardingStep() {
    if (state.onboardingStep === 0) {
      const age = Number(state.profile.age);
      if (!Number.isFinite(age) || age < 0 || age > 120) {
        queueAssistantMessage('Please enter a valid age between 0 and 120 before continuing.');
        return false;
      }
    }

    if (state.onboardingStep === 1) {
      if (!state.profile.country) {
        queueAssistantMessage('Choose your country so I can keep the guidance practical and accurate.');
        return false;
      }
    }

    return true;
  }

  function buildLaunchMessage() {
    const age = Number(state.profile.age);
    const ageLine = Number.isFinite(age) && age < 18
      ? 'You are in learning mode, so I will keep the focus on preparation and civic education.'
      : 'You appear ready for voter guidance, so I can walk you through the full process.';

    return [
      `Your profile is set for ${state.profile.country || 'your region'} in ${state.profile.language}.`,
      ageLine,
      'Try a quick prompt, explore the timeline, or ask for a full voting guide.'
    ].join(' ');
  }

  function handleComposerSubmit(event) {
    event.preventDefault();
    const text = els.messageInput.value.trim();
    if (!text) {
      queueAssistantMessage('Type a question first, like: Am I eligible? What documents do I need?');
      return;
    }

    sendChatMessage(text);
  }

  function sendChatMessage(text) {
    if (state.busy) {
      return;
    }

    if (!state.profile.country) {
      queueAssistantMessage('Please complete the onboarding first so I can tailor the answer to your country and age.');
      return;
    }

    state.chat.push({ role: 'user', content: text, time: formatTime() });
    els.messageInput.value = '';
    persistState();
    renderChat();

    const localReply = getLocalReply(text);
    if (localReply) {
      respondWithAssistant(localReply);
      return;
    }

    if (!state.settings.apiKey) {
      respondWithAssistant(createFallbackReply(text));
      return;
    }

    requestGeminiReply(text);
  }

  function getLocalReply(text) {
    const normalized = text.toLowerCase();

    if (/(am i eligible|eligib|can i vote|allowed to vote)/.test(normalized)) {
      const age = Number(state.profile.age);
      if (Number.isFinite(age) && age < 18) {
        return 'You are likely below the voting age in many places. VoteWise can still help you learn the rules, prepare documents for the future, and understand how elections work.';
      }

      return 'You may be eligible if you meet the age, citizenship, and residency rules in your country or region. Use your official election authority to confirm the exact requirements.';
    }

    if (/(document|id|proof|paperwork)/.test(normalized)) {
      return 'Common documents can include a government ID, voter registration confirmation, and sometimes proof of address. The exact list depends on your local election rules, so verify with the official authority.';
    }

    if (/(timeline|phases|how do elections work|election work)/.test(normalized)) {
      state.timelineIndex = 0;
      renderTimeline();
      scrollToSection('timeline');
      return 'I opened the election timeline. It shows registration, campaigning, voting day, and counting in a visual flow.';
    }

    if (/(how do i vote|step by step|guide me|voting guide)/.test(normalized)) {
      state.guideIndex = 0;
      renderGuide();
      scrollToSection('guide');
      return 'I opened the voting guide. Follow the four steps to move from eligibility to casting your ballot.';
    }

    if (/(count|results|counted)/.test(normalized)) {
      return 'Votes are usually counted after polls close and may go through verification before results are certified. Official updates are the safest source for final outcomes.';
    }

    if (/(first time|new voter)/.test(normalized)) {
      return 'As a first-time voter, focus on three things: confirm your eligibility, register if needed, and keep your documents ready before voting day.';
    }

    return '';
  }

  function requestGeminiReply(text) {
    state.busy = true;
    toggleTyping(true);
    setSendButtonState(true);

    const prompt = [
      `User profile: age=${state.profile.age || 'unknown'}, country=${state.profile.country || 'unknown'}, region=${state.profile.region || 'unknown'}, firstTimeVoter=${state.profile.firstTimeVoter ? 'yes' : 'no'}, language=${state.profile.language}.`,
      `Conversation memory: ${state.chat.slice(-6).map((message) => message.role + ': ' + message.content).join(' | ')}`,
      `User question: ${text}`
    ].join('\n');

    const payload = {
      contents: [
        {
          role: 'user',
          parts: [{ text: `${SYSTEM_PROMPT}\n\n${prompt}` }]
        }
      ],
      generationConfig: {
        temperature: 0.35,
        topP: 0.9,
        topK: 32,
        maxOutputTokens: 420
      },
      safetySettings: [
        { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' }
      ]
    };

    attemptGeminiModels(payload)
      .then((textResponse) => {
        respondWithAssistant(textResponse || createFallbackReply(text));
      })
      .catch(() => {
        respondWithAssistant(createFallbackReply(text, true));
      });
  }

  async function attemptGeminiModels(payload) {
    let lastError = null;
    const candidateModels = await getGeminiModelCandidates();

    for (const model of candidateModels) {
      const controller = new AbortController();
      const timeoutId = globalThis.setTimeout(() => controller.abort(), 10000);

      try {
        const response = await fetch(`${GEMINI_ENDPOINT_BASE}/${model}:generateContent?key=${encodeURIComponent(state.settings.apiKey)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal
        });

        if (!response.ok) {
          lastError = new Error(`Gemini ${model} failed with status ${response.status}`);
          globalThis.clearTimeout(timeoutId);
          if ([400, 401, 403, 404].includes(response.status)) {
            continue;
          }

          throw lastError;
        }

        const data = await response.json();
        globalThis.clearTimeout(timeoutId);
        return data?.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('\n\n').trim();
      } catch (error) {
        globalThis.clearTimeout(timeoutId);
        lastError = error;
      }
    }

    throw lastError || new Error('Gemini request failed for all fallback models');
  }

  async function getGeminiModelCandidates() {
    const models = [...GEMINI_PREFERRED_MODELS];

    try {
      const response = await fetch(`${GEMINI_ENDPOINT_BASE}?key=${encodeURIComponent(state.settings.apiKey)}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });

      if (response.ok) {
        const data = await response.json();
        const discoveredModels = Array.isArray(data?.models)
          ? data.models
              .filter((model) => Array.isArray(model.supportedGenerationMethods) && model.supportedGenerationMethods.includes('generateContent'))
              .map((model) => (model.name || '').split('/').pop())
              .filter(Boolean)
          : [];

        discoveredModels.forEach((model) => models.push(model));
      }
    } catch (error) {
      lastKnownGeminiDiscoveryError(error);
    }

    return [...new Set(models)];
  }

  function lastKnownGeminiDiscoveryError(error) {
    if (error && typeof console !== 'undefined' && typeof console.debug === 'function') {
      console.debug('Gemini model discovery failed, using preferred fallbacks.', error);
    }
  }

  function respondWithAssistant(content) {
    state.chat.push({ role: 'assistant', content, time: formatTime() });
    persistState();
    renderChat();
    toggleTyping(false);
    setSendButtonState(false);
    state.busy = false;
    maybeSpeak(content);
  }

  function queueAssistantMessage(content) {
    state.chat.push({ role: 'assistant', content, time: formatTime() });
    persistState();
    renderChat();
    maybeSpeak(content);
  }

  function createFallbackReply(text, networkIssue = false) {
    const normalized = text.toLowerCase();

    if (/(document|id|proof|paperwork)/.test(normalized)) {
      return 'Use your official election website to confirm required documents. Often the basics are a photo ID and sometimes proof of address, but the exact list depends on your local rules.';
    }

    if (/(timeline|when|phases)/.test(normalized)) {
      return 'The usual flow is registration, campaigning, voting day, and results. Open the timeline section to explore each phase visually.';
    }

    if (networkIssue) {
      if (globalThis.location?.protocol === 'file:') {
        return 'Gemini did not answer from this file:// page. If your key is restricted by browser origin rules, open VoteWise through a local server like Live Server or http://localhost, then try AI Settings again. Until then, verify the official election authority, check eligibility, confirm documents, and review your polling place before voting day.';
      }

      return 'I could not reach Gemini just now, so here is a safe fallback: verify the official election authority, check eligibility, confirm documents, and review your polling place before voting day.';
    }

    return 'A simple way to think about it is: check eligibility, register if needed, verify your polling details, and bring the right documents on voting day.';
  }

  function handleQuickPromptClick(key) {
    const promptMap = {
      eligibility: 'Am I eligible to vote and what rules should I check?',
      documents: 'What documents do I need to vote?',
      timeline: 'How do elections work from start to finish?',
      'vote-day': 'When should I vote and what should I do on voting day?',
      counting: 'How are votes counted and when do results appear?'
    };

    state.quickActionCount += 1;
    persistState();
    sendChatMessage(promptMap[key] || 'Tell me how to vote in simple steps.');
  }

  function handleGlobalClick(event) {
    const promptCard = event.target.closest('[data-prompt]');
    if (promptCard) {
      handleQuickPromptClick(promptCard.dataset.prompt);
      return;
    }

    const timelineCard = event.target.closest('[data-timeline-index]');
    if (timelineCard) {
      state.timelineIndex = Number(timelineCard.dataset.timelineIndex);
      renderTimeline();
      persistState();
      return;
    }

    const guideCard = event.target.closest('[data-guide-index]');
    if (guideCard) {
      state.guideIndex = Number(guideCard.dataset.guideIndex);
      renderGuide();
      persistState();
    }
  }

  function handleAnchorNavigation(event) {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) {
      return;
    }

    const targetId = anchor.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: state.settings.reducedMotion ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${targetId}`);
  }

  function handleGlobalKeydown(event) {
    if (event.key === 'Escape' && els.settingsDialog.open) {
      els.settingsDialog.close();
    }
  }

  function changeGuideStep(delta) {
    state.guideIndex = clamp(state.guideIndex + delta, 0, DATA.guideSteps.length - 1);
    renderGuide();
    persistState();
  }

  function nextQuizQuestion() {
    state.quizIndex = state.quizIndex >= DATA.quizQuestions.length - 1 ? 0 : state.quizIndex + 1;
    state.quizAnswered = false;
    renderQuiz();
    persistState();
  }

  function resetQuiz() {
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    renderQuiz();
    persistState();
  }

  function handleQuizAnswer(index, feedbackElement) {
    if (state.quizAnswered) {
      return;
    }

    const question = DATA.quizQuestions[state.quizIndex];
    state.quizAnswered = true;

    if (index === question.answer) {
      state.quizScore += 1;
      feedbackElement.textContent = `Correct. ${question.explanation}`;
    } else {
      feedbackElement.textContent = `Not quite. ${question.explanation}`;
    }

    persistState();
    renderQuiz();
  }

  function openSettings() {
    if (typeof els.settingsDialog.showModal === 'function') {
      els.settingsDialog.showModal();
    } else {
      els.settingsDialog.setAttribute('open', 'open');
    }
    renderSettingsInputs();
  }

  function saveSettingsFromDialog(event) {
    event.preventDefault();
    state.settings.apiKey = els.apiKeyInput.value.trim();
    state.settings.language = els.languageInput.value;
    state.profile.language = els.languageInput.value;
    persistState();
    applyTheme();
    renderSettingsInputs();
    renderOnboarding();
    queueAssistantMessage('Settings saved. A free Google AI Studio Gemini key is supported. VoteWise will try compatible Gemini models before falling back safely.');
    els.settingsDialog.close();
  }

  function toggleTheme() {
    state.settings.theme = state.settings.theme === 'light' ? 'dark' : 'light';
    applyTheme();
    renderSettingsInputs();
    persistState();
  }

  function toggleVoiceNarration() {
    state.settings.voiceNarration = !state.settings.voiceNarration;
    updateToggleButton(els.voiceNarrationToggle, state.settings.voiceNarration);
    updateToggleButton(els.voiceToggle, state.settings.voiceNarration);
    persistState();
  }

  function toggleReducedMotion() {
    state.settings.reducedMotion = !state.settings.reducedMotion;
    updateToggleButton(els.reducedMotionToggle, state.settings.reducedMotion);
    document.body.dataset.motion = state.settings.reducedMotion ? 'reduced' : 'normal';
    persistState();
  }

  function applyTheme() {
    document.body.dataset.theme = state.settings.theme || 'dark';
    els.themeToggle.textContent = state.settings.theme === 'light' ? 'Dark' : 'Light';
    updateToggleButton(els.themeToggle, state.settings.theme === 'light');
  }

  function startDemoTour() {
    scrollToSection('assistant');
    queueAssistantMessage('Demo mode: try a quick prompt, open the timeline, and use the guide steps to see how the platform works.');
  }

  function clearSavedData() {
    sessionStorage.removeItem(STORAGE_KEYS.session);
    localStorage.removeItem(STORAGE_KEYS.settings);
    mergeState(state, clone(DEFAULT_STATE));
    state.chat = [];
    state.onboardingComplete = false;
    state.timelineIndex = 0;
    state.guideIndex = 0;
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    state.searchQuery = '';
    els.knowledgeSearch.value = '';
    renderAll();
    ensureGreeting();
  }

  function resetConversation() {
    state.chat = [];
    state.quickActionCount = 0;
    persistState();
    renderChat();
    ensureGreeting();
  }

  function ensureGreeting() {
    if (state.chat.length) {
      return;
    }

    const greeting = state.onboardingComplete
      ? `Welcome back. I have your profile for ${state.profile.country || 'your region'} and can help with eligibility, documents, timelines, and voting steps.`
      : 'Welcome to VoteWise AI. Complete the onboarding or start with a quick prompt to get a beginner-friendly civic explanation.';

    state.chat.push({ role: 'assistant', content: greeting, time: formatTime() });
    persistState();
    renderChat();
  }

  function initMotion() {
    if (state.settings.reducedMotion || document.body.dataset.motion === 'reduced') {
      return;
    }

    const isCoarsePointer = globalThis.matchMedia?.('(pointer: coarse)').matches ?? false;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.16 });

    document.querySelectorAll('.reveal-on-load').forEach((element) => observer.observe(element));

    if (isCoarsePointer) {
      els.cursorGlow.style.display = 'none';
      return;
    }

    document.addEventListener('pointermove', (event) => {
      els.cursorGlow.style.left = `${event.clientX}px`;
      els.cursorGlow.style.top = `${event.clientY}px`;
    });

    const sections = document.querySelectorAll('.section-card, .panel, .topbar');
    sections.forEach((element) => {
      element.addEventListener('pointermove', (event) => {
        const bounds = element.getBoundingClientRect();
        const offsetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
        const offsetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 8;
        element.style.setProperty('--tilt-x', `${offsetX}px`);
        element.style.setProperty('--tilt-y', `${offsetY}px`);
      });
    });
  }

  function initGsapIntro() {
    if (state.settings.reducedMotion || globalThis.gsap === undefined) {
      return;
    }

    const intro = globalThis.gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro
      .from('.topbar', { opacity: 0, y: -18, duration: 0.6 })
      .from('.hero-copy > *', { opacity: 0, y: 24, stagger: 0.08, duration: 0.65 }, '-=0.2')
      .from('.hero-visual .floating-card', { opacity: 0, scale: 0.92, stagger: 0.12, duration: 0.55 }, '-=0.35')
      .from('.control-strip, .panel', { opacity: 0, y: 24, stagger: 0.1, duration: 0.45 }, '-=0.15');
  }

  function revealSections() {
    requestAnimationFrame(() => {
      document.querySelectorAll('.reveal-on-load').forEach((element) => {
        element.classList.add('is-visible');
        element.style.opacity = '1';
        element.style.transform = 'none';
      });
    });
  }

  function syncInitialScroll() {
    requestAnimationFrame(() => {
      if (location.hash) {
        const target = document.querySelector(location.hash);
        if (target) {
          target.scrollIntoView({ behavior: state.settings.reducedMotion ? 'auto' : 'smooth', block: 'start' });
          return;
        }
      }

      globalThis.scrollTo({ top: 0, behavior: 'auto' });
    });
  }

  function animateCounters(scope) {
    const counters = scope.querySelectorAll('.count-up');
    counters.forEach((counter) => {
      const target = Number(counter.dataset.target || 0);
      const prefix = counter.dataset.prefix || '';
      let start = 0;
      const duration = 900;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.round(start + (target - start) * progress);
        counter.textContent = `${prefix}${value}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }

      requestAnimationFrame(tick);
    });
  }

  function toggleTyping(visible) {
    els.typingIndicator.classList.toggle('hidden', !visible);
  }

  function setSendButtonState(isBusy) {
    els.sendButton.disabled = isBusy;
    els.sendButton.textContent = isBusy ? 'Sending...' : 'Send';
  }

  function maybeSpeak(text) {
    if (!state.settings.voiceNarration || !('speechSynthesis' in globalThis)) {
      return;
    }

    globalThis.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(stripMarkdown(text));
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.lang = languageToLocale(state.settings.language || state.profile.language || 'English');
    globalThis.speechSynthesis.speak(utterance);
  }

  function startSpeechInput() {
    const Recognition = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
    if (!Recognition) {
      queueAssistantMessage('Speech recognition is not available in this browser. You can still type your question in the chat box.');
      return;
    }

    const recognition = new Recognition();
    recognition.lang = languageToLocale(state.settings.language || state.profile.language || 'English');
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        els.messageInput.value = transcript;
        sendChatMessage(transcript);
      }
    };

    recognition.onerror = () => {
      queueAssistantMessage('I could not start the microphone. Please check browser permissions and try again.');
    };

    recognition.start();
  }

  function scrollToSection(id) {
    const element = document.getElementById(id);
    if (!element) {
      return;
    }

    element.scrollIntoView({ behavior: state.settings.reducedMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function scrollChatToBottom() {
    requestAnimationFrame(() => {
      els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
    });
  }

  function renderProfileSummary() {
    els.profileSummary.innerHTML = buildProfileSummary();
  }

  function persistState() {
    sessionStorage.setItem(STORAGE_KEYS.session, JSON.stringify({
      profile: state.profile,
      onboardingStep: state.onboardingStep,
      onboardingComplete: state.onboardingComplete,
      timelineIndex: state.timelineIndex,
      guideIndex: state.guideIndex,
      quizIndex: state.quizIndex,
      quizScore: state.quizScore,
      quizAnswered: state.quizAnswered,
      quickActionCount: state.quickActionCount,
      searchQuery: state.searchQuery,
      chat: state.chat
    }));

    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(state.settings));
  }

  function mergeState(target, source) {
    Object.keys(source || {}).forEach((key) => {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        if (!target[key] || typeof target[key] !== 'object') {
          target[key] = {};
        }
        mergeState(target[key], source[key]);
        return;
      }
      target[key] = source[key];
    });
    return target;
  }

  function clone(value) {
    return structuredClone(value);
  }

  function safeParse(value, fallback) {
    try {
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  }

  function escapeHTML(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function markdownToHTML(value) {
    const source = String(value || '');
    const segments = source.split(/```([\s\S]*?)```/g);

    return segments.map((segment, index) => {
      if (index % 2 === 1) {
        return `<pre><code>${escapeHTML(segment.trim())}</code></pre>`;
      }

      const lines = escapeHTML(segment)
        .replaceAll(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replaceAll(/`([^`]+)`/g, '<code>$1</code>')
        .split('\n');

      const blocks = [];
      let listItems = [];

      const flushList = () => {
        if (listItems.length) {
          blocks.push(`<ul>${listItems.join('')}</ul>`);
          listItems = [];
        }
      };

      lines.forEach((line) => {
        const trimmed = line.trim();
        if (!trimmed) {
          flushList();
          return;
        }

        if (/^[-*] /.test(trimmed)) {
          listItems.push(`<li>${trimmed.replace(/^[-*] /, '')}</li>`);
          return;
        }

        flushList();
        blocks.push(`<p>${trimmed}</p>`);
      });

      flushList();
      return blocks.join('');
    }).join('');
  }

  function stripMarkdown(value) {
    return String(value || '')
      .replaceAll(/```[\s\S]*?```/g, ' ')
      .replaceAll(/\*\*(.+?)\*\*/g, '$1')
      .replaceAll(/`([^`]+)`/g, '$1')
      .replaceAll(/\n+/g, ' ')
      .trim();
  }

  function formatTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function languageToLocale(language) {
    const map = {
      English: 'en-US',
      Spanish: 'es-ES',
      French: 'fr-FR',
      Hindi: 'hi-IN',
      Arabic: 'ar-SA',
      Portuguese: 'pt-BR'
    };

    return map[language] || 'en-US';
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }
})();
