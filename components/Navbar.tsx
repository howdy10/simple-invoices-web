'use client';

import Link from 'next/link';
import { useSettings } from '@/context/SettingsContext';

interface NavbarProps {
  title: string;
  backHref?: string;
  right?: React.ReactNode;
}

export default function Navbar({ title, backHref, right }: NavbarProps) {
  const { t } = useSettings();

  return (
    <header className="sticky top-0 z-10 bg-brand text-white shadow-md">
      <div className="flex items-center h-14 px-4 gap-3">
        {backHref && (
          <Link href={backHref} className="text-white/90 hover:text-white font-medium text-sm">
            ‹ {t('back')}
          </Link>
        )}
        <h1 className="flex-1 font-semibold text-base truncate">{title}</h1>
        {right}
      </div>
    </header>
  );
}
