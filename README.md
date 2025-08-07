# FlavorAI

Smart recipe discovery and management web app powered by AI.

## 🛠️ Stack
- **Frontend:** React + Vite + plain CSS
- **Backend:** Node.js + Express + MongoDB (Mongoose)
- **AI Integration:** OpenRouter LLM API

## 📁 Folder Structure
```
/flavorai/
  ├── frontend/       # React + Vite app
  └── backend/        # Express + Node.js + MongoDB
```

### Backend
- `/models` – Mongoose schemas (User, Recipe)
- `/controllers` – Route logic (auth, recipe, ai)
- `/routes` – Express routers (authRoutes, recipeRoutes, aiRoutes)
- `/middleware` – JWT auth middleware
- `/config` – MongoDB connection

### Frontend
- `/components` – Reusable UI (Navbar, RecipeCard, etc.)
- `/pages` – Page-level views (Home, Login, Register, Dashboard, Recipes, AIRecipe)
- `/services` – API calls (authService, recipeService, aiService)
- `/styles` – CSS (global.css)

## ⚡ Setup Instructions

### 1. Clone the repository
```
git clone https://github.com/yourusername/flavorai.git
cd flavorai
```

### 2. Backend Setup
```
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI, JWT secret, and OpenRouter API key
npm install
npm start
```

#### .env.example
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
```

### 3. Frontend Setup
```
cd ../frontend
cp .env.example .env
# Edit .env if needed (VITE_API_URL)
npm install
npm run dev
```

#### .env.example
```
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Running Locally
- Start backend: `npm start` in `/backend`
- Start frontend: `npm run dev` in `/frontend`
- Visit [http://localhost:5173](http://localhost:5173) (default Vite port)

## 🔑 API Documentation

### Auth
- `POST /api/auth/register` – Register user `{ username, email, password }`
- `POST /api/auth/login` – Login `{ email, password }` → `{ token, user }`

### Recipes
- `GET /api/recipes` – All public recipes
- `GET /api/recipes/mine` – User's own recipes (JWT required)
- `POST /api/recipes` – Create recipe (JWT required)
- `POST /api/recipes/:id/rate` – Rate recipe (JWT required)

### AI
- `POST /api/ai/generate` – `{ ingredients: ["egg", "tomato"] }` → AI recipe suggestion

## 🤖 OpenRouter Setup
- Get your API key from [OpenRouter.ai](https://openrouter.ai/)
- Add it to your backend `.env` as `OPENROUTER_API_KEY`

## 🌐 Deployment
- Ready for deployment on [Render.com](https://render.com/)
- Set environment variables in Render dashboard for both frontend and backend

---

**FlavorAI** – Discover, create, and manage recipes smarter with AI!
