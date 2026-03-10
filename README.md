# ChainLearn — Blockchain Education Hub
## Frontend Website Prototype

A responsive, multi-page Bootstrap 5 website for blockchain e-learning.

---

## Project Structure

```
chainlearn/
├── index.html          ← Homepage (Hero, Stats, Features, Career Preview)
├── resources.html      ← Full resource library with tabbed categories
├── roadmaps.html       ← 3 career roadmaps (Developer, Security, Business)
├── contact.html        ← Contact form with validation + FAQ
├── css/
│   └── style.css       ← Custom dark cyberpunk theme
├── js/
│   └── main.js         ← Chatbot, form validation, animations
└── images/
    ├── hero-network.svg     ← Blockchain network graphic
    ├── roadmap-banner.svg   ← Roadmap illustration
    └── resources-grid.svg   ← Resources overview graphic
```

---

## Features Implemented

### Pages (4)
- **index.html** — Hero, animated stats counter, feature cards, resource preview, CTA
- **resources.html** — Tabbed library: Courses, YouTube, Docs, Security, GitHub, Articles
- **roadmaps.html** — 3 career paths with step-by-step roadmaps and salary data
- **contact.html** — Validated contact form + social links + FAQ

### Layout Components
- ✅ Sticky Navbar with active link highlighting
- ✅ Hero Section with animated text
- ✅ Stats Bar with animated counters
- ✅ Sidebar with quick links and career paths
- ✅ Card Grid sections
- ✅ Tab-based content sections
- ✅ 4-column Footer
- ✅ Breadcrumb navigation

### Functionality
- ✅ **Contact Form** with HTML5 + JS validation (Name, Email, Subject, Message)
- ✅ **ChainBot** — rule-based chatbot with 20 topic patterns
- ✅ **Responsive** — Mobile-first Bootstrap 5 grid
- ✅ **Scroll animations** — IntersectionObserver fade-in
- ✅ **Counter animation** — Stats bar numbers animate on scroll

### Resource Links (50+)
- Cyfrin Updraft, Alchemy University, CryptoZombies
- Patrick Collins YouTube, Finematics, Dapp University
- Solidity Docs, OpenZeppelin, Foundry Book, Ethers.js
- Ethernaut CTF, Damn Vulnerable DeFi, Code4rena, Sherlock, Immunefi
- OpenZeppelin GitHub, Foundry GitHub, Scaffold-ETH
- Bankless, Mirror.xyz, Paradigm Research

---

## Deployment on XAMPP

### Step 1: Install XAMPP
Download from: https://www.apachefriends.org/

### Step 2: Copy Project Files
Copy the entire `chainlearn/` folder to:
- **Windows:** `C:\xampp\htdocs\chainlearn\`
- **Mac/Linux:** `/Applications/XAMPP/htdocs/chainlearn/`

### Step 3: Start Apache
Open XAMPP Control Panel → Click **Start** next to Apache

### Step 4: Open in Browser
Navigate to: `http://localhost/chainlearn/`

---

## Technologies Used

| Technology | Version | Purpose |
|---|---|---|
| Bootstrap 5 | 5.3.3 CDN | CSS framework, grid, components |
| Bootstrap Icons | 1.11.3 CDN | Icon set |
| Google Fonts | CDN | Exo 2, Rajdhani, Share Tech Mono |
| Vanilla JavaScript | ES6+ | Chatbot, form validation, animations |

---

## Design Theme
- **Aesthetic:** Dark cyberpunk / blockchain terminal
- **Colors:** Deep navy background, cyan accent, green highlights
- **Typography:** Exo 2 (body), Rajdhani (headings), Share Tech Mono (code/brand)
- **Effects:** CSS grid overlay, glowing borders, fade-in animations

---

*Prototype for client presentation — ChainLearn E-Learning Platform*
