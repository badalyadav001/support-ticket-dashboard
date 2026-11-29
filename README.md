# Support Ticket Dashboard

A responsive support ticket dashboard built with React and Vite. It allows users to view support tickets, filter them by status, and update ticket statuses with simulated API behavior.

Features

- Fetches tickets using an asynchronous mock API.
- Displays loading and empty-filter states.
- Filters tickets by Open, In progress, and Resolved status.
- Allows users to select and save a new ticket status.
- Simulates a predictable first-save failure.
- Displays an error when saving fails and provides a Retry option.
- Updates the ticket status only after a successful save.
- Responsive layout and keyboard-accessible native controls.

Tech Stack

- React
- JavaScript (ES6+)
- Vite
- CSS
- Mock asynchronous API

Getting Started

1. Clone the repository

bash
git clone YOUR_GITHUB_REPOSITORY_URL

2. Navigate to the project

bash
cd support-ticket-dashboard

3. Install dependencies

bash
npm install

4. Start the development server

bash
npm run dev

Open the local URL shown in your terminal, usually `http://localhost:5173`.

How to Test the Save Failure and Retry

1. Open the dashboard and wait for the tickets to load.
2. Select a ticket and choose a different status from its status dropdown.
3. Click Save.
4. The first save attempt for that ticket intentionally fails and displays an error message.
5. The ticket continues to display its last successfully saved status.
6. Click Retry.
7. The second attempt succeeds, and the updated status appears in the dashboard.
8. Check the status filters to verify that the ticket appears under its new status.

Note: The mock API simulates data in memory. Ticket changes and save-attempt tracking reset when the application is reloaded.

AI Tool Usage

ChatGPT was used to assist with project planning, implementation guidance, and reviewing the mock API failure/retry flow. I reviewed the code and manually tested ticket loading, status filtering, the intentional save failure, and successful retry behavior.
