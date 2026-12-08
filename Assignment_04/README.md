# Assignment 4 - API Tester

A small Postman-like tool. Pick GET or POST, enter a URL, add a JSON body for POST, click Send, and see the status code and response.

- `backend/` - Express server on port 5000 with `GET /api/test` and `POST /api/test`
- `frontend/` - React (Vite) page on port 5173

## Run it

Terminal 1:
```bash
cd Assignment_04/backend
npm install
npm start
```

Terminal 2:
```bash
cd Assignment_04/frontend
npm install
npm run dev
```

Open http://localhost:5173
