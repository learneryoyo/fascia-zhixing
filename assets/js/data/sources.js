/* data/sources —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {

const sources = [
  {
    id: "src-shangshu-hongfan",
    title: "《尚书·洪范》：五行条目",
    author: "中国哲学书电子化计划（文本平台）",
    edition: "在线文本，版本校勘待复核",
    locator: "洪范第三段，五行条目",
    url: "https://ctext.org/shang-shu/great-plan/zhs",
    contentType: "culture",
    licenseStatus: "metadata_only",
    verificationStatus: "pending",
    claimType: "traditional_culture",
    claimScope: "cultural_frame",
    note: "2026-11-26 检索可定位五行条目；全文访问受限，尚未完成版本校勘。本文仅作短句导读，不以此条证明后世全部方位、色彩及脏腑配属。"
  },
  {
    id: "src-chqa-teaching",
    title: "中国健身气功协会：教学视频目录",
    author: "中国健身气功协会",
    edition: "在线目录",
    locator: "教学视频栏目：八段锦、五禽戏、易筋经",
    url: "https://www.chqa.org.cn/html/54219403.html",
    contentType: "standard",
    licenseStatus: "metadata_only",
    verificationStatus: "verified",
    verifiedAt: "2026-11-26",
    claimType: "traditional_culture",
    claimScope: "cultural_frame",
    note: "已核对三项教学目录及视频条目存在；未逐帧审核动作，也未取得下载、剪辑或站内传播授权。本站提供外链。"
  },
  /* ---------- 现代结构与运动学背景 ---------- */
  {
    id: "src-myofascial",
    title: "\u89E3\u5256\u5217\u8F66\uFF1A\u5F92\u624B\u4E0E\u52A8\u4F5C\u6CBB\u7597\u7684\u808C\u7B4B\u819C\u7ECF\u7EBF",
    author: "Thomas W. Myers",
    edition: "\u7B2C 4 \u7248\uFF08\u4E2D\u6587\u7248\uFF09",
    locator: "",
    url: "",
    contentType: "book",
    licenseStatus: "needs_permission",
    verificationStatus: "pending",
    claimType: "author_view",
    claimScope: "single_source",
    note: "\u4EC5\u767B\u8BB0\u4E66\u76EE\u5143\u6570\u636E\u3002\u5177\u4F53\u7AE0\u8282\u4E0E\u9875\u7801\u5F85\u5BF9\u7167\u539F\u4E66\u6838\u9A8C\uFF0C\u5F53\u524D\u4E0D\u63D0\u4F9B\u6458\u5F55\u6216\u5168\u6587\u3002"
  },
  {
    id: "src-schleip",
    title: "Fascia: The Tensional Network of the Human Body",
    author: "Robert Schleip \u7B49\uFF08\u4E3B\u7F16\uFF09",
    edition: "\u7B2C 2 \u7248",
    locator: "",
    url: "",
    contentType: "book",
    licenseStatus: "needs_permission",
    verificationStatus: "pending",
    claimType: "modern_research",
    claimScope: "specific_population",
    note: "\u4EC5\u767B\u8BB0\u4E66\u76EE\u5143\u6570\u636E\u3002\u9875\u9762\u4F4D\u7F6E\u4E0E\u5F15\u7528\u8303\u56F4\u5F85\u6838\u5BF9\u7248\u6743\u4E0E\u7EB8\u4E66\u3002"
  },
  {
    id: "src-neumann",
    title: "Kinesiology of the Musculoskeletal System",
    author: "Donald A. Neumann",
    edition: "\u7B2C 3 \u7248",
    locator: "",
    url: "",
    contentType: "book",
    licenseStatus: "needs_permission",
    verificationStatus: "pending",
    claimType: "modern_research",
    claimScope: "specific_population",
    note: "\u4F5C\u4E3A\u8FD0\u52A8\u5B66\u80CC\u666F\u4E66\u76EE\u5F55\u5165\u3002\u5C1A\u65E0\u6388\u6743\u6458\u5F55\uFF0C\u9875\u7801\u5F85\u8865\u5145\u3002"
  },
  {
    id: "src-gray",
    title: "Gray's Anatomy",
    author: "Henry Gray\uFF08\u5386\u53F2\u7248\u672C\uFF09",
    edition: "\u7B2C 42 \u7248",
    locator: "",
    url: "",
    contentType: "reference",
    licenseStatus: "metadata_only",
    verificationStatus: "pending",
    claimType: "modern_research",
    claimScope: "specific_population",
    note: "\u4EC5\u4F5C\u89E3\u5256\u540D\u79F0\u4E0E\u7ED3\u6784\u7684\u80CC\u666F\u53C2\u8003\uFF0C\u672A\u5BFC\u5165\u6B63\u6587\u3002\u73B0\u4EE3\u7248\u7248\u6743\u72B6\u6001\u9700\u5355\u72EC\u786E\u8BA4\u3002"
  },
  {
    id: "src-research-pending",
    title: "\u5F85\u8865\u5145\uFF1A\u7B4B\u819C\u6D3B\u52A8\u76F8\u5173\u7814\u7A76\u8D44\u6599",
    author: "",
    edition: "",
    locator: "",
    url: "",
    contentType: "research",
    licenseStatus: "pending",
    verificationStatus: "pending",
    claimType: "modern_research",
    claimScope: "specific_population",
    note: "\u5C1A\u672A\u5BFC\u5165\u53EF\u6838\u9A8C\u7684\u7814\u7A76\u8D44\u6599\u3002\u539F\u578B\u4E0D\u5BF9\u5177\u4F53\u7814\u7A76\u7ED3\u8BBA\u3001\u6837\u672C\u91CF\u6216\u7597\u6548\u4F5C\u9648\u8FF0\u3002"
  },
  /* ---------- 文化与传统医学 ---------- */
  {
    id: "src-dpm-zhengse",
    title: "\u6545\u5BAB\u535A\u7269\u9662\uFF1A\u6B63\u8272",
    author: "\u6545\u5BAB\u535A\u7269\u9662",
    edition: "",
    locator: "\u8BCD\u6761\u9875",
    url: "https://www.dpm.org.cn/lemmas/242381.html",
    contentType: "culture",
    licenseStatus: "metadata_only",
    verificationStatus: "pending",
    claimType: "traditional_culture",
    claimScope: "cultural_frame",
    note: "\u4ECB\u7ECD\u4E94\u8272\u3001\u4E94\u884C\u3001\u4E94\u65B9\u7684\u6587\u5316\u5173\u8054\uFF0C\u5217\u9752\u3001\u8D64\u3001\u9EC4\u3001\u767D\u3001\u9ED1\u4E3A\u4E94\u65B9\u6B63\u8272\uFF0C\u5E76\u8BF4\u660E\u571F\u5C45\u4E2D\u3001\u9EC4\u4E3A\u4E2D\u592E\u4E4B\u8272\u3002\u641C\u7D22\u6458\u8981\u53EF\u8BFB\uFF0C\u5B8C\u6574\u9875\u9762\u672C\u6B21\u6293\u53D6\u8D85\u65F6\uFF0C\u672A\u6838\u8BFB\u5168\u6587\uFF0C\u4E0D\u636E\u6B64\u6269\u5C55\u66F4\u591A\u7EC6\u8282\u3002"
  },
  {
    id: "src-hkch-ppt",
    title: "\u9999\u6E2F\u98DF\u7269\u53CA\u536B\u751F\u5C40\uFF1A\u4E2D\u533B\u533B\u9662\u9879\u76EE\u8BBE\u8BA1\u53CA\u8BBE\u65BD\u4ECB\u7ECD",
    author: "\u9999\u6E2F\u98DF\u7269\u53CA\u536B\u751F\u5C40",
    edition: "2021-11-23",
    locator: "",
    url: "https://www.healthbureau.gov.hk/download/our_work/chinese_medicine_ppt_5.pdf",
    contentType: "culture",
    licenseStatus: "metadata_only",
    verificationStatus: "pending",
    claimType: "traditional_culture",
    claimScope: "cultural_frame",
    note: "\u73B0\u4EE3\u4E13\u4E1A\u7A7A\u95F4\u4E2D\u5448\u73B0\u4E2D\u533B\u6587\u5316\u3001\u5386\u53F2\u3001\u4E94\u884C\u5173\u7CFB\u7684\u8BBE\u8BA1\u53C2\u8003\u3002\u5C5E\u8BBE\u8BA1\u4ECB\u7ECD\u8D44\u6599\uFF0C\u4E0D\u662F\u7597\u6548\u8BC1\u636E\u3002"
  },
  {
    id: "src-hkch-pdb",
    title: "Chinese Medicine Hospital \u2014 Planning and Design Brief",
    author: "\u9999\u6E2F\u533B\u52A1\u536B\u751F\u5C40",
    edition: "",
    locator: "",
    url: "https://www.healthbureau.gov.hk/download/press_and_publications/otherinfo/200900_pdb/e_pdb.pdf",
    contentType: "culture",
    licenseStatus: "metadata_only",
    verificationStatus: "pending",
    claimType: "traditional_culture",
    claimScope: "cultural_frame",
    note: "\u9634\u9633\u3001\u4E94\u884C\u3001\u7ECF\u5178\u6587\u672C\u4E0E\u6587\u5316\u5C55\u793A\u7684\u89C4\u5212\u601D\u8DEF\u3002\u5F15\u7528\u539F\u5178\u9700\u8FDB\u4E00\u6B65\u6838\u5BF9\u53EF\u9760\u539F\u5178\u7248\u672C\u3002"
  },
  {
    id: "src-ihchina-jieqi",
    title: "\u4E2D\u56FD\u975E\u7269\u8D28\u6587\u5316\u9057\u4EA7\u7F51\uFF1A\u519C\u5386\u4E8C\u5341\u56DB\u8282\u6C14",
    author: "\u4E2D\u56FD\u975E\u7269\u8D28\u6587\u5316\u9057\u4EA7\u6570\u5B57\u535A\u7269\u9986",
    edition: "",
    locator: "",
    url: "https://www.ihchina.cn/Article/Index/detail?id=15059",
    contentType: "culture",
    licenseStatus: "metadata_only",
    verificationStatus: "pending",
    claimType: "traditional_culture",
    claimScope: "cultural_frame",
    note: "\u8282\u6C14\u7684\u6587\u5316\u80CC\u666F\u4E0E\u592A\u9633\u5468\u5E74\u8FD0\u52A8\u5173\u7CFB\u3002\u4E0D\u4F5C\u4E3A\u75BE\u75C5\u98CE\u9669\u6216\u8FD0\u52A8\u5242\u91CF\u89C4\u5219\u3002"
  },
  {
    id: "src-hko-24terms",
    title: "\u9999\u6E2F\u5929\u6587\u53F0\uFF1A\u4E8C\u5341\u56DB\u8282\u6C14",
    author: "\u9999\u6E2F\u5929\u6587\u53F0",
    edition: "",
    locator: "",
    url: "https://www.hko.gov.hk/sc/gts/time/24solarterms.htm",
    contentType: "standard",
    licenseStatus: "metadata_only",
    verificationStatus: "verified",
    verifiedAt: "2026-11-26",
    claimType: "modern_research",
    claimScope: "specific_population",
    note: "\u5386\u6CD5\u89E3\u91CA\u4E0E\u63A5\u5165\u6743\u5A01\u8282\u6C14\u8D44\u6599\u7684\u5165\u53E3\u3002\u5B9E\u9645\u5C55\u793A\u67D0\u5E74\u65E5\u671F\u524D\u9700\u53E6\u6838\u8BE5\u5E74\u5386\u8868\u4E0E\u65F6\u533A\u3002"
  },
  {
    id: "src-dayi-wuxing",
    title: "\u4E2D\u56FD\u533B\u836F\u4FE1\u606F\u67E5\u8BE2\u5E73\u53F0\uFF1A\u4E94\u884C",
    author: "",
    edition: "",
    locator: "\u8BCD\u6761\u9875",
    url: "https://m.dayi.org.cn/term/800780",
    contentType: "culture",
    licenseStatus: "metadata_only",
    verificationStatus: "pending",
    claimType: "traditional_medicine",
    claimScope: "theory_frame",
    note: "\u8F85\u52A9\u6838\u5BF9\u5E38\u89C1\u4F20\u7EDF\u914D\u5C5E\u3001\u76F8\u751F\u76F8\u514B\u53CA\u957F\u590F\u8868\u8FF0\u3002\u5C5E\u7406\u8BBA\u79D1\u666E\uFF0C\u4E0D\u662F\u5BF9\u73B0\u4EE3\u751F\u7269\u533B\u5B66\u673A\u5236\u7684\u9A8C\u8BC1\u3002"
  },
  /* ---------- 传统功法与现代研究 ---------- */
  {
    id: "src-sport-qigong",
    title: "\u56FD\u5BB6\u4F53\u80B2\u603B\u5C40\u5065\u8EAB\u6C14\u529F\u7BA1\u7406\u4E2D\u5FC3\uFF1A\u56DB\u79CD\u5065\u8EAB\u6C14\u529F\u4ECB\u7ECD",
    author: "\u56FD\u5BB6\u4F53\u80B2\u603B\u5C40\u5065\u8EAB\u6C14\u529F\u7BA1\u7406\u4E2D\u5FC3",
    edition: "",
    locator: "",
    url: "https://www.sport.gov.cn/qgzx/n5401/c666460/content.html",
    contentType: "standard",
    licenseStatus: "metadata_only",
    verificationStatus: "pending",
    claimType: "modern_research",
    claimScope: "specific_population",
    note: "\u73B0\u4EE3\u7F16\u521B\u7248\u672C\u4E0E\u4F20\u7EDF\u529F\u6CD5\u5173\u7CFB\u7684\u8BF4\u660E\u3002\u4E0D\u628A\u6587\u4E2D\u63A8\u5E7F\u6027\u5065\u5EB7\u8868\u8FF0\u5168\u90E8\u76F4\u63A5\u642C\u4F5C\u7F51\u7AD9\u7597\u6548\u5BA3\u79F0\u3002"
  },
  {
    id: "src-sport-catalog-2026",
    title: "\u56FD\u5BB6\u4F53\u80B2\u603B\u5C40\uFF1A\u5065\u8EAB\u6C14\u529F\u65B0\u7248\u529F\u6CD5\u76EE\u5F55\u53D1\u5E03\uFF082026\uFF09",
    author: "\u56FD\u5BB6\u4F53\u80B2\u603B\u5C40",
    edition: "2026",
    locator: "",
    url: "https://www.sport.gov.cn/n20001280/n20001265/n20067533/c29891430/content.html",
    contentType: "standard",
    licenseStatus: "metadata_only",
    verificationStatus: "verified",
    verifiedAt: "2026-11-26",
    claimType: "modern_research",
    claimScope: "specific_population",
    note: "\u529F\u6CD5\u5206\u7C7B\u4E0E\u7248\u672C\u7BA1\u7406\uFF0C\u5305\u62EC\u666E\u53CA\u3001\u7ADE\u8D5B\u4E0E\u6821\u56ED\u76F8\u5173\u7248\u672C\u3002\u6B63\u5F0F\u4EA7\u54C1\u4ECD\u9700\u6838\u5BF9\u5177\u4F53\u52A8\u4F5C\u6559\u6750\u4E0E\u6388\u6743\u3002"
  },
  {
    id: "src-sport-culture",
    title: "\u56FD\u5BB6\u4F53\u80B2\u603B\u5C40\uFF1A\u5065\u8EAB\u6C14\u529F\u7684\u4F20\u7EDF\u6587\u5316\u7279\u8272",
    author: "\u56FD\u5BB6\u4F53\u80B2\u603B\u5C40",
    edition: "",
    locator: "",
    url: "https://www.sport.gov.cn/n20001280/n20001265/n20067533/c24314201/content.html",
    contentType: "culture",
    licenseStatus: "metadata_only",
    verificationStatus: "pending",
    claimType: "traditional_culture",
    claimScope: "cultural_frame",
    note: "\u4ECB\u7ECD\u52A8\u4F5C\u3001\u6574\u4F53\u89C2\u3001\u4F20\u7EDF\u601D\u60F3\u4E4B\u95F4\u7684\u6587\u5316\u8054\u7CFB\u3002\u4E0D\u7528\u4E8E\u8BC1\u660E\u7B4B\u819C\u673A\u5236\u3002"
  },
  {
    id: "src-nccih-taichi",
    title: "NCCIH: Tai Chi: What You Need To Know",
    author: "National Center for Complementary and Integrative Health",
    edition: "",
    locator: "",
    url: "https://www.nccih.nih.gov/health/tai-chi-what-you-need-to-know",
    contentType: "research",
    licenseStatus: "metadata_only",
    verificationStatus: "pending",
    claimType: "modern_research",
    claimScope: "specific_population",
    note: "\u4E86\u89E3\u592A\u6781\u7814\u7A76\u6240\u6D89\u53CA\u7684\u4EBA\u7FA4\u4E0E\u7ED3\u5C40\uFF0C\u9605\u8BFB\u5404\u9879\u7814\u7A76\u7684\u5C40\u9650\u3002\u4E0D\u80FD\u5916\u63A8\u8BC1\u660E\u4E94\u884C\u8BCA\u65AD\u6216\u5168\u90E8\u4F20\u7EDF\u529F\u6CD5\u3002"
  },
  {
    id: "src-nccih-taichi-tips",
    title: "NCCIH: 5 Tips \u2014 What You Should Know About Tai Chi for Health",
    author: "National Center for Complementary and Integrative Health",
    edition: "",
    locator: "",
    url: "https://www.nccih.nih.gov/health/tips/tips-what-you-should-know-about-tai-chi-for-health",
    contentType: "research",
    licenseStatus: "metadata_only",
    verificationStatus: "pending",
    claimType: "modern_research",
    claimScope: "specific_population",
    note: "\u7528\u901A\u4FD7\u65B9\u5F0F\u533A\u5206\u4E0D\u540C\u5065\u5EB7\u95EE\u9898\u7684\u7814\u7A76\u652F\u6301\u8303\u56F4\u3002\u4E0D\u636E\u6B64\u751F\u6210\u4E2A\u4F53\u6CBB\u7597\u65B9\u6848\u3002"
  },
  /* ---------- 用户提供资料 ---------- */
  {
    id: "src-user-page",
    title: "\u300A\u4E66\u540D\u5F85\u8865\u300B\u2014 \u7B2C\u4E94\u8282 \u7B4B\u819C\u5B66\u4E0E\u9634\u9633\u7406\u8BBA",
    author: "",
    edition: "",
    locator: "\u7528\u6237\u63D0\u4F9B\u4E66\u9875\u7167\u7247\uFF0C\u9875\u7801\u5F85\u8865\u5145",
    url: "",
    contentType: "book",
    licenseStatus: "pending",
    verificationStatus: "pending",
    claimType: "author_view",
    claimScope: "single_source",
    note: "\u7528\u6237\u63D0\u4F9B\u7684\u4E66\u9875\u3002\u672C\u6B21\u9644\u4EF6\u4E0D\u8DB3\u4EE5\u786E\u8BA4\u4E66\u540D\u3001\u4F5C\u8005\u3001\u7248\u6B21\u4E0E\u9875\u7801\uFF0C\u4E5F\u672A\u5C55\u793A\u5B8C\u6574\u8BBA\u8BC1\u6216\u4E94\u884C\u7AE0\u8282\u3002\u767B\u8BB0\u4E3A\u5F85\u6838\u9A8C\u7684\u4F5C\u8005\u89C2\u70B9\u5165\u53E3\uFF0C\u4E0D\u8865\u5199\u7F3A\u9875\uFF0C\u4E0D\u8868\u8FF0\u4E3A\u5DF2\u8BC1\u5B9E\u7ED3\u8BBA\u3002"
  }
];
const sourceById = (id) => sources.find((s) => s.id === id);
const licenseLabel = {
  public_domain: "\u516C\u7248",
  licensed: "\u5DF2\u6388\u6743",
  metadata_only: "\u4EC5\u4E66\u76EE\u4FE1\u606F",
  needs_permission: "\u5F85\u6388\u6743",
  pending: "\u5F85\u786E\u8BA4"
};
const verificationLabel = {
  verified: "\u5DF2\u6838\u9A8C",
  unverified: "\u672A\u6838\u9A8C",
  pending: "\u5F85\u6838\u9A8C"
};
const claimTypeLabel = {
  traditional_culture: "\u4F20\u7EDF\u6587\u5316",
  traditional_medicine: "\u4F20\u7EDF\u533B\u5B66\u7406\u8BBA",
  author_view: "\u4F5C\u8005\u89C2\u70B9",
  modern_research: "\u73B0\u4EE3\u7814\u7A76"
};
const claimScopeLabel = {
  cultural_frame: "\u6587\u5316\u6846\u67B6\u5185",
  theory_frame: "\u7406\u8BBA\u4F53\u7CFB\u5185",
  single_source: "\u5355\u4E00\u6765\u6E90",
  specific_population: "\u7279\u5B9A\u4EBA\u7FA4"
};

  __M["data/sources"] = { claimScopeLabel, claimTypeLabel, licenseLabel, sourceById, sources, verificationLabel };
})();
