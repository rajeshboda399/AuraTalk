from flask import Flask, request, jsonify
from flask_cors import CORS
import random
import uuid
from datetime import datetime
import os
from dotenv import load_dotenv

# --- Mock-Only Configuration ---

app = Flask(__name__)
CORS(app)

SUPABASE_URL = "https://0ec90b57d6e95fcbda19832f.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJib2x0IiwicmVmIjoiMGVjOTBiNTdkNmU5NWZjYmRhMTk4MzJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4ODE1NzQsImV4cCI6MTc1ODg4MTU3NH0.9I8-U0x86Ak8t2DGaIk0HfvTSLsAyzdnz-Nw00mMkKw"

TUTOR_MOODS = {
    "Quick Hack": "Quick and concise answer:",
    "Deep Dive": "Detailed exploration starts here:",
    "Chill Buddy": "No worries, here's the simple answer:"
}

AVATARS = [
    "🤖", "🦊", "🐼", "🦉", "🐱", "🦄", "🐉", "🦁"
]

MEME_TEMPLATES = [
    "When you finally understand {topic}: *mind blown*",
    "Me before learning {topic} vs Me after",
    "Nobody:\nAbsolutely nobody:\nMe at 3am: *studying {topic}*",
    "{topic} isn't real, it can't hurt you.\n{topic}:",
    "I'm something of a {topic} expert myself",
]

BASE64_IMAGE_FALLBACK = "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw=="

# 🛠️ ADVANCED MOCK LOGIC FOR CHAT: RESPONSIVE TO ANY QUESTION
def get_mock_ai_response(message: str, mood: str, goal: str = "your learning goal"):
    mood_intro = TUTOR_MOODS.get(mood, "Quick and concise answer:")
    message_lower = message.lower()

    # 1. Self-Introduction Mock (Handles "who are you")
    if "who are you" in message_lower or "how can you help" in message_lower:
        return (
            f"{mood_intro} I am YoLearn, your AI Companion Tutor! My goal is to help you master **{goal}**.\n\n"
            f"I can assist by: 1. Explaining complex topics clearly. 2. Generating flashcards for practice. 3. Motivating you with XP and memes. Ask me anything!"
        )

    # 2. Motivation Mock (Handles "motivate me")
    if "motivate" in message_lower or "exams" in message_lower or "read" in message_lower:
        if mood == "Quick Hack":
            return f"{mood_intro} The key is momentum! Set a timer for 25 minutes, eliminate all distractions, and tackle the hardest {goal} task first. You will earn XP for this session!"
        elif mood == "Deep Dive":
            return f"{mood_intro} To maintain focus, reflect on *why* you chose **{goal}**. Visualize the career/success that awaits. Structure your study time into 90-minute blocks, followed by a 15-minute break. Knowledge is power!"
        else: # Chill Buddy
            return f"{mood_intro} Take a deep breath! Just start with one small chapter or one flashcard. You've got this. Every minute you study {goal} is a minute closer to your goal! 👍"

    # 3. Roadmap/Plan Mock
    if "roadmap" in message_lower or "plan" in message_lower or "steps" in message_lower:
        return (
            f"{mood_intro} The roadmap for {goal} is clear: 1. **Foundations:** Master the basics. 2. **Application:** Work on small projects. 3. **Review:** Test yourself with flashcards. Focus on one step at a time."
        )

    # 4. Story/Casual Mock
    if "story" in message_lower or "tell me about" in message_lower:
        return f"{mood_intro} Here's a quick learning story: Once upon a time, a programmer fixed a bug on their first try and earned 50 XP! Now, let's look at the topic you mentioned: '{message}'."

    # 5. Generic Fallback
    return f"{mood_intro} I'm processing your request about '{message}'. The essence of that concept is simple: it breaks down into three core components. (Running in Mock Mode)"

# 🛠️ ADVANCED MOCK LOGIC FOR FLASHCARDS
def get_mock_flashcards(topic: str, count: int):
    flashcards = []
    for i in range(count):
        flashcard = {
            "id": str(uuid.uuid4()),
            "question": f"What is the key concept #{i+1} in {topic}?",
            "answer": f"This is a mock answer explaining concept #{i+1} of {topic}. The real AI would generate specific, relevant content here.",
            "difficulty": random.choice(['easy', 'medium', 'hard']),
            "created_at": datetime.now().isoformat()
        }
        flashcards.append(flashcard)
    return flashcards

# --- REST OF THE FLASK APP (Unchanged but using the new functions) ---

@app.route('/')
def home():
    return jsonify({"message": "YoLearn API is running!", "version": "1.0"})

@app.route('/api/auth/mock-login', methods=['POST'])
def mock_login():
    data = request.json
    provider = data.get('provider', 'Discord')
    username = data.get('username', f'user_{random.randint(1000, 9999)}')

    user = {
        "id": str(uuid.uuid4()),
        "username": username,
        "email": f"{username}@{provider.lower()}.com",
        "auth_provider": provider,
        "avatar_url": random.choice(AVATARS),
        "goal": "",
        "xp": 0,
        "streak": 0,
        "tutor_mood": "Quick Hack",
        "created_at": datetime.now().isoformat()
    }

    return jsonify({"success": True, "user": user, "token": f"mock_token_{user['id']}"})

@app.route('/api/users', methods=['POST'])
def create_user():
    data = request.json
    user = {
        "id": data.get('id', str(uuid.uuid4())),
        "username": data.get('username'),
        "email": data.get('email'),
        "auth_provider": data.get('auth_provider', 'Discord'),
        "avatar_url": data.get('avatar_url', random.choice(AVATARS)),
        "goal": data.get('goal', ''),
        "xp": 0,
        "streak": 0,
        "tutor_mood": "Quick Hack",
        "created_at": datetime.now().isoformat()
    }

    return jsonify({"success": True, "user": user})

@app.route('/api/users/<user_id>', methods=['GET'])
def get_user(user_id):
    user = {
        "id": user_id,
        "username": f"user_{random.randint(1000, 9999)}",
        "email": "user@example.com",
        "auth_provider": "Discord",
        "avatar_url": random.choice(AVATARS),
        "goal": "Master Python Programming", # Default mock goal
        "xp": random.randint(100, 1000),
        "streak": random.randint(1, 30),
        "tutor_mood": "Quick Hack",
        "last_active": datetime.now().isoformat()
    }

    return jsonify({"success": True, "user": user})

@app.route('/api/users/<user_id>', methods=['PATCH'])
def update_user(user_id):
    data = request.json

    updated_user = {
        "id": user_id,
        "tutor_mood": data.get('tutor_mood'),
        "goal": data.get('goal'),
        "xp": data.get('xp'),
        "streak": data.get('streak'),
        "avatar_url": data.get('avatar_url')
    }

    return jsonify({"success": True, "user": updated_user})

@app.route('/api/tutor/chat', methods=['POST'])
def tutor_chat():
    data = request.json
    message = data.get('message', '')
    mood = data.get('mood', 'Quick Hack')
    # Since the user data on the frontend is loaded from a mock API (user.goal is hardcoded in frontend mock)
    # We will use a general mock goal for the response customization
    mock_goal = "your current learning goal"

    # 🟢 Get the dynamic response
    ai_response_text = get_mock_ai_response(message, mood, mock_goal)

    response = {
        "message": ai_response_text,
        "xp_earned": random.randint(5, 20),
        "tip": "Pro tip: Practice makes perfect! Try building something with this concept."
    }

    return jsonify({"success": True, "response": response})

@app.route('/api/flashcards/generate', methods=['POST'])
def generate_flashcards():
    data = request.json
    # 🟢 Use the topic passed by the frontend
    topic = data.get('topic', 'Programming')
    count = data.get('count', 5)

    flashcards = get_mock_flashcards(topic, count)

    return jsonify({"success": True, "flashcards": flashcards, "xp_earned": count * 5})

@app.route('/api/memes/generate', methods=['POST'])
def generate_meme():
    data = request.json
    topic = data.get('topic', 'coding')

    meme_text = random.choice(MEME_TEMPLATES).format(topic=topic)

    meme = {
        "id": str(uuid.uuid4()),
        "text": meme_text,
        "image_url": BASE64_IMAGE_FALLBACK,
        "shares": 0,
        "created_at": datetime.now().isoformat()
    }

    return jsonify({"success": True, "meme": meme})

@app.route('/api/memes/<meme_id>/share', methods=['POST'])
def share_meme(meme_id):
    return jsonify({"success": True, "shares": random.randint(10, 100)})

@app.route('/api/squads', methods=['GET'])
def get_squads():
    squads = []
    for i in range(5):
        squad = {
            "id": str(uuid.uuid4()),
            "name": f"Squad {['Alpha', 'Beta', 'Gamma', 'Delta', 'Omega'][i]}",
            "description": f"A group of learners mastering {['Python', 'JavaScript', 'React', 'AI/ML', 'Web3'][i]}",
            "member_count": random.randint(5, 50),
            "total_xp": random.randint(1000, 10000),
            "created_at": datetime.now().isoformat()
        }
        squads.append(squad)

    return jsonify({"success": True, "squads": squads})

@app.route('/api/squads', methods=['POST'])
def create_squad():
    data = request.json

    squad = {
        "id": str(uuid.uuid4()),
        "name": data.get('name'),
        "description": data.get('description', ''),
        "created_by": data.get('user_id'),
        "member_count": 1,
        "total_xp": 0,
        "created_at": datetime.now().isoformat()
    }

    return jsonify({"success": True, "squad": squad})

@app.route('/api/squads/<squad_id>/join', methods=['POST'])
def join_squad(squad_id):
    data = request.json
    user_id = data.get('user_id')

    membership = {
        "id": str(uuid.uuid4()),
        "squad_id": squad_id,
        "user_id": user_id,
        "joined_at": datetime.now().isoformat()
    }

    return jsonify({"success": True, "membership": membership})

@app.route('/api/squads/<squad_id>/leaderboard', methods=['GET'])
def squad_leaderboard(squad_id):
    leaderboard = []
    for i in range(10):
        entry = {
            "rank": i + 1,
            "username": f"user_{random.randint(1000, 9999)}",
            "avatar_url": random.choice(AVATARS),
            "xp": random.randint(100, 5000),
            "streak": random.randint(1, 50)
        }
        leaderboard.append(entry)

    leaderboard.sort(key=lambda x: x['xp'], reverse=True)

    for i, entry in enumerate(leaderboard):
        entry['rank'] = i + 1

    return jsonify({"success": True, "leaderboard": leaderboard})

@app.route('/api/leaderboard/global', methods=['GET'])
def global_leaderboard():
    leaderboard = []
    for i in range(20):
        entry = {
            "rank": i + 1,
            "username": f"user_{random.randint(1000, 9999)}",
            "avatar_url": random.choice(AVATARS),
            "xp": random.randint(500, 10000),
            "streak": random.randint(5, 100)
        }
        leaderboard.append(entry)

    leaderboard.sort(key=lambda x: x['xp'], reverse=True)

    for i, entry in enumerate(leaderboard):
        entry['rank'] = i + 1

    return jsonify({"success": True, "leaderboard": leaderboard})

if __name__ == '__main__':
    app.run(debug=True, port=5000, host='0.0.0.0')