# 🌱 Agriveil — Frontend

Plateforme SaaS multi-tenant de surveillance climatique et d'arrosage automatique pour exploitations agricoles.

## Stack technique

- **Next.js 14** — App Router + TypeScript
- **Tailwind CSS** — Styling
- **shadcn/ui** — Composants UI
- **Zustand** — State management
- **TanStack Query** — Data fetching
- **Recharts** — Graphiques
- **Mapbox GL JS** — Cartes des parcelles
- **Socket.io-client** — Temps réel WebSocket

## Prérequis

- Node.js >= 20
- PNPM >= 10

## Installation

```bash
# Cloner le repo
git clone git@github.com:agriveil/agriveil-frontend.git
cd agriveil-frontend

# Installer les dépendances
pnpm install

# Configurer les variables d'environnement
cp .env.example .env.local
# Remplir les valeurs dans .env.local

# Lancer le serveur de développement
pnpm dev
```

## Variables d'environnement

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_SOCKET_URL=http://localhost:4000
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token
```

## Structure du projet
src/
├── app/
│   ├── (auth)/          # Login, Register
│   ├── (dashboard)/     # Pages principales
│   │   ├── parcelles/   # Gestion des parcelles
│   │   ├── capteurs/    # Capteurs IoT
│   │   ├── arrosage/    # Règles d'arrosage
│   │   ├── historiques/ # Données historiques
│   │   └── alertes/     # Alertes climatiques
│   ├── kiosk/           # Vue kiosk par parcelle
│   └── admin/           # Administration
├── components/
│   ├── ui/              # Composants shadcn/ui
│   ├── charts/          # Graphiques Recharts
│   ├── map/             # Carte Mapbox
│   └── layout/          # Layout communs
├── hooks/               # Hooks React Query + Socket.io
├── lib/                 # API client, utilitaires
├── store/               # Zustand stores
└── types/               # Types TypeScript


## Conventions Git

- **Branches** : `main`, `develop`, `feature/*`
- **Commits** : [Conventional Commits](https://www.conventionalcommits.org/)

```bash
feat(parcelles): add map view
fix(capteurs): fix data refresh
chore(deps): update dependencies
```

## Organisation GitHub

- `agriveil-backend` — NestJS + MongoDB + MQTT
- `agriveil-frontend` — Next.js (ce repo)
- `agriveil-firmware` — ESP32 + Raspberry Pi