# 🎟️ Customer Support Zone — Ticket System

A modern, responsive React application for managing customer support tickets with real-time status tracking, priority management, and comprehensive ticket workflow visualization.

## 📌 Overview

Customer Support Zone is a full-featured ticket management system designed to streamline customer support operations. The application enables support teams to view, track, and manage customer tickets across multiple statuses—from initial creation through resolution. With an intuitive dashboard and real-time statistics, teams can efficiently prioritize and resolve issues.

---

## 🚀 Features

- **📊 Real-Time Dashboard**: Display live counters for In-Progress and Resolved tickets with beautiful gradient cards
- **🎟️ Ticket Management**: View comprehensive customer tickets with title, description, customer name, and creation date
- **⚡ Priority Levels**: Visual indicators for HIGH, MEDIUM, and LOW priority tickets for quick assessment
- **🔄 Status Workflow**: Move tickets through statuses—Open → In-Progress → Resolved
- **📋 Task Status Panel**: Dedicated sidebar showing all in-progress tickets with one-click completion
- **✅ Resolved Tasks Display**: Automatically updated list of completed support tickets
- **🔔 Toast Notifications**: Real-time feedback notifications for ticket status updates
- **📱 Responsive Design**: Fully responsive layout optimized for desktop and mobile devices (iOS, Android)
- **⚙️ Suspense Loading**: Smooth loading experience with loading spinner while fetching ticket data
- **🎨 Modern UI**: Clean, professional design built with Tailwind CSS and DaisyUI components

---

## 🛠️ Tech Stack

| Category               | Technology                                 |
| ---------------------- | ------------------------------------------ |
| **Frontend Framework** | React 19.1.1                               |
| **Build Tool**         | Vite 7.1.7                                 |
| **Styling**            | Tailwind CSS 4.1.14                        |
| **Component Library**  | DaisyUI 5.1.27                             |
| **Notifications**      | React-Toastify 11.0.5                      |
| **Icons**              | FontAwesome 7.1.0 (Solid, Regular, Brands) |
| **React Integration**  | @fortawesome/react-fontawesome 3.1.0       |
| **Code Quality**       | ESLint 9.36.0                              |
| **Module System**      | ES Modules                                 |

---

## 🧩 Project Structure

```
customer-support-zone-app/
├── src/
│   ├── components/
│   │   ├── Banner.jsx           # Statistics dashboard showing In-Progress and Resolved counts
│   │   ├── Card.jsx             # Individual ticket card component
│   │   ├── Cards.jsx            # Container for displaying all tickets
│   │   ├── Footer.jsx           # Footer with social links and information
│   │   ├── Main.jsx             # Main layout container with sidebar
│   │   ├── Navbar.jsx           # Navigation header with brand and menu
│   │   ├── ResolvedTasks.jsx    # Sidebar panel for completed tickets
│   │   ├── Status.jsx           # In-progress ticket display with completion button
│   │   └── TaskStatus.jsx       # In-progress tickets container
│   ├── App.jsx                  # Root component with data fetching and state management
│   ├── App.css                  # Application styles
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles
├── public/
│   └── tickets.json             # Sample ticket data (JSON format)
├── package.json                 # Dependencies and scripts
├── vite.config.js               # Vite configuration
├── eslint.config.js             # ESLint configuration
└── index.html                   # HTML template
```

---

## ⚙️ Installation & Setup

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd customer-support-zone-app
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port shown in terminal)

### Step 4: Build for Production

```bash
npm run build
```

### Additional Commands

```bash
# Lint code for errors and style issues
npm run lint

# Preview production build
npm run preview
```

---

## 🔐 Environment Variables

This project does not require environment variables. Ticket data is loaded from a local JSON file (`public/tickets.json`).

To integrate with a backend API in the future, you may add:

```env
VITE_API_URL=https://api.example.com
VITE_API_KEY=your_api_key_here
```

---

## 🌐 Live Demo

[Live Demo Link][https://online-customer-support-zone.netlify.app/]

---

## 📸 Screenshots

### Home Page

![Dashboard Overview] - Coming Soon

### Ticket Management

![Ticket Cards] - Coming Soon

### Mobile Responsiveness

![Mobile View] - Coming Soon

---

## 📈 Key Learnings & Highlights

### Development Highlights

- **React 19 Suspense Integration**: Implemented modern React 19 `use()` hook with Suspense for handling async data fetching elegantly
- **Responsive Design Mastery**: Built fully responsive layouts using Tailwind CSS with breakpoints (mobile-first approach)
- **Component Architecture**: Designed modular, reusable components with clear separation of concerns and data flow
- **State Management**: Managed complex ticket state updates and status transitions using React hooks
- **Styling with Tailwind**: Leveraged utility-first CSS for rapid UI development with custom gradients and color schemes
- **User Experience**: Implemented toast notifications for real-time user feedback on ticket actions
- **Icon Integration**: Integrated FontAwesome icons for enhanced visual communication
- **Code Quality**: Configured ESLint for maintaining consistent code standards throughout the project

### Technical Skills Gained

✅ React component composition and props management  
✅ Async data fetching and error handling  
✅ Conditional rendering and filtering with JavaScript  
✅ Tailwind CSS utility classes and responsive design  
✅ DaisyUI component integration  
✅ State management with useState hook  
✅ Vite-based development workflow  
✅ JSON data manipulation and array operations

---

## 🔮 Future Improvements

- **Backend Integration**: Connect to a RESTful API for persistent ticket storage
- **User Authentication**: Add login system with role-based access control (Admin, Support Agent, Customer)
- **Search & Filter**: Implement advanced filtering by priority, status, date range, and customer name
- **Pagination**: Add pagination for handling large ticket volumes efficiently
- **Ticket Creation**: Build ticket submission form for customers to report new issues
- **Edit Functionality**: Allow users to edit ticket details after creation
- **Export Feature**: Generate PDF or CSV reports of tickets
- **Dark Mode**: Add theme toggle for dark/light mode support
- **Real-Time Updates**: Implement WebSocket for live ticket status updates across users
- **Analytics Dashboard**: Create charts and graphs for ticket trends and resolution metrics
- **Email Notifications**: Send email alerts for ticket status changes
- **Attachment Support**: Allow users to upload files/screenshots with tickets

---

## 📝 License

This project is open-source and available for educational and portfolio purposes.

---

## 🤝 Support

For questions or issues, please contact the development team or refer to the project documentation.

---

**Built with ❤️ using React, Tailwind CSS, and modern web technologies**


