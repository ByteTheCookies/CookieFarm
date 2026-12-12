import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { DefaultNotFound } from 'fumadocs-ui/layouts/home/not-found';
import { Provider, type ProviderProps } from '@/components/provider';
import Landing from '@/components/landing';
import { baseOptions } from '@/lib/layout.shared';

export function Home({ children, ...props }: ProviderProps) {
  return (
    <Provider {...props}>
      <HomeLayout {...baseOptions()}>
        {children}
      </HomeLayout>
    </Provider>
  );
}

/** `children` is the highlighted exploit example */
export function HomePage({ children, ...props }: ProviderProps) {
  return (
    <Home {...props}>
      <Landing code={children} />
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
