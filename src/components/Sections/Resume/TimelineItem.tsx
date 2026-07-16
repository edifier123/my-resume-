import {FC, memo} from 'react';

import {TimelineItem} from '../../../data/dataDef';

const TimelineItem: FC<{item: TimelineItem}> = memo(({item}) => {
  const {title, date, location, content} = item;
  return (
    <div className="mb-6 flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 pb-8 text-center shadow-sm shadow-neutral-200/70 last:mb-0 last:pb-8 md:text-left">
      <div className="flex flex-col pb-4">
        <h2 className="text-xl font-semibold tracking-tight text-neutral-950">{title}</h2>
        <div className="flex items-center justify-center gap-x-2 md:justify-start">
          <span className="flex-1 text-sm font-medium text-indigo-700 sm:flex-none">{location}</span>
          <span className="text-neutral-400">•</span>
          <span className="flex-1 text-sm text-neutral-500 sm:flex-none">{date}</span>
        </div>
      </div>
      {content}
    </div>
  );
});

TimelineItem.displayName = 'TimelineItem';
export default TimelineItem;
