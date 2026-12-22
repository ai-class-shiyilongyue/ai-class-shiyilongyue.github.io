// assets/js/data-semester-2.js
//
// 第二学期的日常更新入口：
// 1. 修改下方 lessons 中对应课程的 title / summary / teacherId。
// 2. 课后把照片路径填入 gallery，把课件或网盘链接填入 materials。
// 3. 第二学期素材请使用独立目录，避免覆盖第一学期：
//    - 第 N 课课件：assets/pdf/class_N_A.pdf
//    - 第 N 课照片：teachers/class_A/{课次教师}/pic-01.webp
//
// 第一学期数据继续完整保存在 assets/js/data.js，本文件只负责新增第二学期
// 并根据网址中的 ?term=... 或浏览器记忆选择当前展示的数据。

(function () {
  const firstSemesterSource = window.COURSE_DATA;
  if (!firstSemesterSource) return;

  const firstSemester = {
    ...firstSemesterSource,
    course: {
      ...firstSemesterSource.course,
      termId: "2026-spring",
      termLabel: "第一学期",
      calendarStart: "2026-03-01",
      calendarEnd: "2026-06-30",
      dateRangeLabel: "2026年3月—6月",
      timeLabel: "每周三下午",
      weekday: 3,
      teacherOrder: Object.keys(firstSemesterSource.teachers),
    },
  };

  const secondSemester = {
    site: { ...firstSemesterSource.site },

    course: {
      ...firstSemesterSource.course,
      termId: "2026-fall",
      termLabel: "第二学期",
      term: "第二学期 · 2026 秋季",
      subtitle: "从计算思维出发，在动手实践中理解并创造人工智能。",
      intro: "新学期继续沿着“理解原理—动手实现—完成作品”的路径前进：从计算与智能体出发，学习 Python、机器学习、神经网络、图像生成与数字人技术，在真实任务中建立计算思维与人工智能素养。",
      highlights: [
        "从计算史与 AI 智能体出发，理解智能技术如何一步步发展。",
        "用 Python、PyTorch 和 Agent 工具完成可运行的小项目。",
        "兼顾模型原理、动手实践、技术安全与人工智能伦理。",
      ],
      calendarStart: "2026-08-31",
      calendarEnd: "2027-01-17",
      dateRangeLabel: "2026年9月—2027年1月",
      timeLabel: "每周三下午",
      weekday: 3,
      // 授课教师展示顺序按姓名拼音排列，课程中的负责人不受此顺序影响。
      teacherOrder: ["An", "Bu", "Dai", "Gao", "Huang", "Sun", "Xing"],
    },

    // 教师资料沿用第一学期，后续无需重复维护个人简介。
    teachers: firstSemesterSource.teachers,

    // 停课日期：2026-09-30、2026-10-14、2026-11-04、2026-11-11、2027-01-13。
    // 调课安排：原定 2026-10-07 的第 5 课调整至 2026-10-10。
    lessons: [
      {
        week: 1,
        lessonId: "s2-01",
        date: "2026-09-02",
        teacherId: "Bu",
        title: "从算盘到AlphaGo：计算如何变得“聪明”",
        summary: "什么是计算？人工智能的起源是什么？",
        gallery: [
          "teachers/class_A/1Bu/pic-01.webp", "teachers/class_A/1Bu/pic-02.webp", "teachers/class_A/1Bu/pic-03.webp",
          "teachers/class_A/1Bu/pic-04.webp", "teachers/class_A/1Bu/pic-05.webp", "teachers/class_A/1Bu/pic-06.webp",
          "teachers/class_A/1Bu/pic-07.webp", "teachers/class_A/1Bu/pic-08.webp", "teachers/class_A/1Bu/pic-09.webp",
          "teachers/class_A/1Bu/pic-10.webp", "teachers/class_A/1Bu/pic-11.webp", "teachers/class_A/1Bu/pic-12.webp",
          "teachers/class_A/1Bu/pic-13.webp", "teachers/class_A/1Bu/pic-14.webp", "teachers/class_A/1Bu/pic-15.webp",
          "teachers/class_A/1Bu/pic-16.webp", "teachers/class_A/1Bu/pic-17.webp", "teachers/class_A/1Bu/pic-18.webp",
          "teachers/class_A/1Bu/pic-19.webp", "teachers/class_A/1Bu/pic-20.webp", "teachers/class_A/1Bu/pic-21.webp",
          "teachers/class_A/1Bu/pic-22.webp", "teachers/class_A/1Bu/pic-23.webp", "teachers/class_A/1Bu/pic-24.webp",
          "teachers/class_A/1Bu/pic-25.webp", "teachers/class_A/1Bu/pic-26.webp", "teachers/class_A/1Bu/pic-27.webp",
          "teachers/class_A/1Bu/pic-28.webp", "teachers/class_A/1Bu/pic-29.webp", "teachers/class_A/1Bu/pic-30.webp",
        ],
        materials: [
          { label: "PDF", url: "assets/pdf/class_1_A.pdf", note: "演示文档" },
          { label: "授课视频/照片", url: "https://pan.baidu.com/s/5O-xfzyaLxzuCeUndseVfRg", note: "百度网盘" },
        ],
      },
      {
        week: 2,
        lessonId: "s2-02",
        date: "2026-09-09",
        teacherId: "Sun",
        title: "AI 创造力课堂 两节课零基础做出你的第一个 AI 作品",
        summary: "认识 AI Agent 与 Trae 的核心模式；通过个人简介网页和 2048 游戏完成首次 AI 编程实践。",
        gallery: [
          "teachers/class_A/2Sun/pic-01.webp", "teachers/class_A/2Sun/pic-02.webp", "teachers/class_A/2Sun/pic-03.webp",
          "teachers/class_A/2Sun/pic-04.webp", "teachers/class_A/2Sun/pic-05.webp", "teachers/class_A/2Sun/pic-06.webp",
          "teachers/class_A/2Sun/pic-07.webp", "teachers/class_A/2Sun/pic-08.webp", "teachers/class_A/2Sun/pic-09.webp",
          "teachers/class_A/2Sun/pic-10.webp", "teachers/class_A/2Sun/pic-11.webp", "teachers/class_A/2Sun/pic-12.webp",
          "teachers/class_A/2Sun/pic-13.webp", "teachers/class_A/2Sun/pic-14.webp", "teachers/class_A/2Sun/pic-15.webp",
          "teachers/class_A/2Sun/pic-16.webp",
        ],
        materials: [
          { label: "PDF", url: "assets/pdf/class_2_A.pdf", note: "演示文档" },
          { label: "授课视频/照片", url: "https://pan.baidu.com/s/5O-xfzyaLxzuCeUndseVfRg", note: "百度网盘" },
        ],
      },
      {
        week: 3,
        lessonId: "s2-03",
        date: "2026-09-16",
        teacherId: "Sun",
        title: "Trae Code 进阶之旅，让 AI 成为你的“超级程序员”",
        summary: "掌握 Chat、Agent、SOLO/Plan 模式，了解 MCP、SQLite 与 Rules，并完成飞花令网页项目。",
        gallery: [
          "teachers/class_A/3Sun/pic-01.webp", "teachers/class_A/3Sun/pic-02.webp", "teachers/class_A/3Sun/pic-03.webp",
          "teachers/class_A/3Sun/pic-04.webp", "teachers/class_A/3Sun/pic-05.webp", "teachers/class_A/3Sun/pic-06.webp",
          "teachers/class_A/3Sun/pic-07.webp", "teachers/class_A/3Sun/pic-08.webp", "teachers/class_A/3Sun/pic-09.webp",
          "teachers/class_A/3Sun/pic-10.webp", "teachers/class_A/3Sun/pic-11.webp", "teachers/class_A/3Sun/pic-12.webp",
          "teachers/class_A/3Sun/pic-13.webp", "teachers/class_A/3Sun/pic-14.webp", "teachers/class_A/3Sun/pic-15.webp",
        ],
        materials: [
          { label: "PDF", url: "assets/pdf/class_3_A.pdf", note: "演示文档" },
          { label: "授课视频/照片", url: "https://pan.baidu.com/s/5O-xfzyaLxzuCeUndseVfRg", note: "百度网盘" },
        ],
      },
      {
        week: 4,
        lessonId: "s2-04",
        date: "2026-09-23",
        teacherId: "Huang",
        title: "Python编程：人机指令交互",
        summary: "掌握 Python 变量、输入输出、条件判断、循环与函数，并完成“数字预言机”猜数游戏。",
        gallery: [
          "teachers/class_A/4Huang/pic-01.webp", "teachers/class_A/4Huang/pic-02.webp", "teachers/class_A/4Huang/pic-03.webp",
          "teachers/class_A/4Huang/pic-04.webp", "teachers/class_A/4Huang/pic-05.webp", "teachers/class_A/4Huang/pic-06.webp",
          "teachers/class_A/4Huang/pic-07.webp", "teachers/class_A/4Huang/pic-08.webp", "teachers/class_A/4Huang/pic-09.webp",
          "teachers/class_A/4Huang/pic-10.webp", "teachers/class_A/4Huang/pic-11.webp", "teachers/class_A/4Huang/pic-12.webp",
          "teachers/class_A/4Huang/pic-13.webp", "teachers/class_A/4Huang/pic-14.webp", "teachers/class_A/4Huang/pic-15.webp",
          "teachers/class_A/4Huang/pic-16.webp", "teachers/class_A/4Huang/pic-17.webp", "teachers/class_A/4Huang/pic-18.webp",
        ],
        materials: [
          { label: "PDF", url: "assets/pdf/class_4_A.pdf", note: "演示文档" },
          { label: "授课视频/照片", url: "https://pan.baidu.com/s/5O-xfzyaLxzuCeUndseVfRg", note: "百度网盘" },
        ],
      },
      {
        week: 5,
        lessonId: "s2-05",
        date: "2026-10-10",
        teacherId: "Huang",
        title: "当计算机遇见人类视觉用HTML+CSS设计色觉测试系统",
        summary: "学习 HTML 网页结构与 CSS 视觉设计，借助 AI 完成可随机出题的色觉测试系统。",
        gallery: [
          "teachers/class_A/5Huang/pic-01.webp", "teachers/class_A/5Huang/pic-02.webp", "teachers/class_A/5Huang/pic-03.webp",
          "teachers/class_A/5Huang/pic-04.webp", "teachers/class_A/5Huang/pic-05.webp", "teachers/class_A/5Huang/pic-06.webp",
          "teachers/class_A/5Huang/pic-07.webp", "teachers/class_A/5Huang/pic-08.webp", "teachers/class_A/5Huang/pic-09.webp",
          "teachers/class_A/5Huang/pic-10.webp", "teachers/class_A/5Huang/pic-11.webp", "teachers/class_A/5Huang/pic-12.webp",
        ],
        materials: [
          { label: "PDF", url: "assets/pdf/class_5_A.pdf", note: "演示文档" },
          { label: "授课视频/照片", url: "https://pan.baidu.com/s/5O-xfzyaLxzuCeUndseVfRg", note: "百度网盘" },
        ],
      },
      {
        week: 6,
        lessonId: "s2-06",
        date: "2026-10-21",
        teacherId: "An",
        title: "感知机——从小龙虾的“逃跑”神经元谈起",
        summary: "从小龙虾逃逸反射理解感知机的权重、偏置与阈值，并通过交互模拟探索神经元计算。",
        gallery: [
          "teachers/class_A/6An/pic-01.webp", "teachers/class_A/6An/pic-02.webp", "teachers/class_A/6An/pic-03.webp",
          "teachers/class_A/6An/pic-04.webp", "teachers/class_A/6An/pic-05.webp", "teachers/class_A/6An/pic-06.webp",
          "teachers/class_A/6An/pic-07.webp", "teachers/class_A/6An/pic-08.webp", "teachers/class_A/6An/pic-09.webp",
          "teachers/class_A/6An/pic-10.webp", "teachers/class_A/6An/pic-11.webp", "teachers/class_A/6An/pic-12.webp",
          "teachers/class_A/6An/pic-13.webp", "teachers/class_A/6An/pic-14.webp", "teachers/class_A/6An/pic-15.webp",
          "teachers/class_A/6An/pic-16.webp", "teachers/class_A/6An/pic-17.webp", "teachers/class_A/6An/pic-18.webp",
        ],
        materials: [
          { label: "PDF", url: "assets/pdf/class_6_A.pdf", note: "演示文档" },
          { label: "授课视频/照片", url: "https://pan.baidu.com/s/5O-xfzyaLxzuCeUndseVfRg", note: "百度网盘" },
        ],
      },
      {
        week: 7,
        lessonId: "s2-07",
        date: "2026-10-28",
        teacherId: "An",
        title: "神经网络——探索线虫的“进退”的奥秘",
        summary: "从线虫的触觉反应和异或问题理解多层感知机，学习前向传播、损失与反向传播，并训练神经网络闯迷宫。",
        gallery: [
          "teachers/class_A/7An/pic-01.webp", "teachers/class_A/7An/pic-02.webp", "teachers/class_A/7An/pic-03.webp",
          "teachers/class_A/7An/pic-04.webp", "teachers/class_A/7An/pic-05.webp", "teachers/class_A/7An/pic-06.webp",
          "teachers/class_A/7An/pic-07.webp", "teachers/class_A/7An/pic-08.webp", "teachers/class_A/7An/pic-09.webp",
          "teachers/class_A/7An/pic-10.webp", "teachers/class_A/7An/pic-11.webp", "teachers/class_A/7An/pic-12.webp",
        ],
        materials: [
          { label: "PDF", url: "assets/pdf/class_7_A.pdf", note: "演示文档" },
          { label: "学生作品", url: "students.html?term=2026-fall#lesson-s2-07", note: "互动程序与源码" },
          { label: "授课视频/照片", url: "https://pan.baidu.com/s/5O-xfzyaLxzuCeUndseVfRg", note: "百度网盘" },
        ],
      },
      {
        week: 8,
        lessonId: "s2-08",
        date: "2026-11-18",
        teacherId: "Dai",
        title: "AI 怎样从数据中学习——重新发现开普勒定律",
        summary: "从单摆与行星数据出发，学习监督回归、模型拟合与预测验证，借助 AI 重新发现开普勒定律。",
        gallery: [
          "teachers/class_A/8Dai/pic-01.webp", "teachers/class_A/8Dai/pic-02.webp", "teachers/class_A/8Dai/pic-03.webp",
          "teachers/class_A/8Dai/pic-04.webp", "teachers/class_A/8Dai/pic-05.webp", "teachers/class_A/8Dai/pic-06.webp",
          "teachers/class_A/8Dai/pic-07.webp", "teachers/class_A/8Dai/pic-08.webp", "teachers/class_A/8Dai/pic-09.webp",
          "teachers/class_A/8Dai/pic-10.webp", "teachers/class_A/8Dai/pic-11.webp", "teachers/class_A/8Dai/pic-12.webp",
          "teachers/class_A/8Dai/pic-13.webp", "teachers/class_A/8Dai/pic-14.webp", "teachers/class_A/8Dai/pic-15.webp",
          "teachers/class_A/8Dai/pic-16.webp", "teachers/class_A/8Dai/pic-17.webp", "teachers/class_A/8Dai/pic-18.webp",
        ],
        materials: [
          { label: "PDF", url: "assets/pdf/class_8_A.pdf", note: "演示文档" },
          { label: "授课视频/照片", url: "https://pan.baidu.com/s/5O-xfzyaLxzuCeUndseVfRg", note: "百度网盘" },
        ],
      },
      {
        week: 9,
        lessonId: "s2-09",
        date: "2026-11-25",
        teacherId: "Dai",
        title: "AI 怎样从数据中学习——发现植物分类的秘密",
        summary: "观察叶片特征，构建训练集和测试集，编写决策树网页并验证植物分类结果。",
        gallery: [
          "teachers/class_A/9Dai/pic-01.webp", "teachers/class_A/9Dai/pic-02.webp", "teachers/class_A/9Dai/pic-03.webp",
          "teachers/class_A/9Dai/pic-04.webp", "teachers/class_A/9Dai/pic-05.webp", "teachers/class_A/9Dai/pic-06.webp",
          "teachers/class_A/9Dai/pic-07.webp", "teachers/class_A/9Dai/pic-08.webp", "teachers/class_A/9Dai/pic-09.webp",
          "teachers/class_A/9Dai/pic-10.webp", "teachers/class_A/9Dai/pic-11.webp", "teachers/class_A/9Dai/pic-12.webp",
          "teachers/class_A/9Dai/pic-13.webp", "teachers/class_A/9Dai/pic-14.webp", "teachers/class_A/9Dai/pic-15.webp",
          "teachers/class_A/9Dai/pic-16.webp", "teachers/class_A/9Dai/pic-17.webp", "teachers/class_A/9Dai/pic-18.webp",
          "teachers/class_A/9Dai/pic-19.webp", "teachers/class_A/9Dai/pic-20.webp", "teachers/class_A/9Dai/pic-21.webp",
        ],
        materials: [
          { label: "PDF", url: "assets/pdf/class_9_A.pdf", note: "演示文档" },
        ],
      },
      {
        week: 10,
        lessonId: "s2-10",
        date: "2026-12-02",
        teacherId: "Xing",
        title: "强化学习——小线虫如何学会“自己找路”",
        summary: "从迷雾迷宫入手，理解智能体如何通过试错与奖励学习策略。用 Q-learning 训练小线虫寻找出口，观察奖励、学习率和折扣因子如何影响寻路结果。",
        gallery: [
          "teachers/class_A/10Xing/pic-01.webp", "teachers/class_A/10Xing/pic-02.webp", "teachers/class_A/10Xing/pic-03.webp",
          "teachers/class_A/10Xing/pic-04.webp", "teachers/class_A/10Xing/pic-05.webp", "teachers/class_A/10Xing/pic-06.webp",
          "teachers/class_A/10Xing/pic-07.webp", "teachers/class_A/10Xing/pic-08.webp", "teachers/class_A/10Xing/pic-09.webp",
          "teachers/class_A/10Xing/pic-10.webp", "teachers/class_A/10Xing/pic-11.webp", "teachers/class_A/10Xing/pic-12.webp",
          "teachers/class_A/10Xing/pic-13.webp", "teachers/class_A/10Xing/pic-14.webp", "teachers/class_A/10Xing/pic-15.webp",
          "teachers/class_A/10Xing/pic-16.webp", "teachers/class_A/10Xing/pic-17.webp", "teachers/class_A/10Xing/pic-18.webp",
        ],
        materials: [
          { label: "PDF", url: "assets/pdf/class_10_A.pdf", note: "强化学习：小线虫如何学会“自己找路”" },
        ],
      },
      {
        week: 11,
        lessonId: "s2-11",
        date: "2026-12-09",
        teacherId: "Xing",
        title: "强化学习——AI 如何学会下棋",
        summary: "以五子棋和井字棋为例，学习博弈树、Minimax 搜索与局面评价，动手制作五子棋网页，并了解 AlphaGo 如何通过自我对弈学习。",
        gallery: [
          "teachers/class_A/11Xing/pic-01.webp", "teachers/class_A/11Xing/pic-02.webp", "teachers/class_A/11Xing/pic-03.webp",
          "teachers/class_A/11Xing/pic-04.webp", "teachers/class_A/11Xing/pic-05.webp", "teachers/class_A/11Xing/pic-06.webp",
          "teachers/class_A/11Xing/pic-07.webp", "teachers/class_A/11Xing/pic-08.webp", "teachers/class_A/11Xing/pic-09.webp",
          "teachers/class_A/11Xing/pic-10.webp", "teachers/class_A/11Xing/pic-11.webp", "teachers/class_A/11Xing/pic-12.webp",
          "teachers/class_A/11Xing/pic-13.webp", "teachers/class_A/11Xing/pic-14.webp", "teachers/class_A/11Xing/pic-15.webp",
          "teachers/class_A/11Xing/pic-16.webp", "teachers/class_A/11Xing/pic-17.webp", "teachers/class_A/11Xing/pic-18.webp",
          "teachers/class_A/11Xing/pic-19.webp", "teachers/class_A/11Xing/pic-20.webp", "teachers/class_A/11Xing/pic-21.webp",
        ],
        materials: [
          { label: "PDF", url: "assets/pdf/class_11_A.pdf", note: "演示文档" },
        ],
      },
      {
        week: 12,
        lessonId: "s2-12",
        date: "2026-12-16",
        teacherId: "Gao",
        title: "自监督学习——从课文挖词到写诗写歌",
        summary: "高林、陈姝宇共同主讲。通过课文挖词与古诗接龙理解自监督学习和马尔可夫模型，了解语言模型如何续写，并动手制作“真假飞花令”小游戏。",
        gallery: [
          "teachers/class_A/12GaoChen/pic-01.webp", "teachers/class_A/12GaoChen/pic-02.webp", "teachers/class_A/12GaoChen/pic-03.webp",
          "teachers/class_A/12GaoChen/pic-04.webp", "teachers/class_A/12GaoChen/pic-05.webp", "teachers/class_A/12GaoChen/pic-06.webp",
          "teachers/class_A/12GaoChen/pic-07.webp", "teachers/class_A/12GaoChen/pic-08.webp", "teachers/class_A/12GaoChen/pic-09.webp",
          "teachers/class_A/12GaoChen/pic-10.webp", "teachers/class_A/12GaoChen/pic-11.webp", "teachers/class_A/12GaoChen/pic-12.webp",
          "teachers/class_A/12GaoChen/pic-13.webp", "teachers/class_A/12GaoChen/pic-14.webp", "teachers/class_A/12GaoChen/pic-15.webp",
          "teachers/class_A/12GaoChen/pic-16.webp", "teachers/class_A/12GaoChen/pic-17.webp", "teachers/class_A/12GaoChen/pic-18.webp",
          "teachers/class_A/12GaoChen/pic-19.webp", "teachers/class_A/12GaoChen/pic-20.webp", "teachers/class_A/12GaoChen/pic-21.webp",
        ],
        materials: [
          { label: "PDF", url: "assets/pdf/class_12_A.pdf", note: "演示文档" },
        ],
      },
      {
        week: 13,
        lessonId: "s2-13",
        date: "2026-12-23",
        teacherId: "Gao",
        title: "生成式AI—如何创作数字人",
        summary: "数字人制作工具实操；完成个人数字人搭建任务",
        gallery: [],
        materials: [],
      },
      {
        week: 14,
        lessonId: "s2-14",
        date: "2026-12-30",
        teacherId: "Dai",
        title: "AI怎样从数据中学习—发现红楼的秘密",
        summary: "以《红楼梦》为例，探索 AI 如何从文本数据中发现规律。",
        gallery: [],
        materials: [],
      },
      {
        week: 15,
        lessonId: "s2-15",
        date: "2027-01-06",
        teacherId: "Sun",
        title: "大作业",
        summary: "综合运用本学期所学，完成课程大作业。",
        gallery: [],
        materials: [],
      },
      {
        type: "memory",
        week: null,
        lessonId: "s2-memory",
        date: "",
        teacherId: null,
        title: "第二学期结课纪念",
        summary: "本学期纪念内容将在结课后更新，敬请期待。",
        badge: "结课纪念 · 待更新",
        calendarLabel: "纪念",
        gallery: [],
      },
    ],
  };

  const terms = [
    {
      id: "2026-spring",
      label: "第一学期 · 2026 春",
      shortLabel: "第一学期",
      data: firstSemester,
    },
    {
      id: "2026-fall",
      label: "第二学期 · 2026 秋",
      shortLabel: "第二学期",
      data: secondSemester,
    },
  ];

  const storageKey = "course_active_term_v2";
  const queryTerm = new URL(window.location.href).searchParams.get("term");
  let storedTerm = "";
  try {
    storedTerm = window.localStorage.getItem(storageKey) || "";
  } catch (_) {
    storedTerm = "";
  }

  const requestedTerm = terms.some((item) => item.id === queryTerm)
    ? queryTerm
    : (terms.some((item) => item.id === storedTerm) ? storedTerm : "2026-fall");
  const activeTerm = terms.find((item) => item.id === requestedTerm) || terms[1];

  window.COURSE_TERMS = terms;
  window.COURSE_TERM_ID = activeTerm.id;
  window.COURSE_TERM_STORAGE_KEY = storageKey;
  window.COURSE_DATA = activeTerm.data;

  try {
    window.localStorage.setItem(storageKey, activeTerm.id);
  } catch (_) {
    // localStorage 不可用时，网址中的 term 参数仍可正常切换学期。
  }
})();
