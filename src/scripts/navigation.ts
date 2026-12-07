export function initNavigation() {
  const navigation = document.getElementById("sideNav");
  const menu = document.getElementById("navbarResponsive");
  const toggle = navigation?.querySelector<HTMLButtonElement>(
    '[aria-controls="navbarResponsive"]',
  );
  if (!navigation || !menu || !toggle) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.toggleAttribute("data-open", open);
  };

  toggle.addEventListener("click", () =>
    setOpen(!menu.hasAttribute("data-open")),
  );
  for (const link of menu.querySelectorAll("a[href^='#']")) {
    link.addEventListener("click", () => setOpen(false));
  }
  document.addEventListener(
    "pointerdown",
    (event) => {
      if (event.target instanceof Node && !navigation.contains(event.target))
        setOpen(false);
    },
    { capture: true },
  );
  navigation.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.hasAttribute("data-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}
