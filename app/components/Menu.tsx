/* eslint-disable @next/next/no-img-element */
'use client';

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { allCocktails } from '@/constants';

export const Menu = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLParagraphElement | null>(null);

  const leftLeafRef = useRef<HTMLImageElement | null>(null);
  const rightLeafRef = useRef<HTMLImageElement | null>(null);

  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useGSAP(
    () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out', duration: 1 },
        });

        // 🍃 Animate leaves in
        tl.fromTo(
          leftLeafRef.current,
          { opacity: 0, x: -100, rotate: -10 },
          { opacity: 1, x: 0, rotate: 0, duration: 1.2 },
        );

        tl.fromTo(
          rightLeafRef.current,
          { opacity: 0, x: 100, rotate: 10 },
          { opacity: 1, x: 0, rotate: 0, duration: 1.2 },
          '<', // start at same time as left leaf
        );

        // 🥂 Main image animation
        tl.fromTo(
          imageRef.current,
          { opacity: 0, scale: 0.95, xPercent: 20 },
          { opacity: 1, scale: 1, xPercent: 0 },
          '-=0.5',
        );

        // 🍸 Title
        tl.fromTo(
          titleRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.6',
        );

        // 📝 Details
        const detailEls = detailsRef.current?.querySelectorAll('h2, p');
        if (detailEls && detailEls.length > 0) {
          tl.fromTo(
            Array.from(detailEls),
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, stagger: 0.1, duration: 0.8 },
            '-=0.5',
          );
        }

        // 🌿 Continuous gentle sway
        gsap.to(leftLeafRef.current, {
          rotate: -5,
          yoyo: true,
          repeat: -1,
          duration: 3,
          ease: 'sine.inOut',
        });

        gsap.to(rightLeafRef.current, {
          rotate: 5,
          yoyo: true,
          repeat: -1,
          duration: 3,
          ease: 'sine.inOut',
        });
      }, sectionRef);

      return () => ctx.revert();
    },
    { dependencies: [currentIndex], scope: sectionRef },
  );

  const totalCocktails = allCocktails.length;

  const goToSlide = (index: number) => {
    const newIndex = (index + totalCocktails) % totalCocktails;

    gsap.to(imageRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.5,
      ease: 'power2.inOut',
      onComplete: () => setCurrentIndex(newIndex),
    });
  };

  const getCocktailAt = (offset: number) =>
    allCocktails[(currentIndex + offset + totalCocktails) % totalCocktails];

  const currentCocktail = getCocktailAt(0);
  const prevCocktail = getCocktailAt(-1);
  const nextCocktail = getCocktailAt(1);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative w-full md:mt-40 mt-0 2xl:px-0 px-5 py-20 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-black via-zinc-900 to-black overflow-hidden"
    >
      {/* Decorative leaves */}
      <img
        ref={leftLeafRef}
        src="/images/slider-left-leaf.png"
        alt="left-leaf"
        className="object-contain absolute -bottom-20 left-0 md:w-auto w-1/3 pointer-events-none select-none"
      />
      <img
        ref={rightLeafRef}
        src="/images/slider-right-leaf.png"
        alt="right-leaf"
        className="object-contain absolute -top-40 right-0 md:w-auto w-1/4 pointer-events-none select-none"
      />

      {/* Tabs */}
      <nav
        className="grid md:grid-cols-4 grid-cols-2 md:gap-20 gap-10 sm:mb-32 mb-20 relative z-10 md:max-w-6xl mx-auto"
        aria-label="Cocktail Navigation"
      >
        {allCocktails.map((cocktail, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={cocktail.id}
              onClick={() => goToSlide(index)}
              className={`md:text-3xl text-xl pb-2 border-b font-modern-negra cursor-pointer transition-colors ${
                isActive
                  ? 'text-white border-white'
                  : 'text-white/50 border-white/50 hover:text-yellow hover:border-yellow'
              }`}
            >
              {cocktail.name}
            </button>
          );
        })}
      </nav>

      {/* Content */}
      <div className="flex flex-col justify-between items-center container mx-auto relative">
        {/* Arrows */}
        <div className="flex items-center justify-between w-full absolute z-10 top-1/2 -translate-y-1/2">
          <button
            onClick={() => goToSlide(currentIndex - 1)}
            className="text-white hover:text-yellow cursor-pointer transition-colors max-w-36 text-left flex flex-col items-start"
          >
            <span className="text-3xl font-modern-negra leading-none hidden md:block">
              {prevCocktail.name}
            </span>
            <img src="/images/right-arrow.png" alt="right-arrow" aria-hidden="true" />
          </button>

          <button
            onClick={() => goToSlide(currentIndex + 1)}
            className="text-white hover:text-yellow cursor-pointer transition-colors max-w-36 text-right flex flex-col items-end"
          >
            <span className="text-3xl font-modern-negra leading-none hidden md:block">
              {nextCocktail.name}
            </span>
            <img src="/images/left-arrow.png" alt="left-arrow" aria-hidden="true" />
          </button>
        </div>

        {/* Main cocktail image */}
        <div className="cocktail flex justify-center items-center mt-10 relative z-0">
          <img
            ref={imageRef}
            src={currentCocktail.image}
            alt={currentCocktail.name}
            className="object-contain h-[60vh] transition-transform duration-700 ease-out"
          />
        </div>

        {/* Recipe Info */}
        <div className="recipe flex max-md:flex-col gap-10 md:items-center justify-between w-full lg:absolute bottom-0">
          <div className="info space-y-4 lg:translate-y-20">
            <p className="text-lg">Recipe for:</p>
            <p
              ref={titleRef}
              id="title"
              className="font-modern-negra md:text-6xl text-3xl text-yellow max-w-40"
            >
              {currentCocktail.name}
            </p>
          </div>

          <div ref={detailsRef} className="details space-y-5 md:max-w-md text-left">
            <h2 className="md:text-5xl text-3xl font-serif">{currentCocktail.title}</h2>
            <p className="md:text-lg pe-5">{currentCocktail.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
