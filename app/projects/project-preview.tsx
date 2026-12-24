'use client';

import gsap from 'gsap';
import { motion } from 'motion/react';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { Project, ProjectModal } from './types';

interface ProjectModalProps {
  modal: ProjectModal;
  projects: Project[];
  isMobile: boolean;
}

const scaleAnimation = {
  initial: { scale: 0, x: '-50%', y: '-50%' },
  enter: {
    scale: 1,
    x: '-50%',
    y: '-50%',
    transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
  },
  closed: {
    scale: 0,
    x: '-50%',
    y: '-50%',
    transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] },
  },
};

export default function ProjectPreview({
  modal,
  projects,
  isMobile,
}: ProjectModalProps) {
  const { active, index } = modal;

  const modalContainer = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const cursorLabel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Mobile preview stays centered instead of following a mouse
    if (isMobile) return;

    const container = modalContainer.current;
    const cursorElement = cursor.current;
    const labelElement = cursorLabel.current;

    if (!container || !cursorElement || !labelElement) return;

    const xMoveContainer = gsap.quickTo(container, 'left', {
      duration: 0.8,
      ease: 'power3',
    });

    const yMoveContainer = gsap.quickTo(container, 'top', {
      duration: 0.8,
      ease: 'power3',
    });

    const xMoveCursor = gsap.quickTo(cursorElement, 'left', {
      duration: 0.5,
      ease: 'power3',
    });

    const yMoveCursor = gsap.quickTo(cursorElement, 'top', {
      duration: 0.5,
      ease: 'power3',
    });

    const xMoveCursorLabel = gsap.quickTo(labelElement, 'left', {
      duration: 0.45,
      ease: 'power3',
    });

    const yMoveCursorLabel = gsap.quickTo(labelElement, 'top', {
      duration: 0.45,
      ease: 'power3',
    });

    const handleMouseMove = (e: MouseEvent) => {
      const { pageX, pageY } = e;

      xMoveContainer(pageX);
      yMoveContainer(pageY);

      xMoveCursor(pageX);
      yMoveCursor(pageY);

      xMoveCursorLabel(pageX);
      yMoveCursorLabel(pageY);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile]);

  return (
    <>
      {/* Project image preview */}
      <motion.div
        className={`pointer-events-none fixed z-30 flex items-center justify-center overflow-hidden bg-white ${isMobile
            ? 'left-1/2 top-[30%] h-[200px] w-[min(78vw,350px)]'
            : 'absolute h-[350px] w-[400px]'
          }`}
        ref={modalContainer}
        variants={scaleAnimation}
        initial="initial"
        animate={active ? 'enter' : 'closed'}
      >
        <div
          className="absolute h-full w-full"
          style={{
            top: index * -100 + '%',
            transition: 'top 0.6s cubic-bezier(0.76, 0, 0.24, 1)',
          }}
        >
          {projects.map((project, index) => {
            const { src, color, title } = project;
            const isGif = src.endsWith('.gif');

            return (
              <div
                className="flex h-full w-full items-center justify-center"
                style={{ backgroundColor: color }}
                key={`modal_${index}`}
              >
                <Image
                  className="h-auto max-h-full max-w-full object-contain"
                  src={`/static/images/project/${src}`}
                  width={300}
                  height={300}
                  alt={title || 'project preview'}
                  unoptimized={isGif}
                />
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* View circle */}
      <motion.div
        className={`pointer-events-none fixed z-40 flex h-16 w-16 items-center justify-center rounded-full bg-primary-500 font-light text-white ${isMobile ? 'left-1/2 top-[30%]' : 'absolute'
          }`}
        ref={cursor}
        variants={scaleAnimation}
        initial="initial"
        animate={active ? 'enter' : 'closed'}
      />

      {/* View label */}
      <motion.div
        className={`pointer-events-none fixed z-40 flex h-16 w-16 items-center justify-center bg-transparent font-light text-white ${isMobile ? 'left-1/2 top-[30%]' : 'absolute'
          }`}
        ref={cursorLabel}
        variants={scaleAnimation}
        initial="initial"
        animate={active ? 'enter' : 'closed'}
      >
        View
      </motion.div>
    </>
  );
}