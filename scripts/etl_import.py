import os
import sys
import pandas as pd
import json
from pymongo import MongoClient

# Configure MongoDB Connection
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/perfume_db")
try:
    client = MongoClient(MONGO_URI)
    db = client.get_default_database()
    collection = db["perfumes"]
except Exception as e:
    print(f"❌ Failed to connect to MongoDB: {e}")
    sys.exit(1)

def map_gender(gender_str: str) -> str:
    g = str(gender_str).lower()
    if 'women' in g or 'feminine' in g:
        return 'feminine'
    if 'men' in g or 'masculine' in g:
        return 'masculine'
    return 'unisex'

def parse_list(item) -> list:
    if pd.isna(item):
        return []
    if isinstance(item, list):
        return [str(x).strip() for x in item]
    # If it's a string like "['Note1', 'Note2']" or "Note1, Note2"
    s = str(item)
    if s.startswith("["):
        try:
            return [x.strip() for x in eval(s)]
        except:
            return []
    return [x.strip() for x in s.split(',')]

def run_etl(csv_path: str):
    print(f"🚀 Starting ETL process for {csv_path}...")
    if not os.path.exists(csv_path):
        print(f"❌ File not found: {csv_path}")
        sys.exit(1)

    try:
        df = pd.read_csv(csv_path)
    except Exception as e:
        print(f"❌ Failed to read CSV: {e}")
        sys.exit(1)
        
    print(f"📊 Loaded {len(df)} rows from CSV")
    
    # Required columns mapping (adjust these based on your specific CSV format)
    # Assuming Kaggle Fragrantica dataset standard columns
    col_map = {
        'name': 'name',
        'company': 'brand',
        'brand': 'brand',
        'gender': 'gender',
        'top_notes': 'top_notes',
        'middle_notes': 'middle_notes',
        'base_notes': 'base_notes',
        'main_accords': 'accords',
        'rating': 'rating',
        'votes': 'reviewCount',
        'longevity': 'longevity',
        'sillage': 'sillage',
        'description': 'description',
        'image_url': 'imageUrl'
    }

    records_to_insert = []
    skipped = 0
    
    for idx, row in df.iterrows():
        try:
            name = row.get('name')
            brand = row.get('brand') or row.get('company')
            
            if pd.isna(name) or pd.isna(brand):
                skipped += 1
                continue
                
            # Default fallback values for required enums
            perfume = {
                "name": str(name).strip(),
                "brand": str(brand).strip(),
                "gender": map_gender(row.get('gender', 'unisex')),
                "olfactoryFamily": "Floral", # Default fallback, should be inferred from accords in v2
                "topNotes": parse_list(row.get('top_notes')),
                "middleNotes": parse_list(row.get('middle_notes')),
                "baseNotes": parse_list(row.get('base_notes')),
                "accords": parse_list(row.get('main_accords')),
                "rating": float(row.get('rating', 0.0)) if not pd.isna(row.get('rating')) else 0.0,
                "reviewCount": int(row.get('votes', 0)) if not pd.isna(row.get('votes')) else 0,
                "longevity": "moderate",
                "sillage": "moderate",
                "price": 5000, # Default fallback price
                "imageUrl": str(row.get('image_url', '')),
                "description": str(row.get('description', '')),
                "isActive": True,
            }
            records_to_insert.append(perfume)
        except Exception as e:
            skipped += 1
            continue

    print(f"✅ Processed {len(records_to_insert)} records (Skipped: {skipped})")
    
    if records_to_insert:
        # Batch insert to avoid overwhelming memory
        batch_size = 1000
        total_inserted = 0
        for i in range(0, len(records_to_insert), batch_size):
            batch = records_to_insert[i:i+batch_size]
            try:
                # We do insert_many but without bypassing mongoose hooks we lose metadataSoup.
                # However, since this is a Python script interacting directly with MongoDB,
                # we must manually generate the text index fields if they are required.
                for p in batch:
                    parts = [p['name'], p['brand']] + p['topNotes'] + p['middleNotes'] + p['baseNotes'] + p['accords']
                    p['metadataSoup'] = " ".join(parts).lower()
                    p['priceRange'] = "5000_plus"
                
                collection.insert_many(batch, ordered=False)
                total_inserted += len(batch)
                print(f"   Inserted {total_inserted}/{len(records_to_insert)}")
            except Exception as e:
                print(f"⚠️ Batch insert warning (some duplicates may have been skipped): {str(e)[:100]}")
                
        print(f"🎉 Successfully inserted records into MongoDB")
        
        # Trigger ML service reload
        try:
            import requests
            res = requests.post("http://localhost:8000/reload")
            if res.status_code == 200:
                print("🧠 Triggered ML Service Reload successfully")
            else:
                print(f"⚠️ ML Service returned status {res.status_code}")
        except Exception as e:
            print(f"⚠️ Could not trigger ML service reload: {e}")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python etl_import.py <path_to_kaggle_dataset.csv>")
        sys.exit(1)
    run_etl(sys.argv[1])
