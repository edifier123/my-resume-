import {
  AcademicCapIcon,
  ArrowDownTrayIcon,
  BuildingOffice2Icon,
  CalendarIcon,
  FlagIcon,
  MapIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

import heroImage from '../images/header-background.webp';
import industrialNextDemoImage from '../images/portfolio/industrialnext-precision-insertion.jpg';
import porfolioImage1 from '../images/portfolio/portfolio-1.jpg';
import porfolioImage3 from '../images/portfolio/portfolio-3.jpg';
import porfolioImage4 from '../images/portfolio/portfolio-4.jpg';
import porfolioImage5 from '../images/portfolio/portfolio-5.jpg';
import porfolioImage6 from '../images/portfolio/portfolio-6.jpg';
import sim2exoDemoImage from '../images/portfolio/sim2exo-muscle-visualization.png';
import profilepic from '../images/profilepic.jpg';
import {
  About,
  ContactSection,
  ContactType,
  Hero,
  HomepageMeta,
  PortfolioItem,
  SkillGroup,
  Social,
  TestimonialSection,
  TimelineItem,
} from './dataDef';

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: '张星伟项目补充 | Embodied AI / VR·XR / Unity3D',
  description:
    '张星伟的项目补充材料页，聚焦具身智能数据采集、Unity XR 遥操作、人因工程仿真与工业机器人联调 Demo。',
};

/**
 * Section definition
 */
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Contact: 'contact',
  Portfolio: 'portfolio',
  Resume: 'resume',
  Skills: 'skills',
  Stats: 'stats',
  Testimonials: 'testimonials',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  imageSrc: heroImage,
  name: '张星伟',
  description: (
    <>
      <p>
        这页是放在简历后面的项目补充链接：少写教育和经历，多展示真实工程链路、Demo 证据、关键指标和我具体负责的部分。
      </p>
      <p>
        方向集中在{' '}
        <strong className="font-semibold text-white">Embodied AI / XR Teleoperation / Unity 工业仿真</strong>
        ：从手柄输入、机器人控制、数据采集到可视化评估，尽量把“做过项目”讲成“能落地的系统”。
      </p>
    </>
  ),
  actions: [
    {
      href: '/assets/resume.pdf',
      text: '打开正式简历',
      primary: true,
      Icon: ArrowDownTrayIcon,
    },
    {
      href: `#${SectionId.Portfolio}`,
      text: '看项目补充',
      primary: false,
    },
  ],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImageSrc: profilepic,
  description:
    '我目前围绕具身智能、人机交互与工业仿真方向做工程落地：从 Unity/OpenXR 前端遥操作、UDP/TCP 通信链路、AUBO 真机与仿真联调，到 episode 数据采集、LeRobot 格式转换和质量评估流水线；同时沉淀核电控制室、家电人体工效、外骨骼可视化等多类 Unity 工业仿真项目经验。',
  aboutItems: [
    {label: 'Location', text: '山西阳泉 / 北京', Icon: MapIcon},
    {label: 'Age', text: '25', Icon: CalendarIcon},
    {label: 'Identity', text: '中共党员', Icon: FlagIcon},
    {label: 'Direction', text: 'Embodied AI / VR·XR / Unity3D', Icon: SparklesIcon},
    {label: 'Study', text: '北京科技大学 硕士在读', Icon: AcademicCapIcon},
    {label: 'Recent', text: '遨博智能 具身智能软件实习生', Icon: BuildingOffice2Icon},
  ],
};

/**
 * Skills section
 */
export const skills: SkillGroup[] = [
  {
    name: 'Embodied AI & Robotics',
    skills: [
      {name: '机械臂 FK/IK、轨迹规划、视觉伺服', level: 9},
      {name: 'AUBO / MoveIt / RViz / MuJoCo / Gazebo', level: 8},
      {name: 'LeRobot 数据格式、模仿学习数据流', level: 8},
    ],
  },
  {
    name: 'Unity XR & Simulation',
    skills: [
      {name: 'Unity3D / C# / OpenXR / PICO XR', level: 9},
      {name: 'URDF、Blender、TriLib 三维资产链路', level: 8},
      {name: 'VR 交互、相机回传、数字孪生', level: 8},
    ],
  },
  {
    name: 'Engineering & Data Pipeline',
    skills: [
      {name: 'Python、异步并发、硬件通信脚本', level: 9},
      {name: 'UDP / TCP / WebSocket / Nginx', level: 8},
      {name: 'Linux、Docker、SQLite、MinIO、Git', level: 8},
    ],
  },
  {
    name: 'Human Factors & Research',
    skills: [
      {name: 'RULA / NUREG 人因评价范式', level: 9},
      {name: '多模态生理状态监测、PyTorch', level: 8},
      {name: 'CET-6、英文技术文档阅读与写作', level: 8},
    ],
  },
];

/**
 * Portfolio section
 */
export const portfolioItems: PortfolioItem[] = [
  {
    title: '采摘机器人 XR AUBO 遥操作与多模态数据采集平台',
    description:
      '面向农业采摘机器人，把 PICO/XR 手柄输入、PC-Service、C++ AUBO Bridge、AUBO SDK/Tool IO 采摘夹爪和 episode 数据采集拆成可独立运行的多进程链路。当前逻辑已由旧 UDP/Python 遥操升级为 input_mode=xr + motion_mode=servo_cartesian 的 C++ 主链路，右手 grip 激活机械臂、trigger 控制水果采摘爪，执行边界使用动态平滑与安全保护，操作手感更顺滑。',
    url: '#contact',
    image: porfolioImage1,
    videoSrc: '/assets/projects/xr-aubo-teleoperation.mp4',
    tags: ['PICO XR', 'AUBO SDK', 'C++ Bridge', 'servoCartesian', 'Tool IO 采摘夹爪', 'Episode Data'],
    architecture: [
      'PICO/XR 设备通过 TCP 63901 接入 RoboticsServiceProcess，PC-Service 解析 PXREA frame 并通过 gRPC 60061 发布 WatchServerFeedback。',
      'aubo_demo_sdk 订阅 XR feedback，解析手柄 pose/grip/trigger/A-B-X-Y，并通过内部 target API 下发到 AUBO SDK servoCartesian 或 MHR RTDE TCP pose。',
      'data_collection_app 作为独立采集进程复用同一 gRPC feedback，直连 AUBO SDK 只读 robot state，生成 manifest.json、events.jsonl、相机帧与 image_robot_states.txt。',
    ],
    details: [
      '重构遥操链路边界：PC-Service 专注 XR 连接与反馈流，Bridge 专注运动策略，采集模块独立记录 episode，降低单进程耦合和现场排查成本。',
      '实现右臂参考式遥操：首帧只锚定 controller/TCP reference，后续按手柄增量映射末端位姿；支持 base/tool 两种控制模式、菜单键切换、视角 yaw 与速度倍率调节。',
      '为采摘夹爪加入 trigger 阈值/迟滞逻辑：trigger 大于 0.7 闭合，小于 0.1 打开，通过 aubo_tool_io_fruit_picker 控制末端 Tool IO。',
      '沉淀数据采集链路：支持 XR、关节、TCP pose、trigger 命令、双相机 sidecar、图像与机器人状态时间戳对齐导出，便于后续 LeRobot/模仿学习数据整理。',
    ],
    highlights: [
      '当前配置默认使用 rate_hz=90、servo_cartesian_time=0.3、lookahead_time=0.03、gain=150，配合 0.03s 位置/姿态时间常数做动态平滑。',
      '加入 xr_sample_stale_threshold、activation_settle、首帧大位移拒绝、关节 step guard、watchdog stop 等安全保护，减少卡顿、突跳和误触发。',
      '从 Notion 架构和当前代码看，项目已从“能遥操”推进到“可稳定联调、可采集、可诊断、可部署”的工程化阶段。',
    ],
    improvements: [
      '增加网页项目详情页：补充真实采摘场景视频、架构图、数据流时序图、问题-方案-结果对照，形成可面试讲解的闭环案例。',
      '补充量化指标：端到端延迟、XR sample age、servo ret、目标-反馈误差、episode 掉帧率、双相机同步 delta_ms，用日志自动生成报告。',
      '扩展数据质量看板：对 events.jsonl、camera_frames.jsonl、image_robot_states.txt 做可视化校验，展示轨迹连续性、夹爪触发点和图像/状态对齐效果。',
      '后续可接入采摘任务层：目标果实识别、末端接近策略、自动/遥操混合控制、失败 episode 标注与 LeRobot 数据集清洗。',
    ],
  },
  {
    title: '家电人体尺寸仿真软件',
    description:
      '基于 Unity + C# 开发家电人体工效仿真软件，融合参数化数字人体、CAD/GLTF 家电模型导入、姿态 IK、碰撞检测和多维工效评价算法，在设计阶段完成可达性、可视性、操作舒适性、油烟机视线遮挡、冰箱/洗碗机装箱等评估。软件将原本依赖样机和人工经验的验证流程前移到数字化仿真阶段，支持分钟级方案配置、秒级/毫秒级评估输出，保守提升早期方案筛选迭代效率 5-10 倍，并减少重复打样与后期改模成本。',
    url: '#contact',
    image: porfolioImage6,
    videoSrc: '/assets/projects/home-appliance-ergonomics-demo.mp4',
    tags: ['Unity', 'C#', '数字人体', 'CAD/GLTF', 'FinalIK', 'SQLite', '碰撞检测', '工效学评估'],
    architecture: [
      'Unity 三维仿真层负责家居/家电场景、模型交互和可视化反馈；UGUI/TextMeshPro 承载复杂评估面板、表格和结果展示。',
      '业务层编排模型导入解析、人体姿态、可达/可视/舒适度/碰撞/装箱等评估流程，支持显控、取放物、油烟机、冰箱/洗碗机等专项分析。',
      '数据层基于 SQLite 和本地文件系统保存 CAD 元数据、人体尺寸、分析记录和导出文件；CADImportPro、UnityGLTF、FinalIK、Ultraleap 支撑三维资产和姿态能力。',
    ],
    details: [
      '接入 GB/T 10000-2023、GB/T 5703-2023、ISO/DTR 7250-2:2023(E) 等人体尺寸标准，支持标准百分位、固定类别、自定义人体和自定义数据库。',
      '支持 CAD/GLTF/GLB 模型导入，记录模型路径、上轴、网格精度、材质参数，并支持模型结构解析、部件树、可动件配置、爆炸图和距离测量。',
      '基于 FinalIK 实现人体姿态调节和关节角反算，结合姿势库、手势库和 Leap Motion 手部输入模拟真实使用动作。',
      '实现显控界面可视性/舒适性、取物放物、碰撞检测、油烟机视线遮挡、冰箱/洗碗机装箱等专项分析，并支持 RULA/REBA 风险评估扩展。',
    ],
    highlights: [
      '将家电尺寸验证从样机阶段前移到 3D 模型阶段，降低后期返工风险。',
      '参考汇报材料覆盖 6 类家电、近 50 类零部件解析，模块化结构便于扩展企业定制规则。',
      '毫秒级完成 14 关节 + 5 生物力学链舒适度解算，复杂方案可在 2-3 秒内输出优化建议。',
      '本地化计算与存储，敏感模型和设计算法数据不依赖云端上传。',
    ],
    improvements: [
      '早期方案迭代效率保守提升 5-10 倍，单次评估从传统样机阶段的数天/数周缩短为分钟级配置 + 秒级输出。',
      '减少对动捕服、压力垫等外部硬件的依赖，降低验证成本。',
      '通过可达性、舒适性、遮挡率、碰撞风险等量化指标，减少设计评审中的主观争议。',
      '一套人-机-环境模型可复用于冰箱、洗衣机、洗碗机、油烟机等多品类，降低重复建模成本。',
    ],
  },
  {
    title: '广利核 / 中广核 VRMR 核电控制室人因工程评估系统',
    description:
      '为核电控制室评估场景开发 VRMR 人因工程分析工具，基于 Unity 构建控制室三维仿真环境，支持 PC 与 VR 双模式操作，实现盘台、座椅、大屏、人体模型和外部设备模型的导入、布置、编辑、保存及人因分析。项目重点优化模型导入链路：将原 Pixyz 插件方案替换为 TriLib2 + Blender，实现运行时导入、轻量化缓存和多格式导出，将模型导入导出及轻量化成本从约 38000 元/席位/年降至约 700 元，成本降低约 54.3 倍。',
    url: '#contact',
    image: porfolioImage3,
    videoSrc: '/assets/projects/cgn-vrmr-control-room-demo.mp4',
    tags: ['Unity', 'C#', 'OpenXR', 'TriLib2', 'Blender', 'SQLite', '核电控制室', 'RULA/NUREG'],
    architecture: [
      '场景与生命周期层由 LoginScene/CaseScene、GameManager 和 Gamedata 管理控制室评估主流程、用户身份、权限和对象生命周期。',
      '模型导入与轻量化层由 ModelImportController、TriLib2 和 BlenderProcessor 负责运行时加载 OBJ/FBX/GLB/GLTF/STL/PLY/DAE 等模型并生成优化 GLB 缓存。',
      'PC 操作层提供文件浏览、导入、属性编辑、层级管理、删除确认和导出；VR 操作层基于 OpenXR + XR Interaction Toolkit 实现手柄射线 UI、模型浏览、导入和对象编辑。',
      '人因分析层集成容量、可达、可视、RULA 姿态评分和 NUREG 膝部/脚部净空计算；SQLite 保存模型源路径、优化路径、Transform、层级和人因参考信息。',
    ],
    details: [
      '负责模型导入方案选型与落地，将 Pixyz 商业插件替换为 TriLib2 + Blender 工具链，支持运行时模型导入、轻量化缓存生成和优化模型导出。',
      '负责 PC 与 VR 双模式交互开发：PC 端用于精细配置和属性管理，VR 端用于沉浸式审查、空间体验、手柄交互和现场演示。',
      '设计导入设备业务对象体系，包括 EquipmentData、ImportedEquipmentBinding、ImportedEquipmentRegistry、属性面板、场景绑定和持久化保存/恢复。',
      '参与 RULA 姿态风险、NUREG 净空、人因参考点和导入设备语义信息接入，使工具从三维展示升级为可量化评估系统。',
    ],
    highlights: [
      '模型导入成本从约 38000 元/席位/年降至约 700 元，成本降低约 54.3 倍，下降约 98.16%。',
      'Blender 可用时优先生成轻量化 GLB 缓存；Blender 不可用或优化失败时，对 TriLib2 可直接加载格式走 fallback 导入，保证评审现场可用性。',
      '同一套导入设备注册表和持久化数据结构同时服务 PC 与 VR，避免两套逻辑割裂。',
      'VR 模式内完成目录浏览、文件选择、运行时导入、盘台创建/切换、对象选择、移动旋转缩放、删除确认、导出确认和 RULA 状态反馈。',
    ],
    improvements: [
      '通过关闭不必要的相机、灯光、点云和元数据导入，限制贴图分辨率并启用网格优化，降低大型模型运行时加载压力。',
      '将外部导入模型抽象为 ImportedEquipment 业务对象，统一管理设备 ID、分类、语义类型、层级、Transform、人因参考点和分析参与状态。',
      '新增 VR 手柄射线 UI、模型目录下拉、导出/删除确认和对象选中反馈，提高沉浸式评审流程完整度。',
    ],
  },
  {
    title: 'Unity 数字人肌肉受力与外骨骼辅助效果可视化系统',
    description:
      '负责 Unity 数字人肌肉受力可视化与外骨骼辅助效果展示系统开发。项目面向外骨骼设计评估场景，构建“运动数据输入 → 人体姿态驱动 → 肌肉负载分析 → 热力图渲染 → 外骨骼助力状态展示”的实时演示链路；通过自定义 BiomechanicsFrame 协议接入关节姿态、肌肉受力和外骨骼助力数据，将肌肉 normalized_force / activation 映射到人体肌肉 Mesh 与 BlendShape，实现肌肉受力热力图、重点肌肉高亮、关节助力强度和接触状态联动展示。',
    url: '#contact',
    image: sim2exoDemoImage,
    videoSrc: '/assets/projects/sim2exo-muscle-visualization-demo.mp4',
    tags: ['Unity3D', 'C#', '数字人', '外骨骼', '肌肉受力可视化', '生物力学', '热力图', 'TCP JSON', 'RULA/REBA'],
    architecture: [
      '数据输入层支持离线 JSON 回放、TCP JSON 实时接入、Synthetic Demo 数据源；BiomechanicsFrame 统一封装 root_pose、joint_poses、muscle_states、exo_states 和 quality_flags。',
      'Sim2ExoRuntimeController 负责数据源选择、连接管理、帧缓冲、延迟统计和统一 Tick 更新，每帧按顺序驱动数字人姿态、肌肉热力图和外骨骼状态。',
      'HeatmapMuscleVisualizer 与 BlendShapeMuscleDeformer 根据 normalized_force / activation 驱动肌肉 Renderer 颜色和 BlendShape 权重，ExoskeletonStateApplier 根据 assist_level / contact_active 更新外骨骼部件。',
    ],
    details: [
      '设计 BiomechanicsFrame 数据协议，统一封装 root_pose、joint_poses、muscle_states、exo_states 和 quality_flags，支持离线回放、TCP JSON 实时接入和合成 Demo 数据源。',
      '实现肌肉受力热力图模块，根据 muscle_id 和 normalized_force 将仿真/生物力学数据映射到人体肌肉 Renderer，使用 MaterialPropertyBlock 动态更新颜色，突出高负荷肌群。',
      '实现 BlendShape 肌肉形变驱动，支持使用 activation / normalized_force 控制肌肉形变权重，增强肌肉收缩与受力变化的视觉表达。',
      '实现外骨骼辅助效果展示，根据 assist_level、assist_torque 和 contact_active 驱动外骨骼部件颜色、缩放和接触指示器，直观呈现不同关节的助力强度与接触状态。',
    ],
    highlights: [
      '打通数字人姿态、肌肉受力和外骨骼助力状态的 Unity 实时可视化链路。',
      '当前项目可展示 240+ 肌肉 Mesh 映射，支持重点肌肉高亮、受力热力图和外骨骼接触状态联动。',
      '内置 SyntheticMuscleLoadDataSource 和 BioMechShowcaseBuilder，可在没有外部设备时稳定生成 Demo 场景。',
      '服务外骨骼设计评估，可将结构穿模、尺寸不合规、RULA/REBA 高风险姿势、关节错位、接触压力和助力效率转化为可修改 CAD 的参数建议。',
    ],
    improvements: [
      '后续接入 OpenSim、动捕系统或生物力学平台实时输出，提升数据真实性。',
      '增加“无外骨骼 / 有外骨骼 / 优化前 / 优化后”对比，展示肌肉负荷降低率、助力效率提升和高风险姿势改善。',
      '在 HUD 中展示最高负荷肌肉 Top-N、左右侧负载差异、关节助力曲线、EMG 降低率、RULA/REBA 评分变化等指标。',
    ],
  },
  {
    title: 'IndustrialNext 工业机器人数据平台与 VR 遥操作系统',
    description:
      '参与 IndustrialNext 工业机器人数据平台与 VR 遥操作系统建设，负责 Vue3 数据平台前端、Unity Meta Quest 遥操作端及 ROS2 控制链路联调。完成工业数据平台 UI 重构、主题规范落地、数据管理与仪表盘页面开发，并实现 VR 手柄到 Aubo 机械臂的坐标映射、TCP 控制发送、reset 与夹爪/吸嘴控制。精细化插入 demo 是这个实习最适合展开的证据：从十几/二十次尝试才可能成功一次，优化到现场每次可稳定插入。',
    url: '#contact',
    image: industrialNextDemoImage,
    videoSrc: '/assets/projects/industrialnext-precision-insertion-demo.mp4',
    proofImage: '/assets/projects/industrialnext-precision-insertion-proof.jpg',
    proofLabel: '精细化插入 Demo 截图：从反复试错到现场稳定复现',
    tags: ['Vue3', 'TypeScript', 'Unity', 'C#', 'Meta Quest', 'Oculus SDK', 'TCP Socket', 'ROS2', 'Aubo', 'RealSense'],
    architecture: [
      'Web 数据平台基于 Vue3、TypeScript、Vite、Element Plus、Pinia、ECharts，负责仪表盘、数据管理、文件上传/播放、可视化页面和系统设置。',
      'Unity VR 遥操作端基于 Meta Quest + Oculus SDK 采集左右手柄位置、旋转和按钮状态，通过 TCP Socket 发送到后端控制服务。',
      'ROS2 / 机器人后端联调链路包含 rosbridge_websocket、quest_handler、Aubo 机械臂驱动、RealSense 相机、夹爪/吸盘 IO、MCAP 数据采集、WebSocket 播放和 MinIO 文件存储。',
    ],
    details: [
      '负责工业数据平台前端重构，将默认后台管理风格升级为浅色工业 SaaS 风格，统一品牌色、卡片、表格、按钮、标签、弹窗、分页、空态等组件视觉。',
      '开发仪表盘与数据分析页面，完成 KPI 卡片、环形图、渐变折线图、状态提示和 mock 数据回退机制，保证接口不稳定时仍可连续演示。',
      '基于 Unity + Meta Quest + Oculus SDK 开发 VR 遥操作前端，实时采集左右手柄位置、旋转和按钮状态，并完成 Unity 坐标到机械臂坐标的映射。',
      '设计握持键安全开关机制，按住才发送控制数据，松开即暂停控制；实现 reset、夹爪/吸嘴开关、手柄冻结检测、偏移补偿和 CSV 调试日志。',
    ],
    highlights: [
      '打通 Web 前端、Unity VR 前端、ROS2 后端和真实机械臂硬件的完整链路。',
      '将 VR 手柄动作实时转换为机械臂可执行控制数据，实现具备安全开关和偏移补偿的遥操作体验。',
      '针对机械臂精细化插入 demo，优化输入映射、握持安全开关、偏移补偿和动作时序，使演示从原先十几/二十次才可能成功一次，提升到每次可稳定成功。',
      '沉淀 Unity 遥操、GenesisCore 后端、数据平台前端等多份学习和架构文档，降低跨端协作和新成员上手成本。',
    ],
    improvements: [
      '通过配置化 IP/端口/scale/rotationScale/发送开关，降低不同网络、设备和现场环境下的联调成本。',
      '通过 CSV 数据记录和 VR UI 信息显示，提升遥操作问题定位效率，缩短手柄输入、坐标映射和后端控制协议的调试时间。',
      '通过 mock 数据回退机制，保证后端接口或数据不足时平台仪表盘仍可稳定演示。',
      '通过 MinIO 本地缓存与 WebSocket 播放链路验证，提升大文件播放稳定性和启动速度。',
    ],
  },
  {
    title: '飞行员作业状态多模态监测关键技术',
    description:
      '技术负责人。基于 PyTorch、ATCNet 与多模态加权融合算法，融合 EEG/ECG/视觉等多源异构数据，实现疲劳度和认知负荷识别；整体测试准确率 93.4%，少样本类别 F1-score 从 0.42 提升至 0.78。',
    url: '#contact',
    image: porfolioImage4,
  },
  {
    title: '核电站操纵员情绪语音与环境状态监测系统',
    description:
      '负责核电站主控室场景下的语音情绪识别与环境传感器接入模块，围绕“谁在说、说了什么、情绪是否异常、现场环境是否异常”构建可落地的在线监测链路。系统集成 Qwen3 ASR、emotion2vec、声纹识别、重叠语音分离与 RS485/Modbus 环境采集，语音识别准确率约 95%，中文转写错字率控制在约 5%，端侧音频处理与推理延迟压缩至 150ms 内。',
    url: '#contact',
    image: porfolioImage5,
    videoSrc: '/assets/projects/cgn-operator-emotion-recognition-full-demo.mp4',
    tags: ['Qwen3 ASR', 'emotion2vec', '声纹识别', '重叠语音分离', 'RS485/Modbus', 'Dash/Flask', 'SQLite'],
    architecture: [
      '整体平台采用 Dash/Flask 实时看板 + 多模态服务层架构，融合视觉、心率、压力垫、步态、语音与环境传感器数据；语音模块通过 WebSocket/HTTP 与主看板同步，参与人员状态综合评分。',
      '语音链路为“麦克风/场景麦克风 → AudioHub → InferBus → ASR/情绪/声纹结果 → 人员卡片与详情页”，支持 4 名操纵员与 6 路以上场景麦克风绑定。',
      '环境链路通过 RS485/Modbus 读取温度、湿度、噪声、光照等指标，2s 级看板刷新、5s 级采集入库，并与语音异常、应激水平共同参与预警判断。',
    ],
    details: [
      '负责语音识别与情绪检测主链路：接入 Qwen3 ASR HTTP 服务，配置 SenseVoice 兜底；基于 emotion2vec_plus_large 输出 angry/fearful/neutral 等情绪标签与 stress score。',
      '负责说话人确认与多人语音处理：维护声纹模板、阈值与跨麦克风去重窗口，加入重叠语音分离，减少多人同时说话导致的误归因。',
      '负责环境检测模块：接入 minimalmodbus/serial 串口服务，解析温湿度、噪声、光照寄存器，解决环境串口与压力垫自动探测抢占端口的问题。',
      '负责异常分析报表：从 SQLite audio_data 中聚合轮次、人员、情绪、stress、voice score，导出 HTML/CSV/Excel 风险分析报告，支持复盘高风险片段。',
    ],
    highlights: [
      '量化效果：ASR 准确率约 95%，中文转写错字率约 5%；在主控室噪声与多人说话场景下，通过声纹确认、热词和上下文修正提升可用性。',
      '实时性：音频流分段、异步推理、缓存与前端 0.5s 级同步机制，使人员详情页可快速展示最新语音情绪与风险趋势。',
      '预警策略：设置 high_stress=0.85、anger=0.8、fuse_threshold=0.82，并使用 30s 升级确认、60s 降级确认、300s 告警冷却抑制误报和告警风暴。',
    ],
    improvements: [
      '后续可补充离线评测集：按“正常巡检/异常处置/高压指令/多人重叠”分场景统计 ASR CER、SER F1、声纹 EER、端到端延迟 P95。',
      '将语音、环境、心率、视觉等指标统一到人员级风险解释卡片，展示触发证据、原始转写、环境上下文和模型置信度。',
      '进一步优化现场部署：增加麦克风健康检查、串口自动重连、异常数据回放与一键导出，提升工程交付稳定性。',
    ],
  },
];

/**
 * Resume section
 */
export const education: TimelineItem[] = [
  {
    date: '2024.09 - 至今',
    location: '北京科技大学 · 机械工程学院',
    title: '物流工程（人因工程）硕士',
    content: (
      <p>
        研究方向聚焦人因工程、VR/XR
        交互、工业仿真与具身智能数据采集。参与国家重点研发计划“工效数字标准人构建”，沉淀多项核电、航空与机器人相关项目经验。
      </p>
    ),
  },
  {
    date: '2020.09 - 2024.06',
    location: '太原理工大学 · 经济管理学院',
    title: '物流管理 本科',
    content: (
      <p>系统学习物流系统、运筹优化、数据分析与管理工程基础，为后续工业场景建模、人因评估与工程项目协作打下基础。</p>
    ),
  },
];

export const experience: TimelineItem[] = [
  {
    date: '2026.04 - 2026.07',
    location: '遨博（北京）智能科技有限公司',
    title: '具身智能软件实习生',
    content: (
      <ul className="list-disc space-y-2 pl-5 text-left">
        <li>
          独立打通 Unity XR、UDP、Python/C++ Bridge 与 AUBO 机器人的异构控制链路，通过 Stale Input
          拦截机制保障低延迟与安全性。
        </li>
        <li>
          重构 teleoperation/data_collection 模块，支持 episode 级动作、事件、传感器、机械臂状态、图像帧导出与 manifest
          校验。
        </li>
        <li>
          负责 AUBO Sim、MoveIt、机械爪与多传感器集群联调，沉淀 Run Book 并排查 UDP 丢包、时间戳冻结、SDK
          动态库冲突等底层问题。
        </li>
      </ul>
    ),
  },
  {
    date: '2026.02 - 2026.04',
    location: 'IndustrialNext',
    title: 'Software & AI Intern',
    content: (
      <ul className="list-disc space-y-2 pl-5 text-left">
        <li>
          负责 Vue3 + TypeScript 工业数据平台前端重构，统一主题
          Token、导航框架、组件样式和仪表盘/数据管理/系统设置等核心页面。
        </li>
        <li>
          基于 Unity + Meta Quest + Oculus SDK 实现 VR 遥操作前端，完成手柄位姿采集、坐标映射、TCP
          控制发送、握持安全开关、reset 与夹爪/吸嘴控制。
        </li>
        <li>
          参与 ROS2 后端、Aubo 机械臂、RealSense 相机、MCAP 采集、WebSocket 播放和 MinIO
          缓存链路联调，形成前端操作到硬件执行再到数据沉淀的闭环。
        </li>
        <li>针对精细化插入 demo 优化控制参数、偏移补偿和动作时序，将原先约 5%-10% 的偶发成功提升到现场可稳定复现。</li>
      </ul>
    ),
  },
];

/**
 * Testimonial section
 */
export const testimonial: TestimonialSection = {
  testimonials: [],
};

/**
 * Contact section
 */
export const contact: ContactSection = {
  headerText: '联系我',
  description:
    '如果你希望进一步查看项目 Demo、视频、图片或代码材料，可以先通过电话或邮箱联系我。当前网页已先按简历内容搭好首版结构，后续材料补充后可继续扩展作品集详情页。',
  items: [
    {
      type: ContactType.Email,
      text: '13044468105@163.com',
      href: 'mailto:13044468105@163.com',
    },
    {
      type: ContactType.Phone,
      text: '130-4446-8105',
      href: 'tel:13044468105',
    },
    {
      type: ContactType.Location,
      text: '山西阳泉 / 北京',
      href: 'https://www.google.com/maps/search/Beijing',
    },
  ],
};

/**
 * Social items
 */
export const socialLinks: Social[] = [];
