import { useEffect } from "react";

const moving = ".cover, .chapter, .panel, .skills li, .strip, .cutin, .books li, .plates li, .blank, .tbc";

/** Marks what has come on screen (`seen`, once) and what is there now (`on`), so the styles can slam it in and stop its loops when it leaves. */
export function useSeen(page: string | null) {
  useEffect(() => {
    const watch = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        target.classList.toggle("on", isIntersecting);
        if (isIntersecting) target.classList.add("seen");
      }
    }, { rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(moving).forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, [page]);
}
