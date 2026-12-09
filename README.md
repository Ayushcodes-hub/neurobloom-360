
<!-- ========================================================= -->
<!-- NEUROBLOOM — PROJECT README                               -->
<!-- ========================================================= -->

<div align="center">

# 🌱 NeuroBloom

### An AI-Assisted Child Development, Cognitive Engagement & Caregiver Support Platform

**Empowering children's developmental journeys through connected care, structured activities, clinical collaboration, and meaningful progress insights.**

<br/>

[![Live Application](https://img.shields.io/badge/🌐_Live_Application-Visit_NeuroBloom-16A085?style=for-the-badge)](https://nuerobloom-psi.vercel.app/)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github)](https://github.com/Ayushcodes-hub/neurobloom-360)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Frontend_Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-Backend_&_Database-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Deployment](https://img.shields.io/badge/Deployment-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/)

<br/>

**A connected digital environment for children, parents, doctors, and administrators.**

<br/>

[🚀 Explore the Platform](https://nuerobloom-psi.vercel.app/)
&nbsp; • &nbsp;
[📖 Documentation](#-table-of-contents)
&nbsp; • &nbsp;
[⚙️ Installation](#-installation-and-local-development)
&nbsp; • &nbsp;
[🛡️ Security](#-security-and-privacy)

</div>

---

# 📑 Table of Contents

| No. | Section | Description |
|---|---|---|
| 01 | [Introduction](#-introduction) | Project vision and purpose |
| 02 | [Problem Statement](#-problem-statement) | Challenges addressed by NeuroBloom |
| 03 | [Our Solution](#-our-solution) | Platform approach |
| 04 | [Objectives](#-project-objectives) | Main project goals |
| 05 | [Core Features](#-core-platform-features) | Platform-wide functionality |
| 06 | [Role-Based Portals](#-role-based-portals) | Parent, Child, Doctor and Admin |
| 07 | [Parent Portal](#-parent-portal) | Family and caregiver workspace |
| 08 | [Child Portal](#-child-portal) | Activities and game experiences |
| 09 | [Doctor Portal](#-doctor-portal) | Clinical coordination workspace |
| 10 | [Admin Portal](#-admin-portal) | Administrative workspace |
| 11 | [End-to-End Workflows](#-end-to-end-platform-workflows) | Connected platform processes |
| 12 | [Game and Activity System](#-game-and-activity-system) | Assignment and session tracking |
| 13 | [Clinical Coordination](#-clinical-coordination) | Complaints, care plans and prescriptions |
| 14 | [Analytics](#-analytics-and-progress-monitoring) | Activity and progress insights |
| 15 | [Architecture](#-system-architecture) | Technical design |
| 16 | [Technology Stack](#-technology-stack) | Tools and frameworks |
| 17 | [Database](#-database-and-data-management) | Supabase and PostgreSQL |
| 18 | [Authentication](#-authentication-and-authorization) | User identity and roles |
| 19 | [Security](#-security-and-privacy) | Data protection |
| 20 | [Project Structure](#-project-structure) | Repository organization |
| 21 | [Installation](#-installation-and-local-development) | Local setup |
| 22 | [Environment Variables](#-environment-configuration) | Supabase configuration |
| 23 | [Database Setup](#-supabase-setup-and-migrations) | Migration instructions |
| 24 | [Running the Project](#-running-the-application) | Development commands |
| 25 | [Deployment](#-deployment) | Vercel deployment |
| 26 | [Testing](#-testing-and-validation) | Verification checklist |
| 27 | [Troubleshooting](#-troubleshooting) | Common problems |
| 28 | [Limitations](#-current-scope-and-limitations) | Responsible project scope |
| 29 | [Future Scope](#-future-enhancements-and-roadmap) | Planned improvements |
| 30 | [Contributing](#-contributing) | Contribution guidelines |
| 31 | [Acknowledgements](#-acknowledgements) | Credits |
| 32 | [License](#-license) | Licensing information |

---

# 🌱 Introduction

**NeuroBloom** is a digital child-development and caregiver-support platform designed to bring families, children, and healthcare professionals into a connected environment.

Child development involves more than isolated appointments or occasional assessments. It requires consistent engagement, structured activities, communication between caregivers and professionals, and the ability to understand progress over time.

However, information about a child's development and care activities can become fragmented across different people, records, and communication channels.

NeuroBloom aims to address this fragmentation through a unified platform with role-specific workspaces.

The system brings together:

- Family and child information management.
- Structured cognitive engagement activities.
- Game-based learning experiences.
- Doctor-assigned activities.
- Appointment and care-plan coordination.
- Prescription-related workflows.
- Parent-to-care-team communication.
- Progress reports and activity analytics.
- Role-based access and account management.

The platform is designed around a simple principle:

> Every child deserves a connected developmental journey, supported by informed caregivers, structured engagement, and coordinated professional care.

## 🌍 Platform Identity

| Attribute | Details |
|---|---|
| Product Name | NeuroBloom |
| Repository | neurobloom-360 |
| Project Category | Child Development and Caregiver Support |
| Application Type | Full-stack Web Application |
| Frontend Architecture | React-based Single Page Application |
| Backend Platform | Supabase |
| Database | PostgreSQL |
| Authentication | Supabase Auth |
| Hosting | Vercel |
| Primary Users | Parents, Children, Doctors and Administrators |
| Application Model | Role-based, workflow-oriented platform |

---

# ❗ Problem Statement

Child development and care coordination can involve several independent stakeholders.

Parents manage day-to-day activities, children participate in structured exercises, and doctors provide professional guidance. When these interactions are disconnected, it becomes difficult to maintain a consistent picture of the child's activities and care journey.

## Key Challenges

### 1. Fragmented Information

Child information, appointments, activity records, and care-related updates may be maintained in separate places.

### 2. Limited Caregiver Visibility

Parents need an organized way to understand assigned activities, review progress, and stay informed about care-related updates.

### 3. Inconsistent Activity Engagement

Children benefit from structured and engaging activities. Without organized assignment and tracking workflows, maintaining consistency can become difficult.

### 4. Disconnected Clinical Coordination

Parents and healthcare professionals need a structured communication and review process for concerns and follow-up.

### 5. Limited Progress Visibility

Activity participation, attempts, completion, and performance information can be difficult to interpret when records are scattered.

### 6. Role and Privacy Challenges

Different users should access different information according to their responsibilities. A parent, child, doctor, and administrator should not automatically receive identical access.

---

# 💡 Our Solution

NeuroBloom provides a unified platform that connects family engagement, child activities, and professional coordination.

Instead of creating separate disconnected systems, the platform organizes interactions through role-specific portals.

<details>
<summary><strong>🌱 Explore the platform's central idea</strong></summary>

NeuroBloom connects four important participants:

- **Parents:** Coordinate family information, children, activities, appointments, and care-related communication.
- **Children:** Participate in assigned activities and interactive game sessions.
- **Doctors:** Review assigned patients, coordinate care, and respond to parent-submitted concerns.
- **Administrators:** Access the administrative workspace according to their configured permissions.

The platform uses a shared application and database foundation while presenting different workflows according to the user's role.

</details>

---

# 🎯 Project Objectives

1. Develop a unified digital platform for child-development engagement and caregiver support.
2. Create separate role-based experiences for parents, children, doctors, and administrators.
3. Support structured activity assignment and completion tracking.
4. Provide interactive game-based engagement experiences.
5. Enable parents to communicate concerns to the care team.
6. Organize appointments, care plans, and prescription-related information.
7. Provide activity-level analytics and progress reports.
8. Implement authentication and role-aware application navigation.
9. Use database-level authorization to protect sensitive records.
10. Establish a foundation for future responsible AI-assisted insights.

---

# ✨ Core Platform Features

<table>
<tr>
<th>Feature</th>
<th>Description</th>
<th>Primary Users</th>
</tr>
<tr>
<td>👨‍👩‍👧 Family Management</td>
<td>Organized access to family and linked-child information.</td>
<td>Parents</td>
</tr>
<tr>
<td>🎮 Interactive Activities</td>
<td>Structured child engagement through assigned activities and games.</td>
<td>Children, Parents, Doctors</td>
</tr>
<tr>
<td>📋 Activity Assignment</td>
<td>Assignment and release workflows for child activities.</td>
<td>Parents, Doctors</td>
</tr>
<tr>
<td>📅 Appointments</td>
<td>Appointment-related information and coordination.</td>
<td>Parents, Doctors</td>
</tr>
<tr>
<td>🩺 Care Plans</td>
<td>Organized care-plan information and related workflows.</td>
<td>Parents, Doctors</td>
</tr>
<tr>
<td>💊 Prescriptions</td>
<td>Prescription-related records and access workflows.</td>
<td>Parents, Doctors</td>
</tr>
<tr>
<td>💬 Contact Care Team</td>
<td>Structured submission and review of parent concerns.</td>
<td>Parents, Doctors</td>
</tr>
<tr>
<td>📊 Analytics</td>
<td>Activity participation and progress-oriented reporting.</td>
<td>Parents, Doctors</td>
</tr>
<tr>
<td>📄 Progress Reports</td>
<td>Organized presentation of activity and progress information.</td>
<td>Parents, Doctors</td>
</tr>
<tr>
<td>🔐 Role-Based Access</td>
<td>Role-aware application experiences and data access policies.</td>
<td>All Users</td>
</tr>
</table>

---

# 👥 Role-Based Portals

NeuroBloom follows a role-oriented architecture.

Each account receives an application experience based on its assigned role.

## Portal Overview

| Portal | Main Responsibility |
|---|---|
| Parent Portal | Family coordination and caregiver engagement |
| Child Portal | Assigned activities and interactive sessions |
| Doctor Portal | Patient coordination and clinical workflows |
| Admin Portal | Platform administration and oversight |

### Role-Based Navigation

The interface is organized around the user's responsibilities rather than showing every platform feature to every account.

This improves usability and creates a clearer separation between family, child, professional, and administrative workflows.

**Important:** Frontend role-based navigation is not a substitute for database authorization. Supabase policies and server-side permissions must independently enforce access.

---

# 👨‍👩‍👧 Parent Portal

The Parent Portal acts as the caregiver's central workspace.

It helps parents coordinate their children's activities and access relevant care-related information.

## Parent Portal Modules

| Module | Purpose |
|---|---|
| Family Overview | Central family dashboard |
| My Children | Linked-child information |
| Assigned Activities | View activities assigned to children |
| Appointments | Appointment-related information |
| Care Plans | Review available care-plan records |
| Prescriptions | Access permitted prescription information |
| Progress Reports | Review progress-oriented reports |
| Analytics | Understand activity-level trends |
| Contact Care Team | Submit concerns for professional review |
| Family Safety Resources | Access caregiver-oriented resources |
| Family Care Centre | Centralized family support workspace |

## 1. Family Overview

Provides a consolidated view of the parent's family workspace.

It is intended to make important child and care-related information easier to access.

## 2. My Children

Allows parents to access information about children linked to their account.

The intended relationship is:

- A parent signs in.
- The application identifies the authenticated account.
- Linked children are retrieved.
- The parent accesses permitted child information.

Parents should only access children associated with their account through verified database relationships and authorization policies.

## 3. Assigned Activities

Parents can access activities assigned to their children and participate in the activity coordination process.

The activity workflow supports the concept of releasing an assignment for the child to begin.

## 4. Appointments

Provides an organized place for appointment-related information and coordination.

## 5. Care Plans

Provides a centralized workspace for care-plan-related information.

## 6. Prescriptions

Provides a dedicated area for prescription-related records, subject to the applicable database permissions and clinical workflows.

## 7. Progress Reports

Presents available child activity and progress information in a more organized format.

## 8. Analytics

Provides activity-oriented insights to help caregivers understand participation and engagement.

These indicators should not be interpreted as medical diagnoses or validated clinical assessments.

## 9. Contact Care Team

Allows parents to submit concerns to the care team.

The workflow is designed to support structured submission, professional review, and follow-up.

## 10. Family Safety Resources

Provides a dedicated place for caregiver-oriented information and resources.

## 11. Family Care Centre

Acts as a centralized navigation area for family support and care-related features.

---

# 🧒 Child Portal

The Child Portal is designed around participation and engagement.

Its primary purpose is to provide children with access to activities assigned through the platform.

## Child Portal Capabilities

- Access assigned activities.
- Start available activity sessions.
- Participate in interactive games.
- Record session completion.
- Track activity attempts.
- Capture available performance information.
- Support structured engagement through game-based interactions.

## Child Activity Experience

The general experience follows this process:

1. The child signs in.
2. The application identifies the child's account and permissions.
3. Available activities are retrieved.
4. The child selects an available activity.
5. A game or activity session begins.
6. Session activity is recorded.
7. The session is completed.
8. Available progress information can be reviewed through the relevant portal.

The child-facing experience should prioritize simplicity, clarity, accessibility, and age-appropriate interactions.

---

# 🩺 Doctor Portal

The Doctor Portal provides a professional workspace for patient coordination and care-related workflows.

It is intended to help doctors interact with assigned patients and review relevant information.

## Doctor Portal Areas

### 1. Assigned Patients

Provides access to patient information associated with the doctor's authorized assignments.

### 2. Clinical Assessments

Provides a workspace for assessment-related information and documentation.

### 3. Care Plans

Supports the creation, organization, and review of care-plan-related information where the corresponding workflow and permissions are configured.

### 4. Prescriptions

Provides access to prescription-related workflows subject to database permissions.

### 5. Parent Complaints

Doctors can review concerns submitted by parents.

The complaint workflow includes structured statuses and an assignment/review process.

### 6. Care-Team Communication

Supports coordination around submitted concerns and follow-up information.

### 7. Progress Information

Allows professionals to access available activity and progress records according to their permissions.

**Clinical boundary:** NeuroBloom is a coordination and engagement platform. The application does not independently establish a medical diagnosis or replace professional judgment.

---

# 🛡️ Admin Portal

The Admin Portal represents the administrative workspace of the platform.

Its purpose is to support authorized administrative operations and platform-level oversight.

Administrative capabilities depend on the configured application role, database schema, and Supabase authorization policies.

The administrative workspace is separated from family-facing and child-facing experiences to support a clearer responsibility structure.

Administrative permissions must be explicitly defined and tested. Merely hiding a page from a non-admin user does not secure the underlying data.

---

# 🔄 End-to-End Platform Workflows

NeuroBloom is designed as a connected system rather than a collection of independent pages.

The following workflows explain how its primary user journeys fit together.

## Workflow 1: Parent Registration and Family Access

```mermaid
flowchart TD
    A["Parent opens NeuroBloom"] --> B["Registration or Login"]
    B --> C["Supabase Authentication"]
    C --> D["Authenticated User Session"]
    D --> E["Parent Workspace"]
    E --> F["Retrieve Linked Children"]
    F --> G["Family Overview"]
    G --> H["Activities, Appointments and Care"]
```

The intended parent experience:

1. A parent creates an account or signs in.
2. Supabase authenticates the user.
3. The application retrieves the authenticated user's profile and role.
4. The parent workspace loads.
5. Linked children are retrieved through authorized relationships.
6. The parent accesses available family and care workflows.

## Workflow 2: Parent-to-Child Activity Assignment

```mermaid
flowchart TD
    A["Doctor or authorized workflow"] --> B["Activity Assignment"]
    B --> C["Assignment Record"]
    C --> D["Parent Reviews Assignment"]
    D --> E["Parent Releases Activity"]
    E --> F["Child Accesses Activity"]
    F --> G["Child Starts Session"]
    G --> H["Game or Activity Interaction"]
    H --> I["Session Completion"]
    I --> J["Activity Record Updated"]
    J --> K["Progress Information"]
```

This workflow connects activity assignment, caregiver coordination, and child participation.

## Workflow 3: Parent Complaint and Doctor Review

```mermaid
flowchart TD
    A["Parent opens Contact Care Team"] --> B["Submits Concern"]
    B --> C["Complaint Record Created"]
    C --> D["Complaint Status: Submitted"]
    D --> E["Doctor Reviews Available Queue"]
    E --> F["Doctor Claims Complaint"]
    F --> G["Under Review"]
    G --> H["Review or Request Information"]
    H --> I["Parent Follow-up if Needed"]
    I --> J["Doctor Continues Review"]
    J --> K["Reviewed or Closed"]
```

## Workflow 4: Clinical Coordination

```mermaid
flowchart TD
    A["Authorized Doctor"] --> B["Select Assigned Patient"]
    B --> C["Review Available Information"]
    C --> D["Clinical Assessment"]
    D --> E["Care Plan Workflow"]
    D --> F["Prescription Workflow"]
    E --> G["Authorized Parent Access"]
    F --> G
    G --> H["Ongoing Coordination"]
```

This represents the intended relationship between assessment, care planning, prescriptions, and caregiver access. The availability of each operation depends on the configured schema and permissions.

## Workflow 5: Activity Progress and Reporting

```mermaid
flowchart TD
    A["Child Activity Assignment"] --> B["Start Session"]
    B --> C["Record Activity"]
    C --> D["Finish Session"]
    D --> E["Store Available Metrics"]
    E --> F["Progress Data"]
    F --> G["Analytics Dashboard"]
    G --> H["Parent or Doctor Review"]
```

---

# 🎮 Game and Activity System

One of NeuroBloom's important engagement components is its structured activity and game workflow.

The purpose is to make participation more interactive while maintaining an organized record of activity sessions.

## Game Assignment Lifecycle

| Stage | Action |
|---|---|
| Assignment | An activity is associated with a child |
| Availability | The assignment becomes available through the relevant workflow |
| Release | The parent releases the assignment where required |
| Start | The child begins an activity session |
| Interaction | The child participates in the game |
| Recording | Available session information is captured |
| Completion | The child finishes the session |
| Reporting | Activity information becomes available for progress review |

## Session Information

The session workflow is designed to support recording information such as:

- Child and assignment relationship.
- Game or activity reference.
- Session start and completion.
- Attempt information.
- Correct-answer information where applicable.
- Hint usage where applicable.
- Session duration where available.
- Completion status.

The exact information recorded depends on the game implementation and database schema.

## Activity Integrity

Activity records should be associated with authenticated users and validated relationships.

A child should not be able to modify another child's sessions or complete assignments that do not belong to them.

These protections must be enforced through database policies and trusted database operations.

---

# 🩺 Clinical Coordination

NeuroBloom includes workflows intended to organize interactions between parents and healthcare professionals.

## Parent Complaint Lifecycle

The complaint workflow uses structured states, including:

| Status | Meaning |
|---|---|
| `submitted` | Parent has submitted a concern |
| `under_review` | The concern is being reviewed |
| `awaiting_information` | Additional information is needed |
| `reviewed` | The review has been completed |
| `closed` | The complaint workflow has been closed |

The exact transition rules should be enforced by the database and application workflow.

## Complaint Claiming

The platform includes a database operation named:

`claim_parent_complaint`

Its purpose is to support a controlled complaint-claiming process.

The intended sequence is:

1. A parent submits a concern.
2. The concern is stored as a complaint record.
3. An authorized doctor accesses the relevant review queue.
4. The doctor claims an available complaint.
5. The complaint becomes associated with the reviewing doctor.
6. The doctor proceeds with the review workflow.

## Clinical Workflow Areas

The platform includes dedicated areas for:

- Clinical assessments.
- Care plans.
- Prescriptions.
- Patient coordination.
- Parent-submitted concerns.
- Care-team communication.

These features require correctly configured database relationships, authorization policies, and workflow validation.

**Important:** Prescription and clinical information is sensitive. A visible portal or navigation item does not establish that its database permissions are correct. Every clinical table and operation must be independently tested.

---

# 📊 Analytics and Progress Monitoring

NeuroBloom provides a foundation for organizing activity and engagement information.

The objective is to make available records easier to understand.

## Analytics Areas

| Area | Purpose |
|---|---|
| Activity Participation | Understand participation in assigned activities |
| Session Completion | Review completed and incomplete sessions |
| Attempts | Understand available attempt records |
| Correct Answers | Review recorded response information |
| Hint Usage | Review recorded hint information |
| Duration | Understand session duration where available |
| Progress Reports | Present organized activity information |

## Analytics Principles

The platform should distinguish between:

**Engagement indicators**

- Activity participation.
- Session completion.
- Time spent.
- Attempts.
- Recorded interactions.

**Clinical outcomes**

- Medical diagnosis.
- Clinical improvement.
- Treatment effectiveness.
- Developmental assessment conclusions.

Engagement indicators are not automatically validated clinical outcomes.

NeuroBloom's analytics should support informed conversations, not replace professional evaluation.

---

# 🏗️ System Architecture

NeuroBloom uses a React frontend and Supabase backend architecture.

The frontend provides role-oriented user experiences, while Supabase provides authentication, PostgreSQL data storage, and database-level access controls.

## High-Level Architecture

```mermaid
flowchart TB
    U["Platform Users"]

    U --> P["Parent Portal"]
    U --> C["Child Portal"]
    U --> D["Doctor Portal"]
    U --> A["Admin Portal"]

    P --> F["React Application"]
    C --> F
    D --> F
    A --> F

    F --> R["Role-Aware Navigation"]
    R --> S["Supabase Client"]

    S --> AUTH["Supabase Authentication"]
    S --> DB["PostgreSQL Database"]

    DB --> RLS["Row Level Security"]
    DB --> RPC["PostgreSQL Functions / RPC"]

    RPC --> W["Workflow Operations"]
    W --> ACT["Activity and Game Sessions"]
    W --> COMP["Parent Complaints"]
    W --> CLIN["Clinical Coordination"]

    DB --> DATA["Application Records"]

    DATA --> DASH["Dashboards and Analytics"]
    DATA --> REPORT["Progress Information"]
```

## Architecture Layers

### 1. Presentation Layer

Built using React.

Responsibilities:

- Render role-specific interfaces.
- Display application data.
- Manage user interactions.
- Present forms and navigation.
- Display activity and analytics information.

### 2. Application Layer

Contains the frontend application logic.

Responsibilities:

- Manage authentication state.
- Determine the current application role.
- Load relevant data.
- Coordinate workflows.
- Handle user interactions.
- Present errors and status information.

### 3. Authentication Layer

Supabase Auth manages account authentication and user sessions.

Responsibilities:

- Registration.
- Login.
- Session management.
- Authenticated identity.
- Logout.

### 4. Database Layer

PostgreSQL stores application information.

Responsibilities:

- Store user-related records.
- Maintain parent-child relationships.
- Store assignments and sessions.
- Store complaint records.
- Maintain clinical workflow data.
- Support reporting and analytics.

### 5. Authorization Layer

Supabase Row Level Security and database permissions are responsible for enforcing access restrictions.

Responsibilities:

- Restrict access to authorized records.
- Protect family relationships.
- Separate role permissions.
- Protect clinical information.
- Validate database operations.

### 6. Workflow Layer

PostgreSQL functions and RPC operations support controlled application workflows.

Examples include assignment release, session lifecycle operations, and complaint claiming.

---

# 🧰 Technology Stack

NeuroBloom combines modern frontend technologies with a managed backend platform.

## Frontend

| Technology | Purpose |
|---|---|
| React | Component-based UI development |
| React DOM | Browser rendering |
| React Router DOM | Client-side navigation |
| Vite | Development server and production build |
| Tailwind CSS | Utility-first styling |
| Tailwind Vite Plugin | Tailwind integration with Vite |
| Lucide React | Interface icons |
| Recharts | Charts and data visualization |

## Backend and Database

| Technology | Purpose |
|---|---|
| Supabase | Backend platform |
| PostgreSQL | Relational database |
| Supabase Auth | Authentication |
| Supabase JavaScript SDK | Frontend-to-Supabase communication |
| PostgreSQL Functions | Database-side workflow operations |
| Supabase RPC | Controlled function invocation |
| Row Level Security | Database-level access control |

## Reporting and Utilities

| Technology | Purpose |
|---|---|
| jsPDF | PDF generation |
| jsPDF AutoTable | Tabular PDF reporting |
| Node.js | JavaScript runtime |
| npm | Dependency management |
| Git | Version control |
| GitHub | Source-code hosting |
| Vercel | Frontend deployment |
| Oxlint | Code linting |

## Declared Dependency Ranges

The following versions represent the dependency ranges supplied for the project. The current `frontend/package.json` and lockfile remain the authoritative source.

| Package | Declared Range |
|---|---|
| React | `^19.3.1` |
| React DOM | `^19.3.1` |
| React Router DOM | `^7.18.7` |
| Vite | `^8.4.0` |
| Tailwind CSS | `^4.3.5` |
| Tailwind Vite Plugin | `^4.3.5` |
| Lucide React | `^1.88.0` |
| Recharts | `^3.11.3` |
| Supabase JavaScript SDK | As declared in package manifest |
| jsPDF | As declared in package manifest |
| jsPDF AutoTable | As declared in package manifest |
| Oxlint | As declared in package manifest |

---

# 🗄️ Database and Data Management

NeuroBloom uses Supabase PostgreSQL as its primary data-storage platform.

The database is responsible for maintaining relationships between users, families, children, assignments, activity sessions, and care-related records.

## Database Responsibilities

- User and profile information.
- Role associations.
- Parent-child relationships.
- Doctor-patient relationships.
- Activity assignments.
- Game session records.
- Parent-submitted complaints.
- Clinical assessment information.
- Care-plan information.
- Prescription-related information.
- Reporting and analytics records.

## Relationship Model

The intended data relationships can be represented conceptually as follows:

```mermaid
erDiagram
    AUTH_USERS ||--o| USER_PROFILES : has
    USER_PROFILES ||--o{ PARENT_CHILD_LINKS : parent
    USER_PROFILES ||--o{ DOCTOR_PATIENT_LINKS : doctor

    PARENT_CHILD_LINKS }o--|| CHILD_PROFILES : links
    DOCTOR_PATIENT_LINKS }o--|| CHILD_PROFILES : assigns

    CHILD_PROFILES ||--o{ GAME_ASSIGNMENTS : receives
    GAME_ASSIGNMENTS ||--o{ GAME_SESSIONS : records

    CHILD_PROFILES ||--o{ PARENT_COMPLAINTS : subject
    USER_PROFILES ||--o{ PARENT_COMPLAINTS : submits

    CHILD_PROFILES ||--o{ CLINICAL_ASSESSMENTS : assessed
    CHILD_PROFILES ||--o{ CARE_PLANS : receives
    CHILD_PROFILES ||--o{ PRESCRIPTIONS : associated
```

This diagram is a conceptual relationship overview, not a replacement for the actual database schema. The deployed migration definitions determine the exact table names, columns, constraints, and relationships.

## Database Operations

The project includes workflow-oriented database functions such as:

| Function | Purpose |
|---|---|
| `claim_parent_complaint` | Supports authorized complaint claiming |
| `parent_release_game_assignment` | Supports parent release of a game assignment |
| `start_child_game_session` | Starts a child activity session |
| `finish_child_game_session` | Completes a child activity session |

These functions should validate the authenticated caller, associated records, and permitted transitions.

---

# 🔐 Authentication and Authorization

Authentication and authorization are separate responsibilities.

**Authentication** answers:

> Who is signed in?

**Authorization** answers:

> What is this user allowed to access or do?

NeuroBloom uses Supabase Auth for authentication and role-aware application logic for the user experience.

Database policies must enforce the actual permissions.

## Intended Role Separation

| Role | Intended Access |
|---|---|
| Parent | Their linked children and permitted family workflows |
| Child | Their own assigned activities and sessions |
| Doctor | Assigned patients and permitted clinical workflows |
| Admin | Authorized administrative operations |

## Parent-Child Access

A parent should not be able to retrieve information belonging to an unrelated family.

The application should validate the parent-child relationship before exposing child records.

## Doctor-Patient Access

A doctor should only access records permitted by the relevant assignment and authorization policies.

## Child Session Access

A child should only be able to interact with their own permitted assignments and sessions.

## Administrative Access

Administrative operations should require explicit administrative authorization.

## Important Authorization Rule

Never rely solely on:

- Hidden navigation items.
- Frontend role variables.
- Disabled buttons.
- Conditional React rendering.
- Client-side filters.

Sensitive operations must be protected at the database or trusted backend layer.

---

# 🛡️ Security and Privacy

NeuroBloom handles information related to children and potentially sensitive care workflows.

Security and privacy must therefore be treated as core architectural requirements.

## Security Principles

### 1. Authentication

Require authenticated access to protected application functionality.

### 2. Row Level Security

Enable and test RLS on sensitive database tables.

### 3. Least Privilege

Give each role only the permissions needed for its responsibilities.

### 4. Relationship Validation

Validate parent-child and doctor-patient relationships before allowing record access.

### 5. Protected Clinical Records

Restrict access to clinical assessments, care plans, and prescriptions.

### 6. Controlled Database Functions

Validate user identity, ownership, and permitted state transitions inside database functions.

### 7. Secret Management

Never expose privileged database credentials in frontend code.

### 8. Secure Deployment

Configure environment variables through the deployment platform rather than committing secrets.

## Supabase Key Handling

The frontend should use the Supabase publishable key.

A Supabase service-role key must never be placed in a Vite `VITE_` environment variable or shipped to the browser.

## Privacy Considerations

Before using NeuroBloom with real children or patient information:

- Review all RLS policies.
- Verify all table permissions.
- Test cross-account access restrictions.
- Review complaint visibility.
- Review doctor assignment validation.
- Review prescription access.
- Review storage access if files are introduced.
- Avoid exposing unnecessary personal information.
- Establish appropriate consent, retention, and data-handling procedures.
- Complete applicable legal, institutional, and regulatory reviews.

**Development and demonstration data should be fictional.**

---

# 📂 Project Structure

The repository is organized into frontend application code and Supabase database migrations.

```text
neurobloom-360/
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   │
│   │   ├── GamePlayer.jsx
│   │   │
│   │   ├── AnalyticsDashboard.jsx
│   │   ├── AnalyticsDashboard.css
│   │   │
│   │   └── PortalWorkflows.jsx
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
│
└── .gitignore
```

## Important Files

| File | Responsibility |
|---|---|
| `App.jsx` | Main application entry and portal rendering |
| `App.css` | Main application styling |
| `GamePlayer.jsx` | Interactive game experience |
| `AnalyticsDashboard.jsx` | Analytics and reporting interface |
| `AnalyticsDashboard.css` | Analytics dashboard styling |
| `PortalWorkflows.jsx` | Role-oriented portal workflow components |
| `index.html` | Frontend HTML entry |
| `package.json` | Dependencies and npm scripts |
| `package-lock.json` | Locked dependency tree |
| `vite.config.js` | Vite configuration |
| `supabase/migrations/` | Database migration definitions |

The structure above documents the supplied repository layout. Add new source files and migrations to this documentation as the application evolves.

---

# ⚙️ Installation and Local Development

Follow these steps to run NeuroBloom locally.

## Prerequisites

Install the following:

| Requirement | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| npm | Package installation |
| Git | Version control |
| GitHub account | Repository access |
| Supabase project | Authentication and database |
| Code editor | Application development |

Use a Node.js version supported by the Vite version declared in the project.

## Step 1: Clone the Repository

```bash
git clone https://github.com/Ayushcodes-hub/neurobloom-360.git
```

## Step 2: Enter the Project

```bash
cd neurobloom-360
```

## Step 3: Enter the Frontend Directory

```bash
cd frontend
```

## Step 4: Install Dependencies

```bash
npm install
```

If you are using the committed lockfile and want a reproducible installation:

```bash
npm ci
```

## Step 5: Configure Environment Variables

Create a `.env` file inside the `frontend` directory.

Use the configuration described in the next section.

## Step 6: Start the Development Server

```bash
npm run dev
```

Vite will display the local development URL in the terminal.

Open that URL in your browser.

---

# 🔑 Environment Configuration

NeuroBloom uses environment variables to connect the frontend to Supabase.

Create:

```text
frontend/.env
```

Add:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Replace the placeholder values with the corresponding values from your Supabase project.

## Where to Find These Values

1. Open your Supabase project.
2. Navigate to Project Settings.
3. Open the API settings.
4. Copy the project URL.
5. Copy the publishable key.
6. Add both values to the frontend environment file.

## Environment Variable Reference

| Variable | Purpose |
|---|---|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Public frontend key |

## Important Environment Rules

- Never commit `.env` files containing credentials.
- Never expose a service-role key.
- Never put database passwords in frontend code.
- Restart Vite after changing environment variables.
- Configure the same required variables in Vercel for Production, Preview, and Development as needed.

---

# 🗄️ Supabase Setup and Migrations

Supabase provides the database, authentication, and database-side workflow functionality.

## Step 1: Create a Supabase Project

Create a project through:

https://supabase.com/

## Step 2: Configure Authentication

Enable the authentication method used by the application.

Review:

- Registration.
- Login.
- Session handling.
- User profile creation.
- Role assignment.
- Account access.

## Step 3: Configure Database Schema

Review the project's migration files.

The supplied migration includes:

```text
supabase/migrations/202612090001_parent_child_workflows.sql
```

Inspect the SQL before applying it to a database.

## Step 4: Apply Migrations

If the Supabase CLI is configured and linked to the correct project:

```bash
npx supabase login
```

Link the project:

```bash
npx supabase link --project-ref YOUR_PROJECT_REF
```

Apply pending migrations:

```bash
npx supabase db push
```

Alternatively, use the Supabase SQL Editor to apply reviewed SQL migrations in the correct order.

Do not blindly execute duplicate schema creation statements.

## Step 5: Configure RLS

Review every sensitive table.

Verify that:

- Parents can access only their linked children.
- Children can access only their own permitted records.
- Doctors can access only authorized patient records.
- Complaint visibility is restricted.
- Prescription access is restricted.
- Care-plan access is restricted.
- Administrative operations require appropriate authorization.

## Step 6: Validate Database Functions

Review the security and behavior of:

```text
claim_parent_complaint
parent_release_game_assignment
start_child_game_session
finish_child_game_session
```

Test both authorized and unauthorized calls.

---

# ▶️ Running the Application

Run all commands from:

```text
neurobloom-360/frontend
```

## Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Lint

```bash
npm run lint
```

## Build Verification

A successful production build should generate:

```text
frontend/dist/
```

The generated directory contains the frontend production assets.

---

# 🚀 Deployment

NeuroBloom's frontend is deployed using Vercel.

Repository:

https://github.com/Ayushcodes-hub/neurobloom-360

## Vercel Configuration

Because the Vite application is located inside the `frontend` directory, configure the Vercel project accordingly.

| Setting | Required Value |
|---|---|
| Framework Preset | Vite |
| Root Directory | `frontend` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Development Command | `vite --port $PORT` |

**Important:** The Root Directory must point to `frontend`, not the repository root.

## Environment Variables in Vercel

Open:

Vercel → Project → Settings → Environment Variables

Add:

```text
VITE_SUPABASE_URL
VITE_SUPABASE_PUBLISHABLE_KEY
```

Configure the variables for the required deployment environments.

## Deployment Process

```mermaid
flowchart TD
    A["Developer Updates Code"] --> B["Git Commit"]
    B --> C["Push to GitHub"]
    C --> D["Vercel Detects Commit"]
    D --> E["Install Dependencies"]
    E --> F["Run npm run build"]
    F --> G["Generate dist"]
    G --> H["Deploy Frontend"]
    H --> I["Production Application"]
```

## Deployment Checklist

- [ ] Correct GitHub repository connected.
- [ ] Correct production branch selected.
- [ ] Root Directory set to `frontend`.
- [ ] Framework preset set to Vite.
- [ ] Build command set to `npm run build`.
- [ ] Output directory set to `dist`.
- [ ] Install command configured.
- [ ] Environment variables configured.
- [ ] Production build succeeds.
- [ ] Supabase authentication works.
- [ ] Database access works.
- [ ] Role-specific portals load.
- [ ] Protected routes and records are tested.

## Production Application

[![Open NeuroBloom](https://img.shields.io/badge/OPEN-NEUROBLOOM-16A085?style=for-the-badge&logo=vercel&logoColor=white)](https://nuerobloom-psi.vercel.app/)

---

# 🧪 Testing and Validation

A successful frontend build does not automatically mean every application workflow is functioning correctly.

NeuroBloom should be validated across authentication, roles, database access, and complete user journeys.

## Authentication Tests

- [ ] Parent registration.
- [ ] Parent login.
- [ ] Doctor login.
- [ ] Child login.
- [ ] Admin login.
- [ ] Session persistence.
- [ ] Logout.
- [ ] Invalid credentials handling.

## Parent Portal Tests

- [ ] Family overview loads.
- [ ] Linked children appear correctly.
- [ ] Parent cannot access unrelated children.
- [ ] Assigned activities load.
- [ ] Appointment information loads.
- [ ] Care-plan access is authorized.
- [ ] Prescription access is authorized.
- [ ] Progress reports load.
- [ ] Analytics loads.
- [ ] Parent complaint submission works.

## Child Portal Tests

- [ ] Child sees permitted activities.
- [ ] Child can start an available assignment.
- [ ] Game session starts correctly.
- [ ] Session information is recorded.
- [ ] Session completion works.
- [ ] Child cannot modify another child's session.

## Doctor Portal Tests

- [ ] Doctor sees authorized patients.
- [ ] Patient information is correctly restricted.
- [ ] Complaint queue loads.
- [ ] Complaint claiming works.
- [ ] Complaint review updates correctly.
- [ ] Assessment workflow is validated.
- [ ] Care-plan permissions work.
- [ ] Prescription permissions work.

## Admin Portal Tests

- [ ] Administrative access is restricted.
- [ ] Unauthorized users cannot perform administrative operations.
- [ ] Administrative data access follows configured policies.

## Database Tests

- [ ] RLS is enabled where required.
- [ ] Policies are tested for every relevant role.
- [ ] RPC functions validate callers.
- [ ] Invalid ownership references are rejected.
- [ ] Unauthorized operations fail safely.
- [ ] Database constraints preserve relationships.

---

# 🐛 Troubleshooting

## 1. `vite: command not found`

**Possible cause:** Vercel is installing dependencies from the wrong directory or Vite is missing from the frontend package manifest.

**Solution:**

Check that:

- Vercel Root Directory is `frontend`.
- `frontend/package.json` declares Vite.
- `frontend/package-lock.json` is committed.
- The install command succeeds.

Then run:

```bash
cd frontend
npm install
npm run build
```

## 2. Supabase Environment Variables Are Missing

**Possible cause:** The environment file is missing or Vercel variables are not configured.

**Solution:**

Verify:

```text
VITE_SUPABASE_URL
VITE_SUPABASE_PUBLISHABLE_KEY
```

Restart the development server after changing local environment variables.

## 3. Supabase Permission Denied

**Possible cause:** An RLS policy, database grant, ownership relationship, or RPC permission is preventing the operation.

**Solution:**

1. Identify the affected table or function.
2. Check the authenticated user's identity.
3. Review table grants.
4. Review RLS policies.
5. Verify the parent-child or doctor-patient relationship.
6. Review the function's execution permissions.
7. Test with the intended user role.

Do not solve authorization errors by granting unrestricted access to every authenticated user.

## 4. Data Does Not Appear in a Portal

Possible causes:

- The account has no linked records.
- The record belongs to another user.
- A relationship is missing.
- The query filters incorrectly.
- RLS prevents access.
- The application is connected to the wrong Supabase project.

Check the browser console and Supabase logs.

## 5. Complaint Is Not Visible to a Doctor

Check:

- Complaint submission.
- Complaint status.
- Doctor assignment.
- Complaint claiming function.
- Doctor's authorized access.
- RLS policies on complaint records.

## 6. Game Session Does Not Start

Check:

- The assignment exists.
- The assignment is associated with the correct child.
- The assignment is available.
- The release workflow completed where required.
- The session-start operation is permitted.
- The database function returns the expected result.

## 7. Production Build Fails

Run locally:

```bash
npm ci
npm run build
```

Review the first actual error in the build output rather than changing unrelated application files.

---

# ⚠️ Current Scope and Limitations

NeuroBloom is a developing platform. The existence of a page, navigation item, or database function does not necessarily mean every end-to-end workflow has been fully validated.

The following distinctions are important.

| Area | Scope |
|---|---|
| Role-based portals | Role-oriented application workspaces |
| Family workflows | Parent and linked-child coordination |
| Game workflows | Assignment and session lifecycle |
| Complaint workflows | Submission, claiming, and review statuses |
| Clinical workflows | Assessment, care-plan, and prescription-related areas |
| Analytics | Activity and progress-oriented information |
| AI capabilities | Future or experimental direction unless an AI integration is explicitly implemented and validated |
| Security | Requires independent verification of all database policies |

## Medical and Clinical Disclaimer

NeuroBloom is not a medical device and does not replace a qualified healthcare professional.

It must not be treated as an autonomous diagnostic, treatment, or clinical decision-making system.

Activity completion, game performance, and engagement metrics are not substitutes for validated developmental assessments.

All clinical decisions must remain under the responsibility of qualified professionals.

---

# 🔮 Future Enhancements and Roadmap

NeuroBloom provides a foundation for additional child-development and caregiver-support capabilities.

The following items represent potential future development, not a claim that they are already implemented.

## Phase 1 — Platform Reliability

- [ ] Complete role-based access verification.
- [ ] Strengthen RLS coverage.
- [ ] Complete end-to-end workflow testing.
- [ ] Improve error handling.
- [ ] Improve accessibility.
- [ ] Add automated testing.
- [ ] Improve application performance.

## Phase 2 — Family and Clinical Collaboration

- [ ] Improve parent-doctor communication.
- [ ] Add clearer care-plan history.
- [ ] Improve appointment coordination.
- [ ] Improve activity assignment management.
- [ ] Add structured follow-up reminders.
- [ ] Improve progress report presentation.

## Phase 3 — Cognitive Engagement

- [ ] Expand the interactive activity library.
- [ ] Introduce additional game categories.
- [ ] Improve adaptive activity difficulty.
- [ ] Introduce configurable engagement goals.
- [ ] Improve session history.
- [ ] Add more detailed activity analytics.

## Phase 4 — Responsible AI Assistance

Potential AI-assisted capabilities may include:

- [ ] Summarization of activity history.
- [ ] Caregiver-friendly progress explanations.
- [ ] Structured activity insights.
- [ ] Assistance with organizing care-related information.
- [ ] Natural-language navigation and support.
- [ ] Carefully validated activity recommendations.

Any future AI feature must be transparent, privacy-conscious, appropriately evaluated, and subject to human oversight.

AI-generated content must never be presented as an independent medical diagnosis.

## Phase 5 — Platform Expansion

- [ ] More accessible child experiences.
- [ ] Multilingual support.
- [ ] Expanded reporting capabilities.
- [ ] Improved mobile responsiveness.
- [ ] Additional caregiver resources.
- [ ] Stronger audit and monitoring capabilities.

---

# 🤝 Contributing

Contributions and improvements are welcome.

## Development Guidelines

1. Fork the repository.
2. Create a feature branch.
3. Make focused changes.
4. Follow the existing code structure.
5. Test the affected workflows.
6. Run the production build.
7. Submit a pull request with a clear description.

## Example Commands

```bash
git clone https://github.com/Ayushcodes-hub/neurobloom-360.git

cd neurobloom-360

git checkout -b feature/your-feature-name
```

After making changes:

```bash
cd frontend

npm install
npm run lint
npm run build
```

Commit and push:

```bash
git add .
git commit -m "Add: describe your feature"
git push origin feature/your-feature-name
```

## Contribution Principles

- Keep changes focused.
- Avoid committing secrets.
- Preserve existing application workflows.
- Validate role-specific access.
- Test database changes carefully.
- Document new migrations.
- Do not introduce unrestricted database permissions.
- Keep clinical and privacy considerations in mind.

---

# 📚 Documentation and Useful Resources

| Resource | Link |
|---|---|
| React Documentation | https://react.dev/ |
| Vite Documentation | https://vite.dev/ |
| React Router | https://reactrouter.com/ |
| Tailwind CSS | https://tailwindcss.com/ |
| Supabase Documentation | https://supabase.com/docs |
| PostgreSQL Documentation | https://www.postgresql.org/docs/ |
| Vercel Documentation | https://vercel.com/docs |
| Recharts Documentation | https://recharts.org/ |
| Lucide Icons | https://lucide.dev/ |
| Git Documentation | https://git-scm.com/doc |

---

# 🙏 Acknowledgements

NeuroBloom is built using modern open-source technologies and cloud development platforms.

We acknowledge the developers and communities behind:

- React.
- Vite.
- Tailwind CSS.
- Supabase.
- PostgreSQL.
- Recharts.
- Lucide.
- jsPDF.
- Git.
- GitHub.
- Vercel.

Their tools make it possible to build accessible, modern, and scalable web applications.

---

# 📜 License

No open-source license has been specified in this repository documentation.

Until a license is added to the repository, all rights remain with the respective copyright holder. Do not assume that the source code is available for unrestricted reuse.

---

<div align="center">

# 🌱 Growing Together with NeuroBloom

**Connected Care. Meaningful Engagement. A Brighter Developmental Journey.**

NeuroBloom aims to make child-development engagement and caregiver coordination more connected, organized, and accessible.

<br/>

[![Visit Application](https://img.shields.io/badge/🌐_VISIT_NEUROBLOOM-16A085?style=for-the-badge)](https://nuerobloom-psi.vercel.app/)

[![Explore Source Code](https://img.shields.io/badge/💻_EXPLORE_SOURCE_CODE-181717?style=for-the-badge&logo=github)](https://github.com/Ayushcodes-hub/neurobloom-360)

<br/>

**Made with care for connected child development.**

</div>
