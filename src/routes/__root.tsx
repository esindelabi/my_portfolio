import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import Header from '../components/Header'
import Footer from '../components/Footer'
import { profile } from '../data/profile'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: `${profile.name} - ${profile.title}`,
      },
      {
        name: 'description',
        content: profile.bio,
      },
      {
        name: 'keywords',
        content: 'developpeur, fullstack, react, typescript, portfolio, modupe sounton',
      },
      {
        name: 'author',
        content: profile.name,
      },
      {
        name: 'theme-color',
        content: '#0f172a',
      },
      {
        property: 'og:title',
        content: `${profile.name} - ${profile.title}`,
      },
      {
        property: 'og:description',
        content: profile.bio,
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:url',
        content: 'https://mondukpe.vercel.app',
      },
      {
        property: 'og:image',
        content: '/img/profile.png',
      },
      {
        property: 'og:site_name',
        content: profile.name,
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:site',
        content: '@esindelabi',
      },
      {
        name: 'twitter:title',
        content: `${profile.name} - ${profile.title}`,
      },
      {
        name: 'twitter:description',
        content: profile.bio,
      },
      {
        name: 'twitter:image',
        content: '/img/profile.png',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'icon',
        href: '/favicon.ico',
        type: 'image/x-icon',
      },
      {
        rel: 'apple-touch-icon',
        href: '/logo192.png',
      },
    ],
  }),

  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        <Header />
        <main className="lg:ml-80 min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
          {children}
        </main>
        <Footer />
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
