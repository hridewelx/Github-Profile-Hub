# My React App

This is a React application created using Vite. It fetches user profiles from the GitHub API and displays them.

## Project Structure

```
my-react-app
├── public
│   └── index.html
├── src
│   ├── App.jsx
│   ├── index.jsx
│   └── components
│       └── useFetchProfiles.jsx
├── .gitignore
├── package.json
├── README.md
└── vite.config.js
```

## Setup Instructions

1. **Create a new directory for your project:**
   ```bash
   mkdir my-react-app
   cd my-react-app
   ```

2. **Initialize a new Git repository:**
   ```bash
   git init
   ```

3. **Create a new React application using Vite:**
   ```bash
   npm create vite@latest . --template react
   ```

4. **Install the necessary dependencies:**
   ```bash
   npm install
   ```

5. **Create the project structure as specified:**
   - Create the `public` and `src` directories.
   - Inside `src`, create the `components` directory and add the `useFetchProfiles.jsx` file.

6. **Create the `.gitignore` file with the following content:**
   ```
   node_modules/
   dist/
   .env
   .DS_Store
   *.log
   ```

7. **Create the `README.md` file with project documentation.**

8. **Create the `vite.config.js` file for Vite configuration.**

9. **Commit your changes:**
   ```bash
   git add .
   git commit -m "Initial commit"
   ```

10. **Push to a new GitHub repository:**
    - Create a new repository on GitHub.
    - Follow the instructions provided by GitHub to push your local repository to the remote repository.

## Usage

- To start the development server, run:
  ```bash
  npm run dev
  ```

- Open your browser and navigate to `http://localhost:3000` to view the application.

## License

This project is licensed under the MIT License.