# Student Management Frontend

A simple React application that serves as the frontend for a student management system. The UI allows an administrator to log in and perform CRUD operations on student records (create, read, update, delete) via a REST API.

---

## 🚀 Features

- Admin **login/logout** with token stored in `localStorage`
- Dashboard to **view all students** in a table
- Form for **adding and editing** student entries
- **Delete** students with confirmation modal
- Reusable modal component for messages and confirmations
- API helper with authorization interceptor
- Basic unit tests for login and dashboard components


## 🛠️ Technologies

- React (Create React App)
- Axios for HTTP requests
- CSS Modules/styles for component-specific styling
- Jest & React Testing Library for tests


## 📁 Project Structure

```
src/
├─ api.js                # Axios instance with auth interceptor
├─ App.js                # Root component with routing logic
├─ components/
│  └─ Modal.js           # Reusable modal dialog
├─ pages/
│  ├─ Login.js           # Login form component
│  └─ Dashboard.js       # Student CRUD dashboard
├─ services/
│  ├─ authService.js     # Login/logout API calls
│  └─ studentService.js  # CRUD API calls for students
└─ (styles & tests...)   # CSS and test files alongside components
```


## ⚙️ Getting Started

### Prerequisites

- Node.js 14+ / npm 6+
- A running backend API on `http://127.0.0.1:8000/api` (adjust `baseURL` in `src/api.js` if needed)


### Installation

```bash
npm install
```


### Running Locally

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The app will reload on code changes.


### Running Tests

```bash
npm test
```

Jest will launch in watch mode and run the included component tests.


### Building for Production

```bash
npm run build
```

Generates an optimized production bundle in the `build/` directory. Deploy that folder to your preferred static host.


## 🔧 Configuration

The only configuration currently is the API base URL, which is defined in `src/api.js`:

```js
const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: { "Content-Type": "application/json" },
});
```

Change this value or manage it with environment variables as needed.


## 📝 Notes

- Authentication token is attached automatically to every request via an Axios interceptor.
- Student data is fetched when the dashboard mounts and after each mutation.
- Error handling is rudimentary; failure messages display in the modal component.


