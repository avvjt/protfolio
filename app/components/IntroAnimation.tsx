'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './IntroAnimation.module.css';

export default function IntroAnimation() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const intro = root.querySelector(`.${styles.intro}`);
      const slider = root.querySelector(`.${styles.slider}`);
      const slider2 = root.querySelector(`.${styles.slider2}`);

      if (!intro || !slider || !slider2) return;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(root, { display: 'none' });
        return;
      }

      // Original reference animation sequence
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(root, { display: 'none' });
        },
      });

      // Original green slider
      tl.to(
        slider,
        {
          y: '-100%',
          duration: 2,
          ease: 'expo.inOut',
        },
        1,
      );

      // Original purple slider
      tl.to(
        slider2,
        {
          y: '-100%',
          duration: 2,
          ease: 'power2.inOut',
        },
        1.4,
      );

      // Original black intro overlay
      tl.to(
        intro,
        {
          y: '-100%',
          duration: 2,
          ease: 'power2.inOut',
        },
        2,
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className={styles.root}>
      <div className={styles.intro}>
        <p className={styles.introText}>
          ╰┈➤ ALRIGHT BRO! LET&apos;S COOK{' '}
          <span className={styles.dots}>
            <i>•</i> <i>•</i> <i>•</i>
          </span>
        </p>
      </div>
      <div className={styles.slider} />
      <div className={styles.slider2} />
    </div>
  );
}
