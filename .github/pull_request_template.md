## Weekly Submission — Week [2]

### 1. Submission Summary

Implemented user authentication and the initial authenticated application layout for Taskly. The implementation includes user registration, login, session management, route protection, and reusable layout components.

### 2. Completed Tasks

| Task ID | Task title | Status |
|---|---|---|
| TM-03 | User Registration | Completed |
| TM-04 | User Login | Completed |
| TM-06 | Implement Authenticated Layout – Navbar, Sidebar & Mobile Navigation | Completed |

### 3. Task Demonstrations — Jam.dev

Each completed task has its own Jam.dev recording.

| Task ID | Task title | Jam.dev recording |
|---|---|---|
| TM-03 | User Registration | [Watch recording](https://jam.dev/c/d3a78021-e449-44d1-b463-3708ecb0a180) |
| TM-04 | User Login | [Watch recording](https://jam.dev/c/b78095b5-0957-4380-91d1-d359d6e009ba) |
| TM-06 | Authenticated Layout | [Watch recording](https://jam.dev/c/1306006c-3dfc-4be1-81d0-146de881c73a) |

**Recording checklist**
- [x] Every completed task has its own Jam.dev recording.
- [x] The recording demonstrates the actual implementation, not just code.
- [x] Main user flows and relevant edge cases are demonstrated.
- [x] No credentials, API keys, personal data, or secrets are visible.

### 4. Implementation Details

- Integrated Supabase Authentication for user registration and login.
- Used React Hook Form and Zod for form handling and validation.
- Implemented Access Token and Refresh Token handling.
- Added session management and Remember Me functionality.
- Implemented ProtectedRoute and GuestRoute to control access based on authentication status.
- Created reusable UI components, including Button, TextInput, and Avatar.
- Built the authenticated application layout with Navbar, Sidebar, and Mobile Bottom Navigation.
- Organized authentication code into components, pages, schemas, services, and utilities.

### 5. Testing & Validation

The following checks were performed:

- [x] All submitted tasks were tested manually.
- [x] Main user flows work as expected.
- [x] Relevant edge cases were tested.
- [x] Responsive behavior was checked where applicable.
- [x] API success, loading, empty, and error states were checked where applicable.
- [x] Browser console has no unexpected errors or React warnings.
- [ ] Network tab has no unexpected failed requests.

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
- [x] GitHub reports that the branches can be automatically merged.

### 8. Challenges, Questions & Mentor Feedback

- **Challenges / blockers:** Implementing session management, token refresh handling, and route protection.
- **Questions:** Feedback on the authentication flow and token refresh implementation.
- **Areas where I want feedback:** Authentication architecture, session handling, and route protection.

### 9. Self-review

Reviewed the authentication implementation, route protection, reusable components, and application layout. Both lint and production build commands completed successfully. Further improvements can be made based on mentor feedback.

---

> By submitting this PR, I confirm that I reviewed the changes and that the checklist above accurately reflects the current state of my work.