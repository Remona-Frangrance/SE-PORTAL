import { requirePageRole } from "@/lib/auth";
import { Shell, type NavItem } from "@/components/shell";
const nav: NavItem[] = [
  { href: "/student", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/student/activities", label: "Interactive Activities (POE)", icon: "Sparkles" },
  { href: "/student/materials", label: "Chapter PPTs & Notes", icon: "FileText" },
  { href: "/student/sessions", label: "Sessions", icon: "BookOpen" },
  { href: "/student/practicals", label: "Practicals", icon: "FlaskConical" },
  { href: "/student/alas", label: "ALAs", icon: "ClipboardCheck" },
  { href: "/student/videos", label: "Videos", icon: "Video" },
  { href: "/student/questions", label: "Important Questions", icon: "HelpCircle" },
  { href: "/student/doubts", label: "My Doubts", icon: "MessageCircleQuestion" },
  { href: "/student/project", label: "My Project", icon: "GraduationCap" },
  { href: "/student/progress", label: "My Progress", icon: "BarChart3" },
  { href: "/student/notifications", label: "Notifications", icon: "Bell" },
];
export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const user = await requirePageRole("STUDENT");
  return <Shell nav={nav} userName={user.name} roleLabel="Student">{children}</Shell>;
}
