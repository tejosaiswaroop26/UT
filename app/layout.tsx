import { Nunito } from 'next/font/google';
import './globals.css';

// Nunito is the closest free Google font to Genshin's English UI font
const nunito = Nunito({ 
  subsets: ['latin'], 
  weight: ['400', '600', '700', '800'] 
});

export const metadata = {
  title: 'Food & Places Tracker',
  description: 'A shared database for our favorite spots',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${nunito.className} bg-[#F9F6F0] text-[#3B4255]`}>
        {children}
      </body>
    </html>
  );
}