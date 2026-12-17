import { useEffect, useState } from "react";
import { Header, type AppTab } from "./components/Header.tsx";
import { ListeningGuideView } from "./components/ListeningGuideView.tsx";
import { ErasView } from "./components/ErasView.tsx";
import { TutorView } from "./components/TutorView.tsx";
import { QuizView } from "./components/QuizView.tsx";
import { TRACKS_DATA } from "./data/tracksData.ts";
import type { EraId, TrackItem } from "./data/types.ts";

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>("guida");
  const [isDark, setIsDark] = useState<boolean>(true);
  const [selectedTrackId, setSelectedTrackId] = useState<string>(
    TRACKS_DATA[0].id
  );
  const [pendingTutorPrompt, setPendingTutorPrompt] = useState<string | null>(
    null
  );

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  const currentTrack =
    TRACKS_DATA.find((t) => t.id === selectedTrackId) ?? TRACKS_DATA[0];

  const handleAskTutorAboutTrack = (track: TrackItem) => {
    setPendingTutorPrompt(
      `Spiegami perché "${track.title}" di ${track.composer} (${track.eraLabel}) è fondamentale nel percorso di Guy Jones e cosa devo ascoltare con maggiore attenzione.`
    );
    setActiveTab("tutor");
  };

  const handleJumpToTrackByEra = (eraId: EraId) => {
    const match = TRACKS_DATA.find((t) => t.eraId === eraId);
    if (match) {
      setSelectedTrackId(match.id);
    }
    setActiveTab("guida");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917] transition-colors duration-200 dark:bg-[#0F1115] dark:text-[#F5F5F0]">
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
        {activeTab === "guida" && (
          <ListeningGuideView
            selectedTrackId={selectedTrackId}
            onSelectTrack={setSelectedTrackId}
            onAskTutorAboutTrack={handleAskTutorAboutTrack}
          />
        )}

        {activeTab === "epoche" && (
          <ErasView onJumpToTrackByEra={handleJumpToTrackByEra} />
        )}

        {activeTab === "tutor" && (
          <TutorView
            currentTrack={currentTrack}
            pendingPrompt={pendingTutorPrompt}
            onConsumePendingPrompt={() => setPendingTutorPrompt(null)}
          />
        )}

        {activeTab === "quiz" && <QuizView />}
      </main>

      <footer className="mt-12 border-t border-stone-900/10 py-6 text-center text-xs text-[#57534E] dark:border-[#F5F5F0]/10 dark:text-[#A8A89E]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p>
            The Story of Classical – Compagno d'Ascolto · Basato sul compendio
            musicologico di{" "}
            <span className="font-serif italic text-[#1C1917] dark:text-[#F5F5F0]">
              Guy Jones
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}
