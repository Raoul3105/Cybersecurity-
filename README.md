# CyberGuide 🛡️

Application web d'orientation personnalisée en cybersécurité.

## Fonctionnement

L'utilisateur entre son prénom, nom, âge et niveau scolaire, et reçoit :
- Un parcours d'apprentissage adapté
- Des ressources gratuites et payantes recommandées
- Les métiers accessibles
- Les certifications à viser
- Un conseil personnalisé

## Lancer en local

```bash
npm install
npm start
# Ouvrir http://localhost:3000
```

## Déployer sur Railway

### Option 1 — Via GitHub (recommandé)

1. Pousse ce projet sur un dépôt GitHub
2. Va sur [railway.app](https://railway.app)
3. "New Project" → "Deploy from GitHub repo"
4. Sélectionne ton dépôt
5. Railway détecte automatiquement Node.js et déploie 🚀

### Option 2 — Via Railway CLI

```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

## Variables d'environnement

Aucune variable d'environnement requise. Le port est automatiquement fourni par Railway via `process.env.PORT`.

## Stack

- **Backend** : Node.js + Express
- **Frontend** : HTML/CSS/JS vanilla (aucune dépendance front)
- **Déploiement** : Railway ready
