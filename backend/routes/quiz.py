"""Quiz and assessment routes for ECE Mentor AI."""

from flask import Blueprint, request, jsonify
from datetime import datetime

quiz_bp = Blueprint('quiz', __name__)

# Mock quiz database
QUIZZES = {
    'digital_electronics_basic': {
        'title': 'Digital Electronics - Basic',
        'module': 'digital_electronics',
        'questions': 10,
        'difficulty': 'Easy',
        'time_limit': 30
    }
}

QUESTIONS = {
    'q1': {
        'id': 'q1',
        'question': 'What is the output of OR gate when inputs are A=0, B=1?',
        'options': ['0', '1', '2', 'Undefined'],
        'correct_answer': '1',
        'explanation': 'OR gate output is 1 if any input is 1',
        'difficulty': 'Easy'
    },
    'q2': {
        'id': 'q2',
        'question': 'In binary, 15 in decimal is represented as?',
        'options': ['1010', '1100', '1111', '1001'],
        'correct_answer': '1111',
        'explanation': '15 = 8+4+2+1 = 2^3+2^2+2^1+2^0 = 1111 in binary',
        'difficulty': 'Easy'
    }
}


@quiz_bp.route('/quizzes', methods=['GET'])
def get_quizzes():
    """Get all available quizzes."""
    module = request.args.get('module')
    
    if module:
        filtered = {k: v for k, v in QUIZZES.items() if v['module'] == module}
        return jsonify({'quizzes': filtered, 'total': len(filtered)}), 200
    
    return jsonify({'quizzes': QUIZZES, 'total': len(QUIZZES)}), 200


@quiz_bp.route('/quizzes/<quiz_id>', methods=['GET'])
def get_quiz(quiz_id):
    """Get specific quiz details."""
    quiz = QUIZZES.get(quiz_id)
    if not quiz:
        return jsonify({'error': 'Quiz not found'}), 404
    
    return jsonify(quiz), 200


@quiz_bp.route('/quizzes/<quiz_id>/questions', methods=['GET'])
def get_quiz_questions(quiz_id):
    """Get questions for a quiz."""
    quiz = QUIZZES.get(quiz_id)
    if not quiz:
        return jsonify({'error': 'Quiz not found'}), 404
    
    # Return questions without answers
    questions = []
    for qid, question in QUESTIONS.items():
        q = question.copy()
        q.pop('correct_answer', None)
        q.pop('explanation', None)
        questions.append(q)
    
    return jsonify({'questions': questions}), 200


@quiz_bp.route('/quizzes/<quiz_id>/submit', methods=['POST'])
def submit_quiz(quiz_id):
    """Submit quiz answers and get results."""
    data = request.get_json()
    answers = data.get('answers', {})
    
    quiz = QUIZZES.get(quiz_id)
    if not quiz:
        return jsonify({'error': 'Quiz not found'}), 404
    
    correct = 0
    total = len(answers)
    results = []
    
    for qid, answer in answers.items():
        question = QUESTIONS.get(qid)
        if question:
            is_correct = answer == question['correct_answer']
            if is_correct:
                correct += 1
            
            results.append({
                'question_id': qid,
                'user_answer': answer,
                'correct_answer': question['correct_answer'],
                'is_correct': is_correct,
                'explanation': question['explanation']
            })
    
    score = (correct / total * 100) if total > 0 else 0
    
    return jsonify({
        'quiz_id': quiz_id,
        'score': score,
        'correct': correct,
        'total': total,
        'results': results,
        'timestamp': datetime.utcnow().isoformat()
    }), 200


@quiz_bp.route('/progress', methods=['GET'])
def get_progress():
    """Get user's quiz progress and statistics."""
    return jsonify({
        'total_quizzes_attempted': 5,
        'average_score': 78.5,
        'quizzes_completed': 5,
        'topics_mastered': 3,
        'weak_areas': ['Combinational Circuits'],
        'recommended_topics': ['Sequential Circuits', 'State Machines']
    }), 200
