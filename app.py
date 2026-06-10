import os
import json
import datetime
import shutil
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Structured restaurant details
RESTAURANT_NAME = "Naidu Gari Kunda Biryani"
RESTAURANT_SUBTITLE = "Naidu Kunda Biryani - KPHB"
RESTAURANT_LOCATION = "1st Floor, BSR Belleza, Above HDFC Bank, Near JNTU - Hitech City Road, Kukatpally Housing Board Colony, Hyderabad, Telangana 500072"
PHONE_NUMBER = "094262 32828"
WHATSAPP_NUMBER = "+919426232828"

# Automatic image copying helper
BRAIN_DIR = r"C:\Users\Praveen Kumar\.gemini\antigravity\brain\2cac1bd5-0729-4c76-b3c6-c808c9233adc"
STATIC_IMAGES_DIR = os.path.join(os.path.dirname(__file__), "static", "images")

def copy_generated_images():
    if not os.path.exists(BRAIN_DIR):
        print(f"Brain dir not found: {BRAIN_DIR}")
        return
    os.makedirs(STATIC_IMAGES_DIR, exist_ok=True)
    
    image_mappings = {
        "hero_biryani.png": "hero_biryani_",
        "kunda_biryani.png": "hero_biryani_",
        "bahubali_thali.png": "bahubali_thali_",
        "chicken_dum_biryani.png": "chicken_dum_biryani_",
        "chicken_pot_biryani.png": "chicken_pot_biryani_",
        "chicken_555.png": "chicken_555_",
        "chicken_lollipop_gravy.png": "chicken_lollipop_gravy_",
        "lemon_chicken.png": "lemon_chicken_",
        "chicken_manchow_soup.png": "chicken_manchow_soup_",
        "restaurant_interior.png": "restaurant_interior_"
    }
    
    try:
        brain_files = os.listdir(BRAIN_DIR)
    except Exception as e:
        print(f"Error listing brain dir: {e}")
        return
        
    for target_name, prefix in image_mappings.items():
        target_path = os.path.join(STATIC_IMAGES_DIR, target_name)
        if os.path.exists(target_path):
            continue
            
        matching_file = None
        for f in brain_files:
            if f.startswith(prefix) and f.endswith(".png"):
                matching_file = f
                break
                
        if matching_file:
            src_path = os.path.join(BRAIN_DIR, matching_file)
            try:
                shutil.copy(src_path, target_path)
                print(f"Successfully copied {matching_file} -> {target_name}")
            except Exception as e:
                print(f"Failed to copy {matching_file} -> {target_name}: {e}")
        else:
            print(f"No matching file found for prefix {prefix}")

# Copy images on import/startup
copy_generated_images()

# Dishes database
DISHES = [
    {
        "id": 1,
        "name": "Kunda Biryani",
        "category": "biryani",
        "price": "349",
        "description": "Our signature dish. Fragrant basmati rice and succulent, marinated meat slow-cooked inside a traditional clay pot (Kunda), locking in rich, earthy aromas and authentic Andhra spices.",
        "image": "kunda_biryani.png",
        "tag": "Signature",
        "rating": 4.9,
        "spicy": 3
    },
    {
        "id": 2,
        "name": "Bahubali Thali",
        "category": "combos",
        "price": "899",
        "description": "A grand, royal dining experience. An epic spread of authentic Andhra specialties including multiple curries, biryanis, starters, breads, and traditional desserts, served on a banana leaf.",
        "image": "bahubali_thali.png",
        "tag": "Grand Feast",
        "rating": 5.0,
        "spicy": 2
    },
    {
        "id": 3,
        "name": "Chicken Dum Biryani",
        "category": "biryani",
        "price": "329",
        "description": "Perfectly spiced long-grain basmati rice cooked in layer with tender marinated chicken using the traditional dum method, infused with saffron and ghee.",
        "image": "chicken_dum_biryani.png",
        "tag": "Classic",
        "rating": 4.8,
        "spicy": 2
    },
    {
        "id": 4,
        "name": "Chicken Pot Biryani",
        "category": "biryani",
        "price": "349",
        "description": "A delightful fusion where juicy chicken and spiced rice are baked together in a pre-heated clay pot, absorbing the rustic mineral flavors of the pot.",
        "image": "chicken_pot_biryani.png",
        "tag": "Must Try",
        "rating": 4.7,
        "spicy": 3
    },
    {
        "id": 5,
        "name": "Chicken 555",
        "category": "starters",
        "price": "299",
        "description": "A legendary Andhra starter. Strips of tender chicken deep-fried and tossed in a rich, tangy yogurt-based gravy with cashew nuts, green chilies, and curry leaves.",
        "image": "chicken_555.png",
        "tag": "Spicy Starter",
        "rating": 4.8,
        "spicy": 3
    },
    {
        "id": 6,
        "name": "Chicken Lollipop Gravy",
        "category": "starters",
        "price": "319",
        "description": "Crispy chicken lollipops coated in a thick, semi-dry, fiery red sauce packed with Andhra spices, ginger, and garlic.",
        "image": "chicken_lollipop_gravy.png",
        "tag": "Chef's Special",
        "rating": 4.6,
        "spicy": 3
    },
    {
        "id": 7,
        "name": "Lemon Chicken",
        "category": "starters",
        "price": "289",
        "description": "A zesty starter featuring succulent chicken chunks stir-fried with fresh lemon juice, slit green chilies, garlic, and fresh coriander for a tangy kick.",
        "image": "lemon_chicken.png",
        "tag": "Tangy",
        "rating": 4.5,
        "spicy": 1
    },
    {
        "id": 8,
        "name": "Chicken Manchow Soup",
        "category": "soups",
        "price": "149",
        "description": "A rich, spicy, and sour Chinese-style soup infused with garlic, ginger, soy sauce, and tender chicken, served piping hot with crispy fried noodles.",
        "image": "chicken_manchow_soup.png",
        "tag": "Warm Up",
        "rating": 4.5,
        "spicy": 2
    }
]

TESTIMONIALS = [
    {
        "text": "Authentic flavors, perfectly balanced spices, and unforgettable Kunda Biryani. A must-visit destination for biryani lovers.",
        "author": "Karthik Reddy",
        "role": "Local Guide",
        "rating": 5
    },
    {
        "text": "Excellent food quality, friendly service, and a memorable dining experience with family and friends.",
        "author": "Sravani Garu",
        "role": "Food Blogger",
        "rating": 5
    },
    {
        "text": "Delicious biryanis, generous portions, and a vibrant atmosphere that keeps customers coming back.",
        "author": "Anil Kumar",
        "role": "Regular Customer",
        "rating": 5
    }
]

DATA_FILE = os.path.join(os.path.dirname(__file__), "data", "reservations.json")

def load_reservations():
    if not os.path.exists(DATA_FILE):
        return []
    try:
        with open(DATA_FILE, "r") as f:
            return json.load(f)
    except Exception:
        return []

def save_reservations(reservations):
    os.makedirs(os.path.dirname(DATA_FILE), exist_ok=True)
    with open(DATA_FILE, "w") as f:
        json.dump(reservations, f, indent=4)

@app.route("/")
def index():
    return render_template("index.html", 
                           restaurant_name=RESTAURANT_NAME,
                           restaurant_subtitle=RESTAURANT_SUBTITLE,
                           restaurant_location=RESTAURANT_LOCATION,
                           phone_number=PHONE_NUMBER,
                           whatsapp_number=WHATSAPP_NUMBER,
                           dishes=DISHES,
                           testimonials=TESTIMONIALS)

@app.route("/api/reserve", methods=["POST"])
def reserve():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"status": "error", "message": "No data provided"}), 400

        name = data.get("name", "").strip()
        phone = data.get("phone", "").strip()
        date = data.get("date", "").strip()
        time = data.get("time", "").strip()
        guests = data.get("guests", "").strip()

        # Simple validations
        if not name or not phone or not date or not time or not guests:
            return jsonify({"status": "error", "message": "All fields are required"}), 400

        try:
            guests_count = int(guests)
            if guests_count <= 0 or guests_count > 50:
                return jsonify({"status": "error", "message": "Please enter a valid number of guests (1-50)"}), 400
        except ValueError:
            return jsonify({"status": "error", "message": "Guests count must be a number"}), 400

        # Load, append, save
        reservations = load_reservations()
        booking_id = f"RES-{len(reservations) + 10001}"
        
        new_booking = {
            "id": booking_id,
            "name": name,
            "phone": phone,
            "date": date,
            "time": time,
            "guests": guests_count,
            "created_at": datetime.datetime.now().isoformat()
        }
        reservations.append(new_booking)
        save_reservations(reservations)

        return jsonify({
            "status": "success", 
            "message": f"Table reserved successfully! Your booking ID is {booking_id}.",
            "booking_id": booking_id
        }), 200

    except Exception as e:
        return jsonify({"status": "error", "message": f"Server error: {str(e)}"}), 500

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
