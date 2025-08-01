# Farm Equipment Rental Frontend

A modern Angular frontend for the farm equipment rental platform, built with TypeScript, SCSS, and following Angular best practices.

## Features

- **Modern Angular Architecture**: Built with Angular 17+ using standalone components for shared modules
- **Lazy Loading**: Feature modules are lazy-loaded for optimal performance
- **BEM CSS Methodology**: Consistent and maintainable CSS using BEM naming convention
- **TypeScript Interfaces**: Strong typing with proper interface naming (`I` prefix)
- **Responsive Design**: Mobile-first approach with modern CSS Grid and Flexbox
- **Authentication**: JWT-based authentication with route guards
- **Component Architecture**: Modular component structure with separate HTML templates and SCSS files

## Tech Stack

- **Framework**: Angular 20+
- **Language**: TypeScript
- **Styling**: SCSS with BEM methodology
- **State Management**: RxJS with BehaviorSubject
- **HTTP Client**: Angular HttpClient with interceptors
- **Routing**: Angular Router with lazy loading


## Installation

1. Navigate to the frontend directory:
```bash
cd frontend/farm-rent-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:4200`

## Development

### Running the Application
```bash
# Development mode
npm start

# Production build
npm run build

# Unit tests
npm test

# E2E tests
npm run e2e
```

The frontend communicates with the NestJS backend API:

- **Base URL**: `http://localhost:3000`
- **Authentication**: JWT tokens via HTTP interceptor
- **Error Handling**: Centralized error handling in services
- **Type Safety**: Strongly typed API responses

## Key Features

### Authentication
- Login and registration forms
- JWT token management
- Route protection with guards
- Automatic token injection via interceptor

### Equipment Management
- Equipment listing with search and filters
- Category-based filtering
- Price range filtering
- Availability filtering
- Responsive card layout

