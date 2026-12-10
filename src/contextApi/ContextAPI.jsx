import React, { createContext, useContext } from 'react'

export const todoContext = createContext();

export default function ContextAPI({ children }) {

    const todoData = [
    {
      id: 1,
      taskName: "Setup Vite + React project",
      description: "Initialize the frontend repository with Tailwind CSS and Flowbite React.",
      status: "Done"
    },
    {
      id: 2,
      taskName: "Configure React Router",
      description: "Add BrowserRouter and define routes for login, dashboard, and products.",
      status: "Done"
    },
    {
      id: 3,
      taskName: "Build authentication state",
      description: "Store JWT token in localStorage and attach headers for API calls.",
      status: "In Progress"
    },
    {
      id: 4,
      taskName: "Design database schema",
      description: "Create normalized tables for users, products, orders, and categories.",
      status: "Done"
    },
    {
      id: 5,
      taskName: "Create product listing page",
      description: "Fetch product records from the backend API and render them in a responsive grid.",
      status: "In Progress"
    },
    {
      id: 6,
      taskName: "Implement Edit Product form",
      description: "Allow admins to update product price, stock quantity, and description.",
      status: "new"
    },
    {
      id: 7,
      taskName: "Add password hashing",
      description: "Integrate bcrypt in Node.js registration and login endpoints.",
      status: "Done"
    },
    {
      id: 8,
      taskName: "Build search and filter bar",
      description: "Filter tasks and products dynamically by keyword and status.",
      status: "new"
    },
    {
      id: 9,
      taskName: "Configure CORS policy",
      description: "Allow frontend origin requests to communicate with the Express server.",
      status: "Done"
    },
    {
      id: 10,
      taskName: "Create user profile view",
      description: "Display logged-in user account details and recent activity logs.",
      status: "new"
    },
    {
      id: 11,
      taskName: "Write API error middleware",
      description: "Centralize HTTP status codes and clean JSON error responses on the backend.",
      status: "In Progress"
    },
    {
      id: 12,
      taskName: "Add pagination controls",
      description: "Paginate large datasets into pages of 10 items per view.",
      status: "new"
    },
    {
      id: 13,
      taskName: "Set up AWS EC2 instance",
      description: "Provision server environment and configure security group firewall rules.",
      status: "In Progress"
    },
    {
      id: 14,
      taskName: "Add delete confirmation modal",
      description: "Prompt users before permanently removing records from the database.",
      status: "new"
    },
    {
      id: 15,
      taskName: "Write project README",
      description: "Document environment variables, setup steps, and API endpoint usage.",
      status: "new"
    }
  ];

  return (
    <todoContext.Provider value={{ todoData }}>
      {children}
    </todoContext.Provider>
  )
}

