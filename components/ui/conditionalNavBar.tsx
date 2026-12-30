'use client';

import { usePathname } from 'next/navigation';
import NavBar from '@/components/ui/navBar';

export default function ConditionalNavBar() {
  const pathname = usePathname();

  if (pathname.startsWith('/pages')) {
    return null;
  }

  return <NavBar />;
}