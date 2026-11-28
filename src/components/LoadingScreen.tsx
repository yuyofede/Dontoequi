'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

type Phase = 'loading' | 'drawing' | 'fading' | 'done';

export default function LoadingScreen() {
  const [phase, setPhase] = useState<Phase>('loading');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('drawing'), 600);
    const t2 = setTimeout(() => setPhase('fading'), 2200);
    const t3 = setTimeout(() => setPhase('done'), 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (phase === 'done') return null;

  const visible = phase !== 'fading';
  const showLogo = phase === 'drawing';

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ backgroundColor: '#053457' }}
      aria-hidden="true"
    >
      <div
        className="flex items-center justify-center transition-all duration-1000 ease-in-out"
        style={{
          opacity: showLogo ? 1 : 0,
          transform: showLogo ? 'scale(1)' : 'scale(0.94)',
        }}
      >
        <Image
          src="/Code_Generated_Image.png"
          alt="Logo DontoEqui"
          width={1024}
          height={765}
          priority
          className="h-24 w-auto md:h-28"
        />
      </div>
    </div>
  );
}
