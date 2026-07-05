# SmartRent AI 🏠

> An autonomous multi-agent rental house hunting assistant for India — built with Google Gemini AI and Antigravity IDE.

![SmartRent AI](https://img.shields.io/badge/AI-Gemini%202.0%20Flash-blue) ![Track](https://img.shields.io/badge/Track-Concierge%20Agents-green) ![Course](https://img.shields.io/badge/Kaggle-5%20Day%20AI%20Agents-orange)

---

## 🎯 What it does

SmartRent AI is a conversational rental hunting agent that understands plain English queries, filters 45 Indian rental listings, detects scams, compares properties, calculates true monthly costs, and drafts negotiation messages — all in one chat interface.

**Just type:** *"Find veg-friendly 2BHK under ₹20,000 in Bangalore with car parking"*

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔍 Natural Language Search | Find listings using plain English — no forms or dropdowns |
| ⚠️ Scam Detection | Flags fraudulent listings with detailed red flag explanations |
| 📊 Property Comparison | Side-by-side comparison of shortlisted properties |
| 💰 True Cost Calculator | Rent + maintenance + utilities = real monthly outflow |
| ✉️ Negotiation Drafter | Generates professional messages to landlords |
| 🔖 Shortlist | Bookmark favourite listings and compare them |

---

## 🏙️ Dataset

45 realistic Indian rental listings across:
- **Bangalore** — Koramangala, HSR Layout, Indiranagar, Whitefield, JP Nagar
- **Hyderabad** — Banjara Hills, Hitech City, Kondapur, Gachibowli, Jubilee Hills
- **Pune** — Wakad, Kothrud, Hinjewadi, Viman Nagar, Baner
- **Mumbai** — Andheri, Powai, Malad, Thane, Kharghar
- **Delhi** — Dwarka, Rohini, Saket, Hauz Khas, Vasant Kunj

Each listing includes: rent, deposit, BHK, sqft, furnishing, electricity bill payer, water bill payer, parking, WiFi, food preference (veg/non-veg), tenant preference, maintenance charges, amenities, owner type.

**3 scam listings** included with realistic fraud patterns for scam detection demo.

---

## 🏗️ Architecture

```
User (Natural Language)
        │
        ▼
SmartRent Orchestrator (Gemini 2.0 Flash)
        │
┌───────┼────────────────┐
▼       ▼                ▼
Search  Scam Detection   Comparison
Agent   Agent            & Cost Agent
        │
        ▼
   Negotiation Agent
```

### Multi-Agent System
- **Search Agent** — filters dataset based on user preferences
- **Scam Detection Agent** — analyzes 8 red flag patterns per listing
- **Comparison Agent** — ranks properties by value for money
- **Cost Analysis Agent** — calculates true monthly outflow
- **Negotiation Agent** — drafts professional landlord messages

---

## 🛠️ Tech Stack

- **AI:** Google Gemini 2.0 Flash API (free tier)
- **Frontend:** React.js + Framer Motion + Tailwind CSS
- **Vibe Coding:** Antigravity IDE
- **Dataset:** Custom JSON (45 listings, 20+ fields each)

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+
- Free Google Gemini API key from [aistudio.google.com](https://aistudio.google.com)

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/smartrent-ai-agent.git
cd smartrent-ai-agent

# Install dependencies
npm install

# Add your Gemini API key
# Open src/smartrent-agent.jsx
# Find line: const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY_HERE";
# Replace with your actual key

# Run locally
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 💬 Example Queries

Try these in the chat:

```
"Find 2BHK under ₹20,000 in Bangalore with car parking"
"Show veg-only flats in Pune under ₹15k"
"Which listings are scams? Explain why"
"Compare listing #1 and #5"
"Find the best value studio for a bachelor in Hyderabad"
"Draft a negotiation message for listing #12"
"Show family-friendly flats where owner pays electricity"
```

---

## 🔒 Security Features

- Scam detection as a primary feature (not afterthought)
- 8 red flag patterns analyzed per listing
- No API keys in public code
- No user data collected or stored
- No login required

---

## 📋 Course Concepts Demonstrated

| Day | Concept | Implementation |
|---|---|---|
| Day 1 | Vibe Coding | Built with Antigravity IDE |
| Day 2 | Tool Use | Dataset + Gemini API as tools |
| Day 3 | Agent Skills | 5 specialized sub-agents |
| Day 4 | Security | Scam detection agent |
| Day 5 | Production Ready | Clean architecture + docs |

---

## 🏆 Submission

- **Track:** Concierge Agents
- **Course:** 5-Day AI Agents: Intensive Vibe Coding Course with Google × Kaggle 2026

---

## 👩‍💻 Author

**Abhilasha Hubballi**
Built as capstone project for Google × Kaggle 5-Day AI Agents Intensive Course, 2026.
