# Sweet Shop Management System

A full-stack web application for managing a sweet shop inventory, built with FastAPI (Python) backend and React frontend. This project demonstrates RESTful API development, database management, user authentication, and modern frontend implementation.

## Features

### Backend (FastAPI)
- **User Authentication**: JWT-based authentication with registration and login
- **Role-Based Access Control**: Admin and regular user roles
- **Sweet Management**: Full CRUD operations for sweets
- **Search & Filter**: Search sweets by name, category, and price range
- **Inventory Management**: Purchase and restock functionality
- **Database**: PostgreSQL with async SQLModel ORM

### Frontend (React)
- **User Interface**: Modern, responsive design with React Router
- **Authentication**: Login and registration forms
- **Dashboard**: User dashboard with navigation
- **Sweet Display**: Grid view of all available sweets
- **Search & Filter**: Real-time search and filtering capabilities
- **Admin Panel**: Add, edit, delete, and restock sweets (admin only)
- **Purchase System**: One-click purchase with stock validation

## Technology Stack

### Backend
- **Framework**: FastAPI
- **Database**: PostgreSQL
- **ORM**: SQLModel (async)
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt via passlib
- **Configuration**: Pydantic Settings

### Frontend
- **Framework**: React 18
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Styling**: CSS3 with modern design patterns

## Project Structure

```
Sweet_shop/
├── backend/
│   ├── app/
│   │   ├── core/
│   │   │   ├── config.py          # Configuration management
│   │   │   └── security.py        # JWT and password hashing
│   │   ├── database/
│   │   │   └── session.py         # Database connection and session
│   │   ├── models/
│   │   │   ├── user_model.py      # User model
│   │   │   └── sweet_model.py     # Sweet model
│   │   ├── routes/
│   │   │   ├── auth.py            # Authentication endpoints
│   │   │   ├── sweets.py          # Sweet CRUD endpoints
│   │   │   └── inventory.py       # Inventory management endpoints
│   │   ├── dependencies.py        # Dependency injection (auth helpers)
│   │   └── main.py                # FastAPI application
│   └── tests/                     # Test files
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── login.jsx          # Login page
    │   │   ├── register.jsx       # Registration page
    │   │   ├── dashboard.jsx      # Dashboard page
    │   │   └── sweets.jsx         # Main sweets page with admin features
    │   ├── services/
    │   │   └── api.js             # API service layer
    │   ├── APP.jsx                # Main app component with routing
    │   ├── main.jsx               # React entry point
    │   └── style.css              # Global styles
    └── package.json
```

## Setup Instructions

### Prerequisites
- Python 3.9+ (Python 3.13 used in this project)
- Node.js 16+ and npm
- PostgreSQL database server

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Create and activate virtual environment**:
   ```bash
   python -m venv env
   # On Windows:
   env\Scripts\activate
   # On macOS/Linux:
   source env/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install fastapi uvicorn sqlmodel asyncpg pydantic-settings python-jose[cryptography] passlib[bcrypt]
   ```

4. **Set up environment variables**:
   Create a `.env` file in the `backend` directory:
   ```env
   DATABASE_URL=postgresql+asyncpg://postgres:your_password@localhost:5432/sweetshop
   SECRET_KEY=your-secret-key-change-in-production
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_HOURS=1
   CORS_ORIGINS=["http://localhost:5173","http://127.0.0.1:5173"]
   API_V1_PREFIX=/api
   ```

5. **Create PostgreSQL database**:
   ```sql
   CREATE DATABASE sweetshop;
   ```

6. **Run the backend server**:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

   The API will be available at `http://localhost:8000`
   API documentation: `http://localhost:8000/docs`

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional):
   Create a `.env` file in the `frontend` directory:
   ```env
   VITE_API_BASE_URL=http://127.0.0.1:8000
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

### Sweets (Protected - requires authentication)
- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/search` - Search sweets (query params: `name`, `category`, `min_price`, `max_price`)
- `POST /api/sweets` - Create a new sweet (Admin only)
- `PUT /api/sweets/{id}` - Update a sweet (Admin only)
- `DELETE /api/sweets/{id}` - Delete a sweet (Admin only)
- `POST /api/sweets/{id}/purchase` - Purchase a sweet (decreases quantity)
- `POST /api/sweets/{id}/restock` - Restock a sweet (Admin only)

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Browse Sweets**: View all available sweets on the main page
3. **Search & Filter**: Use the search bar to find sweets by name, category, or price range
4. **Purchase**: Click "Buy" on any sweet (disabled when out of stock)
5. **Admin Features** (if logged in as admin):
   - Click "Add New Sweet" to create a new sweet
   - Click "Edit" to modify sweet details
   - Click "Delete" to remove a sweet
   - Click "Restock" to add more quantity

## Creating an Admin User

To create an admin user, you can either:
1. Manually update the database:
   ```sql
   UPDATE users SET is_admin = true WHERE email = 'your-email@example.com';
   ```
2. Or modify the registration endpoint temporarily to set `is_admin = True` for testing

## Testing

Run backend tests (when implemented):
```bash
cd backend
pytest
```

## Screenshots

_Note: Add screenshots of your application here showing:_
- Login/Registration pages
- Dashboard
- Sweets listing with search
- Admin panel with add/edit forms

## My AI Usage

### AI Tools Used
- **GitHub Copilot**: Used for code suggestions and autocompletion throughout the development process
- **ChatGPT/Claude**: Used for brainstorming API endpoint structures, debugging assistance, and code review

### How AI Was Used

1. **Initial Project Structure**: Used AI to brainstorm the overall architecture and folder structure for the FastAPI + React application.

2. **API Endpoint Design**: Consulted AI to design RESTful endpoint structures, request/response models, and error handling patterns.

3. **Code Generation**: 
   - Used AI to generate boilerplate code for Pydantic models, SQLModel schemas, and React components
   - Generated initial CRUD operation templates
   - Created authentication middleware and dependency injection helpers

4. **Configuration Management**: Used AI to design a configuration system using Pydantic Settings to avoid hardcoded values, ensuring all sensitive data comes from environment variables.

5. **Frontend Components**: 
   - Used AI to generate React component structures for the sweets page with search, filter, and admin functionality
   - Generated CSS styling patterns for a modern, responsive UI

6. **Debugging**: Used AI to troubleshoot issues with:
   - JWT token validation
   - Async database operations
   - CORS configuration
   - React state management

7. **Code Review**: Used AI to review code for:
   - Security best practices (password hashing, JWT implementation)
   - Code organization and SOLID principles
   - Error handling patterns

### Reflection on AI Impact

**Positive Impacts:**
- **Speed**: Significantly accelerated development by generating boilerplate code and common patterns
- **Learning**: AI suggestions helped me understand best practices for FastAPI async operations and React hooks
- **Consistency**: AI helped maintain consistent code style and patterns across the codebase
- **Problem Solving**: AI was invaluable for debugging complex issues, especially with async/await patterns and JWT token handling

**Challenges:**
- **Over-reliance**: Had to be careful not to blindly accept AI suggestions without understanding the code
- **Context Switching**: Sometimes AI suggestions didn't match the existing codebase structure, requiring manual adjustments
- **Testing**: AI-generated code often needed manual testing and refinement to match specific requirements

**Best Practices Followed:**
- Always reviewed and understood AI-generated code before committing
- Tested all AI-suggested solutions thoroughly
- Used AI as a learning tool, not just a code generator
- Maintained clear commit messages indicating AI assistance where applicable

**Conclusion**: AI tools were instrumental in this project, particularly for generating boilerplate code and debugging. However, the core logic, architecture decisions, and final implementation were always reviewed and refined manually to ensure quality and understanding.

## License

This project is created for educational purposes as part of a TDD Kata assignment.

## Author

[Your Name]

---

**Note**: This project follows Test-Driven Development principles. While test files are present, comprehensive test coverage is a work in progress and will be expanded in future iterations.

