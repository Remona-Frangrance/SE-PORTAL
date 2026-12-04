export interface SectionPdfEntry {
  code: string;
  file: string;
  pages: [number, number]; // 1-indexed inclusive pages from merged Course File PDF
  label: string;
}

export const COURSE_FILE_SECTION_PDFS: SectionPdfEntry[] = [
  { code: "HOME", file: "/course-file/sections/00-cover-index.pdf", pages: [1, 3], label: "Cover, Index & Academic Calendar" },
  { code: "A", file: "/course-file/sections/A-teaching-scheme.pdf", pages: [4, 4], label: "Teaching Scheme" },
  { code: "B", file: "/course-file/sections/B-course-syllabus.pdf", pages: [5, 23], label: "Course Syllabus (19 Pages)" },
  { code: "C", file: "/course-file/sections/C-expected-course-outcomes.pdf", pages: [24, 24], label: "Expected Course Outcomes (CO)" },
  { code: "D", file: "/course-file/sections/D-co-po-mapping.pdf", pages: [25, 25], label: "CO-PO Mapping Matrix" },
  { code: "E", file: "/course-file/sections/E-evaluation-methodology.pdf", pages: [26, 26], label: "Course Evaluation Methodology" },
  { code: "G", file: "/course-file/sections/G-lesson-and-lab-planning.pdf", pages: [27, 78], label: "Lesson Planning, Micro Sessions & Maps" },
  { code: "H", file: "/course-file/sections/H-extra-lecture-lab-planning.pdf", pages: [79, 79], label: "Extra Lecture / Lab Planning" },
  { code: "K", file: "/course-file/sections/K-laboratory-manuals.pdf", pages: [80, 232], label: "Laboratory Manuals (P1–P75)" },
  { code: "M", file: "/course-file/sections/M-important-weblinks.pdf", pages: [233, 233], label: "Important Web-links" },
  { code: "N", file: "/course-file/sections/N-blogs.pdf", pages: [234, 234], label: "Course Related Blogs" },
  { code: "O", file: "/course-file/sections/O-video-lectures.pdf", pages: [235, 236], label: "Video Lectures (NPTEL, MOOC)" },
  { code: "P", file: "/course-file/sections/P-journals.pdf", pages: [237, 237], label: "International / National Journals" },
  { code: "Q", file: "/course-file/sections/Q-seminar-topics.pdf", pages: [238, 238], label: "Advanced / Seminar Topics" },
  { code: "R", file: "/course-file/sections/R-leading-industries.pdf", pages: [239, 239], label: "World Leading Industries" },
  { code: "S", file: "/course-file/sections/S-leading-scientists.pdf", pages: [240, 240], label: "World Leading Scientists" },
  { code: "T", file: "/course-file/sections/T-virtual-labs.pdf", pages: [241, 242], label: "Virtual Lab Experiments" },
  { code: "U", file: "/course-file/sections/U-self-study-material.pdf", pages: [243, 251], label: "Self Study Material & Notes" },
  { code: "V", file: "/course-file/sections/V-assignments-tutorials.pdf", pages: [252, 253], label: "Assignments / Tutorials" },
  { code: "W", file: "/course-file/sections/W-quizzes-mcqs-programs.pdf", pages: [254, 264], label: "Quizzes, MCQs, Short Qs & Java Programs" },
  { code: "X", file: "/course-file/sections/X-animations-simulations.pdf", pages: [264, 265], label: "Animations / Simulations" },
  { code: "Y", file: "/course-file/sections/Y-useful-software.pdf", pages: [265, 266], label: "List of Useful Software" },
  { code: "Z", file: "/course-file/sections/Z-classic-papers.pdf", pages: [267, 267], label: "Classic Papers & Articles" },
];

export function getSectionPdf(code: string | null | undefined): SectionPdfEntry | undefined {
  if (!code) return undefined;
  return COURSE_FILE_SECTION_PDFS.find((entry) => entry.code === code.toUpperCase());
}
