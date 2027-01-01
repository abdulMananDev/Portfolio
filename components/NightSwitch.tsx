"use client";
import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useWords } from "./language/Speak";
import { isNight, onNightChange, toggleNight } from "@/lib/night";

export default function NightSwitch({ onPress }: { onPress?: () => void }) {
  const { t } = useWords();
  const night = useSyncExternalStore(onNightChange, isNight, () => false);
  return (
    <button
      type="button"
      data-needs-script
      aria-label={t("Dark mode")}
      aria-pressed={night}
      title={t(night ? "Turn the lights on" : "Send the night signal")}
      className="size-14 grid place-items-center cursor-pointer hover:text-sun focus-visible:-outline-offset-4"
      onClick={(e) => {
        onPress?.();
        toggleNight(e.currentTarget);
      }}
    >
      <Moon className="day-only" size={22} strokeWidth={2.6} aria-hidden />
      <Sun className="night-only" size={22} strokeWidth={2.6} aria-hidden />
    </button>
  );
}
