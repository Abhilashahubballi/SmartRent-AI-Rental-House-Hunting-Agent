# SmartRent AI — Intelligent Rental House Hunting Agent

## Subtitle
An autonomous multi-agent system that searches, filters, compares, and scam-detects Indian rental listings using natural language — built with Gemini AI and vibe-coded using Antigravity IDE.

---

## 1. Problem Statement

Finding a rental home in India is frustrating, time-consuming, and risky. Tenants face:

- **Information overload** — hundreds of listings with inconsistent details
- **Hidden costs** — electricity, water, maintenance charges buried in descriptions
- **Rental scams** — fake listings that steal deposits from unsuspecting tenants
- **Preference mismatch** — veg/non-veg restrictions, bachelor vs family preferences, parking requirements that are hard to filter manually
- **Negotiation anxiety** — most tenants don't know how to professionally negotiate rent

In India specifically, rental scams are rampant. Common tactics include owners claiming to be abroad, requesting wire transfers without inspection, and listing premium properties at suspiciously low rents. Existing platforms like MagicBricks and 99acres list these fraudulent properties without flagging them. Tenants — especially students and young professionals relocating to new cities — lose thousands of rupees to these scams every year.

**SmartRent AI solves this.** Instead of manually scrolling through listings and googling "how to spot rental scams," a tenant simply types what they need in plain English and gets instant, intelligent, scam-aware results.

---

## 2. Why Agents? Why Not Just a Search Filter?

Traditional search filters are static. They require the user to know exactly what parameters to set. They can't:

- Understand intent ("I want something budget-friendly but not too far from an IT park")
- Reason about value ("which listing gives me the most space per rupee?")
- Detect scams by analyzing listing language patterns
- Draft a professional negotiation message tailored to a specific landlord
- Calculate true total monthly cost across different billing structures

An AI agent can do all of this in a single conversational turn. The agent doesn't just retrieve — it **reasons**, **recommends**, and **acts**.

SmartRent AI uses a multi-agent architecture where specialized sub-agents handle distinct responsibilities, coordinating to give the user a complete, trustworthy answer.

---

## 3. Solution Overview

SmartRent AI is a conversational rental hunting agent with 5 core capabilities:

### 3.1 Natural Language Search & Filtering
Users describe what they want in plain English:
> "Find veg-friendly 2BHK under ₹20,000 in Bangalore with car parking"

The agent parses intent, applies filters across the dataset, and returns ranked results — no dropdowns, no form fields.

### 3.2 Scam Detection Agent
Every listing is analyzed for red flags:
- Rent suspiciously below market rate for the area
- Owner claims to be abroad
- Requests advance payment without physical inspection
- Wire transfer or WhatsApp-only contact
- Urgency pressure tactics ("book immediately")
- Emotional manipulation (religious language to build trust)

Scam listings are flagged with ⚠️ SCAM ALERT and a detailed breakdown of each red flag.

### 3.3 Comparison Agent
Users can ask the agent to compare multiple listings side by side:
> "Compare listing #1 and #5"

The agent evaluates rent, deposit, sqft, furnishing, amenities, utilities, and value-for-money score.

### 3.4 Cost Analysis Agent
True monthly cost = rent + maintenance + electricity (if tenant pays) + water (if tenant pays)

The agent calculates and presents the real monthly outflow, not just the headline rent figure — a detail most platforms hide.

### 3.5 Negotiation Agent
The agent drafts professional, ready-to-send messages to landlords:
> "Draft a negotiation message for listing #12"

The message is tailored to the property, the rent amount, and the locality — ready to send via WhatsApp or email.

---

## 4. Architecture

```
User (Natural Language Input)
         │
         ▼
  SmartRent AI Orchestrator
  (Gemini 2.0 Flash)
         │
  ┌──────┼──────────────────┐
  ▼      ▼                  ▼
Search  Scam             Comparison
Agent   Detection Agent  & Cost Agent
  │      │                  │
  ▼      ▼                  ▼
Filter  Red Flag          Side-by-side
Dataset Analysis          Ranking
  │      │                  │
  └──────┴──────────────────┘
                │
                ▼
       Negotiation Agent
       (Draft Messages)
                │
                ▼
        Final Response
        to User
```

### Dataset
45 realistic Indian rental listings across 5 cities:
- Bangalore, Hyderabad, Pune, Mumbai, Delhi
- Fields: rent, deposit, BHK, sqft, furnishing, electricity bill payer, water bill payer, parking, WiFi, food preference (veg/non-veg), tenant preference (bachelor/family/any), maintenance charges, owner type, amenities, contact details
- 3 scam listings included with realistic fraud patterns

### Tech Stack
| Component | Technology |
|---|---|
| AI Brain | Google Gemini 2.0 Flash API |
| Frontend | React.js with Framer Motion |
| Styling | Tailwind CSS + Glassmorphism |
| Vibe Coding IDE | Antigravity IDE |
| Dataset | Custom JSON (45 listings) |
| Deployment | GitHub Pages / Cloud Run ready |

---

## 5. Agent Technologies Used

### ✅ Multi-Agent System
SmartRent AI uses 5 specialized agents coordinated by a central orchestrator:
- **Inbox/Search Agent** — filters dataset based on user query
- **Scam Detection Agent** — analyzes listing patterns for fraud signals
- **Comparison Agent** — ranks and compares shortlisted properties
- **Cost Analysis Agent** — calculates true monthly outflow
- **Negotiation Agent** — drafts landlord communication

### ✅ Natural Language as Primary Interface (Vibe Coding)
The entire user interaction is conversational. No forms, no dropdowns. The agent understands:
- Budget constraints ("under ₹15k")
- Location preferences ("near IT park")
- Lifestyle requirements ("veg only", "need parking")
- Complex queries ("best value 2BHK for a bachelor in Hyderabad")

### ✅ Security Features
- Scam detection as a first-class feature (not an afterthought)
- All scam listings flagged before user can contact fraudulent landlord
- Red flag explanations educate users to recognize scams independently
- No API keys stored in frontend code (environment variables used)
- No user data collected or stored

### ✅ Tool Use
- Dataset as a structured knowledge base (tool: read and filter listings)
- Negotiation message generation (tool: draft communication)
- Cost calculation (tool: arithmetic reasoning over structured data)

### ✅ Vibe Coded with Antigravity IDE
The entire project was scaffolded and built using Antigravity IDE's natural language interface. Key prompts used:
- "Set up a React project with Vite, Framer Motion and Tailwind CSS"
- "Add glassmorphism card design with animated scam alerts"
- "Create a shortlist tab with compare and draft message buttons"

---

## 6. The Build Journey

### Day 1 — Problem Definition
Identified the Indian rental market as an underserved space with unique requirements (veg/non-veg filters, owner vs tenant electricity, broker vs direct owner) not addressed by international tools.

### Day 2 — Dataset Design
Created 45 realistic listings across 5 Indian cities with 20+ fields per listing. Deliberately included 3 scam listings with authentic fraud patterns observed in real Indian rental scams.

### Day 3 — Agent Architecture
Designed the multi-agent system with a central orchestrator (Gemini 2.0 Flash) coordinating 5 specialized sub-agents. Each agent has a clear responsibility and boundary.

### Day 4 — Security Layer
Built the scam detection agent as a priority feature. Defined 8 red flag patterns based on real Indian rental fraud cases. Every listing is scanned before being presented to the user.

### Day 5 — UI & Vibe Coding
Used Antigravity IDE to build the glassmorphism React UI with animations, 3D card effects, and smooth transitions. Deployed using natural language prompts — true vibe coding in action.

---

## 7. Key Course Concepts Demonstrated

| Course Day | Concept | How Demonstrated |
|---|---|---|
| Day 1 | Vibe Coding & Agent thinking | Antigravity IDE used for all scaffolding |
| Day 2 | Tool use & Interoperability | Dataset as tool, Gemini API integration |
| Day 3 | Agent Skills | 5 specialized sub-agents with distinct skills |
| Day 4 | Security & Evaluation | Scam detection as primary security feature |
| Day 5 | Production-ready thinking | Clean architecture, documented codebase, deployment-ready |

---

## 8. Value Delivered

**For users:**
- Saves hours of manual listing research
- Prevents financial loss from rental scams
- Reveals true monthly cost (not just headline rent)
- Provides professional negotiation support

**For the Indian rental market:**
- Addresses uniquely Indian requirements (veg/non-veg, broker vs owner, utility bill payer)
- Fills a gap left by international tools
- Educates users about scam patterns

**Portfolio value:**
- Demonstrates end-to-end agent system design
- Shows real-world problem solving with AI
- Clean, documented, deployable codebase

---

## 9. Track Selection: Concierge Agents

SmartRent AI fits the **Concierge Agents** track because it:
- Solves an individual life challenge (finding safe, affordable housing)
- Keeps personal information secure (no data collection, no login required)
- Frees time for things that matter (eliminates hours of manual research)
- Protects users from financial harm (scam detection)

---

## 10. Future Enhancements

- **Real listing integration** — connect to MagicBricks/99acres API for live data
- **WhatsApp bot interface** — users interact via WhatsApp instead of web UI
- **Voice interface** — speak your requirements, agent responds in voice
- **Lease document analyzer** — upload a rental agreement PDF, agent flags risky clauses
- **Neighborhood intelligence** — commute time, nearby amenities, safety scores
- **Multi-language support** — Kannada, Telugu, Hindi, Marathi for regional users
- **Landlord rating system** — community-sourced landlord reputation scores

---

*Built with ❤️ using Google Gemini API and Antigravity IDE as part of the 5-Day AI Agents: Intensive Vibe Coding Course with Google × Kaggle, 2026.*
