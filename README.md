# Single-Access Shopping App -> Upgraded to JWT + SQLite + Full ZIP

This project is a demo shopping web app with:

- React frontend (Vite)
- Express backend with SQLite persistence
- JWT-based authentication (register / login)
- Per-user carts stored in SQLite
- Admin-protected product creation (username 'admin')

## How to run

1. Server
```
cd server
npm install
# copy .env.example -> .env and set JWT_SECRET if desired
node server.js
# or npm run dev
```

2. Client
```
cd client
npm install
npm run dev
```

By default the client expects the server at `http://localhost:4000`. Copy `.env.example` to `.env` inside client and adjust `VITE_SERVER_URL` if needed.

## Notes

- This is a demo. Passwords are hashed using bcrypt. Tokens expire in 7 days.
- Admin actions require registering a user with username `admin` (or modify server checks).
- Database file `server/data.sqlite3` will be created automatically.

Enjoy!
