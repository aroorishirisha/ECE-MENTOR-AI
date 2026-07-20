"""Main Flask/FastAPI application entry point for ECE Mentor AI backend."""

from flask import Flask, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
CORS(app)

# Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv(
    'DATABASE_URL',
    'postgresql://user:password@localhost:5432/ece_mentor'
)
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev-secret-key')

db = SQLAlchemy(app)

# Register blueprints
from routes.auth import auth_bp
from routes.learning import learning_bp
from routes.quiz import quiz_bp
from routes.ai_tutor import tutor_bp
from routes.circuit_simulator import circuit_bp
from routes.placement import placement_bp

app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(learning_bp, url_prefix='/api/learning')
app.register_blueprint(quiz_bp, url_prefix='/api/quiz')
app.register_blueprint(tutor_bp, url_prefix='/api/tutor')
app.register_blueprint(circuit_bp, url_prefix='/api/simulator')
app.register_blueprint(placement_bp, url_prefix='/api/placement')


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint."""
    return jsonify({
        'status': 'healthy',
        'service': 'ECE Mentor AI Backend',
        'version': '1.0.0'
    }), 200


@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors."""
    return jsonify({'error': 'Resource not found'}), 404


@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors."""
    return jsonify({'error': 'Internal server error'}), 500


if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True, host='0.0.0.0', port=5000)
