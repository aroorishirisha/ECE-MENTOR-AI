"""Learning modules routes for ECE Mentor AI."""

from flask import Blueprint, request, jsonify
from functools import wraps
import jwt
import os

learning_bp = Blueprint('learning', __name__)

# Mock learning modules database
MODULES = {
    'digital_electronics': {
        'title': 'Digital Electronics',
        'description': 'Learn digital logic, gates, and circuits',
        'topics': ['Boolean Algebra', 'Logic Gates', 'Combinational Circuits', 'Sequential Circuits'],
        'difficulty': 'Intermediate',
        'duration': '12 weeks'
    },
    'analog_electronics': {
        'title': 'Analog Electronics',
        'description': 'Master analog circuits and amplifiers',
        'topics': ['Op-Amps', 'Amplifiers', 'Filters', 'Oscillators'],
        'difficulty': 'Advanced',
        'duration': '14 weeks'
    },
    'electromagnetics': {
        'title': 'Electromagnetics',
        'description': 'Study electromagnetic theory and waves',
        'topics': ['Electric Fields', 'Magnetic Fields', 'Wave Propagation', 'Transmission Lines'],
        'difficulty': 'Advanced',
        'duration': '16 weeks'
    },
    'signal_processing': {
        'title': 'Signal Processing',
        'description': 'Learn signal analysis and DSP',
        'topics': ['Fourier Analysis', 'Filters', 'Sampling', 'z-Transform'],
        'difficulty': 'Intermediate',
        'duration': '10 weeks'
    }
}


def token_required(f):
    """Decorator to verify JWT tokens."""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'error': 'Token is missing'}), 401
        
        try:
            token = token.split(' ')[1]
            jwt.decode(token, os.getenv('JWT_SECRET', 'secret'), algorithms=['HS256'])
        except:
            return jsonify({'error': 'Invalid token'}), 401
        
        return f(*args, **kwargs)
    
    return decorated


@learning_bp.route('/modules', methods=['GET'])
@token_required
def get_modules():
    """Get all available learning modules."""
    return jsonify({
        'modules': MODULES,
        'total': len(MODULES)
    }), 200


@learning_bp.route('/modules/<module_id>', methods=['GET'])
@token_required
def get_module(module_id):
    """Get specific learning module."""
    module = MODULES.get(module_id)
    if not module:
        return jsonify({'error': 'Module not found'}), 404
    
    return jsonify(module), 200


@learning_bp.route('/modules/<module_id>/topics', methods=['GET'])
@token_required
def get_module_topics(module_id):
    """Get topics for a learning module."""
    module = MODULES.get(module_id)
    if not module:
        return jsonify({'error': 'Module not found'}), 404
    
    return jsonify({
        'module': module_id,
        'topics': module['topics']
    }), 200


@learning_bp.route('/modules/<module_id>/content', methods=['GET'])
@token_required
def get_module_content(module_id):
    """Get detailed content for a module."""
    topic = request.args.get('topic')
    
    if not topic:
        return jsonify({'error': 'Topic parameter required'}), 400
    
    # Mock content
    return jsonify({
        'module': module_id,
        'topic': topic,
        'content': f'Detailed content for {topic} in {module_id}',
        'resources': [
            {'type': 'video', 'url': 'https://example.com/video1'},
            {'type': 'pdf', 'url': 'https://example.com/notes1.pdf'},
            {'type': 'interactive', 'url': 'https://example.com/simulator1'}
        ]
    }), 200
