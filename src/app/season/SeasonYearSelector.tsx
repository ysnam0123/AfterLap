'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import SeasonChangeButton from '../components/common/SeasonChangeButton';
import { years } from '@/data/years';

export default function SeasonYearSelector({
  selectedYear,
}: {
  selectedYear: number;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <div className={isPending ? 'pointer-events-none opacity-60' : undefined}>
      <SeasonChangeButton
        years={years}
        selectedYear={selectedYear}
        setSelectedYearAction={(year) => {
          startTransition(() => {
            router.push(`/season?year=${year}`);
          });
        }}
      />
    </div>
  );
}
