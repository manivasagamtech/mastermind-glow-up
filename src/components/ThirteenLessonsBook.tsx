import React from 'react';
import { ArrowUpRight, Award, Check, Star } from 'lucide-react';
import coverImage from '@/assets/13-lessons-of-life.jpg';

const AMAZON_URL = 'https://www.amazon.in/dp/B0HN4YQN6Z';

const lessons = [
  'Choose yourself without guilt',
  'Embrace solitude',
  'Make small changes that last',
  'Stop seeking constant validation',
  'Declutter your space and your mind',
  'Set healthy boundaries',
  'Celebrate small victories',
  'Step beyond your comfort zone'
];

const ThirteenLessonsBook = () => {
  return (
    <div
      id="book-13-lessons"
      className="relative -mx-3 sm:mx-0 mt-20 lg:mt-28 scroll-mt-24 overflow-hidden rounded-[2rem] border border-sky-200/70 bg-gradient-to-br from-sky-100 via-sky-50 to-white px-6 py-12 sm:px-10 lg:px-16 lg:py-16 shadow-xl"
    >
      <div className="pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full bg-sky-200/60 blur-3xl" />

      <div className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_340px] gap-x-12 xl:gap-x-16 gap-y-10 items-center">
        {/* Heading */}
        <div className="text-center lg:text-left lg:col-start-1 lg:row-start-1 lg:self-end">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-950 px-4 py-2 mb-6 text-xs sm:text-sm font-semibold uppercase tracking-widest text-amber-200">
            <Award size={16} className="text-amber-300" />
            Amazon Bestseller
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-blue-950">
            13 Lessons{' '}
            <span className="whitespace-nowrap">
              <span className="italic font-normal text-amber-600">of</span> Life
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            The new book by <span className="font-semibold text-blue-950">Dr. Deepti Verma</span>
          </p>
        </div>

        {/* Cover */}
        <div className="flex justify-center lg:col-start-2 lg:row-start-1 lg:row-span-2">
          <div className="w-full max-w-[260px] sm:max-w-[300px] lg:max-w-none">
            <img
              src={coverImage}
              alt="Cover of 13 Lessons of Life by Dr. Deepti Verma"
              width={880}
              height={1360}
              className="w-full h-auto rounded-[6px] shadow-2xl ring-1 ring-blue-950/10"
              loading="lazy"
            />
            <div className="mt-6 mx-auto flex w-fit items-center gap-3 rounded-2xl bg-white px-5 py-3 shadow-lg border border-sky-100 whitespace-nowrap">
              <span className="text-3xl font-bold text-blue-950">5.0</span>
              <div>
                <div className="flex gap-0.5 text-amber-500" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-xs font-medium text-slate-500">Reader rating on Amazon</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
          <p className="text-lg text-slate-700 leading-relaxed">
            Changing your life doesn’t have to begin with a dramatic breakthrough. It can begin with one lesson,
            one decision and one small step. Drawing on her own experiences and her years of coaching,
            Dr. Deepti Verma shares 13 lessons to help you let go of limiting habits and rediscover your self-worth,
            with practical exercises that turn each idea into everyday action.
          </p>

          <h3 className="mt-8 font-semibold text-blue-950">Some of the lessons inside</h3>
          <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-3">
            {lessons.map((lesson) => (
              <li key={lesson} className="flex items-start gap-3 text-slate-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <Check size={13} strokeWidth={3} />
                </span>
                {lesson}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center lg:items-start xl:items-center gap-4">
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buy 13 Lessons of Life on Amazon"
              className="inline-flex w-full sm:w-auto shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full bg-blue-950 px-5 sm:px-8 py-4 text-base sm:text-lg font-bold text-white shadow-lg transition-all duration-300 hover:bg-amber-600 hover:shadow-xl hover:scale-105"
            >
              Buy Now on Amazon
              <ArrowUpRight size={20} />
            </a>
            <p className="text-sm text-slate-500">Paperback · 164 pages · Adhyyan Books</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThirteenLessonsBook;
