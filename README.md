# Pokemon Library

A small React + TypeScript project that displays Pokémon, characters and details,cards with Tailwind CSS styling, react-router navigation, and client state/query management.

## Tech stack

- React + TypeScript
- Tailwind CSS
- React Router
- @tanstack/react-query
- Zustand (state management)
- Vite (dev server / build)

## File structure

```
pokemon_library/
├─ package.json
├─ tailwind.config.js
├─ postcss.config.cjs
├─ vite.config.ts
├─ README.md
├─ public/
│  └─ index.html
└─ src/
   ├─ main.tsx
   ├─ App.tsx
   ├─ index.css
   ├─ api/
   │  └─ pokemon_api.ts
   ├─ components/
   │  ├─ Card.tsx
   │  ├─ PokemonCard.tsx
   │  └─ ...other components
   ├─ pages/
   │  └─ Home.tsx
   ├─ store/
   │  └─ zustandStore.ts
   └─ assets/
      └─ ...images/static files
```

## Setup (macOS)

### 0. Install Git

Clone the repo (replace <repo-url>):

```bash
git clone <repo-url>
cd pokemon_library
```

Or initialize a new git repo locally:

```bash
git init
git add .
git commit -m "Initial commit"
```

### 1. Install dependencies

```bash
cd /Users/habib/Documents/PersonalProject/MehrWerk_Homework/pokemon_library
npm install
# or
yarn
```

### 2. Run the development server

```bash
npm run dev
# or
yarn dev
```

Open the local URL shown in the terminal (usually http://localhost:3000).

## Build & preview

```bash
npm run build
npm run preview
# or with yarn
yarn build
yarn preview
```

## Notes

- Ensure Tailwind is imported in `src/main.tsx` or `src/index.css`.
- If your project uses different scripts (create-react-app), adjust commands accordingly.

Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
