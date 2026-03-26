# AI Cookiecutter Base

A Cookiecutter slate tto use e as guide with new AI powered projects

## Getting Started

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Start the development server:
    ```bash
    npm start
    ```

3.  Build for production:
    ```bash
    npm run build
    ```

## Testing

Run the test suite using:

```bash
npm test
```

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct, and the process for submitting pull requests to us.



## Edits made to the cookiecutter:

### `vite.config.js`:
 - In `defineConfig.build.plugins.eslintPlugin`, included:
    include: ['./src/**/*.tsx', './src/**/*.ts', './src/**/*.js'],
    exclude: ['node_modules/**', 'dist', 'build'],
    emitError: false

### `index.html`:
 - Added link:
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" />

### `./src/components/AppContent/index.tsx`:
 - In `<BoxMain sx = {{ ... }}>` Added `backgroundColor: theme.palette.background.default`

### `src/theme/`
 - Edited all files to comply more widely with Figma specifications

### `src/components/AppContent/index.tsx`
 - Edited:
   `const drawerWidth = { open: 0, close: 0 }`

### `src/components/Header/index.tsx`
 - Added and Edited:
   `const closedDrawerWidth = 40`
   `shouldForwardProp: (prop) => prop !== 'open' })(({ theme, open }) => ({ width: "calc(100% - ${closedDrawerWidth}px)"`

### `src/components/Sidebar/index.tsx`
 - Added color in:
    `OpenSidebarContent(... <WrapperButtonLink> <ButtonBase sx = {{ ... color: theme => theme.palette.primary?.main, ...}}> ...)`

### `src/App/App.tsx`
 - Added cssbase in lines `5` and `19`:
   `import CssBaseline from '@mui/material/CssBaseline' `
   `return (<ThemeProvider theme={theme}> <CssBaseline /> ...`
