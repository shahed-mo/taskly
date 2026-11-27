# Shared Components

## Overview

This document lists the UI components that were identified as reusable by reviewing all screens of the Taskly application design (Figma: [Rafiq | Taskly | Tasks Management](https://www.figma.com/design/F6eVBdtAY3XQ4fSdNtGVVc/Rafiq-|-Taskly-|-Tasks-Management?node-id=1-1225)).

A component is listed here only if it serves the same purpose and behaves the same way on more than one screen, not just because it looks similar. The goal is to help developers build each component once and reuse it everywhere.

---

## Shared Components

<!-- TODO: Replace the example rows below with the real components from the Figma file. -->

| #   | Component | Description                                      | Used In                  | Screenshot                               |
| --- | --------- | ------------------------------------------------ | ------------------------ | ---------------------------------------- |
| 1   | Navbar    | Top bar show current user's name, role and avtar | in all pages after login | [Screenshot](./public/images/navbar.png) |

| 2 | Sidebar | Main Apllication navigation | Projects, My Statistics, Epics, Tasks, Members, Details|[Screenshot](./public/images/sidebar.png) [Screenshot](./public/images/sidebar-active-project.png)

| 3 | logo | TASKLY brand mark and name at the top of the sidebar| All authenticated pages | [Screenshot](./public/images/logo.png) |

| 5 | User Avatar | Rounded square with the user's initials | Navbar,Members, task assignees|[Screenshot](./public/images/avatar1.png) [screen2](./public/images/navbar.png)

| 6 | Primary Button | Main call-to-action, full-width blue gradient button | login,sgin Up | [Screenshot](./public/images/signUp.png)[screen2](./public/images/login.png)

| 7 | Text Link | Bold inline link used for secondary navigation | login(forgot password),signUp (loginin)| [Screenshot](./public//images/textLine.png)[screen2](./public/images/textLine2.png)

| 8 | Text Input | Labeled text field for forms (name, email, job title, Add Project,...) | Login, Sign Up (other forms) | | [Screenshot](./public/images/signUp.png)[screen2](./public/images/login.png)

| 9 | Error state | Centered message shown when data fails to load, with an icon, title, description and a retry button | (projectEpics,project Members)[scree](./public/images/Error.png)[screen2](./public/images/Error2.png)

| 10 | BackLink | Small link with a left arrow icon ("← Back to log in") that returns the user to the login page | Forgot Password, Reset Password| [screen](./public/images/backline.png)

|11| app layout | Page shell that combines the sidebar, top bar and content area | Projects, Epics (TODO: other authenticated pages) | [screen](./public/images/sidebar.png)
