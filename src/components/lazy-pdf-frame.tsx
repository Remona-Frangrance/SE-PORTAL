"use client";

import { useEffect, useRef, useState } from "react";
import { FileText } from "lucide-react";

export function LazyPdfFrame({
  src,
  title,
  className = "h-full w-full bg-white",
  eager = false,
}: {
  src: string;
  title: string;
  className?: string;
  eager?: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);

  useEffect(() => {
    if (visible) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "250px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  return (
    <div ref={hostRef} className="h-full w-full">
      {visible ? (
        <iframe src={src} title={title} className={className} />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-100 text-slate-500">
          <FileText className="h-7 w-7 opacity-60" />
          <span className="text-[11px] font-medium">Scroll to preview PDF...</span>
        </div>
      )}
    </div>
  );
}
