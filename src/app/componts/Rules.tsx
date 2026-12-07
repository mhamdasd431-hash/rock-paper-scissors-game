'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Rules() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 rounded-lg border-2 border-white/30 px-6 py-2 text-sm font-semibold tracking-[0.2em] text-white transition-colors duration-200 hover:bg-white/10 md:bottom-8 md:right-10 md:px-8 md:text-base"
      >
        RULES
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative rounded-xl bg-white p-8 md:p-10"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 transition-opacity duration-200 hover:opacity-60 md:right-6 md:top-6"
            >
              <Image
                src="/images/icon-close.svg"
                alt="Close"
                width={20}
                height={20}
                className="h-5 w-5"
              />
            </button>

            <Image
              src="/images/image-rules.svg"
              alt="Rules"
              width={304}
              height={270}
              className="h-auto w-[260px] md:w-[304px]"
            />
          </div>
        </div>
      )}
    </>
  );
}
