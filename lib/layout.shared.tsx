import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <img src="/brand/adlyfy-wordmark-black.svg" alt={appName} className="h-5 dark:hidden" />
          <img src="/brand/adlyfy-wordmark-white.svg" alt={appName} className="h-5 hidden dark:block" />
          {process.env.NEXT_PUBLIC_DOCS_ENV === 'qa' && (
            <span className="ms-2 rounded bg-fd-muted px-1.5 text-xs font-semibold">QA</span>
          )}
        </>
      ),
    },
    links: [
      {
        type: 'custom',
        on: 'menu',
        children: (
          <a href="https://scalvo.ai" className="flex items-center px-2" aria-label="Scalvo">
            <img src="/brand/scalvo-lockup-horizontal-color.svg" alt="Scalvo" className="h-5 dark:hidden" />
            <img src="/brand/scalvo-lockup-horizontal-color-dark.svg" alt="Scalvo" className="h-5 hidden dark:block" />
          </a>
        ),
      },
    ],
  };
}
