import { type SerializedPageTree, useFumadocsLoader } from 'fumadocs-core/source/client';
import type { TOCItemType } from 'fumadocs-core/toc';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  PageLastUpdate,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import type { OpenAPIPageProps } from 'fumadocs-openapi/ui';
import { Provider, type ProviderProps } from '@/components/provider';
import { Feedback } from '@/components/feedback/client';
import { APIPage } from '@/components/api-page';
import { baseOptions } from '@/lib/layout.shared';

interface LayoutProps extends ProviderProps {
  tree: SerializedPageTree;
}

function Layout({ tree, children, ...props }: LayoutProps) {
  const data = useFumadocsLoader({ tree });

  return (
    <Provider {...props}>
      <DocsLayout {...baseOptions({ customNav: false })} tree={data.tree}>
        {children}
      </DocsLayout>
    </Provider>
  );
}

export interface DocsProps extends LayoutProps {
  title: string;
  description?: string;
  toc: TOCItemType[];
  full?: boolean;
  lastModified?: Date;
  markdownUrl: string;
  githubUrl: string;
}

/**
 * The React island of docs pages, the MDX content is passed as children.
 */
export function Docs({
  title,
  description,
  toc,
  full,
  lastModified,
  markdownUrl,
  githubUrl,
  children,
  ...props
}: DocsProps) {
  return (
    <Layout {...props}>
      {/* `normal` because `clerk` is broken in firefox based browsers */}
      <DocsPage toc={toc} tableOfContent={{ style: 'normal' }} full={full}>
        <DocsTitle>{title}</DocsTitle>
        <DocsDescription className="mb-0">{description}</DocsDescription>
        <div className="flex flex-row gap-2 items-center border-b pb-6">
          <MarkdownCopyButton markdownUrl={markdownUrl} />
          <ViewOptionsPopover markdownUrl={markdownUrl} githubUrl={githubUrl} />
        </div>
        {children}
        <div className="mt-12 flex justify-end">{lastModified && <PageLastUpdate date={lastModified} />}</div>
        <Feedback
          onSendAction={async (feedback) => {
            // JSON content type: cross-site requests need a CORS preflight, Astro's form origin check doesn't apply
            const res = await fetch('/api/feedback', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(feedback),
            });
            return res.json();
          }}
        />
      </DocsPage>
    </Layout>
  );
}

export interface OpenAPIDocsProps extends LayoutProps {
  title?: string;
  description?: string;
  props: OpenAPIPageProps;
}

/** The React island of OpenAPI pages */
export function OpenAPIDocs({ title, description, props, ...rest }: OpenAPIDocsProps) {
  return (
    <Layout {...rest}>
      <DocsPage full>
        <DocsTitle>{title}</DocsTitle>
        <DocsDescription className="mb-0">{description}</DocsDescription>
        <DocsBody>
          <APIPage {...props} />
        </DocsBody>
      </DocsPage>
    </Layout>
  );
}
