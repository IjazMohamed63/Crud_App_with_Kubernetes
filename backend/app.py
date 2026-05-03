"""
User Management REST API Backend
Built with Flask, MongoDB, and SocketIO

This backend provides REST API endpoints for CRUD operations on users and todos,
secured with JWT Authentication, and broadcasts events via WebSockets.
"""

from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
from flask_socketio import SocketIO, emit
from pymongo import MongoClient
from bson.objectid import ObjectId
import os
from datetime import datetime, timedelta
import jwt
import bcrypt
from functools import wraps

# Initialize Flask application
app = Flask(__name__)

# Enable CORS for HTTP and SocketIO
CORS(app)
socketio = SocketIO(app, cors_allowed_origins="*", async_mode='eventlet')

# App Configuration
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'super-secret-key-change-in-production')

# MongoDB connection configuration
MONGO_URL = os.getenv('MONGO_URL', 'mongodb://mongodb-service:27017/')
MONGO_DB = os.getenv('MONGO_DB', 'crud_db')

try:
    client = MongoClient(MONGO_URL)
    db = client[MONGO_DB]
    users_collection = db['users']
    todos_collection = db['todos']
    print(f"✓ Connected to MongoDB at {MONGO_URL}")
except Exception as e:
    print(f"✗ Failed to connect to MongoDB: {e}")
    users_collection = None
    todos_collection = None


# ============================================================================
# TOKEN DECORATOR
# ============================================================================
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        if 'Authorization' in request.headers:
            auth_header = request.headers['Authorization']
            if auth_header.startswith('Bearer '):
                token = auth_header.split(" ")[1]
        
        if not token:
            return jsonify({'success': False, 'error': 'Token is missing!'}), 401
            
        try:
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=["HS256"])
            current_user = users_collection.find_one({'_id': ObjectId(data['user_id'])})
            if not current_user:
                return jsonify({'success': False, 'error': 'User not found!'}), 401
        except Exception as e:
            return jsonify({'success': False, 'error': 'Token is invalid!'}), 401
            
        return f(current_user, *args, **kwargs)
    return decorated


# ============================================================================
# HEALTH CHECK ENDPOINT
# ============================================================================
@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy'}), 200


# ============================================================================
# AUTHENTICATION ENDPOINTS
# ============================================================================
@app.route('/auth/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        if not data or not data.get('name') or not data.get('email') or not data.get('password'):
            return jsonify({'success': False, 'error': 'Name, email, and password are required'}), 400
            
        if users_collection.find_one({'email': data.get('email')}):
            return jsonify({'success': False, 'error': 'Email already exists'}), 400
            
        hashed_password = bcrypt.hashpw(data.get('password').encode('utf-8'), bcrypt.gensalt())
        
        new_user = {
            'name': data.get('name'),
            'email': data.get('email'),
            'password_hash': hashed_password,
            'created_at': datetime.utcnow().isoformat(),
            'updated_at': datetime.utcnow().isoformat()
        }
        
        result = users_collection.insert_one(new_user)
        return jsonify({'success': True, 'message': 'User registered successfully'}), 201
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/auth/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        if not data or not data.get('email') or not data.get('password'):
            return jsonify({'success': False, 'error': 'Email and password are required'}), 400
            
        user = users_collection.find_one({'email': data.get('email')})
        if not user or not bcrypt.checkpw(data.get('password').encode('utf-8'), user['password_hash']):
            return jsonify({'success': False, 'error': 'Invalid credentials'}), 401
            
        token = jwt.encode({
            'user_id': str(user['_id']),
            'exp': datetime.utcnow() + timedelta(hours=24)
        }, app.config['SECRET_KEY'], algorithm="HS256")
        
        return jsonify({
            'success': True, 
            'token': token,
            'user': {
                'id': str(user['_id']),
                'name': user['name'],
                'email': user['email']
            }
        }), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


# ============================================================================
# ANALYTICS ENDPOINT
# ============================================================================
@app.route('/stats', methods=['GET'])
@token_required
def get_stats(current_user):
    try:
        total_users = users_collection.count_documents({})
        
        # We fetch stats globally for the dashboard demonstration,
        # but in a real app you might scope this to the current_user's company/org.
        total_todos = todos_collection.count_documents({})
        completed_todos = todos_collection.count_documents({'completed': True})
        
        return jsonify({
            'success': True,
            'total_users': total_users,
            'total_todos': total_todos,
            'completed_todos': completed_todos
        }), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


# ============================================================================
# USER MANAGEMENT ENDPOINTS
# ============================================================================
@app.route('/users', methods=['GET'])
@token_required
def get_users(current_user):
    try:
        users = list(users_collection.find({}, {'password_hash': 0}))
        for user in users:
            user['_id'] = str(user['_id'])
        return jsonify({'success': True, 'users': users}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/users', methods=['POST'])
@token_required
def create_user(current_user):
    try:
        data = request.get_json()
        if not data or not data.get('name') or not data.get('email'):
            return jsonify({'success': False, 'error': 'Name and email are required'}), 400
        
        new_user = {
            'name': data.get('name'),
            'email': data.get('email'),
            'password_hash': bcrypt.hashpw('default123'.encode('utf-8'), bcrypt.gensalt()), # Default
            'created_at': datetime.utcnow().isoformat(),
            'updated_at': datetime.utcnow().isoformat()
        }
        
        result = users_collection.insert_one(new_user)
        new_user['_id'] = str(result.inserted_id)
        del new_user['password_hash']
        
        # Broadcast the new user via Socket.IO
        socketio.emit('user_added', new_user)
        
        return jsonify({'success': True, 'user': new_user}), 201
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/users/<user_id>', methods=['PUT'])
@token_required
def update_user(current_user, user_id):
    try:
        data = request.get_json()
        if not data or not data.get('name') or not data.get('email'):
            return jsonify({'success': False, 'error': 'Name and email are required'}), 400
            
        try:
            object_id = ObjectId(user_id)
        except:
            return jsonify({'success': False, 'error': 'Invalid user ID'}), 400
            
        update_data = {
            'name': data.get('name'),
            'email': data.get('email'),
            'updated_at': datetime.utcnow().isoformat()
        }
        
        result = users_collection.find_one_and_update(
            {'_id': object_id},
            {'$set': update_data},
            return_document=True,
            projection={'password_hash': 0}
        )
        
        if not result:
            return jsonify({'success': False, 'error': 'User not found'}), 404
            
        result['_id'] = str(result['_id'])
        
        # Broadcast the updated user via Socket.IO
        socketio.emit('user_updated', result)
        
        return jsonify({'success': True, 'user': result}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/users/<user_id>', methods=['DELETE'])
@token_required
def delete_user(current_user, user_id):
    try:
        try:
            object_id = ObjectId(user_id)
        except:
            return jsonify({'success': False, 'error': 'Invalid user ID'}), 400
            
        result = users_collection.delete_one({'_id': object_id})
        if result.deleted_count == 0:
            return jsonify({'success': False, 'error': 'User not found'}), 404
            
        # Broadcast the deleted user via Socket.IO
        socketio.emit('user_deleted', {'id': user_id})
        
        return jsonify({'success': True, 'message': 'User deleted successfully'}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


# ============================================================================
# TODOS ENDPOINTS
# ============================================================================
@app.route('/todos', methods=['GET'])
@token_required
def get_todos(current_user):
    try:
        # For demonstration purposes of WebSockets across browsers, we will allow fetching all todos.
        # In a strict multi-tenant app, you'd filter: {'user_id': str(current_user['_id'])}
        todos = list(todos_collection.find({}))
        for todo in todos:
            todo['_id'] = str(todo['_id'])
        return jsonify({'success': True, 'todos': todos}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/todos', methods=['POST'])
@token_required
def create_todo(current_user):
    try:
        data = request.get_json()
        if not data or not data.get('title'):
            return jsonify({'success': False, 'error': 'Title is required'}), 400
        
        new_todo = {
            'title': data.get('title'),
            'description': data.get('description', ''),
            'completed': data.get('completed', False),
            'user_id': str(current_user['_id']), # Link todo to creator
            'created_at': datetime.utcnow().isoformat(),
            'updated_at': datetime.utcnow().isoformat()
        }
        
        result = todos_collection.insert_one(new_todo)
        new_todo['_id'] = str(result.inserted_id)
        
        # Broadcast the new todo via Socket.IO
        socketio.emit('todo_added', new_todo)
        
        return jsonify({'success': True, 'todo': new_todo}), 201
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/todos/<todo_id>', methods=['PUT'])
@token_required
def update_todo(current_user, todo_id):
    try:
        data = request.get_json()
        if not data or not data.get('title'):
            return jsonify({'success': False, 'error': 'Title is required'}), 400
        
        try:
            object_id = ObjectId(todo_id)
        except:
            return jsonify({'success': False, 'error': 'Invalid todo ID'}), 400
        
        update_data = {
            'title': data.get('title'),
            'description': data.get('description', ''),
            'completed': data.get('completed', False),
            'updated_at': datetime.utcnow().isoformat()
        }
        
        # Update todo
        result = todos_collection.find_one_and_update(
            {'_id': object_id},
            {'$set': update_data},
            return_document=True
        )
        
        if not result:
            return jsonify({'success': False, 'error': 'Todo not found'}), 404
            
        result['_id'] = str(result['_id'])
        
        # Broadcast the updated todo via Socket.IO
        socketio.emit('todo_updated', result)
        
        return jsonify({'success': True, 'todo': result}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/todos/<todo_id>', methods=['DELETE'])
@token_required
def delete_todo(current_user, todo_id):
    try:
        try:
            object_id = ObjectId(todo_id)
        except:
            return jsonify({'success': False, 'error': 'Invalid todo ID'}), 400
            
        result = todos_collection.delete_one({'_id': object_id})
        if result.deleted_count == 0:
            return jsonify({'success': False, 'error': 'Todo not found'}), 404
            
        # Broadcast the deleted todo via Socket.IO
        socketio.emit('todo_deleted', {'id': todo_id})
        
        return jsonify({'success': True, 'message': 'Todo deleted successfully'}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


# ============================================================================
# ERROR HANDLERS
# ============================================================================
@app.errorhandler(404)
def not_found(error):
    return jsonify({'success': False, 'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'success': False, 'error': 'Internal server error'}), 500


# ============================================================================
# MAIN APPLICATION ENTRY POINT
# ============================================================================
if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    # Use socketio.run instead of app.run
    socketio.run(app, host='0.0.0.0', port=port, debug=False)
