const PIN_CODE = "aden";
const STORAGE_KEY = "tulip_pot_photo_style_v1";

const DEFAULT_NOTE_1 =
  "happy holiday dan semangat buat besok ujian nya, btw maaf ya beberapa bulan lalu suka cuekin kamu, marahin kamu sekarang aku sadar kalo aku ga layak untuk mu karna sifat ku kyk gitu andai kita bisa mengulang dari awal lg kalo kamu mau jadi ku akan tetap stay disini menunggu hati mu terbuka lagi kalo nggak juga gpp :)";
const DEFAULT_NOTE_2 =
  ":b ku bikin ini cmn biar hubungan teman kita ga asing aja";

const DEFAULT_ITEMS = [{ kind: "tulip", stage: 0 }];

const pinView = document.getElementById("pin-view");
const bucketView = document.getElementById("bucket-view");
const pinForm = document.getElementById("pin-form");
const pinInput = document.getElementById("pin-input");
const pinMsg = document.getElementById("pin-msg");

const bucketWrap = document.querySelector(".bucket-wrap");
const bucketFlowers = document.getElementById("bucket-flowers");
const waterEffect = document.getElementById("water-effect");
const waterBtn = document.getElementById("water-btn");
const addTulipBtn = document.getElementById("add-tulip-btn");
const addBerryBtn = document.getElementById("add-berry-btn");
const addBowBtn = document.getElementById("add-bow-btn");
const summaryList = document.getElementById("summary-list");
const resetBtn = document.getElementById("reset-btn");

const copyLinkBtn = document.getElementById("copy-link-btn");
const saveMsg = document.getElementById("save-msg");
const bloomMessageCard = document.getElementById("bloom-message-card");
const bloomMessage1 = document.getElementById("bloom-message-1");
const bloomMessage2 = document.getElementById("bloom-message-2");

let items = DEFAULT_ITEMS.map((i) => ({ ...i }));
let note1 = DEFAULT_NOTE_1;
let note2 = DEFAULT_NOTE_2;
let waterTimer = null;

function getStageLabel(stage) {
  if (stage <= 0) return "Bibit";
  if (stage === 1) return "Tumbuh";
  return "Mekar";
}

function hasAnyBloomed() {
  return items.some((i) => i.kind === "tulip" && i.stage >= 2);
}

function isDefaultItemsList(list) {
  return (
    Array.isArray(list) &&
    list.length === DEFAULT_ITEMS.length &&
    list[0]?.kind === "tulip" &&
    list[0]?.stage === 0
  );
}

function buildCleanShareUrl() {
  const cleanUrl = new URL(window.location.origin + window.location.pathname);

  if (note1.trim() !== DEFAULT_NOTE_1) {
    cleanUrl.searchParams.set("n1", note1.trim());
  }
  if (note2.trim() !== DEFAULT_NOTE_2) {
    cleanUrl.searchParams.set("n2", note2.trim());
  }
  if (items.length > 0 && !isDefaultItemsList(items)) {
    cleanUrl.searchParams.set("pot", items.map((i) => `${i.kind}:${i.stage}`).join(","));
  }

  return cleanUrl.toString();
}

// Tulip bergaya stiker merah-coral dengan gradasi cahaya, daun tumpang tindih, dan outline putih
function createPhotoStyleTulipSvg(uid) {
  return `
    <svg class="tulip-svg" viewBox="0 0 110 150" aria-hidden="true">
      <defs>
        <linearGradient id="coralMain-${uid}" x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stop-color="#f28474" />
          <stop offset="48%" stop-color="#d65347" />
          <stop offset="100%" stop-color="#8f2924" />
        </linearGradient>
        <linearGradient id="coralCenter-${uid}" x1="25%" y1="0%" x2="75%" y2="100%">
          <stop offset="0%" stop-color="#f79b8b" />
          <stop offset="60%" stop-color="#dc5d50" />
          <stop offset="100%" stop-color="#a3332d" />
        </linearGradient>
        <linearGradient id="oliveLeaf-${uid}" x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stop-color="#8da35b" />
          <stop offset="55%" stop-color="#6b823f" />
          <stop offset="100%" stop-color="#485c27" />
        </linearGradient>
      </defs>

      <!-- Garis aksen tangan (sparkle, garis cahaya & hati) saat mekar -->
      <g class="part doodle-group" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <line x1="17" y1="26" x2="8" y2="21" stroke-width="2.3" />
        <line x1="18" y1="35" x2="8" y2="36" stroke-width="2.3" />
        <line x1="22" y1="43" x2="13" y2="47" stroke-width="2.1" />
        <line x1="92" y1="24" x2="100" y2="19" stroke-width="2.1" />
        <path d="M52 9 L55 3 L58 9 L64 12 L58 15 L55 21 L52 15 L46 12 Z" fill="#ffffff" stroke="none" />
        <path d="M84 54 C84 51 88 51 88 54 C88 57 84 60 84 60 C84 60 80 57 80 54 C80 51 84 51 84 54 Z" stroke-width="1.8" />
      </g>

      <!-- Tahap 0: Bibit -->
      <g class="part seed-group">
        <ellipse cx="55" cy="136" rx="17" ry="7" fill="#b8734d" stroke="#ffffff" stroke-width="3" />
        <ellipse cx="55" cy="131" rx="6.5" ry="8.5" fill="#d45246" stroke="#ffffff" stroke-width="2.5" />
      </g>

      <!-- Daun belakang panjang dengan outline putih -->
      <g class="part leaf-back-group">
        <path
          d="M52 134 C24 120 14 86 22 52 C34 68 45 96 54 128 Z"
          fill="url(#oliveLeaf-${uid})"
          stroke="#ffffff"
          stroke-width="6"
          stroke-linejoin="round"
        />
        <path
          d="M52 134 C24 120 14 86 22 52 C34 68 45 96 54 128 Z"
          fill="url(#oliveLeaf-${uid})"
        />
        <path d="M25 63 Q38 92 51 124" stroke="#9db36a" stroke-width="1.5" fill="none" opacity="0.65" />
      </g>

      <!-- Batang hijau dengan outline putih -->
      <g class="part stem-group">
        <path
          d="M55 135 Q53 94 55 58"
          stroke="#ffffff"
          stroke-width="12"
          stroke-linecap="round"
          fill="none"
        />
        <path
          d="M55 135 Q53 94 55 58"
          stroke="#738b45"
          stroke-width="6.5"
          stroke-linecap="round"
          fill="none"
        />
      </g>

      <!-- Daun depan tumpang tindih dengan outline putih -->
      <g class="part leaf-front-group">
        <path
          d="M57 135 C82 118 94 86 88 54 C74 70 63 98 56 129 Z"
          fill="url(#oliveLeaf-${uid})"
          stroke="#ffffff"
          stroke-width="6"
          stroke-linejoin="round"
        />
        <path
          d="M57 135 C82 118 94 86 88 54 C74 70 63 98 56 129 Z"
          fill="url(#oliveLeaf-${uid})"
        />
        <path d="M84 65 Q71 94 58 125" stroke="#53682e" stroke-width="1.5" fill="none" opacity="0.55" />
      </g>

      <!-- Kelopak tulip merah-coral seperti foto referensi -->
      <g class="part bloom-group">
        <g class="part petal-left-part">
          <path
            d="M55 62 C25 62 18 35 29 14 C39 22 48 38 55 62 Z"
            fill="url(#coralMain-${uid})"
            stroke="#ffffff"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path
            d="M55 62 C25 62 18 35 29 14 C39 22 48 38 55 62 Z"
            fill="url(#coralMain-${uid})"
          />
          <path d="M29 22 Q36 38 48 55" stroke="#f79c8c" stroke-width="2" fill="none" opacity="0.55" />
        </g>

        <g class="part petal-right-part">
          <path
            d="M55 62 C85 62 92 35 81 14 C71 22 62 38 55 62 Z"
            fill="url(#coralMain-${uid})"
            stroke="#ffffff"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path
            d="M55 62 C85 62 92 35 81 14 C71 22 62 38 55 62 Z"
            fill="url(#coralMain-${uid})"
          />
          <path d="M81 22 Q74 38 62 55" stroke="#a6312b" stroke-width="2" fill="none" opacity="0.45" />
        </g>

        <path
          d="M36 62 C33 34 44 13 55 8 C66 13 77 34 74 62 C66 67 44 67 36 62 Z"
          fill="url(#coralCenter-${uid})"
          stroke="#ffffff"
          stroke-width="5.5"
          stroke-linejoin="round"
        />
        <path
          d="M36 62 C33 34 44 13 55 8 C66 13 77 34 74 62 C66 67 44 67 36 62 Z"
          fill="url(#coralCenter-${uid})"
        />
        <path d="M55 13 L55 58" stroke="#f9aea0" stroke-width="1.8" fill="none" opacity="0.45" />
      </g>
    </svg>
  `;
}

function loadData() {
  const params = new URLSearchParams(window.location.search);
  const urlNote1 = params.get("n1") || params.get("note1") || params.get("note");
  const urlNote2 = params.get("n2") || params.get("note2");
  const urlItems = params.get("pot") || params.get("items");

  if (urlNote1 || urlNote2 || urlItems) {
    if (urlNote1 && urlNote1.trim()) note1 = urlNote1.trim();
    if (urlNote2 && urlNote2.trim()) note2 = urlNote2.trim();
    if (urlItems) {
      const parsed = urlItems.split(",").filter(Boolean).map((entry) => {
        const [kind, stageStr] = entry.split(":");
        if (kind === "berry" || kind === "bow") {
          return { kind, stage: 2 };
        }
        const st = Number(stageStr);
        return {
          kind: "tulip",
          stage: Number.isFinite(st) ? Math.max(0, Math.min(2, st)) : 0
        };
      });
      if (parsed.length) items = parsed;
    }
    saveData();
  } else {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.items)) {
          items = parsed.items.map((item) => ({
            kind: ["tulip", "berry", "bow"].includes(item.kind) ? item.kind : "tulip",
            stage: Math.max(0, Math.min(2, Number(item.stage) || 0))
          }));
        }
        if (typeof parsed.note1 === "string" && parsed.note1.trim()) {
          note1 = parsed.note1;
        }
        if (typeof parsed.note2 === "string" && parsed.note2.trim()) {
          note2 = parsed.note2;
        }
      }
    } catch (e) {
      console.error(e);
    }
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, note1, note2 }));
  } catch (e) {
    console.error(e);
  }
}

function showSaveNotice(text) {
  saveMsg.textContent = text;
  setTimeout(() => {
    if (saveMsg.textContent === text) saveMsg.textContent = "";
  }, 2400);
}

function triggerWaterSplash() {
  clearTimeout(waterTimer);
  waterEffect.classList.remove("hidden", "active");
  bucketWrap.classList.remove("watering");

  void waterEffect.offsetWidth;

  waterEffect.classList.add("active");
  bucketWrap.classList.add("watering");

  waterTimer = setTimeout(() => {
    waterEffect.classList.remove("active");
    waterEffect.classList.add("hidden");
    bucketWrap.classList.remove("watering");
  }, 1250);
}

function renderBloomMessages() {
  if (hasAnyBloomed()) {
    bloomMessage1.textContent = `"${note1}"`;
    bloomMessage2.textContent = `"${note2}"`;
    bloomMessageCard.classList.remove("hidden");
  } else {
    bloomMessageCard.classList.add("hidden");
  }
}

function renderAll() {
  bucketFlowers.innerHTML = "";
  summaryList.innerHTML = "";

  if (items.length === 0) {
    bucketFlowers.innerHTML = '<span class="muted">Pot kosong. Tambah bibit tulip lalu klik Siram.</span>';
  } else {
    items.forEach((item, idx) => {
      if (item.kind === "tulip") {
        const label = getStageLabel(item.stage);
        const slot = document.createElement("div");
        slot.className = `tulip-slot stage-${item.stage}`;
        slot.title = `Tulip (${label}) — klik untuk hapus`;
        slot.innerHTML = createPhotoStyleTulipSvg(`${idx}_${item.stage}`);

        const tagEl = document.createElement("span");
        tagEl.className = "stage-tag";
        tagEl.textContent = label;
        slot.appendChild(tagEl);

        slot.addEventListener("click", () => {
          items.splice(idx, 1);
          saveData();
          renderAll();
        });

        bucketFlowers.appendChild(slot);
      } else {
        const chip = document.createElement("div");
        chip.className = "prop-chip";
        const isBerry = item.kind === "berry";
        chip.title = `${isBerry ? "Stroberi" : "Pita"} — klik untuk hapus`;

        const iconSpan = document.createElement("span");
        iconSpan.className = "prop-emoji";
        iconSpan.textContent = isBerry ? "🍓" : "🎀";

        const tagSpan = document.createElement("span");
        tagSpan.className = "stage-tag";
        tagSpan.textContent = isBerry ? "Stroberi" : "Pita";

        chip.appendChild(iconSpan);
        chip.appendChild(tagSpan);

        chip.addEventListener("click", () => {
          items.splice(idx, 1);
          saveData();
          renderAll();
        });

        bucketFlowers.appendChild(chip);
      }
    });

    const totals = {};
    items.forEach((item) => {
      let key = `Tulip (${getStageLabel(item.stage)})`;
      if (item.kind === "berry") key = "🍓 Stroberi";
      if (item.kind === "bow") key = "🎀 Pita";
      totals[key] = (totals[key] || 0) + 1;
    });

    Object.entries(totals).forEach(([key, count]) => {
      const li = document.createElement("li");
      li.textContent = `${key} x${count}`;
      summaryList.appendChild(li);
    });
  }

  renderBloomMessages();
}

pinForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const guess = pinInput.value.trim().toLowerCase();

  if (guess === PIN_CODE) {
    pinView.classList.add("hidden");
    bucketView.classList.remove("hidden");
    loadData();
    renderAll();
  } else {
    pinInput.value = "";
    pinMsg.textContent = "PIN belum cocok, coba lagi.";
    pinInput.focus();
  }
});

addTulipBtn.addEventListener("click", () => {
  items.push({ kind: "tulip", stage: 0 });
  saveData();
  renderAll();
});

addBerryBtn.addEventListener("click", () => {
  items.push({ kind: "berry", stage: 2 });
  saveData();
  renderAll();
});

addBowBtn.addEventListener("click", () => {
  items.push({ kind: "bow", stage: 2 });
  saveData();
  renderAll();
});

waterBtn.addEventListener("click", () => {
  if (items.length === 0) {
    showSaveNotice("Tambahkan bibit tulip dulu sebelum menyiram.");
    return;
  }

  triggerWaterSplash();
  items = items.map((item) =>
    item.kind === "tulip" ? { ...item, stage: Math.min(2, item.stage + 1) } : item
  );
  saveData();
  renderAll();

  if (hasAnyBloomed()) {
    showSaveNotice("Tulip mekar dan pesannya muncul.");
  } else {
    showSaveNotice("Disiram! Batang dan daun tulip tumbuh.");
  }
});

resetBtn.addEventListener("click", () => {
  items = [];
  saveData();
  renderAll();
});

copyLinkBtn.addEventListener("click", async () => {
  saveData();
  renderAll();

  const shareUrl = buildCleanShareUrl();

  try {
    await navigator.clipboard.writeText(shareUrl);
    showSaveNotice("Link rapi tersalin.");
  } catch {
    prompt("Salin link ini:", shareUrl);
  }
});
