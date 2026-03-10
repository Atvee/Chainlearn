/* ===== ChainLearn – main.js ===== */

// ── CHATBOT ──────────────────────────────────────────────────
const chatKB = [
  {
    patterns: ["hello", "hi", "hey", "greetings", "start"],
    response: "👋 Hey! I'm ChainBot, your blockchain learning guide. Ask me about learning paths, resources, or job roles!"
  },
  {
    patterns: ["learn", "start learning", "begin", "how to start", "beginner"],
    response: "🚀 Start here:\n1. Solidity basics → CryptoZombies\n2. Full courses → Cyfrin Updraft\n3. Practical skills → Alchemy University\nWhich interests you most?"
  },
  {
    patterns: ["solidity", "smart contract", "smart contracts"],
    response: "📜 For Solidity:\n• CryptoZombies – gamified intro\n• Cyfrin Updraft – free full course\n• Patrick Collins on YouTube\n• Solidity docs: docs.soliditylang.org"
  },
  {
    patterns: ["blockchain developer", "developer roadmap", "dev path", "developer"],
    response: "💻 Blockchain Dev Path:\n1. Learn Solidity/Rust\n2. Hardhat / Foundry tooling\n3. DeFi protocols\n4. Full-stack dApps\nCheck our Roadmaps page!"
  },
  {
    patterns: ["security", "audit", "smart contract security", "security researcher"],
    response: "🔐 Security Researcher Path:\n1. Solidity mastery first\n2. Cyfrin security course\n3. CTF challenges (Ethernaut)\n4. Code4rena / Sherlock for auditing\nSee full roadmap in our Roadmaps page!"
  },
  {
    patterns: ["business", "business developer", "web3 business", "non-technical"],
    response: "📊 Business Developer Path:\n1. Blockchain fundamentals\n2. Web3 business models & tokenomics\n3. DAO governance\n4. DeFi ecosystem knowledge\nPerfect for non-coders!"
  },
  {
    patterns: ["cyfrin", "updraft", "cyfrin updraft"],
    response: "⭐ Cyfrin Updraft is one of the BEST free blockchain courses available! Covers Solidity, security auditing, DeFi, and advanced smart contracts. Visit: updraft.cyfrin.io"
  },
  {
    patterns: ["alchemy", "alchemy university"],
    response: "🎓 Alchemy University offers free courses on Ethereum, Solidity, and building dApps. Great hands-on labs. Visit: university.alchemy.com"
  },
  {
    patterns: ["cryptozombies", "crypto zombies"],
    response: "🧟 CryptoZombies is a fun, gamified way to learn Solidity! Perfect for beginners. Visit: cryptozombies.io"
  },
  {
    patterns: ["ethereum", "eth"],
    response: "💎 Ethereum is the leading smart contract platform. Core resources:\n• ethereum.org/learn\n• EVM Deep Dives\n• Ethereum Yellow Paper\n• Patrick Collins' YouTube"
  },
  {
    patterns: ["free", "free resources", "free courses"],
    response: "🆓 Top FREE resources:\n• Cyfrin Updraft\n• Alchemy University\n• CryptoZombies\n• Patrick Collins YouTube\n• ethereum.org/learn\n• Buildspace (now Nights & Weekends)"
  },
  {
    patterns: ["job", "career", "salary", "work"],
    response: "💼 Blockchain careers are booming! Common roles:\n• Blockchain Developer (₹15–60 LPA)\n• Security Researcher (₹20–80 LPA)\n• Business Developer (₹10–40 LPA)\nSee our Roadmaps page for details!"
  },
  {
    patterns: ["roadmap", "path", "guide"],
    response: "🗺️ We have detailed roadmaps for:\n• Blockchain Developer\n• Security Researcher\n• Business Developer\nHead to our Roadmaps page to explore!"
  },
  {
    patterns: ["defi", "decentralized finance"],
    response: "🏦 For DeFi learning:\n• DeFi Llama (stats)\n• Uniswap Docs\n• Aave & Compound docs\n• Cyfrin DeFi course\n• Finematics YouTube channel"
  },
  {
    patterns: ["nft", "nfts"],
    response: "🎨 NFT Development Resources:\n• OpenZeppelin ERC-721 docs\n• Buildspace NFT course\n• Alchemy NFT tutorial\n• OpenSea developer platform"
  },
  {
    patterns: ["youtube", "videos", "video"],
    response: "📺 Top YouTube channels:\n• Patrick Collins\n• Finematics\n• WhiteboardCrypto\n• Dapp University\n• Smart Contract Programmer"
  },
  {
    patterns: ["github", "code", "open source"],
    response: "💻 Great GitHub repos:\n• OpenZeppelin Contracts\n• Foundry (Cyfrin)\n• Hardhat\n• Ethers.js\n• Chainlink contracts"
  },
  {
    patterns: ["contact", "help", "support", "reach"],
    response: "📬 Reach us via the Contact form on our website. We're happy to help with learning path guidance, resource recommendations, or partnerships!"
  },
  {
    patterns: ["thank", "thanks", "bye", "goodbye"],
    response: "🙏 Happy learning! The blockchain ecosystem needs passionate builders. Visit our Roadmaps page anytime. Gm & WAGMI! 🚀"
  }
];

function getBotResponse(userInput) {
  const input = userInput.toLowerCase().trim();
  for (const entry of chatKB) {
    if (entry.patterns.some(p => input.includes(p))) {
      return entry.response;
    }
  }
  return "🤔 I'm not sure about that yet! Try asking about:\n• 'start learning'\n• 'developer roadmap'\n• 'security researcher'\n• 'free resources'\n• 'job careers'";
}

function appendMessage(text, type) {
  const msgs = document.getElementById('chat-messages');
  if (!msgs) return;
  const div = document.createElement('div');
  div.className = type === 'bot' ? 'msg-bot' : 'msg-user';
  // Convert newlines to <br>
  div.innerHTML = text.replace(/\n/g, '<br>');
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function sendChat() {
  const input = document.getElementById('chat-input');
  if (!input) return;
  const val = input.value.trim();
  if (!val) return;
  appendMessage(val, 'user');
  input.value = '';
  setTimeout(() => appendMessage(getBotResponse(val), 'bot'), 400);
}

// ── FORM VALIDATION ──────────────────────────────────────────
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    const fields = ['name', 'email', 'subject', 'message'];
    fields.forEach(f => {
      const el = document.getElementById(f);
      const err = document.getElementById(f + 'Error');
      if (!el) return;
      el.classList.remove('is-invalid', 'is-valid');
      if (!el.value.trim()) {
        el.classList.add('is-invalid');
        if (err) err.textContent = 'This field is required.';
        valid = false;
      } else if (f === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())) {
        el.classList.add('is-invalid');
        if (err) err.textContent = 'Enter a valid email address.';
        valid = false;
      } else {
        el.classList.add('is-valid');
      }
    });

    if (valid) {
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.textContent = '✓ Message Sent!';
        btn.classList.add('btn-success-custom');
        btn.disabled = true;
      }
      const successMsg = document.getElementById('formSuccess');
      if (successMsg) successMsg.style.display = 'block';
      setTimeout(() => form.reset(), 2000);
    }
  });

  // Live validation clear
  form.querySelectorAll('input, textarea, select').forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('is-invalid');
    });
  });
}

// ── SCROLL ANIMATIONS ────────────────────────────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-fade-up').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });
}

// ── NAVBAR SCROLL ────────────────────────────────────────────
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });

  // Set active link
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ── COUNTER ANIMATION ────────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-number[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = Math.ceil(target / 60);
    const interval = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(interval); }
      el.textContent = current.toLocaleString() + suffix;
    }, 25);
  });
}

// ── CHATBOT TOGGLE ────────────────────────────────────────────
function initChatbot() {
  const btn = document.getElementById('chat-toggle-btn');
  const box = document.getElementById('chat-box');
  if (!btn || !box) return;
  btn.addEventListener('click', () => {
    box.classList.toggle('open');
    if (box.classList.contains('open') && box.querySelector('#chat-messages').children.length === 0) {
      appendMessage("👋 Hi! I'm ChainBot. Ask me anything about blockchain learning, resources, or career paths!", 'bot');
    }
  });

  const sendBtn = document.getElementById('chat-send');
  if (sendBtn) sendBtn.addEventListener('click', sendChat);

  const inputEl = document.getElementById('chat-input');
  if (inputEl) {
    inputEl.addEventListener('keypress', e => {
      if (e.key === 'Enter') sendChat();
    });
  }
}

// ── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollAnimations();
  initContactForm();
  initChatbot();

  // Trigger counters when stats bar visible
  const statsBar = document.querySelector('.stats-bar');
  if (statsBar) {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { animateCounters(); obs.disconnect(); }
    }, { threshold: 0.3 });
    obs.observe(statsBar);
  }
});
