# NEURON.AI - Autonomous AI Lifecycle Automation

This is a Next.js project bootstrapped with `create-next-app`, designed to showcase a modern, AI-powered web application. It features a landing page, pricing page, and documentation, all built with a focus on great design and developer experience.

## ✨ Features

- **Modern Tech Stack**: Built with the latest web technologies for a high-performance, scalable application.
- **Theme Toggling**: Seamlessly switch between a beautiful light and dark mode.
- **Responsive Design**: Fully responsive layout that looks great on all devices, from mobile to desktop.
- **Component-Based Architecture**: Powered by React and ShadCN for reusable and maintainable UI components.
- **AI-Powered**: Integrates Genkit for generative AI capabilities.
- **Developer-Focused**: Includes a sample documentation and pricing page, perfect as a starting point for a real product.

## 🛠️ Tech Stack

- Next.js
- React
- Tailwind CSS
- ShadCN/UI
- Genkit
- TypeScript
- Lucide React
- Next-Themes

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js (v20 or newer recommended)
- npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone <YOUR_REPOSITORY_URL>
    ```
2.  Navigate to the project directory:
    ```bash
    cd <PROJECT_DIRECTORY>
    ```
3.  Install NPM packages:
    ```bash
    npm install
    ```

### Running the Development Server

Once the dependencies are installed, you can run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## 📂 Project Structure

The project follows a standard Next.js App Router structure:

```
.
├── src
│   ├── app                 # Main application routes
│   │   ├── (pages)         # Route groups for pages
│   │   ├── globals.css     # Global styles and Tailwind directives
│   │   └── layout.tsx      # Root layout
│   ├── components          # Shared UI components
│   │   ├── landing         # Components specific to the landing page
│   │   ├── layout          # Layout components (Header, Footer)
│   │   └── ui              # Reusable ShadCN UI components
│   ├── lib                 # Utility functions and libraries
│   │   └── utils.ts        # Helper functions
│   ├── ai                  # Genkit AI flows and configuration
│   └── hooks               # Custom React hooks
├── public                  # Static assets
├── tailwind.config.ts      # Tailwind CSS configuration
└── next.config.ts          # Next.js configuration
```

## 📜 Available Scripts

In the project directory, you can run:

- `npm run dev`: Runs the app in development mode.
- `npm run build`: Builds the app for production.
- `npm start`: Starts the production server.
- `npm run lint`: Lints the project files using Next.js' built-in ESLint configuration.
- `npm run typecheck`: Runs TypeScript to check for type errors.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/your-repo/issues).

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.
