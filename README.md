# D²Report App

A full-stack application for storing and viewing reports and records. Built with Next.js, Prisma, and various modern technologies, it provides a secure and intuitive interface for users to manage their data.

## Features
- **User Authentication**: Secure login using Google OAuth via NextAuth.js.
- **Report Management**: Create, read, update, and delete reports with robust validation.
- **Data Display**: Dynamic tables with sorting, filtering, and pagination using TanStack Table.
- **Responsive Design**: Fully responsive UI designed with Tailwind CSS for mobile and desktop.
- **State Management**: Efficient data fetching and state management using TanStack Query and Zustand.

## Technologies
  - Next.js
  - Tailwind CSS
  - shadcn (UI Components)
  - React Hook Form
  - Zod (Validation)
  - TanStack Query
  - TanStack Table
  - tRPC (Type-safe API)
  - Prisma (ORM)
  - NextAuth.js (Authentication)

## Demo
https://report.devviantex.com/

## Screenshots

### Desktop View
<div style="display: flex; gap: 10px;">
  <img src="public/demo/d1.jpeg" alt="Desktop View 1" width="600" />
  <img src="public/demo/d2.jpeg" alt="Desktop View 2" width="600" />
</div>

### Mobile View
<div style="display: flex; gap: 10px;">
  <img src="public/demo/m1.jpeg" alt="Mobile View 1" width="300" />
  <img src="public/demo/m2.png" alt="Mobile View 2" width="300" />
</div>



## How to Run the Project


### Setup
1. Install dependencies (Autometically updat prisma schema if you want to adapt the model for your app do it here or npm i every time chnaging the schema):
   ```bash
   npm install
   ```

3. create required env:
   ```bash
   npm create-env
   ```

4. Now the app can be accesses as guest only. If you want to log in with credentails or goole auth, you need to set up the database by 
   ```bash
   npm start-database
   ```
   and set google env
   ```bash
   #GOOGLE_CLIENT_ID="google-client-id"
   #GOOGLE_CLIENT_SECRET="google-client-secret"
   ```
   or one of them.

### Running the Application
Start the development server:
```bash
npm run dev
```
Open your browser and navigate to [http://localhost:3000](http://localhost:3000).


### Lints is set, but not required to run
To run the unit tests:
```bash
npm run prepare
```