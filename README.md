CST8276 Group Project  
  
Backend Installation Instructions: 
---
Install 'uv' first - https://github.com/astral-sh/uv?tab=readme-ov-file  
MacOS/Linux install command: curl -LsSf https://astral.sh/uv/install.sh | sh  
Windows install command: powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"  
  
Running 'uv run main.py' or any valid run command will ensure all dependencies are installed and up-to-date before executing the command.  
Assume that any command that is to be run from a package/library must be appended to 'uv run'.  
For example, the command to start up the dev server for FastAPI is 'fastapi dev main.py'. To run this command from the project directory, use 'uv run fastapi dev main.py'.  

To get the server up and running:  
After installing uv, clone repository and run 'uv run main.py' in project directory.  
Then, run 'uv run populate_db.py' to initialize the DB.  
Finally, run 'uv run fastapi dev main.py' to start the dev server.  

To quickly test API connectivity, use Postman and send a GET request to http://127.0.0.1:8000/pets.  
If set-up was successful, you should see a JSON list of pets returned in the response.  
  
Libraries/Packages used for backend:  
FastAPI - https://fastapi.tiangolo.com/  
Motor - https://www.mongodb.com/docs/drivers/motor/  
Strawberry - https://strawberry.rocks/docs  

Front-end Installation Instructions:
---
Open a new terminal. You should not be inside the env created for backend
Step 1: Install Node.js and npm (Node Package Manager) from https://nodejs.org/ (LTS version), they come together.
Step 2: Run 
            `node --version
            npm --version` to check your installation, you should see version numbers.
Step 3: from the root project
`npm create vite@latest frontend -- --template react` to create a React application template all inside a "frontend" folder
`cd frontend`
`npm install` to install all the packages
`npm run dev` to start vite development server
Step 4: Open your browser and navigate to http://localhost:5173 to view the application.

  
NOTE: You need to have both servers running at the same time, 
the back-end on http://localhost:8000 and front-end on http://localhost:5173
So in one terminal inside the env run `uv run fastapi dev main.py`
and in another terminal outside the env `npm run dev`

Libraries/Packages used for backend:
React - https://react.dev/
Vite - https://vitejs.dev/
Axios - https://axios-http.com/
  
Project Stack in a nutshell:  
Python/FastAPI for main back-end implementation  
Strawberry for GraphQL implementation  
MongoDB (local instance) for database  
Most likely Postman to simulate client 
React/Vite for frontend implementation
Axios for API communication


