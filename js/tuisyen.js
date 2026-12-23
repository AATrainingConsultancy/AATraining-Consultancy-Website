/* Tuition page. To edit text, change "tuition" in content.json and content-en.json. */
document.addEventListener("DOMContentLoaded", () => {
  const load = lang => {
    fetch(lang === "en" ? "content-en.json" : "content.json")
      .then(r => r.json())
      .then(d => render(d.tuition, d.site, d.footer, lang))
      .catch(err => console.error("Error loading tuition content:", err));
  };
  document.querySelectorAll(".bilingual-btn").forEach(b =>
    b.addEventListener("click", () => load(b.dataset.lang)));
  load(new URLSearchParams(location.search).get("lang") === "en" ? "en" : "bm");
});

function render(t, site, footer, lang) {
  const icon = n => `<span class="material-symbols-outlined">${n}</span>`;
  const wa = msg => "https://wa.me/" + site.contact.whatsapp_number + "?text=" + encodeURIComponent(msg);
  const link = (url, text, cls) => `<a href="${url}" target="_blank" rel="noopener" class="btn ${cls}">${text}</a>`;
  const early = new Date() <= new Date(t.early_bird_until + "T23:59:59+08:00");

  document.documentElement.lang = lang === "en" ? "en" : "ms";
  document.title = t.page_title;
  document.getElementById("t-home").textContent = t.home_text;
  document.querySelectorAll(".bilingual-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));

  document.getElementById("t-main").innerHTML = `
    <section class="t-hero"><div class="container t-hero-grid">
      <div>
        <span class="t-badge">${t.banner.badge}</span>
        <h1>${t.name}</h1>
        <p>${t.banner.text}</p>
        <ul class="t-facts">${t.facts.map(f => `<li>${icon(f.icon)}${f.text}</li>`).join("")}</ul>
        <div class="t-actions">${link(t.form_url, t.student_btn, "t-btn")}${link(wa(t.ask_message), t.ask_btn, "t-btn-line")}</div>
      </div>
      <img src="images/logo-tuisyen-large.webp" alt="Logo ${t.name}" width="380" height="380">
    </div></section>

    <section class="t-section alt"><div class="container">
      <h2>${t.subjects_title}</h2>
      <div class="t-subjects">${t.subjects.map(s => `<div>${icon(s.icon)}${s.name}</div>`).join("")}</div>
      <p class="t-note"><strong>${t.extra_label}</strong> ${t.extra_subjects}</p>
    </div></section>

    <section class="t-section"><div class="container">
      <h2>${t.fees_title}</h2>
      <div class="t-fees">${t.fees.map(f => `<div class="t-fee"><h3>${f.name}</h3>${early
        ? `<div class="t-early">${t.early_label}</div><div class="t-price">${f.early_price} <small>${t.per_month}</small></div><s class="t-was">${f.price} ${t.per_month}</s>`
        : `<div class="t-price">${f.price} <small>${t.per_month}</small></div>`}</div>`).join("")}</div>
      <p class="t-note">${early ? t.early_note + " " : ""}${t.fees_note}</p>
    </div></section>

    <section class="t-section alt"><div class="container">
      <h2>${t.steps_title}</h2>
      <ol class="t-steps">${t.steps.map(s => `<li>${s}</li>`).join("")}</ol>
      <div class="t-actions center">${link(t.form_url, t.student_btn, "t-btn")}${link(wa(t.ask_message), t.ask_btn, "t-btn-dark")}</div>
    </div></section>

    <section class="t-section"><div class="container"><div class="t-tutor">
      <h2>${t.tutor.title}</h2><p>${t.tutor.text}</p>${link(wa(t.tutor_message), t.tutor_btn, "t-btn")}
    </div></div></section>

    <section class="t-section alt"><div class="container t-faq">
      <h2>${t.faq_title}</h2>${t.faq.map(f => `<h3>${f.q}</h3><p>${f.a}</p>`).join("")}
    </div></section>`;

  document.getElementById("t-footer").innerHTML =
    `<div>${t.name} · ${site.name}</div><div>${site.contact.phone_1} · ${site.contact.email}</div><div>© ${footer.copyright}</div>`;
}
