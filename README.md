# Express App

A standard Express.js application generated with a structured project layout.

## Getting Started

### Prerequisites

- Node.js >= 18.x
- pnpm or npm

### Installation

```bash
cd express-app
pnpm install
```

### Running the Application

Development mode (with auto-reload):
```bash
pnpm dev
```

Production mode:
```bash
pnpm start
```

The server will start on `http://localhost:3000` by default.

## Project Structure

```
express-app/
├── bin/www              # Application entry point
├── app.js               # Express app configuration
├── routes/              # Route definitions
│   ├── index.js
│   └── users.js
├── views/               # Pug templates
│   ├── layout.pug
│   ├── index.pug
│   └── error.pug
├── public/              # Static assets
│   └── stylesheets/
├── middleware/          # Custom middleware
│   └── errorHandler.js
├── config/              # Configuration files
│   └── index.js
├── .env                 # Environment variables
└── package.json
```

## API Endpoints

| Method | Endpoint   | Description          |
|--------|------------|----------------------|
| GET    | /          | Home page            |
| GET    | /users     | List all users       |
| GET    | /users/:id | Get user by ID       |
| POST   | /users     | Create a new user    |

## License

MIT
