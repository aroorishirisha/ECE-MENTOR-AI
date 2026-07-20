"""Authentication routes for ECE Mentor AI."""

from flask import Blueprint, request, jsonify
from functools import wraps
import jwt
import os
from datetime import datetime, timedelta

auth_bp = Blueprint('auth', __name__)

# Mock user database (replace with actual DB)
USERS = {}


def token_required(f):
    """Decorator to verify JWT tokens."""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'error': 'Token is missing'}), 401
        
        try:
            token = token.split(' ')[1]
            data = jwt.decode(token, os.getenv('JWT_SECRET', 'secret'), algorithms=['HS256'])
            current_user = data['user_id']
        except:
            return jsonify({'error': 'Invalid token'}), 401
        
        return f(current_user, *args, **kwargs)
    
    return decorated


@auth_bp.route('/register', methods=['POST'])
def register():
    """User registration endpoint."""
    data = request.get_json()
    
    if not data or not data.get('email') or not data.get('password'):
        return jsonify({'error': 'Missing required fields'}), 400
    
    if data['email'] in USERS:
        return jsonify({'error': 'Email already exists'}), 409
    
    USERS[data['email']] = {
        'password': data['password'],
        'name': data.get('name', ''),
        'created_at': datetime.utcnow()
    }
    
    return jsonify({
        'message': 'User registered successfully',
        'user': {'email': data['email'], 'name': data.get('name', '')}
    }), 201


@auth_bp.route('/login', methods=['POST'])
def login():
    """User login endpoint."""
    data = request.get_json()
    
    if not data or not data.get('email') or not data.get('password'):
        return jsonify({'error': 'Missing credentials'}), 400
    
    user = USERS.get(data['email'])
    if not user or user['password'] != data['password']:
        return jsonify({'error': 'Invalid credentials'}), 401
    
    token = jwt.encode({
        'user_id': data['email'],
        'exp': datetime.utcnow() + timedelta(hours=24)
    }, os.getenv('JWT_SECRET', 'secret'), algorithm='HS256')
    
    return jsonify({
        'message': 'Login successful',
        'token': token,
        'user': {'email': data['email'], 'name': user.get('name', '')}
    }), 200


@auth_bp.route('/profile', methods=['GET'])
@token_required
def get_profile(current_user):
    """Get user profile."""
    user = USERS.get(current_user)
    if not user:
        return jsonify({'error': 'User not found'}), 404
    
    return jsonify({
        'email': current_user,
        'name': user.get('name', ''),
        'created_at': user['created_at'].isoformat()
    }), 200


@auth_bp.route('/logout', methods=['POST'])
@token_required
def logout(current_user):
    """User logout endpoint."""
    return jsonify({'message': 'Logout successful'}), 200
