-- Users Table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Learning Modules
CREATE TABLE modules (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    difficulty_level VARCHAR(50),
    duration_weeks INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Module Topics
CREATE TABLE topics (
    id SERIAL PRIMARY KEY,
    module_id INT REFERENCES modules(id),
    title VARCHAR(255) NOT NULL,
    content TEXT,
    order_index INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Quiz Table
CREATE TABLE quizzes (
    id SERIAL PRIMARY KEY,
    module_id INT REFERENCES modules(id),
    title VARCHAR(255) NOT NULL,
    difficulty_level VARCHAR(50),
    total_questions INT,
    time_limit_minutes INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Questions
CREATE TABLE questions (
    id SERIAL PRIMARY KEY,
    quiz_id INT REFERENCES quizzes(id),
    question_text TEXT NOT NULL,
    question_type VARCHAR(50),
    difficulty_level VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Answer Options
CREATE TABLE answer_options (
    id SERIAL PRIMARY KEY,
    question_id INT REFERENCES questions(id),
    option_text TEXT NOT NULL,
    is_correct BOOLEAN DEFAULT FALSE,
    order_index INT
);

-- User Quiz Attempts
CREATE TABLE quiz_attempts (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    quiz_id INT REFERENCES quizzes(id),
    score DECIMAL(5,2),
    total_marks INT,
    attempted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Circuits
CREATE TABLE circuits (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    name VARCHAR(255),
    description TEXT,
    circuit_data JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User Progress
CREATE TABLE user_progress (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    module_id INT REFERENCES modules(id),
    topics_completed INT,
    total_topics INT,
    progress_percentage DECIMAL(5,2),
    last_accessed TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Doubts/Questions
CREATE TABLE doubts (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    question_text TEXT NOT NULL,
    module_id INT REFERENCES modules(id),
    ai_response TEXT,
    helpful_rating INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
