# Qui es-tu vraiment ? 🕺✨

Petit site disco (Next.js + Prisma) pour organiser un jeu en 3 temps :
1. **Remplissage** — chacun crée son compte (prénom + numéro) et répond aux questions.
2. **Devinettes** — tu ouvres la phase, tout le monde voit les fiches anonymisées et devine qui a écrit quoi.
3. **Résultats** — tu appuies sur le bouton, tout le monde voit les vraies réponses et son score.

Tout se pilote depuis `/admin` (protégé par un mot de passe que tu choisis).

## 1. Installer en local (optionnel, pour tester avant de déployer)

```bash
npm install
```

Copie `.env.example` en `.env` et remplis :
- `DATABASE_URL` : l'URL de ta base Postgres (voir étape 2)
- `ADMIN_PASSWORD` : le mot de passe pour accéder à `/admin`

Puis :

```bash
npx prisma db push   # crée les tables dans ta base
npx prisma db seed    # ajoute les 4 questions de départ
npm run dev           # lance le site sur http://localhost:3000
```

## 2. Créer une base de données Postgres gratuite

Le plus simple : depuis ton projet sur [vercel.com](https://vercel.com), va dans l'onglet **Storage** → **Create Database** → choisis **Postgres** (propulsé par Neon). Vercel te donnera automatiquement une variable `DATABASE_URL` — pas besoin de la copier-coller toi-même si tu connectes la base au projet.

Tu peux aussi utiliser [neon.tech](https://neon.tech) ou [supabase.com](https://supabase.com) gratuitement et copier l'URL de connexion dans `DATABASE_URL`.

## 3. Déployer sur Vercel

1. Mets ce dossier sur GitHub (crée un repo, `git init`, `git add .`, `git commit`, `git push`).
2. Sur [vercel.com](https://vercel.com), clique **Add New Project** et importe ce repo.
3. Dans **Environment Variables**, ajoute :
   - `DATABASE_URL` (si pas déjà relié automatiquement à l'étape 2)
   - `ADMIN_PASSWORD` → choisis un mot de passe pour toi
4. Déploie. Ton site est en ligne sur `ton-projet.vercel.app`.
5. Une fois déployé, initialise la base (une seule fois) : depuis ton terminal en local avec le même `DATABASE_URL` dans `.env` :
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

## Utilisation le jour J

- Les invités vont sur ton site, créent leur compte avec prénom + numéro, remplissent leur fiche. Ils peuvent revenir modifier leurs réponses tant que tu n'as pas changé de phase.
- Toi, tu vas sur `ton-site.vercel.app/admin`, tu te connectes avec `ADMIN_PASSWORD`.
- Tu peux ajouter/supprimer/réordonner des questions depuis cette page, à tout moment avant la phase 2.
- Quand tout le monde a fini : clique **Activer** sur "Phase 2 — Devinettes". Les fiches se verrouillent, et chacun peut deviner qui a écrit quoi (un seul pronostic par fiche).
- Quand tout le monde a voté : clique **Activer** sur "Phase 3 — Résultats". Tout le monde voit alors les vraies réponses et son score.

## Notes importantes

- **Sécurité volontairement minimaliste** : la connexion se fait avec le numéro de téléphone seul, sans code de vérification, comme demandé — pratique entre amis, mais n'importe qui connaissant un numéro pourrait se connecter à sa place. À réserver à un usage privé et bienveillant.
- La page `/admin` est protégée par mot de passe uniquement (pas de compte utilisateur classique).
- Les couleurs et polices sont définies dans `tailwind.config.ts` et `app/layout.tsx` si tu veux ajuster l'ambiance disco.
