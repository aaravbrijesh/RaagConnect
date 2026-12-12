import { useLocation } from "react-router-dom";
import Seo from "./Seo";

const PAGES: Record<string, { title: string; description: string; noindex?: boolean }> = {
  "/": {
    title: "Raag Connect — Learn & Practice Indian Classical Music",
    description: "Find the raag behind a song you love. Practice Hindustani and Carnatic music at home and learn with a teacher.",
  },
  "/events": {
    title: "Indian Classical Concerts & Events — Raag Connect",
    description: "Browse current, upcoming and past Hindustani classical music concerts and book tickets.",
  },
  "/classes": {
    title: "Indian Classical Music Teachers & Classes — Raag Connect",
    description: "Find vocal, tabla, sitar, bansuri and other Indian classical music classes — online or in person.",
  },
  "/knowledge": {
    title: "Indian Classical Music Knowledge — Raag Connect",
    description: "Learn about raags, forms, instruments and history from the Raag Connect community.",
  },
  "/about": {
    title: "About Raag Connect",
    description: "Raag Connect brings together listeners, artists, organizers and teachers of Indian classical music.",
  },
  "/artists": {
    title: "Indian Classical Artists — Raag Connect",
    description: "Explore Hindustani and Carnatic artists, their profiles and events.",
  },
  "/privacy": { title: "Privacy — Raag Connect", description: "How Raag Connect handles account, practice, booking and community information." },
  "/terms": { title: "Terms — Raag Connect", description: "Terms for using Raag Connect, its learning tools, classes and events." },
  "/login": { title: "Sign In — Raag Connect", description: "Sign in to your Raag Connect account." },
  "/register": { title: "Create an Account — Raag Connect", description: "Join Raag Connect to book concerts and classes." },
};

/** Default per-route metadata; detail pages render their own <Seo> which overrides this. */
export default function RouteSeo() {
  const { pathname } = useLocation();
  if (/^\/(practice|progress|raags|songs|find-raag|class-hub|teacher|recordings|parent|circles|plans)(\/|$)/.test(pathname)) return null;
  const page = PAGES[pathname];
  if (page) return <Seo {...page} path={pathname} />;
  // Detail pages render their own <Seo>; don't render a fallback that would override it.
  if (/^\/(events|classes|artists)\/[^/]+/.test(pathname)) return null;
  return (
    <Seo
      title="Raag Connect"
      description="Indian classical music concerts, artists and classes."
      path={pathname}
      noindex={/^\/(settings|admin|payment-|select-role|verify-email|create-|events\/create|classes\/create|raag-detector\/history|\.lovable)/.test(pathname)}
    />
  );
}
