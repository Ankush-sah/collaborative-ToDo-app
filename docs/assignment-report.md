# Full-Stack Authenticated Task Management Application

**Student:** [Your full name]  
**Course:** [Course code and title]  
**Institution:** International American University  
**Instructor:** [Instructor name]  
**Submission date:** [Date]

## 1. Introduction
This assignment extends an existing REST-based collaborative To-Do application into a full-stack task management system. The original project used Express and MongoDB to create, read, update, and delete task records. It did not provide user accounts or a frontend. This version adds registration, login, protected API routes, task ownership, and a React dashboard.

The main objective is to connect the user interface with the backend so a user can manage personal tasks through a browser. The system also applies basic security practices, including password hashing, signed access tokens, input validation, and authorization checks. Authentication is important because applications must verify identity before allowing access to private resources (OWASP Foundation, 2021).

## 2. Tools and Technologies
The backend uses Node.js and Express to provide HTTP endpoints. MongoDB stores user and task documents, while Mongoose defines the data models. The frontend uses React for reusable interface components and Vite for the development server and build process.

JSON Web Tokens (JWT) represent an authenticated session. The server signs a token after successful registration or login and verifies it on protected requests. JWT is a compact claims format that can be digitally signed so a receiving application can verify its integrity (Jones et al., 2015). Passwords are hashed with bcrypt instead of being stored as readable text.

## 3. Implementation
### 3.1 Authentication
The application provides registration and login forms. During registration, the backend validates the name, email address, and password length. It converts the email to lowercase, checks whether the account already exists, hashes the password, and saves the user record. During login, the backend compares the submitted password with the stored hash. If the credentials are valid, it issues a JWT with a limited lifetime.

The frontend stores the access token in React application state and attaches it to protected requests using the Authorization Bearer header. The dashboard is displayed after successful authentication. The token is not stored in localStorage; therefore, refreshing the page requires the user to sign in again.

### 3.2 Task Management
The dashboard allows users to create tasks with a title, description, and optional due date. Existing tasks are displayed with their completion status. Users can edit task details, mark tasks as complete or incomplete, search by title or description, filter the list, and delete tasks.

The frontend communicates with the backend through HTTP requests. It displays a loading message while tasks are retrieved and shows an error when a request fails. A task is removed from the interface only after the server confirms that the delete request succeeded.

### 3.3 Authorization and Data Ownership
Each task document contains a reference to the user who created it. Authentication middleware verifies the Bearer token and attaches the corresponding user to the request. Task queries include both the task identifier and the authenticated user's identifier. This prevents one account from reading or changing another account's tasks by guessing a task ID.

### 3.4 Configuration
The backend reads its database connection string and JWT signing secret from environment variables. The `.env.example` file documents the required settings. The real `.env` file is excluded from version control so credentials are not published with the source code.

## 4. Results and Testing
**Complete this section after running the application locally.** Record the actual result for each test. Do not describe expected results as if they were observed.

| Test | Expected result | Actual result |
|---|---|---|
| Register a new account | Account created and token returned | [Record result] |
| Register duplicate email | Conflict response | [Record result] |
| Login with correct password | Token returned | [Record result] |
| Login with incorrect password | Request rejected | [Record result] |
| Open task endpoint without token | 401 response | [Record result] |
| Create and list a task | Task saved and displayed | [Record result] |
| Edit and complete a task | Updated values displayed | [Record result] |
| Delete a task | Task removed after server success | [Record result] |
| Access another user's task | Not found / access denied | [Record result] |

### Screenshots to insert
1. Registration or login page.
2. Dashboard showing task summary and task list.
3. Create or edit task form.
4. Postman response showing a successful authenticated task request.
5. Postman response showing a protected request rejected without a token.
6. Optional: two accounts demonstrating separate task lists.

**Repository:** https://github.com/Ankush-sah/collaborative-ToDo-app

## 5. Conclusion
The project extends the original REST API into a full-stack application with authentication and a browser-based task dashboard. The backend identifies the user making each request and limits task operations to that user's records. The React interface provides the main task management operations and communicates with the API through authenticated requests.

The project demonstrates why authentication and authorization are separate requirements. A valid login identifies the user, while ownership checks decide which task records that user may access. Before submission, the application must be run with a configured MongoDB database, the test table must be completed using actual results, and screenshots must be captured from the running application.

## References
Jones, M., Bradley, J., & Sakimura, N. (2015). *JSON Web Token (JWT)* (RFC 7519). Internet Engineering Task Force. https://doi.org/10.17487/RFC7519

OWASP Foundation. (2021). *OWASP Top 10: The ten most critical web application security risks*. https://owasp.org/Top10/

React Team. (2024). *React documentation*. https://react.dev/learn
