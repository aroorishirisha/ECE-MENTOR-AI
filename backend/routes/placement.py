"""Placement preparation routes for ECE Mentor AI."""

from flask import Blueprint, request, jsonify

placement_bp = Blueprint('placement', __name__)

# Mock placement data
PLACEMENT_RESOURCES = {
    'technical_interview': {
        'title': 'Technical Interview Preparation',
        'description': 'Master technical concepts for interviews',
        'modules': [
            'Digital Electronics Interview Questions',
            'Analog Electronics Interview Questions',
            'Electromagnetics Interview Questions',
            'Signal Processing Interview Questions'
        ]
    },
    'aptitude': {
        'title': 'Aptitude & Reasoning',
        'description': 'Improve quantitative and logical reasoning',
        'modules': [
            'Number Systems',
            'Logical Reasoning',
            'Data Interpretation',
            'Quantitative Aptitude'
        ]
    },
    'viva': {
        'title': 'Viva Preparation',
        'description': 'Prepare for oral examinations',
        'modules': [
            'Communication Skills',
            'Technical Depth',
            'Project Discussion',
            'Confidence Building'
        ]
    }
}

QUESTION_BANK = [
    {
        'id': 'pq1',
        'category': 'technical_interview',
        'question': 'Explain the difference between synchronous and asynchronous circuits',
        'difficulty': 'Intermediate',
        'answer': 'Synchronous circuits use clock signal...'
    },
    {
        'id': 'pq2',
        'category': 'aptitude',
        'question': 'If a = 2 and b = 3, find a^b - b^a',
        'difficulty': 'Easy',
        'answer': '2^3 - 3^2 = 8 - 9 = -1'
    }
]


@placement_bp.route('/resources', methods=['GET'])
def get_resources():
    """Get placement preparation resources."""
    category = request.args.get('category')
    
    if category:
        resource = PLACEMENT_RESOURCES.get(category)
        if not resource:
            return jsonify({'error': 'Resource not found'}), 404
        return jsonify(resource), 200
    
    return jsonify({'resources': PLACEMENT_RESOURCES}), 200


@placement_bp.route('/interview-questions', methods=['GET'])
def get_interview_questions():
    """Get interview questions."""
    difficulty = request.args.get('difficulty')
    category = request.args.get('category')
    
    questions = QUESTION_BANK.copy()
    
    if difficulty:
        questions = [q for q in questions if q['difficulty'] == difficulty]
    
    if category:
        questions = [q for q in questions if q['category'] == category]
    
    return jsonify({
        'questions': questions,
        'total': len(questions)
    }), 200


@placement_bp.route('/mock-interview', methods=['POST'])
def start_mock_interview():
    """Start a mock interview session."""
    data = request.get_json()
    
    interview = {
        'session_id': 'mock_interview_1',
        'duration': data.get('duration', 60),  # minutes
        'difficulty': data.get('difficulty', 'Intermediate'),
        'category': data.get('category', 'technical_interview'),
        'questions': [
            {'id': 'q1', 'question': 'First question', 'type': 'subjective'},
            {'id': 'q2', 'question': 'Second question', 'type': 'subjective'}
        ],
        'start_time': None
    }
    
    return jsonify(interview), 201


@placement_bp.route('/mock-interview/<session_id>/submit', methods=['POST'])
def submit_mock_interview(session_id):
    """Submit mock interview answers."""
    data = request.get_json()
    answers = data.get('answers', [])
    
    # Mock evaluation
    evaluation = {
        'session_id': session_id,
        'score': 72,
        'total_marks': 100,
        'feedback': {
            'strengths': ['Good technical knowledge', 'Clear communication'],
            'improvements': ['Manage time better', 'Provide more examples']
        },
        'question_reviews': [
            {'question_id': 'q1', 'marks': 8, 'feedback': 'Good answer'},
            {'question_id': 'q2', 'marks': 7, 'feedback': 'Could be better'}
        ]
    }
    
    return jsonify(evaluation), 200


@placement_bp.route('/companies', methods=['GET'])
def get_company_info():
    """Get information about companies recruiting."""
    companies = [
        {
            'name': 'Tech Corp',
            'positions': ['Embedded Systems Engineer', 'Signal Processing Engineer'],
            'packages': '12-15 LPA',
            'cutoff': 7.0,
            'interview_rounds': 3
        },
        {
            'name': 'Electronics Inc',
            'positions': ['PCB Designer', 'Firmware Engineer'],
            'packages': '10-12 LPA',
            'cutoff': 6.5,
            'interview_rounds': 2
        }
    ]
    
    return jsonify({'companies': companies}), 200
