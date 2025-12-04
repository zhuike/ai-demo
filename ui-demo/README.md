# Vue 3 + TypeScript Vite Project

This project is a Vue 3 application built with TypeScript using Vite as the build tool. It includes Vue Router for navigation and Element Plus as the UI framework.

## Project Structure

```
vue3-vite-ts-app
├── src
│   ├── main.ts                # Entry point of the application
│   ├── App.vue                # Root component
│   ├── router
│   │   └── index.ts           # Vue Router setup
│   ├── plugins
│   │   └── element-plus.ts    # Element Plus configuration
│   ├── components
│   │   └── HelloWorld.vue      # Sample component
│   ├── views
│   │   ├── Home.vue           # Home view component
│   │   └── About.vue          # About view component
│   ├── layouts
│   │   └── DefaultLayout.vue   # Default layout component
│   ├── composables
│   │   └── useExample.ts      # Composable function
│   ├── utils
│   │   └── request.ts         # Utility functions for HTTP requests
│   ├── styles
│   │   └── index.scss         # Global styles
│   └── types
│       └── global.d.ts        # Global types and interfaces
├── index.html                 # Main HTML template
├── package.json               # npm configuration
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite configuration
├── .gitignore                 # Git ignore file
└── README.md                  # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd vue3-vite-ts-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser and navigate to:**
   ```
   http://localhost:3000
   ```

## Usage

- The application has two main views: Home and About.
- You can navigate between these views using the links provided in the application.
- The `HelloWorld` component demonstrates how to create and use components in Vue 3.

## License

This project is licensed under the MIT License.