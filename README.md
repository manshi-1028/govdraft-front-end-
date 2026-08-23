<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript" />
  <img src="https://img.shields.io/badge/Tailwind-3.0-06B6D4?style=for-the-badge&logo=tailwindcss" />
  <img src="https://img.shields.io/badge/SIH-2026-orange?style=for-the-badge" />
</p>

<h1 align="center">E-Sutraधार</h1>
<p align="center"><b>सुरक्षित कार्यस्थल · Secure Document Intelligence Platform</b></p>
<p align="center">A zero-trust, AI-augmented, blockchain-audited workspace for government document workflows.</p>

---

## 🏛️ Problem Statement

Government document management in India faces critical challenges:
- **Security gaps** — Documents shared over unsecured channels with zero audit trails
- **Approval chaos** — Physical file movement between ministries takes weeks
- **Compliance blindspots** — No real-time verification against RTI, Official Secrets Act, or GFR
- **Version hell** — Multiple conflicting versions with no authoritative source
- **Accountability gaps** — No way to trace who accessed what, when, and from where

**E-Sutraधार** (Sanskrit: *Coordinator/Director*) solves this with a **zero-trust architecture**, **AI-powered intelligence**, and **immutable blockchain audit trails**.

---

## ✨ Key Features

### 🔐 Security & Access Control
- **JWT-based authentication** with role-based access control (RBAC)
- **Bell-LaPadula Mandatory Access Control** — no read-up, no write-down
- **Multi-level classification**: PUBLIC → INTERNAL → CONFIDENTIAL → SECRET → TOP SECRET
- **Active session management** with one-click revoke
- **Geofencing-ready** architecture for location-based access

### 🤖 AI Intelligence Center (21 Components)
| Category | Components |
|----------|-----------|
| **Core Intelligence** | Similarity Engine, Document Diff, Compliance Risk, Threat Feed, Workflow Pipeline, Data Classification, AI Search, Activity Stream |
| **Advanced Analytics** | Document Summarizer, Blockchain Audit Chain, Anomaly Detection, Digital Signature Workflow, Predictive Analytics, Geofencing Map |
| **Specialized Tools** | AI Redaction (Aadhaar/PAN), Multi-language Translation (Bhashini), Version Tree, RACI Matrix, Regulatory Analyzer, Emergency Broadcast |
| **UX Enhancements** | Sutradhar AI Chatbot, Page Transitions, Keyboard Shortcuts, PDF Watermark Export, Cyberpunk Login, Notification Center |

### ⛓️ Blockchain Audit Trail
- Every action (view, edit, download, share) is **SHA-256 hashed**
- **Hash chain integrity** — tamper-evident linked records
- Courts admissible under **Indian Evidence Act, Section 65B**

### 🎨 Design System
- **Dark glassmorphism** theme (`#030712`)
- **Accent palette**: Cyan / Violet / Rose
- **Typography**: Inter + JetBrains Mono
- **Animations**: Framer Motion page transitions and micro-interactions
- **Fully responsive** with mobile navigation

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) + React 19 |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS + shadcn/ui |
| **Animation** | Framer Motion |
| **Icons** | Lucide React |
| **Fonts** | Inter, JetBrains Mono |
| **State** | React Hooks + localStorage |
| **API** | Next.js API Routes (REST) |
| **Container** | Docker + Docker Compose |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- npm / pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/manshi-1028/govdraft-front-end.git
cd govdraft-front-end

# Install dependencies
npm install

# Start development server
npm run dev
Open http://localhost:3000 in your browser.
Docker Deployment
bash
# Build and run with Docker Compose
docker-compose up
The application will be available at http://localhost:3000.
🎭 Demo Credentials
Table
Role	Email	Password	Clearance
Admin	priya.sharma@meity.gov.in	SecurePass123!	TOP_SECRET
Officer	rajesh.kumar@mod.gov.in	SecurePass123!	SECRET
📁 Project Structure
plain
app/
├── api/                    # Backend API routes
│   ├── auth/login          # JWT authentication
│   ├── documents           # Document CRUD + clearance filtering
│   ├── audit               # Blockchain-style audit logs
│   └── health              # System health check
├── login/                  # Cyberpunk login page
├── dashboard/              # Overview & analytics
├── documents/              # Classified document listing
├── intelligence/           # 21 AI-powered components
├── security/               # Active sessions & controls
├── audit-logs/             # Immutable audit viewer
├── settings/               # User preferences
└── layout.tsx              # Root layout with global providers

components/
├── ui/                     # Generic UI (Command Palette, Toasts, Skeletons)
├── intelligence/           # Domain-specific AI components
├── layout/                 # Sidebar, Topbar, AppShell
└── security/               # Session management

lib/
├── prisma.ts               # Database client
├── navigation.ts           # Sidebar config
└── utils.ts                # Helpers
🖼️ Screenshots
<p align="center">
  <em>Login — Secure Authentication Portal</em><br/>
  <img src="./screenshots/login.png" width="80%" />
</p>
<p align="center">
  <em>Intelligence Center — 21 AI Components</em><br/>
  <img src="./screenshots/intelligence.png" width="80%" />
</p>
<p align="center">
  <em>Documents — Classified Document Management</em><br/>
  <img src="./screenshots/documents.png" width="80%" />
</p>
🔮 Future Roadmap
[ ] PostgreSQL + Prisma ORM integration
[ ] WebSocket real-time collaboration
[ ] DSC (Digital Signature Certificate) USB token integration
[ ] Bhashini API for Hindi ↔ English translation
[ ] Hyperledger Fabric private blockchain node
[ ] NIC Cloud deployment playbook
📜 License
This project is built for Smart India Hackathon 2026. Government use encouraged.
<p align="center">
  <b>Ministry of Electronics & Information Technology · Digital India</b><br/>
  <span style="font-size: 12px; color: #666;">E-Sutraधार — Securing the nation's documents, one hash at a time.</span>
</p>
```
