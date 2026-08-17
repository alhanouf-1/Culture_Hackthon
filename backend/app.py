import os
from flask import Flask, send_from_directory, jsonify
from flask_cors import CORS
from routes.cities import cities_bp
from routes.culture import culture_bp
from routes.search import search_bp

FRONTEND_FOLDER = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

app = Flask(__name__, static_folder=FRONTEND_FOLDER, static_url_path='')
CORS(app)

# Register Blueprints
app.register_blueprint(cities_bp)
app.register_blueprint(culture_bp)
app.register_blueprint(search_bp)

@app.route('/')
def index():
    return send_from_directory(FRONTEND_FOLDER, 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    if os.path.exists(os.path.join(FRONTEND_FOLDER, path)):
        return send_from_directory(FRONTEND_FOLDER, path)
    return send_from_directory(FRONTEND_FOLDER, 'index.html')

@app.errorhandler(404)
def not_found(e):
    return jsonify({'status': 'error', 'message': 'المسار المطلوب غير موجود'}), 404

if __name__ == '__main__':
    print("Starting Maather Backend & Portal Server on http://127.0.0.1:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)
