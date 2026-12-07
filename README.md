<h1 align="center">🧠 NeuroBloom</h1>

<p align="center">
  <strong>AI-Powered Child Development & Healthcare Platform</strong>
</p>

<p align="center">
  Supporting doctors, parents, and administrators through intelligent digital healthcare.
</p>

<p align="center">
  <strong>One connected platform. Three dedicated workspaces. A more coordinated approach to child development.</strong>
</p>

<p align="center">
  <a href="https://github.com/Ayushcodes-hub/neurobloom-360">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub Repository">
  </a>
  <a href="https://github.com/Ayushcodes-hub/neurobloom-360/tree/feature/ayush-doctor-admin">
    <img src="https://img.shields.io/badge/Branch-Admin%20%26%20Doctor%20Workspace-7C3AED?style=for-the-badge&logo=git" alt="Development Branch">
  </a>
  <a href="https://react.dev/">
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
  </a>
  <a href="https://vite.dev/">
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  </a>
  <a href="https://supabase.com/">
    <img src="https://img.shields.io/badge/Supabase-Backend-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase">
  </a>
</p>

<p align="center">
  <a href="#-overview">Overview</a> •
  <a href="#-features">Features</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-technology-stack">Technology Stack</a> •
  <a href="#-installation">Installation</a> •
  <a href="#-security">Security</a> •
  <a href="#-roadmap">Roadmap</a>
</p>

---

## 📌 Overview

**NeuroBloom** is a role-based digital platform designed to support child development through connected family access, professional clinical coordination, and structured cognitive engagement.

The platform brings parents, healthcare professionals, and administrators into a shared ecosystem while maintaining separate workspaces and permission boundaries.

Rather than treating patient information, professional workflows, and developmental activities as disconnected processes, NeuroBloom organizes them around linked child profiles and controlled relationships.

The platform is designed around three primary stakeholders:

| Workspace | Primary responsibility |
|---|---|
| 🛡️ Administrator | Platform oversight, patient registration, doctor verification and assignment management |
| 🩺 Doctor | Patient management, clinical documentation, care planning and follow-up coordination |
| 👨‍👩‍👧 Parent | Family access, linked child profiles, activities and educational resources |

### Our Vision

To create a connected digital environment where families and professionals can coordinate child development more effectively, access relevant information, and organize supportive activities through a secure and accessible platform.

### Design Principles

- **Role-oriented:** each stakeholder receives a dedicated workspace.
- **Relationship-aware:** access to child records is based on authorized relationships and assignments.
- **Clinician-led:** clinical judgment remains with qualified professionals.
- **Structured:** patient information and workflows are organized into connected modules.
- **Extensible:** the architecture can evolve as additional modules and integrations are introduced.
- **Privacy-conscious:** database-level authorization is central to the platform design.

---

## ✨ Features

### 1. Authentication & Account Management

NeuroBloom uses Supabase Authentication to manage user sessions and identity.

Features include:

- Email and password authentication.
- Account registration for parents and doctor applicants.
- Role-aware sign-in.
- User profile management through the profiles table.
- Account-status checks.
- Restricted doctor access until professional verification.
- Administrator account creation restricted to authorized administrators.
- Parent and doctor workspace separation.

**Authentication workflow**

```text
User
 |
 v
Sign In / Register
 |
 v
Supabase Authentication
 |
 v
Authenticated Session
 |
 v
Profile Retrieval
 |
 v
Role & Account Status Validation
 |
 +------------------+------------------+
 |                  |                  |
Administrator      Doctor             Parent
 |                  |                  |
Admin Workspace    Verification       Family Workspace
                   Check
```

### 2. Administrator Workspace

The administrator workspace provides centralized platform management.

**Patient registration and management**
- Register child profiles.
- Capture basic demographic information.
- Generate unique patient identifiers through the database.
- Link children to existing parent or guardian accounts.
- Assign eligible verified doctors to patients.

**Doctor verification**
- View professional verification applications.
- Review submitted qualifications and registration details.
- Manage verification decisions.
- Control access to doctor-only workflows through account and verification status.

**User management**
- View platform user profiles.
- Inspect user roles and account status.
- Manage authorized platform accounts.

**Audit visibility**
- Access recorded administrative and platform activities.
- Support accountability and operational monitoring.

**Game catalogue control**
- Manage the published activity catalogue.
- Control which activities are available to users.

### 3. Doctor Workspace

The doctor workspace supports patient-centred documentation and coordination.

| Module | Description |
|---|---|
| Patient management | View assigned patient records |
| Clinical assessments | Record developmental history, examination notes, findings and clinical assessments |
| Care plans | Create structured plans with instructions and review dates |
| Prescriptions | Record prescription and activity-related information |
| Game assignments | Assign activities with difficulty, frequency and duration settings |
| Appointments | Maintain appointment and follow-up information |
| Referrals | Record referral information and destination |
| Progress reports | Maintain progress documentation |
| Clinical resources | Access relevant professional and developmental references |

#### Clinical Assessment Documentation

Assessment records can capture:

- Presenting history.
- Developmental history.
- Examination notes.
- Clinical findings.
- Clinician assessment.
- Differential considerations.
- Limitations.
- Follow-up plan.

#### Care Planning

Care plan records support:

- Patient association.
- Plan title.
- Instructions.
- Start date.
- Review date.

#### Activity Assignment

Activity assignments support configurable fields such as:

- Patient.
- Activity.
- Associated care plan.
- Instructions.
- Difficulty level.
- Sessions per week.
- Session duration limit.
- Start date.
- End date.

### 4. Parent Workspace

The parent workspace provides a family-oriented view of the platform.

- Family overview.
- Linked children.
- Child profile access.
- Published cognitive activity catalogue.
- Educational and developmental resources.

Parents access children through established guardian relationships rather than unrestricted patient-record access.

### 5. Cognitive Activity Catalogue

NeuroBloom includes a structured activity catalogue intended to support cognitive engagement.

Activities can be organized and assigned through the doctor workspace.

The assignment model allows professionals to configure activity difficulty, instructions, frequency and session duration.

Activities are supportive engagement tools. They must not be presented as independently validated diagnostic tests or substitutes for professional treatment.

### 6. Clinical & Educational Resources

The application includes a curated resource area with references to organizations and information sources, including:

- National Medical Commission (India).
- Ministry of Health and Family Welfare (India).
- NIMHANS.
- World Health Organization.
- Centers for Disease Control and Prevention.
- National Institute of Mental Health.
- U.S. Department of Health and Human Services.

Resources are informational and do not replace professional advice.

---

## 🏗️ Architecture

NeuroBloom follows a frontend-to-managed-backend architecture using React and Supabase.

### High-Level Architecture

```mermaid
flowchart TB
    U[Platform Users]

    U --> A[Administrator]
    U --> D[Doctor]
    U --> P[Parent]

    A --> F[React Frontend]
    D --> F
    P --> F

    F --> AUTH[Supabase Authentication]
    F --> SDK[Supabase JavaScript Client]

    AUTH --> JWT[Authenticated Session]
    JWT --> DB[PostgreSQL Database]

    SDK --> DB

    DB --> RLS[Row Level Security]
    RLS --> PR[Profiles]
    RLS --> CH[Children]
    RLS --> GC[Guardian Relationships]
    RLS --> DA[Doctor Assignments]
    RLS --> CL[Clinical Records]
    RLS --> GA[Game Assignments]
    RLS --> AU[Audit Records]
```

### Application Layers

| Layer | Responsibility | Technology |
|---|---|---|
| Presentation | User interface and role-specific workspaces | React |
| Build and development | Development server and production bundling | Vite |
| Client integration | Database and authentication communication | Supabase JS |
| Authentication | Identity and session management | Supabase Auth |
| Data persistence | Relational records and relationships | PostgreSQL |
| Authorization | Database-level access policies | PostgreSQL RLS |
| UI visualization | Data visualization components | Recharts |
| Icons | Interface iconography | Lucide React |
| Code quality | Static linting | Oxlint |

### Application Flow

1. A user authenticates through Supabase.
2. The frontend obtains the authenticated session.
3. The application retrieves the corresponding user profile.
4. The role and account status determine the available workspace.
5. Database operations execute through the Supabase client.
6. PostgreSQL Row Level Security evaluates whether the user is authorized to access the requested records.

The frontend controls presentation and navigation. Actual data authorization must be enforced by database policies.

---

## 🧰 Technology Stack

NeuroBloom uses a modern JavaScript frontend and a managed PostgreSQL backend.

### Frontend

<p>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react" alt="React"></a>
  <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-8.4-646CFF?style=flat-square&logo=vite" alt="Vite"></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"><img src="https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript"></a>
  <a href="https://lucide.dev/"><img src="https://img.shields.io/badge/Lucide_React-1.88-111827?style=flat-square&logo=lucide" alt="Lucide"></a>
</p>

**React 19.3.1**
- Component-based interface.
- Functional components.
- Hooks including `useState`, `useEffect` and `useMemo`.
- State-driven rendering.

**Vite 8.4**
- Fast local development.
- Modern module handling.
- Production builds.
- Rolldown-powered build pipeline.

**JavaScript ES Modules**
- Modular application code.
- Modern asynchronous operations.
- Integration with frontend libraries.

### Backend & Database

<p>
  <a href="https://supabase.com/"><img src="https://img.shields.io/badge/Supabase-2.120-3FCF8E?style=flat-square&logo=supabase" alt="Supabase"></a>
  <a href="https://www.postgresql.org/"><img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL"></a>
  <a href="https://supabase.com/docs/guides/auth"><img src="https://img.shields.io/badge/Supabase_Auth-Authentication-3FCF8E?style=flat-square&logo=supabase" alt="Supabase Auth"></a>
</p>

**Supabase JavaScript SDK**
- Authenticated database operations.
- Session management.
- Query construction.
- Integration with Supabase services.

**PostgreSQL**
- Relational data model.
- UUID-based identifiers.
- Foreign-key relationships.
- Constraints and indexes.
- Structured clinical and administrative records.

**Row Level Security**
- Authenticated-user restrictions.
- Administrator-specific policies.
- Guardian relationship policies.
- Verified doctor assignment policies.

### UI, Visualization & Developer Tools

<p>
  <a href="https://recharts.org/"><img src="https://img.shields.io/badge/Recharts-3.11.3-22B5BF?style=flat-square" alt="Recharts"></a>
  <a href="https://lucide.dev/"><img src="https://img.shields.io/badge/Lucide_React-1.88-111827?style=flat-square" alt="Lucide React"></a>
  <a href="https://oxc.rs/docs/guide/usage/linter.html"><img src="https://img.shields.io/badge/Oxlint-1.94-5B5BD6?style=flat-square" alt="Oxlint"></a>
  <a href="https://www.npmjs.com/"><img src="https://img.shields.io/badge/npm-Package_Manager-CB3837?style=flat-square&logo=npm" alt="npm"></a>
  <a href="https://git-scm.com/"><img src="https://img.shields.io/badge/Git-Version_Control-F05032?style=flat-square&logo=git&logoColor=white" alt="Git"></a>
</p>

| Technology | Version | Usage |
|---|---:|---|
| React | 19.3.1 | Frontend framework |
| React DOM | 19.3.1 | Browser rendering |
| Vite | 8.4.0 | Development and production builds |
| Supabase JS | 2.120.0 | Backend client |
| Lucide React | 1.88.0 | Icons |
| Recharts | 3.11.3 | Charts and visualization |
| Oxlint | 1.94.0 | Linting |
| npm | Compatible version | Package management |
| Git | Current compatible version | Version control |

*Versions above reflect the dependency declarations available in the development branch at the time of documentation. They are not a claim that every dependency is the newest version available globally.*

---

## 🗄️ Database Design

The application uses PostgreSQL relational tables to connect users, children, guardians, doctors and platform records.

### Core Tables

| Table | Responsibility |
|---|---|
| `profiles` | User identity, profile information, role and account status |
| `children` | Child profiles and patient identifiers |
| `guardian_children` | Guardian-to-child relationships |
| `doctor_verifications` | Professional verification applications |
| `doctor_assignments` | Doctor-to-child assignments |
| `game_catalog` | Available activities |
| `game_assignments` | Patient activity assignments |
| `clinical_assessments` | Clinical documentation |
| `care_plans` | Care planning |
| `prescriptions` | Prescription records |
| `appointments` | Appointment records |
| `referrals` | Referral information |
| `progress_reports` | Progress documentation |
| `parent_complaints` | Parent-submitted concerns |
| `audit_logs` | Recorded platform activity |

### Relationship Model

```mermaid
erDiagram
    PROFILES ||--o{ GUARDIAN_CHILDREN : guardians
    CHILDREN ||--o{ GUARDIAN_CHILDREN : linked_to

    PROFILES ||--o{ DOCTOR_ASSIGNMENTS : doctors
    CHILDREN ||--o{ DOCTOR_ASSIGNMENTS : assigned_to

    PROFILES ||--o{ DOCTOR_VERIFICATIONS : applies
    PROFILES ||--o{ CLINICAL_ASSESSMENTS : creates

    CHILDREN ||--o{ CLINICAL_ASSESSMENTS : has
    CHILDREN ||--o{ CARE_PLANS : has
    CHILDREN ||--o{ APPOINTMENTS : has
    CHILDREN ||--o{ PROGRESS_REPORTS : has

    GAME_CATALOG ||--o{ GAME_ASSIGNMENTS : selected_for
    CHILDREN ||--o{ GAME_ASSIGNMENTS : receives
```

### Patient Identifiers

Child records use a UUID primary key and a database-generated patient code.

The UUID supports reliable relational references. The human-readable code makes patient records easier to identify within administrative workflows.

### Important Access Relationships

- A parent accesses a child through a guardian relationship.
- A doctor accesses a patient through an authorized active assignment.
- An administrator accesses platform records according to administrator policies.
- Doctor assignment eligibility depends on professional verification and account status.

---

## 🔐 Security

Security is a core architectural requirement because the platform handles information relating to children and clinical workflows.

### Security Controls

**1. Authentication**
- Supabase Auth handles user authentication.
- Authenticated sessions identify users.
- Profile records provide application roles and account status.

**2. Database authorization**
- PostgreSQL Row Level Security is used to control record access.
- Policies must validate the authenticated user and their authorized relationships.
- Client-side navigation is not treated as a security boundary.

**3. Doctor verification**
- Doctor applicants submit professional credentials.
- Pending applicants do not receive unrestricted doctor access.
- Doctor assignments should only reference eligible, verified and active professionals.

**4. Guardian relationships**
- Parent access is tied to linked child records.
- Child access is not granted merely because a user knows a patient identifier.

**5. Administrative restrictions**
- Administrative operations are restricted to authorized administrators.
- Sensitive role changes and assignments require appropriate authorization.

**6. Credential handling**
- Frontend configuration uses the Supabase project URL and publishable key.
- Secret keys and service-role credentials must never be embedded in browser code.
- Local `.env` files must not be committed.

### Security Reminder

A production deployment should include:
- RLS policy verification for every sensitive table.
- Database grant review.
- Input validation.
- Secure session handling.
- Appropriate audit coverage.
- Backup and recovery procedures.
- Privacy and consent review.
- Security testing using multiple user roles.

---

## 📂 Project Structure

The intended application organization is:

```text
NeuroBloom/
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── supabase/
│   └── migrations/
│
├── .gitignore
└── README.md
```

| Directory/File | Purpose |
|---|---|
| `frontend/src/` | Main React application |
| `frontend/src/App.jsx` | Application workflows and role-based UI |
| `frontend/src/App.css` | Application styling |
| `frontend/src/index.css` | Global styling |
| `frontend/src/assets/` | Frontend assets |
| `frontend/public/` | Public static assets |
| `frontend/package.json` | Dependencies and scripts |
| `supabase/migrations/` | Database schema and policy migrations |

---

## ⚙️ Installation

### Prerequisites

Install the following:

- Node.js 22.12 or newer.
- npm.
- Git.
- A Supabase account.
- A Supabase project.

### Step 1 — Clone the Repository

```bash
git clone https://github.com/Ayushcodes-hub/neurobloom-360.git
```

```bash
cd neurobloom-360
```

### Step 2 — Select the Development Branch

```bash
git checkout feature/ayush-doctor-admin
```

### Step 3 — Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Step 4 — Configure Supabase

Create a `.env` file inside the `frontend/` directory.

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Replace the placeholders with the corresponding values from your Supabase project.

**Important:** Never commit `.env` files or expose privileged Supabase credentials.

### Step 5 — Start the Development Server

```bash
npm run dev
```

Open the local URL displayed by Vite.

### Step 6 — Build the Application

```bash
npm run build
```

### Step 7 — Preview the Production Build

```bash
npm run preview
```

### Step 8 — Run Linting

```bash
npm run lint
```

---

## 🧪 Development & Quality Checks

Before submitting changes, verify:

| Check | Command |
|---|---|
| Install dependencies | `npm install` |
| Start development server | `npm run dev` |
| Production build | `npm run build` |
| Preview build | `npm run preview` |
| Lint application | `npm run lint` |

### Suggested Testing Strategy

A mature deployment should test the following scenarios:

- Parent can access only linked child records.
- Doctor can access only assigned patient records.
- Unverified doctor applicants cannot access restricted clinical workflows.
- Inactive accounts cannot perform protected operations.
- Administrators can perform authorized patient registration and assignment operations.
- Unauthorized users cannot bypass RLS through direct database requests.
- Required fields and invalid input are handled correctly.
- Partial failures do not silently create inconsistent relationships.

---

## 🚀 Development Branch

**Current development branch:** `feature/ayush-doctor-admin`

This branch focuses on the administrator and doctor experience, with particular emphasis on:

- Administrator patient registration.
- Parent and guardian linking.
- Verified doctor assignment.
- Doctor verification workflow.
- Role-specific navigation.
- Parent workspace access.
- Database-backed authorization.

### Git Workflow

```bash
git checkout feature/ayush-doctor-admin
git pull origin feature/ayush-doctor-admin

# Make your changes

cd frontend
npm run build

cd ..
git status
git add README.md
git commit -m "Update NeuroBloom project documentation"
git push origin feature/ayush-doctor-admin
```

Always review `git status` before committing. Never stage local environment files or secrets.

---

## 🗺️ Roadmap

The following are potential future development areas, not a claim that all of them are already implemented.

### Platform Experience
- [ ] More modular frontend architecture.
- [ ] Improved accessibility and responsive behavior.
- [ ] Dedicated account and profile settings.
- [ ] Enhanced onboarding workflows.

### Family & Clinical Coordination
- [ ] Expanded parent–doctor communication.
- [ ] Secure document management.
- [ ] Consent and authorization management.
- [ ] More comprehensive appointment workflows.

### Cognitive Engagement
- [ ] Expanded activity catalogue.
- [ ] Structured activity outcome tracking.
- [ ] More detailed progress visualization.
- [ ] Evidence-informed activity evaluation.

### Engineering & Security
- [ ] Automated frontend tests.
- [ ] Database policy regression tests.
- [ ] End-to-end role-based workflow tests.
- [ ] CI build and lint checks.
- [ ] More comprehensive security monitoring.
- [ ] Backup and recovery validation.

---

## ⚖️ Responsible Use & Clinical Disclaimer

NeuroBloom is a digital coordination and cognitive engagement platform.

It is not a substitute for:
- Professional medical diagnosis.
- Qualified clinical judgment.
- Individualized treatment.
- Emergency medical services.
- Evidence-based healthcare.

Clinical decisions must remain under the responsibility of qualified healthcare professionals.

Developmental resources and cognitive activities must not be represented as validated diagnostic tools or proven treatments without appropriate evidence.

Children's information requires careful handling, appropriate consent, access restrictions and compliance with applicable privacy requirements.

---

## 🤝 Contributing

Contributions that improve accessibility, security, usability, maintainability and platform functionality are welcome.

### Contribution Process

1. Fork the repository.
2. Create a feature branch.
3. Make focused changes.
4. Follow the existing project conventions.
5. Run the frontend build and lint checks.
6. Review relevant database authorization policies.
7. Commit your changes with a descriptive message.
8. Open a pull request explaining the changes.

### Suggested Branch Naming

```text
feature/feature-name
fix/issue-description
docs/documentation-update
refactor/module-name
```

---

## 📚 Documentation & References

Official technology documentation:

| Technology | Documentation |
|---|---|
| React | https://react.dev/ |
| Vite | https://vite.dev/ |
| Supabase | https://supabase.com/docs |
| Supabase Auth | https://supabase.com/docs/guides/auth |
| Supabase JavaScript | https://supabase.com/docs/reference/javascript/introduction |
| PostgreSQL | https://www.postgresql.org/docs/ |
| PostgreSQL RLS | https://www.postgresql.org/docs/current/ddl-rowsecurity.html |
| Lucide | https://lucide.dev/ |
| Recharts | https://recharts.org/ |
| Oxlint | https://oxc.rs/docs/guide/usage/linter.html |
| Git | https://git-scm.com/doc |

---

## 📄 License

No open-source license has been specified in this repository yet.

Until a license is added, the project should be treated as **all rights reserved**. Do not assume that public repository visibility grants permission to reuse or redistribute the code.

---

## 👨‍💻 Project

**NeuroBloom**  
Repository: [Ayushcodes-hub/neurobloom-360](https://github.com/Ayushcodes-hub/neurobloom-360)

Development branch: [feature/ayush-doctor-admin](https://github.com/Ayushcodes-hub/neurobloom-360/tree/feature/ayush-doctor-admin)

---

<p align="center">
  <strong>NeuroBloom</strong>
  <br>
  <em>Grow. Learn. Connect. Thrive.</em>
  <br><br>
  Built to bring families, professionals and developmental support closer together.
</p>
