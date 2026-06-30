# 🦸 Community Hero AI

**AI-powered civic issue management platform** — built with Google AI Studio (Gemini API), React, and Firebase.

Community Hero AI turns citizens from passive complainants into active "Community Heroes." Citizens report local infrastructure issues with a photo, Gemini AI instantly analyzes and categorizes the issue, the community verifies it, and authorities track resolution through a transparent lifecycle called **FixChain**.

---

## 🚀 The Problem

Civic issues like potholes, garbage dumps, water leakages, and broken streetlights often go unresolved because:

- Reporting is fragmented across different channels
- Duplicate complaints overwhelm authorities
- Citizens have no way to track what happens after reporting
- Lack of transparency reduces public trust
- Authorities struggle to prioritize what's actually urgent

## 💡 Our Solution

Community Hero AI uses **Google AI Studio's Gemini API** as its core intelligence layer to automate the entire civic reporting pipeline — from detection to resolution — while gamifying participation to keep citizens engaged.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 📸 **AI Image Analysis** | Upload a photo — Gemini detects issue type, severity, and affected department automatically |
| 🔁 **Duplicate Detection** | AI compares new reports against existing ones to prevent complaint clutter |
| 👥 **Community Verification** | Nearby residents verify and upvote issues, building a trust score |
| 🔗 **FixChain Tracker** | Transparent, real-time lifecycle: Reported → Verified → Assigned → In Progress → Resolved |
| 📊 **Authority Dashboard** | Smart department routing, priority scoring, and predictive hotspot insights |
| 🏆 **Gamification** | Points, badges, Hero Levels, and locality leaderboards to drive engagement |

---

## 🤖 Google AI Studio (Gemini) Integration

Gemini powers every intelligent feature in this app:

- **Image classification** — Gemini multimodal vision analyzes uploaded photos to detect issue type and severity
- **Structured output** — Gemini returns clean JSON (category, severity, department, priority score) for direct use in the UI
- **Duplicate detection** — Gemini compares new reports against open issues to flag likely duplicates
- **Text generation** — Gemini drafts resolution summaries and work order descriptions

---

## 🛠️ Tech Stack

- **Frontend:** React.js + Vite
- **AI:** Google AI Studio — Gemini API
- **Styling:** Custom CSS (dark theme)
- **State:** React hooks (in-memory for hackathon demo)

---

## 📦 Getting Started

```bash
# Clone the repo
git clone https://github.com/Akangsha-d/community-hero-ai.git
cd community-hero-ai

# Install dependencies
npm install

# Add your Gemini API key
echo "VITE_GEMINI_API_KEY=your_key_here" > .env

# Run locally
npm run dev
```

Get your free Gemini API key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey).

---

## 📱 App Pages

1. **Home** — Overview stats and recent issues
2. **Report Issue** — Upload photo, get instant Gemini AI analysis, submit report
3. **FixChain** — Track every issue through its full resolution lifecycle
4. **Dashboard** — Authority view with task allocation and predictive insights
5. **Leaderboard** — Community Hero rankings and gamification levels

---

## 🎯 One-Line Pitch

> Community Hero AI is an intelligent civic engagement platform that uses AI, transparency, and gamification to help citizens report, verify, track, and resolve local infrastructure issues — making communities more accountable, collaborative, and proactive.

---

## 👩‍💻 Built By

Akangsha — B.Tech Electrical Engineering, NIT Silchar