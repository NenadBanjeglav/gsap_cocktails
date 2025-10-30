'use client';

/* eslint-disable @next/next/no-img-element */
import { cocktailLists } from '@/constants';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

const Cocktails = () => {
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Refresh after layout changes (important when Hero unpins)
    ScrollTrigger.refresh();

    // 🌿 Parallax leaves motion
    gsap
      .timeline({
        scrollTrigger: {
          trigger: '#cocktails',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      })
      .fromTo(
        '#c-left-leaf',
        { x: -100, y: 100, rotate: -10, opacity: 0.5 },
        { x: 80, y: -100, rotate: 10, opacity: 1, ease: 'none' },
      )
      .fromTo(
        '#c-right-leaf',
        { x: 100, y: 100, rotate: 10, opacity: 0.5 },
        { x: -80, y: -100, rotate: -10, opacity: 1, ease: 'none' },
        '<', // run simultaneously
      );

    // 🍸 Fade in cocktail items
    gsap.from('#cocktails li', {
      scrollTrigger: {
        trigger: '#cocktails',
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
      y: 40,
      opacity: 0,
      duration: 1.2,
      stagger: 0.1,
      ease: 'power2.out',
    });

    // 🏷️ Fade in section headings
    gsap.from('#cocktails h2', {
      scrollTrigger: {
        trigger: '#cocktails',
        start: 'top 85%',
      },
      opacity: 0,
      y: 30,
      duration: 1,
      stagger: 0.3,
      ease: 'power2.out',
    });
  }, []);

  return (
    <section
      id="cocktails"
      className="
        relative 
        min-h-dvh 
        w-full 
        overflow-hidden 
        flex 
        justify-center 
        items-center 
        z-[5]
        bg-transparent
        pt-[10vh]  /* ensures smooth spacing from Hero */
      "
    >
      {/* ✅ Noise overlay for subtle texture */}
      <div className='absolute inset-0 bg-[url("/images/noise.png")] bg-cover bg-center opacity-30 -z-10'></div>

      {/* 🌿 Parallax leaves */}
      <img
        src="/images/cocktail-left-leaf.png"
        alt="Left leaf"
        id="c-left-leaf"
        className="absolute left-0 md:bottom-0 md:top-auto -top-20 md:w-fit w-1/3 pointer-events-none"
      />
      <img
        src="/images/cocktail-right-leaf.png"
        alt="Right leaf"
        id="c-right-leaf"
        className="absolute right-0 md:bottom-0 md:top-auto -top-20 md:w-fit w-1/3 pointer-events-none"
      />

      {/* 🍹 Content */}
      <div className="container mx-auto relative z-10 flex md:flex-row flex-col justify-between items-start gap-20 pt-20 2xl:px-0 px-5 text-white">
        {/* Popular Cocktails */}
        <div className="space-y-8 w-full md:w-fit">
          <h2 className="text-xl font-medium text-yellow">Most popular cocktails</h2>
          <ul className="space-y-8">
            {cocktailLists.map((drink) => (
              <li key={drink.name} className="flex justify-between items-start">
                <div className="md:me-28">
                  <h3 className="font-modern-negra 2xl:text-3xl text-xl text-yellow">
                    {drink.name}
                  </h3>
                  <p className="text-sm opacity-80">
                    {drink.country} | {drink.detail}
                  </p>
                  <span className="text-xl font-medium">- {drink.price}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Loved Cocktails */}
        <div className="space-y-8 w-full md:w-fit pb-20 md:pb-0">
          <h2 className="text-xl font-medium text-yellow">Most loved cocktails</h2>
          <ul className="space-y-8">
            {cocktailLists.map((drink) => (
              <li key={`${drink.name}-loved`} className="flex justify-between items-start">
                <div className="md:me-28">
                  <h3 className="font-modern-negra 2xl:text-3xl text-xl text-yellow">
                    {drink.name}
                  </h3>
                  <p className="text-sm opacity-80">
                    {drink.country} | {drink.detail}
                  </p>
                  <span className="text-xl font-medium">- {drink.price}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Cocktails;
