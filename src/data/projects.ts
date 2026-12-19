export interface Project {
  id: string;
  title: string;
  subtitle: string;
  platforms?: string[];
  description: string;
  techStack: string[];
  features: string[];
  architectureImage?: string;
  externalUrl?: string;
  ctaLabel?: string;
  iconImage?: string;
  designDecisions?: string[];
}

export const projects: Project[] = [
  {
    id: 'mvb-kings',
    title: 'MVB&Kings',
    subtitle: 'NBA Games with Friends',
    description: '和朋友选球员，赛后按真实比赛数据计分。查看好友排名，回顾个人战绩。',
    externalUrl: 'https://nbagames.liuyang19900520.com/',
    ctaLabel: '打开网页版',
    platforms: ['微信小程序 · 开发版', 'iOS · 已上传 TestFlight'],
    techStack: ['Taro', 'React', 'TypeScript', 'PostgreSQL'],
    features: [
      '创建或加入房间，和朋友各自选出球员组成阵容。',
      '比赛结束后，按球员在真实 NBA 比赛中的表现结算分数。',
      '在排行榜上比较得分，打开历史记录回看个人战绩。',
    ],
  },
  {
    id: 'arinoa',
    title: 'Arinoa',
    subtitle: 'iOS · 实时影像',
    description: '在 iPhone 上实时预览美颜效果，照片和视频都在本机处理。',
    techStack: ['iOS', 'Swift', 'SwiftUI', 'Metal', 'AVFoundation'],
    features: [
      '取景时就能看到美颜效果，拍照和录像都可以直接保存到相册。',
      '无需账号或网络连接，没有广告，也不收集个人数据。',
    ],
    externalUrl: 'https://github.com/liuyang19900520/arinoa',
    ctaLabel: '在 GitHub 查看',
  },
  {
    id: 'anwu-face',
    title: 'Anwu Face',
    subtitle: '自动化 · 照片归档',
    description: '从更新的照片里找出指定人物，按日期归档并私信提醒。',
    techStack: ['Python', 'InsightFace', 'GitHub Actions', 'Google Drive', 'LINE'],
    features: [
      '定时检查新照片，与设定的参考图进行人脸匹配。',
      '将匹配的照片按日期存入云端文件夹，完成后通过 LINE 发送私人通知。',
      '通过 GitHub Actions 定时运行，无需常驻服务器。',
    ],
  },
  {
    id: 'nba-ai-agent',
    title: 'NBA AI Agent',
    subtitle: 'AI · 篮球分析',
    description: '用 AI 分析 NBA 比赛数据，预测胜负并给出阵容建议。',
    techStack: ['Next.js', 'LangChain', 'LangSmith', 'Python', 'FastAPI', 'AWS'],
    features: [
      '综合多项比赛数据预测胜负，提供阵容优化建议。',
      '跟踪球员和球队的表现，实时更新排行榜。',
      '用 LangSmith 监测模型表现并调试调用过程。',
    ],
    architectureImage: '/nba-agent-architecture.png',
    externalUrl: 'https://nba-game.liuyang19900520.com/',
    designDecisions: [
      'LangChain Agent 负责编排分析工具，FastAPI 异步处理模型推理请求。',
      '用 LangSmith 在生产环境跟踪和调试每次调用。',
    ],
  },
  {
    id: 'words-maker',
    title: 'WordsMaker',
    subtitle: '语言工具 · 生词提取',
    description: '从英文论文和教材的 PDF 中提取生词，同步到欧路词典。',
    techStack: [
      'Next.js',
      'Python',
      'AWS Lambda',
      'DynamoDB',
      'Google Vision API',
      'Terraform',
      'GitHub Actions',
    ],
    features: [
      '上传 PDF 并指定页码，通过 Google Vision API 识别文字。',
      '用 spaCy 和 NLTK 识别实体、标注词性、还原词形，过滤停用词、标点和专有名词。',
      '用 DynamoDB 记录个人词频，与欧路词典的学习列表去重后导入新词。',
    ],
    architectureImage: '/words-marker-architecture.png',
    externalUrl: 'https://master.do1usm8cu9yli.amplifyapp.com/',
    designDecisions: [
      '通过 Lambda 函数 URL 提供服务，按使用量计费。',
      '同一仓库分别维护前端、后端和基础设施，使用 Terraform 管理资源，AWS Secrets Manager 管理密钥。',
      '后端由 GitHub Actions 构建 Docker 镜像并经 ECR 部署到 Lambda，前端通过 Amplify 部署。',
    ],
  },
  {
    id: 'kage-loop',
    title: 'Kage Loop',
    subtitle: 'iOS · 视频跟读',
    description: '循环播放一小段视频，练习跟读、听力或扒谱。',
    techStack: ['iOS', 'Swift', 'SwiftUI', 'AVFoundation'],
    features: [
      '在进度条上标记 A、B 两点，循环播放选定片段。',
      '为每个视频单独记单词，使用设备上的翻译功能。删除视频后仍保留笔记。',
      '按文件名自然排序，支持播放列表、0.8 到 1.2 倍变速、保持音高、快进或快退三秒、断点续播和锁屏播放。',
      '直接读取本地相册，不复制或上传视频。无需注册或联网，也没有广告或行为追踪。',
    ],
    externalUrl: 'https://apps.apple.com/jp/app/kage-loop/id6806611473',
    ctaLabel: '在 App Store 查看',
    iconImage: '/kage-loop-icon.png',
  },
];
