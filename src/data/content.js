export const profile = {
  name: '徐若彤',
  age: '23岁',
  phone: '182-7065-7655',
  email: '2287532449@qq.com',
  subtitle: 'AI 产品 · 内容生态 · 商业化',
  summary: '兼备产品&运营双视角，深耕平台方内容生态的AI能力应用者，擅长用AI能力将需求落地至真实业务场景。',
}

export const capabilities = [
  {
    title: 'AI 能力',
    tags: ['Vibe Coding', '知识库 RAG', 'Prompt 调优', 'Workflow & Agent 搭建', '模型评测'],
  },
  {
    title: '产品能力',
    tags: ['Demo 快速验证', '竞品调研', 'AB 实验', '埋点设计', '指标体系搭建', '异动归因'],
  },
  {
    title: '数据分析',
    tags: ['SQL 取数', 'Excel 高级函数', '看板搭建'],
  },
  {
    title: '综合能力',
    text: '工作主动积极，具备自驱力与owner意识；擅长基于业务结构化思考和分析；能够快速判断工作优先级并及时响应、机动调整。',
  },
]

export const internships = [
  {
    id: 'aigc',
    company: '快手',
    role: '商业化内容广告产品 - 产品经理',
    period: '2026.04 - 至今',
    responsibility: '围绕游戏商业化场景，建设AIGC平台优化内容供给质量、提升直播间转化效率，综合驱动流水增长。',
    project: '项目一：游戏垂类AIGC创意生产平台0→1建设',
    portfolio: [
      { type: 'image', src: '/assets/portfolio/aigc-ai-creation.png', title: 'AI 创作', description: '从创作需求输入开始，支持选择游戏并补充指定情节与特定要求，串联脚本生成和视频生成流程。' },
      { type: 'image', src: '/assets/portfolio/aigc-knowledge-base.png', title: '游戏知识库', description: '以主线情节、核心玩法、游戏卖点、典型场景、核心角色、画面风格与音效等结构化字段沉淀游戏知识。' },
      { type: 'image', src: '/assets/portfolio/aigc-video-assets.png', title: '视频资产管理', description: '集中管理已生成的视频素材，展示游戏、视频编号、时长及推送状态，并支持批量下载与推送。' },
      { type: 'image', src: '/assets/portfolio/aigc-publish-list.png', title: '推送列表', description: '记录面向 DSP 与达人账号的素材推送任务，支持按视频、游戏、账号与状态检索并查看失败原因。' },
      { type: 'image', src: '/assets/portfolio/aigc-performance.png', title: '视频效果回收', description: '回收流水、万播收益、曝光、播放与 PLC 点击率等指标，并提供素材明细，形成生成到效果验证的闭环。' },
    ],
    sections: [
      { label: '背景', text: '针对站内游戏视频素材供给不足、质量不稳定的问题，通过为DSP与推广达人提供一站式AIGC创意生产平台，降低素材生产门槛、提升规模化供给效率，从供给侧助力广告创意与达人素材的产量、质量双提升。' },
      { label: '主要产出 ① MVP链路搭建与价值验证', text: '从0-1搭建AI视频生产Workflow，跑通“需求输入→游戏知识与内容范式RAG→脚本生成→视频素材生成→成片发布与数据回收”最小可用闭环；完成并发布10+Demo视频，条均plc点击率高达5.66%、万播收益6.25元，优于同期大盘及同粉段素材表现，验证链路的商业化可行性；' },
      { label: '主要产出 ② prompt与生成效果调优', text: '通过分析badcase，拆解关键环节的质量问题，针对性地优化生产链路、各环节prompt、完善上下文，成功提升有效成片率28.6%→76.2%，显著降低人工返工与筛选成本。' },
      { label: '主要产出 ③ 产品设计与数据建设', text: '基于“监控并理解高热内容→构建知识库→制作AIGC素材→双端一键发布→数据回收→反哺迭代”的链路闭环，推动功能方案落地与研发协同；围绕游戏知识及内容范式，定义模型内容理解的结构化输出标准，为优质素材生成提供数据基础。' },
      { label: '主要产出 ④ 评估体系构建与评测', text: '搭建覆盖游戏内容一致性、玩法与卖点展示性、画面质量与AI生成稳定性等多维度的评估体系，实现定量&定性的双层评估；沉淀badcase分类及标注规范，形成“问题识别→数据沉淀→prompt及链路调优→效果验证”的迭代机制，持续提升素材生成质量与可用性。最终实现xxx（数据结果：效率、模型、业务指标）' },
    ],
  },
  {
    id: 'live',
    company: '快手',
    role: '商业化内容广告产品 - 产品经理',
    period: '2026.04 - 至今',
    responsibility: '围绕游戏商业化场景，建设AIGC平台优化内容供给质量、提升直播间转化效率，综合驱动流水增长。',
    project: '项目二：客户端直播间转化效率提升',
    portfolio: [
      { type: 'image', src: '/assets/portfolio/live-component-comparison.png', title: '直播间转化组件方案', description: '展示 3 秒出消耗卡、高留引导及提醒策略下的直播间组件形态与触达方式。' },
      { type: 'image', src: '/assets/portfolio/live-game-center.png', title: '间内小游戏中心场', description: '在直播间内展示主播当前游戏、主播推荐、用户玩过和热门游戏，缩短从观看到激活的路径。' },
      { type: 'image', src: '/assets/portfolio/live-watch-and-play.png', title: '边看边玩', description: '在游戏运行时保留直播小窗，实现直播内容消费与小游戏体验并行。' },
      { type: 'video', src: '/assets/portfolio/live-demo-01.mp4', title: 'AIGC Demo 01', description: '' },
      { type: 'video', src: '/assets/portfolio/live-demo-02-menggui-sushe.mp4', title: 'AIGC Demo 02｜猛鬼宿舍', description: '' },
      { type: 'video', src: '/assets/portfolio/live-demo-03.mp4', title: 'AIGC Demo 03', description: '' },
      { type: 'video', src: '/assets/portfolio/live-demo-04.mp4', title: 'AIGC Demo 04', description: '' },
    ],
    sections: [
      { label: '背景', text: '分账小游戏在直播场景的分发主要依赖通用组件，存在组件引导弱、用户转化效率低等问题。为提升直播分账流水及小游戏生态活跃度，负责直播间转化组件与生态能力的整体优化。' },
      { label: '主要产出 ① 需求设计', text: '结合竞品与跨业务调研，围绕“Feed 流预览→直播间观看→游戏激活→消费变现”核心链路，推动方案落地：新增简易直播间底部栏 Banner，前置游戏激活入口；升级间内大卡，强化点击引导；重构底部栏组件，打造间内小游戏中心场，并建设边看边玩能力，优化游戏与内容消费生态。' },
      { label: '主要产出 ② 埋点与指标建设', text: '搭建覆盖“曝光-点击-激活-变现”的埋点及指标体系，明确各组件的核心评估指标及口径，为方案迭代、效果回收提供数据基础。' },
      { label: '主要产出 ③ AB实验及收益结果', text: '设计多实验组 AB 方案，拆分验证简易直播间Banner、间内新版组件、生态能力与组合策略的增量效益，并通过AA验证分流均衡性。14天实验结果显示，方案对大盘收益产生显著正向提升：间内组件点击率1.49%→2.16%、用户激活人数提升499.1%，带动总流水提升127.1%、万播收益提升 124.3%，验证了其对业务增长的有效性。' },
    ],
  },
  {
    id: 'social',
    company: '快手',
    role: '生产社交产品 - 产品运营',
    period: '2025.08 - 2026.03',
    responsibility: '通过优化特效师供给及成长，助力完善产品基建，为其提供全生命周期支持，驱动业务核心指标提升。',
    project: '',
    portfolio: [],
    sections: [
      { label: '产品优化改造', text: '①客户端：通过竞品调研，输出功能优化方案，推动促活打卡自动化、等级成长激励等功能建设；②工具端：对比竞品创作工具，梳理生态差异及工具能力差距，并通过调研收集用户需求，盘点产品迭代方向；协助编写产品使用手册。' },
      { label: '头部引入试跑', text: '①站外头部引入：通过线索挖掘、筛选建联，成功引入站外头部特效师15人、召回双栖失活特效师11人；助力冷启成长，其中13人跃迁至L4+，打造3个showcase在社群推广；②精细化运营：通过日常建联及问题反馈，支持引入特效师持续活跃、促产；成功验证引入链路高效可行，并沉淀引入SOP，为后续机构引入提供范式。' },
    ],
  },
]

export const education = [
  { school: '对外经济贸易大学（211，双一流）', degree: '金融（硕士）', period: '2025.09-2027.06' },
  { school: '江西财经大学（一本）', degree: '金融学（学士）', period: '2021.09-2025.06' },
]
