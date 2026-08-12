import { NextResponse } from 'next/server'

// GET /api/help — return FAQ content
export async function GET() {
  const faq = [
    {
      category: 'Compte & connexion',
      questions: [
        {
          q: 'Comment créer un compte ?',
          a: 'Cliquez sur "Créer un compte" sur la page d\'accueil. Remplissez vos informations et choisissez votre rôle (élève, parent, enseignant).',
        },
        {
          q: 'J\'ai oublié mon mot de passe',
          a: 'Contactez l\'administrateur de votre école ou cliquez sur "Mot de passe oublié" (si activé).',
        },
        {
          q: 'Comment changer ma langue ?',
          a: 'Utilisez le sélecteur de langue en haut à droite (FR / KRE / EN).',
        },
      ],
    },
    {
      category: 'Cours & apprentissage',
      questions: [
        {
          q: 'Comment accéder à mes cours ?',
          a: 'Cliquez sur "Cours" dans le menu, puis choisissez votre niveau et matière. Dépliez les unités pour voir les leçons.',
        },
        {
          q: 'Puis-je télécharger les cours pour les lire hors ligne ?',
          a: 'Oui ! Les cours consultés sont mis en cache par le service worker. Vous pouvez y accéder même sans connexion.',
        },
        {
          q: 'Comment fonctionne le Professeur IA ?',
          a: 'Le Professeur IA est un assistant qui guide votre apprentissage. Il ne donne pas toujours la réponse : il vous aide à la trouver par vous-même.',
        },
      ],
    },
    {
      category: 'Examens',
      questions: [
        {
          q: 'Qu\'est-ce que le Mode Surveillé ?',
          a: 'Le Mode Surveillé active votre webcam et détecte les tentatives de triche (changement d\'onglet, copier-coller, sortie plein écran). Utilisé pour les examens blancs officiels.',
        },
        {
          q: 'Les simulations d\'examens sont-elles les vraies questions ?',
          a: 'NON. Les simulations sont alignées sur les compétences connues, mais elles NE PRÉDISENT PAS les questions officielles. Le MENFP reste seul juge du contenu réel.',
        },
      ],
    },
    {
      category: 'Paiement & abonnements',
      questions: [
        {
          q: 'Comment payer mon abonnement ?',
          a: 'Allez sur "Premium", choisissez un plan, puis un provider (NatCash, Stripe, etc.). Suivez les instructions.',
        },
        {
          q: 'Quels moyens de paiement acceptez-vous ?',
          a: 'NatCash, MonCash, Sogebank, Unibank, Stripe (cartes internationales), et espèces à l\'école.',
        },
        {
          q: 'Le plan gratuit est-il vraiment gratuit ?',
          a: 'Oui ! Vous pouvez utiliser l\'école gratuitement avec un accès limité (5 questions IA/jour, pas de simulations officielles).',
        },
      ],
    },
    {
      category: 'Notifications',
      questions: [
        {
          q: 'Comment activer les notifications push ?',
          a: 'Allez sur "Notifications" dans le menu, cliquez sur "Activer les notifications". Vous recevrez les résultats d\'examens, nouveaux cours, etc.',
        },
        {
          q: 'Comment installer l\'app sur mon téléphone ?',
          a: 'Sur Android Chrome : menu ⋮ → "Ajouter à l\'écran d\'accueil". Sur iPhone Safari : Partager → "Sur l\'écran d\'accueil".',
        },
      ],
    },
    {
      category: 'Bulletins & notes',
      questions: [
        {
          q: 'Comment voir mon bulletin ?',
          a: 'Les élèves vont dans leur tableau de bord, les parents dans "Espace Parent" → "Bulletin". Vous pouvez l\'imprimer ou l\'exporter en PDF.',
        },
        {
          q: 'Quand sont publiés les bulletins ?',
          a: 'À la fin de chaque trimestre (généralement en décembre, mars, et juin).',
        },
      ],
    },
  ]

  return NextResponse.json({ faq })
}
