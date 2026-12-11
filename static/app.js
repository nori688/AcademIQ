/* AcademIQ — клиентская логика. Без сборки и без внешних библиотек. */

const I18N = {
  ru: {
    subtitle: "Прогноз успеваемости студентов по открытым данным",
    helpBtn: "Как это работает",
    studentsTitle: "Студенты",
    studentsHint: "Нажмите на строку — откроется карточка: прогноз, его причины и сценарий «что если».",
    kpiStudents: "Студентов в датасете",
    kpiStudentsSub: "две школы, два предмета",
    kpiAvg: "Средний прогноз",
    kpiAvgSub: "из 100 возможных баллов",
    kpiRisk: "Требуют внимания",
    kpiRiskSub: "прогноз ниже 70 из 100",
    kpiError: "Ошибка модели",
    kpiErrorSub: "в среднем на столько баллов ошибается",
    all: "Все",
    low: "Стабильно",
    mid: "Зона риска",
    high: "Высокий риск",
    search: "Поиск по имени…",
    allGroups: "Все группы",
    colName: "Студент",
    colGroup: "Группа",
    colAbs: "Пропуски",
    colG2: "2-й рубеж",
    colPred: "Прогноз",
    colActual: "Факт",
    colRisk: "Риск",
    empty: "Ничего не найдено",
    foot: "Данные: открытый датасет UCI «Student Performance» (1044 студента). Имена вымышлены. Прогноз — вспомогательный сигнал для куратора, а не приговор студенту.",
    predicted: "Прогнозный балл",
    actual: "Факт",
    interval: "Возможный диапазон",
    historyTitle: "Оценки за семестр",
    historyNote: "G1 и G2 — рубежные контроли, «итог» — итоговая оценка. Её и предсказывает модель.",
    whatif: "Сценарий «что если»",
    whatifNote: "Двигайте ползунки — модель пересчитает прогноз сразу.",
    factors: "Что повлияло на прогноз",
    factorsNote: "Полоса показывает, на сколько баллов признак сдвигает прогноз относительно «среднего» студента.",
    recs: "Рекомендации куратору",
    profile: "Профиль студента",
    close: "Закрыть",
    was: "было",
    yes: "да",
    no: "нет",
    helpTitle: "Как это работает",
    h1: "Что делает система",
    p1: "Берёт данные студента за семестр — оценки за рубежные контроли, пропуски, время на учёбу — и предсказывает итоговый балл по 100-балльной шкале. Потом делит студентов на зоны риска и объясняет, что именно повлияло на прогноз.",
    h2: "Откуда данные",
    p2: "Открытый датасет UCI «Student Performance» (P. Cortez и A. Silva, 2008): 1044 студента из двух школ Португалии, математика и португальский язык. Имена в интерфейсе вымышлены — в датасете их нет, есть только оценки и анкета.",
    h3: "Как считается прогноз",
    p3: "Модель машинного обучения (градиентный бустинг) обучена на 80% данных и проверена на остальных 20%, которые она не видела. Используются 17 признаков: две текущие оценки, пропуски, время на учёбу, прошлые несдачи, привычки, поддержка семьи и школы.",
    h4: "Что значат цифры",
    p4: "Все метрики посчитаны на тех 20% студентов, которых модель не видела при обучении.",
    thMetric: "Метрика",
    thValue: "Значение",
    thMeaning: "Что это значит по-человечески",
    m1: "Средняя ошибка (MAE)",
    m1v: "среднее отклонение прогноза от реального балла",
    m2: "Точность в пределах 10 баллов",
    m2v: "столько прогнозов ошиблись меньше чем на 10 баллов из 100",
    m3: "R² (коэффициент детерминации)",
    m3v: "какую долю разброса оценок объясняет модель; 1.0 — идеал",
    m4: "Бейзлайн «всем среднее»",
    m4v: "ошибка, если никого не анализировать и всем ставить средний балл",
    h5: "Зоны риска",
    z1: "— прогноз 70 и выше, студент успевает",
    z2: "— прогноз от 50 до 69, стоит присмотреться",
    z3: "— прогноз ниже 50, нужна помощь",
    h6: "Чего система не делает",
    n1: "Не заменяет преподавателя: это подсказка, кому уделить внимание.",
    n2: "Не использует пол, адрес и образование родителей — чтобы не дискриминировать студентов.",
    n3: "Не даёт точный балл: прогноз всегда с погрешностью, поэтому показан диапазон.",
    rec_absences: "Пропущено занятий: {n} — обсудить причины с куратором.",
    rec_failures: "Несданных предметов в прошлом: {n} — составить план пересдачи.",
    rec_g2_low: "Низкий балл за 2-й рубеж — предложить консультацию по предмету.",
    rec_studytime: "Меньше 2 часов подготовки в неделю — помочь с расписанием.",
    rec_lifestyle: "Много времени вне учёбы — проверить баланс нагрузки.",
    rec_ok: "Показатели в норме — поддерживать текущий темп.",
    hint_g1: "Результат первой контрольной в 100-балльной шкале.",
    hint_g2: "Результат второй контрольной.",
    hint_absences: "Сколько занятий пропущено за семестр.",
    hint_studytime: "1 — меньше 2 ч в неделю, 4 — больше 10 ч.",
    hint_failures: "Сколько предметов не сдано ранее.",
    hint_goout: "1 — почти не выходит из дома, 5 — каждый день.",
    hint_walc: "1 — почти не употребляет алкоголь, 5 — очень часто.",
    label_g1: "Оценка за 1-й рубеж",
    label_g2: "Оценка за 2-й рубеж",
    label_absences: "Пропущено занятий",
    label_studytime: "Время на учёбу (1–4)",
    label_failures: "Несданных предметов",
    label_goout: "Встречи с друзьями (1–5)",
    label_walc: "Алкоголь в выходные (1–5)",
    label_dalc: "Алкоголь в будни (1–5)",
    label_health: "Здоровье (1–5)",
    label_freetime: "Свободное время (1–5)",
    label_traveltime: "Дорога до школы (1–4)",
    label_schoolsup: "Доп. занятия в школе",
    label_famsup: "Поддержка семьи",
    label_paid: "Платные занятия",
    label_activities: "Внеучебные секции",
    label_higher: "Хочет в вуз",
    label_internet: "Интернет дома",
    course_mat: "Математика",
    course_por: "Португальский язык",
  },
  kk: {
    subtitle: "Ашық деректер негізінде студенттердің үлгерімін болжау",
    helpBtn: "Бұл қалай жұмыс істейді",
    studentsTitle: "Студенттер",
    studentsHint: "Жолды басыңыз — болжам, оның себептері және «егер…» сценарийі бар карточка ашылады.",
    kpiStudents: "Деректер қорындағы студенттер",
    kpiStudentsSub: "екі мектеп, екі пән",
    kpiAvg: "Орташа болжам",
    kpiAvgSub: "100 балдан",
    kpiRisk: "Назар аударуды қажет етеді",
    kpiRiskSub: "болжам 100-ден 70-тен төмен",
    kpiError: "Модель қатесі",
    kpiErrorSub: "модель орташа осынша балға қателеседі",
    all: "Барлығы",
    low: "Тұрақты",
    mid: "Тәуекел аймағы",
    high: "Жоғары тәуекел",
    search: "Аты-жөні бойынша іздеу…",
    allGroups: "Барлық топтар",
    colName: "Студент",
    colGroup: "Топ",
    colAbs: "Қатыспау",
    colG2: "2-ші аралық",
    colPred: "Болжам",
    colActual: "Нақты",
    colRisk: "Тәуекел",
    empty: "Ештеңе табылмады",
    foot: "Деректер: UCI «Student Performance» ашық жинағы (1044 студент). Есімдер ойдан құрастырылған. Болжам — кураторға қосымша сигнал, студентке үкім емес.",
    predicted: "Болжамды балл",
    actual: "Нақты",
    interval: "Мүмкін диапазон",
    historyTitle: "Семестр бағалары",
    historyNote: "G1 және G2 — аралық бақылаулар, «қорытынды» — қорытынды баға. Модель соны болжайды.",
    whatif: "«Егер…» сценарийі",
    whatifNote: "Жүгірткілерді жылжытыңыз — модель болжамды бірден қайта есептейді.",
    factors: "Болжамға не әсер етті",
    factorsNote: "Жолақ «орташа» студентке қарағанда белгінің болжамды қанша балға жылжытатынын көрсетеді.",
    recs: "Кураторға ұсыныстар",
    profile: "Студент профилі",
    close: "Жабу",
    was: "бұрын",
    yes: "иә",
    no: "жоқ",
    helpTitle: "Бұл қалай жұмыс істейді",
    h1: "Жүйе не істейді",
    p1: "Студенттің семестрлік деректерін — аралық бақылау бағаларын, қатыспауды, оқуға жұмсалған уақытты — алып, қорытынды балды 100 балдық шкаламен болжайды. Сосын студенттерді тәуекел аймақтарына бөліп, болжамға не әсер еткенін түсіндіреді.",
    h2: "Деректер қайдан",
    p2: "UCI «Student Performance» ашық жинағы (P. Cortez және A. Silva, 2008): Португалияның екі мектебінен 1044 студент, математика және португал тілі. Интерфейстегі есімдер ойдан құрастырылған — жинақта олар жоқ, тек бағалар мен сауалнама бар.",
    h3: "Болжам қалай есептеледі",
    p3: "Машиналық оқыту моделі (градиентті бустинг) деректердің 80%-ында оқытылып, көрмеген қалған 20%-ында тексерілді. 17 белгі қолданылады: екі ағымдағы баға, қатыспау, оқу уақыты, бұрынғы тапсырылмаған пәндер, әдеттер, отбасы мен мектеп қолдауы.",
    h4: "Сандар нені білдіреді",
    p4: "Барлық метрикалар модель оқыту кезінде көрмеген 20% студентте есептелген.",
    thMetric: "Метрика",
    thValue: "Мәні",
    thMeaning: "Қарапайым тілмен",
    m1: "Орташа қате (MAE)",
    m1v: "болжамның нақты балдан орташа ауытқуы",
    m2: "10 бал шегіндегі дәлдік",
    m2v: "сонша болжам 100 балдан 10 балдан аз қателесті",
    m3: "R² (детерминация коэффициенті)",
    m3v: "модель бағалар айырмашылығының қанша бөлігін түсіндіреді; 1.0 — мінсіз",
    m4: "«Барлығына орташа» бейзлайн",
    m4v: "ешкімді талдамай, барлығына орташа бал қойса, қате осындай болар еді",
    h5: "Тәуекел аймақтары",
    z1: "— болжам 70 және одан жоғары, студент үлгереді",
    z2: "— болжам 50-ден 69-ға дейін, назар салу керек",
    z3: "— болжам 50-ден төмен, көмек қажет",
    h6: "Жүйе не істемейді",
    n1: "Оқытушыны алмастырмайды: бұл — кімге назар аудару керектігі туралы кеңес.",
    n2: "Жыныс, мекенжай және ата-ана білімін қолданбайды — студенттерді кемсітпеу үшін.",
    n3: "Нақты балды бермейді: болжамда әрдайым қателік бар, сондықтан диапазон көрсетіледі.",
    rec_absences: "Қатыспаған сабақ: {n} — куратормен себебін талқылау.",
    rec_failures: "Бұрын тапсырылмаған пән: {n} — қайта тапсыру жоспарын жасау.",
    rec_g2_low: "2-ші аралық бақылау балы төмен — пән бойынша консультация.",
    rec_studytime: "Аптасына 2 сағаттан аз дайындық — кестемен көмектесу.",
    rec_lifestyle: "Оқудан тыс уақыт көп — жүктеме теңгерімін тексеру.",
    rec_ok: "Көрсеткіштер қалыпты — қарқынды сақтау.",
    hint_g1: "Бірінші бақылау нәтижесі, 100 балдық шкалада.",
    hint_g2: "Екінші бақылау нәтижесі.",
    hint_absences: "Семестрде қанша сабақ қатыспаған.",
    hint_studytime: "1 — аптасына 2 сағаттан аз, 4 — 10 сағаттан көп.",
    hint_failures: "Бұрын қанша пән тапсырылмаған.",
    hint_goout: "1 — үйден шықпайды, 5 — күн сайын.",
    hint_walc: "1 — ішпейді, 5 — өте жиі.",
    label_g1: "1-ші аралық бағасы",
    label_g2: "2-ші аралық бағасы",
    label_absences: "Қатыспаған сабақтар",
    label_studytime: "Оқуға жұмсалатын уақыт (1–4)",
    label_failures: "Тапсырылмаған пәндер",
    label_goout: "Достармен кездесу (1–5)",
    label_walc: "Демалыс күні алкоголь (1–5)",
    label_dalc: "Жұмыс күні алкоголь (1–5)",
    label_health: "Денсаулық (1–5)",
    label_freetime: "Бос уақыт (1–5)",
    label_traveltime: "Мектепке жол (1–4)",
    label_schoolsup: "Мектептегі қосымша сабақ",
    label_famsup: "Отбасы қолдауы",
    label_paid: "Ақылы сабақтар",
    label_activities: "Сыныптан тыс үйірмелер",
    label_higher: "ЖОО-ға түсуге ниетті",
    label_internet: "Үйде интернет",
    course_mat: "Математика",
    course_por: "Португал тілі",
  },
};

const SLIDERS = [
  { key: "g1", min: 0, max: 100, step: 1, unit: "" },
  { key: "g2", min: 0, max: 100, step: 1, unit: "" },
  { key: "absences", min: 0, max: 40, step: 1, unit: "" },
  { key: "studytime", min: 1, max: 4, step: 1, unit: "" },
  { key: "failures", min: 0, max: 3, step: 1, unit: "" },
  { key: "goout", min: 1, max: 5, step: 1, unit: "" },
  { key: "walc", min: 1, max: 5, step: 1, unit: "" },
];

const PROFILE = ["dalc", "health", "freetime", "traveltime"];
const BINARIES = ["schoolsup", "famsup", "paid", "activities", "higher", "internet"];

const state = {
  lang: localStorage.getItem("academiq-lang") || "ru",
  overview: null,
  model: null,
  students: [],
  group: "",
  risk: "",
  q: "",
  detail: null,
  timer: null,
};

const langParam = new URLSearchParams(location.search).get("lang");
if (langParam === "kk" || langParam === "ru") state.lang = langParam;

const $ = (sel) => document.querySelector(sel);
const t = (key) => I18N[state.lang][key] ?? key;

function fmt(value, digits = 1) {
  const n = Number(value);
  if (Math.abs(n) < 0.5 * 10 ** -digits) return "0";
  return n.toFixed(digits).replace(/\.0+$/, "");
}
const whole = (value) => String(Math.round(Number(value)));

function groupLabel(group) {
  const [school, course] = String(group).split(" · ");
  const key = course === "Математика" ? "course_mat" : "course_por";
  return `${school} · ${t(key)}`;
}
const int = (value) => Number(value).toLocaleString("ru-RU");

async function api(path, options) {
  const response = await fetch(path, options);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.json();
}

/* ------------------------------------------------------------------ шапка и KPI */

function renderStatic() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  $("#search").placeholder = t("search");
  $("#langBtn").textContent = state.lang === "ru" ? "ҚАЗ" : "РУС";
  $("#footNote").textContent = t("foot");

  const m = state.model.metrics.best;
  $("#modelBadge").textContent = `${state.model.name} · MAE ${m.mae} · R² ${m.r2}`;
}

function renderKpis() {
  const o = state.overview;
  const attention = o.risk.mid + o.risk.high;
  const cards = [
    { label: t("kpiStudents"), value: int(o.students), sub: t("kpiStudentsSub") },
    { label: t("kpiAvg"), value: fmt(o.average_prediction), sub: t("kpiAvgSub") },
    { label: t("kpiRisk"), value: int(attention), sub: `${t("kpiRiskSub")} · ${Math.round((attention / o.students) * 100)}%`, danger: true },
    { label: t("kpiError"), value: fmt(o.mae, 1), sub: t("kpiErrorSub") },
  ];
  $("#kpis").innerHTML = cards
    .map(
      (c) => `<div class="kpi ${c.danger ? "danger" : ""}">
        <div class="label">${c.label}</div>
        <div class="value">${c.value}</div>
        <div class="sub">${c.sub}</div>
      </div>`
    )
    .join("");
}

function renderRisk() {
  const o = state.overview;
  const r = o.risk;
  const total = Math.max(1, r.low + r.mid + r.high);
  const pct = (n) => (n / total) * 100;
  $("#riskbar").innerHTML = ["low", "mid", "high"]
    .map((k) => `<span class="${k}" style="width:${pct(r[k])}%"></span>`)
    .join("");

  const labels = {
    low: `${t("low")} (70+)`,
    mid: `${t("mid")} (50–69)`,
    high: `${t("high")} (<50)`,
  };
  $("#risklegend").innerHTML = ["low", "mid", "high"]
    .map((k) => `<span><i class="dot ${k}"></i>${labels[k]} — <b>${int(r[k])}</b></span>`)
    .join("");
}

function renderFilters() {
  $("#groupFilter").innerHTML =
    `<option value="">${t("allGroups")}</option>` +
    state.overview.groups
      .map((g) => `<option value="${g}">${groupLabel(g)}</option>`)
      .join("");
  $("#groupFilter").value = state.group;

  const options = [["", t("all")], ["high", t("high")], ["mid", t("mid")], ["low", t("low")]];
  $("#chips").innerHTML = options
    .map(([value, label]) =>
      `<button class="chip ${state.risk === value ? "active" : ""}" data-risk="${value}">${label}</button>`)
    .join("");
}

/* ------------------------------------------------------------------ таблица */

function renderTable() {
  const cols = ["colName", "colGroup", "colAbs", "colG2", "colPred", "colActual", "colRisk"];
  $("#tableHead").innerHTML = cols.map((c) => `<th>${t(c)}</th>`).join("");

  const rows = state.students;
  $("#empty").hidden = rows.length > 0;
  $("#empty").textContent = t("empty");

  $("#tableBody").innerHTML = rows
    .map(
      (s) => `<tr data-id="${s.id}">
        <td class="name">${s.name}</td>
        <td class="group">${groupLabel(s.group)}</td>
        <td class="num">${whole(s.absences)}</td>
        <td class="num">${whole(s.g2)}</td>
        <td class="num"><span class="score ${s.risk}">${fmt(s.prediction)}</span></td>
        <td class="num" style="color:#6c7484">${whole(s.actual)}</td>
        <td><span class="pill ${s.risk}">${t(s.risk)}</span></td>
      </tr>`
    )
    .join("");
}

/* ------------------------------------------------------------------ карточка */

function historyBars(history, risk) {
  const colors = { "G1": "#a5b4fc", "G2": "#6366f1", "итог": null };
  const riskColor = { low: "#22c55e", mid: "#f59e0b", high: "#ef4444" }[risk];
  return history
    .map((h) => {
      const color = h.label === "итог" ? riskColor : colors[h.label];
      const height = Math.max(3, Math.round(h.score * 0.92));
      const key = h.label === "итог" ? "g3" : h.label.toLowerCase();
      return `<div class="hbar" data-bar="${key}">
        <span class="hv">${whole(h.score)}</span>
        <div class="track"><div class="fill" style="height:${height}px;background:${color}"></div></div>
        <span class="hl">${h.label === "итог" ? (state.lang === "ru" ? "итог" : "қорытынды") : h.label}</span>
      </div>`;
    })
    .join("");
}

function contributionsHtml(items) {
  const meaningful = items.filter((i) => Math.abs(i.delta) >= 0.05);
  const top = (meaningful.length ? meaningful : items).slice(0, 6);
  const max = Math.max(1, ...top.map((i) => Math.abs(i.delta)));
  return top
    .map((item) => {
      const positive = item.delta >= 0;
      const width = (Math.abs(item.delta) / max) * 50;
      const style = positive ? `left:50%;width:${width}%` : `right:50%;width:${width}%`;
      return `<div class="contrib-row">
        <div class="bar-track">
          <span class="bar ${positive ? "pos" : "neg"}" style="${style}"></span>
          <span class="name">${t("label_" + item.key) || item.label}</span>
        </div>
        <div class="val ${positive ? "pos" : "neg"}">${positive ? "+" : "−"}${fmt(Math.abs(item.delta))}</div>
      </div>`;
    })
    .join("");
}

function recommendationText(rec) {
  const text = t("rec_" + rec.code) || t("rec_ok");
  return rec.value !== null && rec.value !== undefined ? text.replace("{n}", whole(rec.value)) : text;
}

function renderDrawer(d) {
  const sliders = SLIDERS.map((s) => {
    const raw = Math.round(d.features[s.key]);
    return `<div class="control">
      <label><span>${t("label_" + s.key)}</span><b id="v-${s.key}">${raw}</b></label>
      <div class="sh">${t("hint_" + s.key)}</div>
      <input type="range" id="s-${s.key}" data-key="${s.key}"
             min="${s.min}" max="${s.max}" step="${s.step}" value="${raw}">
    </div>`;
  }).join("");

  const profile = PROFILE.map(
    (key) => `<span>${t("label_" + key)}: <b>${whole(d.features[key])}</b></span>`
  ).join("");

  const binaries = BINARIES.map((key) => {
    const on = d.features[key] > 0.5;
    return `<span class="${on ? "" : "no"}">${t("label_" + key)}: <b>${on ? t("yes") : t("no")}</b></span>`;
  }).join("");

  const recs = d.recommendations
    .map((r) => `<li class="${r.severity}">${recommendationText(r)}</li>`)
    .join("");

  $("#drawer").innerHTML = `
    <div class="drawer-head">
      <div>
        <h2>${d.name}</h2>
        <div class="sub">${groupLabel(d.group)} · ID ${d.id}</div>
      </div>
      <button class="close" id="closeDrawer" aria-label="${t("close")}">✕</button>
    </div>

    <div class="hero">
      <div class="hero-top">
        <div>
          <div class="cap">${t("predicted")}</div>
          <div class="big" id="heroScore">${fmt(d.prediction)}</div>
          <div class="range" id="heroRange">${t("interval")}: ${fmt(d.interval[0])}–${fmt(d.interval[1])}</div>
        </div>
        <div class="fact">
          <div><span class="pill ${d.risk}" id="heroPill">${t(d.risk)}</span></div>
          <div class="fact-label">${t("actual")}</div>
          <b>${whole(d.actual)}</b>
        </div>
      </div>
      <div class="range" id="heroDelta"></div>
    </div>

    <div class="section-title">${t("historyTitle")}</div>
    <div class="section-note">${t("historyNote")}</div>
    <div class="history">${historyBars(d.history, d.risk)}</div>

    <div class="section-title">${t("whatif")}</div>
    <div class="section-note">${t("whatifNote")}</div>
    <div id="sliders">${sliders}</div>

    <div class="section-title">${t("factors")}</div>
    <div class="section-note">${t("factorsNote")}</div>
    <div id="contrib">${contributionsHtml(d.contributions)}</div>

    <div class="section-title">${t("recs")}</div>
    <ul class="recs">${recs}</ul>

    <div class="section-title">${t("profile")}</div>
    <div class="meta">${profile}${binaries}</div>
  `;

  $("#closeDrawer").onclick = closeDrawer;
  document.querySelectorAll('#drawer input[type="range"]').forEach((input) => {
    input.oninput = () => {
      $("#v-" + input.dataset.key).textContent = input.value;
      syncHistory(input.dataset.key, Number(input.value));
      scheduleWhatIf();
    };
  });
}

// при движении ползунков столбики G1/G2 перерисовываются под сценарий
function syncHistory(key, value) {
  if (key !== "g1" && key !== "g2") return;
  const bar = document.querySelector(`.hbar[data-bar="${key}"]`);
  if (!bar) return;
  bar.querySelector(".fill").style.height = Math.max(3, Math.round(value * 0.92)) + "px";
  bar.querySelector(".hv").textContent = value;
}

function updatePrediction(result) {
  const hero = $("#heroScore");
  if (!hero) return;
  hero.textContent = fmt(result.prediction);

  const pill = $("#heroPill");
  pill.className = `pill ${result.risk}`;
  pill.textContent = t(result.risk);

  $("#heroRange").textContent = `${t("interval")}: ${fmt(result.interval[0])}–${fmt(result.interval[1])}`;

  const diff = result.prediction - result.base_prediction;
  const delta = $("#heroDelta");
  if (Math.abs(diff) < 0.05) {
    delta.textContent = "";
  } else {
    const sign = diff > 0 ? "+" : "−";
    delta.textContent = `${t("was")} ${fmt(result.base_prediction)} → ${fmt(result.prediction)} (${sign}${fmt(Math.abs(diff))})`;
  }

  $("#contrib").innerHTML = contributionsHtml(result.contributions);
}

/* ------------------------------------------------------------------ данные */

async function loadStudents() {
  const params = new URLSearchParams();
  if (state.group) params.set("group", state.group);
  if (state.risk) params.set("risk", state.risk);
  if (state.q) params.set("q", state.q);
  const data = await api(`/api/students?${params}`);
  state.students = data.items;
  renderTable();
}

async function openStudent(id) {
  try {
    const detail = await api(`/api/students/${id}`);
    state.detail = detail;
    renderDrawer(detail);
    $("#backdrop").hidden = false;
    $("#drawer").classList.add("open");
    $("#drawer").setAttribute("aria-hidden", "false");
  } catch (error) {
    console.error(error);
  }
}

function closeDrawer() {
  $("#drawer").classList.remove("open");
  $("#drawer").setAttribute("aria-hidden", "true");
  $("#backdrop").hidden = true;
  state.detail = null;
}

function scheduleWhatIf() {
  clearTimeout(state.timer);
  state.timer = setTimeout(runWhatIf, 200);
}

async function runWhatIf() {
  if (!state.detail) return;
  const body = { student_id: state.detail.id };
  SLIDERS.forEach((s) => {
    const input = document.getElementById("s-" + s.key);
    if (input) body[s.key] = Number(input.value);
  });
  try {
    const result = await api("/api/whatif", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    updatePrediction(result);
  } catch (error) {
    console.error(error);
  }
}

/* ------------------------------------------------------------------ справка */

function renderHelp() {
  const o = state.overview;
  const m = state.model.metrics;
  $("#helpTitle").textContent = t("helpTitle");
  $("#helpBody").innerHTML = `
    <h3>${t("h1")}</h3>
    <p>${t("p1")}</p>

    <h3>${t("h2")}</h3>
    <p>${t("p2")}</p>

    <h3>${t("h3")}</h3>
    <p>${t("p3")}</p>

    <h3>${t("h4")}</h3>
    <p>${t("p4")}</p>
    <table>
      <tr><th>${t("thMetric")}</th><th>${t("thValue")}</th><th>${t("thMeaning")}</th></tr>
      <tr><td>${t("m1")}</td><td class="n">${fmt(m.best.mae)}</td><td>${t("m1v")}</td></tr>
      <tr><td>${t("m2")}</td><td class="n">${Math.round(m.best.within10 * 100)}%</td><td>${t("m2v")}</td></tr>
      <tr><td>${t("m3")}</td><td class="n">${m.best.r2}</td><td>${t("m3v")}</td></tr>
      <tr><td>${t("m4")}</td><td class="n">${fmt(m.baseline_mae)}</td><td>${t("m4v")}</td></tr>
    </table>

    <h3>${t("h5")}</h3>
    <ul>
      <li><i class="dot low"></i>${t("low")} ${t("z1")}</li>
      <li><i class="dot mid"></i>${t("mid")} ${t("z2")}</li>
      <li><i class="dot high"></i>${t("high")} ${t("z3")}</li>
    </ul>

    <h3>${t("h6")}</h3>
    <ul>
      <li>${t("n1")}</li>
      <li>${t("n2")}</li>
      <li>${t("n3")}</li>
    </ul>
  `;
  $("#modal").hidden = false;
}

/* ------------------------------------------------------------------ события */

$("#helpBtn").onclick = renderHelp;
$("#closeModal").onclick = () => { $("#modal").hidden = true; };
$("#modal").onclick = (event) => {
  if (event.target.id === "modal") $("#modal").hidden = true;
};

$("#langBtn").onclick = () => {
  state.lang = state.lang === "ru" ? "kk" : "ru";
  localStorage.setItem("academiq-lang", state.lang);
  renderStatic();
  renderKpis();
  renderRisk();
  renderFilters();
  renderTable();
  if (state.detail) renderDrawer(state.detail);
  if (!$("#modal").hidden) renderHelp();
};

$("#groupFilter").onchange = (event) => {
  state.group = event.target.value;
  loadStudents();
};

$("#chips").onclick = (event) => {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  state.risk = chip.dataset.risk;
  renderFilters();
  loadStudents();
};

let searchTimer = null;
$("#search").oninput = (event) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.q = event.target.value.trim();
    loadStudents();
  }, 220);
};

$("#tableBody").onclick = (event) => {
  const row = event.target.closest("tr[data-id]");
  if (row) openStudent(row.dataset.id);
};

$("#backdrop").onclick = closeDrawer;
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!$("#modal").hidden) $("#modal").hidden = true;
  else if (state.detail) closeDrawer();
});

/* ------------------------------------------------------------------ старт */

(async function boot() {
  try {
    const [model, overview] = await Promise.all([api("/api/model"), api("/api/overview")]);
    state.model = model;
    state.overview = overview;
    renderStatic();
    renderKpis();
    renderRisk();
    renderFilters();
    await loadStudents();

    const deepLink = location.hash.replace("#", "");
    if (/^S\d+$/.test(deepLink)) openStudent(deepLink);
    else if (deepLink === "help") renderHelp();
  } catch (error) {
    console.error(error);
    $("#modelBadge").textContent = "API недоступен";
  }
})();
