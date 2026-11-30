import { notFound } from 'next/navigation';
import { locations } from '../content';
import { validateConfig } from '../progress';
import Story from '../story';

export function generateStaticParams() {
  return Object.keys(locations).map(location => ({ location }));
}

export default async function LocationPage({ params }: {
  params: Promise<{ location: string }>;
}) {
  const { location } = await params;
  if (location !== 'fontys' && location !== 'klokhuis') notFound();
  return <Story location={location} config={validateConfig(locations[location])} />;
}
