# Full-Stack Authenticated Task Management Application

## Cover Page
**Assignment:** Full-Stack Authenticated Task Management Application  
**Course:** [Enter course name and code]  
**Student:** [Enter your name]  
**Student ID:** [Enter student ID]  
**Institution:** International American University  
**Submission date:** [Enter date]

---

## 1. Introduction
The purpose of this assignment was to extend an existing Collaborative To-Do REST API into a complete full-stack task management application. The original backend used Node.js, Express, and MongoDB to provide task operations, but it did not include user authentication or a frontend. Without authentication, the API could not separate one user's tasks from another user's tasks.

The updated application adds a React frontend and JSON Web Token (JWT) authentication. Users can register, sign in, and manage tasks through a dashboard. Every task is connected to the account that created it. The backend checks the access token before allowing task operations and limits database queries to the authenticated user's records.

Authentication and authorization solve different problems. Authentication checks who is making a request, while authorization checks what that user is allowed to access. OWASP (2023) identifies broken access control as a major web application risk, so the application uses server-side ownership checks rather than relying on the frontend to hide other users' information.

## 2. Technologies and System Design
The project uses Node.js as the JavaScript runtime, Express for HTTP routing, MongoDB and Mongoose for data storage, React for the user interface, and Vite for frontend development. JWTs carry signed identity information between the frontend and backend.

The system follows a client-server architecture. React sends HTTP requests to the Express API. The API validates the request, verifies a JWT for protected routes, and reads or updates MongoDB through Mongoose. The server returns JSON responses that the frontend displays.

The JWT uses HMAC-SHA256 and expires after one hour. The token is sent through the HTTP Authorization header using the Bearer scheme. The token structure follows the JSON Web Token standard (Jones et al., 2015). The frontend stores the access token in React memory instead of localStorage. This means refreshing the page requires the user to sign in again, but avoids persistent JavaScript-readable token storage in this assignment.

## 3. Implementation

### 3.1 Registration and Login
The registration endpoint accepts a name, email address, and password. It validates the input, normalizes the email address, checks for an existing account, and hashes the password before saving the user. Passwords are hashed using Node.js scrypt with a random salt. The database stores the password hash rather than the original password.

The login endpoint finds the account by normalized email and verifies the submitted password against the stored hash. If the credentials are valid, the API creates a signed JWT and returns it with the user's public account information. Incorrect credentials produce an authentication error without revealing which field was incorrect.

### 3.2 Protected Routes and Authorization
Authentication middleware reads the Authorization header and expects a Bearer token. It verifies the token's signature and expiration before allowing a protected request to continue. Requests without a valid token receive HTTP 401.

The task model includes a reference to its owner. Every task query includes the authenticated user's ID. This applies to listing, reading, editing, and deleting tasks. Therefore, a user cannot access another account's task by guessing its MongoDB ID. This server-side check is important because frontend-only restrictions do not secure an API.

### 3.3 Task Management Interface
The React dashboard provides a form for creating tasks with a title, description, and due date. Tasks appear in a list with their completion status. Users can edit task information, mark tasks as completed or active, and delete tasks after confirming the action.

The dashboard includes filters for all, active, and completed tasks. Summary cards show total tasks, completed tasks, and remaining tasks. Loading placeholders appear while task data is retrieved. If an API request fails, the interface displays an error instead of silently changing the task list.

The frontend uses GET to retrieve tasks, POST to create a task, PATCH to update selected fields, PUT to replace editable fields, and DELETE to remove a task. The interface updates its local state only after a successful server response.

### 3.4 Configuration and Database
The application reads the MongoDB connection string and JWT signing secret from environment variables. The repository includes an .env.example file containing placeholders. The actual .env file is excluded from Git. MongoDB collections are created automatically when the first user or task document is inserted.

## 4. Results and Testing
The project includes backend unit tests for JWT creation, signature tampering, and token expiration. Run them from the repository root using `npm test`. These tests check the token utility but do not prove that the complete application works with a live database.

Complete these manual tests before submission:
1. Register a new account using a valid name, email, and password.
2. Sign in using the new account.
3. Create a task and confirm it appears in the dashboard.
4. Edit the task title or description and confirm the updated value.
5. Mark the task completed, then mark it active again.
6. Delete the task and confirm it disappears after the API responds successfully.
7. Sign out and confirm the dashboard is no longer accessible.
8. Register a second account and confirm it cannot see the first account's tasks.
9. Send a task request without a token and confirm HTTP 401.
10. Try to access another account's task ID and confirm HTTP 404.

**Test results:** [Record the actual results after running the tests. Do not mark tests as passed unless you have observed the responses.]

**Figure 1:** [Insert a genuine screenshot of the registration or login page.]  
**Figure 2:** [Insert a genuine screenshot of the task dashboard and summary cards.]  
**Figure 3:** [Insert a genuine screenshot showing task creation or editing.]  
**Figure 4:** [Insert a genuine screenshot showing task completion or filtering.]  
**Figure 5:** [Insert a Postman screenshot of a protected request with a successful response.]  
**Figure 6:** [Insert a Postman screenshot showing an unauthenticated request rejected with HTTP 401.]

## 5. Conclusion
This assignment extended the original REST API into a full-stack task management application. The backend now supports user registration, login, signed JWT access tokens, password hashing, and per-user task authorization. The React frontend provides task creation, viewing, editing, completion, filtering, and deletion.

The main improvement is that tasks are no longer shared records that every API caller can access. Each task belongs to one authenticated account, and the backend checks ownership for every task operation. The project also separates configuration secrets from source code and includes instructions for running the frontend and backend locally.

The application is a development foundation rather than a production-ready service. A production deployment should add HTTPS, request rate limiting, password reset, stronger monitoring, and a more persistent session strategy. The next step is to run the application locally, complete the manual tests, and capture genuine screenshots for the final report.

## References
Jones, M., Bradley, J., & Sakimura, N. (2015). *JSON Web Token (JWT)* (RFC 7519). RFC Editor. https://doi.org/10.17487/RFC7519

OWASP Foundation. (2023). *OWASP Top 10: The ten most critical web application security risks*. https://owasp.org/Top10/

OWASP Foundation. (2023). *Password storage cheat sheet*. OWASP Cheat Sheet Series. https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
