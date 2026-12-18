import { pageMeta } from '@/lib/page-meta';
import { TechClient } from './TechClient';

export const metadata = pageMeta({
  path: '/tech',
  title: 'Outils & expériences — Alexandre Djengue · Xtincell',
  description:
    'Shinkiro chez UPgraders, le jeu de rôle NEO-KINARA et neuf autres projets d’Alexandre Djengue. Direction de la création, conception produit et développement assisté par IA.',
});

export default function FolioTechPage() {
  return <TechClient />;
}
