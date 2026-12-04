import type { NavItem } from "@/components/shell";

export const facultyNav: NavItem[] = [
  { href: "/faculty", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/faculty/course-information", label: "Course Information", icon: "Info" },
  { href: "/faculty/course-file/showcase", label: "Course Showcase (A–Z)", icon: "BookOpen" },
  { href: "/faculty/course-file", label: "Course File (Manage)", icon: "FolderLock" },
  { href: "/faculty/micro-session-plans", label: "Micro Session Plans", icon: "CalendarCheck" },
  { href: "/faculty/syllabus", label: "Syllabus", icon: "ListTree" },
  { href: "/faculty/units-sessions", label: "Units & Sessions", icon: "Layers" },
  { href: "/faculty/materials", label: "Chapter PPTs & Materials", icon: "FileText" },
  { href: "/faculty/practicals", label: "Practical Management", icon: "FlaskConical" },
  { href: "/faculty/alas", label: "ALA Management", icon: "ClipboardCheck" },
  { href: "/faculty/exit-tickets", label: "Exit Tickets & Quizzes", icon: "TicketCheck" },
  { href: "/faculty/videos", label: "Video Library", icon: "Video" },
  { href: "/faculty/important-questions", label: "Important Questions", icon: "HelpCircle" },
  { href: "/faculty/doubts", label: "Doubt Management", icon: "MessageCircleQuestion" },
  { href: "/faculty/students", label: "Student Management", icon: "Users" },
  { href: "/faculty/running-case", label: "Running Case", icon: "Workflow" },
  { href: "/faculty/projects", label: "Student Projects", icon: "GraduationCap" },
  { href: "/faculty/reports", label: "Reports & Analytics", icon: "BarChart3" },
  { href: "/faculty/announcements", label: "Announcements", icon: "Megaphone" },
  { href: "/faculty/settings", label: "Settings", icon: "Settings" },
];
