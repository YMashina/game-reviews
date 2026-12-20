import '@mantine/core/styles.css';
import './globals.scss';

import {
  MantineProvider,
  ColorSchemeScript,
  mantineHtmlProps,
} from '@mantine/core';
import Header from "@/components/Header/Header";
import React from "react";
import QueryProvider from "@/providers/QueryProvider";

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
      <ColorSchemeScript/>
    </head>
    <body>
    <MantineProvider>
      <QueryProvider>
        <Header/>
        <main>
          {children}
        </main>
      </QueryProvider>
    </MantineProvider>
    </body>
    </html>
  );
}