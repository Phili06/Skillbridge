# SkillBridge — Bridge of Knowledge 

> **You know something. Someone wants to learn it.**

SkillBridge is a student-to-student skill-sharing platform designed to help university students connect through knowledge, practical skills, and shared interests. Students can present the skills they can teach, discover skills they want to learn, and connect with peers who can help them grow.

The platform supports two learning models: **skill exchange**, where students teach each other, and **peer learning**, where a student shares knowledge without expecting a skill in return.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Project Objectives](#2-project-objectives)
3. [Target Users and Roles](#3-target-users-and-roles)
4. [How SkillBridge Works](#4-how-skillbridge-works)
5. [Main Features](#5-main-features)
6. [Project Pages](#6-project-pages)
7. [Project Structure](#7-project-structure)
8. [Design and User Experience](#8-design-and-user-experience)
9. [Technology and Scope](#9-technology-and-scope)
10. [Running the Project](#10-running-the-project)
11. [Current Phase and Limitations](#11-current-phase-and-limitations)
12. [Future Development](#12-future-development)
13. [Team and Collaboration](#13-team-and-collaboration)
14. [Version History](#14-version-history)

---

## 1. Project Overview

University students develop useful abilities both inside and outside the classroom. However, they do not always have an easy way to discover the skills their peers can share or find someone who can help them learn something new.

**SkillBridge** aims to make those connections easier.

Students create profiles, list skills they can teach, and add skills they want to learn. Other students can explore these profiles and find people whose knowledge or interests match their learning goals.

For example:

- Abel knows Python and wants to learn graphic design.
- Hana knows graphic design and wants to learn Python.
- They can connect and exchange their knowledge.

SkillBridge also supports students who simply want to help someone learn, without requiring a skill in return.

## 2. Project Objectives

The main objectives of SkillBridge are to:

- Encourage students to share knowledge and practical skills.
- Help students discover learning opportunities within their university community.
- Connect students with complementary skills and interests.
- Support both mutual skill exchange and independent peer learning.
- Create opportunities for collaboration, communication, and personal development.
- Make learning more social, accessible, and community-driven.

## 3. Target Users and Roles

SkillBridge is designed primarily for university students. The platform has two main roles:

| Role | Description | Main responsibilities |
|---|---|---|
| **Student** | The main user of the platform. | Creates a profile, lists skills to teach and learn, explores other students, sends and manages learning requests, and builds learning connections. |
| **Administrator** | Manages and oversees the platform. | Manages user accounts, reviews reported content or activity, maintains skill categories, and helps keep the platform organized. |

### Student profile information

A student profile is expected to include:

- Full name and profile information
- University and department or field of study
- Short personal introduction
- Skills the student can teach
- Skills the student wants to learn
- Availability for learning sessions

## 4. How SkillBridge Works

The main student journey follows three steps:

### 1. List what you know

Students create a profile and add the skills they are comfortable sharing, along with the skills they want to learn.

### 2. Discover your peers

Students explore available profiles and look for people who teach a skill they are interested in.

### 3. Connect and learn

Students send learning requests, communicate their interests, and arrange how they can learn from each other.

### Two ways to learn

**Skill Exchange:** Two students share knowledge with each other. Each student teaches a skill and learns another in return.

**Peer Learning:** One student helps another learn a skill without requiring an exchange. The purpose is to encourage knowledge sharing and support within the student community.

## 5. Main Features

The following features describe the intended platform. Their implementation is introduced gradually across the project phases.

| Feature | Description |
|---|---|
| **Student Registration and Login** | Allows students to create accounts and access their profiles. |
| **Student Profiles** | Displays a student's background, introduction, skills, and availability. |
| **Skill Listing** | Allows students to add skills they can teach and skills they want to learn. |
| **Skill Discovery** | Helps students explore people and skills shared by the community. |
| **Learning Requests** | Allows a student to contact another student with a learning request. |
| **Skill Exchange** | Supports mutual learning between students with complementary interests. |
| **Peer Learning** | Allows students to share knowledge without requiring a skill in return. |
| **Dashboard** | Gives students an overview of their profile, requests, and learning activity. |
| **Connections and Progress** | Provides a way to keep track of learning connections and progress. |
| **Administration** | Gives administrators tools to manage users, categories, and platform activity. |

## 6. Project Pages

The project is being developed in phases. The pages below describe the intended platform structure. The Phase 1 implementation is limited to the pages marked as implemented.

### Public pages

| Page | Purpose | Phase 1 status |
|---|---|---|
| [Home](index.html) | Introduces SkillBridge and explains how the platform works. | Implemented |
| [Explore Skills](pages/explore.html) | Displays sample student profiles and skills. | Implemented |
| [Student Profile](pages/profile.html) | Shows a student's information, skills, availability, and a learning request form. | Implemented |
| [Login](pages/login.html) | Presents the login interface. | Implemented |
| [Register](pages/register.html) | Presents the student registration interface. | Implemented |

### Student area

| Page or module | Purpose | Phase 1 status |
|---|---|---|
| [Student Dashboard](pages/dashboard.html) | Demonstrates a student's requests, skills, and learning activity. | Implemented as a static sample |
| Skills Management | Allows students to manage skills they teach and want to learn. | Planned |
| Learning Requests | Displays incoming and sent learning requests. | Demonstrated with sample content; functionality planned |
| Connections and Progress | Helps students follow their learning connections and progress. | Planned |
| Notifications and Settings | Provides updates and profile/account preferences. | Planned |

### Administrator area

| Page or module | Purpose | Phase 1 status |
|---|---|---|
| Admin Dashboard | Gives an overview of platform activity. | Planned |
| User Management | Allows administrators to review and manage accounts. | Planned |
| Skill Categories | Allows administrators to maintain skill categories. | Planned |
│| Reports and Activity | Helps administrators review reported content and general platform activity. | Planned |

## 7. Project Structure

The current Phase 1 folder structure is:

```text
SkillBridge/
│
├── index.html
│
├── pages/
│   ├── dashboard.html
│   ├── explore.html
│   ├── login.html
│   ├── profile.html
│   └── register.html
│
├── css/
│   ├── main.css
│   ├── components.css
│   ├── home.css
│   ├── explore.css
│   ├── profile.css
│   ├── dashboard.css
│   ├── auth.css
│   └── responsive.css
│
├── assets/
│   └── images/
│   └── fonts/
|   └── icons/
|
|
├── README.md
└── .gitignore
```

### CSS file organization

| File | Responsibility |
|---|---|
| `main.css` | Global styles, typography, navigation, and shared page layout. |
| `components.css` | Reusable buttons, cards, labels, and form elements. |
| `home.css` | Homepage-specific styling. |
| `explore.css` | Explore page styling. |
| `profile.css` | Student profile styling. |
| `dashboard.css` | Dashboard styling. |
| `auth.css` | Login and registration styling. |
| `responsive.css` | Responsive adjustments for smaller screens. |

Additional folders and pages may be introduced as development continues.

## 8. Design and User Experience

SkillBridge uses a welcoming visual style that reflects collaboration, creativity, and learning.

### Color palette

| Color | Hex value | Use |
|---|---|---|
| Forest Green | `#164B38` | Main brand color, navigation accents, and primary buttons |
| Sage Green | `#6B9B78` | Secondary accents and highlights |
| Warm Cream | `#F8F4E9` | Main page background |
| Gold | `#E5A323` | Small highlights and visual accents |
| Charcoal | `#202820` | Main text |
| White | `#FFFFFF` | Cards, forms, and content panels |

### Design principles

- Clear and consistent navigation across pages.
- Readable typography and comfortable spacing.
- Reusable cards, buttons, and form styles.
- Simple layouts that keep important information easy to find.
- Responsive design for desktop, tablet, and mobile screens.
- A student-friendly appearance that feels modern without unnecessary complexity.

## 9. Technology and Scope

SkillBridge is being developed incrementally as a front-end web application.

| Technology | Purpose | Development stage |
|---|---|---|
| **HTML5** | Page structure, semantic content, and forms. | Phase 1 |
| **CSS3** | Layout, styling, reusable components, and responsive design. | Phase 1 |
| **JavaScript** | Planned interactions such as filtering, form behavior, and dynamic page updates. | Future phase |
| **React** | Planned component-based development for the interactive application. | Future phase |

### Current implementation approach

The current version uses semantic HTML elements and separate CSS files. Flexbox is used for page layouts, and media queries provide responsive adjustments.

The Phase 1 prototype is static. It does not currently connect to a server or database.

## 10. Running the Project

### Requirements

- A code editor such as Visual Studio Code.
- A modern web browser.
- Live Server extension for Visual Studio Code (recommended).

### Steps

1. Download or clone the SkillBridge repository.
2. Open the project folder in Visual Studio Code.
3. Locate `index.html` in the root folder.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Use the navigation links to explore the available pages.

The current Phase 1 version does not require package installation or database setup.

## 11. Current Phase and Limitations

### Phase 1 — HTML and CSS prototype

The first phase focuses on the structure, page navigation, visual design, and responsive layout of SkillBridge.

**Implemented in Phase 1:**

- Six connected pages: Home, Explore Skills, Student Profile, Dashboard, Login, and Register.
- Shared navigation and reusable visual components.
- Sample student profiles and dashboard content.
- HTML forms with built-in browser validation.
- Responsive layouts for smaller screens.
- A consistent visual identity across the pages.

**Not implemented in Phase 1:**

- Real account registration or authentication.
- Database storage or user data persistence.
- Live search or category filtering.
- Actual learning request submission or management.
- Functional dashboard actions.
- Real-time messaging or notifications.
- Administrator management functions.

Some controls and forms demonstrate the intended interface. They do not perform the full platform actions yet.

## 12. Future Development

Future phases will gradually turn the static prototype into an interactive application.

Possible improvements include:

- JavaScript functionality for interactive forms, search, and filtering.
- React components for reusable interface elements and page organization.
- Dynamic student profiles and skill listings.
- Functional learning requests and connection management.
- Student dashboards that display real user activity.
- Notifications and learning progress features.
- Administrator interfaces for managing users, categories, and reported activity.

The exact implementation and technology scope of later phases will follow the course requirements and the team's development decisions.


## 13. Version History

| Version | Description |
|---|---|
| **Phase 1** | HTML and CSS prototype containing the main public pages, student profile, sample dashboard, login, and registration interfaces. |
| **Phase 2** | Planned JavaScript functionality and interactive behavior. |
| **Phase 3** | Planned React-based development and expansion of the student and administrator experience. |

---

## Project Motto

**Share what you know. Discover what you don't.**

SkillBridge is built around a simple idea: every student has something valuable to share, and every student has something new to learn.
