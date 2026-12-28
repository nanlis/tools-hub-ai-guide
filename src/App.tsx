import { useEffect, useRef, useState } from "react";
import "./App.css";
import {flushSync} from "react-dom";

type CategoryId =
  "chat" | "image" | "video" | "audio" | "code" | "office" | "ppt" | "agent";



type Tool = {
  id: number;
  name: string;
  category: CategoryId;
  tagline: string;
  description: string;
  price: "免费" | "免费增值" | "付费";
  score: number;
  url: string;
  tags: string[];
  isNew?: boolean;
};
const tools: Tool[] = [
  {
    id: 1,
    name: "Claude",
    category: "chat",
    tagline: "长文档分析和写作助手",
    description: "适合长上下文阅读、总结、写作、代码协作。",
    price: "免费增值",
    score: 4.8,
    url: "https://claude.ai",
    tags: ["长文", "写作"],
  },
  {
    id: 2,
    name: "ChatGPT",
    category: "chat",
    tagline: "通用 AI 助手",
    description: "问答、写作、代码解释、资料整理和工作流自动化。",
    price: "免费增值",
    score: 4.9,
    url: "https://chatgpt.com",
    tags: ["聊天", "代码"],
  },
  {
    id: 3,
    name: "DeepSeek",
    category: "chat",
    tagline: "推理和中文问答",
    description: "适合中文问答、代码解释、数学和复杂推理。",
    price: "免费增值",
    score: 4.7,
    url: "https://chat.deepseek.com",
    tags: ["推理", "中文"],
  },
  {
    id: 4,
    name: "Gemini",
    category: "chat",
    tagline: "Google 多模态助手",
    description: "适合搜索、文档、图片和 Google 生态任务。",
    price: "免费增值",
    score: 4.6,
    url: "https://gemini.google.com",
    tags: ["多模态"],
  },
  {
    id: 5,
    name: "Grok",
    category: "chat",
    tagline: "X 平台实时信息助手",
    description: "适合实时热点、社媒内容和趋势判断。",
    price: "付费",
    score: 4.3,
    url: "https://grok.com",
    tags: ["实时"],
  },
  {
    id: 6,
    name: "Kimi",
    category: "chat",
    tagline: "长文本阅读助手",
    description: "适合长文档、PDF、网页和中文资料整理。",
    price: "免费增值",
    score: 4.5,
    url: "https://kimi.moonshot.cn",
    tags: ["长文"],
  },
  {
    id: 7,
    name: "Midjourney",
    category: "image",
    tagline: "高质量视觉生成",
    description: "适合海报、概念图、广告视觉和风格探索。",
    price: "付费",
    score: 4.8,
    url: "https://www.midjourney.com",
    tags: ["图片", "设计"],
  },
  {
    id: 8,
    name: "Flux",
    category: "image",
    tagline: "高质量开源图像模型",
    description: "适合写实图片、产品图和创意视觉生成。",
    price: "免费增值",
    score: 4.6,
    url: "https://blackforestlabs.ai",
    tags: ["开源"],
  },
  {
    id: 9,
    name: "Stable Diffusion",
    category: "image",
    tagline: "可控图像生成",
    description: "适合本地部署、模型微调和复杂图像工作流。",
    price: "免费",
    score: 4.6,
    url: "https://stability.ai",
    tags: ["本地"],
  },
  {
    id: 10,
    name: "Adobe Firefly",
    category: "image",
    tagline: "商用设计图像生成",
    description: "适合品牌设计、广告素材和 Adobe 工作流。",
    price: "免费增值",
    score: 4.4,
    url: "https://firefly.adobe.com",
    tags: ["商用"],
  },
  {
    id: 11,
    name: "Canva AI",
    category: "image",
    tagline: "模板化营销设计",
    description: "适合社媒图、PPT、广告和轻量设计。",
    price: "免费增值",
    score: 4.6,
    url: "https://www.canva.com/ai",
    tags: ["模板"],
  },
  {
    id: 12,
    name: "Runway",
    category: "video",
    tagline: "AI 视频创作套件",
    description: "文生视频、视频编辑、抠像和扩展画面。",
    price: "免费增值",
    score: 4.7,
    url: "https://runwayml.com",
    tags: ["视频", "剪辑"],
  },
  {
    id: 13,
    name: "Kling",
    category: "video",
    tagline: "高质量视频生成",
    description: "适合短视频、镜头生成和画面延展。",
    price: "免费增值",
    score: 4.5,
    url: "https://klingai.com",
    tags: ["短视频"],
  },
  {
    id: 14,
    name: "Pika",
    category: "video",
    tagline: "创意视频生成",
    description: "适合动画、社媒短片和快速视频原型。",
    price: "免费增值",
    score: 4.4,
    url: "https://pika.art",
    tags: ["动画"],
  },
  {
    id: 15,
    name: "HeyGen",
    category: "video",
    tagline: "数字人与视频翻译",
    description: "适合口播视频、数字人和多语言营销内容。",
    price: "付费",
    score: 4.4,
    url: "https://www.heygen.com",
    tags: ["数字人"],
    isNew: true,
  },
  {
    id: 16,
    name: "Suno",
    category: "audio",
    tagline: "AI 音乐生成",
    description: "用提示词生成歌曲、配乐和社媒音频。",
    price: "免费增值",
    score: 4.6,
    url: "https://suno.com",
    tags: ["音乐"],
  },
  {
    id: 17,
    name: "ElevenLabs",
    category: "audio",
    tagline: "AI 语音和配音",
    description: "高质量语音合成、配音和音色克隆。",
    price: "免费增值",
    score: 4.7,
    url: "https://elevenlabs.io",
    tags: ["配音"],
  },
  {
    id: 18,
    name: "Udio",
    category: "audio",
    tagline: "歌曲和音乐生成",
    description: "适合生成完整歌曲、音乐片段和创意 Demo。",
    price: "免费增值",
    score: 4.4,
    url: "https://www.udio.com",
    tags: ["歌曲"],
    isNew: true,
  },
  {
    id: 19,
    name: "Cursor",
    category: "code",
    tagline: "AI 原生代码编辑器",
    description: "代码库问答、补全、重构和聊天式编程。",
    price: "免费增值",
    score: 4.8,
    url: "https://cursor.com",
    tags: ["IDE"],
  },
  {
    id: 20,
    name: "Claude Code",
    category: "code",
    tagline: "终端编程代理",
    description: "适合在真实代码库里规划、修改和验证。",
    price: "付费",
    score: 4.7,
    url: "https://www.anthropic.com/claude-code",
    tags: ["Agent"],
  },
  {
    id: 21,
    name: "GitHub Copilot",
    category: "code",
    tagline: "IDE 代码助手",
    description: "补全、解释、测试和 GitHub 工作流集成。",
    price: "付费",
    score: 4.5,
    url: "https://github.com/features/copilot",
    tags: ["IDE"],
  },
  {
    id: 22,
    name: "Windsurf",
    category: "code",
    tagline: "AI 编程工作区",
    description: "适合多文件编辑、代码理解和前端开发。",
    price: "免费增值",
    score: 4.4,
    url: "https://windsurf.com",
    tags: ["编辑器"],
  },
  {
    id: 23,
    name: "Perplexity",
    category: "office",
    tagline: "带来源的答案搜索",
    description: "适合调研、溯源、竞品研究和新闻追踪。",
    price: "免费增值",
    score: 4.7,
    url: "https://www.perplexity.ai",
    tags: ["搜索"],
  },
  {
    id: 24,
    name: "NotebookLM",
    category: "office",
    tagline: "资料库问答",
    description: "上传资料后做问答、摘要和研究笔记。",
    price: "免费",
    score: 4.5,
    url: "https://notebooklm.google.com",
    tags: ["资料"],
  },
  {
    id: 25,
    name: "Notion AI",
    category: "office",
    tagline: "文档和知识库助手",
    description: "团队文档总结、改写、任务和知识整理。",
    price: "付费",
    score: 4.5,
    url: "https://www.notion.com/product/ai",
    tags: ["知识库"],
  },
  {
    id: 26,
    name: "飞书 AI",
    category: "office",
    tagline: "协作文档助手",
    description: "适合会议、文档、项目和团队协作场景。",
    price: "免费增值",
    score: 4.3,
    url: "https://www.feishu.cn",
    tags: ["协作"],
  },
  {
    id: 27,
    name: "Jasper",
    category: "ppt",
    tagline: "营销写作助手",
    description: "适合广告、邮件、博客和品牌内容生成。",
    price: "付费",
    score: 4.3,
    url: "https://www.jasper.ai",
    tags: ["营销"],
  },
  {
    id: 28,
    name: "Copy.ai",
    category: "ppt",
    tagline: "销售和营销文案",
    description: "适合邮件、社媒、落地页和销售话术。",
    price: "免费增值",
    score: 4.2,
    url: "https://www.copy.ai",
    tags: ["文案"],
  },
  {
    id: 29,
    name: "Gamma",
    category: "ppt",
    tagline: "AI 演示文稿生成",
    description: "输入主题生成演示、页面和提案初稿。",
    price: "免费增值",
    score: 4.5,
    url: "https://gamma.app",
    tags: ["PPT"],
  },
  {
    id: 30,
    name: "Coze",
    category: "agent",
    tagline: "可视化 Agent 搭建",
    description: "适合创建聊天机器人、工作流和插件应用。",
    price: "免费增值",
    score: 4.4,
    url: "https://www.coze.com",
    tags: ["Agent"],
  },
  {
    id: 31,
    name: "Dify",
    category: "agent",
    tagline: "AI 应用开发平台",
    description: "适合搭建 RAG、工作流和企业内部 AI 应用。",
    price: "免费增值",
    score: 4.5,
    url: "https://dify.ai",
    tags: ["RAG"],
  },
  {
    id: 32,
    name: "n8n",
    category: "agent",
    tagline: "自动化工作流",
    description: "连接工具、模型和 API，搭建自动化流程。",
    price: "免费增值",
    score: 4.4,
    url: "https://n8n.io",
    tags: ["自动化"],
  },
];

const gufengGallery = [
  { src: "gufeng-gallery-01.jpg", title: "雨巷执伞", tone: "冷青夜景" },
  { src: "gufeng-gallery-02.jpg", title: "案前执笔", tone: "书房光影" },
  { src: "gufeng-gallery-03.jpg", title: "竹林斗笠", tone: "青绿武侠" },
  { src: "gufeng-gallery-04.jpg", title: "月下回眸", tone: "湖面冷光" },
  { src: "gufeng-gallery-05.jpg", title: "廊下听雨", tone: "园林夜色" },
  { src: "gufeng-gallery-06.jpg", title: "庭院静坐", tone: "浅蓝纱衣" },
  { src: "gufeng-gallery-07.jpg", title: "石阶青衫", tone: "莫兰迪绿" },
  { src: "gufeng-gallery-08.jpg", title: "雪夜红衣", tone: "红白对比" },
];

type HeroVideo = {
  src: string;
  posterSrc?: string;
  portraitSrc?: string;
  label: string;
  tone: string;
  layout?: "center" | "performer" | "lifestyle" | "battle" | "tranquil" | "studio";
};

const heroVideos: HeroVideo[] = [
  {
    src: "seedance-courtyard-swords-clean-optimized.mp4",
    posterSrc: "seedance-courtyard-swords-poster.webp",
    label: "雪院剑阵",
    tone: "Seedance 2.0",
  },
  {
    src: "grok-live-16x9.mp4",
    portraitSrc: "grok-live-9x16.mp4",
    label: "排练室现场",
    tone: "贝斯 Live",
    layout: "performer",
  },
  {
    src: "cloud-platform-duel.mp4",
    posterSrc: "cloud-platform-duel-poster.webp",
    label: "夕照交锋",
    tone: "武侠决斗",
    layout: "battle",
  },
  {
    src: "cloud-palace-flythrough.mp4",
    label: "云上仙宫",
    tone: "御剑穿行",
  },
  {
    src: "grok-home-lifestyle.mp4",
    label: "居家光影",
    tone: "生活方式",
    layout: "lifestyle",
  },
  {
    src: "creek-gathering.mp4",
    posterSrc: "creek-gathering-poster.webp",
    label: "溪边拾光",
    tone: "古风生活感",
    layout: "tranquil",
  },
  { src: "storm-spell-rain.mp4", label: "风暴仙侠", tone: "强冲击开屏" },
  {
    src: "ai-outfit-conversation.mp4",
    posterSrc: "ai-outfit-conversation-poster.webp",
    label: "AI 试衣对话",
    tone: "多套造型切换",
    layout: "studio",
  },
  { src: "lantern-market-mask.mp4", label: "灯市狐面", tone: "夜市氛围" },
  { src: "seedance-portrait-sword.mp4", label: "执剑人像", tone: "竖屏裁切" },
  {
    src: "late-night-conversation.mp4",
    posterSrc: "late-night-conversation-poster.webp",
    label: "深夜来访",
    tone: "生活流叙事",
    layout: "lifestyle",
  },
  { src: "seedance-palace-battle.mp4", label: "仙门大战", tone: "大场面法术" },
  { src: "ancient-mystery-night.mp4", label: "雨夜古风", tone: "冷蓝电影感" },
  { src: "mountain-qin.mp4", label: "云海抚琴", tone: "东方意境" },
];
const heroVideoBase = "/hero-videos";
const workflows = [
  {
    title: "Seedance 2.0 视频工作流",
    tag: "AI 视频",
    text: "从镜头主题、角色一致性到成片筛选，把短视频生成做成可复用流程。",
    tools: ["Midjourney", "Kling", "Runway", "ElevenLabs"],
    query: "视频",
    category: "video" as CategoryId,
    tweetUrl: "https://x.com/Soranlan/status/2020288614467264961",
  },
  {
    title: "Open Design + Codex",
    tag: "设计交付",
    text: "用高质量参考拆设计，再在真实前端里实现、截图、验证，而不是只停在效果图。",
    tools: ["Claude", "Cursor", "Claude Code", "Perplexity"],
    query: "代码",
    category: "code" as CategoryId,
    tweetUrl: "https://x.com/Soranlan/status/2056555870159589631",
  },
  {
    title: "普通人 SOP",
    tag: "可复制方法",
    text: "把账号、工具、素材、发布这些琐碎步骤拆到能照着做的粒度。",
    tools: ["Perplexity", "NotebookLM", "Dify", "n8n"],
    query: "资料",
    category: "office" as CategoryId,
    tweetUrl: "https://x.com/Soranlan/status/2052583510754623735",
  },
];

const proofCards = [
  {
    title: "AI 女孩流水线拆解",
    metric: "33.2万曝光",
    text: "从内容生产、流量机制到商业风险，拆开一条高曝光 AI 内容流水线。",
    tweetUrl: "https://x.com/Soranlan/status/2058356078157631966",
  },
  {
    title: "KFC 视觉风格封面",
    metric: "8531互动",
    text: "从视觉参考到提示词落地，复用一套高表现品牌封面方法。",
    tweetUrl: "https://x.com/Soranlan/status/2060546435301679490",
  },
  {
    title: "GPT Image 可编辑 PSD",
    metric: "3230互动",
    text: "把模型更新落地成设计师和内容创作者可继续编辑的 PSD 工作流。",
    tweetUrl: "https://x.com/Soranlan/status/2048591383397605824",
  },
  {
    title: "OpenViking / OpenClaw",
    metric: "2770互动",
    text: "拆解开源模型的真实成本、使用风险与可落地场景。",
    tweetUrl: "https://x.com/Soranlan/status/2023607485425218022",
  },
];

function App() {
  const [activeVideo, setActiveVideo] = useState(0);
  const [shouldLoadHeroVideo, setShouldLoadHeroVideo] = useState(false);
  const [isPortraitViewport, setIsPortraitViewport] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(orientation: portrait)").matches,
  );
  useEffect(() => {
    const orientation = window.matchMedia("(orientation: portrait)");
    const updateOrientation = () => setIsPortraitViewport(orientation.matches);
    if (typeof orientation.addEventListener === "function") {
      orientation.addEventListener("change", updateOrientation);
      return () => orientation.removeEventListener("change", updateOrientation);
    }
    orientation.addListener(updateOrientation);
    return () => orientation.removeListener(updateOrientation);
  }, []);

  useEffect(() => {
    const idleWindow = window as unknown as {
      requestIdleCallback?: (
        callback: () => void,
        options?: { timeout?: number },
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    if (idleWindow.requestIdleCallback && idleWindow.cancelIdleCallback) {
      const idleHandle = idleWindow.requestIdleCallback(
        () => setShouldLoadHeroVideo(true),
        { timeout: 1200 },
      );
      return () => idleWindow.cancelIdleCallback?.(idleHandle);
    }

    const timeoutHandle = window.setTimeout(
      () => setShouldLoadHeroVideo(true),
      300,
    );
    return () => window.clearTimeout(timeoutHandle);
  }, []);

  function showNextVideo() {
    setActiveVideo((current) => (current + 1) % heroVideos.length);
  }

  const activeHeroVideo = heroVideos[activeVideo];
  const activeHeroVideoSrc =
    isPortraitViewport && activeHeroVideo.portraitSrc
      ? activeHeroVideo.portraitSrc
      : activeHeroVideo.src;
  const isPerformerHero = activeHeroVideo.layout === "performer";
  const isLifestyleHero = activeHeroVideo.layout === "lifestyle";
  const isBattleHero = activeHeroVideo.layout === "battle";
  const isTranquilHero = activeHeroVideo.layout === "tranquil";
  const isStudioHero = activeHeroVideo.layout === "studio";
  const heroClassName = [
    "cinema-hero",
    isPerformerHero && "cinema-hero--performer",
    isLifestyleHero && "cinema-hero--lifestyle",
    isBattleHero && "cinema-hero--battle",
    isTranquilHero && "cinema-hero--tranquil",
    isStudioHero && "cinema-hero--studio",
    isPortraitViewport && "cinema-hero--portrait",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <main className="app">
      <section
        className={heroClassName}
        aria-label={
          isPerformerHero
            ? "排练室贝斯演奏开屏"
            : isLifestyleHero
              ? "居家生活方式开屏"
              : isBattleHero
                ? "夕照武侠交锋开屏"
                : isTranquilHero
                  ? "溪边古风生活开屏"
                  : isStudioHero
                    ? "AI 试衣对话开屏"
                    : "古风 AI 视觉开屏"
        }
      >
        <video
          className="cinema-video"
          src={shouldLoadHeroVideo ? `${heroVideoBase}/${activeHeroVideoSrc}` : undefined}
          poster={
            activeHeroVideo.posterSrc
              ? `${heroVideoBase}/${activeHeroVideo.posterSrc}`
              : undefined
          }
          autoPlay={shouldLoadHeroVideo}
          muted
          playsInline
          preload={shouldLoadHeroVideo ? "auto" : "none"}
          onEnded={showNextVideo}
          key={activeHeroVideoSrc}
        />
        <div className="cinema-shade" />
        <div className="cinema-content">
          <p className="cinema-kicker">Soran · AI Workflow Lab</p>
          <h1>Soran</h1>
          <p>
            拆普通人也跑得起的 AI 内容工作流。AI
            热点、工具实测、生图视频、Prompt/SOP，只展示跑通后的方法。
          </p>
          <div className="cinema-actions">
            <a href="#top">看工作流</a>
            <a className="secondary-link" href="#cases">
              看高表现案例
            </a>
          </div>
        </div>
        <div className="video-switcher" aria-label="切换开屏视频">
          {heroVideos.map((video, index) => (
            <button
              className={activeVideo === index ? "active" : ""}
              type="button"
              key={`${video.src}:${video.portraitSrc ?? ""}`}
              onClick={() => setActiveVideo(index)}
            >
              <span>{video.label}</span>
              <em>{video.tone}</em>
            </button>
          ))}
        </div>
        <a className="scroll-cue" href="#top" aria-label="向下查看主页">
          ↓
        </a>
      </section>
<Studio /></main>)}
export default App;
const hub="https://github.com/nanlis/soran-kling-action"
const media="/films/"
const zip=hub+"/releases/download/v1.0.1/soran-kling-action-v1.0.1.zip"
const films=[
 {name:["奥特曼对阵哥斯拉","Ultraman vs. Godzilla"],id:"2135739550110793829",
 note:["从银红色的肩膀往右看。前景的手臂和远处的吊机，给这场对决标出了距离。","Follow the silver shoulder toward the cranes. That gap gives the first strike room to travel."],
 prompt:["用我的港口首帧写 4 秒近战。镜头留在出拳者肩后，吊机保持可见。后脚推地，腰肩依次转动。第 3 秒拳头压进胸甲，甲片内陷后水雾才散开。对手退半步，护栏弯曲。只给视频正文。","Write a 4-second fight from my harbor still. Stay behind the attacker’s shoulder. Keep the cranes visible. Drive from the back foot, then rotate the hips and shoulder. At second three the chest plate dents before the mist bursts out. A half-step back bends the railing. Video prompt only."]},
 {name:["银红巨人与三头翼兽","The Three-Headed Beast"],id:"2135930997355196560",
 note:["盯住高架桥的消失点。三颗头同时入画时，桥面给了眼睛一条稳定的参照线。","Watch where the overpass disappears. Its edge gives the eye a fixed reference as three heads enter the frame."],
 prompt:["基于城市首帧写 6 秒连续镜头。防守者在左，翼兽在右。前两秒只有中间的头前探，接着靠楼的头沿外墙绕行，玻璃依次落下。最后两秒防守者看见碎玻璃，转肩格挡。第三颗头对准桥面，三条颈根相连。","Write a continuous 6-second city shot. Defender left, beast right. Only the middle head lunges in the first two seconds. The next head slips along the wall, dislodging glass. In the last two seconds the defender sees the shards and turns to block. The third head watches the bridge. Keep all three necks attached."]},
 {name:["EVA 初号机与多足巨兽","Unit-01 and the Giant"],id:"2136481854308135335",
 note:["先看路面，再看巨兽。坦克、车道线和雨水，能让观众在几帧之内判断出巨物的尺寸。","Look down first. The tank, lane markings and rain establish scale before the creature fills the frame."],
 prompt:["用雨天街道首帧写 5 秒低机位长镜头。镜头贴着车道线，保留前景车辆。巨兽前足落在车后，柏油下陷，水纹传到镜头前，车门弹开。左侧机体屈膝，脚底滑过一截白线才稳住。声音只保留雨、闷响和铰链声。","Write a single 5-second shot at road level in the rain. Keep the car in the foreground. A giant foot lands behind it. Asphalt sinks, ripples reach the lens and the door swings open. The machine on the left bends its knees and slides across a lane stripe before stopping. Rain, thud and hinge sounds only."]}
]
const sources=[
 ["黄宗宁 / Serva","https://github.com/huangserva/ae-motion-to-ai-skill","把后期效果写成可复用指令","Reusable motion recipes"],
 ["Arvin","https://x.com/Arvin010717/status/2132812405474500880","首帧与镜内动作","First frames and impacts"],
 ["南鸢 / Nuyoah","https://github.com/nuyoah-ai-works/kling45-anime-director","分镜与连续性检查","Continuity checks"],
 ["泊舟 / Behind the Page","https://behindthe.page/","出海产品案例研究","Independent web products"]
]
const contents = [
  ["cases", "放映室", "Films"],
  ["skill", "Skill", "Skill"],
  ["visual-lab", "画廊", "Art"],
  ["proof", "笔记", "Notes"],
  ["tools", "工具", "Tools"],
  ["contact", "合作", "Brief"],
] as const

function SwordMark() {
  return <img className="sword-mark" src="/brand/soran-sword.svg" width="185" height="91" alt="SoraN" />
}

function StudioNav({english, onLanguage}: {english: boolean; onLanguage: () => void}) {
  const bar = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState("cases")

  useEffect(() => {
    const sections = contents.map(([id]) => document.getElementById(id)!)
    function trackSection() {
      const line = (bar.current?.offsetHeight ?? 0) + 24
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const visible = sections.filter(section => section.getBoundingClientRect().top <= line)
      setCurrent(atEnd ? "contact" : visible.at(-1)?.id ?? "cases")
    }
    trackSection()
    window.addEventListener("scroll", trackSection, { passive: true })
    window.addEventListener("resize", trackSection)
    return () => {
      window.removeEventListener("scroll", trackSection)
      window.removeEventListener("resize", trackSection)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function outside(event: Event) {
      if (!bar.current?.contains(event.target as Node)) setOpen(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    const large = matchMedia("(min-width: 761px)")
    const close = () => setOpen(false)
    large.addEventListener("change", close)
    document.addEventListener("keydown", escape)
    document.addEventListener("pointerdown", outside)
    document.addEventListener("focusin", outside)
    window.addEventListener("hashchange", close)
    return () => {
      large.removeEventListener("change", close)
      document.removeEventListener("keydown", escape)
      document.removeEventListener("pointerdown", outside)
      document.removeEventListener("focusin", outside)
      window.removeEventListener("hashchange", close)
    }
  }, [open])

  return (
    <nav ref={bar} aria-label={english ? "Studio sections" : "站内目录"}>
      <div className="nav-inner">
        <a className="signature" href="#top" onClick={() => setOpen(false)}
           aria-label={english ? "SoraN · Back to menu" : "SoraN · 回到目录"}>
          <SwordMark />
          <span>AI Workflow Lab</span>
        </a>
        <button ref={trigger} type="button" className="section-toggle"
                aria-expanded={open} aria-controls="studio-links"
                onClick={() => setOpen(!open)}>
          {english ? "Menu" : "目录"}<span aria-hidden="true" />
        </button>
        <div className="studio-links" id="studio-links" data-open={open}>
          {contents.map(([id, cn, en]) =>
            <a key={id} href={"#" + id} aria-current={current === id ? "location" : undefined}
               onClick={() => setOpen(false)}>{english ? en : cn}</a>)}
        </div>
        <button className="language" type="button" onClick={() => {setOpen(false); onLanguage()}}
                aria-label={english ? "切换至中文" : "Switch to English"}>
          {english ? "中文" : "EN"}
        </button>
      </div>
    </nav>
  )
}

function Studio(){
 const [lang,L]=useState(()=>Number(new URLSearchParams(location.search).get("lang")==="en"))
 const t=(cn:string,en:string)=>lang?en:cn
 const [i,I]=useState(()=>Math.max(0,["#film1","#film2","#film3"].indexOf(location.hash)))
 const [q,Q]=useState("")
 const [saved,S]=useState<number[]>(()=>{try{const a=JSON.parse(localStorage.getItem("soran-tool-favorites")||"[]");return Array.isArray(a)?a:[]}catch{return []}})
 const [only,O]=useState(false)
 const [copy,C]=useState("")
 const [fail,F]=useState(false)
 const [photo,P]=useState(-1)
 const f=films[i]
 const prompt="$soran-kling-action "+f.prompt[lang]
 const list=tools.filter(a=>(!only||saved.includes(a.id))&&[a.category,a.name,a.description,a.tagline,...a.tags].join(" ").toLowerCase().includes(q.trim().toLowerCase()))
 const notes=[...workflows,...proofCards]
 const titles=["Seedance 2.0 workflow","Open Design + Codex","From idea to publishing","AI character production","KFC cover study","Editable PSD layers","OpenViking / OpenClaw"]
 const brief=t("你好 SoraN，我想合作的项目是___。参考作品《"+f.name[0]+"》。发布平台___，时长与画幅___，交付日期___，预算范围___，已有素材及授权范围___。","Hi SoraN, my project is ___. Reference: "+f.name[1]+". Platform ___, duration and aspect ratio ___, deadline ___, budget range ___, assets and usage rights ___.")
 async function put(s:string){try{await navigator.clipboard.writeText(s);C(s)}catch{window.prompt(t("请复制","Copy"),s)}}
 useEffect(() => {
   function jump() {
     const id = location.hash.slice(1)
     const film = /^film([123])$/.exec(id)
     if (film) {
       I(Number(film[1]) - 1)
       F(false)
       document.getElementById("cases")?.scrollIntoView()
     } else if (id === "top" || contents.some(([key]) => key === id)) {
       document.getElementById(id)?.scrollIntoView()
     }
   }
   jump()
   window.addEventListener("hashchange", jump)
   return () => window.removeEventListener("hashchange", jump)
 }, [])
 useEffect(()=>{if(photo>=0)(document.getElementById("lightbox") as HTMLDialogElement)?.showModal()},[photo])
 return <div className="studio27" lang={lang?"en":"zh-CN"} id="top">
 <StudioNav english={Boolean(lang)} onLanguage={() => {
   const url = new URL(location.href)
   if (lang) url.searchParams.delete("lang")
   else url.searchParams.set("lang", "en")
   history.replaceState(null, "", url)
   L(1-lang)
 }} />
 <section id="cases">
 <small>01　/　SCREENING ROOM</small>
 <h2>{lang ? "Three fights, three camera problems." : <>一场打斗，<span>三个镜头问题。</span></>}</h2>
 <div className="screen">
 <div><video key={i} controls playsInline preload="none" poster={media+(i+1)+".jpg"} src={media+(i+1)+".mp4"} aria-label={f.name[lang]} onError={(e)=>{const v=e.currentTarget;if(v.src.startsWith(location.origin+"/films/")){v.src="https://nanlis.github.io/soran-kling-action/"+(i+1)+".mp4";v.play().catch(()=>{})}else F(true)}}/>
 {fail&&<p>{t("视频加载失败，请使用下方下载或原帖链接。","Playback failed. Try the download or original post below.")}</p>}
 <div className="links"><span>0{i+1} / 03　·　00:45</span><a href={"https://x.com/i/status/"+f.id}>{t("X 原帖","X post")} ↗</a><a href={hub+"/releases/download/v1.0.1/"+(i+1)+".mp4"}>MP4 ↓</a></div></div>
 <aside>{films.map((v,k)=><button key={v.id} aria-pressed={i===k} onClick={()=>{flushSync(()=>{I(k);F(false)});document.querySelector<HTMLVideoElement>("#cases video")?.play().catch(()=>{});history.replaceState(null,"","#film"+(k+1))}}><img alt="" loading="lazy" src={media+(k+1)+".jpg"}/><span><small>0{k+1}　/　{[["冲击","视线","尺度"],["Impact","Focus","Scale"]][lang][k]}</small>{lang ? v.name[1] : v.name[0].split(/(?=对阵|与)/).map(part => <span className="title-part" key={part}>{part}</span>)}</span></button>)}
 <p>{f.note[lang]}</p></aside></div>
 </section>
 <section id="skill">
 <small>02　/　KLING 4.5　·　v1.0.1</small>
 <div className="pair"><div><h2>{t("可灵动作导演","Kling Action Director")}</h2>
 <p>{t("给一张起始图和一个动作，得到分镜、受力过程与声音建议。换一部片，对应练习也会跟着换。","Turn a still and an action into shot timing, physical reactions and sound cues. Select a film to change the exercise.")}</p>
 <div className="buttons"><a href={zip}>{t("免费下载 Skill","Download free")} ↓</a><a href={hub}>GitHub ↗</a></div>
 <details><summary>{t("怎么安装和使用？","Install and use")}</summary><p>{t("解压后将 soran-kling-action 文件夹放进用户主目录下的 .agents/skills/，重新打开 Codex 并选择该技能。附上首帧，粘贴练习，按自己的素材改写。生成视频需另用可灵。","Unzip into ~/.agents/skills/soran-kling-action/ with SKILL.md directly inside. Restart Codex, select the skill, attach your image and paste the exercise. Render separately in Kling.")}</p></details></div>
 <article><small>{t("改写练习 · 非原始生成词","NEW EXERCISE")}　/　0{i+1}</small><h3>{f.name[lang]}</h3><p>{prompt}</p><button onClick={()=>put(prompt)}>{copy===prompt?t("已复制 ✓","Copied ✓"):t("复制练习提示词","Copy prompt")}</button></article></div>
 </section>
 <section id="visual-lab"><small>03　/　FRAME STUDIES</small><h2>{t("光落在人物身上","Studies in light")}</h2>
 <div className="gallery">{gufengGallery.map((v,k)=><button key={v.src} onClick={()=>P(k)}><img loading="lazy" src={"/gufeng/"+v.src} alt={v.title}/><span>0{k+1}　{lang?["Rain","Desk","Bamboo","Moon","Corridor","Garden","Steps","Snow"][k]:v.title}</span></button>)}</div>
 <dialog id="lightbox" onClose={()=>P(-1)} onClick={e=>e.currentTarget.close()}>{photo>=0&&<><img src={"/gufeng/"+gufengGallery[photo].src} alt={gufengGallery[photo].title}/><button>{t("关闭","Close")} ×</button></>}</dialog>
 </section>
 <section id="proof"><small>04　/　FIELD NOTES</small><h2>{t("工作流笔记","Workflow notes")}</h2>
 <div className="pair"><div><h3>{t("我的实操记录","From my desk")}</h3>{notes.map((n,k)=><a className="row27" key={n.tweetUrl} href={n.tweetUrl}>{lang?titles[k]:n.title} <span>↗</span></a>)}</div>
 <div><h3>{t("我在向谁学习","Further reading")}</h3>{sources.map(([name,url,cn,en])=><a className="row27" key={url} href={url}>{name}<span>{t(cn,en)} ↗</span></a>)}
 <a className="row27" href="https://x.com/servasyy_ai/status/2034078130919665749">Serva / X <span>{t("Agent 记忆复盘","Agent memory review")} ↗</span></a></div></div></section>
 <section id="tools"><small>05　/　TOOL INDEX</small><h2>{t("创作工具库","Creator tools")}</h2>
 <div className="search27"><input type="search" aria-label={t("搜索工具","Search tools")} placeholder={t("搜索工具名、用途、标签","Search by name or category")} value={q} onChange={e=>Q(e.target.value)}/><button aria-pressed={only} onClick={()=>O(!only)}>{only?"★":"☆"} {t("收藏","Saved")} · {saved.length}</button></div>
 <div className="tools27">{list.map(a=><div key={a.id}><a href={a.url}>{a.name} ↗<small>{lang?a.category:a.tagline}</small></a><button aria-label={t("收藏 ","Save ")+a.name} aria-pressed={saved.includes(a.id)} onClick={()=>{const v=saved.includes(a.id)?saved.filter(x=>x!==a.id):[...saved,a.id];S(v);try{localStorage.setItem("soran-tool-favorites",JSON.stringify(v))}catch{}}}>{saved.includes(a.id)?"★":"☆"}</button></div>)}</div>
 {!list.length&&<button onClick={()=>{Q("");O(false)}}>{t("没有匹配项 · 查看全部","No results · Show all")}</button>}</section>
 <section id="contact"><small>06　/　CONTACT</small><div className="pair"><div><h2>{t("一起拍一条片。","Let’s make a film.")}</h2><p>{t("品牌短片、AI 工具演示、创作流程合作。复制合作提纲，填好后在 X 联系我。","Brand films, tool demos and workflow collaborations. Copy the brief, fill it in and reach me on X.")}</p><a href="https://x.com/Soranlan">@Soranlan ↗</a></div>
 <article><p>{brief}</p><button onClick={()=>put(brief)}>{copy===brief?t("已复制 ✓","Copied ✓"):t("复制合作提纲","Copy brief")}</button></article></div></section>
 <footer>
   <div className="signoff">
     <SwordMark />
     <span>{t("保持好奇，持续创造。","Stay curious. Keep creating.")}</span>
   </div>
   <a href="#top">↑ {t("回到目录","Back to menu")}</a>
 </footer>
 </div>
}


