import type { Metadata } from 'next';
import { getDepot } from '../lib/depot';
import { getPeilParams, getStreet, getTools } from '../lib/tableau';
import TableauView from './TableauView';
import '../concept.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Tableau de bord | SavoirFrance',
  description: 'L’usine, en direct : les sources du dépôt, les outils livrés, la santé des sites et les paramètres PEIL. Lecture seule.',
};

export default async function Page() {
  const [depot, street, tools, peil] = await Promise.all([getDepot(), getStreet().catch(() => null), getTools(), getPeilParams()]);
  const times = [depot.ok ? depot.fetchedAt : null, street?.checkedAt, tools?.fetchedAt, peil?.fetchedAt].filter(Boolean) as string[];
  const updatedAt = times.length ? times.sort()[0] : null;
  return <TableauView depot={depot} street={street} tools={tools} peil={peil} updatedAt={updatedAt} />;
}
