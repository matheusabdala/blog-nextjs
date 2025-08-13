import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Blog - Um Blog Next.js',
  description: 'Descrição do Blog',
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return (
    <html lang='pt-BR'>
      <body>
        <header>
          <h1>Header</h1>
        </header>

        {children}

        <footer>
          <h1>footer</h1>
        </footer>
      </body>
    </html>
  );
}
