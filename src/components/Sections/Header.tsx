import {Dialog, Transition} from '@headlessui/react';
import {ArrowDownTrayIcon, Bars3BottomRightIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Link from 'next/link';
import {FC, Fragment, memo, useCallback, useMemo, useState} from 'react';

import {SectionId} from '../../data/data';
import {useNavObserver} from '../../hooks/useNavObserver';

export const headerID = 'headerNav';

const Header: FC = memo(() => {
  const [currentSection, setCurrentSection] = useState<SectionId | null>(null);
  const navSections = useMemo(() => [SectionId.Hero, SectionId.Portfolio], []);

  const intersectionHandler = useCallback((section: SectionId | null) => {
    section && setCurrentSection(section);
  }, []);

  useNavObserver(navSections.map(section => `#${section}`).join(','), intersectionHandler);

  return (
    <>
      <MobileNav currentSection={currentSection} navSections={navSections} />
      <DesktopNav currentSection={currentSection} navSections={navSections} />
    </>
  );
});

const DesktopNav: FC<{navSections: SectionId[]; currentSection: SectionId | null}> = memo(
  ({navSections, currentSection}) => {
    const baseClass =
      '-m-1.5 p-1.5 rounded-md font-semibold first-letter:uppercase hover:transition-colors hover:duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:hover:text-amber-200 text-neutral-100';
    const activeClass = classNames(baseClass, 'text-amber-200');
    const inactiveClass = classNames(baseClass, 'text-neutral-100');
    return (
      <header className="fixed top-0 z-50 hidden w-full px-5 pt-5 sm:block" id={headerID}>
        <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/10 bg-neutral-950/70 px-4 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl">
          <Link
            className="rounded-full px-3 py-1.5 text-sm font-semibold text-white transition-colors duration-200 hover:text-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            href="/#hero">
            张星伟
          </Link>
          <div className="flex items-center gap-x-5">
            {navSections.map(section => (
              <NavItem
                activeClass={activeClass}
                current={section === currentSection}
                inactiveClass={inactiveClass}
                key={section}
                section={section}
              />
            ))}
            <a
              className="inline-flex items-center gap-x-2 rounded-full bg-amber-300 px-4 py-2 text-sm font-semibold text-neutral-950 transition-colors duration-200 hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
              href="/assets/resume.pdf">
              简历 PDF
              <ArrowDownTrayIcon aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </nav>
      </header>
    );
  },
);

const MobileNav: FC<{navSections: SectionId[]; currentSection: SectionId | null}> = memo(
  ({navSections, currentSection}) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const toggleOpen = useCallback(() => {
      setIsOpen(!isOpen);
    }, [isOpen]);

    const baseClass =
      'rounded-xl px-3 py-3 text-base transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300';
    const activeClass = classNames(baseClass, 'bg-amber-300 text-neutral-950 font-bold');
    const inactiveClass = classNames(baseClass, 'text-neutral-200 font-medium hover:bg-white/10');
    return (
      <>
        <button
          aria-label="Menu Button"
          className="fixed right-3 top-3 z-40 rounded-full border border-white/10 bg-neutral-950/80 p-2 text-white shadow-lg shadow-black/30 backdrop-blur ring-offset-gray-800/60 hover:bg-neutral-900 focus:outline-none focus:ring-0 focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 sm:hidden"
          onClick={toggleOpen}>
          <Bars3BottomRightIcon aria-hidden="true" className="h-8 w-8 text-white" />
          <span className="sr-only">Open sidebar</span>
        </button>
        <Transition.Root as={Fragment} show={isOpen}>
          <Dialog as="div" className="fixed inset-0 z-40 flex sm:hidden" onClose={toggleOpen}>
            <Transition.Child
              as={Fragment}
              enter="transition-opacity ease-linear duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="transition-opacity ease-linear duration-300"
              leaveFrom="opacity-100"
              leaveTo="opacity-0">
              <Dialog.Overlay className="fixed inset-0 bg-neutral-950/80 backdrop-blur" />
            </Transition.Child>
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full">
              <div className="relative w-4/5 max-w-xs border-r border-white/10 bg-neutral-950 p-4">
                <nav className="mt-10 flex flex-col gap-y-2">
                  {navSections.map(section => (
                    <NavItem
                      activeClass={activeClass}
                      current={section === currentSection}
                      inactiveClass={inactiveClass}
                      key={section}
                      onClick={toggleOpen}
                      section={section}
                    />
                  ))}
                  <a
                    className="mt-3 inline-flex items-center justify-center gap-x-2 rounded-xl bg-amber-300 px-4 py-3 text-base font-semibold text-neutral-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                    href="/assets/resume.pdf">
                    简历 PDF
                    <ArrowDownTrayIcon aria-hidden="true" className="h-5 w-5" />
                  </a>
                </nav>
              </div>
            </Transition.Child>
          </Dialog>
        </Transition.Root>
      </>
    );
  },
);

const NavItem: FC<{
  section: string;
  current: boolean;
  activeClass: string;
  inactiveClass: string;
  onClick?: () => void;
}> = memo(({section, current, inactiveClass, activeClass, onClick}) => {
  const label = section === SectionId.Hero ? '封面' : '项目补充';

  return (
    <Link
      className={classNames(current ? activeClass : inactiveClass)}
      href={`/#${section}`}
      key={section}
      onClick={onClick}>
      {label}
    </Link>
  );
});

Header.displayName = 'Header';
export default Header;
