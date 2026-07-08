import { useEffect, useState } from "react";

export type ViewId = "home" | "stories" | "videos" | "hackathons" | "skills";

const KNOWN: ViewId[] = ["home", "stories", "videos", "hackathons", "skills"];

function parse(hash: string): ViewId {
  const id = hash.replace(/^#\/?/, "").split("/")[0] as ViewId;
  return KNOWN.includes(id) ? id : "home";
}

/** Tiny dependency-free hash router: #/home, #/stories, #/videos, #/hackathons, #/skills. */
export function useHashRoute(): [ViewId, (v: ViewId) => void] {
  const [view, setView] = useState<ViewId>(() =>
    typeof window === "undefined" ? "home" : parse(window.location.hash),
  );

  useEffect(() => {
    const onChange = () => {
      setView(parse(window.location.hash));
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const navigate = (v: ViewId) => {
    if (window.location.hash.replace(/^#\/?/, "") !== v) {
      window.location.hash = `/${v}`;
    }
  };

  return [view, navigate];
}
