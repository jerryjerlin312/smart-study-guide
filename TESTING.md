# Testing and Verification Report

## Automated checks completed

- Frontend production build: passed.
- Backend syntax checks: passed.
- Frontend login and registration routes: HTTP 200.
- Backend environment guard: correctly stops when `JWT_SECRET` is missing.
- Backend database guard: correctly stops when `MONGO_URI` is missing.

## Database verification

Database and authentication CRUD testing cannot be completed until the following are entered locally:

- `server/.env`: `MONGO_URI`
- `server/.env`: `JWT_SECRET`
- `server/.env`: `PORT=5000`
- `server/.env`: `CLIENT_URL=http://localhost:5173`
- `client/.env`: `VITE_API_URL=http://localhost:5000/api`

Do not place real credentials in this document or in source code.

## MongoDB Atlas configuration

1. Create an Atlas cluster and database user.
2. Allow the local machine IP under Network Access.
3. Copy the Drivers connection string.
4. Replace `<username>`, `<password>` and `<database>` locally.
5. Set `MONGO_URI` in `server/.env`.
6. Generate a random local JWT secret and set `JWT_SECRET`.

## Postman testing

Import `postman/Smart-Study-Planner.postman_collection.json`.

After login or registration, copy the returned `token` into the collection `token` variable. Create a second account and place its token in `secondToken`.

The collection includes health, auth, session CRUD, missing-token and cross-user ownership checks.
