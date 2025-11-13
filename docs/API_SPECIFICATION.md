# API Specification

## Base URL

Development: `http://localhost:3001/api`
Production: `https://api.urhoboregistry.com/api`

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

### Auth Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword",
  "phone": "+2341234567890",
  "preferredLanguage": "en"
}

Response: 201 Created
{
  "id": "user_id",
  "email": "user@example.com",
  "role": "USER",
  "token": "jwt_token"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword"
}

Response: 200 OK
{
  "id": "user_id",
  "email": "user@example.com",
  "role": "USER",
  "token": "jwt_token"
}
```

#### Logout
```http
POST /api/auth/logout
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Logged out successfully"
}
```

#### Refresh Token
```http
POST /api/auth/refresh
Authorization: Bearer <token>

Response: 200 OK
{
  "token": "new_jwt_token"
}
```

## User Management

### Get Current User
```http
GET /api/users/me
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "user_id",
  "email": "user@example.com",
  "role": "USER",
  "phone": "+2341234567890",
  "country": "Nigeria",
  "state": "Delta",
  "city": "Warri",
  "preferredLanguage": "en",
  "verificationStatus": "VERIFIED",
  "isEmailVerified": true
}
```

### Update User Profile
```http
PUT /api/users/me
Authorization: Bearer <token>
Content-Type: application/json

{
  "phone": "+2341234567890",
  "country": "Nigeria",
  "state": "Delta",
  "city": "Warri",
  "preferredLanguage": "en"
}

Response: 200 OK
{
  "id": "user_id",
  "email": "user@example.com",
  "role": "USER",
  "phone": "+2341234567890",
  "country": "Nigeria",
  "state": "Delta",
  "city": "Warri",
  "preferredLanguage": "en"
}
```

## Person Profiles

### Create Person Profile
```http
POST /api/profiles
Authorization: Bearer <token>
Content-Type: application/json

{
  "fullName": "John Doe",
  "clan": "Okpe",
  "village": "Orerokpe",
  "kingdom": "Okpe Kingdom",
  "fatherName": "Michael Doe",
  "grandfatherName": "David Doe",
  "dateOfBirth": "1990-01-15",
  "placeOfBirth": "Warri",
  "countryOfResidence": "Nigeria",
  "stateOfResidence": "Delta",
  "cityOfResidence": "Warri",
  "education": "Bachelor's Degree",
  "occupation": "Engineer",
  "maritalStatus": "Married",
  "privacyContactInfo": "FAMILY_ONLY",
  "privacyLocation": "PUBLIC"
}

Response: 201 Created
{
  "id": "profile_id",
  "uain": "URH-OKP-2024-001234",
  "fullName": "John Doe",
  "clan": "Okpe",
  "village": "Orerokpe",
  "kingdom": "Okpe Kingdom",
  "verificationStatus": "UNVERIFIED",
  "createdAt": "2024-01-15T10:00:00Z"
}
```

### Get Profile by UAIN
```http
GET /api/profiles/URH-OKP-2024-001234
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "profile_id",
  "uain": "URH-OKP-2024-001234",
  "fullName": "John Doe",
  "clan": "Okpe",
  "village": "Orerokpe",
  "kingdom": "Okpe Kingdom",
  "fatherName": "Michael Doe",
  "grandfatherName": "David Doe",
  "dateOfBirth": "1990-01-15",
  "placeOfBirth": "Warri",
  "countryOfResidence": "Nigeria",
  "stateOfResidence": "Delta",
  "cityOfResidence": "Warri",
  "education": "Bachelor's Degree",
  "occupation": "Engineer",
  "maritalStatus": "Married",
  "profilePhotoUrl": "https://example.com/photo.jpg",
  "privacyContactInfo": "FAMILY_ONLY",
  "privacyLocation": "PUBLIC",
  "verificationStatus": "VERIFIED",
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

### List Profiles
```http
GET /api/profiles?page=1&limit=20&search=john&kingdom=Okpe&clan=Okpe
Authorization: Bearer <token>

Response: 200 OK
{
  "data": [
    {
      "id": "profile_id",
      "uain": "URH-OKP-2024-001234",
      "fullName": "John Doe",
      "clan": "Okpe",
      "village": "Orerokpe",
      "kingdom": "Okpe Kingdom",
      "verificationStatus": "VERIFIED",
      "createdAt": "2024-01-15T10:00:00Z"
    }
  ],
  "meta": {
    "total": 150,
    "page": 1,
    "limit": 20,
    "totalPages": 8
  }
}
```

### Update Profile
```http
PUT /api/profiles/URH-OKP-2024-001234
Authorization: Bearer <token>
Content-Type: application/json

{
  "occupation": "Senior Engineer",
  "maritalStatus": "Married"
}

Response: 200 OK
{
  "id": "profile_id",
  "uain": "URH-OKP-2024-001234",
  "fullName": "John Doe",
  "occupation": "Senior Engineer",
  "maritalStatus": "Married",
  "updatedAt": "2024-01-20T10:00:00Z"
}
```

## Family Relations

### Create Family Relation
```http
POST /api/relations
Authorization: Bearer <token>
Content-Type: application/json

{
  "toProfileUain": "URH-OKP-2024-001235",
  "relationType": "SPOUSE"
}

Response: 201 Created
{
  "id": "relation_id",
  "fromProfileId": "profile_id",
  "toProfileId": "target_profile_id",
  "relationType": "SPOUSE",
  "isVerified": false,
  "createdAt": "2024-01-15T10:00:00Z"
}
```

### Get Family Tree
```http
GET /api/relations/URH-OKP-2024-001234/tree
Authorization: Bearer <token>

Response: 200 OK
{
  "profile": {
    "id": "profile_id",
    "uain": "URH-OKP-2024-001234",
    "fullName": "John Doe"
  },
  "parents": [
    {
      "id": "parent_profile_id",
      "uain": "URH-OKP-2024-001236",
      "fullName": "Michael Doe",
      "relationType": "PARENT"
    }
  ],
  "children": [
    {
      "id": "child_profile_id",
      "uain": "URH-OKP-2024-001237",
      "fullName": "Jane Doe",
      "relationType": "CHILD"
    }
  ],
  "spouses": [
    {
      "id": "spouse_profile_id",
      "uain": "URH-OKP-2024-001235",
      "fullName": "Mary Doe",
      "relationType": "SPOUSE"
    }
  ],
  "siblings": [
    {
      "id": "sibling_profile_id",
      "uain": "URH-OKP-2024-001238",
      "fullName": "Peter Doe",
      "relationType": "SIBLING"
    }
  ]
}
```

## Cultural Archive

### Create Archive Entry
```http
POST /api/archive
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Traditional Marriage Rites in Okpe Kingdom",
  "category": "MARRIAGE_RITES",
  "kingdom": "Okpe Kingdom",
  "village": "Orerokpe",
  "language": "en",
  "body": "The traditional marriage rites in Okpe Kingdom involve several steps..."
}

Response: 201 Created
{
  "id": "archive_id",
  "title": "Traditional Marriage Rites in Okpe Kingdom",
  "category": "MARRIAGE_RITES",
  "kingdom": "Okpe Kingdom",
  "village": "Orerokpe",
  "language": "en",
  "body": "The traditional marriage rites in Okpe Kingdom involve several steps...",
  "isApproved": false,
  "createdByUserId": "user_id",
  "createdAt": "2024-01-15T10:00:00Z"
}
```

### List Archive Entries
```http
GET /api/archive?page=1&limit=10&category=MARRIAGE_RITES&kingdom=Okpe

Response: 200 OK
{
  "data": [
    {
      "id": "archive_id",
      "title": "Traditional Marriage Rites in Okpe Kingdom",
      "category": "MARRIAGE_RITES",
      "kingdom": "Okpe Kingdom",
      "language": "en",
      "isApproved": true,
      "createdAt": "2024-01-15T10:00:00Z"
    }
  ],
  "meta": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "totalPages": 3
  }
}
```

### Approve Archive Entry (Admin/Elder only)
```http
PUT /api/archive/archive_id/approve
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "archive_id",
  "isApproved": true,
  "approvedByUserId": "admin_user_id",
  "updatedAt": "2024-01-20T10:00:00Z"
}
```

## Hall of Fame

### Create Hall of Fame Entry
```http
POST /api/hof
Authorization: Bearer <token>
Content-Type: application/json

{
  "fullName": "Chief James Ibori",
  "shortBio": "Former Governor of Delta State",
  "category": "GOVERNANCE",
  "achievements": "Served as Governor of Delta State from 1999-2007...",
  "era": "1958-",
  "language": "en"
}

Response: 201 Created
{
  "id": "hof_id",
  "fullName": "Chief James Ibori",
  "shortBio": "Former Governor of Delta State",
  "category": "GOVERNANCE",
  "achievements": "Served as Governor of Delta State from 1999-2007...",
  "era": "1958-",
  "language": "en",
  "isApproved": false,
  "createdByUserId": "user_id",
  "createdAt": "2024-01-15T10:00:00Z"
}
```

### List Hall of Fame Entries
```http
GET /api/hof?page=1&limit=10&category=GOVERNANCE

Response: 200 OK
{
  "data": [
    {
      "id": "hof_id",
      "fullName": "Chief James Ibori",
      "shortBio": "Former Governor of Delta State",
      "category": "GOVERNANCE",
      "photoUrl": "https://example.com/photo.jpg",
      "era": "1958-",
      "isApproved": true,
      "createdAt": "2024-01-15T10:00:00Z"
    }
  ],
  "meta": {
    "total": 15,
    "page": 1,
    "limit": 10,
    "totalPages": 2
  }
}
```

## Geographic Data

### List Geo Units
```http
GET /api/geo?page=1&limit=50&type=KINGDOM

Response: 200 OK
{
  "data": [
    {
      "id": "geo_id",
      "type": "KINGDOM",
      "name": "Okpe Kingdom",
      "latitude": 5.5167,
      "longitude": 5.7500,
      "description": "The Okpe Kingdom is one of the major kingdoms...",
      "children": [
        {
          "id": "village_id",
          "type": "VILLAGE",
          "name": "Orerokpe"
        }
      ]
    }
  ],
  "meta": {
    "total": 24,
    "page": 1,
    "limit": 50
  }
}
```

## Analytics

### Get Statistics
```http
GET /api/analytics/stats
Authorization: Bearer <token>

Response: 200 OK
{
  "totalProfiles": 1250,
  "verifiedProfiles": 890,
  "totalKingdoms": 24,
  "totalUsers": 1450,
  "profilesByKingdom": {
    "Okpe": 150,
    "Urhobo": 120,
    "Agbon": 100
  },
  "profilesByCountry": {
    "Nigeria": 1000,
    "United States": 150,
    "United Kingdom": 100
  }
}
```

## Verification System

### Request Verification
```http
POST /api/verification/request
Authorization: Bearer <token>
Content-Type: application/json

{
  "targetProfileUain": "URH-OKP-2024-001234",
  "type": "PROFILE_VERIFICATION",
  "evidence": {
    "documents": ["document_url_1", "document_url_2"],
    "notes": "Birth certificate and national ID attached"
  }
}

Response: 201 Created
{
  "id": "verification_id",
  "targetProfileId": "profile_id",
  "type": "PROFILE_VERIFICATION",
  "status": "PENDING",
  "createdAt": "2024-01-15T10:00:00Z"
}
```

### List Pending Verifications (Verifiers/Admins)
```http
GET /api/verification/pending
Authorization: Bearer <token>

Response: 200 OK
{
  "data": [
    {
      "id": "verification_id",
      "targetProfile": {
        "id": "profile_id",
        "uain": "URH-OKP-2024-001234",
        "fullName": "John Doe"
      },
      "type": "PROFILE_VERIFICATION",
      "status": "PENDING",
      "requester": {
        "id": "user_id",
        "email": "user@example.com"
      },
      "createdAt": "2024-01-15T10:00:00Z"
    }
  ]
}
```

### Approve Verification
```http
PUT /api/verification/verification_id/approve
Authorization: Bearer <token>
Content-Type: application/json

{
  "decisionNotes": "Profile verified based on submitted documents"
}

Response: 200 OK
{
  "id": "verification_id",
  "status": "APPROVED",
  "decisionNotes": "Profile verified based on submitted documents",
  "updatedAt": "2024-01-20T10:00:00Z"
}
```

## File Uploads

### Upload Document
```http
POST /api/uploads
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <binary_data>
description: "Birth certificate"
profileId: "profile_id"

Response: 201 Created
{
  "id": "upload_id",
  "fileUrl": "https://example.com/uploads/document.pdf",
  "fileType": "application/pdf",
  "fileSize": 1024000,
  "description": "Birth certificate",
  "isVerified": false,
  "createdAt": "2024-01-15T10:00:00Z"
}
```

## Error Responses

All endpoints return consistent error responses:

```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Email must be valid"
    }
  ]
}
```

Common status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limiting

API endpoints are rate-limited:
- Authentication: 10 requests per minute
- General API: 100 requests per minute
- File uploads: 5 requests per minute

Rate limit headers are included in responses:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1642681200
```