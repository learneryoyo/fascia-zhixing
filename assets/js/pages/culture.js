/* pages/culture —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { DemoNotice, ReviewBadge, SectionHeading, attr, esc } = __M["ui"];
  const { cultureTags, practiceVersions, seasonTopics, wuxingElements, yinyangConcepts } = __M["data/culture"];
  const { claimTypeLabel, sources } = __M["data/sources"];
  const { articles } = __M["data/articles"];
  const { wuxingPhotoMarkup, wuxingCardsMarkup } = __M["components/culture-media"];

/**
 * Eastern movement & culture hub.
 *
 * Four topic routes, a five-phase strip, the four claim markers, an index of
 * practices / solar terms / yin-yang concepts, tag chips and the culture
 * source list. Static page — no state beyond the links themselves.
 */

const ROUTES = [
  {
    href: "culture-wuxing.html",
    index: "01",
    title: "五行专题",
    summary:
      "关系视图与方位配属图两套视图，配合文字等效列表。五个主题是本产品的编辑策划，不是体质测试。",
    accent: "var(--wx-mu)",
    tag: "传统文化 · 传统医学理论",
    iconName: "Compass",
  },
  {
    href: "culture-yinyang.html",
    index: "02",
    title: "阴阳专题",
    summary: "先讲传统观念，再看可观察的动作对照，最后处理一份待核验的文献讨论。",
    accent: "var(--wx-shui)",
    tag: "传统文化 · 作者观点",
    iconName: "Feather",
  },
  {
    href: "culture-seasons.html",
    index: "03",
    title: "四时与节气",
    summary:
      "24 节气的历法背景与季节专题。未接入权威历表前明确标注演示状态，不按固定农历日期判断。",
    accent: "var(--wx-tu)",
    tag: "传统文化 · 历法说明",
    iconName: "Sun",
  },
  {
    href: "culture-daoyin.html",
    index: "04",
    title: "传统导引",
    summary:
      "八段锦、五禽戏、易筋经、太极拳四个功法的版本与教学来源。不同版本不拼接成“古传统一套路”。",
    accent: "var(--wx-huo)",
    tag: "传统文化 · 现代研究",
    iconName: "Mountain",
  },
];

/** The data layer still stores React-router paths; map them to flat files. */
const HREF_FOR_ROUTE = {
  "/culture/wuxing": "culture-wuxing.html",
  "/culture/yinyang": "culture-yinyang.html",
  "/culture/seasons": "culture-seasons.html",
  "/culture/daoyin": "culture-daoyin.html",
  "/culture": "culture.html",
};

/** What each claim marker means, in the order the legend shows them. */
const CLAIM_NOTES = {
  traditional_culture: "文化背景与语汇来源",
  traditional_medicine: "体系内配属，不等于现代器官病理",
  author_view: "有明确作者，但论证待核验",
  modern_research: "说明人群、干预、结局与局限",
};

function heroMarkup() {
  return `
    <header class="culture-hero culture-hero--editorial">
      <div class="culture-hero__copy">
      <p class="eyebrow">东方动养 · 文化读本</p>
      <h1>五色之间，<br>读自然与身体。</h1>
      <p class="culture-hero__lead">
        从竹叶的舒展、水面的涟漪，到四时的更替。
        沿着五行、阴阳与传统导引，走近中国传统文化中的身体观。
      </p>
      <div class="culture-hero__meta">
        ${ReviewBadge()}
        <span>全部为演示内容 · 不构成诊断或运动处方</span>
      </div>
      </div>
      <div class="culture-hero__photos" aria-label="五行自然意象">
        <a href="culture-wuxing.html?element=mu" aria-label="阅读木的文化主题">${wuxingPhotoMarkup(wuxingElements[0], { eager: true, sizes: "(max-width: 760px) 45vw, 24vw" })}</a>
        <a href="culture-wuxing.html?element=huo" aria-label="阅读火的文化主题">${wuxingPhotoMarkup(wuxingElements[1], { sizes: "(max-width: 760px) 45vw, 24vw" })}</a>
        <a href="culture-wuxing.html?element=shui" aria-label="阅读水的文化主题">${wuxingPhotoMarkup(wuxingElements[4], { sizes: "(max-width: 760px) 90vw, 48vw" })}</a>
      </div>
    </header>`;
}

function disclaimerMarkup() {
  return `
    <div class="culture-disclaimer">
      <h2>阅读前请先知道</h2>
      <ul>
        <li>
          <strong>文化表达不是诊疗。</strong>
          五行、阴阳在这里是理解关系与变化的框架，不是体质判定、脏腑评分或疾病推断工具。
        </li>
        <li>
          <strong>五种颜色不是身体信号。</strong>
          木青、火赤、土黄、金白、水玄只用于内容索引与页面主题。错误、警告、成功状态另有独立语义，不借用五行色。
        </li>
        <li>
          <strong>主题名称是编辑策划。</strong>
          “舒展、动起、稳住、有度、静息”是本产品原创的浏览主题，不是古籍原文，也不是标准运动处方。
        </li>
        <li>
          <strong>每个说法都留出处。</strong>
          页面中的传统配属与研究范围可追溯到具体来源；书目信息不全时保持空白，不补造页码与引语。
        </li>
      </ul>
    </div>`;
}

function routesMarkup() {
  return `
    <section class="section section--tight culture-routes">
      ${SectionHeading({
        index: "01",
        eyebrow: "四个专题",
        title: "四个文化专题",
        description:
          "从阴阳的变化、五行的关系，到四时节气与传统导引，选择你想先读的一章。",
      })}
      <div class="culture-route-grid">
        ${ROUTES.map(
          (route) => `
          <a
            class="culture-route"
            href="${attr(route.href)}"
            style="--route-accent: ${attr(route.accent)}"
          >
            <div class="culture-route__head">
              <span class="culture-route__icon" aria-hidden="true">${icon(route.iconName, 18)}</span>
              <span class="mono">${esc(route.index)}</span>
              ${icon("ArrowUpRight", 16, "culture-route__arrow")}
            </div>
            <h3>${esc(route.title)}</h3>
            <p>${esc(route.summary)}</p>
            <span class="culture-route__tag">${esc(route.tag)}</span>
          </a>`,
        ).join("")}
      </div>
    </section>`;
}

function elementsMarkup() {
  return `
    <section class="section section--tight">
      ${SectionHeading({
        index: "02",
        eyebrow: "五个浏览主题",
        title: "五行知意",
        description:
          "五个主题各有传统色类、方位与季节配属。点击进入专题可以查看关系图、来源与可关联的教育内容。",
        action: `<a class="inline-link" href="culture-wuxing.html">打开五行专题${icon("ArrowRight", 14)}</a>`,
      })}
      ${wuxingCardsMarkup(wuxingElements)}
      <p class="culture-fineprint">
        色类与方位配属为传统说法，属文化框架内的转述；「舒展 / 动起 / 稳住 / 有度 / 静息」为本产品编辑策划主题。
      </p>
    </section>`;
}

function claimsMarkup() {
  return `
    <section class="section section--tight">
      ${SectionHeading({
        index: "03",
        eyebrow: "四种内容标记",
        title: "同一页面上，说法之间的界线要看得见",
        description:
          "文化内容按四种标记区分。简短的事实问题直接回答并给出处，不机械套用四段模板。",
      })}
      <div class="claim-legend">
        ${Object.keys(claimTypeLabel)
          .map(
            (key) => `
          <div class="claim-chip claim-chip--${attr(key)}">
            <span class="claim-chip__dot" aria-hidden="true"></span>
            <span class="claim-chip__label">${esc(claimTypeLabel[key])}</span>
            <span class="claim-chip__note">${esc(CLAIM_NOTES[key] || "")}</span>
          </div>`,
          )
          .join("")}
      </div>
      ${DemoNotice()}
    </section>`;
}

function indexColumnsMarkup() {
  const column = (iconName, title, items) => `
    <div class="culture-index-block">
      <h3>${icon(iconName, 16)}${esc(title)}</h3>
      <ul>
        ${items
          .map(
            (item) => `
          <li>
            <a href="${attr(item.href)}">
              <span>${esc(item.label)}</span>
              <span class="mono">${esc(item.meta)}</span>
            </a>
          </li>`,
          )
          .join("")}
      </ul>
    </div>`;

  return `
    <section class="section section--tight">
      ${SectionHeading({
        index: "04",
        eyebrow: "功法与节气",
        title: "四个功法、五个季节专题",
        description:
          "导引与节气都在这里先做文化介绍，再接入练习。没有授权教学视频时不显示假播放。",
      })}
      <div class="culture-index-columns">
        ${column(
          "Mountain",
          "传统导引",
          practiceVersions.map((practice) => ({
            href: `culture-daoyin.html#${practice.id}`,
            label: practice.name,
            meta: `${practice.movements.length} 式`,
          })),
        )}
        ${column(
          "Sun",
          "四时与节气",
          seasonTopics.map((season) => ({
            href: `culture-seasons.html#${season.id}`,
            label: season.name,
            meta: season.season,
          })),
        )}
        ${column(
          "BookOpen",
          "阴阳导读",
          yinyangConcepts.map((concept) => ({
            href: `culture-yinyang.html#${concept.id}`,
            label: concept.name,
            meta: claimTypeLabel[concept.claimType],
          })),
        )}
      </div>
    </section>`;
}

function tagsMarkup() {
  const extra = [
    { href: "library.html?tab=articles&culture=wuxing", label: "知识库 · 五行" },
    { href: "library.html?tab=articles&culture=yinyang", label: "知识库 · 阴阳" },
    { href: "exercises.html?culture=daoyin", label: "练习 · 导引" },
    { href: "library.html", label: "全部知识条目" },
    { href: "exercises.html", label: "全部练习" },
  ];

  return `
    <section class="section section--tight">
      ${SectionHeading({
        index: "05",
        eyebrow: "文化标签",
        title: "在知识库与练习中心里按标签检索",
        description:
          "标签只影响浏览入口与视觉主题，不参与练习推荐规则。推荐仍依据实际目标、适用限制与专业审核。",
      })}
      <div class="culture-tag-row">
        ${cultureTags
          .map(
            (tag) =>
              `<a class="chip" href="${attr(HREF_FOR_ROUTE[tag.to] || tag.to)}">${esc(tag.label)}</a>`,
          )
          .join("")}
        ${extra
          .map((item) => `<a class="chip chip--quiet" href="${attr(item.href)}">${esc(item.label)}</a>`)
          .join("")}
      </div>
    </section>`;
}

function readingMarkup() {
  const ids = ["art-wuxing-reading", "art-solar-terms-reading", "art-daoyin-versions"];
  return `<section class="section section--tight">
    ${SectionHeading({ eyebrow: "文化读本 / FIELD NOTES", title: "从一段文字，读到一处风景", description: "先读出处，再看意象。三篇短文，沿着五行、四时与导引继续探索。" })}
    <div class="culture-reading">
      ${ids.map((id, index) => {
        const article = articles.find((item) => item.id === id);
        return `<a class="culture-route" href="article.html?id=${attr(id)}">
          <span class="mono">读本 / 0${index + 1}</span>
          <h3>${esc(article.title)}</h3><p>${esc(article.summary)}</p>
          <span class="inline-link">约 ${article.readingMinutes} 分钟${icon("ArrowRight", 14)}</span>
        </a>`;
      }).join("")}
    </div>
  </section>`;
}

function sourcesMarkup() {
  const cultureSources = sources.filter((source) =>
    ["culture", "standard", "research"].includes(source.contentType),
  );

  return `
    <section class="section section--tight culture-sources">
      ${SectionHeading({
        index: "06",
        eyebrow: "参考资料",
        title: "文化部分的来源",
        description:
          "以转述和可核验链接为主。资料之间相互矛盾或不足时保留其限制，不通过拼接变成确定事实。",
      })}
      <ol class="culture-source-list">
        ${cultureSources
          .map(
            (source, index) => `
          <li>
            <span class="mono">[${String(index + 1).padStart(2, "0")}]</span>
            <div>
              <p class="culture-source-list__title">${esc(source.title)}</p>
              ${
                source.url
                  ? `<a href="${attr(source.url)}" target="_blank" rel="noreferrer">${esc(source.url)}</a>`
                  : ""
              }
              <p class="culture-source-list__note">${esc(source.note)}</p>
            </div>
          </li>`,
          )
          .join("")}
      </ol>
    </section>`;
}

function mount() {
  startPage("culture");
  setTitle("东方动养");

  document.getElementById("main").innerHTML = `
    <div class="page culture-page">
      <div class="container">
        ${heroMarkup()}
        ${routesMarkup()}
        ${readingMarkup()}
        ${elementsMarkup()}
        ${disclaimerMarkup()}
        ${claimsMarkup()}
        ${indexColumnsMarkup()}
        ${tagsMarkup()}
        ${sourcesMarkup()}
      </div>
    </div>`;
}

mount();

  __M["pages/culture"] = {};
})();
