### Lab001-React Setup ### 
- v0.02

=====================================================
# NOTES // Prerequisites //

 =======  ***Notes***  ======= 
- Node.js 20.19+ or 22.12+ (LTS recommended)
- Git, to clone the repo.
- Project is React + TypeScript + Vite (also uses react-router-dom).

 =======  ***How to Run***  ======= 
1) check your versions
 - node -v
 - npm -v
2) if Node is older than 20.19, upgrade it
 - install the current LTS from nodejs.org


=====================================================
# NOTES // First-Time Setup //

 =======  ***How to Run***  ======= 
1) get into the project folder
 - cd ~/Dev/Lab001-React/lab-ui

2) install dependencies (creates node_modules)
 - npm install

3) start the dev server
 - npm start

4) open the local URL Vite prints in the terminal
 - usually http://localhost:5173
 
 =======  ***Notes***  ======= 
- npm start runs: vite --host 0.0.0.0
- --host 0.0.0.0 makes the server reachable from other devices on the same network. Use plain "vite" if you don't want that.
- node_modules is not committed to git, so run npm install after every fresh clone.
- make sure you are the running the largest NODE 

=====================================================
# NOTES // UI - Front End Run //

 =======  ***How to Run***  ======= 
1) get into the frontend UI folder
 - cd lab-ui

2) Run frontend
 - npm start

=====================================================
# NOTES // Back End //

 =======  ***What the Back End Is***  =======
- The backend is an AWS SAM (Serverless Application Model) project in the `backend` folder.
- It defines an AWS Lambda function behind an HTTP API endpoint.
- The Lambda runs on Node.js 22 and uses the native `fetch()` function.
- The backend is not a traditional Express server. SAM local emulates the AWS API Gateway and Lambda runtime on your computer.

 =======  ***Backend Files***  =======
- `backend/template.yaml` is the infrastructure definition.
  - It defines the HTTP API CORS settings.
  - It defines the `ApiGetPokemonFunction` Lambda.
  - It maps `GET /pokemon/{id}` to `handler.handler`.
  - `CodeUri` points to `src/functions/api-get-pokemon/`.
- `backend/src/functions/api-get-pokemon/handler.mjs` contains the Lambda code.
  - It reads the `{id}` path parameter from the API Gateway event.
  - It validates that the ID is a positive whole number.
  - It calls `https://pokeapi.co/api/v2/pokemon/{id}`.
  - It returns only `id`, `name`, `types`, and `sprite` to the UI.
  - It converts invalid IDs, missing Pokémon, upstream failures, and network failures into JSON error responses.
- `backend/unit-testing/handler.test.mjs` tests the handler with Node's built-in test runner.

 =======  ***Request Flow***  =======
1) The UI sends a request such as `GET http://127.0.0.1:3001/pokemon/25`.
2) SAM local receives the request and invokes the Lambda through an API Gateway-like HTTP event.
3) The Lambda validates `25` and calls PokéAPI at `https://pokeapi.co/api/v2/pokemon/25`.
4) The Lambda extracts the fields the UI needs and returns JSON to SAM local.
5) SAM local sends that JSON back to the browser.

 =======  ***Run the Back End Locally***  =======
1) install the AWS SAM CLI and make sure Docker is running
2) get into the backend folder
 - cd backend
3) start the local API

 - sam local start-api --template template.yaml --port 3001 --region us-east-1

4) the local endpoint is
 - http://127.0.0.1:3001/pokemon/{id}

For example, request Pokémon 25 at:
 - http://127.0.0.1:3001/pokemon/25

 =======  ***Run Backend Tests***  =======
From the `backend` folder:
 - node --test unit-testing/handler.test.mjs

 =======  ***Current CORS Note***  =======
- `template.yaml` currently allows browser requests from `http://localhost:3000`.
- The Vite UI normally runs at `http://localhost:5173`, so that origin may need to be added to `AllowOrigins` for browser requests to succeed.
- The UI can override the API base URL with `VITE_API_BASE_URL` in the frontend environment.

=====================================================
# NOTES // Troubleshooting //

 =======  ***Gotchas***  ======= 
- "vite: command not found" + "node_modules missing": run npm install first.
- "Unsupported engine ... wanted node ^20.19.0 || >=22.12.0": Node is too old. Upgrade Node (see Prerequisites).
- "SyntaxError: Unexpected token '??='": same cause. Node 14 can't read newer JavaScript syntax.
- "npm WARN read-shrinkwrap ... lockfileVersion@3": npm is too old. Upgrading Node upgrades npm too.
- After upgrading Node, do a clean reinstall:
 - rm -rf node_modules
 - npm install
- If package-lock.json changed unexpectedly: git checkout package-lock.json, then npm install again.
- Don't run npm audit fix --force without reading what it will change.