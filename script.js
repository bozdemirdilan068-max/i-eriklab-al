const form = document.querySelector("#generator-form");
const brandInput = document.querySelector("#brand");
const descriptionInput = document.querySelector("#description");
const charCount = document.querySelector("#char-count");
const resultPanel = document.querySelector("#result-panel");
const emptyState = document.querySelector("#empty-state");
const resultContent = document.querySelector("#result-content");
const copyAllButton = document.querySelector("#copy-all");
const toast = document.querySelector("#toast");
const captionInput = document.querySelector("#caption-text");
const captionCount = document.querySelector("#caption-count");
const sloganForm = document.querySelector("#slogan-form");
const sloganBrand = document.querySelector("#slogan-brand");
const sloganDescription = document.querySelector("#slogan-description");
const sloganTone = document.querySelector("#slogan-tone");
const sloganEmpty = document.querySelector("#slogan-empty");
const sloganList = document.querySelector("#slogan-list");
const hashtagForm = document.querySelector("#hashtag-form");
const hashtagContent = document.querySelector("#hashtag-content");
const hashtagCharCount = document.querySelector("#hashtag-char-count");
const hashtagPlatform = document.querySelector("#hashtag-platform");
const hashtagEmpty = document.querySelector("#hashtag-empty");
const hashtagList = document.querySelector("#hashtag-list");
const copyHashtagsButton = document.querySelector("#copy-hashtags");
const saveContentButton = document.querySelector("#save-content");
const savedList = document.querySelector("#saved-list");
const clearLibraryButton = document.querySelector("#clear-library");
const calendarForm = document.querySelector("#calendar-form");
const scheduleTitle = document.querySelector("#schedule-title");
const scheduleDate = document.querySelector("#schedule-date");
const schedulePlatform = document.querySelector("#schedule-platform");
const scheduleList = document.querySelector("#schedule-list");
const contactForm = document.querySelector("#contact-form");
const evaluatorForm = document.querySelector("#evaluator-form");
const evaluateBrand = document.querySelector("#evaluate-brand");
const evaluateSlogan = document.querySelector("#evaluate-slogan");
const evaluateSloganCount = document.querySelector("#evaluate-slogan-count");
const evaluateAudience = document.querySelector("#evaluate-audience");
const evaluateTone = document.querySelector("#evaluate-tone");
const evaluationEmpty = document.querySelector("#evaluation-empty");
const evaluationContent = document.querySelector("#evaluation-content");
const overallScore = document.querySelector("#overall-score");
const scoreLabel = document.querySelector("#score-label");
const scoreSummaryText = document.querySelector("#score-summary-text");
const criteriaList = document.querySelector("#criteria-list");
const improvementList = document.querySelector("#improvement-list");
const improvedSlogan = document.querySelector("#improved-slogan");
const copyImprovedButton = document.querySelector("#copy-improved");

let currentResult = null;
let generationIndex = 0;
let appState = { saved: [], schedule: [] };

const STORAGE_KEY = "iceriklab-ai-state";

const ideaTemplates = [
  {
    title: "3 şeye dikkat edin",
    description: "İzleyicinin ilgisini çeken kısa bir eğitim içeriğiyle, {brand} deneyimini daha anlaşılır hale getirin.",
    caption: "Bugün {brand} dünyasında fark yaratmanın 3 yolu:\n\n1️⃣ Önce ihtiyacınızı netleştirin.\n2️⃣ Küçük ama etkili ayrıntılara odaklanın.\n3️⃣ Kendinize en uygun çözümü deneyin.\n\nSiz hangisini ilk önce denemek isterdiniz? 👇"
  },
  {
    title: "Bir günümüzden kareler",
    description: "Markanın insan yüzünü ortaya çıkaran, samimi ve doğal bir günlük rutin içeriği.",
    caption: "Bir günümüzden küçük bir kesit ✨\n\n{brand} için her ayrıntı, sizin için daha güzel bir deneyim yaratmak adına düşünülüyor. Günün enerjisini, özünü ve emeğini bir araya getiriyoruz.\n\nSizce en sevilen kısmı hangisi?"
  },
  {
    title: "En sık sorulan sorular",
    description: "Hedef kitlenizin merak ettiği soruları cevaplayarak güven oluşturan, kaydedilebilir bir içerik.",
    caption: "Merak edilenleri yanıtlıyoruz 💬\n\n“{brand} ile nereden başlamalı?” sorusunun cevabı aslında çok basit: ihtiyacınızı keşfetmekle!\n\nBu süreçte en çok merak ettiğiniz konuyu yorumlara yazın; sıradaki içeriğimiz onu anlatsın."
  },
  {
    title: "Küçük detay, büyük fark",
    description: "Markanızı rakiplerinden ayıran özgün detayları sade ve etkileyici şekilde öne çıkarın.",
    caption: "Bazen farkı yaratan şey, en küçük detaydır. {brand} olarak biz, görünmeyen emeği görünür kılmayı seviyoruz.\n\nKaliteyi yalnızca sonuçta değil; sürecin her adımında hissettiriyoruz.\n\nBu detayı fark ettiniz mi?"
  },
  {
    title: "Öncesi ve sonrası",
    description: "Dönüşümü net biçimde gösteren, izleyicinin dikkatini koruyan güçlü bir karşılaştırma.",
    caption: "Küçük bir değişiklik, büyük bir dönüşüm yaratabilir. {brand} ile deneyiminizi yeniden tasarlayın.\n\nÖncesi ve sonrası arasındaki farkı kendiniz görün. 💫\n\nSizin için en önemli değişiklik hangisi?"
  }
];

const hashtagSets = {
  Instagram: ["#instagramtr", "#icerikfikirleri", "#sosyalmedya", "#marka"],
  TikTok: ["#tiktoktr", "#kesfet", "#icerik", "#trend"],
  LinkedIn: ["#linkedintr", "#isletme", "#kariyer", "#yenilik"],
  X: ["#xtr", "#gundem", "#icerik", "#dijital"]
};

const toneIntroductions = {
  Samimi: "Birlikte güzel şeyler üretelim.",
  Enerjik: "Şimdi harekete geçme zamanı!",
  Profesyonel: "Daha güçlü bir deneyim için doğru adımları birlikte belirleyelim.",
  Esprili: "Küçük bir not: Hayatın renkli tarafını kaçırmayın!",
  Lüks: "Özenle seçilmiş ayrıntılar, benzersiz bir deneyim yaratır."
};

const sloganPatterns = {
  Enerjik: [
    "{brand}: Enerjiyle ilerle!",
    "{brand}, hayatı harekete geçir.",
    "{brand} ile yeniye koş."
  ],
  Samimi: [
    "{brand}: Sana iyi gelen her şey.",
    "Günlük hayatın yanında {brand}.",
    "{brand}, birlikte daha güzel."
  ],
  Profesyonel: [
    "{brand}: Güvenin yeni adı.",
    "Başarıya {brand} ile ulaşın.",
    "{brand}, doğru çözümün adresi."
  ],
  Esprili: [
    "{brand}: Ciddiyet biraz fazla, biz biraz daha eğlenceli!",
    "Hayat kısa, {brand} eğlenceli.",
    "{brand}: İşin eğlencesi bizde."
  ],
  Lüks: [
    "{brand}: Ayrıntıda zarafet.",
    "Zarafetin {brand} imzası.",
    "{brand}, seçkin deneyimin adı."
  ]
};

const platformHashtags = {
  Instagram: ["#instagramtr", "#reels", "#icerik", "#kesfet"],
  TikTok: ["#tiktoktr", "#kesfet", "#trend", "#viral"],
  LinkedIn: ["#linkedintr", "#kariyer", "#isletme", "#profesyonel"],
  X: ["#xtr", "#gundem", "#dijital", "#haber"]
};

const topicHashtags = {
  moda: ["#moda", "#stil", "#kombin", "#fashion"],
  yemek: ["#yemek", "#tarif", "#lezzet", "#mutfak"],
  seyahat: ["#seyahat", "#tatil", "#gezilecekyerler", "#travel"],
  güzellik: ["#guzellik", "#bakim", "#makyaj", "#ciltbakimi"],
  teknoloji: ["#teknoloji", "#dijital", "#yenilik", "#tech"],
  sağlık: ["#saglik", "#wellness", "#yasam", "#bakim"],
  eğitim: ["#egitim", "#ogrenme", "#gelisim", "#bilgi"],
  işletme: ["#isletme", "#girisimcilik", "#pazarlama", "#marka"],
  tasarım: ["#tasarim", "#yaraticilik", "#inovasyon", "#designer"],
  doğa: ["#doga", "#yesil", "#surdurulebilir", "#cevre"]
};

function normalize(value) {
  return value
    .toLowerCase()
    .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s")
    .replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 24);
}

function evaluateSloganText(slogan, brand, audience, tone) {
  const normalized = slogan.toLowerCase();
  const words = normalized.match(/[a-zğüşıöç0-9]+/g) || [];
  const uniqueWords = new Set(words);
  const wordCount = words.length;
  const charCount = slogan.length;
  const brandMatch = normalized.includes(brand.toLowerCase());
  const audienceWords = audience.toLowerCase().match(/[a-zğüşıöç0-9]+/g) || [];
  const audienceMatch = audienceWords.some(word => word.length > 3 && normalized.includes(word));
  const emotionalWords = ["güzel", "harika", "mutlu", "başarı", "güven", "sev", "hayat", "gelecek", "fark", "yeni", "kolay", "özgür", "eşsiz", "zarafet"];
  const emotionalMatch = emotionalWords.some(word => normalized.includes(word));
  const punctuation = /[!?]/.test(slogan);
  const repeated = words.length > 0 && uniqueWords.size / words.length < .65;

  const clarity = Math.min(100, 58 + (wordCount >= 3 && wordCount <= 9 ? 30 : 0) + (charCount <= 55 ? 12 : 0));
  const memorability = Math.min(100, 50 + (charCount >= 12 && charCount <= 48 ? 25 : 0) + (punctuation ? 10 : 0) + (wordCount <= 8 ? 15 : 0));
  const originality = Math.min(100, 62 + (uniqueWords.size >= wordCount * .8 ? 20 : 0) + (!repeated ? 10 : 0) + (charCount > 20 ? 8 : 0));
  const emotion = Math.min(100, 45 + (emotionalMatch ? 30 : 0) + (punctuation ? 12 : 0) + (tone === "Enerjik" || tone === "Esprili" ? 13 : 0));
  const brandFit = Math.min(100, 48 + (brandMatch ? 28 : 0) + (audienceMatch ? 16 : 0) + (tone === "Profesyonel" || tone === "Lüks" ? 8 : 0));

  const scores = {
    "Özgünlük": originality,
    "Akılda kalıcılık": memorability,
    "Açıklık": clarity,
    "Duygusal etkisi": emotion,
    "Marka uyumu": brandFit
  };

  const total = Math.round(Object.values(scores).reduce((sum, score) => sum + score, 0) / 5);
  const improvements = [];
  if (clarity < 78) improvements.push("Sloganı daha kısa ve anlaşılır hale getirin.");
  if (memorability < 78) improvements.push("Tekrarlanan sesler veya kısa bir ritim ekleyerek akılda kalıcılığı artırın.");
  if (originality < 78) improvements.push("Genel ifadeleri kaldırıp markaya özgü daha farklı bir kelime seçin.");
  if (emotion < 78) improvements.push("Hedef kitlenin hissedeceği bir fayda veya güçlü bir duygu sözcüğü ekleyin.");
  if (brandFit < 78) improvements.push("Marka adını ve seçtiğiniz tonu sloganın ana fikrine daha görünür şekilde yansıtın.");
  if (!improvements.length) improvements.push("Slogan güçlü görünüyor. Yalnızca son kontrol için farklı bir vurgu veya noktalama deneyi yapın.");

  const improved = `${brand}: ${tone === "Enerjik" ? "Hayatı harekete geçir!" : tone === "Esprili" ? "Ciddiyet biraz fazla, biz daha eğlenceli!" : tone === "Lüks" ? "Ayrıntıda zarafet." : tone === "Profesyonel" ? "Güvenin yeni adresi." : "Sana iyi gelen her şey."}`;

  return { scores, total, improvements, improved };
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 1800);
}

function readStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return;
    const parsed = JSON.parse(stored);
    appState.saved = Array.isArray(parsed.saved) ? parsed.saved : [];
    appState.schedule = Array.isArray(parsed.schedule) ? parsed.schedule : [];
  } catch (error) {
    showToast("Kayıtlar yüklenemedi");
    console.error(error);
  }
}

function saveStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (error) {
    showToast("Değişiklikler kaydedilemedi");
    console.error(error);
  }
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (error) {
    console.warn("Clipboard API kullanılamadı", error);
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) {
    showToast("Kopyalama başarısız");
    return false;
  }
  return true;
}

function createActionButton(label, action, value) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.dataset.action = action;
  button.dataset.value = value;
  return button;
}

function renderSavedContent() {
  savedList.replaceChildren();
  if (!appState.saved.length) {
    const empty = document.createElement("p");
    empty.className = "list-empty";
    empty.textContent = "Henüz kaydedilmiş içerik yok.";
    savedList.append(empty);
    return;
  }

  appState.saved.forEach(item => {
    const card = document.createElement("article");
    const title = document.createElement("h4");
    const caption = document.createElement("p");
    const actions = document.createElement("div");
    card.className = "saved-card";
    title.textContent = item.title;
    caption.textContent = item.caption.slice(0, 110) + (item.caption.length > 110 ? "..." : "");
    actions.className = "saved-card-actions";
    actions.append(
      createActionButton("Kullan", "load", item.id),
      createActionButton("Kopyala", "copy", item.id),
      createActionButton("Sil", "delete", item.id)
    );
    card.append(title, caption, actions);
    savedList.append(card);
  });
}

function renderSchedule() {
  scheduleList.replaceChildren();
  const sorted = [...appState.schedule].sort((a, b) => a.date.localeCompare(b.date));
  if (!sorted.length) {
    const empty = document.createElement("p");
    empty.className = "list-empty";
    empty.textContent = "Takvimde henüz plan yok.";
    scheduleList.append(empty);
    return;
  }

  sorted.forEach(item => {
    const card = document.createElement("article");
    const details = document.createElement("div");
    const title = document.createElement("h4");
    const meta = document.createElement("p");
    const remove = createActionButton("Kaldır", "remove", item.id);
    card.className = "schedule-card";
    title.textContent = item.title;
    meta.textContent = `${formatDate(item.date)} · ${item.platform}`;
    details.append(title, meta);
    card.append(details, remove);
    scheduleList.append(card);
  });
}

function formatDate(value) {
  const date = new Date(`${value}T00:00:00`);
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

function updateMetrics() {
  const contentMetric = document.querySelector(".metric-card:nth-child(3) strong");
  if (contentMetric) contentMetric.textContent = String(56 + appState.saved.length);
}

function loadSavedContent(id) {
  const item = appState.saved.find(saved => saved.id === id);
  if (!item) {
    showToast("İçerik bulunamadı");
    return;
  }
  brandInput.value = item.brand;
  descriptionInput.value = item.sourceDescription;
  charCount.textContent = item.sourceDescription.length;
  document.querySelector(`input[name="platform"][value="${item.platform}"]`).checked = true;
  document.querySelector("#content-type").value = item.contentType;
  document.querySelector("#tone").value = item.tone;
  currentResult = { ...item };
  document.querySelector("#result-platform").textContent = item.platform;
  document.querySelector("#result-type").textContent = item.contentType;
  document.querySelector("#idea-title").textContent = item.title;
  document.querySelector("#idea-description").textContent = item.description;
  captionInput.value = item.caption;
  captionCount.textContent = item.caption.length;
  document.querySelector("#hashtags").innerHTML = item.hashtags.map(tag => `<span class="hashtag">${tag}</span>`).join("");
  emptyState.hidden = true;
  resultContent.hidden = false;
  copyAllButton.disabled = false;
  document.querySelector("#studio").scrollIntoView({ behavior: "smooth" });
  showToast("İçerik düzenlemeye hazır");
}

function createResult() {
  const brand = brandInput.value.trim();
  const description = descriptionInput.value.trim();
  const platform = document.querySelector('input[name="platform"]:checked').value;
  const contentType = document.querySelector("#content-type").value;
  const tone = document.querySelector("#tone").value;
  const template = ideaTemplates[generationIndex % ideaTemplates.length];
  const brandTag = normalize(brand);
  const hashtags = [
    `#${brandTag || "marka"}`,
    ...hashtagSets[platform],
    `#${normalize(contentType) || "icerik"}`
  ];

  currentResult = {
    brand,
    sourceDescription: description,
    tone,
    platform,
    contentType,
    title: template.title,
    description: template.description.replace("{brand}", brand),
    caption: `${toneIntroductions[tone]}\n\n${template.caption.replaceAll("{brand}", brand)}`,
    hashtags
  };

  document.querySelector("#result-platform").textContent = platform;
  document.querySelector("#result-type").textContent = contentType;
  document.querySelector("#idea-title").textContent = currentResult.title;
  document.querySelector("#idea-description").textContent = `${currentResult.description} ${description.slice(0, 95)}${description.length > 95 ? "..." : ""}`;
  captionInput.value = currentResult.caption;
  captionCount.textContent = currentResult.caption.length;
  document.querySelector("#hashtags").innerHTML = hashtags.map(tag => `<span class="hashtag">${tag}</span>`).join("");

  emptyState.hidden = true;
  resultContent.hidden = false;
  copyAllButton.disabled = false;
  resultPanel.scrollIntoView({ behavior: "smooth", block: "center" });
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  generationIndex += 1;
  createResult();
});

descriptionInput.addEventListener("input", () => {
  charCount.textContent = descriptionInput.value.length;
});

captionInput.addEventListener("input", () => {
  captionCount.textContent = captionInput.value.length;
  if (currentResult) currentResult.caption = captionInput.value;
});

document.querySelector("#edit-caption").addEventListener("click", () => {
  captionInput.focus();
  captionInput.setSelectionRange(captionInput.value.length, captionInput.value.length);
});

saveContentButton.addEventListener("click", () => {
  if (!currentResult) return;
  const saved = {
    ...currentResult,
    id: String(Date.now()),
    createdAt: new Date().toISOString()
  };
  appState.saved.unshift(saved);
  saveStorage();
  renderSavedContent();
  updateMetrics();
  showToast("İçerik havuza kaydedildi");
});

savedList.addEventListener("click", async event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const item = appState.saved.find(saved => saved.id === button.dataset.value);
  if (!item) return;

  if (button.dataset.action === "load") {
    loadSavedContent(item.id);
  } else if (button.dataset.action === "copy") {
    if (await copyText(item.caption)) showToast("İçerik kopyalandı");
  } else if (button.dataset.action === "delete") {
    appState.saved = appState.saved.filter(saved => saved.id !== item.id);
    saveStorage();
    renderSavedContent();
    updateMetrics();
    showToast("İçerik silindi");
  }
});

clearLibraryButton.addEventListener("click", () => {
  if (!appState.saved.length) return;
  appState.saved = [];
  saveStorage();
  renderSavedContent();
  updateMetrics();
  showToast("İçerik havuzu temizlendi");
});

sloganForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!sloganForm.reportValidity()) return;

  const brand = sloganBrand.value.trim();
  const description = sloganDescription.value.trim();
  const tone = sloganTone.value;
  const keywords = description
    .split(/\s+/)
    .filter(word => word.length > 4)
    .slice(0, 2)
    .map(word => word.replace(/[.,!?]/g, ""));
  const slogans = sloganPatterns[tone].map(pattern => pattern.replace("{brand}", brand));

  if (keywords.length) {
    slogans.push(`${brand}: ${keywords.join(" ")} için yeni bir deneyim.`);
  }

  sloganList.replaceChildren();
  slogans.forEach(slogan => {
    const card = document.createElement("div");
    const text = document.createElement("p");
    const copyButton = document.createElement("button");

    card.className = "slogan-card";
    text.textContent = slogan;
    copyButton.type = "button";
    copyButton.textContent = "Kopyala";
    copyButton.dataset.slogan = slogan;
    copyButton.addEventListener("click", async () => {
      if (await copyText(copyButton.dataset.slogan)) showToast("Slogan kopyalandı");
    });

    card.append(text, copyButton);
    sloganList.append(card);
  });
  sloganEmpty.hidden = true;
  sloganList.hidden = false;
});

hashtagContent.addEventListener("input", () => {
  hashtagCharCount.textContent = hashtagContent.value.length;
});

evaluateSlogan.addEventListener("input", () => {
  evaluateSloganCount.textContent = evaluateSlogan.value.length;
});

evaluatorForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!evaluatorForm.reportValidity()) return;

  const brand = evaluateBrand.value.trim();
  const slogan = evaluateSlogan.value.trim();
  const audience = evaluateAudience.value.trim();
  const tone = evaluateTone.value;
  const analysis = evaluateSloganText(slogan, brand, audience, tone);

  overallScore.textContent = analysis.total;
  scoreLabel.textContent = analysis.total >= 85 ? "Çok güçlü" : analysis.total >= 70 ? "İyi bir temel" : "Geliştirilmeli";
  scoreSummaryText.textContent = analysis.total >= 85
    ? "Slogan kısa, etkili ve marka kimliğiyle uyumlu görünüyor."
    : "Slogan iyi bir başlangıç; aşağıdaki önerilerle daha etkili hale getirilebilir.";

  criteriaList.replaceChildren();
  Object.entries(analysis.scores).forEach(([label, score]) => {
    const row = document.createElement("div");
    const name = document.createElement("span");
    const track = document.createElement("div");
    const bar = document.createElement("i");
    const value = document.createElement("b");
    row.className = "criterion-row";
    name.textContent = label;
    track.className = "criterion-track";
    bar.style.width = `${score}%`;
    value.textContent = score;
    track.append(bar);
    row.append(name, track, value);
    criteriaList.append(row);
  });

  improvementList.replaceChildren();
  analysis.improvements.forEach(suggestion => {
    const item = document.createElement("li");
    item.textContent = suggestion;
    improvementList.append(item);
  });
  improvedSlogan.textContent = analysis.improved;
  improvedSlogan.dataset.value = analysis.improved;
  evaluationEmpty.hidden = true;
  evaluationContent.hidden = false;
});

copyImprovedButton.addEventListener("click", async () => {
  if (await copyText(improvedSlogan.dataset.value || "")) showToast("Geliştirilmiş slogan kopyalandı");
});

hashtagForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!hashtagForm.reportValidity()) return;

  const content = hashtagContent.value.toLowerCase();
  const platform = hashtagPlatform.value;
  const topicTags = Object.entries(topicHashtags)
    .filter(([topic]) => content.includes(topic))
    .flatMap(([, tags]) => tags);
  const words = content
    .replace(/[^a-zğüşıöç0-9\s]/g, " ")
    .split(/\s+/)
    .filter(word => word.length > 4)
    .map(normalize)
    .filter(Boolean);
  const contentTags = [...new Set(words)].slice(0, 4).map(word => `#${word}`);
  const tags = [...new Set([
    ...topicTags,
    ...contentTags,
    ...platformHashtags[platform]
  ])].slice(0, 12);

  hashtagList.replaceChildren();
  tags.forEach(tag => {
    const chip = document.createElement("span");
    const copyButton = document.createElement("button");
    chip.className = "hashtag-chip";
    chip.append(document.createTextNode(tag));
    copyButton.type = "button";
    copyButton.textContent = "Kopyala";
    copyButton.addEventListener("click", async () => {
      if (await copyText(tag)) showToast(`${tag} kopyalandı`);
    });
    chip.append(copyButton);
    hashtagList.append(chip);
  });

  hashtagEmpty.hidden = true;
  hashtagList.hidden = false;
  copyHashtagsButton.disabled = false;
  copyHashtagsButton.dataset.tags = tags.join(" ");
});

copyHashtagsButton.addEventListener("click", async () => {
  if (await copyText(copyHashtagsButton.dataset.tags || "")) showToast("Tüm hashtagler kopyalandı");
});

document.querySelector("#regenerate").addEventListener("click", () => {
  generationIndex += 1;
  createResult();
});

document.querySelectorAll("[data-copy]").forEach(button => {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy === "caption"
      ? currentResult.caption
      : currentResult.hashtags.join(" ");
    if (await copyText(value)) {
      showToast(button.dataset.copy === "caption" ? "Metin kopyalandı" : "Hashtagler kopyalandı");
    }
  });
});

copyAllButton.addEventListener("click", async () => {
  if (!currentResult) return;
  const all = `${currentResult.title}\n\n${currentResult.caption}\n\n${currentResult.hashtags.join(" ")}`;
  if (await copyText(all)) showToast("Tüm içerik kopyalandı");
});

document.querySelectorAll(".format-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelector("#content-type").value = card.dataset.format;
    document.querySelector("#studio").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelector("#show-all").addEventListener("click", () => {
  document.querySelector("#content-type").focus();
  showToast("İçerik türünü seçin");
});

document.querySelector(".menu-button").addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("mobile-open");
});

calendarForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!calendarForm.reportValidity()) return;
  appState.schedule.push({
    id: String(Date.now()),
    title: scheduleTitle.value.trim(),
    date: scheduleDate.value,
    platform: schedulePlatform.value
  });
  saveStorage();
  renderSchedule();
  calendarForm.reset();
  scheduleDate.min = new Date().toISOString().slice(0, 10);
  showToast("İçerik takvime eklendi");
});

scheduleList.addEventListener("click", event => {
  const button = event.target.closest("button[data-action='remove']");
  if (!button) return;
  appState.schedule = appState.schedule.filter(item => item.id !== button.dataset.value);
  saveStorage();
  renderSchedule();
  showToast("Plan kaldırıldı");
});

document.querySelectorAll(".nav-item").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    document.querySelector(".sidebar").classList.remove("mobile-open");
  });
});

function syncActiveNavigation() {
  const hash = window.location.hash || "#studio";
  document.querySelectorAll(".nav-item").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === hash);
  });
}

window.addEventListener("hashchange", syncActiveNavigation);

document.querySelector(".icon-button").addEventListener("click", () => {
  showToast("Yeni bildirim yok");
});

document.querySelector(".upgrade").addEventListener("click", () => {
  showToast("Pro plan yakında");
});

contactForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const name = document.querySelector("#contact-name").value.trim();
  const email = document.querySelector("#contact-email").value.trim();
  const message = document.querySelector("#contact-message").value.trim();
  const subject = encodeURIComponent(`İçerikLab AI - ${name}`);
  const body = encodeURIComponent(`${message}\n\nGönderen: ${name}\nE-posta: ${email}`);
  window.location.href = `mailto:hello@iceriklab.ai?subject=${subject}&body=${body}`;
  showToast("E-posta uygulaması açılıyor");
  contactForm.reset();
});

readStorage();
renderSavedContent();
renderSchedule();
updateMetrics();
scheduleDate.min = new Date().toISOString().slice(0, 10);
syncActiveNavigation();
