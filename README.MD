# Démarrer toute la stack
docker compose up 
docker compose build

# En arrière-plan
docker compose up -d --build

# Voir les logs
docker compose logs -f

# Voir les logs d'un service spécifique
docker compose logs -f backend

# Arrêter tout
docker compose down

# Arrêter et supprimer les volumes (données)
docker compose down -v

# Reconstruire un service spécifique
docker compose build backend
docker compose up -d backend