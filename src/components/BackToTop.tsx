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
      className="fixed bottom-4 right-3 rounded bg-brand p-2 text-white shadow"
    >
      <ChevronUp />
    </a>
  ) : null;
}
