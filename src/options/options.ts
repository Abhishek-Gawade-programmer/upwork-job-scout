import { DEFAULT_SETTINGS, loadSettings, saveSettings } from "../shared/storage";

function setStatus(message: string): void {
  const status = document.getElementById("status");
  if (!status) return;
  status.textContent = message;
  window.setTimeout(() => {
    status.textContent = "";
  }, 2000);
}

function setInputValue(id: string, value: number): void {
  const input = document.getElementById(id) as HTMLInputElement | null;
  if (input) input.value = String(value);
}

function getInputValue(id: string): number {
  const input = document.getElementById(id) as HTMLInputElement | null;
  if (!input) return 0;
  return Number(input.value || 0);
}

async function boot(): Promise<void> {
  const settings = await loadSettings();
  const weights = settings.weights ?? DEFAULT_SETTINGS.weights;
  setInputValue("weight-day", weights.day);
  setInputValue("weight-timeWindow", weights.timeWindow);
  setInputValue("weight-postingAge", weights.postingAge);

  const form = document.getElementById("settings-form") as HTMLFormElement | null;
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    await saveSettings({
      weights: {
        day: getInputValue("weight-day"),
        timeWindow: getInputValue("weight-timeWindow"),
        postingAge: getInputValue("weight-postingAge")
      }
    });
    setStatus("Saved");
  });
}

void boot();
