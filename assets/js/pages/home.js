/* pages/home —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage } = __M["page"];
  const { icon } = __M["icons"];
  const { bodyMapMarkup, bindBodyMap } = __M["components/body-map"];
  const { wuxingDiagramMarkup, bindWuxingDiagram } = __M["components/wuxing-diagram"];
  const { exerciseCardMarkup } = __M["components/cards"];
  const { wuxingPhotoMarkup, wuxingCardsMarkup } = __M["components/culture-media"];
  const { attr, esc } = __M["ui"];
  const { articles, exercises, practiceVersions, regions, seasonTopics, wuxingElements, exerciseById, articleById, regionById, licenseLabel } = __M["data/index"];
  const { postureProfiles, postureById, fasciaMyths } = __M["data/posture"];
  const { bookmarkService } = __M["services/storage"];

/**
 * Home page.
 *
 * Seven blocks: hero, body explorer (01), practice preview (02), featured
 * reading (03), eastern movement (04), editorial basis (05), closing action.
 * The body map and the wuxing diagram keep their delegated hosts so repeated
 * paints never stack listeners.
 */

const DAILY_FLOW = [
  {
    index: "01",
    title: "先看两端",
    description: "酸的地方常常在出力，先被缩短的一侧不一定在同一处。用张力链看邻近区域。",
    href: "explore.html?posture=forward-head&mode=chain",
    link: "看张力链",
  },
  {
    index: "02",
    title: "按场景做",
    description: "教室里可以坐着做，走廊能用门框，回宿舍再把动作做完整。",
    href: "exercises.html",
    link: "浏览练习",
  },
  {
    index: "03",
    title: "练完再比",
    description: "开始前和结束后用同一个小动作感受一次。记录的是当下体感，不是疗效。",
    href: "progress.html",
    link: "查看记录",
  },
];

const SCENE_PICKS = [
  { id: "ex-neck-nod", scene: "教室静音", minutes: "约 3 分钟" },
  { id: "ex-doorway-chest", scene: "课间门框", minutes: "约 3 分钟" },
  { id: "ex-hip-hinge", scene: "宿舍基础", minutes: "约 8 分钟" },
];

const sectionHeading = ({ index, eyebrow, title, description, action }) => `
  <div class="section-heading">
    <div class="section-heading__main">
      ${index ? `<span class="section-heading__index">${esc(index)}</span>` : ""}
      ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ""}
      <h2>${esc(title)}</h2>
      ${description ? `<p>${esc(description)}</p>` : ""}
    </div>
    ${action ? `<div class="section-heading__action">${action}</div>` : ""}
  </div>`;

const inlineLink = (href, label, size = 14) =>
  `<a class="inline-link" href="${attr(href)}">${esc(label)}${icon("ArrowRight", size)}</a>`;

// ---------- hero ----------

function heroMarkup() {
  return `
    <section class="home-hero">
      <div class="container home-hero__grid">
        <div class="home-hero__copy">
          <p class="eyebrow">久坐学生 · 体态与筋膜</p>
          <h1 class="home-hero__title">看懂久坐体态，<br />用筋膜视角<span>温和活动。</span></h1>
          <p class="home-hero__lead">
            面向低头刷题、伏案看屏和久坐腰酸。先分清酸的一侧和更少活动的一侧，再用教室或宿舍里能做完的小动作打断它。
          </p>
          <div class="home-hero__actions">
            <a href="explore.html?posture=forward-head&mode=chain" class="btn btn--primary btn--lg">
              ${icon("Compass", 18)}从低头开始看
            </a>
            <a href="library.html?tab=myths" class="btn btn--secondary btn--lg">
              ${icon("ShieldAlert", 18)}筋膜枪与辟谣
            </a>
          </div>
          <div class="home-hero__facts" aria-label="站点内容规模">
            <span><strong>${postureProfiles.length}</strong> 类高频体态</span>
            <span><strong>${articles.length}</strong> 篇知识文章</span>
            <span><strong>${exercises.length}</strong> 个小练习</span>
          </div>
          <p class="home-hero__note">
            演示内容，待专业审核。不打体态分，不诊断，不承诺疗效。东方动养仍保留为延伸阅读。
          </p>
        </div>

        <aside class="hero-product" aria-label="内容结构概览">
          <div class="hero-product__head">
            <span class="hero-product__tag"><span class="live-dot" aria-hidden="true"></span>内容结构</span>
            <span class="mono">VOL. 01</span>
          </div>
          <p class="hero-product__title">先选一个你熟悉的坐姿。</p>
          <ul class="hero-product__rows">
            ${postureProfiles.map(
              (item, index) => `
              <li>
                <a href="explore.html?posture=${attr(item.id)}&mode=chain">
                  <span class="hero-product__num">${String(index + 1).padStart(2, "0")}</span>
                  <span class="hero-product__label">${esc(item.shortName)}</span>
                  <span class="hero-product__meta">${esc(item.scene)}</span>
                  ${icon("ArrowUpRight", 15)}
                </a>
              </li>`,
            ).join("")}
          </ul>
          <div class="hero-product__foot">
            <span>不打分，只描述相对位置</span>
            <span>点进去看张力链</span>
          </div>
        </aside>
      </div>
    </section>`;
}

// ---------- 01 body explorer ----------

function regionExplorerSection(regionId) {
  const region = regionById(regionId) ?? regions[0];
  const structureId = region.structureIds[0];
  const view = regionId === "chest-back" ? "front" : "back";

  return `
    <section class="section section--tight" id="body-explorer">
      <div class="container">
        ${sectionHeading({
          index: "01",
          eyebrow: "身体探索",
          title: "酸在这里，不一定先处理这里",
          description:
            "点一个学生场景，模型会同时标出常见酸痛侧和建议先放松的一侧。颜色是教学分组，不是体检结果。",
          action: inlineLink("explore.html", "进入完整探索"),
        })}
        <div class="region-board region-board--wide">
          <div class="region-board__stage">
            <div class="region-board__stage-head">
              <span class="mono">BODY / 01</span>
              <span class="region-board__live"><span class="live-dot" aria-hidden="true"></span>3D 肌肉模型</span>
            </div>
            <div class="region-board__stage-map" data-region-map>
              ${bodyMapMarkup({
                selectedRegionId: regionId,
                selectedStructureId: structureId,
                view,
                scale: 1.35,
                slot: "board",
              })}
            </div>
            <div class="region-board__stage-foot">
              <span data-region-name>${esc(region.name)}</span>
              <span class="mono" data-region-count>${region.structureIds.length} STRUCTURES</span>
            </div>
          </div>

          <div class="region-board__panel">
            <div class="region-board__panel-head">
              <span class="eyebrow">学生场景</span>
              <span class="mono">${postureProfiles.length} SCENES</span>
            </div>
            <div class="posture-picks" data-posture-list>
              ${postureProfiles
                .map(
                  (item) => `
                <button type="button" class="chip" data-posture="${attr(item.id)}" aria-pressed="false">
                  ${esc(item.shortName)}
                </button>`,
                )
                .join("")}
            </div>
            <p class="posture-picks__note" data-posture-note>点一个场景，或直接选择下面的部位。</p>
            <div class="region-board__panel-head">
              <span class="eyebrow">选择部位</span>
              <span class="mono">${regions.length} REGIONS</span>
            </div>
            <div class="region-board__list" data-region-list>
              ${regions
                .map(
                  (item) => `
                <button type="button" class="region-row${
                  item.id === regionId ? " is-active" : ""
                }" data-region="${attr(item.id)}" data-board-region="${attr(item.id)}"
                  aria-pressed="${item.id === regionId}">
                  <span class="region-row__swatch" style="background:${attr(item.color)}" aria-hidden="true"></span>
                  <span class="region-row__content">
                    <span class="region-row__title">
                      ${esc(item.name)}
                      <span class="region-row__count">${item.articleIds.length} 篇 / ${item.exerciseIds.length} 练</span>
                    </span>
                    <span class="region-row__summary">${esc(item.summary)}</span>
                  </span>
                  ${icon("ArrowUpRight", 16)}
                </button>`,
                )
                .join("")}
            </div>
            <div class="region-board__detail">
              <p class="region-board__summary" data-region-summary>${esc(region.summary)}</p>
              <p class="region-board__facts" data-region-facts>
                ${region.structureIds.length} 个结构 · ${region.articleIds.length} 篇知识 · ${region.exerciseIds.length} 个练习
              </p>
              <div class="region-board__cta">
                <p>当前选择：<strong data-region-current>${esc(region.name)}</strong></p>
                <a class="btn btn--primary" data-region-cta
                   href="explore.html?region=${attr(regionId)}&structure=${attr(structureId)}">
                  进入${esc(region.name)}的身体探索${icon("ArrowRight", 16)}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}

// ---------- 02 practice preview ----------

function flowStripMarkup() {
  return `
    <ol class="flow-strip" aria-label="从认识结构到记录感受的三步路径">
      ${DAILY_FLOW.map(
        (step) => `
        <li class="flow-strip__item">
          <a href="${attr(step.href)}">
            <span class="flow-strip__num">${esc(step.index)}</span>
            <span class="flow-strip__body">
              <strong>${esc(step.title)}</strong>
              <span>${esc(step.description)}</span>
            </span>
            ${icon("ArrowRight", 15)}
          </a>
        </li>`,
      ).join("")}
    </ol>`;
}

function previewSection() {
  const previews = ["ex-neck-nod", "ex-doorway-chest", "ex-hip-hinge"]
    .map((id) => exerciseById(id))
    .filter(Boolean);

  return `
    <section class="section section--tight" id="practice-preview">
      <div class="container">
        ${sectionHeading({
          index: "02",
          eyebrow: "练习预览",
          title: "先看姿势，再读动作",
          description:
            "整体姿势参考与文字步骤一起阅读。AI 生成图单独标识，逐步动作以对应说明为准。",
          action: inlineLink("exercises.html", "查看全部练习"),
        })}
        ${flowStripMarkup()}
        <ul class="scene-picks">
          ${SCENE_PICKS.map((item) => {
            const exercise = exerciseById(item.id);
            if (!exercise) return "";
            return `<li><a href="exercise.html?id=${attr(item.id)}"><strong>${esc(item.scene)}</strong><span>${esc(exercise.title)} · ${esc(item.minutes)}</span></a></li>`;
          }).join("")}
        </ul>
        <div class="exercise-grid" data-exercise-grid>
          ${previews
            .map((exercise) =>
              exerciseCardMarkup(exercise, bookmarkService.hasExercise(exercise.id)),
            )
            .join("")}
        </div>
      </div>
    </section>`;
}

// ---------- 03 featured ----------

function featuredSection() {
  const featured = articleById("art-sore-back-returns") ?? articles[0];
  const mythPreview = fasciaMyths.filter((item) => item.id === "rub-the-pain" || item.id === "roll-daily");
  const secondary = articles.filter((article) => article.id !== featured.id).slice(0, 2);

  return `
    <section class="section" id="featured-reading">
      <div class="container">
        ${sectionHeading({
          index: "03",
          eyebrow: "精选知识",
          title: "从一个具体问题开始读",
          description:
            "知识条目区分解剖事实、传统医学理论、作者观点与研究假设。没有核验的地方显示待补充，而不是编造页码。",
          action: inlineLink("library.html", "打开知识库"),
        })}
        <div class="featured-grid">
          <a class="featured-main" href="article.html?id=${attr(featured.id)}">
            <div class="featured-main__meta">
              <span class="mono">FEATURED / 01</span>
              <span>${esc(featured.type)}</span>
            </div>
            <h3>${esc(featured.title)}</h3>
            <p>${esc(featured.summary)}</p>
            <div class="featured-main__tags">
              ${featured.tags
                .slice(0, 3)
                .map((tag) => `<span class="tag">${esc(tag)}</span>`)
                .join("")}
            </div>
            ${
              featured.keyPoints?.length
                ? `<ul class="featured-main__points">${featured.keyPoints
                    .slice(0, 3)
                    .map((point) => `<li>${esc(point)}</li>`)
                    .join("")}</ul>`
                : ""
            }
            <div class="featured-main__foot">
              <span>${icon("Clock3", 14)}约 ${featured.readingMinutes} 分钟</span>
              <span><span class="source-status"><span class="source-status__dot" aria-hidden="true"></span>来源待核验</span></span>
              <span class="featured-main__arrow">阅读${icon("ArrowRight", 15)}</span>
            </div>
          </a>
          <div class="featured-list">
            ${secondary
              .map(
                (article, index) => `
              <a class="featured-item" href="article.html?id=${attr(article.id)}">
                <span class="featured-item__index">${String(index + 2).padStart(2, "0")}</span>
                <div>
                  <div class="featured-item__meta">
                    <span>${esc(article.type)}</span>
                    <span>${esc(article.regionIds.map((id) => regionById(id)?.name).join(" · "))}</span>
                  </div>
                  <h3>${esc(article.title)}</h3>
                  <p>${esc(article.summary)}</p>
                  <div class="featured-item__foot">
                    <span>约 ${article.readingMinutes} 分钟</span>${icon("ArrowUpRight", 16)}
                  </div>
                </div>
              </a>`,
              )
              .join("")}
            <div class="myth-preview">
              ${mythPreview
                .map(
                  (item) => `
                <a href="library.html?tab=myths">
                  <span>${esc(item.verdictLabel)}</span>
                  <strong>${esc(item.claim)}</strong>
                </a>`,
                )
                .join("")}
            </div>
            <div class="featured-list__note">
              <div class="demo-notice demo-notice--compact">
                ${icon("Info", 16)}
                <p>原型中的知识与练习均为<strong>演示内容，待专业审核</strong>。不用于诊断，也不承诺疗效。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}

// ---------- 04 eastern movement ----------

function wuxingSection(selectedId, relation, seasonOpen) {
  const wuxing = wuxingElements.find((element) => element.id === selectedId) ?? wuxingElements[0];

  return `
    <section class="section section--tight" id="wuxing">
      <div class="container">
        ${sectionHeading({
          index: "04",
          eyebrow: "延伸阅读",
          title: "东方动养，作为课余的节律线索",
          description:
            "五行、阴阳、导引和节气留在这里。它们帮助阅读传统语境，不参与体态判断。",
          action: inlineLink("culture.html", "打开东方动养"),
        })}
        ${wuxingCardsMarkup(wuxingElements)}
        <div class="home-wuxing">
          <div class="home-wuxing__figure">
            <div class="home-wuxing__toolbar" role="group" aria-label="切换显示的关系">
              <button type="button" data-wx-relation="generates" class="${
                relation === "generates" ? "is-active" : ""
              }" aria-pressed="${relation === "generates"}">相生</button>
              <button type="button" data-wx-relation="restrains" class="${
                relation === "restrains" ? "is-active" : ""
              }" aria-pressed="${relation === "restrains"}">相克</button>
            </div>
            <div class="home-wuxing__canvas" data-wx-figure>
              ${wuxingDiagramMarkup({ mode: "relation", relation, selectedId, idSuffix: "home" })}
            </div>
          </div>

          <div class="home-wuxing__panel" aria-live="polite" data-wx-panel>
            ${wuxingPanelMarkup(wuxing)}
          </div>
        </div>
        ${cultureTrioMarkup(seasonOpen)}
      </div>
    </section>`;
}

function wuxingPanelMarkup(wuxing) {
  return `
    <div class="home-wuxing__head">
      <span class="home-wuxing__swatch" aria-hidden="true" style="background:var(${attr(
        wuxing.uiAccent,
      )})"></span>
      <div>
        <p class="mono">当前主题</p>
        <h3>${esc(wuxing.name)} · ${esc(wuxing.editorialTheme)}</h3>
      </div>
    </div>
    <p class="home-wuxing__imagery">${esc(wuxing.imagery)}</p>
    <dl class="home-wuxing__facts">
      <div><dt>传统色类</dt><dd>${esc(wuxing.traditionalColorCategory)}</dd></div>
      <div><dt>传统方位</dt><dd>${esc(wuxing.direction)}</dd></div>
      <div><dt>时令</dt><dd>${esc(wuxing.seasonAssociations[0] ?? "——")}</dd></div>
    </dl>
    <p class="home-wuxing__note">
      色类与方位属传统配属；主题名称是编辑策划。本站不提供体质测试，也不根据出生信息判断脏腑强弱。
    </p>
    <div class="home-wuxing__actions">
      <a href="culture-wuxing.html?element=${attr(wuxing.id)}" class="btn btn--primary btn--sm">
        进入${esc(wuxing.name)}专题${icon("ArrowRight", 14)}
      </a>
      <a href="culture.html" class="btn btn--secondary btn--sm">全部文化专题</a>
    </div>`;
}

function cultureTrioMarkup(open) {
  return `
    <div class="culture-trio">
      <a class="culture-trio__card" href="culture-yinyang.html">
        <span class="culture-trio__icon" aria-hidden="true">${icon("Scale", 18)}</span>
        <p class="eyebrow">阴阳之间</p>
        <h3>先看关系，再看动作</h3>
        <p>用动与静、开与合三组生活示例理解相互关联，不把身体结构强行分阴阳。</p>
        <ul class="culture-trio__list" aria-label="阴阳对照的三组生活示例">
          <li><span>开 / 合</span><span>呼吸与伸展</span></li>
          <li><span>动 / 静</span><span>节奏与停留</span></li>
          <li><span>张 / 弛</span><span>用力与放松</span></li>
        </ul>
        <p class="culture-trio__note">每组对照配一个可以继续尝试的练习入口。</p>
        <span class="culture-trio__link">读阴阳专题${icon("ArrowRight", 14)}</span>
      </a>

      <a class="culture-trio__card" href="culture-daoyin.html">
        <span class="culture-trio__icon" aria-hidden="true">${icon("Feather", 18)}</span>
        <p class="eyebrow">传统导引</p>
        <h3>四个功法，四套版本信息</h3>
        <p>${practiceVersions.length} 个传统功法分别标注历史脉络、当代规范与可核对的教学来源。</p>
        <ul class="culture-trio__list" aria-label="四种传统功法">
          ${practiceVersions
            .map(
              (practice) => `<li><span>${esc(practice.name)}</span><span class="mono">${esc(licenseLabel[practice.licenseStatus] || "")}</span></li>`,
            )
            .join("")}
        </ul>
        <span class="culture-trio__link">查看功法目录${icon("ArrowRight", 14)}</span>
      </a>

      <div class="culture-trio__card culture-trio__card--seasons">
        <div class="culture-trio__head">
          <span class="culture-trio__icon" aria-hidden="true">${icon("Sun", 18)}</span>
          <div>
            <p class="eyebrow">四时有序</p>
            <h3>节气是历法，不是任务</h3>
          </div>
        </div>
        <p class="culture-trio__note">未接入权威历表：只展示节气名称与太阳黄经，不显示具体交节时刻。</p>
        <button type="button" class="text-btn culture-trio__toggle" data-season-toggle aria-expanded="${open}">
          ${open ? "收起节气索引" : "展开节气索引"}
        </button>
        <div class="season-mini" data-season-notice ${open ? "" : "hidden"}>
          ${seasonTopics
            .map(
              (season) => `
            <a href="culture-seasons.html#${attr(season.id)}">
              <span>${esc(season.season)}</span>
              <span>${esc(season.name.replace(`${season.season}：`, ""))}</span>
              ${icon("ArrowUpRight", 13)}
            </a>`,
            )
            .join("")}
        </div>
      </div>
    </div>`;
}

// ---------- 05 editorial basis ----------

const BASIS_ITEMS = [
  {
    num: "A",
    title: "四种内容标记",
    text: "传统文化、传统医学理论、作者观点、现代研究分别标注。标记不合并成统一的“科学认证”。",
  },
  {
    num: "B",
    title: "来源与范围",
    text: "每条来源标注适用范围。跨出该范围即视为外推，例如由部分太极研究推断所有功法。",
  },
  {
    num: "C",
    title: "未实现的能力",
    text: "首页与身体探索页已接入 BodyVista 的肌肉与肌腱模型子集，来源和许可可查看模型说明。筋膜与骨骼模型层、真实 AI 问答、视频示范与专业审核流程均未接入。",
  },
];

function basisSection() {
  return `
    <section class="section basis">
      <div class="container">
        <div class="basis__intro">
          <span class="eyebrow">05 / 知识从何而来</span>
          <h2>每个说法，都留下它来自哪里</h2>
          <p>
            原型优先展示结构与行为的可信边界：哪些是解剖事实，哪些是传统医学理论，哪些是作者观点，哪些仍待研究。
            没有原书或授权时，来源字段保持空白，不制造页码、签名或机构背书。
          </p>
          <span class="review-badge">${icon("ShieldCheck", 14)}演示内容 · 待专业审核</span>
        </div>
        <div class="basis__items">
          ${BASIS_ITEMS.map(
            (item) => `
            <div class="basis__item">
              <span class="basis__num">${esc(item.num)}</span>
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.text)}</p>
            </div>`,
          ).join("")}
        </div>
      </div>
    </section>`;
}

// ---------- closing ----------

function closingSection() {
  return `
    <section class="section closing-cta">
      <div class="container closing-cta__inner">
        <div>
          <span class="eyebrow">准备好了吗</span>
          <h2>从低头这个场景开始，看清两端再活动。</h2>
          <p>不需要上传照片。练完可以只记一次转头或起身的感觉。</p>
        </div>
        <div class="closing-cta__actions">
          <a href="explore.html?posture=forward-head&mode=chain" class="btn btn--primary btn--lg">
            ${icon("Compass", 18)}看头前伸的张力链
          </a>
          <a href="library.html?tab=myths" class="btn btn--secondary btn--lg">
            ${icon("ShieldAlert", 17)}先看哪些地方不能打
          </a>
        </div>
      </div>
    </section>`;
}

// ---------- mount ----------

function mount() {
  startPage("home");

  const state = {
    region: "shoulder-neck",
    posture: "",
    wuxing: "mu",
    relation: "generates",
    seasonOpen: false,
  };

  const main = document.getElementById("main");
  main.innerHTML =
    heroMarkup() +
    regionExplorerSection(state.region) +
    previewSection() +
    featuredSection() +
    wuxingSection(state.wuxing, state.relation, state.seasonOpen) +
    basisSection() +
    closingSection();

  // 04 五行：关系切换 + 节点选择
  const wxFigure = main.querySelector("[data-wx-figure]");
  const wxPanel = main.querySelector("[data-wx-panel]");

  const paintWuxing = () => {
    wxFigure.innerHTML = wuxingDiagramMarkup({
      mode: "relation",
      relation: state.relation,
      selectedId: state.wuxing,
      idSuffix: "home",
    });
    const element = wuxingElements.find((item) => item.id === state.wuxing);
    wxPanel.innerHTML = wuxingPanelMarkup(element);
    wxPanel.dataset.element = element.id;
    main.querySelectorAll("[data-wx-relation]").forEach((button) => {
      const active = button.dataset.wxRelation === state.relation;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  };

  main.querySelectorAll("[data-wx-relation]").forEach((button) => {
    button.addEventListener("click", () => {
      state.relation = button.dataset.wxRelation;
      paintWuxing();
    });
  });

  // 委托留在宿主上；SVG 子节点重绘后监听器不叠加。
  bindWuxingDiagram(wxFigure, (id) => {
    state.wuxing = id;
    paintWuxing();
  });

  // 04 时令折叠
  main.querySelector("[data-season-toggle]")?.addEventListener("click", (event) => {
    state.seasonOpen = !state.seasonOpen;
    const notice = main.querySelector("[data-season-notice]");
    notice.hidden = !state.seasonOpen;
    event.currentTarget.setAttribute("aria-expanded", String(state.seasonOpen));
    event.currentTarget.textContent = state.seasonOpen ? "收起节气索引" : "展开节气索引";
  });

  // 01 身体探索：舞台宿主 [data-region-map] 上只保留一个 click 委托
  const boardMap = main.querySelector("[data-region-map]");
  const regionList = main.querySelector("[data-region-list]");

  const paintBoard = (regionId) => {
    const region = regionById(regionId);
    if (!region) return;
    const structureId = region.structureIds[0];
    const view = regionId === "chest-back" ? "front" : "back";
    const profile = postureById(state.posture);
    const tensionChain = profile
      ? { active: true, shortRegionId: profile.shortSide.regionId, longRegionId: profile.longSide.regionId }
      : null;
    boardMap.innerHTML = bodyMapMarkup({
      selectedRegionId: regionId,
      selectedStructureId: structureId,
      view,
      scale: 1.35,
      slot: "board",
      tensionChain,
    });
    main.querySelector("[data-region-name]").textContent = region.name;
    main.querySelector("[data-region-count]").textContent = `${region.structureIds.length} STRUCTURES`;
    main.querySelector("[data-region-summary]").textContent = region.summary;
    main.querySelector("[data-region-facts]").textContent =
      `${region.structureIds.length} 个结构 · ${region.articleIds.length} 篇知识 · ${region.exerciseIds.length} 个练习`;
    main.querySelector("[data-region-current]").textContent = region.name;
    const cta = main.querySelector("[data-region-cta]");
    cta.href = `explore.html?region=${regionId}&structure=${structureId}`;
    cta.innerHTML = `进入${esc(region.name)}的身体探索${icon("ArrowRight", 16)}`;
    main.querySelectorAll("[data-board-region]").forEach((button) => {
      const active = button.dataset.boardRegion === regionId;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    bindBodyMap(boardMap, { onSelectRegion: paintBoard });
  };

  bindBodyMap(boardMap, { onSelectRegion: paintBoard });

  const paintPosture = (profile) => {
    state.posture = profile?.id || "";
    const note = main.querySelector("[data-posture-note]");
    if (note) {
      note.textContent = profile
        ? `${profile.longSide.label}常感酸 · 可先看${profile.shortSide.label}`
        : "点一个场景，或直接选择下面的部位。";
    }
    main.querySelectorAll("[data-posture]").forEach((button) => {
      const active = button.dataset.posture === state.posture;
      button.classList.toggle("chip--active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  };

  main.querySelector("[data-posture-list]")?.addEventListener("click", (event) => {
    const button = event.target?.closest?.("[data-posture]");
    if (!button) return;
    const profile = postureById(button.dataset.posture);
    if (!profile) return;
    paintPosture(profile);
    paintBoard(profile.regionId);
  });

  regionList?.addEventListener("click", (event) => {
    const button = event.target?.closest?.("[data-region]");
    if (!button) return;
    paintPosture(null);
    paintBoard(button.dataset.region);
  });

  // 收藏
  main.querySelectorAll("[data-bookmark]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const id = button.dataset.bookmark;
      const active = bookmarkService.toggleExercise(id);
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
      const title = exerciseById(id)?.title ?? "";
      button.setAttribute("aria-label", `${active ? "取消收藏" : "收藏"}${title}`);
    });
  });
}

mount();

  __M["pages/home"] = {};
})();
