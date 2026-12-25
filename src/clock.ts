export function startClock(): void {
  const clock = document.querySelector<HTMLTimeElement>("#clock");

  if (!clock) return;

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Berlin",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  function updateClock(): void {
    const now = new Date();

    clock!.textContent = formatter.format(now);
    clock!.dateTime = now.toISOString();
  }

  updateClock();
  setInterval(updateClock, 1000);
}
