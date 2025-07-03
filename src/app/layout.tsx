import './globals.css'

export const metadata = {
  title: 'Gerenciador de Posts',
  description: 'CRUD de Posts com Next.js e Tailwind',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}