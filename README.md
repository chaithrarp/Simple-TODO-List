# 📝 Daily Tasks App

A beautiful, notebook-styled daily task management application built with React and TypeScript. Features a clean, minimalist design with smooth animations and a paper-like interface.

## ✨ Features

- 📒 Notebook-style interface with paper texture and lined background
- 🎯 Create, complete, and delete tasks with smooth animations
- 📱 Fully responsive design that works on all devices
- 🎨 Aesthetic mango and yellow color scheme
- ⚡ Lightning-fast performance with Vite
- 💅 Styled with Emotion for dynamic, scoped CSS
- 🔄 Fluid animations powered by Framer Motion

## 🚀 Tech Stack

- React
- TypeScript
- Vite
- Emotion (Styled Components)
- Framer Motion

## 🛠️ Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/daily-tasks-app.git
   ```

2. Navigate to the project directory:
   ```bash
   cd daily-tasks-app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser to see the app.

## 💻 Usage

- Type your task in the input field and press Enter to add it
- Click on a task to mark it as complete
- Click the trash can icon to delete a task
- Tasks are animated when added, completed, or removed

## 🎨 Customization

The app uses a carefully chosen color palette focusing on mango and yellow tones:
- Primary: #ff9f1c (Mango)
- Secondary: #ffb845 (Yellow)
- Background: Linear gradient with #fff3dc
- Paper texture: rgba(255, 255, 255, 0.9)

You can customize these colors in the `App.tsx` styled components.

## 📱 Responsive Design

The app is fully responsive and works great on:
- 💻 Desktop computers
- 📱 Mobile phones
- 📟 Tablets
- 🖥️ All modern browsers

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/daily-tasks-app/issues).

## 📄 License

This project is [MIT](https://choosealicense.com/licenses/mit/) licensed.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
