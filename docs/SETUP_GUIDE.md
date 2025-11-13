# Digital Urhobo Ancestral Registry - Setup Guide

This guide will help you set up the Digital Urhobo Ancestral Registry platform for development and production deployment.

## Prerequisites

### Required Software
- **Node.js** 18.x or higher
- **Docker** and **Docker Compose**
- **Git** for version control
- **PostgreSQL** 15+ (if not using Docker)

### Optional but Recommended
- **VS Code** with recommended extensions
- **Postman** or **Insomnia** for API testing
- **pgAdmin** for database management

## Quick Start with Docker (Recommended)

### 1. Clone the Repository
```bash
git clone https://github.com/your-org/urhobo-registry.git
cd urhobo-registry
```

### 2. Environment Configuration
Copy the environment template files:
```bash
# Backend environment
cp backend/.env.example backend/.env

# Frontend environment
cp frontend/.env.example frontend/.env
```

Edit the environment files with your configuration:

**backend/.env:**
```env
# Database (Docker)
DATABASE_URL="postgresql://urhobo_user:urhobo_password@db:5432/urhobo_registry?schema=public"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# Application
NODE_ENV="development"
PORT=3001

# File Upload
UPLOAD_DIR="./uploads"
MAX_FILE_SIZE=10485760

# Map API (Optional)
MAPBOX_ACCESS_TOKEN="your-mapbox-access-token"
```

**frontend/.env:**
```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001

# Map Configuration
NEXT_PUBLIC_MAPBOX_TOKEN=your-mapbox-access-token

# Application Configuration
NEXT_PUBLIC_APP_NAME="Digital Urhobo Ancestral Registry"
NEXT_PUBLIC_APP_DESCRIPTION="Connecting Urhobo people worldwide"
```

### 3. Start with Docker Compose
```bash
docker-compose up -d
```

This will start:
- PostgreSQL database on port 5432
- Adminer (database admin) on port 8080
- Backend API on port 3001
- Frontend application on port 3000

### 4. Database Setup
After the containers are running, set up the database:

```bash
# Run database migrations
docker-compose exec backend npx prisma migrate dev

# Seed the database (optional)
docker-compose exec backend npx prisma db seed
```

### 5. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **API Documentation**: http://localhost:3001/api/docs
- **Database Admin**: http://localhost:8080

## Manual Setup (Alternative)

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment:**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Database setup:**
```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed database (optional)
npx prisma db seed
```

5. **Start development server:**
```bash
npm run start:dev
```

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment:**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Start development server:**
```bash
npm run dev
```

## Development Workflow

### Daily Development
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Database Management
```bash
# Access database console
docker-compose exec db psql -U urhobo_user -d urhobo_registry

# Reset database
docker-compose exec backend npx prisma migrate reset

# Generate new migration
docker-compose exec backend npx prisma migrate dev --name your-migration-name
```

### Code Changes
The Docker setup uses volume mounting, so changes to your code will be reflected immediately without rebuilding containers.

## Production Deployment

### Environment Variables for Production

**backend/.env.production:**
```env
NODE_ENV="production"
DATABASE_URL="postgresql://username:password@production-host:5432/urhobo_registry?schema=public"
JWT_SECRET="very-secure-jwt-secret-min-32-chars"
JWT_EXPIRES_IN="7d"
MAPBOX_ACCESS_TOKEN="your-production-mapbox-token"
```

**frontend/.env.production:**
```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_MAPBOX_TOKEN=your-production-mapbox-token
```

### Deployment Options

#### 1. Docker Compose (Production)
```bash
# Use production compose file
docker-compose -f docker-compose.prod.yml up -d
```

#### 2. Cloud Platforms
- **Vercel**: Deploy frontend directly from GitHub
- **Railway**: Deploy backend with PostgreSQL
- **AWS**: Use ECS, RDS, and S3
- **DigitalOcean**: Use App Platform

#### 3. Traditional Server
```bash
# Backend
npm run build
npm run start:prod

# Frontend
npm run build
npm start
```

## Configuration Details

### Database Schema
The platform uses Prisma ORM with the following main entities:
- `User`: Authentication and user management
- `PersonProfile`: Individual profiles with UAIN
- `FamilyRelation`: Family connections
- `CulturalArchiveEntry`: Cultural content
- `HallOfFameProfile`: Notable individuals
- `GeoUnit`: Geographic locations
- `VerificationRequest`: Profile verification system

### Authentication
- JWT-based authentication
- Role-based access control (USER, ELDER, VERIFIER, ADMIN, SUPER_ADMIN)
- Password hashing with bcrypt
- Token refresh mechanism

### File Storage
- Development: Local file system
- Production: AWS S3 or compatible service
- Maximum file size: 10MB
- Supported formats: Images, PDFs, documents

### Map Integration
- Leaflet for map visualization
- Mapbox for tile layers (requires API key)
- Custom markers for kingdoms and villages
- Interactive features for exploring community distribution

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check if PostgreSQL container is running
   - Verify DATABASE_URL in backend/.env
   - Ensure correct host (db for Docker, localhost for local)

2. **Port Already in Use**
   - Change ports in docker-compose.yml
   - Stop conflicting services

3. **CORS Issues**
   - Check frontend .env API URL
   - Verify backend CORS configuration

4. **Migration Failures**
   - Reset database: `npx prisma migrate reset`
   - Check migration files for syntax errors
   - Ensure database is accessible

### Logs and Debugging
```bash
# View all service logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db

# Access container shell
docker-compose exec backend sh
docker-compose exec frontend sh
```

## Maintenance

### Regular Updates
```bash
# Update dependencies
npm update

# Update Docker images
docker-compose pull

# Prune unused Docker resources
docker system prune
```

### Backup Procedures
```bash
# Backup database
docker-compose exec db pg_dump -U urhobo_user urhobo_registry > backup.sql

# Backup uploads
docker cp urhobo-registry_backend_1:/app/uploads ./uploads-backup
```

## Support and Contributing

### Getting Help
- Check the troubleshooting section
- Review API documentation at `/api/docs`
- Create an issue in the repository
- Contact the development team

### Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Security Considerations

- Change default passwords and secrets
- Use HTTPS in production
- Implement rate limiting
- Regular security updates
- Monitor access logs
- Backup data regularly

## Next Steps

After setup, you can:
1. Register a new user account
2. Create your profile and get a UAIN
3. Explore the cultural archive
4. Connect with family members
5. Contribute to the community

For detailed feature documentation, see:
- [User Guide](USER_GUIDE.md)
- [API Documentation](API_SPECIFICATION.md)
- [Architecture Overview](ARCHITECTURE.md)