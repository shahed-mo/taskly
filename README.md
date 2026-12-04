# Shared Components

## Overview

This document lists the UI components that were identified as reusable by reviewing all screens of the Taskly application design (Figma: [Rafiq | Taskly | Tasks Management](https://www.figma.com/design/F6eVBdtAY3XQ4fSdNtGVVc/Rafiq-|-Taskly-|-Tasks-Management?node-id=1-1225)).

A component is listed here only if it serves the same purpose and behaves the same way on more than one screen, not just because it looks similar. The goal is to help developers build each component once and reuse it everywhere.

---


| # | Component | Description | Used In | Screenshot |
|---|---|---|---|---|
| 1 | Navbar | Top bar showing the current user's name, role, and avatar. | All authenticated pages | [Screenshot](./public/images/navbar.png) |
| 2 | Sidebar | Main application navigation. | Projects, My Statistics, Epics, Tasks, Members, Details | [Screenshot](./public/images/sidebar.png), [Active Project](./public/images/sidebar-active-project.png) |

| 3 | Logo | TASKLY brand mark and name at the top of the sidebar. | All authenticated pages | [Screenshot](./public/images/logo.png) |

| 4 | User Avatar | Rounded square displaying the user's initials. | Navbar, Members, Task Assignees | [Screenshot](./public/images/avatar1.png), [Navbar](./public/images/navbar.png) |

| 5 | Primary Button | Main call-to-action button with a blue gradient background. | Login, Sign Up | [Login](./public/images/login.png), [Sign Up](./public/images/signUp.png) |

| 6 | Text Link | Bold inline link used for secondary navigation. | Login, Sign Up | [Screenshot 1](./public/images/textLine.png), [Screenshot 2](./public/images/textLine2.png) |

| 7 | Text Input | Labeled text field used to collect user input. | Login, Sign Up, Other Forms | [Login](./public/images/login.png), [Sign Up](./public/images/signUp.png) |

| 8 | Error State | Centered message displayed when data fails to load, including an icon, title, description, and retry button. | Project Epics, Project Members | [Screenshot 1](./public/images/Error.png), [Screenshot 2](./public/images/Error2.png) |

| 9 | Back Link | Small link with a left arrow that navigates back to the login page. | Forgot Password, Reset Password | [Screenshot](./public/images/backline.png) |

| 10 | App Layout | Page shell combining the sidebar, top bar, and content area. | Authenticated Pages (verify exact screens) | [Screenshot](./public/images/sidebar.png) |
