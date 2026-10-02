# UI Code Map

This guide explains where UI behavior lives, how the main files relate, and where to add or change code. The UI source root is `src/ui`; TanStack Router route definitions live in `src/routes`.

## How To Trace A Feature

Typical request flow:

1. A file in `src/routes` mounts a page or shared layout.
2. A page/container owns page state and event handlers.
3. The page calls a hook or an API module for data.
4. API modules use `src/ui/api/client.ts` for HTTP requests.
5. Pure shared transformations live in `src/ui/utils`.
6. Reusable visual controls live in `src/ui/components`.

Keep dependencies flowing inward: routes/pages can import components, hooks, API modules, types, and utilities. Utilities should not import pages or components. API modules should not import UI components.

## Routes And Screens

| Route file | Screen/component mounted |
| --- | --- |
| `src/routes/__root.tsx` | Root TanStack Router outlet and not-found view |
| `src/routes/_auth/signin.tsx` | `src/ui/pages/auth/signin.tsx` |
| `src/routes/_auth/signup.tsx` | `src/ui/pages/auth/signup.tsx` |
| `src/routes/_auth/forgotPassword.tsx` | `src/ui/pages/auth/ForgetPassword.tsx` |
| `src/routes/_protected/route.tsx` | Protected layout: shared header and side navigation |
| `src/routes/_protected/index.tsx` | Board app: `src/ui/App.tsx` |
| `src/routes/_protected/dashboard.tsx` | `src/ui/pages/dashboard/Dashboard.tsx` |
| `src/routes/_protected/issues.tsx` | `src/ui/pages/dashboard/AllIssues.tsx` |
| `src/routes/_protected/timeline.tsx` | `src/ui/pages/dashboard/TimeLineChart.tsx` |
| `src/routes/_protected/profile.tsx` | `src/ui/pages/profile/Profile.tsx` |
| `src/routes/_protected/users.tsx` | `src/ui/components/UserManagement/UserManagement.tsx` |
| `src/routes/_protected/ticketdetails.$id.tsx` | `src/ui/pages/ticket/TicketDetails.tsx` |

Route files should stay thin: route registration and mounting belong there; screen behavior belongs in the UI page/component.

## UI Entry And Shared State

- `src/ui/main.tsx`: React application bootstrap, global styles, and router setup.
- `src/ui/router.tsx`: TanStack Router configuration (if router wiring needs adjustment, start here).
- `src/ui/App.tsx`: Board-page composition. Owns the board issue-filter state and passes it to `Headings` and `Home`.
- `src/ui/context/AuthContext.tsx`: Authenticated user state, current-user fetch, loading state, and clearing user state.
- `src/ui/index.css`: Global UI styles.

## Pages

### `src/ui/pages/auth`

- `signin.tsx`: Sign-in screen and submission flow.
- `signup.tsx`: Registration screen and submission flow.
- `ForgetPassword.tsx`: Forgot-password flow and form UI.

### `src/ui/pages/home`

- `headings.tsx`: Board page controller/header. Loads board data, manages project/sprint and issue-filter state, and opens issue/sprint actions.
- `BoardHeader.tsx`: Presentational board header, project/sprint controls, issue filter menu, sprint summary, and empty states. Callbacks/state are supplied by `headings.tsx`.
- `Home.tsx`: Board page body for the alternate home surface; applies the shared issue predicate and renders columns.
- `Colomns.tsx`: Kanban status columns and drag/drop column UI.

### `src/ui/pages/dashboard`

- `Dashboard.tsx`: Dashboard data loading, project/sprint selection state, filtering, summary values, and chart composition.
- `AllIssues.tsx`: Issue listing and filtering screen.
- `PieChart.tsx`: Status-distribution chart UI; status values and counts come from `utils/issueStatus.ts`.
- `BurnDownChart.tsx`: Burndown chart presentation and selected sprint state.
- `burndownData.ts`: Pure calculations for one-sprint and all-sprint burndown series.
- `TimeLineChart.tsx`: Timeline data loading and derivation of project/sprint choices from populated issue data; applies project/sprint/date filtering and creates chart series.
- `TimelineView.tsx`: Timeline page presentation: title, filter controls, chart, clear-date command, and empty states.
- `timelineChartOptions.ts`: ApexCharts options and tooltip markup for the timeline.
- `style.css`: Dashboard chart-specific styles.
- `components/DashboardCard.tsx`: One dashboard summary metric.
- `components/DashboardSummaryCards.tsx`: Responsive row of dashboard summary metrics.
- `components/DashboardProjectSummary.tsx`: Selected project/sprint summary card.
- `components/DashboardChart.tsx`: Dashboard bar-chart presentation for sprint issue counts.

### `src/ui/pages/profile`

- `Profile.tsx`: Profile data/state and account update handlers.
- `ProfileSecuritySection.tsx`: Controlled password/security form UI. Password state and actions are passed from `Profile.tsx`.

### `src/ui/pages/ticket`

- `TicketDetails.tsx`: Loads a ticket, manages editing/comments state, and composes the detail sections.
- `IssueDetailsCard.tsx`: Presentational status, priority, type, assignee, epic, and creator details.
- `CommentsSection.tsx`: Comment list and form presentation; receives the existing form and callbacks.

## Reusable Components

### `src/ui/components/filters`

- `ProjectSprintFilters.tsx`: The single reusable project/sprint selector used by Board, Dashboard, Timeline, and the board header. It supports searchable options, optional “All” entries, optional date range, responsive wrapping, controlled values, and optional auto-selection. Change this component when shared project/sprint filter appearance or interaction should change everywhere.

### `src/ui/components/Forms`

- `CreateIssue.tsx`: Issue create/edit modal controller, form state, validation, and submit behavior.
- `IssueFields.tsx`: Controlled issue field presentation used by the issue form.
- `CreateSprint.tsx`: Sprint create form/modal.

### Other component areas

- `components/issue/Card.tsx`: Compact issue card used in issue/board UI.
- `components/errors/ErrorMeassage.tsx`: Error presentation (filename spelling is currently `ErrorMeassage`).
- `components/UserManagement/UserManagement.tsx`: User administration screen/controller.
- `components/UserManagement/UserTable.tsx`: Shared user table presentation and actions.
- `components/layout/header/Header.tsx`: Protected-area header.
- `components/layout/header/Card.tsx`: Header-related card UI.
- `components/layout/header/Tabs.tsx`: Header navigation tabs.
- `components/layout/slider/Slider.tsx`: Protected-area side navigation.
- `components/layout/slider/TAB.tsx`: One side-navigation tab.
- `components/layout/slider/Section.tsx`: Side-navigation grouping.
- `components/layout/slider/Logo.tsx`: Side-navigation logo.

## Shared Utilities And Feature Helpers

### `src/ui/utils`

- `ids.ts`: `getId` converts a raw string or populated object reference into a string ID.
- `projectSprint.ts`: Shared project/sprint lookup/filtering, sprint sorting, date formatting, and issues-by-sprint chart data.
- `issueFilters.ts`: Shared board issue predicate for epic, priority, type, and sprint filters.
- `issueStatus.ts`: The canonical issue-status list and status-count/chart aggregation.
- `issueOptions.ts`: Shared epic, priority, and issue-type option lists.
- `avatar.ts`: Shared nonblank-avatar fallback behavior.

Use these utilities when the same data transformation is needed by more than one page. Keep React state, API calls, and JSX out of utility modules.

### Project/sprint filter flow

- `ProjectSprintFilters` owns option formatting and the shared Select/date controls.
- The page owns selected IDs and handles what changing a selection means for that page.
- `utils/projectSprint.ts` owns project/sprint matching and issue filtering.
- `utils/issueFilters.ts` owns the board's combined epic/priority/type/sprint predicate.
- `utils/issueStatus.ts` owns the status list and its summary/chart counts.
- Timeline derives available projects/sprints from issue payloads because that screen loads issues directly; the other screens may load projects and sprints from their APIs.

## Hooks

- `hooks/useIssues.ts` (`useIssue`): Fetches issues and exposes issue status update/delete operations; used by `App.tsx` for the board.
- `hooks/useMe.ts`: Reads current user/auth context and provides user ID, name, email, role, avatar, and auth actions.
- `hooks/useUsers.ts`: Loads and exposes the user list.
- `hooks/useStatus.ts`: Small local status state helper.
- `hooks/useActivats.ts` (`useActive`): Small active-ID state helper.

Hooks own reusable React state/effects. Keep pure functions in `utils` instead of adding state-free helpers to hooks.

## API Modules

All requests should go through `api/client.ts` unless there is a specific reason otherwise. `apiClient` adds the stored bearer token, JSON headers, checks HTTP errors, and parses JSON.

- `api/client.ts`: Shared HTTP client and API base URL.
- `api/issue.api.ts`: Issue CRUD/status/search endpoints plus sign-in, signup, OTP, password reset, and password change requests.
- `api/project.api.ts`: Project list and creation.
- `api/sprint.api.ts`: Sprint list, sprint issues, creation, and deletion.
- `api/comments.api.ts`: Fetch and post issue comments.
- `api/user.api.ts`: Current user fetch and profile update.
- `api/admin.api.ts`: User listing, creation, role update, and deletion.

Response handling currently varies by endpoint: for example, `getProjects()` unwraps `res.resp`, while `getIssues()`/`getSprints()` return the parsed API response. Check the specific API function before assuming the response is an array or envelope.

## Types

- `types/common.ts`: Shared Project, Sprint, Issue, and IssueStatus shapes, including project/sprint references that can be populated objects or IDs. Prefer these shapes for shared project/sprint UI and utilities.
- `types/issue.ts`: Issue shape used by issue-specific forms/pages.
- `types/sprint.ts`: Sprint shape used by sprint-specific surfaces.
- `types/user.ts`: User data types.

Some domain types overlap. Before adding another Issue/Project/Sprint interface, check these files and the API payload shape first. When a reference may be either an ID or populated data, use `getId` or narrow the value before reading populated fields.

## Common Changes: Where To Start

| Task | Start here |
| --- | --- |
| Change project/sprint filter appearance everywhere | `components/filters/ProjectSprintFilters.tsx` |
| Change project/sprint matching/filter rules | `utils/projectSprint.ts` |
| Change epic/priority/type/sprint board filtering | `utils/issueFilters.ts` |
| Add a shared visual component | `components/` in the relevant category |
| Change one page's state or actions | That page/controller under `pages/` |
| Change a page-specific chart calculation | Keep it next to the page, e.g. `pages/dashboard/burndownData.ts` |
| Add an HTTP endpoint wrapper | The matching `api/*.api.ts` module |
| Change request headers/base URL/error handling | `api/client.ts` |
| Add or refine a domain shape | `types/`; reuse `common.ts` where appropriate |
| Add reusable React state behavior | `hooks/` |
| Change route registration or layout nesting | `src/routes/` |

## Import And Maintenance Rules

- Prefer one implementation of shared behavior; extend the existing utility/component instead of adding another selector or filter helper.
- Keep page-specific data loading and state in the page/container. Pass values and callbacks to presentational components.
- Use type-only imports for domain types.
- Keep utility imports one-way: utilities may use other utilities and types, but never pages/components. This avoids circular imports.
- Use exact file casing in imports; Windows may hide case-only path mismatches that fail on other systems.
