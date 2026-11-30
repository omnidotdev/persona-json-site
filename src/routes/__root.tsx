import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";

import { ErrorBoundary, NotFound } from "@/components/layout";
import app from "@/lib/config/app.config";
import appCss from "@/lib/styles/globals.css?url";
import ThemeProvider from "@/providers/ThemeProvider";
import { getThemeServerFn } from "@/server/functions/theme";

import type { QueryClient } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";

/**
 * Root route.
 */
export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: `${app.name} - ${app.tagline}`,
      },
      {
        name: "description",
        content: app.description,
      },
      {
        property: "og:title",
        content: `${app.name} - ${app.tagline}`,
      },
      {
        property: "og:description",
        content: app.description,
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: app.url,
      },
      {
        property: "og:image",
        content: `${app.url}/og.png`,
      },
      {
        property: "og:image:width",
        content: "1200",
      },
      {
        property: "og:image:height",
        content: "630",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: `${app.name} - ${app.tagline}`,
      },
      {
        name: "twitter:description",
        content: app.description,
      },
      {
        name: "twitter:image",
        content: `${app.url}/og.png`,
      },
      {
        name: "twitter:creator",
        content: "@omnidotdev",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: app.url,
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      // Icons come from the synced catalog brand kit (`bun brand:sync`)
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/brand/mark.svg",
      },
      // .ico fallback for surfaces that don't read SVG favicons (link previews, iMessage)
      { rel: "icon", href: "/brand/favicon.ico", sizes: "any" },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/brand/apple-touch-icon.png",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: app.name,
          url: app.url,
          description: app.description,
        }),
      },
    ],
  }),
  loader: () => getThemeServerFn(),
  errorComponent: ErrorBoundary,
  notFoundComponent: NotFound,
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

/**
 * Root document.
 */
function RootDocument({ children }: PropsWithChildren) {
  const theme = Route.useLoaderData();

  return (
    <html suppressHydrationWarning lang="en" className={theme}>
      <head>
        <HeadContent />
      </head>

      <body>
        <ThemeProvider theme={theme}>{children}</ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}

export default RootDocument;
