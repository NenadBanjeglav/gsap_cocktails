/* eslint-disable @next/next/no-img-element */
'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger, SplitText } from 'gsap/all';
import { openingHours, socials, storeInfo } from '@/constants';

gsap.registerPlugin(ScrollTrigger, SplitText);

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    const title = section.querySelector('h2');
    const h3s = section.querySelectorAll('h3');
    const ps = section.querySelectorAll('p');
    const leftLeaf = section.querySelector('#f-left-leaf');
    const rightLeaf = section.querySelector('#f-right-leaf');

    if (!title || !leftLeaf || !rightLeaf) return;

    const titleSplit = new SplitText(title, { type: 'words' });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        end: 'bottom center',
        toggleActions: 'play none none reverse',
        once: true,
      },
      defaults: { ease: 'power1.out' },
    });

    tl.from(titleSplit.words, {
      opacity: 0,
      yPercent: 100,
      stagger: 0.03,
      duration: 0.8,
    })
      .from([...h3s, ...ps], {
        opacity: 0,
        yPercent: 40,
        stagger: 0.05,
        duration: 0.6,
      })
      .to(rightLeaf, { y: '-50', duration: 1, ease: 'power1.inOut' })
      .to(leftLeaf, { y: '-50', duration: 1, ease: 'power1.inOut' }, '<');

    ScrollTrigger.refresh();
  }, []); // only runs once on mount

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative w-full overflow-hidden text-center md:mt-20 mt-0 px-4 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-amber-50 via-white to-amber-100"
    >
      {/* Decorative Leaves */}
      <img
        src="/images/footer-left-leaf.png"
        alt="left decorative leaf"
        id="f-left-leaf"
        className="absolute bottom-0 left-0 pointer-events-none lg:w-auto w-1/3"
      />
      <img
        src="/images/footer-right-leaf.png"
        alt="right decorative leaf"
        id="f-right-leaf"
        className="absolute top-0 right-0 pointer-events-none hidden lg:block"
      />

      {/* Content */}
      <div className="container mx-auto flex flex-col justify-between gap-10 py-16 lg:py-14 2xl:py-32 min-h-dvh">
        <h2 className="font-modern-negra text-5xl lg:text-6xl 2xl:text-8xl translate-y-5 md:translate-y-0">
          {storeInfo.heading}
        </h2>

        <div>
          <h3 className="uppercase text-base xl:text-base 2xl:text-lg mb-2">Visit Our Bar</h3>
          <p className="text-sm lg:text-2xl 2xl:text-3xl">{storeInfo.address}</p>
        </div>

        <div>
          <h3 className="uppercase text-base xl:text-base 2xl:text-lg mb-2">Contact Us</h3>
          <p className="text-sm lg:text-2xl 2xl:text-3xl">{storeInfo.contact.phone}</p>
          <p className="text-sm lg:text-2xl 2xl:text-3xl">{storeInfo.contact.email}</p>
        </div>

        <div>
          <h3 className="uppercase text-base xl:text-base 2xl:text-lg mb-2">Open Every Day</h3>
          {openingHours.map(({ day, time }) => (
            <p key={day} className="text-sm lg:text-2xl 2xl:text-3xl">
              {day}: {time}
            </p>
          ))}
        </div>

        <div>
          <h3 className="uppercase text-base xl:text-base 2xl:text-lg mb-2">Socials</h3>
          <div className="flex justify-center items-center gap-5">
            {socials.map(({ name, icon, url }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
                <img
                  src={icon}
                  alt={name}
                  className="w-8 h-8 transition-transform duration-200 hover:scale-110"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
