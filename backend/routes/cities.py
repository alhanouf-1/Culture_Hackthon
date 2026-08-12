import json
import os
from flask import Blueprint, jsonify

cities_bp = Blueprint('cities', __name__)

DATA_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'maather_data.json')

def load_data():
    with open(DATA_PATH, 'r', encoding='utf-8') as f:
        return json.load(f)

@cities_bp.route('/api/cities', methods=['GET'])
def get_cities():
    data = load_data()
    summary = []
    for city in data.get('cities', []):
        summary.append({
            'id': city['id'],
            'name': city['name'],
            'name_en': city.get('name_en', city['name']),
            'english_name': city.get('english_name', city['name']),
            'title': city['title'],
            'title_en': city.get('title_en', city['title']),
            'hero_image': city['hero_image'],
            'banner_image': city['banner_image'],
            'description': city['description'],
            'description_en': city.get('description_en', city['description']),
            'word_of_place': city.get('word_of_place', {})
        })
    return jsonify({'status': 'success', 'cities': summary})

@cities_bp.route('/api/cities/<city_id>', methods=['GET'])
def get_city_detail(city_id):
    data = load_data()
    for city in data.get('cities', []):
        if city['id'] == city_id:
            return jsonify({'status': 'success', 'city': city})
    return jsonify({'status': 'error', 'message': 'المنطقة غير موجودة'}), 404
