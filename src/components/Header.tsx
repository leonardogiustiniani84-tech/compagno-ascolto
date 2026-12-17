import { Moon, Sun } from "lucide-react";

export type AppTab = "guida" | "epoche" | "tutor" | "quiz";

interface HeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: "guida", label: "Guida all'Ascolto" },
  { id: "epoche", label: "Epoche & Filo Rosso" },
  { id: "tutor", label: "Tutor AI" },
  { id: "quiz", label: "Quiz Dinamico" },
];

export function Header({
  activeTab,
  onSelectTab,
  isDark,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-900/10 bg-[#FAF8F5]/95 backdrop-blur-md transition-colors duration-200 dark:border-[#F5F5F0]/10 dark:bg-[#0F1115]/95">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab("guida")}
          className="cursor-pointer whitespace-nowrap shrink-0 font-serif text-lg font-semibold tracking-tight text-[#1C1917] transition-opacity hover:opacity-80 sm:text-xl dark:text-[#F5F5F0]"
        >
          The Story of Classical
        </button>

        {/* Zone 2: 4 Single-line Typographic Nav Links */}
        <nav
          aria-label="Navigazione principale"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative cursor-pointer whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#8C6D1F] dark:text-[#D4AF37]"
                    : "text-[#57534E] hover:text-[#1C1917] dark:text-[#A8A89E] dark:hover:text-[#F5F5F0]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#8C6D1F] dark:bg-[#D4AF37]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action (Light/Dark Mode Toggle) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isDark
                ? "Passa alla modalità chiara pergamenata"
                : "Passa alla modalità scura sala da concerto"
            }
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-stone-900/15 bg-[#F2EDE4] px-3.5 py-2 text-xs font-medium text-[#1C1917] transition-colors duration-200 hover:border-[#8C6D1F]/50 dark:border-[#F5F5F0]/15 dark:bg-[#161920] dark:text-[#F5F5F0] dark:hover:border-[#D4AF37]/50"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Pergamena</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#8C6D1F]" />
                <span>Sala Scura</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Compact Mobile Navigation Row (single-row, low-height to respect <=15% sticky cap) */}
      <nav
        aria-label="Navigazione mobile"
        className="flex md:hidden items-center justify-between gap-1 overflow-x-auto border-t border-stone-900/10 px-3 py-1.5 dark:border-[#F5F5F0]/10"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`min-h-[36px] cursor-pointer whitespace-nowrap shrink-0 px-2.5 py-1 text-xs font-medium transition-colors ${
                isActive
                  ? "border-b-2 border-[#8C6D1F] text-[#8C6D1F] dark:border-[#D4AF37] dark:text-[#D4AF37]"
                  : "text-[#57534E] dark:text-[#A8A89E]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
