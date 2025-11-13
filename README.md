# Digital Urhobo Ancestral Registry

A secure, modern web platform where Urhobo people anywhere in the world can register, build family profiles, and explore their cultural heritage.

## Architecture Overview

### Tech Stack

**Frontend:**
- Next.js 14 with TypeScript
- React 18 with Server Components
- Tailwind CSS for styling
- React Query for data fetching and caching
- i18next for multilingual support (English/Urhobo)
- PWA support with offline capabilities

**Backend:**
- NestJS with TypeScript
- PostgreSQL database with Prisma ORM
- JWT-based authentication
- Role-based access control
- RESTful API architecture

**Infrastructure:**
- Docker Compose for development
- File storage (local dev → S3 production)
- Map visualization with Leaflet/Mapbox
- Analytics with Chart.js

### Core Features

1. **Unique Ancestral Identification Number (UAIN)** - Auto-generated unique identifier for each registered person
2. **User Profiles** - Rich personal and family profiles with ancestry information
3. **Family Linkage** - Connect family members across clans, villages, and kingdoms
4. **Cultural Archive** - Repository of Urhobo traditions, rituals, and history
5. **Hall of Fame** - Recognition of notable Urhobo individuals
6. **Geo-Visualization** - Interactive map showing demographic distribution
7. **Verification System** - Governance and verification by designated representatives

### Project Structure

```
/root
├── backend/                 # NestJS backend application
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── users/          # User management
│   │   ├── profiles/       # Person profiles
│   │   ├── relations/      # Family relations
│   │   ├── archive/        # Cultural archive
│   │   ├── hof/           # Hall of Fame
│   │   ├── geo/           # Geographic data
│   │   ├── verification/   # Verification system
│   │   └── uploads/       # File handling
│   ├── prisma/            # Database schema and migrations
│   └── test/              # Backend tests
├── frontend/               # Next.js frontend application
│   ├── app/               # App Router pages
│   ├── components/        # React components
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utility functions
│   └── public/            # Static assets
├── docker-compose.yml      # Development environment
└── docs/                  # Documentation
```

## Getting Started

### Prerequisites

- Node.js 18+
- Docker and Docker Compose
- PostgreSQL (or use Docker)

### Installation

1. Clone the repository
2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
3. Start the development environment:
   ```bash
   docker-compose up -d
   ```
4. Run database migrations:
   ```bash
   cd backend && npx prisma migrate dev
   ```
5. Start the applications:
   ```bash
   # Backend
   cd backend && npm run start:dev
   
   # Frontend
   cd frontend && npm run dev
   ```

### Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/urhobo_registry"

# JWT
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"

# File Storage
UPLOAD_DIR="./uploads"
MAX_FILE_SIZE=10485760

# Map API
MAPBOX_ACCESS_TOKEN="your-mapbox-token"
```

## API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh JWT token

### Profiles
- `GET /api/profiles` - List profiles
- `POST /api/profiles` - Create profile
- `GET /api/profiles/:uain` - Get profile by UAIN
- `PUT /api/profiles/:uain` - Update profile
- `DELETE /api/profiles/:uain` - Delete profile

### Family Relations
- `POST /api/relations` - Create family relation
- `GET /api/relations/:uain/tree` - Get family tree
- `GET /api/relations/search` - Search relations

### Cultural Archive
- `GET /api/archive` - List archive entries
- `POST /api/archive` - Create entry (ELDER/HISTORIAN)
- `PUT /api/archive/:id/approve` - Approve entry (ADMIN)

### Verification
- `POST /api/verification/request` - Request verification
- `GET /api/verification/pending` - List pending requests
- `PUT /api/verification/:id/approve` - Approve verification
- `PUT /api/verification/:id/reject` - Reject verification

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint configuration
- Use conventional commits
- Write tests for critical functionality

### Database
- Use Prisma for database operations
- Create migrations for schema changes
- Seed database with test data

### Security
- Implement input validation
- Use HTTPS in production
- Secure file uploads
- Rate limiting on API endpoints

## Deployment

### Production Build
```bash
# Backend
npm run build
npm run start:prod

# Frontend
npm run build
npm start
```

### Docker Production
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please contact the development team or create an issue in the repository.