import { useHashRoute } from "./lib/useHashRoute";
import { TopNav } from "./components/TopNav";
import { HomeView } from "./views/HomeView";
import { StoriesView } from "./views/StoriesView";
import { VideosView } from "./views/VideosView";
import { HackathonsView } from "./views/HackathonsView";
import { AgentSkillsView } from "./views/AgentSkillsView";
import { profile } from "./content/profile";

export default function App() {
  const [view, navigate] = useHashRoute();

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink font-sans">
      <TopNav view={view} onNavigate={navigate} />

      <main className="flex-1">
        {view === "home" && <HomeView onNavigate={navigate} />}
        {view === "stories" && <StoriesView />}
        {view === "videos" && <VideosView />}
        {view === "hackathons" && <HackathonsView />}
        {view === "skills" && <AgentSkillsView />}
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {profile.nameEn} ·{" "}
            <span lang="zh">{profile.nameZh}</span>
          </span>
          <a
            href={`mailto:${profile.email}`}
            className="font-medium text-ink transition-colors hover:text-vermilion"
          >
            {profile.email}
          </a>
        </div>
      </footer>
    </div>
  );
}
