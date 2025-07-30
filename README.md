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

- **Framework**: Angular 17+
- **Language**: TypeScript
- **Styling**: SCSS with BEM methodology
- **State Management**: RxJS with BehaviorSubject
- **HTTP Client**: Angular HttpClient with interceptors
- **Routing**: Angular Router with lazy loading

## Project Structure

```
src/app/
├── components/           # Feature components
│   ├── auth/            # Authentication module (lazy-loaded)
│   │   ├── login.component.ts
│   │   ├── login.component.html
│   │   ├── login.component.scss
│   │   ├── register.component.ts
│   │   ├── register.component.html
│   │   ├── register.component.scss
│   │   └── auth.module.ts
│   ├── equipment/       # Equipment module (lazy-loaded)
│   │   ├── list/
│   │   │   ├── equipment-list.component.ts
│   │   │   ├── equipment-list.component.html
│   │   │   └── equipment-list.component.scss
│   │   └── equipment.module.ts
│   ├── bookings/        # Bookings module (lazy-loaded)
│   └── dashboard/       # Dashboard module (lazy-loaded)
├── shared/              # Shared resources
│   ├── components/      # Standalone shared components
│   │   └── notification.component.ts
│   ├── interfaces/      # TypeScript interfaces
│   │   ├── user.interface.ts
│   │   ├── equipment.interface.ts
│   │   └── booking.interface.ts
│   └── enums/          # TypeScript enums
├── services/           # Application services
│   ├── auth.service.ts
│   ├── equipment.service.ts
│   └── bookings.service.ts
├── guards/             # Route guards
│   └── auth.guard.ts
├── interceptors/       # HTTP interceptors
│   └── auth.interceptor.ts
└── app.routes.ts       # Main routing configuration
```

## Architecture Principles

### Component Structure
- **Feature Components**: Regular components declared in feature modules
- **Shared Components**: Standalone components for reusability across modules
- **Separate Files**: HTML templates and SCSS files are separate from component logic

### CSS Methodology
- **BEM Naming**: Block__Element--Modifier convention
- **SCSS Nesting**: Proper nesting for maintainable styles
- **Responsive Design**: Mobile-first with CSS Grid and Flexbox

### TypeScript Conventions
- **Interface Naming**: All interfaces use `I` prefix (e.g., `IUser`, `IEquipment`)
- **Type Safety**: Strong typing throughout the application
- **Service Pattern**: Injectable services for API communication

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

### Code Style
- Follow Angular style guide
- Use BEM methodology for CSS classes
- Implement proper TypeScript interfaces
- Write meaningful component and method names

### Adding New Features
1. Create feature module with lazy loading
2. Add components to the module
3. Update routing configuration
4. Follow BEM naming for CSS
5. Create proper TypeScript interfaces

## API Integration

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

### Responsive Design
- Mobile-first approach
- CSS Grid for layouts
- Flexbox for component alignment
- Breakpoint-based responsive design

## Contributing

1. Follow the established architecture patterns
2. Use BEM methodology for CSS
3. Implement proper TypeScript interfaces
4. Write unit tests for new features
5. Ensure responsive design works on all devices

## License

This project is licensed under the MIT License.
