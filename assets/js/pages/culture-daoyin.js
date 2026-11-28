/* pages/culture-daoyin —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { ReviewBadge, SectionHeading, attr, esc } = __M["ui"];
  const { practiceVersions } = __M["data/culture"];
  const { licenseLabel, sourceById } = __M["data/sources"];

/**
 * Traditional daoyin page.
 *
 * Four practices, each with its own version history and teaching source. The
 * page deliberately keeps "history", "modern standardised version", "teaching
 * source" and "modern research" in separate fields so they are never merged
 * into a single invented "ancient lineage".
 */

const state = { activeId: practiceVersions[0].id };

const currentPractice = () =>
  practiceVersions.find((item) => item.id === state.activeId) || practiceVersions[0];

function heroMarkup() {
  return `
    <header class="daoyin-hero">
      <p class="eyebrow">导引 / TRADITIONAL DAOYIN</p>
      <h1>从一招一式认识身体</h1>
      <p class="daoyin-hero__lead">
        八段锦、五禽戏、易筋经、太极拳各有历史脉络与当代规范版本。
        这里把“历史介绍”“当代规范版本”“教学来源”“现代研究”分开呈现，不同版本不拼接成所谓古传统一套路。
      </p>
      <div class="daoyin-hero__meta">
        ${ReviewBadge("功法目录 · 演示")}
        <span>未接入授权教学视频 · 不展示假播放</span>
      </div>
    </header>`;
}

function noticeMarkup() {
  return `
    <div class="daoyin-notice" role="note">
      ${icon("Info", 16)}
      <p>
        传统动作名称保留下来，是因为它属于传统语境。名称本身不构成疗效说明——
        本站不会因为某个式名涉及某个脏腑，就推断它可以治疗该脏腑的疾病。
      </p>
    </div>`;
}

function listMarkup() {
  return `
    <div class="daoyin-list" role="tablist" aria-label="选择功法">
      ${practiceVersions
        .map(
          (item) => `
        <button
          type="button"
          role="tab"
          data-practice="${attr(item.id)}"
          aria-selected="false"
          tabindex="-1"
        >
          <span class="daoyin-list__name">${esc(item.name)}</span>
          <span class="daoyin-list__meta">${item.movements.length} 式 · ${esc(
            licenseLabel[item.licenseStatus],
          )}</span>
        </button>`,
        )
        .join("")}
    </div>`;
}

function detailMarkup() {
  const practice = currentPractice();

  const fields = [
    { title: "历史介绍", body: practice.history },
    { title: "当代规范版本", body: practice.modernVersion },
    { title: "教学来源", body: practice.teachingSource },
    { title: "适用年龄与人群", body: practice.ageScope },
  ];

  const sources = practice.sourceIds.map((id) => sourceById(id)).filter(Boolean);

  return `
    <div class="daoyin-detail__head">
      <h2>${esc(practice.name)}</h2>
      <span class="daoyin-detail__badge">${esc(licenseLabel[practice.licenseStatus])}</span>
    </div>

    <div class="daoyin-detail__grid">
      ${fields
        .map(
          (field) => `
        <div>
          <h3>${esc(field.title)}</h3>
          <p>${esc(field.body)}</p>
        </div>`,
        )
        .join("")}
    </div>

    <div class="daoyin-detail__block">
      <h3>动作列表</h3>
      <ul class="daoyin-movements">
        ${practice.movements
          .map((movement) => `<li>${icon("CheckCircle2", 14)}${esc(movement)}</li>`)
          .join("")}
      </ul>
      <p class="culture-fineprint">
        动作为传统名称，具体做法需以对应版本的教材或教学资源为准。本站未逐式核对所有版本。
      </p>
    </div>

    <div class="daoyin-detail__block">
      <h3>现代研究目前涉及的范围</h3>
      <p>${esc(practice.modernResearch)}</p>
    </div>

    <div class="daoyin-detail__block">
      <h3>坐姿 / 简化替代</h3>
      <p>${esc(practice.seatedAlternative)}</p>
    </div>

    <div class="daoyin-detail__media">
      <div class="daoyin-detail__media-icon" aria-hidden="true">${icon("Video", 18)}</div>
      <div>
        <h3>教学视频</h3>
        <p>
          本站未获得该功法的影像授权，因此不嵌入播放器、不显示时长、不使用占位封面冒充内容。
          需要时请前往来源机构页面查看官方教学资源。
        </p>
        ${practice.teachingUrl ? `<a class="inline-link" href="${attr(practice.teachingUrl)}" target="_blank" rel="noreferrer">前往协会教学栏目${icon("ArrowUpRight", 14)}</a>` : ""}
      </div>
    </div>

    <div class="daoyin-detail__sources">
      <span class="mono">来源</span>
      <ul>
        ${sources
          .map(
            (source) => `
          <li>${
            source.url
              ? `<a href="${attr(source.url)}" target="_blank" rel="noreferrer">${esc(source.title)}</a>`
              : `<span>${esc(source.title)}</span>`
          }</li>`,
          )
          .join("")}
      </ul>
    </div>`;
}

function layersMarkup() {
  const layers = [
    {
      index: "A",
      title: "动作怎么做",
      body: "以步骤文字与静态示意描述起始位置、移动方向与呼吸配合。呼吸以自然、不憋气、不勉强为原则。",
      status: "部分实现 · 无视频",
    },
    {
      index: "B",
      title: "涉及哪些关节",
      body: "练习详情页以二维线稿标注主要关节与参与肌群，标注“步骤示意”，不是医学级解剖。",
      status: "已实现 · 二维示意",
    },
    {
      index: "C",
      title: "传统怎么解释",
      body: "传统解释单独成块并注明来源。它属于文化语境，不作为机制证据，也不与结构图混为同一层。",
      status: "已实现 · 注明来源",
    },
  ];

  return `
    <section class="section section--tight">
      ${SectionHeading({
        index: "02",
        eyebrow: "三层解释",
        title: "真人示范、结构图解与传统解释分开",
        description:
          "真人示范讲清怎么做，现代结构图解释所涉及的关节与动作，传统解释单独显示并注明来源。没有证据时不画“气沿筋膜流动”的科学动画。",
      })}
      <div class="daoyin-layers">
        ${layers
          .map(
            (layer) => `
          <div class="daoyin-layer">
            <span class="daoyin-layer__index">${esc(layer.index)}</span>
            <h3>${esc(layer.title)}</h3>
            <p>${esc(layer.body)}</p>
            <span class="daoyin-layer__status">${esc(layer.status)}</span>
          </div>`,
          )
          .join("")}
      </div>
    </section>`;
}

function limitsMarkup() {
  const limits = [
    "强制屏息、过度换气、极限牵拉或忍痛挑战",
    "自行针刺、扳颈、强力按压等操作教程",
    "按五行推荐药物、补剂、禁食或自行治疗",
    "把老年研究或竞赛版动作直接套用到所有用户",
    "以“气感”“排毒”等说法替代可观察的身体反馈",
    "没有授权时使用他人教学影像或冒充官方认证",
  ];

  return `
    <section class="section section--tight">
      ${SectionHeading({
        index: "03",
        eyebrow: "安全边界",
        title: "原型不做的内容",
        description: "以下内容不进入本产品，即使它们在某些传统或网络材料中出现。",
      })}
      <ul class="daoyin-limits">
        ${limits.map((item) => `<li>${esc(item)}</li>`).join("")}
      </ul>
      <div class="daoyin-cta">
        <div>
          <h3>想看现代结构解释？</h3>
          <p>练习详情页提供步骤、常见错误、简化方式、限制与停止条件。</p>
        </div>
        <div class="daoyin-cta__actions">
          <a class="btn btn--primary" href="exercises.html">${icon("Play", 16)}打开练习中心</a>
          <a class="btn btn--secondary" href="culture.html">回到东方动养${icon("ArrowRight", 16)}</a>
        </div>
      </div>
    </section>`;
}

function mount() {
  startPage("culture");
  setTitle("传统导引");

  document.getElementById("main").innerHTML = `
    <div class="page daoyin-page">
      <div class="container">
        <nav class="breadcrumbs" aria-label="面包屑">
          <span><a href="index.html">首页</a></span>
          <span><span class="breadcrumbs__sep">/</span><a href="culture.html">东方动养</a></span>
          <span><span class="breadcrumbs__sep">/</span><span aria-current="page">传统导引</span></span>
        </nav>

        ${heroMarkup()}
        ${noticeMarkup()}

        <section class="section section--tight">
          ${SectionHeading({
            index: "01",
            eyebrow: "功法目录",
            title: "四个功法，四套版本信息",
            description:
              "课程字段包括名称、版本、动作列表、适用人群、教学来源、授权状态与审核状态。坐姿或简化替代只在有真实依据时标注。",
          })}
          <div class="daoyin-layout">
            ${listMarkup()}
            <article class="daoyin-detail" aria-live="polite" data-practice-detail></article>
          </div>
        </section>

        ${layersMarkup()}
        ${limitsMarkup()}
      </div>
    </div>`;

  const list = document.querySelector(".daoyin-list");
  const detail = document.querySelector("[data-practice-detail]");

  function paint() {
    list.querySelectorAll("[data-practice]").forEach((button) => {
      const isActive = button.dataset.practice === state.activeId;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
      button.tabIndex = isActive ? 0 : -1;
    });
    detail.innerHTML = detailMarkup();
    detail.id = state.activeId;
  }

  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-practice]");
    if (!button) return;
    state.activeId = button.dataset.practice;
    paint();
    if (event.detail > 0 && window.matchMedia("(max-width: 760px)").matches) {
      detail.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    }
  });

  list.addEventListener("keydown", (event) => {
    const button = event.target.closest("[data-practice]");
    if (!button) return;
    const buttons = Array.from(list.querySelectorAll("[data-practice]"));
    const index = buttons.indexOf(button);
    if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].includes(event.key))
      return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % buttons.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = (index - 1 + buttons.length) % buttons.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = buttons.length - 1;
    state.activeId = buttons[next].dataset.practice;
    paint();
    buttons[next].focus();
  });

  // Deep links such as culture-daoyin.html#daoyin-baduanjin.
  const hash = window.location.hash.replace("#", "");
  if (hash && practiceVersions.some((practice) => practice.id === hash)) state.activeId = hash;

  paint();
}

mount();

  __M["pages/culture-daoyin"] = {};
})();
