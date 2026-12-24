{
  const $ = s => document.querySelector(s);
  const page = document.body.dataset.page;

  // Header and footer, shared by every page
  // On the home page the links scroll to sections; elsewhere they go back to the home page at that section
  const home = page === "home" ? "" : "index.html";
  const links = [[home || "#", "Home", "home"], [home + "#about", "About", "about"], [home + "#trips", "Trip reports", "trips"], [home + "#paintings", "Gallery", "gallery"]];
  $("header").innerHTML = `<div class="wrap">
    <a class="brand" href="index.html">${SITE.name}</a>
    <nav aria-label="Main">${links.map(([h, t, k]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
  </div>`;
  $("footer").innerHTML = `<div class="wrap">
    <span>All content © ${SITE.year} ${SITE.name}</span>
    <span><a href="${SITE.instagram}">Instagram</a><a href="${SITE.ukc}">UKClimbing</a><a href="mailto:${SITE.email}">${SITE.email}</a></span>
  </div>`;
  document.title = document.title.replace("{name}", SITE.name);
  for (const el of document.querySelectorAll("[data-site]")) el.textContent = SITE[el.dataset.site];

  const tripCard = t => `<div class="card">
    <a class="pic" href="trip.html#${t.id}"><img src="${t.image}" alt="" loading="lazy"></a>
    <div class="meta"><b>${t.when}</b> · ${t.where}</div>
    <h3><a href="trip.html#${t.id}">${t.title}</a></h3>
    <p>${t.excerpt}</p>
    <a class="more" href="trip.html#${t.id}">Read more →</a>
  </div>`;

  // Home
  if (page === "home") {
    $("#latest").innerHTML = TRIPS.slice(0, 3).map(tripCard).join("");
    $("#strip").innerHTML = PAINTINGS.slice(0, 6).map(p => `<a href="gallery.html"><img src="${p.image}" alt="${p.title}" loading="lazy"></a>`).join("");
    $("#about-text").innerHTML = SITE.about.map(p => `<p>${p}</p>`).join("");
    $("#hero-img").src = SITE.heroImage;
    $("#hero-cap").textContent = SITE.heroCaption;
    $("#about-img").src = SITE.aboutImage;
  }

  // Trip reports list
  if (page === "trips") $("#all").innerHTML = TRIPS.map(tripCard).join("");

  // Single trip, chosen by the #id in the address
  if (page === "trip") {
    const show = () => {
      const t = TRIPS.find(x => x.id === location.hash.slice(1)) || TRIPS[0];
      document.title = `${t.title} · ${SITE.name}`;
      $("#cover").src = t.image;
      $("#post").innerHTML = `<div class="meta"><b>${t.when}</b> · ${t.where}</div>
        <h1>${t.title}</h1>
        ${t.body.map(b => typeof b === "string" ? b : `<figure><img src="${b.image}" alt="${b.caption || ""}"><figcaption>${b.caption || ""}</figcaption></figure>`).join("")}
        ${t.source ? `<p class="note">Adapted from <a href="${t.source}">my article on UKClimbing</a>.</p>` : ""}
        <a class="more back" href="trip-reports.html">← All trip reports</a>`;
      scrollTo(0, 0);
    };
    show();
    addEventListener("hashchange", show);
  }

  // Gallery with lightbox
  if (page === "gallery") {
    $("#paint").innerHTML = PAINTINGS.map((p, i) => `<figure>
      <button data-i="${i}" aria-label="View ${p.title} larger"><img src="${p.image}" alt="${p.title}" loading="lazy"></button>
      <figcaption>${p.title}<span>${p.medium}, ${p.year}</span></figcaption>
    </figure>`).join("");

    const lb = $("#lb"), img = $("#lb img"), cap = $("#lb p");
    let cur = 0;
    const open = i => {
      cur = (i + PAINTINGS.length) % PAINTINGS.length;
      const p = PAINTINGS[cur];
      img.src = p.image; img.alt = p.title;
      cap.textContent = `${p.title} · ${p.medium}, ${p.year}`;
      lb.classList.add("open"); $("#lb .x").focus();
    };
    const close = () => { lb.classList.remove("open"); document.querySelector(`[data-i="${cur}"]`)?.focus(); };
    $("#paint").addEventListener("click", e => { const b = e.target.closest("button"); if (b) open(+b.dataset.i); });
    $("#lb .x").onclick = close;
    $("#lb .prev").onclick = () => open(cur - 1);
    $("#lb .next").onclick = () => open(cur + 1);
    lb.addEventListener("click", e => { if (e.target === lb) close(); });
    addEventListener("keydown", e => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") open(cur - 1);
      if (e.key === "ArrowRight") open(cur + 1);
    });
  }
}
