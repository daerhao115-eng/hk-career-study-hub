const resources = [
  {
    type: "internship",
    title: "2026年海南自贸港“逐浪计划”港澳大学生暑期实习活动",
    region: "海南海口 / 海南自贸港",
    category: "政府/园区/企业实习",
    stage: "港澳大学生",
    status: "可关注",
    statusKey: "open",
    publish: "2026年5月14日岗位对接推荐会",
    deadline: "以官方后续报名通知为准",
    funding: "以项目通知为准",
    housing: "以项目通知为准",
    requirement: "面向港澳大学生暑期实习需求；页面显示岗位对接推荐会在海口举办，40余家园区及企业代表参会交流。具体报名条件、岗位清单、资助和住宿安排需以海南自贸港人才工作网后续公告为准。",
    note: "适合整理成“港澳大学生内地暑期实习计划”专题，重点追踪岗位清单、报名窗口、实习城市和配套保障。",
    sourceUrl: "https://www.zmgrc.gov.cn/show-32480.html",
  },
  {
    type: "employment",
    title: "腾讯2026大湾区青年就业计划",
    region: "深圳 / 广州 / 香港",
    category: "互联网 / 科技企业",
    stage: "18-29岁；学士及以上",
    status: "可申请",
    statusKey: "open",
    publish: "2026校园招聘",
    deadline: "以腾讯招聘页面为准",
    funding: "正式岗位薪酬福利",
    housing: "未明确住宿；以企业安排为准",
    requirement: "面向香港特别行政区永久居民，年龄18-29岁，学士或以上学位，2026年内可入职；岗位方向包括商业分析、产品策划、技术研究、算法、开发、技术运营、测试等。福利信息包括医疗保险、住房公积金、补充商业保险、年假、免费班车、餐补、健身俱乐部等。",
    note: "适合放入就业资讯重点卡片，也可以拆成“香港青年大湾区就业”“互联网技术岗”“非技术岗岗位方向”三类小红书内容。",
    sourceUrl: "https://campus.niuqizp.com/job-vYs5ZNCnt.html",
  },
  {
    type: "internship",
    title: "在川港澳大学生暑期实习计划",
    region: "成都",
    category: "政府/社会组织项目",
    stage: "大一至大三",
    status: "可关注",
    statusKey: "open",
    publish: "每年4-5月常见",
    deadline: "以当年通知为准",
    funding: "可能含补贴",
    housing: "部分项目协调住宿",
    note: "适合希望了解内地政务、社会组织与城市发展环境的港生，可作为川港交流型内容重点跟进。",
    requirement: "关注当年项目通知；通常需为在读港澳学生，按主办方要求提交报名材料。",
    sourceUrl: "",
  },
  {
    type: "internship",
    title: "粤港澳大湾区青年实习计划",
    region: "深圳 / 广州 / 香港",
    category: "科创企业",
    stage: "大二至大四",
    status: "即将开放",
    statusKey: "soon",
    publish: "每年春季至初夏",
    deadline: "滚动或批次截止",
    funding: "通常含实习津贴",
    housing: "需看企业安排",
    note: "适合关注科技、金融、互联网、智能制造方向的港生，可按行业拆成系列推文。",
    requirement: "通常面向在读大学生；需准备中英文简历，具体专业和年级要求以项目公告为准。",
    sourceUrl: "",
  },
  {
    type: "employment",
    title: "央国企暑期开放日与实习项目",
    region: "成都 / 北京 / 深圳",
    category: "央国企",
    stage: "大二至研究生",
    status: "可关注",
    statusKey: "open",
    publish: "3-6月集中发布",
    deadline: "按企业公告",
    funding: "部分含津贴",
    housing: "通常不统一提供",
    note: "需要重点标注是否接受港澳台学生、网申材料、简历投递入口和宣讲会时间。",
    requirement: "需核对企业是否接受港澳台学生投递；建议准备简历、成绩单和相关证明。",
    sourceUrl: "",
  },
  {
    type: "internship",
    title: "香港暑期企业实习与青年交流项目",
    region: "香港",
    category: "金融 / 商业服务",
    stage: "大二至大四",
    status: "可关注",
    statusKey: "open",
    publish: "12月至次年3月较多",
    deadline: "春节前后较密集",
    funding: "视机构而定",
    housing: "一般自理",
    note: "适合整理成“香港暑期实习倒排时间表”，提醒港生提前准备英文简历和网申材料。",
    requirement: "多要求英文简历、在读证明或面试；具体截止时间以机构公告为准。",
    sourceUrl: "",
  },
  {
    type: "internship",
    title: "成都科创企业技术岗实习",
    region: "成都",
    category: "科创企业",
    stage: "大二至大四",
    status: "可关注",
    statusKey: "open",
    publish: "全年滚动",
    deadline: "岗位招满即止",
    funding: "含实习工资",
    housing: "通常不含住宿",
    note: "可按专业方向建立岗位索引，例如芯片、算法、软件、产品、运营，方便理工科港生快速筛选。",
    requirement: "适合理工科或有项目经历学生；需准备项目简历，岗位招满即止。",
    sourceUrl: "",
  },
  {
    type: "employment",
    title: "就业资讯来源 1：微信公众号招聘/就业推文",
    region: "待从原文补录",
    category: "就业资讯",
    stage: "待从原文补录",
    status: "需核对",
    statusKey: "soon",
    publish: "来源：微信公众号",
    deadline: "待从原文补录",
    funding: "待从原文补录",
    housing: "待从原文补录",
    requirement: "微信页面正文无法稳定自动提取，请打开原文补录岗位要求、专业限制、投递方式和截止日期。",
    note: "已保留真实来源链接；适合后续录入为就业资讯卡片，并用于小红书选题整理。",
    sourceUrl: "https://mp.weixin.qq.com/s/-xwha2P64oY99Pg_rReMCA",
  },
  {
    type: "employment",
    title: "就业资讯来源 2：微信公众号招聘/就业推文",
    region: "待从原文补录",
    category: "就业资讯",
    stage: "待从原文补录",
    status: "需核对",
    statusKey: "soon",
    publish: "来源：微信公众号",
    deadline: "待从原文补录",
    funding: "待从原文补录",
    housing: "待从原文补录",
    requirement: "请打开原文补录招聘单位、岗位名称、工作地点、专业要求、投递材料和截止时间。",
    note: "卡片已接入详情弹窗和原文跳转，后续可直接替换为准确岗位信息。",
    sourceUrl: "https://mp.weixin.qq.com/s/fQ2vepR5MMAB39AIVtcTTQ",
  },
  {
    type: "employment",
    title: "就业资讯来源 3：微信公众号招聘/就业推文",
    region: "待从原文补录",
    category: "就业资讯",
    stage: "待从原文补录",
    status: "需核对",
    statusKey: "soon",
    publish: "来源：微信公众号",
    deadline: "待从原文补录",
    funding: "待从原文补录",
    housing: "待从原文补录",
    requirement: "请人工核对是否面向港澳台学生、是否有学历/专业/语言要求，以及报名入口。",
    note: "适合归入就业资讯板块，可在确认后拆成岗位卡或单位卡。",
    sourceUrl: "https://mp.weixin.qq.com/s/0BhxwwRh72lpH1REjfbeRw",
  },
  {
    type: "employment",
    title: "就业资讯来源 4：微信公众号招聘/就业推文",
    region: "待从原文补录",
    category: "就业资讯",
    stage: "待从原文补录",
    status: "需核对",
    statusKey: "soon",
    publish: "来源：微信公众号",
    deadline: "待从原文补录",
    funding: "待从原文补录",
    housing: "待从原文补录",
    requirement: "请从原文补录地区、截止时间、岗位要求、投递邮箱或报名二维码信息。",
    note: "用于展示就业升学部可把分散公众号资讯汇总成可检索数据库。",
    sourceUrl: "https://mp.weixin.qq.com/s/GGm6XJ02WGpUpV6YjR1mRg",
  },
  {
    type: "employment",
    title: "就业资讯来源 5：微信公众号招聘/就业推文",
    region: "待从原文补录",
    category: "就业资讯",
    stage: "待从原文补录",
    status: "需核对",
    statusKey: "soon",
    publish: "来源：微信公众号",
    deadline: "待从原文补录",
    funding: "待从原文补录",
    housing: "待从原文补录",
    requirement: "请打开原文确认招聘对象、地区、申请条件和截止日期。该链接在用户输入中重复出现一次，已去重保留。",
    note: "后续可按单位、地区或岗位方向拆分，提升就业资讯检索效率。",
    sourceUrl: "https://mp.weixin.qq.com/s/7Xt8aN-GQaaerB9GdeWsbw",
  },
  {
    type: "employment",
    title: "就业资讯来源 6：微信公众号招聘/就业推文",
    region: "待从原文补录",
    category: "就业资讯",
    stage: "待从原文补录",
    status: "需核对",
    statusKey: "soon",
    publish: "来源：微信公众号",
    deadline: "待从原文补录",
    funding: "待从原文补录",
    housing: "待从原文补录",
    requirement: "请从原文补录岗位名称、工作地点、学历/专业要求、投递方式和截止时间。",
    note: "已作为就业资讯真实来源接入，点击卡片可查看详情并跳转原文。",
    sourceUrl: "https://mp.weixin.qq.com/s/UtsiK5jNmjb6JAP0_mBVyA",
  },
  {
    type: "study",
    title: "内地考研时间线与港澳台考生注意事项",
    region: "内地",
    category: "内地考研/保研",
    stage: "大三至大四",
    status: "资料库",
    statusKey: "open",
    publish: "长期维护",
    deadline: "按当年研招安排",
    funding: "不适用",
    housing: "不适用",
    note: "整理报名、初试、复试、材料准备、导师联系等关键节点，减少港生面对政策信息时的理解成本。",
    requirement: "适合大三至大四学生提前了解；具体报名要求以当年研招政策为准。",
    sourceUrl: "",
  },
  {
    type: "study",
    title: "香港硕士申请材料清单",
    region: "香港",
    category: "香港硕士申请",
    stage: "大二至大四",
    status: "资料库",
    statusKey: "open",
    publish: "长期维护",
    deadline: "9月至次年4月常见",
    funding: "奖学金另查",
    housing: "院校宿舍另查",
    note: "可按学校、专业、语言成绩、推荐信、文书、申请费做对照表，形成高收藏内容。",
    requirement: "通常需成绩单、语言成绩、推荐信、个人陈述和简历；以目标院校官网为准。",
    sourceUrl: "",
  },
  {
    type: "study",
    title: "港澳台学生政策与奖学金索引",
    region: "内地 / 香港",
    category: "港澳台学生政策",
    stage: "全部年级",
    status: "资料库",
    statusKey: "open",
    publish: "长期维护",
    deadline: "按政策公告",
    funding: "含奖学金信息",
    housing: "不适用",
    note: "适合做成部门基础资料库，支持新生答疑、奖学金提醒和升学就业政策解读。",
    requirement: "需按政策原文核对适用对象、申请材料和申请时间。",
    sourceUrl: "",
  },
  {
    type: "study",
    title: "学长学姐经验：理工科港生如何准备实习",
    region: "成都 / 深圳 / 香港",
    category: "学长学姐经验",
    stage: "大一至大三",
    status: "可征集",
    statusKey: "soon",
    publish: "每月更新",
    deadline: "不适用",
    funding: "不适用",
    housing: "不适用",
    note: "把真实经历沉淀成问答模板：什么时候开始准备、简历怎么写、如何解释港生身份和两地经历。",
    requirement: "可向学长学姐征集访谈；需确认内容授权后发布。",
    sourceUrl: "",
  },
  {
    type: "activity",
    title: "川港青年交流与奖学金项目日历",
    region: "四川 / 香港",
    category: "奖学金/交流项目",
    stage: "全部年级",
    status: "可关注",
    statusKey: "open",
    publish: "全年分散发布",
    deadline: "按项目公告",
    funding: "部分含资助",
    housing: "部分含住宿",
    note: "将分散在不同组织和官网的项目集中维护，减少错过报名窗口的情况。",
    requirement: "按具体活动公告确认报名对象、名额、资助和住宿安排。",
    sourceUrl: "",
  },
];

const resumeTemplates = [
  {
    title: "技术岗 / 科创企业简历",
    desc: "突出项目、工具、指标和工程实现，适合算法、软件、芯片、数据方向。",
    tags: ["项目经历", "技能栈", "量化成果"],
  },
  {
    title: "政务 / 社会组织实习简历",
    desc: "突出政策理解、文稿能力、活动执行和沟通协调，适合政府及交流项目。",
    tags: ["文案", "执行", "对外沟通"],
  },
  {
    title: "香港硕士申请 CV",
    desc: "突出课程、科研、实习、荣誉和申请方向匹配度，方便后续改个人陈述。",
    tags: ["英文CV", "申请材料", "推荐信"],
  },
  {
    title: "商科 / 运营类实习简历",
    desc: "突出内容运营、数据复盘、用户洞察和活动转化，适合新媒体与市场岗位。",
    tags: ["内容运营", "数据复盘", "活动"],
  },
];

const resumeChecklist = [
  "是否写清楚港生身份、学校、专业、年级和可实习时间",
  "每段经历是否包含动作、对象、结果，而不只是职责描述",
  "是否把项目成果量化，例如处理数量、效率提升、阅读收藏数据",
  "技术岗是否列出工具、语言、模型或硬件平台",
  "升学 CV 是否突出课程、科研、奖项和申请方向相关性",
  "是否准备中文、英文两个版本，适配内地与香港机会",
  "是否在文件名写清姓名、学校、岗位方向和日期",
];

const xhsIdeas = [
  {
    topic: "香港硕士申请时间线",
    hook: "大二现在开始准备会不会太早？",
    audience: "大二至大四",
    format: "时间线",
    metric: "高收藏",
    next: "附申请材料清单",
  },
  {
    topic: "港澳台学生内地考研注意事项",
    hook: "报名、初试、复试到底和内地生哪里不同？",
    audience: "大三至大四",
    format: "问答",
    metric: "高评论",
    next: "导向升学咨询",
  },
  {
    topic: "奖学金和交流项目日历",
    hook: "这些项目常常不是同一时间发布",
    audience: "全部年级",
    format: "月历",
    metric: "高转发",
    next: "导向资源库",
  },
  {
    topic: "港生简历怎么写",
    hook: "两地经历怎么写才不会显得零散？",
    audience: "求职/申请",
    format: "模板拆解",
    metric: "高收藏",
    next: "导向简历修改预约",
  },
];

const els = {
  search: document.querySelector("#searchInput"),
  type: document.querySelector("#typeFilter"),
  region: document.querySelector("#regionFilter"),
  category: document.querySelector("#categoryFilter"),
  stage: document.querySelector("#stageFilter"),
  housing: document.querySelector("#housingOnly"),
  funded: document.querySelector("#fundedOnly"),
  cards: document.querySelector("#cards"),
  timeline: document.querySelector("#timeline"),
  resultCount: document.querySelector("#resultCount"),
  openCount: document.querySelector("#openCount"),
  fundedCount: document.querySelector("#fundedCount"),
  housingCount: document.querySelector("#housingCount"),
  studyCount: document.querySelector("#studyCount"),
  reset: document.querySelector("#resetBtn"),
  export: document.querySelector("#exportBtn"),
  resumeTemplates: document.querySelector("#resumeTemplates"),
  resumeChecklist: document.querySelector("#resumeChecklist"),
  copyChecklist: document.querySelector("#copyChecklistBtn"),
  ideaTable: document.querySelector("#ideaTable"),
  demo: document.querySelector("#demoStage"),
  demoBtn: document.querySelector("#demoBtn"),
  closeDemo: document.querySelector("#closeDemoBtn"),
  nextDemo: document.querySelector("#nextDemoBtn"),
  prevDemo: document.querySelector("#prevDemoBtn"),
  demoStep: document.querySelector("#demoStepLabel"),
  modal: document.querySelector("#detailModal"),
  modalBackdrop: document.querySelector("#modalBackdrop"),
  modalClose: document.querySelector("#modalCloseBtn"),
  modalType: document.querySelector("#modalType"),
  modalTitle: document.querySelector("#modalTitle"),
  modalDeadline: document.querySelector("#modalDeadline"),
  modalRegion: document.querySelector("#modalRegion"),
  modalStage: document.querySelector("#modalStage"),
  modalSupport: document.querySelector("#modalSupport"),
  modalRequirement: document.querySelector("#modalRequirement"),
  modalNote: document.querySelector("#modalNote"),
  modalLink: document.querySelector("#modalLink"),
};

let demoIndex = 0;
const demoSlides = [...document.querySelectorAll(".demo-slide")];

function uniq(key) {
  return [...new Set(resources.map((item) => item[key]))].sort((a, b) => a.localeCompare(b, "zh-CN"));
}

function fillSelect(select, values) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

fillSelect(els.region, uniq("region"));
fillSelect(els.category, uniq("category"));
fillSelect(els.stage, uniq("stage"));

function includesAny(text, words) {
  return words.some((word) => text.includes(word));
}

function matches(item) {
  const keyword = els.search.value.trim().toLowerCase();
  const searchable = Object.values(item).join(" ").toLowerCase();
  return (
    (!keyword || searchable.includes(keyword)) &&
    (els.type.value === "all" || item.type === els.type.value) &&
    (els.region.value === "all" || item.region === els.region.value) &&
    (els.category.value === "all" || item.category === els.category.value) &&
    (els.stage.value === "all" || item.stage === els.stage.value) &&
    (!els.housing.checked || includesAny(item.housing, ["含", "协调"])) &&
    (!els.funded.checked || includesAny(item.funding, ["含", "补贴", "津贴", "奖学金"]))
  );
}

function statusClass(item) {
  if (item.statusKey === "soon") return "soon";
  if (item.statusKey === "closed") return "closed";
  return "";
}

function typeLabel(type) {
  return {
    internship: "实习资讯",
    employment: "就业资讯",
    study: "升学分享",
    activity: "活动资讯",
  }[type] || "资源";
}

function renderCards(items) {
  els.cards.innerHTML = items
    .map(
      (item, index) => `
        <article class="card ${item.type}" data-resource-index="${resources.indexOf(item)}" tabindex="0" role="button" aria-label="查看${item.title}详情">
          <div class="card-head">
            <h2>${item.title}</h2>
            <span class="status ${statusClass(item)}">${item.status}</span>
          </div>
          <div class="tags">
            <span>${typeLabel(item.type)}</span>
            <span>${item.region}</span>
            <span>${item.category}</span>
            <span>${item.stage}</span>
          </div>
          <div class="meta">
            <div>发布时间：${item.publish}</div>
            <div>截止时间：${item.deadline}</div>
            <div>资助类型：${item.funding}</div>
            <div>住宿情况：${item.housing}</div>
          </div>
          <p class="note">${item.note}</p>
          <div class="card-action">点击查看详情</div>
        </article>
      `,
    )
    .join("");
}

function renderTimeline(items) {
  els.timeline.innerHTML = items
    .map(
      (item) => `
        <div class="time-item">
          <div class="time-date">${item.publish}</div>
          <div>
            <div class="time-title">${item.title}</div>
            <div class="time-sub">${item.region} · ${item.category} · ${item.stage}</div>
          </div>
          <span class="status ${statusClass(item)}">${item.status}</span>
        </div>
      `,
    )
    .join("");
}

function updateSummary(items) {
  els.resultCount.textContent = items.length;
  els.openCount.textContent = items.filter((item) => item.type === "internship").length;
  els.fundedCount.textContent = items.filter((item) => item.type === "employment").length;
  els.housingCount.textContent = items.filter((item) => item.type === "study").length;
  els.studyCount.textContent = items.filter((item) => item.type === "activity").length;
}

function renderResumeTools() {
  els.resumeTemplates.innerHTML = resumeTemplates
    .map(
      (item) => `
        <article class="template-card">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          ${item.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </article>
      `,
    )
    .join("");

  els.resumeChecklist.innerHTML = resumeChecklist.map((item) => `<li>${item}</li>`).join("");
}

function renderXhsDashboard() {
  els.ideaTable.innerHTML = `
    <div class="idea-row header">
      <div class="idea-cell">选题</div>
      <div class="idea-cell">标题钩子</div>
      <div class="idea-cell">人群</div>
      <div class="idea-cell">形式</div>
      <div class="idea-cell">下一步</div>
    </div>
    ${xhsIdeas
      .map(
        (idea) => `
          <div class="idea-row">
            <div class="idea-cell"><strong>${idea.metric}</strong>${idea.topic}</div>
            <div class="idea-cell">${idea.hook}</div>
            <div class="idea-cell">${idea.audience}</div>
            <div class="idea-cell">${idea.format}</div>
            <div class="idea-cell">${idea.next}</div>
          </div>
        `,
      )
      .join("")}
  `;
}

function render() {
  const items = resources.filter(matches);
  updateSummary(items);
  renderCards(items);
  renderTimeline(items);
}

function openDetail(item) {
  els.modalType.textContent = typeLabel(item.type);
  els.modalTitle.textContent = item.title;
  els.modalDeadline.textContent = item.deadline;
  els.modalRegion.textContent = item.region;
  els.modalStage.textContent = item.stage;
  els.modalSupport.textContent = `${item.funding} / ${item.housing}`;
  els.modalRequirement.textContent = item.requirement || "以原文公告为准。";
  els.modalNote.textContent = item.note || "暂无备注。";
  if (item.sourceUrl) {
    els.modalLink.href = item.sourceUrl;
    els.modalLink.style.display = "inline-flex";
  } else {
    els.modalLink.removeAttribute("href");
    els.modalLink.style.display = "none";
  }
  els.modal.classList.add("active");
  els.modal.setAttribute("aria-hidden", "false");
}

function closeDetail() {
  els.modal.classList.remove("active");
  els.modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("input, select").forEach((el) => el.addEventListener("input", render));

els.cards.addEventListener("click", (event) => {
  const card = event.target.closest(".card");
  if (!card) return;
  openDetail(resources[Number(card.dataset.resourceIndex)]);
});

els.cards.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".card");
  if (!card) return;
  event.preventDefault();
  openDetail(resources[Number(card.dataset.resourceIndex)]);
});

els.modalBackdrop.addEventListener("click", closeDetail);
els.modalClose.addEventListener("click", closeDetail);

document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((tab) => tab.classList.remove("active"));
    document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
    button.classList.add("active");
    document.querySelector(`#${button.dataset.view}View`).classList.add("active");
  });
});

els.reset.addEventListener("click", () => {
  els.search.value = "";
  els.type.value = "all";
  els.region.value = "all";
  els.category.value = "all";
  els.stage.value = "all";
  els.housing.checked = false;
  els.funded.checked = false;
  render();
});

els.export.addEventListener("click", () => {
  const rows = resources.filter(matches);
  const header = ["类型", "标题", "地区", "行业/主题", "适合阶段", "状态", "发布时间", "截止时间", "资助", "住宿", "备注"];
  const csv = [header, ...rows.map((item) => [item.type, item.title, item.region, item.category, item.stage, item.status, item.publish, item.deadline, item.funding, item.housing, item.note])]
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "川港生就业升学资源清单.csv";
  link.click();
  URL.revokeObjectURL(url);
});

els.copyChecklist.addEventListener("click", async () => {
  const text = resumeChecklist.map((item, index) => `${index + 1}. ${item}`).join("\n");
  await navigator.clipboard.writeText(text);
  els.copyChecklist.textContent = "已复制";
  setTimeout(() => {
    els.copyChecklist.textContent = "复制检查清单";
  }, 1400);
});

function showDemoSlide(index) {
  demoIndex = (index + demoSlides.length) % demoSlides.length;
  demoSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === demoIndex);
  });
  els.demoStep.textContent = `${String(demoIndex + 1).padStart(2, "0")} / ${String(demoSlides.length).padStart(2, "0")}`;
}

function openDemo() {
  els.demo.classList.add("active");
  els.demo.setAttribute("aria-hidden", "false");
  showDemoSlide(0);
}

function closeDemo() {
  els.demo.classList.remove("active");
  els.demo.setAttribute("aria-hidden", "true");
}

els.demoBtn.addEventListener("click", openDemo);
els.closeDemo.addEventListener("click", closeDemo);
els.nextDemo.addEventListener("click", () => showDemoSlide(demoIndex + 1));
els.prevDemo.addEventListener("click", () => showDemoSlide(demoIndex - 1));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && els.modal.classList.contains("active")) closeDetail();
  if (!els.demo.classList.contains("active")) return;
  if (event.key === "Escape") closeDemo();
  if (event.key === "ArrowRight" || event.key === " ") {
    event.preventDefault();
    showDemoSlide(demoIndex + 1);
  }
  if (event.key === "ArrowLeft") showDemoSlide(demoIndex - 1);
});

renderResumeTools();
renderXhsDashboard();
render();
