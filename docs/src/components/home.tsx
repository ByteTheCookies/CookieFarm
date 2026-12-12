import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { DefaultNotFound } from 'fumadocs-ui/layouts/home/not-found';
import type { LinkItemType } from 'fumadocs-ui/layouts/shared';
import { BookIcon, DownloadIcon, SyringeIcon } from 'lucide-react';
import { Provider, type ProviderProps } from '@/components/provider';
import Landing from '@/components/landing';
import { baseOptions } from '@/lib/layout.shared';

const links: LinkItemType[] = [
  { text: 'Documentation', label: 'main docs', url: '/docs', icon: <BookIcon />, active: 'nested-url' },
  {
    text: 'Installation',
    label: 'installation docs',
    url: '/docs/installation',
    icon: <DownloadIcon />,
    active: 'nested-url',
  },
  { text: 'Exploits', label: 'exploit docs', url: '/docs/exploits', icon: <SyringeIcon />, active: 'nested-url' },
];

export function Home({ children, ...props }: ProviderProps) {
  return (
    <Provider {...props}>
      <HomeLayout links={links} {...baseOptions()}>
        {children}
      </HomeLayout>
    </Provider>
  );
}

export function HomePage(props: ProviderProps) {
  return (
    <Home {...props}>
      <Landing />
    </Home>
  );
}

export function NotFound(props: ProviderProps) {
  return (
    <Home {...props}>
      <DefaultNotFound />
    </Home>
  );
}
