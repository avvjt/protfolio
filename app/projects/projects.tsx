'use client';

import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import useBreakpoint from 'use-breakpoint';
import { projects } from './constants';
import ProjectItem from './project-item';
import ProjectPreview from './project-preview';
import { ProjectModal } from './types';

const BREAKPOINTS = { mobile: 0, tablet: 768, desktop: 1280 };

export default function Projects() {
  const { breakpoint } = useBreakpoint(BREAKPOINTS);

  const isMobile = breakpoint !== 'desktop';

  const [modal, setModal] = useState<ProjectModal>({
    active: false,
    index: 0,
  });

  // Mobile: activate projects when they cross the center scroll zone
  useEffect(() => {
    if (!isMobile) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-project-index]'),
    );

    setModal({ active: true, index: 0 });

    const initialTimer = setTimeout(() => {
      setModal((prev) => ({ ...prev, active: false }));
    }, 1800);

    if (!elements.length) return;

    let idleTimer: ReturnType<typeof setTimeout>;
    let scrollFrame = 0;

    // const hidePreview = () => {
    //   setModal((prev) => ({ ...prev, active: false }));
    // };

    const handleScroll = () => {
      // Cancel pending idle timer
      clearTimeout(idleTimer);

      // Cancel previous frame
      cancelAnimationFrame(scrollFrame);

      // Find active project
      scrollFrame = requestAnimationFrame(() => {
        const triggerY = window.innerHeight * 0.5;

        // Start with the first project
        let activeIndex = 0;

        elements.forEach((element) => {
          const rect = element.getBoundingClientRect();
          const elementCenter = rect.top + rect.height / 2;

          // Activate each project as it crosses the trigger line
          if (elementCenter <= triggerY) {
            activeIndex = Number(element.dataset.projectIndex);
          }
        });

        setModal({
          active: true,
          index: activeIndex,
        });

        idleTimer = setTimeout(() => {
          setModal((prev) => ({ ...prev, active: false }));
        }, 800);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(idleTimer);
      clearTimeout(initialTimer);
      cancelAnimationFrame(scrollFrame);
    };
  }, [isMobile]);

  return (
    <>
      <div className="relative">
        {/* Mobile vertical tracking line */}
        <div className="absolute bottom-0 left-0 top-0 w-px bg-gray-300/50 dark:bg-white/15 md:hidden" />

        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            data-project-index={index}
            initial={{ scale: 0.8, opacity: 0, filter: 'blur(2px)' }}
            animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, delay: index / 10 }}
          >
            <ProjectItem
              index={index}
              title={project.title}
              url={project.url}
              role={project.role}
              setModal={setModal}
              isMobile={isMobile}
              isActive={modal.active && modal.index === index}
            />
          </motion.div>
        ))}

        <div className="flex min-h-[50vh] flex-col items-center justify-center border-t px-6 text-center">
          <p className="mb-3 text-xs tracking-[0.3em] text-gray-500">
            END OF SELECTED WORK
          </p>

          <h3 className="text-xl font-medium sm:text-2xl">
            More ideas. More things to build.
          </h3>

          <p className="mt-3 max-w-sm text-sm text-gray-500">
            Always experimenting, learning and creating something new.
          </p>

          <span className="mt-8 animate-bounce text-xl text-primary-500">
            ↓
          </span>
        </div>
      </div>

      {/* Preview now works on mobile and desktop */}
      <ProjectPreview
        modal={modal}
        projects={projects}
        isMobile={isMobile}
      />
    </>
  );
}