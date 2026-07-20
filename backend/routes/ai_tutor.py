"""AI Tutor routes for ECE Mentor AI."""

from flask import Blueprint, request, jsonify
from datetime import datetime

tutor_bp = Blueprint('tutor', __name__)

# Mock doubt resolution database
DOUBTS = {}


@tutor_bp.route('/ask', methods=['POST'])
def ask_doubt():
    """Ask a doubt to AI tutor."""
    data = request.get_json()
    
    if not data or not data.get('question'):
        return jsonify({'error': 'Question is required'}), 400
    
    question = data.get('question')
    module = data.get('module', 'general')
    topic = data.get('topic', 'general')
    
    # Mock AI response
    ai_response = f"Answer to: '{question}'\n\nBased on {module} - {topic}:\n\n1. First key point...\n2. Second key point...\n3. Conclusion with example..."
    
    doubt_entry = {
        'id': f"doubt_{len(DOUBTS)}",
        'question': question,
        'module': module,
        'topic': topic,
        'response': ai_response,
        'timestamp': datetime.utcnow().isoformat(),
        'helpful': None,
        'language': data.get('language', 'en')
    }
    
    DOUBTS[doubt_entry['id']] = doubt_entry
    
    return jsonify(doubt_entry), 200


@tutor_bp.route('/doubts', methods=['GET'])
def get_doubts():
    """Get all asked doubts."""
    user_id = request.args.get('user_id')
    
    return jsonify({
        'doubts': list(DOUBTS.values()),
        'total': len(DOUBTS)
    }), 200


@tutor_bp.route('/doubts/<doubt_id>/feedback', methods=['POST'])
def feedback_doubt(doubt_id):
    """Provide feedback on AI response."""
    data = request.get_json()
    doubt = DOUBTS.get(doubt_id)
    
    if not doubt:
        return jsonify({'error': 'Doubt not found'}), 404
    
    helpful = data.get('helpful')
    doubt['helpful'] = helpful
    
    if not helpful:
        doubt['feedback'] = data.get('feedback', '')
    
    return jsonify({
        'message': 'Feedback recorded',
        'doubt_id': doubt_id
    }), 200


@tutor_bp.route('/recommendations', methods=['GET'])
def get_recommendations():
    """Get personalized learning recommendations."""
    return jsonify({
        'recommendations': [
            {
                'type': 'topic',
                'title': 'Strengthen your understanding of Sequential Circuits',
                'reason': 'You scored below average in this topic'
            },
            {
                'type': 'quiz',
                'title': 'Practice Combinational Circuits Quiz',
                'reason': 'Perfect score! Try advanced level'
            },
            {
                'type': 'resource',
                'title': 'Watch: Introduction to Flip-Flops',
                'reason': 'Complements your recent quiz'
            }
        ]
    }), 200


@tutor_bp.route('/explain', methods=['POST'])
def explain_concept():
    """Get detailed explanation for a concept."""
    data = request.get_json()
    concept = data.get('concept')
    language = data.get('language', 'en')
    
    if not concept:
        return jsonify({'error': 'Concept is required'}), 400
    
    # Mock explanation
    explanation = {
        'concept': concept,
        'definition': f'Detailed definition of {concept}',
        'key_points': [
            'Point 1: Basic understanding',
            'Point 2: Application',
            'Point 3: Advanced concept'
        ],
        'examples': [
            {'title': 'Example 1', 'description': 'Basic example'},
            {'title': 'Example 2', 'description': 'Practical application'}
        ],
        'related_concepts': ['Concept A', 'Concept B', 'Concept C'],
        'visual_aids': [
            {'type': 'diagram', 'url': 'https://example.com/diagram1.png'},
            {'type': 'video', 'url': 'https://example.com/video1.mp4'}
        ]
    }
    
    return jsonify(explanation), 200
