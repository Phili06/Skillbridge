# SkillBridge — Bridge of Knowledge 

> **You know something. Someone wants to learn it.**

# SkillBridge – System Actors and Functional Requirements

SkillBridge is a web-based platform designed to connect university students through knowledge sharing, skill exchange, and collaborative learning. It allows students to showcase their abilities, discover skills they want to learn, and connect with other students who share similar interests.

The platform supports two learning approaches:

- **Skill Exchange:** Students teach each other in exchange for learning another skill.
- **Peer Learning:** Students share their knowledge and help others without expecting something in return.

The system has two main actors: Student and Administrator.

## 1. System Actors

### Student

A student is the primary user of SkillBridge who uses the platform to discover learning opportunities and share knowledge with others.

Responsibilities:
- Register and log in to the platform.
- Create and manage a personal profile.
- Display skills they can teach and skills they want to learn.
- Explore other students and their abilities.
- View student profiles and availability.
- Send and receive learning requests.
- Participate in skill exchange and peer learning.

### Administrator

The administrator is responsible for managing and maintaining the platform.

Responsibilities:
- Manage student accounts and information.
- Organize skill categories.
- Monitor platform activities.
- Review reported content.
- Maintain platform information.

## 2. Functional Requirements

The functional requirements describe the main services that the SkillBridge system is expected to provide.

### Student

The system shall:
- Allow students to register and log in.
- Provide interfaces for creating and managing student profiles.
- Allow students to list skills they can teach and skills they want to learn.
- Display student profiles and available skills.
- Provide an interface for exploring students based on their skills and interests.
- Allow students to view individual student profiles.
- Provide a learning request interface.
- Support both Skill Exchange and Peer Learning.
- Provide a dashboard displaying student information and learning activities.

### Administrator

The system shall:
- Provide an administrator dashboard.
- Display an overview of platform activities.
- Provide interfaces for managing student accounts.
- Allow administrators to organize skill categories.
- Display learning activities and requests.
- Provide a section for reviewing reported content.

## 3. Authentication and Access Control

The system shall:
- Provide student registration and login interfaces.
- Support user authentication and logout.
- Restrict administrative functions to authorized administrators.
- Protect student information from unauthorized access.
- Provide access to platform services according to user roles.

## 4. General System Requirements

The system shall:
- Provide a simple and user-friendly interface.
- Provide clear navigation between website pages.
- Display relevant student and skill information.
- Support desktop, tablet, and mobile screen sizes.
- Provide consistent forms, buttons, and interface elements.

## 5. Current Implementation and Future Development

The current version is a frontend prototype developed using HTML5 and CSS3.

It includes seven pages:

1. Homepage
2. Explore Students
3. Student Dashboard
4. Student Profile
5. Login
6. Registration
7. Admin Dashboard

The prototype demonstrates the main interfaces of the platform, including student profiles, sample learning activities, administrative sections, navigation, and forms. The displayed information and administrative controls are demonstration content and are not connected to a backend.

The following features are planned for future development:

- Functional student registration and authentication.
- Database integration for storing student information.
- Dynamic student profile and skill management.
- Skill matching based on students' interests and abilities.
- Functional search and skill filtering.
- Learning request and connection management.
- Scheduling and management of learning sessions.
- Student communication and notifications.
- Learning progress tracking.
- Functional administrator controls and user management.
- Report review and moderation.

## Conclusion

SkillBridge aims to create a collaborative learning environment where university students can share their knowledge, discover new abilities, and learn from one another through skill exchange and peer learning.
