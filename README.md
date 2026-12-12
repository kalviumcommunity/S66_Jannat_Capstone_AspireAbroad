
# AspireAbroad – Immigration & Visa Assistance Platform

## Project Overview

**AspireAbroad** is a comprehensive, user-centric platform designed to simplify the immigration and visa application process for individuals aspiring to move to countries like **Canada, Australia, the UK, and the USA**.

Immigration processes can be overwhelming due to varying requirements, complicated procedures, and the risk of visa rejections caused by misunderstandings or mistakes. AspireAbroad aims to simplify these processes by providing clear, structured guidance and essential tools that empower users to manage their visa applications efficiently and effectively.

The platform serves as a one-stop solution for users seeking guidance on different visa types, including **Tourist, Work, Study, and Permanent Residency (PR) visas**. Through detailed information, personalized support, and step-by-step application assistance, AspireAbroad aims to improve the application experience while saving users time and money.

## Key Features

- **Comprehensive Visa Information:** Clear and updated guidance on tourist, study, work, and PR visas for countries like the USA, UK, Canada, and Australia.
- **Step-by-Step Visa Assistance:** Guided application processes with document checklists, expert tips, and interview preparation.
- **Real-Time Support:** 24/7 live chat to help users resolve doubts and overcome application hurdles.
- **Personalized Recommendations:** Customized suggestions for visas, universities, and accommodation based on user profiles.
- **Study Visa & Exam Support:** Assistance with study visa applications and resources for IELTS, TOEFL, and PTE preparation.
- **Appointment Booking System:** Book visa interviews, expert consultations, and embassy meetings in one place.
- **Immigration News & Alerts:** Real-time updates on immigration policies and visa rule changes.
- **PR Eligibility Tracker:** Helps users assess and plan their permanent residency pathways.
- **University & Visa Requirements:** Detailed academic and visa information for institutions worldwide.
- **Dual Portal System:** Separate dashboards for users and administrators to manage applications and data efficiently.
- **Real-Time Visa Tracking:** Track visa application progress from submission to approval.

## Generative AI (GenAI) Integration

AspireAbroad uses Generative AI in two places — a student-facing concierge bot powered by Google Gemini, and an admin-side AI visa summary report. Both work from the applicant's **live application data** in the platform, with strict safety guardrails.

### 1. Royal Visa Concierge — Gemini-Powered Chatbot

- **Model & access:** Google Gemini (`gemini-3.5-flash-lite`, configurable via the `GEMINI_MODEL` env var). It is called from the **backend only** — the API key (`GEMINI_API_KEY`) lives in the server's `.env` and is never exposed to the frontend.
- **Where it runs:** `POST /concierge/chat` powers the floating Royal Visa Concierge widget on every page, and the Socket.IO live chat on `/chat` uses the same AI engine (`Backend/utils/concierge.js`), including short conversation history for follow-up questions.
- **Strict topic guardrail:** The bot answers **only** questions about visas & immigration (Study / Work / Tourist / PR for Australia, Canada, UK & USA, documents, IELTS/PTE, universities, fees, application tracking), **accommodation** abroad (student housing, rent, homestay, living costs) and **flights** (booking timing, airports, baggage, travel preparation). A keyword-based topic gate runs before any AI call, and the Gemini system prompt repeats the same restriction.
- **Off-topic handling:** For any irrelevant question, the bot introduces itself — *"I'm the AspireAbroad Royal Visa Concierge…"* — declines that topic, and directs the user to the AspireAbroad team at **+91 9815220961** / cshsjannat2987@gmail.com. The same team-contact fallback is given in the system prompt for any problem the bot cannot resolve (payment issues, complaints, case-specific trouble).
- **Reliability:** If Gemini is unreachable, automatic fallback to alternate models and built-in fallback answers keep the concierge responding instead of failing.

### 2. AI Visa Summary Report (Admin → User Dashboard)

- In the Admin Command Center, every applicant card has an **AI Visa Summary** panel. Clicking **Generate with AI** summarises what is happening right now in that application — milestone progress from the 9-stage tracker, each shortlisted university's call status (including offers received, selection and rejections), the selected university, uploaded documents and upcoming appointments — and drafts a report with a headline and "what happens next" actions.
- The summary starts as a **draft**: the admin can edit it, and it becomes visible on the user's dashboard **only after pressing "Send to User Dashboard"**, where it appears in the **Visa Summary Report** section. Admins can regenerate, re-send or delete a summary at any time.
- This generator runs on the backend from live MongoDB application data (`Backend/utils/visaSummary.js`), so every report reflects the current status without any extra AI cost.

### GenAI Flow

```
User question ──► Topic gate ──► Off-topic? ──► Polite refusal + team contact (+91 9815220961)
                     │
                     └─► On-topic ──► Gemini (system prompt: visa / accommodation / flights only)
                                      ──► Answer in widget & live chat (built-in fallback if API is down)
Admin clicks "Generate with AI" ──► Summary drafted from live steps, universities, documents & appointments
                                  ──► Admin edits ──► "Send" ──► Visible in user's Visa Summary Report
```

## Tech Stack

### Frontend
- **Vite:** A modern build tool that provides fast development and hot module replacement (HMR).
- **React:** A JavaScript library for building dynamic and responsive user interfaces.
- **Tailwind CSS:** A utility-first CSS framework for creating modern and responsive designs.

### Backend
- **Node.js:** A JavaScript runtime environment for server-side development.
- **Express.js:** A web framework that simplifies API development, routing, and server-side operations.
- **MongoDB:** A NoSQL database used to store user and visa-related information.

### Authentication
- **JWT (JSON Web Tokens):** Used for secure, token-based user authentication and stateless session management.

### Deployment
- **Render:** Used for backend hosting.
- **Vercel:** Used for frontend deployment and CI/CD support.

## Day-by-Day Development Plan

| Day | Task |
|---|---|
| **Day 1** | Set Up Project Repository |
| **Day 2** | Low-Fidelity Design |
| **Day 3** | Backend Setup (Express and GET API) |
| **Day 4** | Design the Database Schema |
| **Day 5** | Implement Authentication |
| **Day 6** | Deploy Backend |
| **Day 7** | Frontend Setup (Vite App) |
| **Day 8** | Integrate Frontend with Backend |
| **Day 9** | Testing and Debugging |
| **Day 10** | UI Refinements and Mobile Responsiveness |
| **Day 11** | Final Deployment |
| **Day 12** | Documentation and Final Presentation |

## Deployment Links

### Backend
[https://jannat-aspireabroad.onrender.com](https://jannat-aspireabroad.onrender.com)

### Frontend
[https://aspireabroad-7mva.vercel.app](https://aspireabroad-7mva.vercel.app/)

---

**AspireAbroad – Simplifying Immigration, One Step at a Time.**
