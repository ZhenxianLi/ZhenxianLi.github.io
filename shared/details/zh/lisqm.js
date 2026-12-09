window.DETAILS = window.DETAILS || {};
window.DETAILS.lisqm = {
  basis: "tool",
  lead: "LISQM 是心理声学和声品质指标（例如响度、尖锐度、粗糙度和音调度）开源实现的列表。它是一个由我开发和维护的公开网站。",

  card: [
    { label: "用途", text: "查找遵循给定标准、能在您所用的编程语言中运行的心理声学指标开源实现，连同它所报告的验证。" },
    { label: "内容", text: "22 个指标、43 个项目以及 56 份标准和论文，截至 2026 年 12 月 2 日。每个实现都列在其所遵循的标准或模型的版本之下。" },
    { label: "现状", text: "公开网站，版本 0.5.18。数据和文本采用 CC BY 4.0 许可，代码采用 MIT 许可。可通过 GitHub issue 或 pull request 提交更正。" }
  ],

  facts: [
    { value: "22", label: "指标，截至 2026 年 12 月 2 日" },
    { value: "43", label: "项目，截至 2026 年 12 月 2 日" },
    { value: "56", label: "标准和论文，截至 2026 年 12 月 2 日" },
    { value: "0.5.18", label: "2026 年 12 月 2 日的网站版本" }
  ],

  sections: [
    { title: "LISQM 是什么",
      paragraphs: [
        "LISQM 帮助研究人员或工程师找到计算心理声学指标的开源方法：既值得信赖，又适合其编程环境，无论是 Python、MATLAB、C/C++、Rust、Julia 还是其他语言。这些指标涵盖响度、尖锐度、粗糙度、波动强度、音调度、冲击度、心理声学烦恼度，以及等响曲线等相关量。"
      ],
      figures: [
        { src: "img/studies/lisqm/header.png", w: 185, h: 48,
          alt: "LISQM 标志：绿色方块上有一只白色耳朵和 3 根依次升高的竖条，旁边是 LISQM 字样。",
          caption: "网站的标志。" }
      ] },
    { title: "一个条目包含什么",
      paragraphs: [
        "每个实现都列在其所遵循的标准或模型论文的版本之下，例如 ISO 532-1:2017 或 ECMA-418-2 的各个版本，并附有它所报告的验证，以便读者判断其结果是否可信。每个项目都标注了其编程语言和状态：广泛使用、成熟、新发布、开发中或遗留。每个指标有一个页面，给出函数名和验证。"
      ] },
    { title: "列表如何组织和保持更新",
      paragraphs: [
        "主页把每个标准版本或模型论文放在其发表年份的那一栏中，下方是实现它的项目。有一节列出空缺：当前版本尚无开源实现、或只有新发布实现的指标。这些信息来自各项目的文档和软件包元数据，并经人工核对。每个版本都连同其日期列在“Recent updates”下。"
      ] },
    { title: "如何使用和参与贡献",
      paragraphs: [
        "除网页外，网站还以 JSON 格式提供数据，以 Markdown 格式提供主页，并提供 Atom 订阅源。数据和文本采用 CC BY 4.0 许可，代码采用 MIT 许可证。如果缺少某个实现或某项信息有误，读者可以在 GitHub 上提交 issue 或发送 pull request，也可以在网站上留言。"
      ] }
  ],

  references: [
    { text: "Z. Li. LISQM: A List of Open-Source Implementations of Psychoacoustic and Sound Quality Metrics. Version 0.5.18, data as of 2 December 2026.",
      link: "https://zhenxianli.github.io/LISQM/", label: "访问网站" }
  ]
};
