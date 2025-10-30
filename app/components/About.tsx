'use client';

/* eslint-disable @next/next/no-img-element */
import React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText);

const About = () => {
  useGSAP(() => {
    // Split the title into words
    const titleSplit = new SplitText('#about h2', { type: 'words' });

    // Create a timeline that triggers when section enters viewport
    const scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: '#about',
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    });

    scrollTimeline
      .from(titleSplit.words, {
        opacity: 0,
        yPercent: 100,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.03,
      })
      .from(
        '.top-grid > div, .bottom-grid > div',
        {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: 'power2.out',
          stagger: 0.1,
        },
        '-=0.4',
      );
  }, []);

  return (
    <section id="about" className="min-h-screen py-28 2xl:px-0 px-5 container mx-auto">
      <div className="mb-16 md:px-0 px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left column */}
          <div className="md:col-span-8">
            <p className="inline-block rounded-full bg-white text-black px-4 py-2 text-sm font-medium mb-8">
              Best Cocktails
            </p>
            <h2 className="text-5xl md:text-6xl font-modern-negra max-w-lg">
              Where every detail matters <span className="text-white">-</span> from muddle to
              garnish
            </h2>
          </div>

          {/* Right column */}
          <div className="md:col-span-4 space-y-5 flex flex-col justify-between">
            <p className="text-lg">
              Every cocktail we serve is a reflection of our obsession with detail — from the first
              muddle to the final garnish. That care is what turns a simple drink into something
              truly memorable.
            </p>

            <div className="flex flex-col justify-between md:gap-2 gap-5">
              <p className="md:text-3xl text-xl font-bold">
                <span className="text-yellow font-bold text-5xl">4.5</span>/5
              </p>
              <p className="text-sm text-white-100">More than +12,000 customers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top grid */}
      <div className="top-grid grid grid-cols-1 xl:grid-cols-12 gap-5 mb-5 md:px-0 px-5">
        <div className="rounded-3xl overflow-hidden h-72 relative md:col-span-3">
          <div className='absolute inset-0 size-full bg-[url("/images/noise.png")]' />
          <img src="/images/abt1.png" alt="grid-img1" className="object-cover w-full h-full" />
        </div>

        <div className="rounded-3xl overflow-hidden h-72 relative md:col-span-6">
          <div className='absolute inset-0 size-full bg-[url("/images/noise.png")]' />
          <img src="/images/abt2.png" alt="grid-img2" className="object-cover w-full h-full" />
        </div>

        <div className="rounded-3xl overflow-hidden h-72 relative md:col-span-3">
          <div className='absolute inset-0 size-full bg-[url("/images/noise.png")]' />
          <img src="/images/abt5.png" alt="grid-img5" className="object-cover w-full h-full" />
        </div>
      </div>

      {/* Bottom grid */}
      <div className="bottom-grid grid grid-cols-1 md:grid-cols-12 gap-5 md:px-0 px-5">
        <div className="rounded-3xl overflow-hidden h-72 relative md:col-span-8">
          <div className='absolute inset-0 size-full bg-[url("/images/noise.png")]' />
          <img src="/images/abt3.png" alt="grid-img3" className="object-cover w-full h-full" />
        </div>

        <div className="rounded-3xl overflow-hidden h-72 relative md:col-span-4">
          <div className='absolute inset-0 size-full bg-[url("/images/noise.png")]' />
          <img src="/images/abt4.png" alt="grid-img4" className="object-cover w-full h-full" />
        </div>
      </div>
    </section>
  );
};

export default About;
