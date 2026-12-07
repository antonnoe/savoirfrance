import type { Metadata } from 'next';
import CadeauxView from './CadeauxView';
import '../concept.css';

export const metadata: Metadata = {
  title: 'Les cadeaux | SavoirFrance',
  description: 'Les outils déjà livrés à nos clients, présentés dans leur boîte. La même vitrine que sur Infofrankrijk.com.',
};

export default function Page() { return <CadeauxView />; }
