import json
import os
import random
from flask import Blueprint, jsonify, request

culture_bp = Blueprint('culture', __name__)

DATA_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'maather_data.json')

def load_data():
    with open(DATA_PATH, 'r', encoding='utf-8') as f:
        return json.load(f)

def get_all_cultural_items():
    data = load_data()
    all_items = []
    for city in data.get('cities', []):
        c_dict = city.get('culture', {})
        for cat_key, items in c_dict.items():
            for item in items:
                item_copy = dict(item)
                item_copy['city_id'] = city['id']
                item_copy['city_name'] = city['name']
                item_copy['city_name_en'] = city.get('name_en', city['name'])
                all_items.append(item_copy)
    return all_items

@culture_bp.route('/api/culture', methods=['GET'])
def get_all_culture():
    category = request.args.get('category')
    city_id = request.args.get('city_id')
    items = get_all_cultural_items()
    
    if city_id:
        items = [i for i in items if i['city_id'] == city_id]
    if category:
        items = [i for i in items if i.get('category') == category]
        
    return jsonify({'status': 'success', 'count': len(items), 'items': items})

@culture_bp.route('/api/culture/<item_id>', methods=['GET'])
def get_culture_item(item_id):
    items = get_all_cultural_items()
    for item in items:
        if item['id'] == item_id:
            return jsonify({'status': 'success', 'item': item})
    return jsonify({'status': 'error', 'message': 'العنصر غير موجود'}), 404

@culture_bp.route('/api/effect-of-the-day', methods=['GET'])
def get_effect_of_the_day():
    items = get_all_cultural_items()
    if not items:
        return jsonify({'status': 'error', 'message': 'لا توجد بيانات'}), 404
    
    selected = random.choice(items)
    return jsonify({
        'status': 'success',
        'title': 'أثر اليوم ✦',
        'item': selected
    })

@culture_bp.route('/api/games/questions', methods=['GET'])
def get_game_questions():
    game_id = request.args.get('game_id', 'guess_dish')
    items = get_all_cultural_items()
    
    questions = []
    
    if game_id == 'guess_dish':
        dishes = [i for i in items if i.get('category') == 'مذاقها' and i.get('image')]
        for d in dishes:
            questions.append({
                'id': f"q_dish_{d['id']}",
                'destination': d['city_id'],
                'category': 'food',
                'image': d['image'],
                'image_alt': d.get('image_alt', d['name']),
                'image_alt_en': d.get('image_alt_en', d.get('name_en', d['name'])),
                'question_ar': f"ما اسم هذا الطبق الوطني الأصيل في موروث منطقة {d['city_name']}؟",
                'question_en': f"What is the name of this traditional dish from {d['city_name_en']}?",
                'item_name_ar': d['name'],
                'item_name_en': d.get('name_en', d['name']),
                'options_ar': [d['name'], "الجريش النجدي", "السليق الحجازي"] if d['id'] != 'jareesh' else ["الجريش النجدي", "المقشوش الحائلي", "الحنيث العسيري"],
                'options_en': [d.get('name_en', d['name']), "Najdi Jareesh", "Hejazi Saleeg"] if d['id'] != 'jareesh' else ["Najdi Jareesh", "Haili Maqshoosh", "Asiri Haneeth"],
                'correct': 0,
                'trivia_ar': f"{d.get('short_description', '')} — المصدر: {d.get('source', 'هيئة التراث')}",
                'trivia_en': f"{d.get('short_description_en', '')} — Source: {d.get('source_en', 'Heritage Commission')}",
                'source_ar': d.get('source', 'هيئة التراث'),
                'source_en': d.get('source_en', 'Heritage Commission'),
                'verified': True
            })
            
    elif game_id == 'listen_phrase':
        data = load_data()
        for city in data.get('cities', []):
            w = city.get('word_of_place', {})
            if w.get('phrase'):
                questions.append({
                    'id': f"q_phrase_{city['id']}",
                    'destination': city['id'],
                    'category': 'dialect',
                    'phrase_ar': w['phrase'],
                    'phrase_en': w.get('phrase_en', w['phrase']),
                    'question_ar': f"ما المعنى الفصيح للعبارة المحلية في {city['name']}: \"{w['phrase']}\"؟",
                    'question_en': f"What is the MSA meaning of the expression in {city.get('name_en', city['name'])}: \"{w.get('phrase_en', w['phrase'])}\"?",
                    'options_ar': [w.get('meaning_msa', ''), "التريث والانتظار", "السؤال عن الطقس"],
                    'options_en': [w.get('meaning_msa_en', w.get('meaning_en', '')), "Waiting patiently", "Asking about weather"],
                    'correct': 0,
                    'trivia_ar': f"{w.get('cultural_explanation', '')} — المصدر: {w.get('source', 'هيئة التراث')}",
                    'trivia_en': f"{w.get('cultural_explanation_en', '')} — Source: {w.get('source_en', 'Heritage Commission')}",
                    'source_ar': w.get('source', 'هيئة التراث'),
                    'source_en': w.get('source_en', 'Heritage Commission'),
                    'verified': True
                })
                
    elif game_id == 'which_region':
        heritage_items = [i for i in items if i.get('category') in ['تراثها', 'حرفها', 'فنونها'] and i.get('image')]
        for h in heritage_items:
            city_id = h['city_id']
            cities_ar = ["حائل", "الرياض", "جدة", "العلا", "عسير"]
            cities_en = ["Hail", "Riyadh", "Jeddah", "AlUla", "Asir"]
            
            correct_city_ar = h['city_name']
            correct_city_en = h['city_name_en']
            
            distractors_ar = [c for c in cities_ar if c != correct_city_ar][:2]
            distractors_en = [c for c in cities_en if c != correct_city_en][:2]
            
            questions.append({
                'id': f"q_region_{h['id']}",
                'destination': h['city_id'],
                'category': h['category'],
                'image': h['image'],
                'image_alt': h.get('image_alt', h['name']),
                'image_alt_en': h.get('image_alt_en', h.get('name_en', h['name'])),
                'question_ar': f"من أي منطقة سعودية ينتمي هذا المعنصر التراثي: \"{h['name']}\"؟",
                'question_en': f"To which Saudi region does this asset belong: \"{h.get('name_en', h['name'])}\"?",
                'item_name_ar': h['name'],
                'item_name_en': h.get('name_en', h['name']),
                'options_ar': [correct_city_ar] + distractors_ar,
                'options_en': [correct_city_en] + distractors_en,
                'correct': 0,
                'trivia_ar': f"{h.get('short_description', '')} — المصدر: {h.get('source', 'هيئة التراث')}",
                'trivia_en': f"{h.get('short_description_en', '')} — Source: {h.get('source_en', 'Heritage Commission')}",
                'source_ar': h.get('source', 'هيئة التراث'),
                'source_en': h.get('source_en', 'Heritage Commission'),
                'verified': True
            })
            
    elif game_id == 'match_it':
        craft_items = [i for i in items if i.get('image')]
        for c in craft_items:
            questions.append({
                'id': f"q_match_{c['id']}",
                'destination': c['city_id'],
                'category': c['category'],
                'image': c['image'],
                'image_alt': c.get('image_alt', c['name']),
                'image_alt_en': c.get('image_alt_en', c.get('name_en', c['name'])),
                'question_ar': f"طابق العنصر التراثي التالي بمنطقته وتراثه: \"{c['name']}\"",
                'question_en': f"Match the heritage asset with its provenance: \"{c.get('name_en', c['name'])}\"",
                'item_name_ar': c['name'],
                'item_name_en': c.get('name_en', c['name']),
                'options_ar': [f"{c['city_name']} ({c['category']})", "الرياض (نجد)", "جدة (الحجاز)"] if c['city_id'] != 'riyadh' else [f"{c['city_name']} ({c['category']})", "حائل (الشمال)", "عسير (الجنوب)"],
                'options_en': [f"{c['city_name_en']} ({c.get('category_en', c['category'])})", "Riyadh (Najd)", "Jeddah (Hijaz)"] if c['city_id'] != 'riyadh' else [f"{c['city_name_en']} ({c.get('category_en', c['category'])})", "Hail (North)", "Asir (South)"],
                'correct': 0,
                'trivia_ar': f"{c.get('short_description', '')} — المصدر: {c.get('source', 'هيئة التراث')}",
                'trivia_en': f"{c.get('short_description_en', '')} — Source: {c.get('source_en', 'Heritage Commission')}",
                'source_ar': c.get('source', 'هيئة التراث'),
                'source_en': c.get('source_en', 'Heritage Commission'),
                'verified': True
            })

    return jsonify({'status': 'success', 'game_id': game_id, 'count': len(questions), 'questions': questions})
