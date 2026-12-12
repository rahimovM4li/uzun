export function setupForm(signal: AbortSignal) {
  const form = document.querySelector<HTMLFormElement>("#inquiry");
  if (!form) return;
  const options = { signal };
  form.hidden = false;
  form.noValidate = true;
  const fields = Array.from(
    form.querySelectorAll<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >("[required]"),
  );
  const summary = form.querySelector<HTMLElement>(".error-summary")!;
  const result = form.querySelector<HTMLElement>(".form-result")!;
  const submit = form.querySelector<HTMLButtonElement>("[type=submit]")!;
  const messages: Record<string, string> = {
    name: "Bitte geben Sie Ihren Namen ein.",
    email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    customer: "Bitte wählen Sie Ihre Kundengruppe.",
    service: "Bitte wählen Sie eine Leistung.",
    location: "Bitte nennen Sie den Projektort.",
    description: "Bitte beschreiben Sie Ihr Vorhaben.",
    privacy: "Bitte bestätigen Sie die Kenntnisnahme der Datenschutzhinweise.",
  };
  for (const field of fields)
    field.setAttribute("aria-describedby", field.id + "-error");
  function validate(showSummary: boolean) {
    const invalid = fields.filter(
      (field) => !field.validity.valid || !field.value.trim(),
    );
    fields.forEach((field) => {
      const bad = invalid.includes(field);
      field.setAttribute("aria-invalid", String(bad));
      document.getElementById(field.id + "-error")!.textContent = bad
        ? messages[field.id]
        : "";
    });
    summary.replaceChildren();
    summary.hidden = !invalid.length;
    if (invalid.length) {
      const heading = document.createElement("strong");
      heading.textContent = "Bitte prüfen Sie Ihre Angaben.";
      const list = document.createElement("ul");
      invalid.forEach((field) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = "#" + field.id;
        link.textContent = messages[field.id];
        item.append(link);
        list.append(item);
      });
      summary.append(heading, list);
      if (showSummary) summary.focus();
    }
    return invalid.length === 0;
  }
  form.addEventListener(
    "input",
    () => {
      result.replaceChildren();
      if (!summary.hidden) validate(false);
    },
    options,
  );
  document.querySelectorAll<HTMLAnchorElement>("[data-request]").forEach((a) =>
    a.addEventListener(
      "click",
      () => {
        const select = form.elements.namedItem("service") as HTMLSelectElement;
        select.value = a.dataset.request!;
        select.dispatchEvent(new Event("input", { bubbles: true }));
      },
      options,
    ),
  );
  let pending = false;
  form.addEventListener(
    "submit",
    async (e) => {
      e.preventDefault();
      if (pending) return;
      result.replaceChildren();
      if (!validate(true)) return;
      const values = Object.fromEntries(new FormData(form).entries()) as Record<
        string,
        string
      >;
      if (!form.dataset.endpoint) {
        const body = [
          "Guten Tag,",
          "",
          values.description,
          "",
          "Gewünschte Leistung: " + values.service,
          "Projektort: " + values.location,
          "Kundengruppe: " + values.customer,
          "",
          "Name: " + values.name,
          "E-Mail: " + values.email,
          values.phone ? "Telefon: " + values.phone : "",
        ]
          .filter((line, i, all) => line !== "" || i < all.length - 1)
          .join("\r\n");
        const open = document.createElement("a");
        open.href =
          "mailto:" +
          form.dataset.address +
          "?subject=" +
          encodeURIComponent(
            "Projektanfrage · " + values.service + " in " + values.location,
          ) +
          "&body=" +
          encodeURIComponent(body);
        open.textContent = "Entwurf im E-Mail-Programm öffnen";
        result.append(
          "Ihr Entwurf ist bereit. Öffnen Sie ihn zum Prüfen und Versenden.",
          document.createElement("br"),
          open,
        );
        open.focus({ preventScroll: true });
        return;
      }
      pending = true;
      submit.disabled = true;
      const label = submit.firstChild!.textContent;
      submit.firstChild!.textContent = "Anfrage wird übermittelt … ";
      form.setAttribute("aria-busy", "true");
      try {
        const response = await fetch(form.dataset.endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ ...values, privacy: true }),
          signal: AbortSignal.any([signal, AbortSignal.timeout(20000)]),
        });
        const receipt = await response.json();
        if (!response.ok || receipt.accepted !== true)
          throw new Error("Unconfirmed receipt");
        result.textContent = "Ihre Anfrage wurde entgegengenommen.";
        form.reset();
      } catch {
        result.textContent =
          "Der Eingang ist unbestätigt. Ihre Angaben bleiben im Formular. Bitte kontaktieren Sie uns bei Bedarf direkt per E-Mail oder Telefon.";
      } finally {
        pending = false;
        submit.disabled = false;
        submit.firstChild!.textContent = label;
        form.removeAttribute("aria-busy");
      }
    },
    options,
  );
}
