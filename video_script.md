# SmartRent AI — Video Script (5 minutes)

## [0:00 - 0:30] Hook & Problem
"Finding a rental home in India is stressful. You scroll through hundreds of listings, 
calculate hidden costs yourself, and worst of all — you risk losing your deposit to 
a rental scam. I built SmartRent AI to fix this.

This is an autonomous AI agent that searches, filters, compares listings, 
detects scams, and even drafts negotiation messages — all through simple 
plain English conversation."

## [0:30 - 1:00] Architecture Overview
(Show architecture diagram)
"SmartRent AI uses a multi-agent system powered by Google Gemini 2.0 Flash.
There are 5 specialized agents — a Search Agent, a Scam Detection Agent, 
a Comparison Agent, a Cost Analysis Agent, and a Negotiation Agent — 
all coordinated by a central orchestrator.

The dataset has 45 realistic listings across Bangalore, Hyderabad, Pune, 
Mumbai and Delhi — with all the details that matter in Indian rentals: 
who pays electricity, veg or non-veg allowed, parking, WiFi, furnishing."

## [1:00 - 2:30] Live Demo
(Screen record the agent in action)

"Let me show you how it works.

First — natural language search:
I'll type: Find veg-friendly 2BHK under ₹20,000 in Bangalore with car parking
[type and show results]

The agent instantly filters and ranks matching listings with all key details.

Now — scam detection. This is my favourite feature.
I'll type: Which listings are scams? Explain why.
[type and show scam alert]

Look at this — the agent flags a 3BHK penthouse in Bandra at ₹8,000 a month.
Red flags: rent too low for Bandra, owner claims to be abroad, requests wire transfer, 
no inspection allowed. This would have cost someone their entire deposit.

Now let me compare two listings:
Compare listing 1 and listing 5
[show comparison]

And finally — I'll draft a negotiation message:
Draft a negotiation message for listing 12
[show drafted message]

Ready to send to the landlord."

## [2:30 - 3:30] How it was built
"I built this using Antigravity IDE — the vibe coding tool from the course.
I described what I wanted in plain English and Antigravity scaffolded the 
entire React project, set up Tailwind CSS and Framer Motion animations, 
and ran it locally.

The AI brain is Google Gemini 2.0 Flash via the free API from AI Studio — 
completely free to use.

The dataset is a custom JSON file with 45 listings I designed to cover 
real Indian rental scenarios — including 3 deliberately fraudulent listings 
to test the scam detection agent."

## [3:30 - 4:30] Course Concepts
"This project demonstrates concepts from all 5 days of the course:

Day 1 — Vibe coding with Antigravity IDE
Day 2 — Tool use and interoperability with Gemini API  
Day 3 — Agent skills — 5 specialized sub-agents
Day 4 — Security — scam detection as a first-class feature
Day 5 — Production-ready architecture with clean documentation

I'm submitting this under the Concierge Agents track because it solves 
a real individual challenge — finding safe, affordable housing — 
while keeping all data private and secure."

## [4:30 - 5:00] Close
"SmartRent AI shows how AI agents can tackle real problems in the 
Indian rental market that existing platforms completely ignore.

The code is on GitHub — fully documented with setup instructions.
Thank you!"
