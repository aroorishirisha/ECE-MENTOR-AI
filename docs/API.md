# ECE Mentor AI - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/profile` - Get user profile
- `POST /auth/logout` - Logout user

### Learning
- `GET /learning/modules` - Get all learning modules
- `GET /learning/modules/<id>` - Get specific module
- `GET /learning/modules/<id>/topics` - Get module topics
- `GET /learning/modules/<id>/content` - Get module content

### Quiz
- `GET /quiz/quizzes` - Get all quizzes
- `GET /quiz/quizzes/<id>` - Get specific quiz
- `POST /quiz/quizzes/<id>/submit` - Submit quiz answers
- `GET /quiz/progress` - Get user progress

### AI Tutor
- `POST /tutor/ask` - Ask a doubt
- `GET /tutor/doubts` - Get all doubts
- `POST /tutor/explain` - Get concept explanation
- `GET /tutor/recommendations` - Get learning recommendations

### Circuit Simulator
- `POST /simulator/new` - Create new circuit
- `GET /simulator/circuits/<id>` - Get circuit
- `POST /simulator/circuits/<id>/simulate` - Run simulation
- `GET /simulator/components` - Get component library

### Placement
- `GET /placement/resources` - Get placement resources
- `GET /placement/interview-questions` - Get interview questions
- `POST /placement/mock-interview` - Start mock interview
- `GET /placement/companies` - Get company info
