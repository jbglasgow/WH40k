# WH40k
WH40k
# Warhammer 40k Collection Tracker

A Docker-based web application to track your Warhammer 40k miniatures collection, including inventory management, painting progress, and model database.

## Features

- 📦 **Inventory Management**: Track all your Warhammer 40k models and units
- 🎨 **Painting Progress**: Monitor models by painting status (unpainted, primed, assembled, painted)
- 🔍 **Model Database**: Browse and search the Warhammer 40k model database organized by faction
- 📊 **Collection Stats**: View real-time statistics about your entire collection
- 🎯 **Faction Filtering**: Organize models by Space Marines, Orks, Chaos, Necrons, Astra Militarum, etc.

## Technology Stack

- **Backend**: Node.js + Express.js
- **Frontend**: React 18
- **Database**: PostgreSQL
- **Containerization**: Docker & Docker Compose
- **Styling**: Custom CSS with WH40k theme

## Prerequisites

- Docker
- Docker Compose

## Quick Start

1. **Clone the repository**
	```bash
	git clone <repo-url>
	cd WH40k
	```

2. **Set up environment variables**
	```bash
	cp .env.example .env
	```

3. **Start the application**
	```bash
	docker-compose up --build
	```

4. **Access the application**
	- Frontend: http://localhost:3000
	- Backend API: http://localhost:3001/api
	- Database: localhost:5432

## Project Structure

```
WH40k/
├── backend/                    # Express.js API server
│   ├── src/
│   │   ├── server.js          # Main server file
│   │   ├── controllers/       # Request handlers
│   │   ├── routes/            # API routes
│   │   └── db/                # Database config & schema
│   ├── package.json
│   └── Dockerfile
├── frontend/                   # React application
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/             # Page components
│   │   └── App.js
│   ├── public/
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml         # Docker Services configuration
└── README.md
```

## API Endpoints

### Models
- `GET /api/models` - Get all models
- `GET /api/models/:id` - Get model by ID
- `GET /api/models/search?q=...&faction=...` - Search models
- `POST /api/models` - Create a new model
- `PUT /api/models/:id` - Update model

### Inventory
- `GET /api/inventory` - Get all inventory items
- `GET /api/inventory/stats` - Get collection statistics
- `POST /api/inventory` - Add model to inventory
- `PUT /api/inventory/:id` - Update inventory item
- `DELETE /api/inventory/:id` - Remove from inventory

## Database Schema

### Models Table
- `id` (UUID): Primary key
- `name` (VARCHAR): Model name
- `faction` (VARCHAR): Which faction (Space Marines, Orks, etc.)
- `type` (VARCHAR): Unit type (Infantry, Terminator, etc.)
- `points_value` (INTEGER): Points cost in game
- `description` (TEXT): Model description
- `image_url` (VARCHAR): Optional image URL
- `created_at` (TIMESTAMP): Creation timestamp
- `updated_at` (TIMESTAMP): Last update timestamp

### Inventory Table
- `id` (UUID): Primary key
- `model_id` (UUID): Foreign key to models
- `quantity` (INTEGER): How many units you own
- `painted` (INTEGER): How many are fully painted
- `assembled` (INTEGER): How many are fully assembled
- `primed` (INTEGER): How many are primed
- `notes` (TEXT): Any notes about this model
- `added_at` (TIMESTAMP): When added to inventory
- `updated_at` (TIMESTAMP): Last update timestamp

## Development

### Running in Development Mode

1. **Backend Development**
	```bash
	cd backend
	npm install
	npm run dev
	```
	Requires a running PostgreSQL instance at `localhost:5432`

2. **Frontend Development**
	```bash
	cd frontend
	npm install
	npm start
	```

### Database Management

To access the database directly:
```bash
docker-compose exec db psql -U postgres -d wh40k_tracker
```

To view logs:
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
```

## Extending the Application

### Adding New Models
Create a modal form or add models directly through the API:
```bash
curl -X POST http://localhost:3001/api/models \
  -H "Content-Type: application/json" \
  -d '{
	 "name": "Ultramarines Tactical Squad",
	 "faction": "Space Marines",
	 "type": "Infantry",
	 "points_value": 100,
	 "description": "The backbone of any Space Marine force"
  }'
```

### Customizing Styling
Edit `frontend/src/App.css` to customize colors, fonts, and layout.

### Adding New Features
1. Add database schema changes to `backend/src/db/schema.sql`
2. Create new controller in `backend/src/controllers/`
3. Add new routes in `backend/src/routes/`
4. Create React components in `frontend/src/components/`
5. Add new pages in `frontend/src/pages/`

## Troubleshooting

**Database connection errors**
- Ensure PostgreSQL container is running: `docker-compose ps`
- Check database credentials in `.env` file
- Wait for PostgreSQL to be fully initialized (~10 seconds)

**Frontend can't connect to backend**
- Ensure backend is running on port 3001
- Check browser console for CORS errors
- Verify the `proxy` setting in `frontend/package.json`

**Port conflicts**
- Change ports in `docker-compose.yml` if default ports are in use
- Update frontend API URL accordingly

## License

MIT License - Feel free to use this for your own Warhammer 40k collection tracking!

---

**For the Emperor!** ⚔️
