import type { Metadata } from 'next';
import { getActu } from '../lib/institutionnel';
import InstitutionnelView from './InstitutionnelView';
import '../concept.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Le cadre institutionnel | SavoirFrance',
  description: 'Qui décide, comment, avec quelle compétence : des explications institutionnelles tirées uniquement de sources officielles françaises, européennes et néerlandaises, sans opinion, datées et vérifiables.',
};

export default async function Page() {
  const actu = await getActu();
  return <InstitutionnelView actu={actu} />;
}
