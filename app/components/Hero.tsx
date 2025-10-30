/* eslint-disable @next/next/no-img-element */
'use client';

import { useRef } from 'react';
import { useMediaQuery } from 'react-responsive';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger, SplitText } from 'gsap/all';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    gsap.registerPlugin(SplitText, ScrollTrigger);

    // Split text animations
    const heroSplit = new SplitText('.title', { type: 'chars, words' });
    const paragraphSplit = new SplitText('.subtitle', { type: 'lines' });
    heroSplit.chars.forEach((char) => char.classList.add('text-gradient'));

    // Title animation
    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1.8,
      ease: 'expo.out',
      stagger: 0.05,
    });

    // Subtitle animation
    gsap.from(paragraphSplit.lines, {
      opacity: 0,
      y: 100,
      duration: 1.8,
      delay: 1,
      stagger: 0.06,
      ease: 'expo.out',
    });

    // Parallax leaves
    gsap
      .timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      })
      .to('.right-leaf', { y: 400, rotate: 20, scale: 1.15, ease: 'none' }, 0)
      .to('.left-leaf', { y: -400, rotate: -20, scale: 1.15, ease: 'none' }, 0);
  }, [isMobile]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative z-10 min-h-dvh w-full overflow-hidden border border-transparent"
    >
      {/* Optional noise overlay for subtle texture */}
      <div className='absolute inset-0 bg-[url("/images/noise.png")] bg-cover bg-center opacity-40'></div>

      {/* Title */}
      <h1 className="title md:mt-32 mt-40 text-8xl md:text-[20vw] leading-none text-center font-modern-negra text-yellow">
        MOJITO
      </h1>

      {/* Leaves */}
      <img
        src="/images/hero-left-leaf.png"
        alt="Left leaf"
        className="left-leaf absolute left-0 md:top-20 xl:top-36 2xl:top-52 md:bottom-auto -bottom-20 md:w-fit w-1/3"
      />
      <img
        src="/images/hero-right-leaf.png"
        alt="Right leaf"
        className="right-leaf absolute right-0 md:bottom-0 xl:top-0 2xl:top-12 top-1/2 md:w-fit w-24"
      />

      {/* Body content */}
      <div className="body container mx-auto absolute left-1/2 -translate-x-1/2 lg:bottom-20 top-auto md:top-[30vh] flex justify-between items-end px-5">
        <div className="content flex lg:flex-row flex-col w-full gap-10 justify-between items-center lg:items-end mx-auto">
          <div className="space-y-5 hidden md:block">
            <p className="subtitle text-lg">Cool. Crisp. Classic.</p>
            <p className="subtitle font-modern-negra text-6xl text-yellow max-w-xl leading-tight text-amber-200">
              Sip the Spirit <br /> of Summer
            </p>
          </div>

          <div className="view-cocktails space-y-5 text-lg lg:max-w-2xs md:max-w-xs w-full">
            <p className="text-left">
              Every cocktail on our menu is a blend of premium ingredients, creative flair, and
              timeless recipes — designed to delight your senses.
            </p>

            <a
              href="#cocktails"
              className="font-semibold opacity-80 2xl:text-start text-center hover:text-yellow block"
            >
              View Cocktails
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
