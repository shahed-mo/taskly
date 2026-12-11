## Weekly Submission — Week [3]

### 1. Submission Summary

Implemented user authentication and the initial authenticated application layout for Taskly. The implementation includes user registration, login, session management, route protection, and reusable layout components.

### 2. Completed Tasks

| Task ID | Task title | Status |
|---|---|---|
| TM-07 | Fix all issues in previous tasks | Completed |
| TM-08 | Implement Secure User Logout | Completed |
| TM-09 | Create New Project| Completed |
| TM-10 | Implement Project Listing Page | Completed |
| TM-12 | Handle Current Active Project Navigation Visibility | Completed |

### 3. Task Demonstrations — Jam.dev

Each completed task has its own Jam.dev recording.

| Task ID | Task title | Jam.dev recording |
|---|---|---|
| TM-08 | Implement Secure User Logout | [Watch recording](https://jam.dev/c/0b491e11-4ca0-4d10-953e-ed39b3486a98) |
| TM-09 | Create New Project | [Watch recording](https://jam.dev/c/4946041d-56db-4472-8e79-8cbed84f3a9d) |
| TM-10 | Implement Project Listing Page | [Watch recording](https://jam.dev/c/2ceab447-958d-41a0-888e-a65e7fdeb130) |
| TM-12 |  Handle Current Active Project Navigation Visibility | [Watch recording](https://jam.dev/c/2ceab447-958d-41a0-888e-a65e7fdeb130) |

**Recording checklist**
- [x] Every completed task has its own Jam.dev recording.
- [x] The recording demonstrates the actual implementation, not just code.
- [x] Main user flows and relevant edge cases are demonstrated.
- [x] No credentials, API keys, personal data, or secrets are visible.

### 4. Implementation Details

- Fixed issues identified in previous tasks and improved the existing application structure.
- Implemented secure user logout and updated the authentication state after signing out.
- Integrated Supabase APIs to create and manage projects.
- Implemented the Create New Project feature with form validation using React Hook Form and Zod.
- Built the Project Listing Page to display the user's projects.
- Created reusable project components, including ProjectCard, ProjectForm, ProjectsList, and loading, empty, and error states.
- Implemented ActiveProjectContext to manage the currently selected project.
- Used the project ID from the URL to determine the active project dynamically.
- Persisted active project information using sessionStorage.
- Displayed the active project name in the Sidebar accordion.
- Implemented dynamic navigation links for Epics, Tasks, Members, and Details.
- Supported project navigation in both expanded and collapsed Sidebar states.
- Updated Mobile Bottom Navigation to always display all required navigation links.
- Implemented active navigation styling based on the current URL.
- Updated application routes and integrated the project features into the authenticated layout.

### 5. Testing & Validation

The following checks were performed:

- [x] Completed tasks were tested manually.
- [x] User logout flow was tested.
- [x] Project creation flow was tested.
- [x] Project listing was tested.
- [x] Selecting a project and navigating to its pages was tested.
- [x] Active project ID and project title were verified.
- [x] Expanded and collapsed Sidebar navigation was tested.
- [x] Mobile Bottom Navigation visibility and navigation were tested.
- [x] Login redirect to `/project` was verified.
- [x] ESLint passes (`pnpm lint`).
- [x] Production build completes successfully (`pnpm build`).
- [ ] Network tab has no unexpected failed requests.
- [ ] Browser console has no unexpected errors or React warnings.

### 6. Pre-submission Checklist

**Code quality**
- [x] Lint command passes (`pnpm lint`).
- [x] TypeScript/type checks pass through the production build.
- [ ] No unused imports or variables.
- [ ] Code follows the project's conventions.
- [ ] No unnecessary duplication or unrelated refactoring.

**Build & stability**
- [x] Production build completes successfully (`pnpm build`).
- [ ] No known runtime errors.
- [ ] No unexpected browser console errors or warnings.

**Code cleanliness & security**
- [ ] No temporary hardcoded/mock data unless explicitly required by the task.
- [ ] No unnecessary `console.log` or debugging statements.
- [ ] No commented-out or dead code.
- [ ] No temporary files or unused assets.
- [ ] No exposed secrets, API keys, tokens, or credentials.

**Git & PR**
- [x] Changes committed and pushed to the feature branch.
- [ ] All weekly tasks are included in this PR.
- [ ] No unrelated changes are included.
- [x] Commit message is meaningful.
- [ ] I reviewed the complete diff before requesting review.
- [ ] GitHub reports that the branches can be automatically merged.

**Git information**
- Branch: `week-03`
- Commit: `c6bc4eb`
- Commit message: `feat: implement project navigation and project management`
- Pull Request: [Add PR link]

### 8. Challenges, Questions & Mentor Feedback

- **Challenges / blockers:** Managing the active project state across different routes, keeping the Sidebar and Mobile Bottom Navigation synchronized with the current project, and handling project-related navigation dynamically.
- **Questions:** Feedback on the ActiveProjectContext implementation and the approach used to manage the active project based on the current URL.
- **Areas where I want feedback:** Project architecture, state management, dynamic routing, and responsive navigation.

### 9. Self-review

Reviewed the project creation and listing features, secure logout implementation, active project context, and responsive navigation behavior.

The ESLint check and production build completed successfully. The main user flows were tested manually, including logout, project creation, project selection, and navigation across project-related routes.

Further improvements can be made based on mentor feedback.

---

> By submitting this PR, I confirm that I reviewed the changes and that the checklist above accurately reflects the current state of my work.