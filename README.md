# 🧠 NeuroBloom 360

### An AI-Assisted Child Development, Cognitive Engagement & Caregiver Support Platform

\<p align="center">
&#x20; \<strong>Empowering children's developmental journeys through connected care, structured activities, clinical collaboration, and meaningful progress insights.\</strong>
\</p>

\<p align="center">
&#x20; \<a href="[https://nuerobloom-psi.vercel.app](https://nuerobloom-psi.vercel.app)">🌐 Live Application\</a> •
&#x20; \<a href="[https://github.com/Ayushcodes-hub/neurobloom-360](https://github.com/Ayushcodes-hub/neurobloom-360)">💻 GitHub Repository\</a>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black](https://img.shields.io/badge/React-19-61DAFB?logo=react\&logoColor=black)" alt="React 19" />
&#x20; \<img src="[https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white](https://img.shields.io/badge/Vite-8-646CFF?logo=vite\&logoColor=white)" alt="Vite 8" />
&#x20; \<img src="[https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss\&logoColor=white)" alt="Tailwind CSS 4" />
&#x20; \<img src="[https://img.shields.io/badge/Supabase-PostgreSQL-3FCF8E?logo=supabase&logoColor=white](https://img.shields.io/badge/Supabase-PostgreSQL-3FCF8E?logo=supabase\&logoColor=white)" alt="Supabase" />
&#x20; \<img src="[https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter\&logoColor=white)" alt="React Router 7" />
&#x20; \<img src="[https://img.shields.io/badge/Vercel-Deployed-black?logo=vercel&logoColor=white](https://img.shields.io/badge/Vercel-Deployed-black?logo=vercel\&logoColor=white)" alt="Vercel" />
&#x20; \<img src="[https://img.shields.io/badge/License-Not_Yet_Specified-lightgrey](https://img.shields.io/badge/License-Not_Yet_Specified-lightgrey)" alt="License not yet specified" />
\</p>

---

## 📖 Table of Contents

1. [Introduction](#-introduction)
2. [Project Vision](#-project-vision)
3. [Problem Statement](#-problem-statement)
4. [Our Solution](#-our-solution)
5. [Core Features](#-core-features)
6. [Role-Based Portals](#-role-based-portals)
7. [Clinical and Developmental Workflows](#-clinical-and-developmental-workflows)
8. [Technology Stack](#-technology-stack)
9. [System Architecture](#-system-architecture)
10. [Database and Backend Architecture](#-database-and-backend-architecture)
11. [Project Structure](#-project-structure)
12. [Getting Started](#-getting-started)
13. [Environment Configuration](#-environment-configuration)
14. [Database Setup](#-database-setup)
15. [Running the Application](#-running-the-application)
16. [Available Scripts](#-available-scripts)
17. [Deployment](#-deployment)
18. [Application Workflows](#-application-workflows)
19. [Reporting and Analytics](#-reporting-and-analytics)
20. [Development Guidelines](#-development-guidelines)
21. [Testing and Verification](#-testing-and-verification)
22. [Troubleshooting](#-troubleshooting)
23. [Privacy, Security and Responsible Use](#-privacy-security-and-responsible-use)
24. [Future Enhancements](#-future-enhancements)
25. [Contributing](#-contributing)
26. [License](#-license)
27. [Acknowledgements](#-acknowledgements)

---

# 🌱 Introduction

**NeuroBloom 360** is a web-based child development and caregiver support platform designed to bring families, healthcare professionals, and administrators into a more coordinated digital environment.

The platform focuses on connecting developmental engagement, structured therapeutic activities, clinical documentation, care coordination, and progress monitoring through a unified application.

Rather than treating developmental activities, clinical records, and family communication as disconnected processes, NeuroBloom brings these capabilities together through dedicated role-based portals and shared backend infrastructure.

The application is built around a central idea:

> Every child's developmental journey deserves continuity, collaboration, meaningful engagement, and informed support.

NeuroBloom aims to provide a structured digital environment in which parents can participate in their child's development, doctors can manage clinical workflows, and administrators can oversee the broader platform.

**Live application:**
[https://nuerobloom-psi.vercel.app](https://nuerobloom-psi.vercel.app)

**Source code:**
[https://github.com/Ayushcodes-hub/neurobloom-360](https://github.com/Ayushcodes-hub/neurobloom-360)

---

# 🎯 Project Vision

To develop an integrated, accessible, and extensible digital ecosystem that supports child development through technology-enabled engagement and coordinated caregiver–clinician collaboration.

### Our objectives

- Establish a connected environment for parents, children, doctors, and administrators.
- Encourage structured cognitive engagement through interactive developmental activities.
- Facilitate communication between families and assigned healthcare professionals.
- Organize clinical assessments, care plans, prescriptions, and progress records.
- Support continuity of care through centralized information management.
- Present developmental activity and clinical information through meaningful analytics.
- Provide a foundation for responsible AI-assisted developmental support.
- Create an extensible architecture that can accommodate additional clinical and educational capabilities.

---

# 🔍 Problem Statement

Child development and therapeutic support can involve multiple stakeholders, recurring activities, clinical observations, progress reviews, and ongoing communication.

When these processes are handled using disconnected tools or fragmented records, several challenges can arise:

1. **Fragmented information:** Developmental activities, clinical observations, and caregiver communication may be maintained separately.
2. **Limited progress visibility:** Families and professionals may find it difficult to obtain a consolidated view of developmental progress.
3. **Communication gaps:** Parents and healthcare professionals need a structured channel for discussing concerns and care requirements.
4. **Inconsistent activity tracking:** Activities performed by children need to be recorded and reviewed over time.
5. **Clinical workflow complexity:** Assessments, care plans, and prescriptions require organized documentation and follow-up.
6. **Limited coordination:** Different stakeholders need appropriate access to relevant information without operating in entirely separate systems.

NeuroBloom addresses these challenges by bringing essential workflows into one connected application.

---

# 💡 Our Solution

NeuroBloom provides an integrated platform organized around four important dimensions:

| Dimension                | Purpose                                                                      |
| ------------------------ | ---------------------------------------------------------------------------- |
| Developmental engagement | Structured games and activities for cognitive participation                  |
| Clinical coordination    | Assessments, care plans, prescriptions, and clinical records                 |
| Family involvement       | Child management, activity oversight, communication, and progress monitoring |
| Platform administration  | User, workflow, and operational oversight                                    |

The application combines a modern React frontend with Supabase backend services and a PostgreSQL database.

Its modular frontend architecture separates important application responsibilities, while database-backed workflows support interactions between the different user roles.

---

# 🚀 Core Features

## 1. Multi-Role Application Environment

NeuroBloom supports distinct application experiences for different stakeholders.

- Parent portal
- Child-facing portal and activities
- Doctor portal
- Administrator portal

The application uses role-aware workflows to present relevant functionality to each user category.

## 2. Parent and Family Management

The parent-facing experience is designed to help caregivers participate in and monitor their child's developmental journey.

Key capabilities include:

- Family overview
- Child management
- Assigned developmental activities
- Appointments
- Care plans
- Prescriptions and care instructions
- Progress reports
- Analytics dashboard
- Contact with the care team
- Family safety resources
- Family care centre

## 3. Interactive Developmental Activities

The activity environment provides a structured experience for children's engagement.

Capabilities include:

- Game and activity access
- Assignment-based activity workflows
- Difficulty configuration
- Game-session initiation
- Activity completion tracking
- Attempt tracking
- Correct-response tracking
- Hint usage tracking
- Session-duration recording
- Completion-status management

The application supports database-backed game-session workflows rather than relying exclusively on local interface state.

## 4. Clinical Assessment Management

Clinical workflows provide a structured environment for documenting developmental observations and assessment information.

Capabilities include:

- Clinical assessment records
- Assessment status tracking
- Association of assessments with children
- Care-plan linkage
- Clinical record management

## 5. Care Plan Management

Care plans provide a structured way to organize developmental and clinical support.

The system supports care-plan records associated with clinical assessment workflows.

## 6. Prescription Management

Prescription workflows provide a place for clinical instructions and care-related documentation.

Supported prescription concepts include:

- Prescription records
- Prescription types
- Titles and instructions
- Draft and status management
- Version tracking
- Child association
- Doctor association

## 7. Doctor and Care-Team Workflows

The doctor-facing experience supports clinical collaboration and assignment-related workflows.

Relevant capabilities include:

- Assigned patient management
- Clinical assessments
- Care plans
- Prescription workflows
- Parent complaint review
- Complaint claiming
- Parent communication
- Clinical workspace navigation

## 8. Parent Complaint Management

A structured complaint workflow allows parents to communicate concerns to the care team.

The database workflow supports complaint claiming and status management.

Supported complaint statuses include:

- Submitted
- Under review
- Awaiting information
- Reviewed
- Closed

## 9. Parent–Doctor Communication

The application includes care-message functionality to support communication between families and their assigned healthcare professionals.

## 10. Analytics and Progress Monitoring

The analytics experience provides an organized view of developmental and activity-related information.

The project includes a dedicated analytics dashboard and charting infrastructure.

## 11. Progress Reporting

The reporting experience is designed to consolidate relevant information into readable progress records.

The project includes PDF-generation libraries for document and table-based reporting workflows.

## 12. Role-Aware Navigation

Application navigation and workspace organization are designed around the user's role and the tasks relevant to that role.

---

# 👥 Role-Based Portals

NeuroBloom is organized around four primary user categories.

### 1. Parent Portal

The parent portal focuses on family participation and developmental oversight.

| Module                  | Purpose                                     |
| ----------------------- | ------------------------------------------- |
| Family Overview         | Consolidated family workspace               |
| My Children             | Child-related information and management    |
| Assigned Activities     | Activities assigned to children             |
| Appointments            | Appointment-related workflows               |
| Care Plans              | Review of care instructions and plans       |
| Prescriptions           | Review of prescriptions and instructions    |
| Progress Reports        | Developmental progress documentation        |
| Analytics Dashboard     | Visual monitoring and activity insights     |
| Contact Care Team       | Communication with care professionals       |
| Family Safety Resources | Access to relevant family support resources |
| Family Care Centre      | Centralized family support workspace        |

### 2. Child Portal

The child-facing experience is designed around engagement with assigned activities.

Its activity workflow supports:

- Access to released activities
- Game-session initiation
- Interactive gameplay
- Session completion
- Recording attempts and correct responses
- Tracking hints and session duration

### 3. Doctor Portal

The doctor portal provides a clinical workspace for patient-related activities.

It supports:

- Assigned patients
- Clinical assessments
- Care-plan workflows
- Prescription management
- Parent complaint review
- Complaint claiming
- Care-team communication

### 4. Administrator Portal

The administrator experience is intended to support platform-level operational oversight and management.

Administrative capabilities depend on the configured application role and the associated backend workflows.

---

# 🏥 Clinical and Developmental Workflows

NeuroBloom is designed to support a connected sequence of developmental and clinical activities.

## Clinical assessment workflow

1. A clinical professional works with the relevant child record.
2. An assessment is documented.
3. The assessment is maintained in the clinical workspace.
4. Relevant care-plan information can be associated with the assessment.
5. Clinical information can be used as part of ongoing care coordination.

## Prescription workflow

1. A doctor creates a prescription record.
2. The prescription is associated with the relevant child and doctor.
3. The doctor specifies its type, title, and instructions.
4. Draft and status information is maintained.
5. The prescription can be reviewed through the relevant family or clinical workspace.

## Parent complaint workflow

1. A parent submits a concern.
2. The complaint enters the complaint-management workflow.
3. An eligible doctor can claim an available complaint.
4. The complaint status is updated as it progresses.
5. The care team can coordinate the appropriate follow-up.

## Game assignment workflow

1. An activity is associated with a child.
2. A parent or authorized workflow releases the assignment.
3. The child starts the activity.
4. A game session is created.
5. Session information is recorded.
6. The completed session updates the associated activity records.
7. Progress information can contribute to analytics and reporting.

---

# 🧰 Technology Stack

NeuroBloom uses a modern JavaScript-based full-stack architecture.

The versions below reflect the dependency ranges declared in the current frontend package manifest.

## Frontend

| Technology           | Version range in project | Purpose                                 |
| -------------------- | -----------------------: | --------------------------------------- |
| React                |                  ^19.3.1 | Component-based user interface          |
| React DOM            |                  ^19.3.1 | Browser rendering                       |
| React Router DOM     |                  ^7.18.7 | Client-side navigation                  |
| Vite                 |                   ^8.4.0 | Development server and production build |
| Tailwind CSS         |                   ^4.3.5 | Utility-first styling                   |
| Tailwind Vite Plugin |                   ^4.3.5 | Tailwind integration with Vite          |
| Lucide React         |                  ^1.88.0 | Interface icons                         |
| Recharts             |                  ^3.11.3 | Data visualization and analytics        |

## Backend and Database

| Technology                 | Purpose                                |
| -------------------------- | -------------------------------------- |
| Supabase                   | Backend-as-a-Service                   |
| Supabase JavaScript Client | Frontend-to-backend communication      |
| PostgreSQL                 | Relational database                    |
| Supabase Auth              | Authentication and session management  |
| PostgreSQL Functions / RPC | Database-backed workflows              |
| Row Level Security         | Database-level access-policy mechanism |

The application uses `@supabase/supabase-js` for connecting the frontend to the Supabase project.

## Reporting and Document Generation

| Technology      | Purpose                         |
| --------------- | ------------------------------- |
| jsPDF           | PDF document generation         |
| jsPDF AutoTable | Structured PDF table generation |

## Development and Build Tools

| Technology | Purpose                              |
| ---------- | ------------------------------------ |
| Node.js    | JavaScript runtime                   |
| npm        | Dependency and package management    |
| Oxlint     | JavaScript and JSX linting           |
| Git        | Source-code version control          |
| GitHub     | Repository hosting and collaboration |
| Vercel     | Production deployment and hosting    |

## Deployment Infrastructure

- GitHub repository integration
- Vercel production deployment
- Vite production build
- Environment-based Supabase configuration
- Static frontend hosting through Vercel

---

# 🏗️ System Architecture

NeuroBloom follows a frontend–backend architecture.

```mermaid
flowchart TB
    U[Application Users]

    U --> P[Parent Portal]
    U --> C[Child Portal]
    U --> D[Doctor Portal]
    U --> A[Admin Portal]

    P --> F[React Application]
    C --> F
    D --> F
    A --> F

    F --> R[React Router]
    F --> M[Modular UI Components]
    F --> S[Supabase JavaScript Client]

    M --> AN[Analytics Dashboard]
    M --> PW[Portal Workflows]
    M --> GP[Game Player]

    S --> AUTH[Supabase Auth]
    S --> DB[PostgreSQL Database]
    S --> RPC[PostgreSQL RPC Functions]

    DB --> DATA[Clinical and Developmental Records]
    RPC --> WF[Database-Backed Workflows]

    F --> V[Vercel Hosting]
    DB --> SB[Supabase Infrastructure]
```

### Architecture layers

**Presentation layer**

React components and role-based workspaces provide the application's interface.

**Navigation layer**

React Router manages client-side navigation.

**Application workflow layer**

Dedicated modules manage application workflows, analytics, and gameplay.

**Backend integration layer**

Supabase JavaScript Client connects the frontend to backend services.

**Database layer**

PostgreSQL stores application records and supports relational workflows.

**Business logic layer**

PostgreSQL functions and RPC operations implement important database-backed actions.

**Deployment layer**

Vercel hosts the production frontend, while Supabase provides backend infrastructure.

---

# 🗄️ Database and Backend Architecture

Supabase provides the backend foundation for NeuroBloom.

The application uses relational records to organize relationships between children, parents, doctors, assignments, clinical information, and activity sessions.

### Important functional data domains

| Data domain                | Responsibility                      |
| -------------------------- | ----------------------------------- |
| User profiles              | User identity and application roles |
| Children                   | Child-related records               |
| Parent–child relationships | Family associations                 |
| Doctor assignments         | Doctor and patient associations     |
| Game assignments           | Activity allocation and release     |
| Game sessions              | Activity-session tracking           |
| Clinical assessments       | Clinical documentation              |
| Care plans                 | Structured care information         |
| Prescriptions              | Clinical instructions               |
| Parent complaints          | Family concern management           |
| Care messages              | Parent–doctor communication         |
| Analytics records          | Progress and activity insights      |

The exact database schema is defined by the Supabase project and its SQL migrations.

### Database functions and RPC workflows

The project includes database functions for important operations, including:

| Function                         | Purpose                                             |
| -------------------------------- | --------------------------------------------------- |
| `claim_parent_complaint`         | Claim an available parent complaint                 |
| `parent_release_game_assignment` | Release a game assignment through a parent workflow |
| `start_child_game_session`       | Initiate a child game session                       |
| `finish_child_game_session`      | Complete and update a game session                  |

These functions centralize important workflow operations in the database.

### Why database-backed workflows?

Database-backed operations help maintain consistent records and provide a centralized location for workflow logic.

They are particularly useful for:

- Updating related records.
- Validating workflow conditions.
- Maintaining session information.
- Coordinating parent and child activity.
- Managing complaint status transitions.
- Reducing dependence on frontend-only state.

---

# 📁 Project Structure

The repository is organized into separate frontend and database areas.

```text
neurobloom-360/
│
├── frontend/
│   │
│   ├── public/
│   │   └── Static assets and public resources
│   │
│   ├── src/
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   │
│   │   ├── GamePlayer.jsx
│   │   │
│   │   ├── AnalyticsDashboard.jsx
│   │   ├── AnalyticsDashboard.css
│   │   │
│   │   ├── PortalWorkflows.jsx
│   │   │
│   │   └── Additional application components
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── .gitignore
│
├── supabase/
│   │
│   └── migrations/
│       └── 202612090001_parent_child_workflows.sql
│
├── README.md
└── .gitignore
```

### Important frontend files

| File                     | Responsibility                                                     |
| ------------------------ | ------------------------------------------------------------------ |
| `App.jsx`                | Main application entry component and primary application workflows |
| `App.css`                | Main application styling                                           |
| `GamePlayer.jsx`         | Game and session experience                                        |
| `AnalyticsDashboard.jsx` | Analytics dashboard                                                |
| `AnalyticsDashboard.css` | Analytics-specific styling                                         |
| `PortalWorkflows.jsx`    | Portal and workflow-related components                             |

### Database migration

`202612090001_parent_child_workflows.sql` contains database changes associated with parent–child workflows.

Database migrations should be maintained in version control so that database changes can be tracked and reproduced across environments.

---

# ⚙️ Getting Started

Follow these instructions to run NeuroBloom locally.

## Prerequisites

Install the following tools before beginning:

| Requirement      | Purpose                                |
| ---------------- | -------------------------------------- |
| Node.js          | JavaScript runtime                     |
| npm              | Package management                     |
| Git              | Repository cloning and version control |
| Supabase account | Backend and database services          |
| Code editor      | Development environment                |

Use a Node.js release supported by the installed Vite version.

Check your installed versions:

```bash
node --version
npm --version
git --version
```

## Step 1: Clone the repository

```bash
git clone https://github.com/Ayushcodes-hub/neurobloom-360.git
```

## Step 2: Navigate to the project

```bash
cd neurobloom-360/frontend
```

## Step 3: Install dependencies

For a clean installation using the committed lockfile:

```bash
npm ci
```

Alternatively:

```bash
npm install
```

## Step 4: Configure environment variables

Create a `.env.local` file inside the `frontend` directory.

Add the Supabase configuration:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_or_publishable_key
```

Replace the placeholder values with the credentials from your own Supabase project.

## Step 5: Start the development server

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

Open the URL in your browser.

---

# 🔑 Environment Configuration

NeuroBloom uses Vite environment variables to configure the Supabase connection.

### Required variables

| Variable                 | Description                |
| ------------------------ | -------------------------- |
| `VITE_SUPABASE_URL`      | Supabase project URL       |
| `VITE_SUPABASE_ANON_KEY` | Supabase public client key |

### Example configuration

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-client-key
```

### Where to obtain the credentials

1. Open the Supabase dashboard.
2. Select your project.
3. Navigate to Project Settings.
4. Open the API or API Keys section.
5. Copy the project URL.
6. Copy the appropriate public client key.

### Important configuration notes

- Keep `.env.local` out of version control.
- Never commit actual credentials.
- Do not expose a Supabase service-role or secret key through a `VITE_` variable.
- Configure environment variables separately for local development and production.
- Ensure the frontend is connected to the intended Supabase project.

A `.env.example` file containing placeholders can be maintained to help other developers configure the project.

---

# 🗃️ Database Setup

NeuroBloom relies on Supabase for its backend functionality.

## Step 1: Create a Supabase project

Create a project through:

[https://supabase.com](https://supabase.com)

## Step 2: Configure the frontend connection

Obtain the project URL and public client key.

Add both values to `frontend/.env.local`.

## Step 3: Apply database migrations

The repository contains SQL migration files under:

```text
supabase/migrations/
```

The parent–child workflow migration is:

```text
202612090001_parent_child_workflows.sql
```

Apply pending migrations to the intended Supabase database before using workflows that depend on them.

You can use the Supabase SQL Editor to review and execute the migration, or use the Supabase CLI in a linked project.

For CLI-based migration management:

```bash
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase db push
```

Use the correct project reference and review pending migrations before applying them.

## Step 4: Verify database objects

Confirm that the required tables, relationships, functions, and policies exist.

In particular, verify the database functions used by the application:

- `claim_parent_complaint`
- `parent_release_game_assignment`
- `start_child_game_session`
- `finish_child_game_session`

## Step 5: Verify the application connection

Run the frontend and test the workflows that depend on Supabase.

A successful frontend build alone does not guarantee that database migrations or backend configuration are complete.

---

# ▶️ Running the Application

Navigate to the frontend directory:

```bash
cd frontend
```

### Development mode

```bash
npm run dev
```

### Production build

```bash
npm run build
```

### Production preview

```bash
npm run preview
```

### Code linting

```bash
npm run lint
```

---

# 📜 Available Scripts

The frontend package provides the following npm scripts:

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Starts the Vite development server    |
| `npm run build`   | Generates the production build        |
| `npm run preview` | Locally previews the production build |
| `npm run lint`    | Runs Oxlint against the project       |

---

# ☁️ Deployment

NeuroBloom's frontend is deployed through Vercel and connected to the GitHub repository.

**Production URL:**

[https://nuerobloom-psi.vercel.app](https://nuerobloom-psi.vercel.app)

## Deployment architecture

```text
GitHub Repository
       |
       v
Vercel Project
       |
       v
Vite Production Build
       |
       v
Static Production Assets
       |
       v
Live NeuroBloom Application
       |
       v
Supabase Backend
```

## Deploy using Vercel CLI

Install the Vercel CLI:

```bash
npm install -g vercel
```

Authenticate:

```bash
vercel login
```

Navigate to the frontend directory:

```bash
cd frontend
```

Link the existing Vercel project:

```bash
vercel link
```

Check environment variables:

```bash
vercel env ls
```

Configure the following variables for the Production environment:

```text
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

Build the application:

```bash
npm run build
```

Deploy to production:

```bash
vercel --prod
```

## Vercel build configuration

| Setting          | Value           |
| ---------------- | --------------- |
| Framework Preset | Vite            |
| Root Directory   | `frontend`      |
| Install Command  | `npm install`   |
| Build Command    | `npm run build` |
| Output Directory | `dist`          |

If configuring Vercel from the repository root, ensure that its Root Directory is set to `frontend`.

## Verify deployment

Check the production response:

```bash
vercel curl https://nuerobloom-psi.vercel.app
```

Inspect a deployment:

```bash
vercel inspect YOUR_DEPLOYMENT_URL --logs
```

---

# 🔄 Application Workflows

The application brings several interconnected workflows into one environment.

### Parent and child relationship workflow

```mermaid
flowchart TD
    A[Parent Account] --> B[Family Workspace]
    B --> C[Child Record]
    C --> D[Assigned Activities]
    D --> E[Activity Released]
    E --> F[Child Starts Game]
    F --> G[Game Session]
    G --> H[Session Completion]
    H --> I[Progress Information]
    I --> J[Parent Dashboard]
```

### Clinical workflow

```mermaid
flowchart TD
    A[Doctor Workspace] --> B[Assigned Child]
    B --> C[Clinical Assessment]
    C --> D[Care Plan]
    D --> E[Prescription]
    E --> F[Family Review]
    F --> G[Ongoing Care Coordination]
```

### Complaint-management workflow

```mermaid
flowchart TD
    A[Parent Submits Complaint] --> B[Complaint Record]
    B --> C[Doctor Reviews]
    C --> D[Complaint Claimed]
    D --> E[Under Review]
    E --> F[Information or Follow-up]
    F --> G[Reviewed]
    G --> H[Closed]
```

---

# 📊 Reporting and Analytics

Analytics are an important part of NeuroBloom's approach to developmental progress monitoring.

The project includes a dedicated analytics dashboard and uses Recharts for data visualization.

### Analytics objectives

- Present activity-related information in a visual format.
- Make progress information easier to interpret.
- Support monitoring of game sessions.
- Organize developmental information for review.
- Help parents and professionals follow relevant activity records.

### Reporting technologies

**Recharts**

Used as the charting library for React-based data visualizations.

**jsPDF**

Provides PDF document-generation functionality.

**jsPDF AutoTable**

Supports structured table layouts in generated PDF documents.

The accuracy of reports depends on the quality, completeness, and consistency of the underlying database records.

---

# 🧑‍💻 Development Guidelines

The following guidelines help maintain consistency as the project evolves.

## Component organization

- Keep major application responsibilities separated into reusable components.
- Avoid duplicating workflow logic across multiple portals.
- Keep component responsibilities understandable.
- Separate complex workflows from presentation where practical.

## Database development

- Maintain database changes through version-controlled migrations.
- Use consistent table and column naming.
- Preserve relationships between related records.
- Verify RPC function parameters and return values against frontend calls.
- Test database workflows after schema changes.

## Frontend development

- Use the existing React component architecture.
- Follow established styling conventions.
- Use React Router for navigation.
- Use Supabase client operations consistently.
- Provide clear loading, success, and error states.
- Keep environment-specific configuration outside committed source files.

## Git workflow

A recommended feature-development process:

```bash
git checkout main
git pull origin main

git checkout -b feature/your-feature-name

# Make changes

git add .
git commit -m "Describe your changes"

git push origin feature/your-feature-name
```

Create a pull request into `main` after reviewing and testing the changes.

---

# 🧪 Testing and Verification

Every significant change should be verified before deployment.

### Frontend verification

- [ ] Application starts successfully.
- [ ] Production build completes.
- [ ] Navigation works correctly.
- [ ] Relevant portal views render.
- [ ] Loading and error states are handled.
- [ ] Forms validate expected inputs.
- [ ] No unexpected browser console errors occur.

### Backend verification

- [ ] Supabase connection works.
- [ ] Required tables exist.
- [ ] Database relationships are correct.
- [ ] RPC function signatures match frontend calls.
- [ ] Inserts and updates persist correctly.
- [ ] Workflow status changes are recorded.
- [ ] Parent–child associations are correct.

### Deployment verification

- [ ] Production environment variables are configured.
- [ ] Vercel production build succeeds.
- [ ] Production URL responds.
- [ ] Authentication works in production.
- [ ] Database-backed operations work in production.
- [ ] The live application uses the intended Supabase project.

### Run project checks

```bash
npm run lint
npm run build
```

---

# 🛠️ Troubleshooting

## 1. Supabase connection error

**Possible causes:**

- Incorrect project URL.
- Missing public client key.
- Incorrect environment-variable names.
- Production environment variables not configured.
- Frontend was not rebuilt after changing environment variables.

**Resolution:**

Verify:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Restart the development server or trigger a fresh production deployment.

## 2. Database relation does not exist

**Possible cause:**

The required migration has not been applied to the connected Supabase project.

**Resolution:**

Review the migration files and apply pending database changes.

## 3. RPC function not found

**Possible causes:**

- The function has not been created.
- The function name is incorrect.
- The parameter signature does not match.
- The frontend is connected to a different Supabase project.

**Resolution:**

Verify the function definition in the Supabase database and compare its arguments with the frontend RPC call.

## 4. Vercel project not linked

Run:

```bash
vercel link
```

Select the correct team and existing project.

## 5. Vercel environment variables missing

Check:

```bash
vercel env ls
```

Add missing Production variables:

```bash
vercel env add VITE_SUPABASE_URL production
vercel env add VITE_SUPABASE_ANON_KEY production
```

## 6. Production application is outdated

Deploy the latest intended source:

```bash
npm run build
vercel --prod
```

Verify that the production alias points to the latest successful deployment.

---

# 🔐 Privacy, Security and Responsible Use

NeuroBloom is designed for a domain involving children, families, and clinical information. Responsible handling of information is therefore an important part of its continued development.

The following principles should guide future implementation and production operation:

- Use appropriate authentication and role-aware application workflows.
- Review database access policies for every sensitive data table.
- Maintain appropriate parent–child and doctor–patient associations.
- Avoid exposing private clinical information in public interfaces.
- Never expose privileged backend credentials in browser-side code.
- Use HTTPS for deployed application traffic.
- Review logging and error-reporting practices to avoid recording sensitive information.
- Apply appropriate data-retention and consent requirements.
- Test access rules using representative user roles before production use.

**Important:** The frontend is not a substitute for database-level authorization. Supabase database policies and backend functions must be reviewed and validated independently.

NeuroBloom is a software platform, not a medical device or a substitute for professional medical advice, diagnosis, or treatment. Clinical decisions must remain under the supervision of qualified healthcare professionals.

Do not use the platform with real patient information until the necessary privacy, regulatory, clinical, and operational requirements have been assessed.

---

# 🔮 Future Enhancements

NeuroBloom is designed to be extensible. The following areas represent potential directions for future development and should not be interpreted as already implemented functionality.

### 1. AI-Assisted Developmental Insights

- Responsible AI-assisted summarization of developmental records.
- Context-aware activity recommendations.
- Pattern identification in longitudinal activity data.
- Caregiver-facing explanations of progress information.
- Clinician-reviewed insights with appropriate limitations.

### 2. Advanced Analytics

- Longitudinal developmental progress visualizations.
- More comprehensive activity-completion analytics.
- Customizable progress reports.
- Comparative activity trends.
- Improved reporting filters.

### 3. Expanded Clinical Workflows

- More comprehensive assessment templates.
- Structured clinical note management.
- Follow-up scheduling.
- Improved care-plan version management.
- Additional clinical collaboration tools.

### 4. Enhanced Family Experience

- Improved notifications.
- More comprehensive parent–doctor messaging.
- Appointment reminders.
- Family activity summaries.
- Better accessibility support.

### 5. Developmental Activity Expansion

- Additional interactive games.
- Configurable difficulty progression.
- Expanded activity categories.
- More detailed session analytics.
- Richer activity feedback.

### 6. Platform Infrastructure

- Automated testing.
- Continuous integration and delivery.
- Improved monitoring and observability.
- More extensive database migration testing.
- Performance optimization and code splitting.
- Expanded documentation.

---

# 🤝 Contributing

Contributions, suggestions, and constructive feedback are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test the affected functionality.
5. Run the lint and production build commands.
6. Commit your changes with a descriptive message.
7. Open a pull request.

### Contribution principles

- Keep changes focused and understandable.
- Preserve existing working functionality.
- Avoid committing environment files or credentials.
- Include database migrations when changing the schema.
- Verify frontend and backend compatibility.
- Document new workflows and configuration requirements.

For significant changes, open an issue or discuss the proposed implementation before beginning development.

---

# 📄 License

No open-source license has currently been specified in this repository.

Until a license is added, the project should not be assumed to be available for unrestricted reuse, redistribution, or modification.

A suitable license should be selected by the project owner before public reuse is permitted.

---

# 🙌 Acknowledgements

NeuroBloom is built upon the work of the open-source development ecosystem.

We acknowledge the communities and maintainers behind:

- React
- Vite
- Tailwind CSS
- React Router
- Supabase
- PostgreSQL
- Recharts
- Lucide
- jsPDF
- Oxlint
- Git
- GitHub
- Vercel

Their tools and documentation provide the foundation for developing, maintaining, and deploying modern web applications.

---

# 🌸 NeuroBloom 360

\<p align="center">   \<strong>Connecting Care. Encouraging Growth. Supporting Every Journey.\</strong> \</p>

\<p align="center">   🌐 \<a href="[https://nuerobloom-psi.vercel.app](https://nuerobloom-psi.vercel.app)">Visit NeuroBloom\</a>   \<br />   💻 \<a href="[https://github.com/Ayushcodes-hub/neurobloom-360](https://github.com/Ayushcodes-hub/neurobloom-360)">Explore the Source Code\</a> \</p>

\<p align="center">
&#x20; \<sub>Built with purpose, technology, and a commitment to more connected developmental care.\</sub>
\</p>
