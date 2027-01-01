globalThis.DigUIBrandPrompts = ({ slug, copy, hasEdits }) => {
  const brands = {
    "cohere": {
      name: "Cohere",
      zh: "用宽松的开场留白衬托核心任务，在对比鲜明的横幅中呈现操作过程。用等宽标签对齐输入、结果与判断依据。",
      en: "Frame the main task with generous space and show the process in a contrasting band. Align inputs, outcomes and supporting evidence with monospace labels.",
    },
    "elevenlabs": {
      name: "ElevenLabs",
      zh: "像杂志专访一样用场景摄影引出内容，让样例与说明紧邻。若有音频，把试听、名称与时长编成便于比较的一行。",
      en: "Open like a magazine interview with contextual photography. Keep examples beside their captions. For audio, group playback, name and duration in a comparable row.",
    },
    "minimax": {
      name: "MiniMax",
      zh: "让简洁的首屏与醒目的药丸形主按钮形成对比。用渐变色块区分核心能力，每块聚焦一个例子和相应操作。",
      en: "Pair a spare opening with a prominent pill action. Use gradient panels to distinguish capabilities, each centered on one example and its related action.",
    },
    "mistral.ai": {
      name: "Mistral AI",
      zh: "借鉴落日山景的纵深，用分层渐变把主图引向标题。让正文回到安静的阅读区，页尾用横向色带呼应开场。",
      en: "Borrow the depth of a mountain scene at sunset. Lead from image to headline with layered gradients, quiet the reading area and echo the opening with a horizontal band at the foot.",
    },
    "ollama": {
      name: "Ollama",
      zh: "让居中短标题和一个主要入口引导用户开始，在其下紧接最短可用示例。把必要条件和详细说明排成简明指南。",
      en: "Pair a centered heading with one starting action and the shortest useful example below it. Present prerequisites and details as a concise guide.",
    },
    "opencode.ai": {
      name: "OpenCode",
      zh: "借鉴终端手册的等宽排版，让章节、示例和注释沿同一左边线排列。先给出最短操作路径，再解释预期结果。",
      en: "Align sections, examples and notes on a single edge like a terminal manual. Use monospace type and show the shortest path to a result before explaining it.",
    },
    "replicate": {
      name: "Replicate",
      zh: "用大号标题提出可立即体验的任务。把用户的选择和对应结果放在同一视野，主操作旁保留调整空间。",
      en: "Lead with an oversized invitation to try the product. Keep user choices and their results in one view, leaving room for adjustments beside the main action.",
    },
    "runwayml": {
      name: "Runway",
      zh: "用全幅影像和精简字幕引导浏览，让作品成为视觉中心。按镜头节奏组织内容，把相关操作放在当前内容附近。",
      en: "Lead with full-bleed media and spare captions. Sequence content like shots in a reel and keep actions beside the current work.",
    },
    "together.ai": {
      name: "Together AI",
      zh: "用一条渐变带衬托主张，再进入层级清楚的说明区。需要比较时，给不同方案安排同样的列宽、单位和阅读顺序。",
      en: "Frame the main claim with a gradient band before moving into a structured explanation. For comparisons, give alternatives consistent columns, units and reading order.",
    },
    "voltagent": {
      name: "VoltAgent",
      zh: "借鉴编辑器的分栏结构，让步骤与结果并排可查。突出当前阶段，让读者能沿结果追溯到对应输入。",
      en: "Borrow an editor’s split view to place steps beside outcomes. Emphasize the current stage and make each result traceable to its input.",
    },
    "x.ai": {
      name: "xAI",
      zh: "用几何标题和大块留白聚焦一个问题。以细描边药丸承载下一步操作，在关键内容出现时才引入局部渐变。",
      en: "Focus on one question with geometric type and broad negative space. Use a fine outlined pill for the next action and reserve local gradients for a key reveal.",
    },
    "bmw-m": {
      name: "BMW M",
      zh: "用全幅动态摄影表现力量和方向，以粗壮大写标题稳定画面。紧接着用一组可核实的关键数据和细节特写解释体验。",
      en: "Convey force and direction through full-bleed action photography anchored by bold capitals. Follow with verifiable figures and close-ups that explain the experience.",
    },
    "bmw": {
      name: "BMW",
      zh: "以宽幅实景图和稳健标题开场。需要比较时统一各选项的视角、参数顺序和主操作位置，便于逐项判断。",
      en: "Pair wide contextual imagery with measured headlines. When comparing options, keep viewpoints, specification order and primary actions consistent.",
    },
    "bugatti": {
      name: "Bugatti",
      zh: "用低调打光保留主体轮廓与周围留白，配合疏朗的大写标题。由整体到材质再到工艺，逐段展示细节。",
      en: "Use low-key lighting, generous space and widely tracked capitals. Reveal the whole silhouette before moving into materials and craftsmanship.",
    },
    "ferrari": {
      name: "Ferrari",
      zh: "借鉴电影分镜，从全景过渡到人物视角与工艺特写。用短标题串起章节，再用清晰的平面排版呈现详细信息。",
      en: "Move from a wide establishing shot to a personal viewpoint and close-up details. Connect scenes with short titles before presenting the facts in a clear flat layout.",
    },
    "lamborghini": {
      name: "Lamborghini",
      zh: "沿主体轮廓安排斜切构图，让局部特写逐步揭示结构。用大写标题强化方向感，让主要操作成为唯一醒目的行动入口。",
      en: "Follow the subject’s silhouette with diagonal crops and reveal structure through close-ups. Use uppercase titles to reinforce direction and give the main action sole visual priority.",
    },
    "renault": {
      name: "Renault",
      zh: "交替使用强对比版块和日常场景。需要选择时，用形状和文字标明当前选项，把配置差异放在控件附近。",
      en: "Alternate high-contrast sections with everyday scenes. For choices, mark selection with shape and text and keep configuration differences beside the controls.",
    },
    "tesla": {
      name: "Tesla",
      zh: "每个视口聚焦一项产品体验。顶部放简短名称和关键信息，底部安排主要行动，切换场景时保持文字与控件位置稳定。",
      en: "Give each viewport a single product scene with essential details above and main actions below. Keep type and controls steady as the scene changes.",
    },
    "airtable": {
      name: "Airtable",
      zh: "用大块分区讲清同一流程在不同角色眼中的重点。若有多种视图，保持记录顺序和选中项可追踪。",
      en: "Use broad sections to show how different roles approach the same process. When views change, make the same record and its selection easy to follow.",
    },
    "clay": {
      name: "Clay",
      zh: "用圆润标题和黏土质感插画串起内容。把起点、关键变化和结果排成相连的模块，便于逐步理解。",
      en: "Link content with rounded type and clay-like illustrations. Connect the starting point, key change and outcome in a sequence of modules.",
    },
    "figma": {
      name: "Figma",
      zh: "让剪纸感的大块图形衬托核心对象。若有编辑任务，将常用工具与对象属性放在两侧，批注紧贴所指内容。",
      en: "Frame the main object with oversized paper cutouts. For editing tasks, place tools and properties on opposite sides and attach notes to their subjects.",
    },
    "framer": {
      name: "Framer",
      zh: "让页面像一块正在工作的画板，以紧排大标题衬托成品预览。编辑场景用选中框和控点标出可操作对象，主按钮遵循目录规范。",
      en: "Treat the page like a working artboard with tightly set headings and a finished preview. In editing views, use selection bounds and handles for editable objects. Follow the catalog for primary actions.",
    },
    "miro": {
      name: "Miro",
      zh: "借鉴开放白板，用便签式内容块和连线表达关系。用清晰的分组边界突出当前区域，给相关批注留出空间。",
      en: "Borrow an open whiteboard composition with note-like blocks and connectors. Define the current group through its boundary and leave space for related notes.",
    },
    "webflow": {
      name: "Webflow",
      zh: "让结构说明与成品效果相互对应，用稳定的网格区分层次。若已有响应式预览，突出同一对象在各尺寸下的变化。",
      en: "Pair a structured explanation with the finished result on a consistent grid. In a responsive preview, highlight how the same object changes across sizes.",
    },
    "cursor": {
      name: "Cursor",
      zh: "从简短的产品主张过渡到真实界面。以连续局部特写呈现用户意图、关键变化和确认结果，让读者能比较前后差异。",
      en: "Follow a concise proposition with a real interface. Use successive close-ups to connect intent, the key change and confirmation in a clear before-and-after comparison.",
    },
    "expo": {
      name: "Expo",
      zh: "用轻柔的渐变从开场引向技术说明，将每个步骤与对应预览放在一起，以紧凑状态标签指出下一步。",
      en: "Ease from the opening into technical details with a soft gradient. Pair each step with its preview and use compact status labels to identify what comes next.",
    },
    "lovable": {
      name: "Lovable",
      zh: "让一个低门槛的起始操作占据页面中心，用简短示例减少犹豫。若支持修改，让结果和调整入口相邻。",
      en: "Center one approachable starting action and offer a short example. Where refinement is available, keep the result and adjustment controls together.",
    },
    "raycast": {
      name: "Raycast",
      zh: "借鉴命令面板的紧凑列表，用统一列宽对齐图标、动作名和已有快捷键。突出键盘选中行，在附近提示可用操作。",
      en: "Borrow the compact rows of a command palette. Align icons, action names and existing shortcuts. Emphasize the keyboard selection and show available actions nearby.",
    },
    "superhuman": {
      name: "Superhuman",
      zh: "从沉浸式人物主视觉过渡到精练的工作区。借鉴收件箱的阅读顺序，对齐来源、摘要和时间，让高频操作紧邻当前内容。",
      en: "Move from an immersive portrait into a focused workspace. Borrow the scan order of an inbox to align source, summary and time with common actions nearby.",
    },
    "vercel": {
      name: "Vercel",
      zh: "让几何网格和局部渐变衬托产品主张。把一次操作的起点、进度和最终预览连起来，读者能沿同一路径核对结果。",
      en: "Use a geometric grid and a localized gradient to frame the product promise. Link an action, its progress and its final preview into one traceable path.",
    },
    "warp": {
      name: "Warp",
      zh: "借鉴终端区块，把每次输入与对应输出组成一组。用简短标签保留上下文，将下一步操作放在阅读路径末端。",
      en: "Group each input with its output like a terminal block. Keep context in short labels and place the next action at the end of the reading path.",
    },
    "clickhouse": {
      name: "ClickHouse",
      zh: "突出一项有依据的性能指标。把测量条件、示例和结果放在一起，读者可直接复核；主操作紧邻证明材料。",
      en: "Lead with a verified performance metric. Group conditions, examples and results for inspection and place the main action beside the evidence.",
    },
    "composio": {
      name: "Composio",
      zh: "用细边框整理相邻模块，沿阅读方向串起选择、连接和结果。让当前位置通过编号和连线清晰可辨。",
      en: "Separate adjacent modules with fine borders and connect choices to outcomes in reading order. Use numbering and connecting lines to show the current position.",
    },
    "hashicorp": {
      name: "HashiCorp",
      zh: "用统一的模块网格展示一组相关能力。按相同顺序介绍用途、运行方式与资料入口，保留各模块的身份标识。",
      en: "Use a consistent modular grid for related capabilities. Preserve each module’s identity while aligning purpose, operation and links to further resources.",
    },
    "mongodb": {
      name: "MongoDB",
      zh: "用醒目的横幅引出一条上手路径，再切换到适合阅读的说明区。将示例、步骤与实际结果紧密配对。",
      en: "Introduce a single path to getting started in a strong opening band. Follow with a readable explanation that pairs examples and steps with real results.",
    },
    "posthog": {
      name: "PostHog",
      zh: "把说明组织成易读的工程笔记，在页边用原创手绘插图作批注。让每个结论靠近支撑它的图表或例子。",
      en: "Present explanations as readable engineering notes with original hand-drawn margin illustrations. Keep each conclusion close to its supporting chart or example.",
    },
    "sanity": {
      name: "Sanity",
      zh: "用层次分明的面板关联内容结构与实际呈现。若已有编辑区，让选中的字段和预览中的对应位置相互呼应。",
      en: "Use layered panels to connect content structure to the finished view. For editing tasks, link the active field to its corresponding position in the preview.",
    },
    "sentry": {
      name: "Sentry",
      zh: "用少量插画引导读者进入紧凑的信息区。按影响程度突出重点，让上下文、证据和下一步操作靠近当前条目。",
      en: "Use restrained illustration to introduce a compact information area. Prioritize by impact and keep context, evidence and the next action near the selected item.",
    },
    "supabase": {
      name: "Supabase",
      zh: "用分区展示从首次操作到获得结果的过程。让相关工具、示例和说明始终围绕用户当前选择的对象展开。",
      en: "Show the journey from first action to result in distinct sections. Keep related tools, examples and explanations centered on the user’s current selection.",
    },
    "airbnb": {
      name: "Airbnb",
      zh: "把已有的关键筛选条件整合为醒目的搜索入口。用留白充足的圆角图片网格呈现内容，在固定位置展示名称和决策信息。",
      en: "Group existing filters into a prominent search control. Present content in an airy grid of rounded images with consistent positions for names and decision details.",
    },
    "meta": {
      name: "Meta",
      zh: "用宽幅生活摄影展示产品如何融入日常。并列展示时统一视角，图片下方紧凑排列差异、关键事实和相关操作。",
      en: "Show how the product fits everyday life with broad lifestyle photography. Keep viewpoints consistent and group differences, key facts and actions beneath each image.",
    },
    "shopify": {
      name: "Shopify",
      zh: "先用真实用户场景说明目标，再用实际界面展示如何完成任务。让主操作贯穿叙事区与功能区，保持前后连贯。",
      en: "Introduce the goal through a real customer story, then show how the interface supports it. Carry a consistent main action from the story into the working view.",
    },
    "starbucks": {
      name: "Starbucks",
      zh: "让产品特写与简短介绍交替出现。按场景组织推荐内容，将已有的选择和操作放在对应图片旁。",
      en: "Alternate product close-ups with short introductions. Organize recommendations by occasion and keep available choices and actions beside the relevant image.",
    },
    "binance": {
      name: "Binance",
      zh: "在紧凑的列表和图表间保持统一的选择状态。让对象、时间范围与关键读数彼此对应，变化方向同时用符号和文字标明。",
      en: "Keep selection consistent between compact lists and charts. Align the subject, time range and key readings, using signs and text to convey direction.",
    },
    "coinbase": {
      name: "Coinbase",
      zh: "采用营销页的编辑节奏，用简洁标题和留白突出产品价值。每段聚焦一个可信的使用场景，让支撑材料与下一步行动相邻。",
      en: "Use an editorial marketing layout with concise headlines and ample space. Give each section one credible use case and keep supporting material close to the next action.",
    },
    "kraken": {
      name: "Kraken",
      zh: "用紧排粗体标题和清晰的主操作建立首屏重点。以柔和的面板承托产品预览，用字号区分关键数值、说明和辅助操作。",
      en: "Pair tightly set bold headings with a clear main action. Frame the product preview in a soft panel and distinguish key figures, explanations and supporting actions through type scale.",
    },
    "mastercard": {
      name: "Mastercard",
      zh: "用圆形图片和大圆角横幅讲述用户场景。让生活摄影与简短价值说明相邻，按真实需求分组内容，便于继续探索。",
      en: "Tell user stories through circular image crops and generously rounded banners. Pair lifestyle imagery with concise benefits and group content around real needs.",
    },
    "revolut": {
      name: "Revolut",
      zh: "将核心体验集中在一幅移动端预览中，以大块分区区分服务。进入具体任务时，把主要数值、当前状态与下一步收拢到一个面板。",
      en: "Focus on one mobile preview and use large sections to distinguish services. During a task, bring key values, current status and the next action together in one panel.",
    },
    "wise": {
      name: "Wise",
      zh: "优先为手机排版。用醒目的大字对照用户最关心的结果，把影响判断的条件放在旁边。若需要确认，先展示完整摘要，再给出圆润的主按钮。",
      en: "Design for mobile first. Compare the outcomes users care about in large type, with the conditions that affect them nearby. Where confirmation is required, show a full summary before the rounded primary action.",
    },
    "ibm": {
      name: "IBM",
      zh: "用严格的列网格、平直边界和细分隔线组织复杂信息。按决策顺序排列说明、规格和补充资料，让操作入口易于定位。",
      en: "Organize complex information with a precise column grid, square edges and fine rules. Sequence explanations, specifications and resources in decision order with predictable actions.",
    },
    "nvidia": {
      name: "NVIDIA",
      zh: "让技术主视觉聚焦一项核心能力，再用清晰分区展开原理、应用场景与可验证的比较。图表就近标明对比条件。",
      en: "Center a technical visual on one capability. Follow with sections for principles, use cases and verifiable comparisons. Label comparison conditions next to the charts.",
    },
    "pinterest": {
      name: "Pinterest",
      zh: "内容以图片为主时，用保留原始比例的瀑布流组织浏览。将常用操作放在每项的相同位置，返回列表时保留阅读位置。",
      en: "For image-led content, preserve native proportions in a masonry feed. Keep common actions in consistent positions and retain the browsing position on return.",
    },
    "playstation": {
      name: "PlayStation",
      zh: "借鉴预告片的节奏，用强对比章节从沉浸场景过渡到产品细节。一次突出一个主题，让预览与当前可用操作保持同步。",
      en: "Use the pacing of a trailer to move from immersive scenes to product details in contrasting chapters. Focus on one subject at a time and keep its preview and actions in sync.",
    },
    "spacex": {
      name: "SpaceX",
      zh: "让全幅影像主导首屏，英文大写标题用紧行距、宽字距。将状态与主操作放在画面留白处，有时间线时按先后展示关键节点。",
      en: "Lead with full-bleed imagery. Use tight line spacing and wide letter spacing for uppercase headlines. Position status and actions in negative space and order any milestones chronologically.",
    },
    "spotify": {
      name: "Spotify",
      zh: "让封面或主图成为视觉中心。用紧凑列表组织浏览，突出当前条目并保留持续操作区，让用户切换内容时仍能看到进度。",
      en: "Let cover art or a key image anchor the view. Use a compact list for browsing, mark the active item and keep ongoing controls and progress visible as users explore.",
    },
    "theverge": {
      name: "The Verge",
      zh: "用表现力强的标题和一张关键图片突出头条，旁边用紧凑的时间流组织更新。让栏目标签和时间便于扫读。",
      en: "Lead with expressive headlines and one dominant image. Organize updates in a compact chronological feed alongside it, keeping categories and times easy to scan.",
    },
    "uber": {
      name: "Uber",
      zh: "把核心输入与相关情境预览并排呈现。按用户决策顺序组织现有字段，对齐各选项的关键差异，并让下一步操作始终清晰。",
      en: "Pair the main inputs with a contextual preview. Arrange existing fields in decision order, align differences across options and make the next action easy to find.",
    },
    "vodafone": {
      name: "Vodafone",
      zh: "用宽幅人物摄影和大标题引出用户需求。比较方案时对齐关键权益与适用条件，让选择入口紧贴相应方案。",
      en: "Introduce the user need with wide portrait photography and a large headline. For comparisons, align benefits and conditions and keep each action beside its option.",
    },
    "wired": {
      name: "WIRED",
      zh: "用高窄衬线标题和有力主图构成杂志封面式开场。用栏线区分摘要和元信息，正文保持舒适行宽，延伸阅读按主题归类。",
      en: "Open like a magazine cover with a tall condensed serif headline and strong image. Separate summaries and metadata with rules, keep lines comfortable and group further reading by topic.",
    },
    "dig": {
      name: "Dig",
      zh: "让当前运行状态和可执行操作占据首要位置。关联任务、执行记录和输出，异常时把原因与恢复入口放在一起。",
      en: "Put the current run state and available actions first. Connect tasks, logs and outputs, pairing failures with a reason and recovery action.",
    },
    "editorial": {
      name: "Editorial",
      zh: "在纸感画布上用衬线标题与引语建立叙事节奏。用等宽序号和批注串起章节，将下一步行动放在结论附近。",
      en: "Set a narrative rhythm with serif headlines and pull quotes on a paper-like surface. Connect sections with monospaced numbers and notes and place the next action near the conclusion.",
    },
    "mono": {
      name: "Mono",
      zh: "借鉴文档索引的整齐基线，用细线分组。让编号、版本和状态采用等宽排版，正文保持清晰的无衬线层级。",
      en: "Borrow the orderly baseline of a document index and group items with fine rules. Use monospace for identifiers, versions and states and a clear sans-serif hierarchy for prose.",
    },
    "cal": {
      name: "Cal.com",
      zh: "把可选项与当前选择的摘要并排排列，明确标示可用状态和选中项。将确认入口放在摘要附近，减少反复核对。",
      en: "Place available options beside a summary of the current selection. Distinguish availability from selection and keep confirmation near the summary to reduce repeated checks.",
    },
    "intercom": {
      name: "Intercom",
      zh: "用一条真实用户问题引出后续内容。沿对话式阅读顺序组织说明、处理进度和下一步，让相关上下文留在读者视野内。",
      en: "Start with a real user question. Present explanations, progress and next steps in conversational order and keep the relevant context in view.",
    },
    "mintlify": {
      name: "Mintlify",
      zh: "让轻盈插画和渐变引导用户找到内容入口。长文阅读时保持章节定位清晰，把说明、示例与预期结果放在一起。",
      en: "Use a light illustration and gradient to frame the starting point. For long reading tasks, keep section navigation clear and pair explanations with examples and expected results.",
    },
    "notion": {
      name: "Notion",
      zh: "用轻松的线稿插画引出协作场景。工作区用层级目录和可组合的内容块组织信息，保留清晰的阅读与编辑路径。",
      en: "Introduce collaboration with light line illustrations. In a workspace, organize information with a hierarchical outline and modular blocks, keeping reading and editing paths clear.",
    },
    "resend": {
      name: "Resend",
      zh: "让精致的衬线标题与紧凑技术内容形成对比。把最短操作示例与实际结果相邻呈现，让用户能追踪一次操作的完成状态。",
      en: "Contrast a refined serif headline with compact technical content. Pair a short usage example with its actual result and make completion status easy to trace.",
    },
    "zapier": {
      name: "Zapier",
      zh: "用相连的图标串起已有流程，按触发条件、处理步骤和结果排列模块。主要操作靠近起点，反馈紧贴对应步骤。",
      en: "Connect existing steps with icons and arrange modules by trigger, processing and outcome. Keep the main action near the start and feedback beside its step.",
    },
    apple: {
      name: "Apple",
      zh: "用居中的产品特写和一句短标题开场，让留白突出产品轮廓。每段用一个真实场景解释一项功能，在用户理解价值后给出主要操作。",
      en: "Open with a centered product close-up and a short headline. Frame the silhouette with space. Show one feature per use case and offer the main action when its value is clear.",
    },
    "linear.app": {
      name: "Linear",
      zh: "用真实产品界面展示核心工作流。让列表、详情与高频操作紧密衔接，用细分隔线、紧凑排版和明度层级引导视线。",
      en: "Show the core workflow through a real product interface. Link lists, details and frequent actions with fine dividers, compact type and tonal hierarchy.",
    },
    claude: {
      name: "Claude",
      zh: "以纸面质感和衬线标题引出用户的问题。控制正文行宽，用自然的阅读节奏串联解释与示例，让主要操作紧随示例。",
      en: "Introduce a user question with a paper texture and a serif headline. Keep lines comfortable, alternate explanations with examples and place the main action after the example.",
    },
    stripe: {
      name: "Stripe",
      zh: "在营销首屏用渐变网格衬托轻字重标题，配合真实产品界面说明核心能力。数据区域用清晰的实底和等宽数字对齐读数。",
      en: "Frame a light headline with a gradient mesh in the marketing hero. Explain capabilities with the actual product UI and align data on solid surfaces with tabular figures.",
    },
    nike: {
      name: "Nike",
      zh: "借鉴运动摄影的动势，用大号粗体短标题呼应主体方向。若有商品区，用简洁网格对齐品名、价格和选购入口，让图片成为视觉重点。",
      en: "Borrow the motion of sports photography and align a bold short headline with the subject’s direction. For shopping sections, align product details and actions in a clean image-led grid.",
    },
  };
  const brand = brands[slug];
  if (!brand) return;
  const root = document.documentElement;
  const t = (zh, en) => root.lang.startsWith("zh") ? zh : en;
  const { name } = brand;

  function promptText(design, custom) {
    const task = design ? t(
      `请用 $dig-ui 借鉴 ${name} 的设计语言，为我的产品设计并实现页面。按实际任务选择 Layout、Blocks 和必要的 Effects。`,
      `Use $dig-ui to design and implement a page inspired by ${name}. Choose a Layout, Blocks and any necessary Effects for my actual task.`,
    ) : t(
      `请用 $dig-ui 把 ${name} 的视觉风格应用到我的现有页面。保留信息架构、布局、文案和交互，只调整配色、字体、间距、材质和组件外观。`,
      `Use $dig-ui to apply the visual language of ${name} to my existing page. Preserve the information architecture, layout, copy and interactions. Adjust only colors, typography, spacing, materials and component appearance.`,
    );
    const source = t(
      `以 ${slug} Brand Catalog 为唯一基础目录，按其规范处理视觉细节。保留我自己的品牌名称、Logo、产品素材和业务流程。`,
      `Use the ${slug} Brand Catalog as the sole base catalog for visual details. Keep my own brand name, logo, product assets and workflows.`,
    );
    const colors = custom && t(
      "除我明确指定的颜色外，优先用随附 Brand Lab ZIP 中的 custompalette 覆盖对应颜色角色，未覆盖的角色沿用目录默认值。",
      "Unless I specify a color, use the custompalette in the attached Brand Lab ZIP for each supplied color role. Keep catalog defaults only for remaining roles.",
    );
    return globalThis.DigUIPrompt({ t, task, source, colors, direction: design && t(brand.zh, brand.en) });
  }

  const update = globalThis.DigUICatalogPromptPicker({
    copy, hasEdits, promptText, t,
    label: () => t("使用此品牌风格", "Use this brand style"),
    heading: design => design
      ? t(`借鉴 ${name} 的设计语言创建页面`, `Design a page inspired by ${name}`)
      : t(`保留现有布局，应用 ${name} 风格`, `Apply the ${name} style to the existing layout`),
    zipLabel: () => t("导出配色 ZIP", "Export palette ZIP"),
    exportZip: () => document.querySelector("#brand-lab [data-palette-export]").click(),
  });
  // Brand Lab writes applied color roles directly to the root element.
  new MutationObserver(update).observe(root, { attributeFilter: ["style"] });
};
