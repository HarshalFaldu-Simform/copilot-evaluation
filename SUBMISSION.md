# Submission Summary

## Track Chosen

<!-- Mark your choice with [x] -->

- [x] Backend Only
- [ ] Frontend Only
- [ ] Full-Stack (Both)

## GitHub Copilot Usage Summary

<!-- Describe how you used AI throughout the test. Be specific about when and how you leveraged AI tools. -->

So initially I have asked copilot to understand the given boilerplate and understand the folder structure and the coding structure that have been used
in the code. Then after, I have explained copilot the requirements and the standards that needs to be followed. Also I have used copilot to solve the errors I am getting in the development.

## Key Prompts Used

<!-- List 3-5 important prompts you used with your AI assistant -->

1. @workspace Can you understand the project structure and explain in detail the list of points:

Error handling
Folder structure
How middleware is implemented
How routes are managed
Coding pattern used in this boilerplate
I just wanted you to understand the structure and explain. No modifications needed.

2. @workspace /new I wanted you to create a Rest APIs for Task management system which contains Create, Read, Update & delete operation of tasks. Thinks we need to take care of while creating the APIs as listed below:

- We does not require database for managing taks, we need to manage it with in memory storage.
- We need to add input validation and proper error handling for the task data.
- We need to manage proper response structure including status code and required data with proper message.
- We need to create interfaces under models/ folder to manage task structure.
- Task structure should include following fields: - id (better if we use uuid) - title (string) - description (string) - status (can be enum with fields: ToDo, In Progress, Done) - priority (can be enum with fields: Low, Medium, High) - due date - created at - updated at
- Follow same architecture and coding pattern
- No need to add anything more than what is required.
- Manage proper controller, route and model structure for task management
- Add necessary files with required details.

Let me know if anything additional details is necessary.

3. @workspace Create the files which are newly added in above directory structure which are related to task management rest apis.
   Note: Use same directory as root directory.

4. @workspace I am getting new error after making changes in tsconfig.json file

Error: TypeError: Unknown file extension ".ts" for /home/harshal/Desktop/Copilot-Evaluation/CopilotTest/backend/src/server.ts
at Object.getFileProtocolModuleFormat [as file:] (node:internal/modules/esm/get_format:218:9)
at defaultGetFormat (node:internal/modules/esm/get_format:244:36)
at defaultLoad (node:internal/modules/esm/load:122:22)
at async ModuleLoader.loadAndTranslate (node:internal/modules/esm/loader:479:32)
at async ModuleJob.\_link (node:internal/modules/esm/module_job:112:19) {
code: 'ERR_UNKNOWN_FILE_EXTENSION'
}
[nodemon] app crashed - waiting for file changes before starting...

Can you please fix this issue?

5. @workspace /fix

Can you please reset the changes and try to fix below error from root?

Error: TypeError: Unknown file extension ".ts" for /home/harshal/Desktop/Copilot-Evaluation/CopilotTest/backend/src/server.ts
at Object.getFileProtocolModuleFormat [as file:] (node:internal/modules/esm/get_format:218:9)
at defaultGetFormat (node:internal/modules/esm/get_format:244:36)
at defaultLoad (node:internal/modules/esm/load:122:22)
at async ModuleLoader.loadAndTranslate (node:internal/modules/esm/loader:479:32)
at async ModuleJob.\_link (node:internal/modules/esm/module_job:112:19) {
code: 'ERR_UNKNOWN_FILE_EXTENSION'
}
[nodemon] app crashed - waiting for file changes before starting...

Also provide the explanation of what is causing the error ?

## Design Decisions (optional)

<!-- Explain key architectural or implementation decisions you made and why -->

- **Decision 1:** - We does not require database for managing task, we need to manage it with in memory storage.

  - **Reasoning:** We don't require database so I have asked copilot to use in memory storage

## Challenges Faced

<!-- Optional: Describe any challenges encountered and how you overcame them -->

I have faced the issue in tsconfig setting through out repo. Copilot keeps me in loop by changing module from commonjs to ES and from ES to commonjs.

## Time Breakdown

<!-- Optional: Approximate time spent on each phase -->

- Planning & Setup: [10 minutes]
- Core Implementation: [15 minutes]
- Testing & Debugging: [30 minutes]
- Additional Requirements (30-min mark): [Unable to proceed]
- Additional Requirements (45-min mark): [Unable to proceed]
- Optional Challenge (if attempted): [Unable to proceed]

## Optional Challenge

<!-- If you attempted an optional challenge, specify which one -->

- [x] Not Attempted
- [ ] Option 1: Request Logging Middleware
- [ ] Option 2: API Pagination
- [ ] Option 3: Advanced Validation
- [ ] Option 4: Task Filtering & Search
- [ ] Option 5: Form Validation & UX
- [ ] Option 6: Drag-and-Drop Task Reordering
- [ ] Option 7: Local Storage / Offline Support
- [ ] Option 8: Real-time Updates
- [ ] Option 9: Task Statistics Dashboard

## Additional Notes

<!-- Any other information you'd like to share about your implementation -->

Nothing

---

## Submission Checklist

<!-- Verify before submitting -->

- [x] Code pushed to public GitHub repository
- [x] All mandatory requirements completed
- [x] Code is tested and functional
- [x] README updated (if needed)
- [x] This SUBMISSION.md file completed
- [x] MS Teams recording completed and shared
- [x] GitHub repository URL provided to RM
- [x] MS Teams recording link provided to RM
