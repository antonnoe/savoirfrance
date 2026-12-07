import type { Metadata } from 'next';
import { getDepot } from '../lib/depot';
import DepotView from './DepotView';
import '../concept.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Le dépôt | SavoirFrance',
  description: 'Les sources officielles françaises sur lesquelles reposent nos recettes, contrôlées chaque jour. Chiffres en direct depuis PEIL.',
};

export default async function Page() {
  const result = await getDepot();
  return <DepotView result={result} />;
}
