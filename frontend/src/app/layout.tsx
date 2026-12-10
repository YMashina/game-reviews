import '@mantine/core/styles.css';
import './globals.scss';

import {
  MantineProvider,
  ColorSchemeScript,
  mantineHtmlProps,
} from '@mantine/core';
import Header from "@/app/components/Header/Header";

export const metadata = {
  title: 'Game Reviews',
  description: 'Game reviews and ratings',
};

export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" {...mantineHtmlProps}>
    <head>
      <ColorSchemeScript/><title>Game Reviews</title>
    </head>
    <body>
    <MantineProvider>
      <Header/>
      <main>
        {children}
      </main>
    </MantineProvider>
    </body>
    </html>
  );
}