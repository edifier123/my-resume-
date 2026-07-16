import {
  ArrowDownTrayIcon,
  ArrowTopRightOnSquareIcon,
  BriefcaseIcon,
  CheckCircleIcon,
  PlayCircleIcon,
} from '@heroicons/react/24/outline';
import Image from 'next/image';
import {FC, memo} from 'react';

import {portfolioItems, SectionId} from '../../data/data';
import {PortfolioItem} from '../../data/dataDef';
import Section from '../Layout/Section';

const featuredProjectTitles = [
  'IndustrialNext 工业机器人数据平台与 VR 遥操作系统',
  '采摘机器人 XR AUBO 遥操作与多模态数据采集平台',
  '家电人体尺寸仿真软件',
  '广利核 / 中广核 VRMR 核电控制室人因工程评估系统',
  '核电站操纵员情绪语音与环境状态监测系统',
];

const isPortfolioItem = (item: PortfolioItem | undefined): item is PortfolioItem => Boolean(item);

const featuredProjects = featuredProjectTitles
  .map(title => portfolioItems.find(item => item.title === title))
  .filter(isPortfolioItem);

const internshipEvidence = [
  {
    company: '遨博智能',
    date: '2026.04 - 2026.07',
    focus: 'AUBO XR 遥操作 / 多模态 episode 数据采集',
    role: '具身智能软件实习生',
    bullets: [
      '把 XR 手柄输入、AUBO Bridge、Tool IO 采摘夹爪和 episode 采集拆成可独立运行的工程链路。',
      '补充真实遥操 Demo、数据采集边界、watchdog/safety guard 和双相机状态对齐证据。',
      '适合面试追问：为什么从“能动”推进到“可稳定联调、可采集、可诊断”。',
    ],
  },
  {
    company: 'IndustrialNext',
    date: '2026.02 - 2026.04',
    focus: '数据平台前端 / Unity VR 遥操作 / 精细化插入 Demo',
    role: 'Software & AI Intern',
    bullets: [
      '覆盖 Vue3 数据平台、Unity Meta Quest 遥操前端、ROS2/GenesisCore 控制链路联调。',
      '精细化插入是重点证据：从十几/二十次才可能成功一次，调到每次可稳定成功。',
      '补充 GenesisCore、EMDMP、Unity VR 文档链路对应的系统边界和可复用沉淀。',
    ],
  },
];

const Portfolio: FC = memo(() => {
  return (
    <Section className="bg-[#f4f0e8] text-neutral-950" sectionId={SectionId.Portfolio}>
      <div className="flex flex-col gap-y-12">
        <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <p className="text-sm font-black uppercase text-amber-700">Project Evidence</p>
            <h2 className="mt-3 max-w-xl text-4xl font-black leading-tight text-neutral-950 text-balance sm:text-5xl">
              2 段实习 + 5 个项目，只展开简历后面真正需要补充的证据
            </h2>
          </div>
          <div className="space-y-4 text-base leading-7 text-neutral-700">
            <p>
              简历负责筛选关键词，这里负责回答“你到底做了什么”。页面只保留和项目理解有关的内容：实习中的系统边界、真实
              Demo、我负责的模块、结果指标和可追问材料。
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                className="inline-flex min-h-11 items-center justify-center gap-x-2 rounded-lg bg-neutral-950 px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                href="/assets/resume.pdf">
                打开正式简历
                <ArrowDownTrayIcon aria-hidden="true" className="h-5 w-5" />
              </a>
              <a
                className="inline-flex min-h-11 items-center justify-center gap-x-2 rounded-lg border border-neutral-300 bg-white/60 px-5 py-3 text-sm font-semibold text-neutral-950 transition-colors duration-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                href="mailto:13044468105@163.com">
                需要更多材料
                <ArrowTopRightOnSquareIcon aria-hidden="true" className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <section aria-labelledby="internships-heading" className="grid gap-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase text-amber-700">Internship Context</p>
              <h3 className="mt-2 text-2xl font-black leading-tight text-neutral-950 text-balance sm:text-3xl" id="internships-heading">
                两段实习对应的项目证据
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-6 text-neutral-700">
              不重复教育经历，只说明这两段实习分别支撑下面哪些 Demo 和工程能力。
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {internshipEvidence.map((item, index) => (
              <InternshipCard index={index} item={item} key={item.company} />
            ))}
          </div>
        </section>

        <section aria-label="五个重点项目" className="grid gap-7">
          {featuredProjects.map((item, index) => (
            <ProjectCase index={index} item={item} key={item.title} />
          ))}
        </section>
      </div>
    </Section>
  );
});

Portfolio.displayName = 'Portfolio';
export default Portfolio;

const ProjectCase: FC<{item: PortfolioItem; index: number}> = memo(({item, index}) => {
  const {title, description, image, videoSrc, proofImage, proofLabel, tags, architecture, details, highlights, improvements} = item;
  const poster = typeof image === 'string' ? image : image.src;

  return (
    <article
      className="overflow-hidden rounded-lg border border-neutral-950/10 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.12)]"
      data-project-card="true">
      <div className="relative border-b border-neutral-950/10 bg-neutral-950">
        {videoSrc ? (
          <div className="relative aspect-video max-h-[72vh] min-h-[220px] w-full">
            <video
              aria-label={`${title} Demo 视频`}
              className="absolute inset-0 h-full w-full object-contain"
              controls
              muted
              playsInline
              poster={poster}
              preload="metadata">
              <source src={videoSrc} type="video/mp4" />
            </video>
          </div>
        ) : (
          <ProjectImage alt={`${title} 项目截图`} image={image} />
        )}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-3 bg-gradient-to-b from-neutral-950/80 to-transparent p-4 text-white">
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur">
            Case {String(index + 1).padStart(2, '0')}
          </span>
          {videoSrc ? (
            <span className="inline-flex items-center gap-x-1 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur">
              <PlayCircleIcon aria-hidden="true" className="h-4 w-4" />
              Demo Video
            </span>
          ) : null}
        </div>
      </div>

      {proofImage ? (
        <div className="border-b border-neutral-950/10 bg-neutral-900 p-4 text-white sm:p-5">
          <div className="relative aspect-video max-h-[520px] min-h-[190px] overflow-hidden rounded-lg border border-white/15 bg-black">
            <Image
              alt={proofLabel ?? `${title} 补充 Demo 截图`}
              className="object-contain"
              fill
              sizes="(min-width: 1024px) 960px, 100vw"
              src={proofImage}
            />
          </div>
          {proofLabel ? <p className="mt-3 text-sm font-semibold leading-6 text-amber-100">{proofLabel}</p> : null}
        </div>
      ) : null}

      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[0.86fr_1.14fr] lg:p-8">
        <div className="flex min-w-0 flex-col gap-y-5">
          <div>
            <h3 className="text-2xl font-black leading-tight text-neutral-950 text-balance sm:text-3xl">{title}</h3>
            <p className="mt-4 text-sm leading-7 text-neutral-700 sm:text-base">{description}</p>
          </div>

          {tags && tags.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {tags.slice(0, 10).map(tag => (
                <span className="rounded-full bg-neutral-950 px-3 py-1 text-xs font-semibold text-white" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          <ProjectList title="系统边界" values={architecture} />
          <ProjectList title="我负责的部分" values={details} />
          <ProjectList title="结果与证据" values={highlights} />
          <ProjectList title="后续可补充材料" values={improvements} />
        </div>
      </div>
    </article>
  );
});

ProjectCase.displayName = 'ProjectCase';

const InternshipCard: FC<{item: (typeof internshipEvidence)[number]; index: number}> = memo(({item, index}) => {
  return (
    <article
      className="rounded-lg border border-neutral-950/10 bg-white/80 p-5 shadow-[0_14px_42px_rgba(15,23,42,0.08)] backdrop-blur"
      data-internship-card="true">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-black uppercase text-amber-700">Internship {String(index + 1).padStart(2, '0')}</p>
          <h4 className="mt-2 text-xl font-black leading-tight text-neutral-950">{item.company}</h4>
          <p className="mt-1 text-sm font-semibold text-neutral-700">{item.role}</p>
        </div>
        <BriefcaseIcon aria-hidden="true" className="h-6 w-6 shrink-0 text-amber-700" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
        <span className="rounded-full bg-neutral-950 px-3 py-1 text-white">{item.date}</span>
        <span className="rounded-full border border-neutral-300 bg-white px-3 py-1 text-neutral-800">{item.focus}</span>
      </div>
      <ul className="mt-4 space-y-3 text-sm leading-6 text-neutral-700">
        {item.bullets.map(value => (
          <li className="flex gap-2" key={value}>
            <CheckCircleIcon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <span className="min-w-0 break-words">{value}</span>
          </li>
        ))}
      </ul>
    </article>
  );
});

InternshipCard.displayName = 'InternshipCard';

const ProjectImage: FC<{image: PortfolioItem['image']; alt: string}> = memo(({image, alt}) => {
  return (
    <div className="relative aspect-video max-h-[72vh] min-h-[220px] w-full">
      <Image alt={alt} className="object-contain" fill sizes="(min-width: 1024px) 960px, 100vw" src={image} />
    </div>
  );
});

ProjectImage.displayName = 'ProjectImage';

const ProjectList: FC<{title: string; values?: string[]}> = memo(({title, values}) => {
  if (!values || values.length === 0) {
    return null;
  }

  return (
    <section className="border-l-2 border-amber-500 bg-amber-50/60 p-4">
      <h4 className="text-sm font-black leading-5 text-neutral-950">{title}</h4>
      <ul className="mt-2 space-y-2 text-sm leading-6 text-neutral-700">
        {values.slice(0, 4).map((value, index) => (
          <li className="break-words" key={`${title}-${index}`}>
            {value}
          </li>
        ))}
      </ul>
    </section>
  );
});

ProjectList.displayName = 'ProjectList';