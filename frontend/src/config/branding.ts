/**
 * Personnalisation de la page de connexion.
 *
 * Logo : remplacez le fichier `frontend/public/logo.svg` par votre logo
 * (même nom, ou changez `logoSrc` ci-dessous vers logo.png, etc.).
 */
export const BRANDING = {
  logoSrc: '/logo.jpeg',
  logoAlt: 'Logo EST',
  /** Fond uni — même bleu marine que l'arrière-plan du logo EST */
  authBgColor: '#00103a',
  welcomeTitle: 'Bienvenue',
  welcomeSubtitle:
    'Plateforme de gestion et de suivi des diplômes de l\'École Supérieure de Technologie.',
  appName: 'Suivi des Diplômes',
  features: ['Suivi en temps réel', 'Gestion centralisée', 'Historique complet'],
} as const
