Writing
Smart Task Manager
A MERN Stack Task Management Application built using MongoDB, Express.js, React.js, and Node.js.
Features
Add new tasks
View all tasks
Edit existing tasks
Delete tasks
Mark tasks as completed or pending
Search tasks by title
Filter tasks (All, Completed, Pending)
Store tasks in MongoDB database
Technologies Used
Frontend: React.js, CSS
Backend: Node.js, Express.js
Database: MongoDB
Tools: VS Code, Git, GitHub
Project Structure
smart-task-manager/
├── public/
├── src/
│   ├── App.jsx
│   └── App.css
├── server/
│   ├── models/
│   ├── db.js
│   ├── server.js
│   └── .env
├── package.json
└── README.md
Installation and Setup
Clone the repository:
git clone https://github.com/sravanthisrungarapati/smart-task-manager.git
Open the project folder:
cd smart-task-manager
Install frontend dependencies:
npm install
Configure MongoDB connection in server/.env:
MONGO_URI=your_mongodb_connection_string
Start the backend server:
node server.js
Run this command from the server folder.
Start the frontend in another terminal:
npm run dev
API Endpoints
Method
Endpoint
Description
GET
/api/tasks
Get all tasks
POST
/api/tasks
Add a task
PUT
/api/tasks/:id
Update a task
DELETE
/api/tasks/:id
Delete a task
Author
Sravanthi Srungarapati