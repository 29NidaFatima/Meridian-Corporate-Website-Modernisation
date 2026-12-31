"use client";
import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return visible ? (
    <a
      href="#top"
      aria-label="Scroll to top"
      className="fixed right-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-10 rounded-full bg-navy p-2 text-white shadow hover:bg-brand"
    >
      <ChevronUp />
    </a>
  ) : null;
}
