export const profile = {
  name: "Saketh Gajula",
  role: "Full Stack Software Developer",
  bio: "Full Stack Software Developer with 2.7 years of experience building mobile applications and backend APIs using React Native, .NET MAUI, and ASP.NET Core.",
  email: "sakethgajula19@gmail.com",
  github: "https://github.com/gajulasaketh",
  linkedin: "https://www.linkedin.com/in/gajulasaketh",
  resumeUrl: "https://drive.google.com/file/d/1T4vYgV1qvagXAc7qeuvJ0-l6cxMW_ntD/view?usp=drive_link",
};

export const experience = [
  {
    id: "1",
    company: "Deccansoft Software Services Pvt. Ltd",
    role: "Full Stack Developer",
    duration: "2023 – Present",
    description:
      "Developing cross-platform mobile apps with React Native and .NET MAUI, building ASP.NET Core Web APIs, and leveraging AI-assisted development tools (GitHub Copilot, Claude Code) to accelerate delivery.",
  },
];

export const projects = [
  {
    id: "1",
    title: "Dentomate AI",
    subtitle: "Patient Management System",
    type: "Mobile App",
    description:
      "A cross-platform patient management mobile app enabling doctors to manage patient appointments, visit history, and medical reports efficiently. Initially built with .NET MAUI, later upgraded and migrated to React Native to improve performance, scalability, and UI flexibility.",
    techStack: [".NET MAUI", "React Native", "REST API"],
    hasScreenshots: true,
    screenshots: [
      { src: "/assets/DentomateDashboard.jpg", label: "Dashboard" },
      { src: "/assets/DentomatePatientsList.jpg", label: "Patients List" },
      { src: "/assets/DentomateAddPatient.jpg", label: "Add Patient" },
      { src: "/assets/DentomateNavigationMenu.jpg", label: "Navigation Menu" },
    ],
    highlights: [
      { icon: "stethoscope", title: "Patient Management", desc: "Manage appointments, visit history, and medical reports from a centralized dashboard." },
      { icon: "arrow-left-right", title: "Platform Migration", desc: "Initially built with .NET MAUI, later migrated to React Native for improved performance and UI flexibility." },
      { icon: "bar-chart-2", title: "Real-time Dashboard", desc: "Centralized dashboard providing real-time access to patient data, reducing manual record-keeping." },
      { icon: "cloud", title: "REST API Integration", desc: "Integrated backend REST APIs to synchronize appointment schedules, patient records, and medical reports." },
      { icon: "smartphone", title: "Cross-platform", desc: "Responsive UI/UX ensuring smooth navigation and consistent performance across Android and iOS." },
    ],
  },
  {
    id: "2",
    title: "FireExt",
    subtitle: "Fire Extinguisher Maintenance System",
    type: "Mobile App",
    description:
      "A React Native mobile application to track 1,500+ fire extinguishers across multiple locations. Built with ASP.NET Core Web APIs for registering extinguishers, updating maintenance records, and searching by ID using NFC tags. Features quarterly inspection system with automatic due date calculations and 5-year pressure test tracking.",
    techStack: ["React Native", "ASP.NET Core Web API", "NFC", "Azure Blob Storage"],
    hasScreenshots: true,
    screenshots: [
      { src: "/assets/FireExtDashboard.jpg", label: "Dashboard" },
      { src: "/assets/FireExtAddNewExtinguisher.jpg", label: "Add New Extinguisher" },
      { src: "/assets/FireExtMaintanance.jpg", label: "Maintenance Records" },
      { src: "/assets/FireExtPendingList.jpg", label: "Pending Inspections" },
      { src: "/assets/FireExtNavigationMenu.jpg", label: "Navigation Menu" },
    ],
    highlights: [
      { icon: "flame", title: "1,500+ Extinguishers", desc: "Track fire extinguishers across multiple locations with NFC tag identification." },
      { icon: "cpu", title: "NFC Tag Integration", desc: "Register and search extinguishers by ID using NFC tags for quick field access." },
      { icon: "calendar", title: "Quarterly Inspections", desc: "Automatic due date calculations for quarterly inspection cycles and 5-year pressure test tracking." },
      { icon: "layout-dashboard", title: "Admin Dashboard", desc: "Total assets, pending maintenance, and progress reports with Excel export using Azure Blob Storage." },
      { icon: "server", title: "ASP.NET Core Web API", desc: "Backend APIs for registering extinguishers, updating maintenance records, and data synchronization." },
    ],
  },
  {
    id: "3",
    title: "LoveMyLotto",
    subtitle: "Payment Integration System",
    type: "Web Application",
    description:
      "Implemented PayPal payment gateway integration using ASP.NET Core Web API to support secure one-time payments and subscription-based billing. Integrated PayPal APIs to handle payment authorization, transaction processing, and subscription management with robust error handling.",
    techStack: ["ASP.NET Core Web API", "PayPal API"],
    hasScreenshots: false,
    screenshots: [],
    architecture: [
      { icon: "user", label: "User" },
      { icon: "globe", label: "Web App" },
      { icon: "server", label: "ASP.NET Core API" },
      { icon: "credit-card", label: "PayPal API" },
    ],
    highlights: [
      { icon: "credit-card", title: "PayPal Payment Gateway", desc: "Integrated PayPal payment gateway using ASP.NET Core Web API for secure one-time payments and subscription-based billing." },
      { icon: "refresh-cw", title: "Subscription Management", desc: "Implemented subscription-based billing workflows with automated recurring payment handling." },
      { icon: "shield-check", title: "Transaction Processing", desc: "Integrated PayPal APIs to handle payment authorization, transaction processing with robust error handling." },
      { icon: "bug", title: "End-to-End Testing", desc: "Assisted in end-to-end testing of payment workflows, validating successful transactions and edge-case error scenarios." },
      { icon: "git-merge", title: "System Integration", desc: "Collaborated with the development team to ensure smooth integration of the payment module within the existing system architecture." },
    ],
  },
  {
    id: "4",
    title: "BITC LMS",
    subtitle: "Online Learning Management System",
    type: "Mobile App",
    description:
      "A mobile application for online course browsing and learning built with React Native and JavaScript. Supporting course listings, progress tracking, and learning flow screens with a focus on user experience and seamless navigation to improve learner engagement and session duration.",
    techStack: ["React Native", "JavaScript"],
    hasScreenshots: false,
    screenshots: [],
    features: [
      { icon: "book-open", label: "Course Listings" },
      { icon: "bar-chart-2", label: "Progress Tracking" },
      { icon: "play-circle", label: "Learning Flows" },
      { icon: "cloud-download", label: "Data Sync" },
      { icon: "navigation", label: "Seamless Navigation" },
      { icon: "clock", label: "Session Tracking" },
    ],
    highlights: [
      { icon: "book-open", title: "Course Browsing", desc: "Mobile application for online course browsing and learning with course listings and detailed views." },
      { icon: "trending-up", title: "Progress Tracking", desc: "Real-time progress tracking across courses with completion status and learning milestones." },
      { icon: "layers", title: "Learning Flows", desc: "Structured learning flow screens for seamless navigation through course content and modules." },
      { icon: "smile", title: "User Experience", desc: "Focused on user experience and seamless navigation, contributing to improved learner engagement and session duration." },
      { icon: "refresh-cw", title: "Backend Sync", desc: "Integrated backend services for real-time course and user data synchronization." },
    ],
  },
];

export const skills = [
  { category: "Programming Languages", items: ["C#", "Java"] },
  { category: "Frameworks", items: ["ASP.NET Core", "Web API", "ASP.NET MVC", "React TS", ".NET MAUI"] },
  { category: "UI Technologies", items: ["HTML", "CSS", "NativeWind", "JavaScript", "TypeScript"] },
  { category: "Databases", items: ["MySQL", "Oracle"] },
  { category: "Cloud", items: ["Microsoft Azure", "Azure Data Factory", "Azure Storage"] },
  { category: "AI-Assisted Dev", items: ["GitHub Copilot", "Claude Code", "AI Agents"] },
  { category: "Tools", items: ["Git", "Postman", "Swagger", "Visual Studio", "VS Code"] },
];
