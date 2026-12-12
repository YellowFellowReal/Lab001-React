### Lab001-React Setup ### 
- v0.02



=====================================================
# NOTES // Prerequisites //
=====================================================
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
=====================================================
 =======  ***How to Run***  ======= 
1) get into the project folder
 - cd ~/Dev/Lab001-React/lab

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


# NOTES // Front End //
=====================================================
 =======  ***How to Run***  ======= 
1) get into the frontend UI folder
 - cd lab

2) Run frontend
 - npm start



=====================================================
# NOTES // Troubleshooting //
=====================================================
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