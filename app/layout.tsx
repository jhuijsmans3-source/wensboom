import type { Metadata } from 'next';
import './styles.css';

export const metadata: Metadata = {
  title: 'De Wensboom 2026',
  description: 'Een kleine wens. Een groot gebaar.',
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="nl"><body>{children}</body></html>;
}
