// feedback.ts - the feedback form (partials/feedback.html).
//
// Any [data-feedback-open] button opens it. The one in the requirement
// dock is about the requirement the dock points at, so the message says
// which one without the reader typing it.

(() => {
  const dialog = document.getElementById("feedback") as HTMLDialogElement | null;
  const form = dialog?.querySelector("form");
  const done = dialog?.querySelector<HTMLElement>("[data-feedback-done]");
  const about = dialog?.querySelector<HTMLElement>("[data-feedback-about]");
  const error = dialog?.querySelector<HTMLElement>("[data-feedback-error]");
  const send = form?.querySelector<HTMLButtonElement>("[type=submit]");
  if (!dialog || !form || !done || !about || !error || !send) return;

  let requirement = "";

  function open(button: HTMLElement): void {
    requirement = button.closest<HTMLElement>(".req-dock")?.dataset.for ?? "";
    // The page's own name, without the site's.
    const page = document.querySelector("h1")?.textContent?.trim() || document.title;
    about!.textContent = requirement ? `About requirement ${requirement} in ${page}` : `About this page: ${page}`;
    // A message that was not sent is still there on the next opening.
    form!.hidden = false;
    done!.hidden = true;
    error!.textContent = "";
    dialog!.showModal();
  }

  async function submit(): Promise<void> {
    error!.textContent = "";
    send!.disabled = true;
    try {
      const response = await fetch(form!.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(form!)),
          page: window.location.pathname,
          requirement,
        }),
      });
      if (response.ok) {
        form!.reset();
        form!.hidden = true;
        done!.hidden = false;
        done!.focus();
      } else if (response.status === 429) {
        error!.textContent = "Too many messages came from your network. Try again in an hour.";
      } else {
        error!.textContent = "Your message wasn't sent. Try again in a few minutes.";
      }
    } catch {
      error!.textContent = "Your message wasn't sent. Check your connection and try again.";
    } finally {
      send!.disabled = false;
    }
  }

  document.querySelectorAll<HTMLElement>("[data-feedback-open]").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", () => open(button));
  });
  dialog.querySelectorAll("[data-feedback-close]").forEach((button) => {
    button.addEventListener("click", () => dialog.close());
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    void submit();
  });
})();
