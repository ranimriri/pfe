"""
AI-Assisted Skin Analysis Module

Uses rule-based logic with image analysis (Pillow) to simulate
AI skin analysis. Analyzes brightness, color distribution, and
texture patterns to provide skin type and condition assessment.
"""
from PIL import Image
import io
import math


def analyze_skin(image_file):
    """
    Analyze a skin image and return assessment results.
    
    Returns dict with:
    - skin_type: string classification
    - skin_score: 0-100 skin health score
    - conditions: list of detected conditions
    - recommendations: list of recommended treatments
    """
    try:
        img = Image.open(image_file)
        img = img.convert('RGB')
        img_small = img.resize((200, 200))
        
        pixels = list(img_small.getdata())
        
        # Calculate average color values
        avg_r = sum(p[0] for p in pixels) / len(pixels)
        avg_g = sum(p[1] for p in pixels) / len(pixels)
        avg_b = sum(p[2] for p in pixels) / len(pixels)
        
        # Calculate brightness
        brightness = (avg_r + avg_g + avg_b) / 3
        
        # Calculate color variance (texture indicator)
        variance = sum(
            (p[0] - avg_r) ** 2 + (p[1] - avg_g) ** 2 + (p[2] - avg_b) ** 2
            for p in pixels
        ) / len(pixels)
        std_dev = math.sqrt(variance)
        
        # Calculate redness ratio
        redness = avg_r / max(avg_g, 1) if avg_g > 0 else 1
        
        # Determine skin type based on brightness
        if brightness > 180:
            skin_type = "Fair / Light"
        elif brightness > 140:
            skin_type = "Medium / Olive"
        elif brightness > 100:
            skin_type = "Tan"
        else:
            skin_type = "Dark / Deep"
        
        # Detect conditions based on analysis
        conditions = []
        recommendations = []
        skin_score = 85  # Base score
        
        # High redness → potential irritation or rosacea
        if redness > 1.3:
            conditions.append({
                'name': 'Redness Detected',
                'severity': 'moderate' if redness > 1.5 else 'mild',
                'description': 'Higher than normal redness detected in skin tone'
            })
            recommendations.append('LED Light Therapy')
            recommendations.append('Calming Facial Treatment')
            skin_score -= 10
        
        # High variance → uneven skin texture
        if std_dev > 60:
            conditions.append({
                'name': 'Uneven Texture',
                'severity': 'moderate' if std_dev > 80 else 'mild',
                'description': 'Skin texture appears uneven, may indicate rough patches or acne scarring'
            })
            recommendations.append('Chemical Peel')
            recommendations.append('Microdermabrasion')
            skin_score -= 15
        
        # Very high variance → possible acne
        if std_dev > 80:
            conditions.append({
                'name': 'Possible Acne / Blemishes',
                'severity': 'moderate',
                'description': 'Significant color variation suggests possible acne or blemishes'
            })
            recommendations.append('Acne Treatment Facial')
            skin_score -= 10
        
        # Low brightness variance → smooth skin
        if std_dev < 30:
            conditions.append({
                'name': 'Smooth Skin',
                'severity': 'none',
                'description': 'Skin appears smooth and even-toned'
            })
            skin_score += 5
        
        # Brightness-based recommendations
        if brightness < 120:
            recommendations.append('Skin Brightening Treatment')
        
        # Always recommend
        recommendations.append('Hydrating Facial')
        recommendations.append('Sunscreen (SPF 50+)')
        
        # Clamp score
        skin_score = max(0, min(100, skin_score))
        
        # Remove duplicates
        recommendations = list(dict.fromkeys(recommendations))
        
        return {
            'skin_type': skin_type,
            'skin_score': skin_score,
            'brightness_level': round(brightness, 1),
            'conditions': conditions,
            'recommendations': recommendations,
            'analysis': {
                'avg_red': round(avg_r, 1),
                'avg_green': round(avg_g, 1),
                'avg_blue': round(avg_b, 1),
                'redness_ratio': round(redness, 2),
                'texture_variance': round(std_dev, 1),
            }
        }
    
    except Exception as e:
        return {
            'error': str(e),
            'skin_type': 'Unknown',
            'skin_score': 0,
            'conditions': [],
            'recommendations': ['Please upload a clear face photo for analysis']
        }
