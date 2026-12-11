import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Clapperboard, Download, Home, Languages, Tv } from "lucide-react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

export function MobileBottomNav() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    const displayMode = window.matchMedia("(display-mode: standalone)");
    const navigatorWithStandalone = window.navigator as Navigator & { standalone?: boolean };
    const checkInstalled = () => setInstalled(displayMode.matches || navigatorWithStandalone.standalone === true);
    const onInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
    };

    checkInstalled();
    window.addEventListener("beforeinstallprompt", onInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);
    displayMode.addEventListener("change", checkInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onInstallPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      displayMode.removeEventListener("change", checkInstalled);
    };
  }, []);

  const install = async () => {
    if (!installPrompt || installing) return;
    setInstalling(true);
    try {
      // Called directly from the tap so Chrome/Android shows its native installation dialog.
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === "accepted") setInstallPrompt(null);
    } finally {
      setInstalling(false);
    }
  };

  return (
    <nav className="mmx-bottom-nav" aria-label="Mobile navigation">
      <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "active" }}>
        <Home size={21} aria-hidden="true" />
        <span>Home</span>
      </Link>
      <Link to="/luganda" activeProps={{ className: "active" }}>
        <Languages size={21} aria-hidden="true" />
        <span>Luganda</span>
      </Link>
      <Link
        to="/english"
        search={{ type: "movie" }}
        activeOptions={{ exact: true, includeSearch: true }}
        activeProps={{ className: "active" }}
      >
        <Clapperboard size={21} aria-hidden="true" />
        <span>Movies</span>
      </Link>
      <Link
        to="/english"
        search={{ type: "series" }}
        activeOptions={{ exact: true, includeSearch: true }}
        activeProps={{ className: "active" }}
      >
        <Tv size={21} aria-hidden="true" />
        <span>Series</span>
      </Link>
      {!installed && (
        <button
          type="button"
          className="mmx-install-app"
          onClick={() => void install()}
          disabled={!installPrompt || installing}
          aria-label="Download ZuzoFlix app"
          title={installPrompt ? "Download ZuzoFlix app" : "App installation is not available in this browser"}
        >
          <Download size={21} aria-hidden="true" />
          <span>{installing ? "Adding…" : "Get App"}</span>
        </button>
      )}
    </nav>
  );
}
