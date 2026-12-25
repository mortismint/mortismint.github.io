const messages: string[] = [
  "[ OK ] Initializing terminal",
  "[ OK ] Loading user profile",
  "[ OK ] Mounting directories",
  "[ OK ] Connection established",
];

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function boot(): Promise<void> {
  const screen = document.querySelector<HTMLElement>("#boot-screen");

  const log = document.querySelector<HTMLElement>("#boot-log");

  const terminal = document.querySelector<HTMLElement>(".terminal");

  const steps = document.querySelectorAll<HTMLElement>("[data-boot-step]");

  if (!screen || !log || !terminal) return;

  if (sessionStorage.getItem("booted")) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let skipped = false;

  function skip(): void {
    skipped = true;
    screen!.hidden = true;
    terminal!.classList.remove("booting");
  }

  function handleKey(event: KeyboardEvent): void {
    if (event.key === "Escape") skip();
  }

  const skipButton = document.querySelector("#skip-boot");

  document.addEventListener("keydown", handleKey);
  skipButton?.addEventListener("click", skip);

  terminal.classList.add("booting");
  screen.hidden = false;
  log.textContent = "";

  try {
    for (const message of messages) {
      if (skipped) break;

      log.textContent += message + "\n";
      await sleep(250);
    }

    if (!skipped) await sleep(300);

    screen.hidden = true;

    for (const step of steps) {
      if (skipped) break;

      step.classList.add("revealed");
      await sleep(250);
    }
  } finally {
    terminal.classList.remove("booting");
    screen.hidden = true;

    sessionStorage.setItem("booted", "true");

    document.removeEventListener("keydown", handleKey);
    skipButton?.removeEventListener("click", skip);
  }
}
