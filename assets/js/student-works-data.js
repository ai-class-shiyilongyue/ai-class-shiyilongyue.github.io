// 学生作品的日常更新入口：
// 1. 每堂课对应 lessons 中的一项；新增课程时复制一项并修改 lessonId / week / title。
// 2. 每位学生对应 submissions 中的一项，可同时放入互动网页、源码包或演示视频。
// 3. kind 可用 html / archive / video；html 文件设置 featured: true 后会出现在重点作品预览区。

window.STUDENT_WORKS = {
  termId: "2026-fall",
  intro: "把课堂中的思考变成可以运行、可以体验、可以继续改进的作品。这里集中展示同学们在课程中完成的程序与实验成果。",
  lessons: [
    {
      lessonId: "s2-07",
      week: 7,
      date: "2026-10-28",
      teacherId: "An",
      title: "神经网络——探索线虫的“进退”的奥秘",
      description: "同学们围绕感知机、多层神经网络和线虫运动机制，完成交互演示、迷宫训练与逻辑门实验。",
      submissions: [
        {
          student: "何羽韬",
          title: "感知器逻辑门模拟",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/何羽韬/感知器逻辑门模拟.zip" },
          ],
        },
        {
          student: "刘子鑫",
          title: "小线虫神经网络",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/刘子鑫/xianchong.zip" },
          ],
        },
        {
          student: "吉斯喆",
          title: "XOR 逻辑门实验",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/吉斯喆/xor_gate.zip" },
          ],
        },
        {
          student: "吴若尘",
          title: "神经网络课程作品",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/吴若尘/吴若尘.zip" },
          ],
        },
        {
          student: "姜允哲",
          title: "神经网络课程作品",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/姜允哲/姜允哲.zip" },
          ],
        },
        {
          student: "宋怡葶",
          title: "线虫神经网络实验",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/宋怡葶/hello.py,1-2宋怡葶.zip" },
          ],
        },
        {
          student: "尹诗琬",
          title: "神经网络课程作品",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/尹诗琬/123.zip" },
          ],
        },
        {
          student: "常瑞远",
          title: "小圆球闯迷宫",
          files: [
            { label: "运行作品", kind: "html", featured: true, url: "students/2026_A/课程源码/class_A_7/常瑞远/小圆球闯迷宫.html" },
          ],
        },
        {
          student: "张尧耀",
          title: "小线虫闯迷宫",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/张尧耀/小线虫闯迷宫.zip" },
          ],
        },
        {
          student: "张霂",
          title: "线虫神经网络",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/张霂/线虫.zip" },
          ],
        },
        {
          student: "张靖骁",
          title: "小线虫迷宫",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/张靖骁/nematode_maze.zip" },
          ],
        },
        {
          student: "徐奕忻",
          title: "小线虫闯迷宫",
          files: [
            { label: "运行作品", kind: "html", featured: true, url: "students/2026_A/课程源码/class_A_7/徐奕忻/小线虫闯迷宫.html" },
          ],
        },
        {
          student: "徐曼雯",
          title: "小线虫闯迷宫",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/徐曼雯/小线虫闯迷宫.zip" },
          ],
        },
        {
          student: "朱诗语",
          title: "XOR 感知机实验",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/朱诗语/xor_perceptron.zip" },
          ],
        },
        {
          student: "李昀泽",
          title: "神经网络课程作品",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/李昀泽/123.zip" },
          ],
        },
        {
          student: "段子澈",
          title: "滚木神经网络实验",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/段子澈/gunmu.rar" },
          ],
        },
        {
          student: "毕明彦",
          title: "课堂作品演示",
          files: [
            { label: "观看演示", kind: "video", url: "students/2026_A/课程源码/class_A_7/毕明彦/c9e768683b9a64e8dc1c746cfe681b5a.mp4" },
          ],
        },
        {
          student: "焦梓涵",
          title: "小线虫神经网络作品",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/焦梓涵/焦梓涵260070.zip" },
          ],
        },
        {
          student: "王晨淼",
          title: "小线虫迷宫",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/王晨淼/小线虫迷宫.zip" },
          ],
        },
        {
          student: "王浩天",
          title: "线虫神经网络",
          files: [
            { label: "下载源码包", kind: "archive", url: "students/2026_A/课程源码/class_A_7/王浩天/线虫.zip" },
          ],
        },
        {
          student: "赵小溪",
          title: "卡通线虫与迷宫训练",
          files: [
            { label: "MLP 演示", kind: "html", featured: true, url: "students/2026_A/课程源码/class_A_7/赵小溪/index.html" },
            { label: "迷宫训练", kind: "html", featured: true, url: "students/2026_A/课程源码/class_A_7/赵小溪/maze.html" },
          ],
        },
        {
          student: "齐乐水",
          title: "小线虫闯迷宫",
          files: [
            { label: "运行作品", kind: "html", featured: true, url: "students/2026_A/课程源码/class_A_7/齐乐水/小线虫闯迷宫.html" },
          ],
        },
      ],
    },
  ],
};
