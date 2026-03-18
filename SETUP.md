# Communauté Burkinabè du CESAG — Guide d'Installation

## Nouvelles Fonctionnalités (v3)

### 🏛️ 1. Bureau Exécutif BÂ'YIRI (2025-2026)
La page `/executive` affiche désormais les membres officiels du bureau BÂ'YIRI :
- Présidente : KHOGARABOUX-NION Orlane Geneviève (MCCA 1)
- Secrétaire Général : SIONE Prosper (MCCA 1)
- Trésorière Générale : ZABRE Yasmine (MSMD 2)
- Et 9 autres membres — modifiables depuis l'admin → **Bureau Exécutif**

### 📅 2. Calendrier des Activités 2025-2026
La page `/events` affiche le calendrier complet du bureau BÂ'YIRI :
- Rupture collective (14 mars), Master Chef (11 avril), Sortie Hann (25 avril)
- Match de Gala (9 mai), Simulation entretien (1er mai), Formation prise de parole (30 mai)
- AG (23 mai), Soirée Chill (6 juin), Intégration ASEMA (13 juin), Projet X (27 juin)
- Gala de parrainage (décembre), Accueil nouveaux (octobre)

Les activités viennent de la base de données si elle en contient, sinon le calendrier par défaut s'affiche.

### 🔑 3. Identifiants Administrateur
- **Email** : `jeanilboudo@cesag.edu.sn`
- **Mot de passe** : `Cbces@g2026`

Pour initialiser ces identifiants en base, exécutez :
```bash
mysql -u user -p db_name < drizzle/0004_admin_seed.sql
```

Ou depuis l'interface : `/admin/login` → connectez-vous via OAuth, puis allez dans **Paramètres → Identifiants Administrateur**.

### 🖊️ 4. Édition des Pages Publiques (NOUVEAU)
L'admin dispose d'un nouvel onglet **"Contenu des Pages"** dans le panneau d'administration (`/admin`).

Il permet de modifier sans toucher au code :
- **Page d'Accueil** : titre hero, sous-titre, statistiques (membres, événements, partenaires, ans), section À Propos
- **Page À Propos** : titres, texte historique, mission, vision
- **Page Culture & Intégration** : titre, sous-titre
- **Page Contact** : titre, sous-titre, horaires d'ouverture

Les textes des contacts (email, téléphone, localisation) restent modifiables dans **Paramètres → Contacts**.

---

## Fonctionnalités (v2)

### 🔐 1. Connexion Administrateur (Email + Mot de Passe)
- Accédez à `/admin/login` pour vous connecter
- **Première connexion** : Vous devez créer vos identifiants via le panneau admin → Paramètres → Identifiants Administrateur

### 👥 2. Espace Membre
- **Inscription** : Page `/members` → formulaire avec création de mot de passe
- **Connexion** : Page `/members` → onglet "Se Connecter"
- **Statuts** :
  - `active` (Étudiant actif) : peut uploader ET consulter les fichiers
  - `alumni` : peut uniquement consulter et télécharger les fichiers
  - `inactive` : ne peut pas accéder à l'espace membre

### 📁 3. Partage de Fichiers
- Max 50 Mo par fichier
- Niveaux d'accès : Étudiants uniquement / Alumni + Étudiants / Public

### 📧 4. Emails Automatiques
- Email de bienvenue à l'inscrit
- Notification à l'admin pour chaque nouvelle inscription

---

## Configuration

### Variables d'Environnement
```bash
cp .env.example .env
```

### Email (SMTP)
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=votre-email@gmail.com
SMTP_PASS=votre-mot-de-passe-app
ADMIN_EMAIL=jeanilboudo@cesag.edu.sn
```

### Migrations Base de Données
```bash
pnpm db:push

# Puis initialiser les identifiants admin :
mysql -u user -p db_name < drizzle/0003_member_auth_files.sql
mysql -u user -p db_name < drizzle/0004_admin_seed.sql
```

## Démarrage

```bash
pnpm install
pnpm dev
```


## Nouvelles Fonctionnalités (v2)

### 🔐 1. Connexion Administrateur (Email + Mot de Passe)
- Accédez à `/admin/login` pour vous connecter
- **Première connexion** : Vous devez créer vos identifiants via le panneau admin → Paramètres → Identifiants Administrateur
  - Si vous êtes déjà connecté via OAuth, allez dans les **Paramètres** et définissez un email + mot de passe
  - Ensuite, vous pouvez vous connecter directement avec email/mot de passe
- **Modifier les identifiants** : Panneau admin → Onglet "Paramètres" → Section "🔐 Identifiants Administrateur"

### 👥 2. Espace Membre
- **Inscription** : Page `/members` → formulaire avec création de mot de passe
- **Connexion** : Page `/members` → onglet "Se Connecter"
- **Statuts** :
  - `active` (Étudiant actif) : peut uploader ET consulter les fichiers
  - `alumni` : peut uniquement consulter et télécharger les fichiers
  - `inactive` : ne peut pas accéder à l'espace membre
- L'admin peut changer le statut depuis le panneau → Gestion des Membres

### 📁 3. Partage de Fichiers
- Les étudiants actifs uploadent des fichiers (PDF, Word, Excel, ZIP, etc.)
- Les fichiers ont un niveau d'accès :
  - `Étudiants uniquement` : visible par les étudiants actifs seulement
  - `Alumni + Étudiants` : visible par les étudiants actifs ET les alumni
  - `Public` : visible par tous les membres connectés
- Max 50 Mo par fichier

### 📧 4. Emails Automatiques
- **À l'inscrit** : email de bienvenue avec confirmation
- **À l'admin** : notification de nouvelle inscription

## Configuration

### Variables d'Environnement
Copiez `.env.example` vers `.env` et remplissez les valeurs :

```bash
cp .env.example .env
```

### Email (SMTP)
Pour activer les emails, configurez dans `.env` :
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=votre-email@gmail.com
SMTP_PASS=votre-mot-de-passe-app
ADMIN_EMAIL=jeanilboudo@cesag.edu.sn
```

> **Note** : Sans configuration SMTP, l'application fonctionne normalement mais les emails ne sont pas envoyés.

### Migration Base de Données
Après mise à jour, exécutez la migration :
```bash
# Option 1 : Script drizzle
pnpm db:push

# Option 2 : SQL direct
mysql -u user -p db_name < drizzle/0003_member_auth_files.sql
```

## Démarrage

```bash
pnpm install
pnpm dev
```
