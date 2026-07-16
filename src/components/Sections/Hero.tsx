import {ChevronDownIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo} from 'react';

import {heroData, SectionId} from '../../data/data';
import Section from '../Layout/Section';

const proofPoints = [
  {label: 'XR 遥操作主链路', value: '90 Hz'},
  {label: '模型导入成本优化', value: '54.3x'},
  {label: '肌肉可视化映射', value: '240+'},
  {label: '工业 Demo 稳定复现', value: '5-10x'},
];

const particles = Array.from({length: 18}, (_, index) => index);

const Hero: FC = memo(() => {
  const {name, description, actions} = heroData;

  return (
    <Section noPadding sectionId={SectionId.Hero}>
      <div className="offer-hero relative flex min-h-[88svh] w-full items-center overflow-hidden bg-neutral-950 px-4 pb-14 pt-24 text-white sm:px-8 sm:pt-28 lg:px-12">
        <Image
          alt="张星伟拿到多家公司 offer 的趣味毕业照海报"
          className="offer-hero__image absolute inset-0 z-0 h-full w-full object-cover object-[58%_center]"
          fill
          priority
          sizes="100vw"
          src="/assets/offer-wall.png"
        />
        <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_58%_42%,rgba(245,158,11,0.18),transparent_28%),linear-gradient(90deg,rgba(10,14,23,0.94),rgba(10,14,23,0.72)_42%,rgba(10,14,23,0.38)_72%,rgba(10,14,23,0.68))]" />
        <div className="grain-overlay absolute inset-0 z-20" />
        <div aria-hidden="true" className="absolute inset-0 z-20 overflow-hidden">
          {particles.map(index => (
            <span className={`particle particle-${index + 1}`} key={index} />
          ))}
        </div>

        <div className="relative z-30 mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase text-amber-200 sm:text-base">
              Project Supplement Portfolio
            </p>
            <h1 className="text-balance text-5xl font-black leading-none text-white sm:text-6xl lg:text-7xl">
              {name}
              <span className="block text-amber-200">项目补充材料</span>
            </h1>
            <div className="mt-6 max-w-2xl space-y-3 text-base leading-7 text-neutral-100 sm:text-lg">{description}</div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {actions.map(({href, text, primary, Icon}) => (
                <a
                  className={classNames(
                    'inline-flex min-h-11 items-center justify-center gap-x-2 rounded-lg border px-5 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 sm:text-base',
                    primary
                      ? 'border-amber-300 bg-amber-300 text-neutral-950 hover:bg-amber-200 focus-visible:ring-amber-200'
                      : 'border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/[0.16] focus-visible:ring-white/70',
                  )}
                  href={href}
                  key={text}>
                  {text}
                  {Icon && <Icon aria-hidden="true" className="h-5 w-5" />}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:max-w-xl lg:justify-self-end">
            {proofPoints.map(point => (
              <div className="border-l border-amber-200/50 bg-neutral-950/[0.36] p-4 backdrop-blur-sm" key={point.label}>
                <p className="text-2xl font-black text-amber-200 sm:text-3xl">{point.value}</p>
                <p className="mt-1 text-sm leading-5 text-neutral-100">{point.label}</p>
              </div>
            ))}
            <div className="col-span-2 border border-white/[0.12] bg-white/[0.08] p-4 text-sm leading-6 text-neutral-100 backdrop-blur-sm">
              这不是把简历再写一遍，而是把简历里一句话带过的工程链路、Demo 证据和优化结果展开给面试官看。
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-5 z-30 flex justify-center">
          <a
            aria-label="跳转到项目补充"
            className="rounded-full border border-white/20 bg-neutral-950/60 p-2 text-white backdrop-blur focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
            href={`/#${SectionId.Portfolio}`}>
            <ChevronDownIcon aria-hidden="true" className="h-5 w-5 bg-transparent sm:h-6 sm:w-6" />
          </a>
        </div>
      </div>
    </Section>
  );
});

Hero.displayName = 'Hero';
export default Hero;
