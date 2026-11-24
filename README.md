# Plateforme de covoiturage — PFA MERN Stack

Application de covoiturage ouverte à tous (pas uniquement aux étudiants) : publier un trajet, en rechercher un, réserver une place, discuter en temps réel avec l'autre personne, et laisser un avis après le trajet.

## Structure

```
covoiturage/
├── backend/          # API Node.js / Express + MongoDB + Socket.io
│   ├── config/        # Connexion MongoDB
│   ├── models/         # User, Trip, Booking, Review, Message
│   ├── routes/         # auth, trips, bookings, reviews, messages
│   ├── middleware/      # auth (JWT), catchAsync, validate, errorHandler, notFound
│   ├── validators/      # Règles express-validator par ressource
│   ├── utils/            # AppError (classe d'erreur métier)
│   ├── constants/        # messages.js (tous les textes utilisateur, centralisés)
│   ├── sockets/        # Chat temps réel + notifications
│   └── server.js
└── frontend/          # React (Vite) + MUI + Redux Toolkit + React Query + RHF
    └── src/
        ├── app/           # store.js (configuration Redux)
        ├── features/auth/ # authSlice.js (état client : user, token)
        ├── queries/        # Hooks React Query : trips, bookings, auth (appels serveur)
        ├── hooks/           # Custom hooks : useAuth, useSocket, useChatMessages
        ├── validation/      # Schémas Yup (validation des formulaires)
        ├── components/      # FormTextField, Navbar, TripCard, ChatBox, PrivateRoute
        ├── pages/            # Login, Register, Search, PublishTrip, TripDetails, MyBookings
        ├── theme.js           # Thème MUI centralisé
        └── services/          # api.js (axios), socket.js
```

## Installation

### Backend
```bash
cd backend
npm install
cp .env.example .env     # renseigner MONGO_URI et JWT_SECRET
npm run dev               # démarre sur http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev               # démarre sur http://localhost:5173
```

Il faut MongoDB lancé localement (ou une URI MongoDB Atlas dans `.env`).

