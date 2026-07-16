import {ChevronUpIcon} from '@heroicons/react/24/solid';
import {FC, memo} from 'react';

import {SectionId} from '../../data/data';

const currentYear = new Date().getFullYear();

const Footer: FC = memo(() => (
  <div className="relative bg-neutral-950 px-4 pb-6 pt-12 text-white sm:px-8 sm:pb-8 sm:pt-14">
    <div className="absolute inset-x-0 -top-4 flex justify-center sm:-top-6">
      <a
        aria-label="回到封面"
        className="rounded-full border border-neutral-800 bg-amber-300 p-1 text-neutral-950 ring-white ring-offset-2 ring-offset-gray-700/80 focus:outline-none focus:ring-2 sm:p-2"
        href={`/#${SectionId.Hero}`}>
        <ChevronUpIcon aria-hidden="true" className="h-6 w-6 bg-transparent sm:h-8 sm:w-8" />
      </a>
    </div>
    <div className="mx-auto flex max-w-5xl flex-col items-center gap-y-4 text-center">
      <p className="max-w-2xl text-sm leading-6 text-neutral-300">项目补充材料 · Demo、系统边界、负责模块与结果细节。</p>
      <span className="text-sm text-neutral-500">© {currentYear} 张星伟 · Embodied AI / VR·XR / Unity3D</span>
    </div>
  </div>
));

Footer.displayName = 'Footer';
export default Footer;
