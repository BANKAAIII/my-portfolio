'use client';

import { usePathname } from 'next/navigation';
import ProjectsNavBar from './projectsNavBar';

export default function ConditionalProjectsNavBar() {
  const pathname = usePathname();

  if (pathname.startsWith('/pages/projects/*')) {
    return <ProjectsNavBar/>
  }

  return null;
}
