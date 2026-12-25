const messages = [
    "[ OK ] Initializing terminal",
    "[ OK ] Loading user profile",
    "[ OK ] Mounting directories",
    "[ OK ] Connection established",
];
function sleep(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}
export async function boot() {
    const screen = document.querySelector("#boot-screen");
    const log = document.querySelector("#boot-log");
    const terminal = document.querySelector(".terminal");
    const steps = document.querySelectorAll("[data-boot-step]");
    if (!screen || !log || !terminal)
        return;
    if (sessionStorage.getItem("booted"))
        return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;
    let skipped = false;
    function skip() {
        skipped = true;
        screen.hidden = true;
        terminal.classList.remove("booting");
    }
    function handleKey(event) {
        if (event.key === "Escape")
            skip();
    }
    const skipButton = document.querySelector("#skip-boot");
    document.addEventListener("keydown", handleKey);
    skipButton?.addEventListener("click", skip);
    terminal.classList.add("booting");
    screen.hidden = false;
    log.textContent = "";
    try {
        for (const message of messages) {
            if (skipped)
                break;
            log.textContent += message + "\n";
            await sleep(250);
        }
        if (!skipped)
            await sleep(300);
        screen.hidden = true;
        for (const step of steps) {
            if (skipped)
                break;
            step.classList.add("revealed");
            await sleep(250);
        }
    }
    finally {
        terminal.classList.remove("booting");
        screen.hidden = true;
        sessionStorage.setItem("booted", "true");
        document.removeEventListener("keydown", handleKey);
        skipButton?.removeEventListener("click", skip);
    }
}
