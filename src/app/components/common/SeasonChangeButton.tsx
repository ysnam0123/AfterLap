'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

export default function SeasonChangeButton({
  opened: controlledOpened,
  setOpenedAction,
  years,
  selectedYear,
  setSelectedYearAction,
  className,
}: {
  opened?: boolean;
  setOpenedAction?: (state: boolean) => void;
  years: number[];
  selectedYear: number;
  setSelectedYearAction: (year: number) => void;
  className?: string;
}) {
  const [internalOpened, setInternalOpened] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const opened = controlledOpened ?? internalOpened;
  const setOpened = setOpenedAction ?? setInternalOpened;

  useEffect(() => {
    if (!opened) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpened(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpened(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [opened, setOpened]);

  return (
    <>
      <div ref={rootRef} className="relative z-30">
        <button
          type="button"
          onClick={() => setOpened(!opened)}
          aria-haspopup="listbox"
          aria-expanded={opened}
          aria-controls={opened ? listboxId : undefined}
          className={twMerge(
            `mb-2.5 flex h-8 w-21 cursor-pointer items-center justify-center gap-1 rounded-[10px] border border-(--color-box-border) bg-(--color-box-bg) text-[14px] font-bold sm:mb-10 sm:h-12.5 sm:w-36 sm:text-[20px] sm:hover:bg-(--color-box-hover)`,
            className,
          )}
        >
          <span>{selectedYear}</span>
          <ChevronDown
            className={`h-4.5 w-4.5 transition-transform sm:h-6 sm:w-6 ${opened ? 'rotate-180' : ''}`}
          />
        </button>
        {opened && (
          <div className="absolute top-full z-800">
            <ul
              id={listboxId}
              role="listbox"
              aria-label="시즌 선택"
              className="w-21 overflow-hidden rounded-[10px] border border-(--color-box-border) bg-(--color-box-bg) text-center text-[20px] font-bold sm:w-36"
            >
              {years.map((year) => (
                <li key={year} role="none">
                  <button
                    type="button"
                    role="option"
                    aria-selected={year === selectedYear}
                    onClick={() => {
                      setSelectedYearAction(year);
                      setOpened(false);
                    }}
                    className="flex h-12.5 w-full cursor-pointer items-center justify-center hover:bg-(--color-box-hover) aria-selected:bg-(--color-box-hover)"
                  >
                    {year}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}
