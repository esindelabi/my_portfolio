# 🚀 Plan de Création du Portfolio TanStack - Modupe SOUNTON

## 📋 Vue d'ensemble

Ce document contient toutes les étapes pour créer un nouveau portfolio moderne utilisant TanStack Start, avec un design sombre, des animations prononcées et une navigation sidebar.

---

## 📁 Structure du Projet

```
my-portfolio/
├── src/
│   ├── routes/
│   │   ├── __root.tsx          (Layout racine avec Header/Footer)
│   │   ├── index.tsx           (Accueil - Hero + Aperçu)
│   │   ├── about.tsx           (À propos - Bio + Image)
│   │   ├── skills.tsx          (Compétences - Grid complet)
│   │   ├── projects.tsx        (Projets - Grid avec filtres)
│   │   └── contact.tsx        (Contact - Formulaire Formspree)
│   ├── components/
│   │   ├── Header.tsx          (Navigation sidebar + logo)
│   │   ├── Footer.tsx          (Réseaux sociaux + copyright)
│   │   ├── HeroSection.tsx     (Hero animé avec effet parallax)
│   │   ├── SkillCard.tsx       (Carte compétence animée)
│   │   ├── ProjectCard.tsx     (Carte projet hover prononcé)
│   │   ├── ContactForm.tsx     (Formulaire avec validation)
│   │   ├── SocialLinks.tsx    (Liens réseaux animés)
│   │   └── AnimatedText.tsx   (Texte animé typewriter)
│   ├── data/
│   │   ├── skills.ts           (3 catégories structurées)
│   │   ├── projects.ts         (4 projets avec Rust)
│   │   └── profile.ts          (Toutes vos infos perso)
│   └── assets/
│       └── img/                (Images copiées de modupes/)
├── public/
│   └── logo.png               (Logo existant)
└── PLAN_PORTFOLIO.md          (Ce fichier)
```

---

## PHASE 1: Préparation et Setup (15 min)

### Étape 1.1: Création de la structure de données

#### Créer `src/data/profile.ts`
- Interface Profile avec:
  - name: "Modupe SOUNTON"
  - title: "Fullstack Developper"
  - tagline: "Donnez vie à des expériences web uniques"
  - bio (courte): "Créatrice passionnée, développeur polyvalent..."
  - bioFull (complète): avec tout le texte du portfolio actuel
  - currentJob: "Développeur junior chez Sikateq"
  - languages: ["Français", "Anglais", "Fon", "Notion de chinois"]
  - email: "esindelabi@gmail.com"
  - phone: "+229 0143855447"
  - location: "Bénin"
  - social:
    - twitter: "https://x.com/esindelabi"
    - github: "https://github.com/esindelabi"
    - linkedin: "https://linkedin.com/in/sikateq-465465381"
    - quora: "https://quora.com/profile/Sikateq"

#### Créer `src/data/skills.ts`
- Interface Skill et SkillCategory
- 3 catégories:
  - Frontend & UI/UX (5 compétences)
  - Backend & Base de données (3 compétences)
  - Outils & Méthodologie (4 compétences)
- Chaque compétence a: name, level (Avancé/Intermédiaire/Basique)

#### Créer `src/data/projects.ts`
- Interface Project avec: id, title, description, technologies, image, github, demo
- 4 projets:
  1. Projet E-commerce Fantaisie (React, CSS)
  2. Épopée des rois (Rust) - IMPORTANT!
  3. Certifications FreeCodeCamp (HTML, CSS, JS)
  4. TodoApp (React + technologies correctes, GitHub: https://github.com/esindelabi/todoapp)

### Étape 1.2: Copie des assets
- Copier depuis `modupes/src/assets/img/` vers `src/assets/img/`:
  - profile.png
  - p1.png (Épopée des rois)
  - p2.png (E-commerce)
  - p3.png (TodoApp)
  - cert.png (FreeCodeCamp)
  - cover.jpg
- Vérifier que toutes les images sont accessibles

### Étape 1.3: Configuration Tailwind
- Mettre à jour `tailwind.config.ts` pour ajouter:
  - Couleurs personnalisées
  - Animations personnalisées (fade-in, slide-up, bounce, typewriter)
  - Keyframes pour animations prononcées

---

## PHASE 2: Layout et Navigation (20 min)

### Étape 2.1: Header avec Sidebar
#### Créer `src/components/Header.tsx`
Composant avec:
- Sidebar fixe à gauche (320px width sur desktop)
- Logo cliquant vers `/` (utilise logo.png)
- Menu avec liens: Accueil, À propos, Compétences, Projets, Contact
- État actif: background cyan-600
- Animation slide-in/slide-out
- Bouton hamburger sur mobile
- Utilise `Link` de TanStack Router

### Étape 2.2: Footer
#### Créer `src/components/Footer.tsx`
Composant avec:
- Section contact (email: esindelabi@gmail.com, téléphone: +229 0143855447)
- Réseaux sociaux:
  - Twitter: https://x.com/esindelabi
  - GitHub: https://github.com/esindelabi
  - LinkedIn: https://linkedin.com/in/sikateq-465465381
  - Quora: https://quora.com/profile/Sikateq
- Hover effects prononcés (scale + glow)
- Copyright avec année dynamique: `&copy; {new Date().getFullYear()} Modupe Sounton`
- Design dark (#1f2937)

### Étape 2.3: Layout racine
#### Mettre à jour `src/routes/__root.tsx`
- Inclure Header dans le layout racine
- Inclure Footer après les routes
- Mettre à jour le meta title: "Modupe Sounton - Fullstack Developper"
- Conserver les scripts TanStack Devtools (pour dev uniquement)

---

## PHASE 3: Composants Réutilisables (30 min)

### Étape 3.1: Hero Section
#### Créer `src/components/HeroSection.tsx`
Composant avec:
- Largeur: full-width sans sidebar
- Background gradient animé (cyan → purple)
- Photo de profil stylisée (profile.png)
- Texte animé: Typewriter effect sur "Fullstack Developper"
- Bio courte (2-3 phrases)
- CTA buttons: "Voir mes projets" (vers /projects) et "Me contacter" (vers /contact)
- Floating social icons animés
- Parallax effect sur background
- Fade-in animation on load

### Étape 3.2: Skill Card
#### Créer `src/components/SkillCard.tsx`
Composant avec:
- Props: category (title, skills[])
- Card avec bordure animée
- Hover: scale(1.05) + glow effect
- Progress bar animée pour chaque compétence
- Gradient background par catégorie:
  - Frontend: purple theme
  - Backend: blue theme
  - Tools: green theme
- Staggered animation pour les compétences

### Étape 3.3: Project Card
#### Créer `src/components/ProjectCard.tsx`
Composant avec:
- Props: Project interface
- Card avec image en background
- Overlay sombre au hover
- Slide-up content au hover
- Tags technologies avec couleurs
- Bouton "Voir le projet" avec bounce effect
- External link icon animé
- Scale(1.05) + rotation légère au hover

### Étape 3.4: Contact Form
#### Créer `src/components/ContactForm.tsx`
Composant avec:
- Inputs avec floating labels
- Validation temps réel (email, required fields)
- Shake animation sur erreur
- Success confetti animation
- Gradient button (cyan → purple)
- Loading spinner pendant envoi
- Connexion à Formspree: https://formspree.io/f/xgvnlrqz
- États: idle, loading, success, error

### Étape 3.5: Social Links
#### Créer `src/components/SocialLinks.tsx`
Composant avec:
- 4 réseaux sociaux (Twitter, GitHub, LinkedIn, Quora)
- Hover effects prononcés: scale + glow + color shift
- Animation de pulsation
- Liens depuis profile data

### Étape 3.6: Animated Text
#### Créer `src/components/AnimatedText.tsx`
Composant avec:
- Typewriter effect
- Fade-in letters
- Glitch effect sur hover
- Cursor blink
- Props: text, speed (optionnel)

---

## PHASE 4: Pages Principales (45 min)

### Étape 4.1: Page d'accueil
#### Créer `src/routes/index.tsx`
Structure de la page:
1. **HeroSection** - Full-width hero avec animations
2. **SkillsPreview** - 3 compétences principales en horizontal scroll
3. **ProjectsPreview** - 2 projets en vedette (Épopée des rois + E-commerce)
4. **CallToAction** - Banner vers contact avec gradient background
5. **Footer** - (inclus dans __root)

Design:
- Gradient background animated
- Fade-in on load pour chaque section
- Staggered children delays
- Floating elements

### Étape 4.2: Page À propos
#### Créer `src/routes/about.tsx`
Structure de la page:
1. **AboutHero** - Image cover.jpg avec parallax effect
2. **AboutGrid** - 2 colonnes responsive:
   - Colonne 1: Image profile.png stylisée
   - Colonne 2: Bio complète + paragraphes
3. **CurrentJob** - Carte "Développeur junior chez Sikateq" animée
4. **LanguagesSection** - 4 badges langues animés avec wave effect
5. **CTASection** - Vers contact

Design:
- Grid layout responsive (1 col mobile, 2 col desktop)
- Scroll animations
- Cards avec hover effects

### Étape 4.3: Page Compétences
#### Créer `src/routes/skills.tsx`
Structure de la page:
1. **SkillsHero** - Header animé avec title
2. **GridSkills** - 3 colonnes responsive:
   - Frontend & UI/UX (purple theme)
   - Backend & Base de données (blue theme)
   - Outils & Méthodologie (green theme)
3. **LevelLegend** - Légende des niveaux (Avancé/Intermédiaire/Basique)

Design:
- Grid: 1 col mobile, 2 col tablet, 3 col desktop
- Cards avec hover prononcé
- Progress bars animées
- Staggered animations

### Étape 4.4: Page Projets
#### Créer `src/routes/projects.tsx`
Structure de la page:
1. **ProjectsHero** - Header avec title + description
2. **FilterBar** - Tous / Frontend / Backend / Rust
3. **ProjectsGrid** - 2 colonnes desktop avec:
   - Card pour chaque projet (4 projets)
   - Tags technologies
   - Bouton "Voir le projet"
   - Lien GitHub avec icon

Fonctionnalités:
- Filtrage par technologie
- Recherche (optionnel)
- Sort par date/nom (optionnel)
- Animation lors du filtrage

### Étape 4.5: Page Contact
#### Créer `src/routes/contact.tsx`
Structure de la page:
1. **ContactHero** - Header minimal
2. **ContactGrid** - 2 colonnes responsive:
   - Colonne 1: ContactForm
   - Colonne 2: Infos directes:
     - Email: esindelabi@gmail.com
     - Téléphone: +229 0143855447
     - Localisation: Bénin
     - SocialLinks component
3. **SuccessMessage** - Modal après envoi

Design:
- Grid responsive
- Form avec validation
- Cards pour les infos contact

---

## PHASE 5: Animations Prononcées (25 min)

### Étape 5.1: Page Transitions
- Créer animation FadeInUp pour toutes les pages
- Staggered children delay pour listes
- Duration: 0.5s ease-out
- Implementer dans __root.tsx

### Étape 5.2: Hover Effects
- Cards: scale(1.05) + box-shadow + rotateX(5deg)
- Buttons: bounce + ripple effect
- Links: underline animation + color shift
- Images: zoom-in + brightness
- Apply dans tous les composants

### Étape 5.3: Scroll Animations
- Créer `useScrollAnimation` hook
- Fade-in on scroll (Intersection Observer)
- Parallax sur backgrounds
- Counter animation pour les chiffres
- Sticky header avec blur

### Étape 5.4: Text Animations
- Typewriter dans AnimatedText
- Glitch effect sur hover
- Wave animation sur les langues
- Marquee pour les technologies

### Étape 5.5: Particules & Background
- Créer canvas background avec particules flottantes
- Gradient mesh animated
- Glowing orbs
- Raindrops effect (optionnel)

### Étape 5.6: Créer `src/styles/animations.css`
Ajouter:
- Keyframes personnalisées
- Animation classes
- Transition utilities
- Glow effects

---

## PHASE 6: Server Functions (15 min)

### Étape 6.1: API Route pour Formspree
#### Créer `src/routes/contact.server.ts`
```typescript
export const sendContactEmail = createServerFn({
  method: 'POST',
}).handler(async (data: ContactFormData) => {
  // Validation des données
  // Envoi vers Formspree: https://formspree.io/f/xgvnlrqz
  // Gestion des erreurs
  // Return { success: boolean, message: string }
})
```

### Étape 6.2: Connecter formulaire à server function
- Mettre à jour ContactForm pour utiliser sendContactEmail
- Gérer loading states
- Afficher success/error messages

---

## PHASE 7: Finalisation (10 min)

### Étape 7.1: Tests
- Tester toutes les routes
- Vérifier la navigation
- Tester le formulaire de contact
- Vérifier les liens sociaux
- Tester sur mobile, tablet, desktop

### Étape 7.2: Performance
- Vérifier le bundle size
- Lazy loading des images
- Optimiser les animations
- Vérifier Lighthouse scores

### Étape 7.3: SEO
- Meta tags par page
- Open Graph tags
- Twitter Card tags
- Sitemap.xml (optionnel)

### Étape 7.4: Accessibility
- ARIA labels
- Keyboard navigation
- Screen reader testing
- Color contrast check

### Étape 7.5: Build & Deploy
- `bun run build`
- Tester en production
- Vérifier les assets
- Deployer

---

## 🎨 Design System

### Couleurs
```css
--primary: #0891b2;       /* cyan-500 */
--secondary: #a855f7;     /* purple-500 */
--accent: #f59e0b;        /* amber-500 */
--bg-dark: #0f172a;      /* slate-900 */
--bg-card: #1e293b;      /* slate-800 */
--text-primary: #ffffff;
--text-secondary: #94a3b8;
```

### Typography
```css
--font-heading: 'Inter', sans-serif;
--font-body: system-ui, sans-serif;
--size-hero: 5rem;
--size-h1: 3rem;
--size-h2: 2rem;
--size-body: 1rem;
```

### Spacing
```css
--container: 1200px;
--section: 5rem;
--card: 2rem;
```

### Effects
```css
--glow-primary: 0 0 20px rgba(8, 145, 178, 0.5);
--glow-secondary: 0 0 20px rgba(168, 85, 247, 0.5);
--shadow-card: 0 10px 40px rgba(0, 0, 0, 0.3);
--shadow-hover: 0 20px 60px rgba(0, 0, 0, 0.5);
```

---

## 📱 Responsive Breakpoints

```css
Mobile:   < 768px    (1 column, hamburger menu)
Tablet:   768-1024px (2 columns, sidebar collapsed)
Desktop:  > 1024px   (3 columns, sidebar expanded)
```

---

## ✅ Checklist de Validation

### Contenu
- [ ] Nom: Modupe SOUNTON
- [ ] Titre: Fullstack Developper
- [ ] Tagline: "Donnez vie à des expériences web uniques"
- [ ] Bio complète (3 paragraphes)
- [ ] Poste actuel: Développeur junior chez Sikateq
- [ ] Langues: Français, Anglais, Fon, Notion de chinois
- [ ] Email: esindelabi@gmail.com
- [ ] Téléphone: +229 0143855447
- [ ] Localisation: Bénin

### Projets
- [ ] Projet E-commerce Fantaisie (React, CSS)
- [ ] Épopée des rois (Rust) - IMPORTANT!
- [ ] Certifications FreeCodeCamp (HTML, CSS, JS)
- [ ] TodoApp (GitHub: https://github.com/esindelabi/todoapp)

### Compétences
- [ ] Frontend & UI/UX: 5 compétences
- [ ] Backend & Base de données: 3 compétences
- [ ] Outils & Méthodologie: 4 compétences

### Réseaux sociaux
- [ ] Twitter: https://x.com/esindelabi
- [ ] GitHub: https://github.com/esindelabi
- [ ] LinkedIn: https://linkedin.com/in/sikateq-465465381
- [ ] Quora: https://quora.com/profile/Sikateq

### Fonctionnalités
- [ ] Sidebar navigation
- [ ] 5 pages: Accueil, À propos, Compétences, Projets, Contact
- [ ] Formulaire Formspree: https://formspree.io/f/xgvnlrqz
- [ ] Animations prononcées
- [ ] Responsive design
- [ ] Dark theme

### Performance
- [ ] Lazy loading images
- [ ] Code splitting
- [ ] Optimisations animations
- [ ] Lighthouse > 90/100

### SEO
- [ ] Meta tags dynamiques
- [ ] Open Graph tags
- [ ] Semantic HTML
- [ ] Accessible (ARIA, keyboard)

---

## 🚀 Commandes Utiles

```bash
# Développement
bun run dev

# Build
bun run build

# Preview build
bun run preview

# Linter (si configuré)
bun run lint
```

---

## 📚 Ressources et Références

- TanStack Start: https://tanstack.com/start/latest
- TanStack Router: https://tanstack.com/router/latest
- Tailwind CSS: https://tailwindcss.com/
- Lucide Icons: https://lucide.dev/
- Formspree: https://formspree.io/

---

## 🎯 Timeline Estimée

- Phase 1: 15 min
- Phase 2: 20 min
- Phase 3: 30 min
- Phase 4: 45 min
- Phase 5: 25 min
- Phase 6: 15 min
- Phase 7: 10 min

**Total: ~2h40**

---

## 📝 Notes

- Conserver le fichier PLAN_PORTFOLIO.md comme référence
- Chaque phase peut être indépendante
- Tests réguliers recommandés
- Utiliser TypeScript strict
- Suivre les conventions de code TanStack

---

**Dernière mise à jour:** 6 Janvier 2026
**Auteur:** Generated Portfolio Plan
**Pour:** Modupe SOUNTON - Fullstack Developper