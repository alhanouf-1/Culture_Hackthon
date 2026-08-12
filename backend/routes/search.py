import json
import os
from flask import Blueprint, jsonify, request

search_bp = Blueprint('search', __name__)

DATA_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'maather_data.json')

def load_data():
    with open(DATA_PATH, 'r', encoding='utf-8') as f:
        return json.load(f)

@search_bp.route('/api/search', methods=['GET'])
def search_culture():
    query = request.args.get('q', '').strip().lower()
    if not query:
        return jsonify({'status': 'success', 'results': []})
    
    data = load_data()
    results = []
    
    for city in data.get('cities', []):
        c_dict = city.get('culture', {})
        # Search city name/title
        if query in city['name'].lower() or query in city['title'].lower() or query in city['description'].lower():
            results.append({
                'type': 'city',
                'id': city['id'],
                'name': city['name'],
                'title': city['title'],
                'category': 'منطقة',
                'image': city['hero_image'],
                'city_id': city['id'],
                'city_name': city['name']
            })
            
        for cat_key, items in c_dict.items():
            for item in items:
                name_match = query in item.get('name', '').lower()
                desc_match = query in item.get('short_description', '').lower() or query in item.get('history', '').lower() or query in item.get('story', '').lower()
                cat_match = query in item.get('category', '').lower()
                
                # Check phrases if dialect
                phrase_match = False
                if 'phrases' in item:
                    for p in item['phrases']:
                        if query in p.get('word', '').lower() or query in p.get('meaning', '').lower():
                            phrase_match = True
                            break
                            
                if name_match or desc_match or cat_match or phrase_match:
                    results.append({
                        'type': 'item',
                        'id': item['id'],
                        'name': item['name'],
                        'short_description': item.get('short_description', item.get('story', '')[:100]),
                        'category': item.get('category', 'ثقافة'),
                        'image': item.get('image', city['hero_image']),
                        'city_id': city['id'],
                        'city_name': city['name'],
                        'source': item.get('source', 'مآثر')
                    })
                    
    return jsonify({'status': 'success', 'query': query, 'count': len(results), 'results': results})
