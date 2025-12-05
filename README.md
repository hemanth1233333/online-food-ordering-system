# Online Food Ordering System

This project contains the Database Implementation and Frontend for the Online Food Ordering System.

## Prerequisites

- **Node.js**: Install from [nodejs.org](https://nodejs.org/) (Version 16+ recommended).
- **VS Code**: Visual Studio Code.

## How to Run in VS Code

1.  **Download and Unzip**: Download all the project files into a folder.
2.  **Open Project**: Open this folder in VS Code.
3.  **Install Dependencies**:
    Open the terminal (`Ctrl` + `~` or `View` > `Terminal`) and run the following command to install the required libraries (React, Vite, Recharts, Lucide, etc.):
    ```bash
    npm install
    ```
4.  **Run Development Server**:
    In the terminal, run:
    ```bash
    npm run dev
    ```
5.  **Open Application**:
    The terminal will show a local URL (usually `http://localhost:5173`). 
    Hold `Ctrl` and click the link (or copy-paste it into Chrome) to view the fully functional application.

## Project Structure

- `components/`: React components for Basic and Advanced functions.
- `services/db.ts`: Mock Database service simulating SQL operations (contains seed data).
- `types.ts`: TypeScript interfaces mirroring the ER Diagram.
- `App.tsx`: Main application entry point.

## Functionality

- **Basic Functions**: 
  - Insert records (Users, Restaurants, Items).
  - Search menus (Filter by text or Restaurant).
  - Update order status.
  - Delete/Cancel orders.
- **Advanced Functions**: 
  - Personalized Recommendations based on user history.
  - Dynamic Combo Pricing (Auto-discounts).
- **Visualizations**: 
  - Real-time visualization of Join Queries and Aggregate Queries.
