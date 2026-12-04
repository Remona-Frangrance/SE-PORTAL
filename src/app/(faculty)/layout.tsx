import { requirePageRole } from "@/lib/auth";
import { Shell } from "@/components/shell";
import { facultyNav } from "./faculty/nav";
export default async function FacultyLayout({ children }: { children: React.ReactNode }) {
  const user = await requirePageRole("FACULTY");
  return <Shell nav={facultyNav} userName={user.name} roleLabel="Faculty">{children}</Shell>;
}
