(() => {
  const catalog = [
    { city: "London", country: "United Kingdom", zone: "Europe/London", flag: "🇬🇧" },
    { city: "New York", country: "United States", zone: "America/New_York", flag: "🇺🇸" },
    { city: "Tokyo", country: "Japan", zone: "Asia/Tokyo", flag: "🇯🇵" },
    { city: "Paris", country: "France", zone: "Europe/Paris", flag: "🇫🇷" },
    { city: "Sydney", country: "Australia", zone: "Australia/Sydney", flag: "🇦🇺" },
    { city: "Dubai", country: "United Arab Emirates", zone: "Asia/Dubai", flag: "🇦🇪" },
    { city: "Los Angeles", country: "United States", zone: "America/Los_Angeles", flag: "🇺🇸" },
    { city: "Singapore", country: "Singapore", zone: "Asia/Singapore", flag: "🇸🇬" },
    { city: "Mumbai", country: "India", zone: "Asia/Kolkata", flag: "🇮🇳" },
    { city: "Toronto", country: "Canada", zone: "America/Toronto", flag: "🇨🇦" },
    { city: "Berlin", country: "Germany", zone: "Europe/Berlin", flag: "🇩🇪" },
    { city: "São Paulo", country: "Brazil", zone: "America/Sao_Paulo", flag: "🇧🇷" },
    { city: "Mexico City", country: "Mexico", zone: "America/Mexico_City", flag: "🇲🇽" },
    { city: "Seoul", country: "South Korea", zone: "Asia/Seoul", flag: "🇰🇷" },
    { city: "Cairo", country: "Egypt", zone: "Africa/Cairo", flag: "🇪🇬" },
    { city: "Auckland", country: "New Zealand", zone: "Pacific/Auckland", flag: "🇳🇿" },
    { city: "Reykjavík", country: "Iceland", zone: "Atlantic/Reykjavik", flag: "🇮🇸" },
    { city: "Honolulu", country: "United States", zone: "Pacific/Honolulu", flag: "🇺🇸" },
    { city: "Vancouver", country: "Canada", zone: "America/Vancouver", flag: "🇨🇦" },
    { city: "Istanbul", country: "Türkiye", zone: "Europe/Istanbul", flag: "🇹🇷" },
    { city: "Bangkok", country: "Thailand", zone: "Asia/Bangkok", flag: "🇹🇭" },
    { city: "Johannesburg", country: "South Africa", zone: "Africa/Johannesburg", flag: "🇿🇦" },
    { city: "Buenos Aires", country: "Argentina", zone: "America/Argentina/Buenos_Aires", flag: "🇦🇷" },
    { city: "Anchorage", country: "United States", zone: "America/Anchorage", flag: "🇺🇸" },
    { city: "Denver", country: "United States", zone: "America/Denver", flag: "🇺🇸" },
    { city: "Chicago", country: "United States", zone: "America/Chicago", flag: "🇺🇸" },
    { city: "Madrid", country: "Spain", zone: "Europe/Madrid", flag: "🇪🇸" },
    { city: "Rome", country: "Italy", zone: "Europe/Rome", flag: "🇮🇹" },
    { city: "Amsterdam", country: "Netherlands", zone: "Europe/Amsterdam", flag: "🇳🇱" },
    { city: "Hong Kong", country: "Hong Kong", zone: "Asia/Hong_Kong", flag: "🇭🇰" },
    { city: "Kuala Lumpur", country: "Malaysia", zone: "Asia/Kuala_Lumpur", flag: "🇲🇾" },
    { city: "Nairobi", country: "Kenya", zone: "Africa/Nairobi", flag: "🇰🇪" },
    { city: "Lagos", country: "Nigeria", zone: "Africa/Lagos", flag: "🇳🇬" },
    { city: "Lisbon", country: "Portugal", zone: "Europe/Lisbon", flag: "🇵🇹" },
    { city: "Perth", country: "Australia", zone: "Australia/Perth", flag: "🇦🇺" },
    { city: "Vladivostok", country: "Russia", zone: "Asia/Vladivostok", flag: "🇷🇺" },
    { city: "Kathmandu", country: "Nepal", zone: "Asia/Kathmandu", flag: "🇳🇵" },
    { city: "Karachi", country: "Pakistan", zone: "Asia/Karachi", flag: "🇵🇰" },
    { city: "Riyadh", country: "Saudi Arabia", zone: "Asia/Riyadh", flag: "🇸🇦" }
  ];

  const continents = [
    { name: "Africa", emoji: "🌍" },
    { name: "Asia", emoji: "🌏" },
    { name: "Europe", emoji: "🌍" },
    { name: "North America", emoji: "🌎" },
    { name: "South America", emoji: "🌎" },
    { name: "Oceania", emoji: "🌏" },
    { name: "Other", emoji: "🌐" }
  ];
  const southAmericanCountries = new Set(["AR", "BO", "BR", "CL", "CO", "EC", "FK", "GF", "GY", "PE", "PY", "SR", "UY", "VE"]);

  function continentForZone(zone, countryCode = "") {
    const area = zone.split("/")[0];
    if (area === "Africa") return "Africa";
    if (area === "Asia") return "Asia";
    if (area === "Indian") {
      return /^(Reunion|Mayotte|Mahe|Mauritius|Comoro)/i.test(zone.split("/")[1] ?? "") ? "Africa" : "Asia";
    }
    if (area === "Europe") return "Europe";
    if (area === "Australia") return "Oceania";
    if (area === "Pacific") return zone === "Pacific/Honolulu" ? "North America" : "Oceania";
    if (area === "America") {
      const region = zone.split("/").slice(1).join("/");
      return southAmericanCountries.has(countryCode.toUpperCase()) ||
        /^(Argentina|Brazil|Chile|Colombia|Ecuador|Peru|Uruguay|Venezuela|Guyana|Suriname|Paraguay|Bolivia|Cayenne|Fortaleza|Belem|Recife|Maceio|Bahia|Noronha|Araguaina|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Manaus|Rio_Branco|Eirunepe|Santarem|Porto_Acre)/i.test(region)
        ? "South America"
        : "North America";
    }
    if (area === "Atlantic") {
      if (/^(Canary|Cape_Verde)/i.test(zone.split("/")[1] ?? "")) return "Africa";
      if (/^Bermuda/i.test(zone.split("/")[1] ?? "")) return "North America";
      return "Europe";
    }
    if (area === "Antarctica") return "Other";
    return "Other";
  }

  const starterZones = ["Europe/London", "America/New_York", "Asia/Tokyo", "Europe/Paris", "Australia/Sydney", "Asia/Dubai"];
  const storageKey = "timeatlas-all-time-zones-v1";
  const legacyStorageKey = "timeatlas-locations-v1";
  const grid = document.getElementById("city-grid");
  const count = document.getElementById("location-count");
  const dialog = document.getElementById("location-dialog");
  const search = document.getElementById("city-search");
  const results = document.getElementById("city-results");
  const resultsLabel = document.getElementById("results-label");
  const continentFilters = document.getElementById("continent-filters");
  const localLabel = document.getElementById("local-label");
  const localTime = document.getElementById("local-time");
  const initialZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const timeZones = Intl.supportedValuesOf
    ? ["UTC", ...Intl.supportedValuesOf("timeZone").filter((zone) => zone !== "UTC")]
    : [...new Set(catalog.map((city) => city.zone))];
  const canonicalTimeZoneCache = new Map(timeZones.map((zone) => [zone, zone]));
  const validTimeZoneCache = new Map(timeZones.map((zone) => [zone, true]));
  let is24Hour = false;
  let pickerMode = "time-zones";
  let selectedContinent = "All";
  let locations;
  let locationsByContinent = new Map();
  let searchTimer;
  let latestSearch = 0;
  const worldCityResults = new Map();

  function canonicalTimeZone(zone) {
    if (canonicalTimeZoneCache.has(zone)) return canonicalTimeZoneCache.get(zone);
    try {
      const canonicalZone = new Intl.DateTimeFormat("en", { timeZone: zone }).resolvedOptions().timeZone;
      canonicalTimeZoneCache.set(zone, canonicalZone);
      canonicalTimeZoneCache.set(canonicalZone, canonicalZone);
      validTimeZoneCache.set(zone, true);
      validTimeZoneCache.set(canonicalZone, true);
      return canonicalZone;
    } catch {
      canonicalTimeZoneCache.set(zone, zone);
      validTimeZoneCache.set(zone, false);
      return zone;
    }
  }

  const catalogByTimeZone = new Map(catalog.map((city) => [canonicalTimeZone(city.zone), city]));

  const defaultLocations = [...new Set(timeZones.map(canonicalTimeZone))].map(locationForZone);
  const clockFormatters = new Map();
  const dateFormatters = new Map();
  const weekdayFormatters = new Map();
  const visibleClockCards = new Set();
  const continentSectionObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        continentSectionObserver.unobserve(entry.target);
        renderContinentSection(entry.target, new Date());
      });
    }, { rootMargin: "900px 0px" })
    : null;
  const clockCardObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
      const now = new Date();
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          visibleClockCards.delete(entry.target);
          return;
        }
        visibleClockCards.add(entry.target);
        updateClockCard(entry.target, now, true);
      });
    }, { rootMargin: "200px 0px" })
    : null;
  locations = loadLocations();
  saveLocations();

  function isValidZone(zone) {
    if (typeof zone !== "string") return false;
    if (validTimeZoneCache.has(zone)) return validTimeZoneCache.get(zone);
    try {
      new Intl.DateTimeFormat("en", { timeZone: zone });
      validTimeZoneCache.set(zone, true);
      return true;
    } catch {
      validTimeZoneCache.set(zone, false);
      return false;
    }
  }

  function locationForZone(zone) {
    const city = catalogByTimeZone.get(canonicalTimeZone(zone));
    if (city) {
      return {
        key: `city:${zone}`,
        city: city.city,
        country: city.country,
        zone,
        flag: city.flag,
        continent: continentForZone(zone)
      };
    }
    const segments = zone.split("/");
    const cityName = zone === "UTC" ? "UTC" : segments[segments.length - 1].replaceAll("_", " ");
    return {
      key: `zone:${zone}`,
      city: cityName,
      country: zone === "UTC" ? "Coordinated Universal Time" : zone,
      zone,
      flag: "🌐",
      continent: continentForZone(zone)
    };
  }

  function normalizeSavedLocation(saved) {
    if (typeof saved === "string") {
      return isValidZone(saved) ? locationForZone(saved) : null;
    }
    if (!saved || typeof saved !== "object" || !isValidZone(saved.zone)) return null;
    if (typeof saved.key !== "string" || typeof saved.city !== "string") {
      return locationForZone(saved.zone);
    }
    return {
      key: saved.key,
      city: saved.city,
      country: typeof saved.country === "string" ? saved.country : saved.zone,
      zone: saved.zone,
      flag: typeof saved.flag === "string" ? saved.flag : "🌐",
      continent: continents.some((continent) => continent.name === saved.continent)
        ? saved.continent
        : continentForZone(saved.zone)
    };
  }

  function loadLocations() {
    try {
      const currentData = localStorage.getItem(storageKey);
      const saved = JSON.parse(currentData ?? localStorage.getItem(legacyStorageKey));
      if (Array.isArray(saved)) {
        const isLegacyData = currentData === null || saved.every((location) => typeof location === "string");
        if (isLegacyData) {
          const previousLocations = saved.map(normalizeSavedLocation).filter(Boolean);
          const previousByZone = new Map(
            previousLocations.map((location) => [canonicalTimeZone(location.zone), location])
          );
          const allZones = defaultLocations.map((location) =>
            previousByZone.get(canonicalTimeZone(location.zone)) ?? location
          );
          const coveredZones = new Set(allZones.map((location) => canonicalTimeZone(location.zone)));
          return allZones.concat(previousLocations.filter((location) =>
            !coveredZones.has(canonicalTimeZone(location.zone))
          ));
        }
        if (saved.every((location) => typeof location === "string")) {
          const isStarterSet = saved.length === starterZones.length &&
            starterZones.every((zone, index) => saved[index] === zone);
          if (isStarterSet) return defaultLocations;
        }
        const normalized = saved.map(normalizeSavedLocation).filter(Boolean);
        const uniqueLocations = [];
        const seenKeys = new Set();
        normalized.forEach((location) => {
          if (seenKeys.has(location.key)) return;
          seenKeys.add(location.key);
          uniqueLocations.push(location);
        });
        return uniqueLocations;
      }
    } catch (error) {
      console.warn("Could not load saved locations.", error);
    }
    return defaultLocations;
  }

  function saveLocations() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(locations));
    } catch (error) {
      console.warn("Could not save locations in this browser.", error);
    }
  }

  function formatParts(date, zone, options) {
    const key = `${zone}:${is24Hour ? "24" : "12"}`;
    if (!clockFormatters.has(key)) {
      clockFormatters.set(key, new Intl.DateTimeFormat(undefined, {
        timeZone: zone,
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: !is24Hour
      }));
    }
    return clockFormatters.get(key).formatToParts(date);
  }

  function getTime(date, zone) {
    const parts = formatParts(date, zone);
    const part = (type) => parts.find((value) => value.type === type)?.value ?? "";
    return { clock: `${part("hour")}:${part("minute")}:${part("second")}`, period: part("dayPeriod") };
  }

  function getDate(date, zone) {
    if (!dateFormatters.has(zone)) {
      dateFormatters.set(zone, new Intl.DateTimeFormat(undefined, {
        timeZone: zone,
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric"
      }));
    }
    return dateFormatters.get(zone).format(date);
  }

  function getWeekday(date, zone) {
    if (!weekdayFormatters.has(zone)) {
      weekdayFormatters.set(zone, new Intl.DateTimeFormat(undefined, {
        timeZone: zone,
        weekday: "long"
      }));
    }
    return weekdayFormatters.get(zone).format(date);
  }

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function renderClockCards(date) {
    clockCardObserver?.disconnect();
    continentSectionObserver?.disconnect();
    visibleClockCards.clear();
    highlightedCard = null;
    count.textContent = `(${locations.length})`;
    const shownZones = new Set(locations.map((location) => canonicalTimeZone(location.zone)));
    document.getElementById("restore-all").hidden =
      defaultLocations.every((location) => shownZones.has(canonicalTimeZone(location.zone)));
    if (locations.length === 0) {
      grid.innerHTML = '<div class="empty-state"><strong>A little more room for your world.</strong>Add a city to start keeping track of its time.</div>';
      return;
    }
    const groupedLocations = new Map();
    locations.forEach((location) => {
      const continent = continents.some((item) => item.name === location.continent)
        ? location.continent
        : continentForZone(location.zone);
      if (!groupedLocations.has(continent)) groupedLocations.set(continent, []);
      groupedLocations.get(continent).push(location);
    });
    locationsByContinent = groupedLocations;
      const columns = window.innerWidth <= 480 ? 1 : window.innerWidth <= 700 ? 2 : 3;
      const cardHeight = columns === 1 ? 168 : 184;
      const rowGap = columns === 1 ? 9 : 12;
      grid.innerHTML = continents
        .filter((continent) => groupedLocations.has(continent.name))
        .map((continent) => {
          const continentLocations = groupedLocations.get(continent.name);
          const rows = Math.ceil(continentLocations.length / columns);
          const placeholderHeight = rows * cardHeight + Math.max(0, rows - 1) * rowGap;
          return `
            <section class="continent-section continent-${escapeHtml(continent.name.toLowerCase().replaceAll(" ", "-"))}" data-continent="${escapeHtml(continent.name)}" aria-labelledby="continent-${escapeHtml(continent.name.replaceAll(" ", "-"))}">
              <div class="continent-heading">
                <h3 id="continent-${escapeHtml(continent.name.replaceAll(" ", "-"))}">${continent.emoji} ${continent.name}</h3>
                <span>${continentLocations.length} ${continentLocations.length === 1 ? "place" : "places"}</span>
              </div>
              <div class="city-grid" data-lazy-grid style="min-height: ${placeholderHeight}px"></div>
            </section>`;
        }).join("");
      if (continentSectionObserver) {
        grid.querySelectorAll(".continent-section").forEach((section) => continentSectionObserver.observe(section));
      } else {
        grid.querySelectorAll(".continent-section").forEach((section) => renderContinentSection(section, date));
      }
  }

  function renderContinentSection(section, date) {
      const continent = section.dataset.continent;
      const continentLocations = locationsByContinent.get(continent) ?? [];
      const cityGrid = section.querySelector("[data-lazy-grid]");
      if (!cityGrid || cityGrid.dataset.rendered === "true") return;
      cityGrid.dataset.rendered = "true";
      cityGrid.style.minHeight = "";
      cityGrid.innerHTML = continentLocations.map((city) => `
        <article class="city-card" data-zone="${escapeHtml(city.zone)}" data-location-key="${escapeHtml(city.key)}" tabindex="-1">
          <div class="card-top">
            <div class="city-identity">
              <span class="city-flag" aria-hidden="true">${escapeHtml(city.flag)}</span>
              <div>
                <div class="city-name">${escapeHtml(city.city)}</div>
                <div class="city-country">${escapeHtml(city.country)}</div>
              </div>
            </div>
            <button type="button" class="card-menu" data-remove="${escapeHtml(city.key)}" aria-label="Remove ${escapeHtml(city.city)}" title="Remove location">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4.5 5.5v7h7v-7M3.5 3.5h9M6.5 3.5v-1h3v1M6.5 7.5v2.5M9.5 7.5v2.5"/></svg>
            </button>
          </div>
          <div class="clock-face">
            <time class="clock-time"></time>
            <span class="clock-period"></span>
          </div>
          <div class="card-divider"></div>
          <div class="card-bottom"><span class="date-label"></span><span class="day-label"></span></div>
        </article>`).join("");
      const cards = cityGrid.querySelectorAll(".city-card");
      if (highlightedLocationKey) {
        highlightedCard = [...cards].find((card) => card.dataset.locationKey === highlightedLocationKey) ?? highlightedCard;
        highlightedCard?.classList.add("location-highlight");
      }
      if (clockCardObserver) {
        cards.forEach((card) => clockCardObserver.observe(card));
      } else {
        updateClockCards(date, true);
      }
  }

  function updateClockCard(card, date, updateCalendar) {
    const zone = card.dataset.zone;
    const time = getTime(date, zone);
    const clock = card.querySelector(".clock-time");
    const period = card.querySelector(".clock-period");
    clock.textContent = time.clock;
    clock.dateTime = date.toISOString();
    period.textContent = time.period;
    period.hidden = !time.period;
    if (updateCalendar) {
      card.querySelector(".date-label").textContent = getDate(date, zone);
      card.querySelector(".day-label").textContent = getWeekday(date, zone);
    }
  }

  let lastCalendarMinute = -1;

  function updateClockCards(date, forceCalendar = false) {
    const minute = Math.floor(date.getTime() / 60000);
    const updateCalendar = forceCalendar || minute !== lastCalendarMinute;
    lastCalendarMinute = minute;
    const cards = clockCardObserver
      ? visibleClockCards
      : grid.querySelectorAll(".city-card");
    cards.forEach((card) => updateClockCard(card, date, updateCalendar));
  }

  function updateSearchResultTimes(date) {
    if (!dialog.open) return;
    results.querySelectorAll(".option-time[data-zone]").forEach((timeElement) => {
      const time = getTime(date, timeElement.dataset.zone);
      timeElement.textContent = `${time.clock}${time.period ? ` ${time.period}` : ""}`;
    });
  }

  let highlightedCard = null;
  let highlightedLocationKey = null;

  function navigateToLocation(location) {
    dialog.close();
    window.setTimeout(() => {
      const locationContinent = continents.some((item) => item.name === location.continent)
        ? location.continent
        : continentForZone(location.zone);
      const section = [...grid.querySelectorAll(".continent-section")]
        .find((item) => item.dataset.continent === locationContinent);
      if (section) renderContinentSection(section, new Date());
      const cards = [...grid.querySelectorAll(".city-card")];
      const card = cards.find((item) => item.dataset.locationKey === location.key) ??
        cards.find((item) => canonicalTimeZone(item.dataset.zone) === canonicalTimeZone(location.zone));
      if (!card) return;
      if (highlightedCard) highlightedCard.classList.remove("location-highlight");
      highlightedLocationKey = card.dataset.locationKey;
      highlightedCard = card;
      card.classList.add("location-highlight");
      card.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "center"
      });
      card.focus({ preventScroll: true });
    }, 0);
  }

  function renderLocalTime(date) {
    const time = getTime(date, initialZone);
    const localCity = catalog.find((city) => city.zone === initialZone);
    localLabel.textContent = localCity ? `Your time · ${localCity.city}` : "Your local time";
    localTime.textContent = `${time.clock}${time.period ? ` ${time.period}` : ""}`;
  }

  function getOffset(zone) {
    return new Intl.DateTimeFormat(undefined, { timeZone: zone, timeZoneName: "shortOffset" })
      .formatToParts(new Date()).find((part) => part.type === "timeZoneName")?.value ?? "";
  }

  function renderContinentFilters() {
    const placeCounts = new Map(continents.map((continent) => [continent.name, 0]));
    if (pickerMode === "time-zones") {
      timeZones.forEach((zone) => {
        const continent = continentForZone(zone);
        placeCounts.set(continent, (placeCounts.get(continent) ?? 0) + 1);
      });
    } else {
      catalog.forEach((city) => {
        const continent = continentForZone(city.zone);
        placeCounts.set(continent, (placeCounts.get(continent) ?? 0) + 1);
      });
    }
    const filters = [{ name: "All", count: [...placeCounts.values()].reduce((sum, value) => sum + value, 0) }]
      .concat(continents
        .filter((continent) => placeCounts.get(continent.name) > 0)
        .map((continent) => ({ name: continent.name, count: placeCounts.get(continent.name) })));
    if (!filters.some((filter) => filter.name === selectedContinent)) selectedContinent = "All";
    continentFilters.innerHTML = filters.map((filter) => `
      <button type="button" class="continent-filter" data-continent="${escapeHtml(filter.name)}"
        aria-pressed="${String(filter.name === selectedContinent)}">
        ${filter.name}${filter.name === "All" ? "" : ` · ${filter.count}`}
      </button>`).join("");
  }

  function renderTimeZoneResults() {
    const query = search.value.trim().toLocaleLowerCase();
    const matchingZones = timeZones.filter((zone) => {
      const city = catalogByTimeZone.get(canonicalTimeZone(zone));
      const searchableName = `${zone} ${city?.city ?? ""} ${city?.country ?? ""}`.replaceAll("_", " ").toLocaleLowerCase();
      return searchableName.includes(query) &&
        (selectedContinent === "All" || continentForZone(zone) === selectedContinent);
    });
    resultsLabel.textContent = query
      ? `${matchingZones.length} matching time zone${matchingZones.length === 1 ? "" : "s"}`
      : `${matchingZones.length} ${selectedContinent === "All" ? "time zones" : `${selectedContinent} time zones`}`;
    if (matchingZones.length === 0) {
      results.innerHTML = '<div class="no-results">No time zones found. Try another search.</div>';
      return;
    }
    results.innerHTML = continents.map((continent) => {
      const zones = matchingZones.filter((zone) => continentForZone(zone) === continent.name);
      if (zones.length === 0) return "";
      const options = zones.map((zone) => {
        const city = catalogByTimeZone.get(canonicalTimeZone(zone));
        const name = city ? city.city : zone.split("/").pop().replaceAll("_", " ");
        const added = locations.find((location) => canonicalTimeZone(location.zone) === canonicalTimeZone(zone));
        return `
          <button class="city-option" type="button" data-open-zone="${escapeHtml(zone)}" aria-label="View local time for ${escapeHtml(name)}">
            <span class="option-flag" aria-hidden="true">${city?.flag ?? "🌐"}</span>
            <span><span class="option-name">${escapeHtml(name)}</span><br><span class="option-country">${escapeHtml(zone)}</span></span>
            <span class="option-answer">
              <span class="option-time" data-zone="${escapeHtml(zone)}"></span>
              <span class="option-zone">${escapeHtml(getOffset(zone))}</span>
              <span class="option-action">${added ? "View clock →" : "Add &amp; view →"}</span>
            </span>
          </button>`;
      }).join("");
      return `<section class="result-continent continent-${escapeHtml(continent.name.toLowerCase().replaceAll(" ", "-"))}"><h3 class="result-continent-title">${continent.emoji} ${continent.name} · ${zones.length}</h3>${options}</section>`;
    }).join("");
    updateSearchResultTimes(new Date());
  }

  function countryFlag(countryCode) {
    if (!/^[a-z]{2}$/i.test(countryCode)) return "🌍";
    return String.fromCodePoint(...countryCode.toUpperCase().split("").map((letter) =>
      letter.charCodeAt(0) + 127397
    ));
  }

  function renderWorldCityResults(cities) {
    worldCityResults.clear();
    const matchingCities = cities.filter((city) =>
      selectedContinent === "All" ||
      (city.continent ?? continentForZone(city.timezone, city.country_code ?? "")) === selectedContinent
    );
    const isBrowsingCatalog = cities.some((city) => city.catalogPlace);
    const visibleCities = isBrowsingCatalog ? matchingCities : matchingCities.slice(0, 12);
    resultsLabel.textContent = isBrowsingCatalog
      ? `${visibleCities.length} ${visibleCities.length === 1 ? "place" : "places"} to explore${selectedContinent === "All" ? "" : ` in ${selectedContinent}`}`
      : `${visibleCities.length} worldwide result${visibleCities.length === 1 ? "" : "s"}`;
    if (visibleCities.length === 0) {
      results.innerHTML = `<div class="no-results">${isBrowsingCatalog ? "No featured places in this continent yet." : "No cities found in this continent. Try another spelling."}</div>`;
      return;
    }
    results.innerHTML = continents.map((continent) => {
      const continentCities = visibleCities.filter((city) =>
        (city.continent ?? continentForZone(city.timezone, city.country_code ?? "")) === continent.name
      );
      if (continentCities.length === 0) return "";
      const options = continentCities.map((city) => {
      if (!city.timezone || !isValidZone(city.timezone)) return "";
      const key = city.catalogPlace ? `city:${city.timezone}` : `place:${city.id}`;
      const added = locations.some((location) => location.key === key);
      worldCityResults.set(key, city);
      const details = [city.admin1, city.country].filter(Boolean).join(", ");
      return `
        <button class="city-option" type="button" data-open-city="${escapeHtml(key)}" aria-label="View local time for ${escapeHtml(city.name)}">
          <span class="option-flag" aria-hidden="true">${city.flag ?? countryFlag(city.country_code ?? "")}</span>
          <span><span class="option-name">${escapeHtml(city.name)}</span><br><span class="option-country">${escapeHtml(details)}</span></span>
          <span class="option-answer">
            <span class="option-time" data-zone="${escapeHtml(city.timezone)}"></span>
            <span class="option-zone">${escapeHtml(getOffset(city.timezone))}</span>
            <span class="option-action">${added ? "View clock →" : "Add &amp; view →"}</span>
          </span>
        </button>`;
      }).join("");
      return options
        ? `<section class="result-continent continent-${escapeHtml(continent.name.toLowerCase().replaceAll(" ", "-"))}"><h3 class="result-continent-title">${continent.emoji} ${continent.name} · ${continentCities.length}</h3>${options}</section>`
        : "";
    }).join("");
    if (!results.innerHTML) results.innerHTML = '<div class="no-results">No cities found with a supported time zone.</div>';
    updateSearchResultTimes(new Date());
  }

  function showSearchMessage(message) {
    resultsLabel.textContent = pickerMode === "worldwide" ? "Search worldwide places" : "Available time zones";
    results.innerHTML = `<div class="no-results">${escapeHtml(message)}</div>`;
  }

  function getCatalogBrowseResults() {
    return catalog.map((city) => ({
      id: city.zone,
      name: city.city,
      timezone: city.zone,
      country_code: "",
      country: city.country,
      flag: city.flag,
      continent: continentForZone(city.zone),
      catalogPlace: true
    }));
  }

  async function searchWorldCities(requestId) {
    const query = search.value.trim();
    worldCityResults.clear();
    if (query.length < 2) {
      renderWorldCityResults(getCatalogBrowseResults());
      return;
    }
    resultsLabel.textContent = "Searching worldwide places…";
    results.innerHTML = '<div class="no-results">Looking around the world…</div>';
    const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
    url.search = new URLSearchParams({ name: query, count: "20", language: "en", format: "json" }).toString();
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`City search returned HTTP ${response.status}.`);
      const data = await response.json();
      if (requestId !== latestSearch || pickerMode !== "worldwide") return;
      renderWorldCityResults(Array.isArray(data.results) ? data.results : []);
    } catch (error) {
      if (requestId !== latestSearch || pickerMode !== "worldwide") return;
      console.error("Could not search worldwide cities.", error);
      resultsLabel.textContent = "City search unavailable";
      results.innerHTML = '<div class="no-results">Could not reach the worldwide city directory. Check your connection and try again.</div>';
    }
  }

  function renderResults() {
    window.clearTimeout(searchTimer);
    const requestId = ++latestSearch;
    document.getElementById("city-source").hidden = pickerMode !== "worldwide";
    renderContinentFilters();
    if (pickerMode === "time-zones") {
      renderTimeZoneResults();
    } else {
      searchTimer = window.setTimeout(() => searchWorldCities(requestId), 350);
    }
  }

  function addWorldCity(city) {
    const key = city.catalogPlace ? `city:${city.timezone}` : `place:${city.id}`;
    const existing = locations.find((location) => location.key === key);
    if (existing) return existing;
    if (!isValidZone(city.timezone)) return null;
    const location = {
      key,
      city: city.name,
      country: [city.admin1, city.country].filter(Boolean).join(", ") || "Worldwide",
      zone: city.timezone,
      flag: city.flag ?? countryFlag(city.country_code ?? ""),
      continent: city.continent ?? continentForZone(city.timezone, city.country_code ?? "")
    };
    locations.push(location);
    saveLocations();
    renderClockCards(new Date());
    renderLocalTime(new Date());
    return location;
  }

  function updateClocks() {
    const now = new Date();
    updateClockCards(now);
    if (dialog.open) updateSearchResultTimes(now);
    renderLocalTime(now);
  }

  document.getElementById("restore-all").addEventListener("click", () => {
    locations = defaultLocations.slice();
    saveLocations();
    renderClockCards(new Date());
  });

  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove]");
    if (!button) return;
    if (button.dataset.remove === highlightedLocationKey) {
      highlightedLocationKey = null;
      highlightedCard = null;
    }
    locations = locations.filter((location) => location.key !== button.dataset.remove);
    saveLocations();
    renderClockCards(new Date());
  });

  document.getElementById("open-dialog").addEventListener("click", () => {
    pickerMode = "time-zones";
    selectedContinent = "All";
    search.value = "";
    search.placeholder = "Search time zones...";
    search.setAttribute("aria-label", "Search time zones");
    document.querySelectorAll("[data-mode]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.mode === pickerMode));
    });
    renderResults();
    dialog.showModal();
    requestAnimationFrame(() => search.focus());
  });

  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      pickerMode = button.dataset.mode;
      document.querySelectorAll("[data-mode]").forEach((modeButton) => {
        modeButton.setAttribute("aria-pressed", String(modeButton === button));
      });
      search.value = "";
      search.placeholder = pickerMode === "worldwide"
        ? "Search cities and towns worldwide..."
        : "Search time zones...";
      search.setAttribute("aria-label", pickerMode === "worldwide"
        ? "Search worldwide cities and towns"
        : "Search time zones");
      renderResults();
      search.focus();
    });
  });

  document.getElementById("close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  search.addEventListener("input", renderResults);
  continentFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-continent]");
    if (!button) return;
    selectedContinent = button.dataset.continent;
    renderResults();
  });
  results.addEventListener("click", (event) => {
    const zoneButton = event.target.closest("[data-open-zone]");
    if (zoneButton) {
      let location = locations.find((item) =>
        canonicalTimeZone(item.zone) === canonicalTimeZone(zoneButton.dataset.openZone)
      );
      if (!location) {
        location = locationForZone(zoneButton.dataset.openZone);
        locations.push(location);
        saveLocations();
        renderClockCards(new Date());
      }
      navigateToLocation(location);
      return;
    }
    const cityButton = event.target.closest("[data-open-city]");
    if (cityButton) {
      const city = worldCityResults.get(cityButton.dataset.openCity);
      if (city) {
        const location = addWorldCity(city);
        if (location) navigateToLocation(location);
      }
    }
  });

  document.querySelectorAll("[data-format]").forEach((button) => {
    button.addEventListener("click", () => {
      is24Hour = button.dataset.format === "24";
      document.querySelectorAll("[data-format]").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      updateClocks();
    });
  });

  const installButton = document.getElementById("install-app");
  const installMenu = document.getElementById("install-menu");
  const installThisDevice = document.getElementById("install-this-device");
  const installStatus = document.getElementById("install-status");
  const installLabel = installButton.querySelector(".install-label");
  let installPrompt = null;
  let statusTimer;

  function setInstallPromptAvailable(available) {
    installButton.dataset.installReady = String(available);
    installButton.setAttribute("aria-label", available ? "Install TimeAtlas on this device" : "Install TimeAtlas app");
    installButton.title = available ? "Install TimeAtlas on this device" : "Install TimeAtlas app";
    installLabel.textContent = available ? "Install TimeAtlas" : "Install app";
  }

  function closeInstallMenu(returnFocus = false) {
    installMenu.hidden = true;
    installButton.setAttribute("aria-expanded", "false");
    if (returnFocus) installButton.focus();
  }

  function showInstallStatus(message) {
    installStatus.textContent = message;
    installStatus.hidden = false;
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => {
      installStatus.hidden = true;
    }, 8000);
  }

  function isRunningAsInstalledApp() {
    return window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const isDark = theme === "dark";
    const themeToggle = document.getElementById("theme-toggle");
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
    themeToggle.title = `Switch to ${isDark ? "light" : "dark"} mode`;
    document.querySelector('meta[name="theme-color"]').content = isDark ? "#151d19" : "#f6f7f5";
  }

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      localStorage.setItem("timeatlas-theme-v1", nextTheme);
    } catch (error) {
      console.warn("Could not save the appearance preference.", error);
      showInstallStatus("Your browser could not save the appearance choice. Dark mode will last until this page is closed.");
    }
  });

  applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    setInstallPromptAvailable(true);
    installThisDevice.hidden = false;
  });

  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    setInstallPromptAvailable(false);
    installThisDevice.hidden = true;
    showInstallStatus("TimeAtlas is installed. You can open it from your apps.");
  });

  async function triggerInstall() {
    if (!installPrompt) return false;
    const prompt = installPrompt;
    installPrompt = null;
    setInstallPromptAvailable(false);
    installThisDevice.hidden = true;
    closeInstallMenu();
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      showInstallStatus(choice.outcome === "accepted"
        ? "TimeAtlas is installing."
        : "Installation was canceled. You can try again from this button.");
    } catch (error) {
      console.error("Could not open the TimeAtlas installation prompt.", error);
      showInstallStatus("Your browser could not open the install prompt. Use the browser menu to install TimeAtlas.");
    }
    return true;
  }

  installButton.addEventListener("click", async () => {
    if (isRunningAsInstalledApp()) {
      showInstallStatus("TimeAtlas is already installed on this device.");
      return;
    }
    if (installPrompt) {
      await triggerInstall();
      return;
    }
    const opening = installMenu.hidden;
    installMenu.hidden = !opening;
    installButton.setAttribute("aria-expanded", String(opening));
    if (opening) {
      installMenu.querySelector('[role="menuitem"]').focus();
      if (location.protocol === "file:" || !window.isSecureContext) {
        showInstallStatus(location.protocol === "file:"
          ? "To install TimeAtlas, open it from a local web server or an HTTPS website. Browsers cannot install a web app directly from a file."
          : "To install TimeAtlas, open it from an HTTPS website or localhost.");
      } else {
        showInstallStatus("Your browser has not offered a direct install prompt yet. Use Install app in the browser menu, or choose your device below.");
      }
    }
  });

  installMenu.addEventListener("click", async (event) => {
    const item = event.target.closest("[data-install-platform], #install-this-device");
    if (!item) return;
    if (item.id === "install-this-device") {
      await triggerInstall();
      return;
    }
    closeInstallMenu();
    const instructions = {
      windows: "Windows: open this site in Edge or Chrome, then choose Install app from the address bar or browser menu.",
      macos: "macOS: in Safari, choose File → Add to Dock. In Chrome, use the install icon in the address bar or browser menu.",
      android: "Android: open this site in Chrome, tap ⋮, then choose Install app or Add to Home screen.",
      ios: "iPhone / iPad: open this site in Safari, tap Share, choose Add to Home Screen, then tap Add."
    };
    const secureNotice = location.protocol === "file:"
      ? " Open TimeAtlas from a local web server or HTTPS website first; browsers cannot install a web app directly from a file."
      : window.isSecureContext
        ? ""
        : " Open TimeAtlas from an HTTPS website or localhost first.";
    showInstallStatus(`${instructions[item.dataset.installPlatform] ?? "Choose your device to see installation steps."}${secureNotice}`);
  });

  document.addEventListener("click", (event) => {
    if (!installMenu.hidden &&
      !installMenu.contains(event.target) &&
      !installButton.contains(event.target)) {
      closeInstallMenu();
    }
  });

  installButton.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !installMenu.hidden) closeInstallMenu(true);
  });

  if ("serviceWorker" in navigator && window.isSecureContext) {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Could not register the TimeAtlas offline app shell.", error);
      showInstallStatus("Offline app support could not start. Refresh the page or check your site hosting configuration.");
    });
  }

  renderClockCards(new Date());
  updateClocks();
  window.setInterval(updateClocks, 1000);
})();
    
