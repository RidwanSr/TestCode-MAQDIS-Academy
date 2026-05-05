import './globals.css';

export const metadata = {
  title: 'Pesantren Putri Al-Hasana',
  description: 'Pesantren Putri Al-Hasana - Lembaga pendidikan Islam terpercaya dengan program tahfidz, fiqih, dan kurikulum nasional terintegrasi.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
