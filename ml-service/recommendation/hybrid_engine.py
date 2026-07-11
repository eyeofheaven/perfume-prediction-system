"""
Hybrid Recommendation Engine v3.0 — India Edition
- Added: City-based climate scoring (20% weight)
- Added: Indian occasion scoring (15% weight)
- Added: Indian price tier awareness
- Formula: 35% notes + 15% family + 20% climate + 10% budget + 10% occasion + 10% popularity
"""

import os
import logging
import pandas as pd
import numpy as np
from pymongo import MongoClient
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

logger = logging.getLogger(__name__)

# ── Indian City → Climate mapping ──────────────────────────────────────────────
CITY_CLIMATE: dict = {
    # Hot + Humid
    "mumbai":    {"season": ["summer", "monsoon"], "avoid_families": ["Oriental", "Gourmand"], "prefer_families": ["Fresh", "Aquatic", "Citrus"]},
    "chennai":   {"season": ["summer", "monsoon"], "avoid_families": ["Oriental", "Gourmand"], "prefer_families": ["Fresh", "Aquatic", "Citrus"]},
    "kolkata":   {"season": ["summer", "monsoon"], "avoid_families": ["Oriental"],              "prefer_families": ["Fresh", "Floral", "Aquatic"]},
    # Hot + Dry
    "delhi":     {"season": ["summer", "winter"],  "avoid_families": [],                        "prefer_families": ["Aromatic", "Woody", "Oriental"]},
    "jaipur":    {"season": ["summer", "winter"],  "avoid_families": [],                        "prefer_families": ["Floral", "Oriental", "Woody"]},
    "ahmedabad": {"season": ["summer", "winter"],  "avoid_families": [],                        "prefer_families": ["Fresh", "Citrus", "Aromatic"]},
    "lucknow":   {"season": ["winter", "fall"],    "avoid_families": [],                        "prefer_families": ["Oriental", "Floral", "Woody"]},
    # Mild + Temperate
    "bangalore": {"season": ["spring", "fall"],    "avoid_families": [],                        "prefer_families": ["Floral", "Aromatic", "Fresh"]},
    "pune":      {"season": ["spring", "fall"],    "avoid_families": [],                        "prefer_families": ["Fresh", "Floral", "Aromatic"]},
    "hyderabad": {"season": ["summer", "fall"],    "avoid_families": [],                        "prefer_families": ["Floral", "Woody", "Aromatic"]},
    "bhopal":    {"season": ["summer", "winter"],  "avoid_families": [],                        "prefer_families": ["Fresh", "Aromatic", "Woody"]},
    "chandigarh":{"season": ["winter", "fall"],    "avoid_families": [],                        "prefer_families": ["Woody", "Aromatic", "Oriental"]},
    "surat":     {"season": ["summer", "monsoon"], "avoid_families": ["Oriental"],              "prefer_families": ["Fresh", "Citrus", "Aquatic"]},
    "indore":    {"season": ["summer", "winter"],  "avoid_families": [],                        "prefer_families": ["Fresh", "Aromatic", "Floral"]},
    "kochi":     {"season": ["summer", "monsoon"], "avoid_families": ["Oriental", "Gourmand"], "prefer_families": ["Fresh", "Aquatic", "Floral"]},
    "goa":       {"season": ["summer", "monsoon"], "avoid_families": [],                        "prefer_families": ["Aquatic", "Fresh", "Citrus"]},
}

# ── Indian Occasion → preferred notes/families ─────────────────────────────────
OCCASION_PROFILES: dict = {
    "wedding":      {"families": ["Floral", "Oriental", "Woody"], "notes": ["Saffron", "Rose", "Oud", "Sandalwood", "Amber"]},
    "haldi":        {"families": ["Floral", "Fresh", "Woody"],    "notes": ["Turmeric", "Sandalwood", "Vetiver", "Marigold"]},
    "mehendi":      {"families": ["Floral", "Oriental"],          "notes": ["Rose", "Jasmine", "Henna", "Sandalwood", "Musk"]},
    "reception":    {"families": ["Oriental", "Floral", "Woody"], "notes": ["Oud", "Rose", "Amber", "Jasmine", "Sandalwood"]},
    "diwali":       {"families": ["Oriental", "Spicy", "Gourmand"],"notes": ["Cardamom", "Amber", "Vanilla", "Oud", "Sandalwood"]},
    "holi":         {"families": ["Fresh", "Floral"],             "notes": ["Rose", "Jasmine", "Gulal", "Green Notes", "Citrus"]},
    "eid":          {"families": ["Oriental", "Floral"],          "notes": ["Oud", "Rose", "Amber", "Musk", "Jasmine"]},
    "navratri":     {"families": ["Floral", "Fresh"],             "notes": ["Rose", "Jasmine", "Sandalwood", "Mogra"]},
    "office":       {"families": ["Aromatic", "Fresh", "Citrus"], "notes": ["Bergamot", "Cedar", "Lavender", "Vetiver", "Citrus"]},
    "college":      {"families": ["Fresh", "Citrus", "Aromatic"], "notes": ["Citrus", "Bergamot", "Apple", "Clean Musk", "Green"]},
    "temple":       {"families": ["Woody", "Floral"],             "notes": ["Sandalwood", "Incense", "Jasmine", "Rose", "Mogra"]},
    "date_night":   {"families": ["Oriental", "Floral", "Woody"], "notes": ["Musk", "Amber", "Rose", "Vanilla", "Oud"]},
    "daily_wear":   {"families": ["Fresh", "Aromatic"],           "notes": ["Citrus", "Lavender", "Cedar", "Musk", "Bergamot"]},
    "gym":          {"families": ["Fresh", "Aquatic", "Citrus"],  "notes": ["Citrus", "Aquatic", "Mint", "Green Tea", "Sport"]},
}

# ── Note synonym normalization ────────────────────────────────────────────────
NOTE_SYNONYMS = {
    # Vanilla variants
    "vanilla bean": "vanilla", "madagascar vanilla": "vanilla", "tahitian vanilla": "vanilla",
    "bourbon vanilla": "vanilla", "vanilla absolute": "vanilla",
    # Rose variants
    "rose de mai": "rose", "turkish rose": "rose", "bulgarian rose": "rose",
    "damask rose": "rose", "centifolia rose": "rose", "may rose": "rose",
    "rose absolute": "rose", "rose otto": "rose", "indian rose": "rose",
    "rajnigandha": "rose",  # tuberose, mapped loosely
    # Jasmine variants
    "jasmine sambac": "jasmine", "jasmine absolute": "jasmine", "arabian jasmine": "jasmine",
    "indian jasmine": "jasmine", "mogra": "jasmine",
    # Musk variants
    "white musk": "musk", "clean musk": "musk", "ambrette musk": "musk", "skin musk": "musk",
    # Citrus
    "italian lemon": "lemon", "calabrian bergamot": "bergamot", "sicilian lemon": "lemon",
    "french bergamot": "bergamot", "green mandarin": "mandarin orange",
    # Amber
    "gray amber": "amber", "golden amber": "amber", "amber resin": "amber",
    "amberwood": "amber", "ambergris": "amber",
    # Cedar
    "virginia cedar": "cedarwood", "atlas cedar": "cedarwood", "cedarwood": "cedar",
    "himalayan cedar": "cedar",
    # Sandalwood
    "mysore sandalwood": "sandalwood", "australian sandalwood": "sandalwood",
    # Oud
    "agarwood": "oud", "oud wood": "oud", "cambodian oud": "oud", "oudh hindi": "oud",
    "hindi oud": "oud", "dahn al oudh": "oud",
    # Patchouli
    "dark patchouli": "patchouli", "light patchouli": "patchouli",
    # Vetiver
    "haitian vetiver": "vetiver", "java vetiver": "vetiver", "khus": "vetiver",
    # Indian
    "kesar": "saffron", "rajnigandha": "tuberose", "kevda": "kewda flower",
    "hina": "henna", "mitti": "petrichor", "nagarmotha": "nagarmotha",
}

def normalize_note(note: str) -> str:
    key = note.strip().lower()
    return NOTE_SYNONYMS.get(key, key).title()

def normalize_notes_list(notes: list) -> list:
    return [normalize_note(n) for n in notes if n]


class HybridRecommendationEngine:
    def __init__(self):
        self.perfumes_df: pd.DataFrame = None
        self.vectorizer: TfidfVectorizer = None
        self.tfidf_matrix = None
        self.is_fitted: bool = False
        self.mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017/perfume_db")

    # ─── Data Loading ──────────────────────────────────────────────────────────

    def load_data(self):
        try:
            client = MongoClient(self.mongo_uri, serverSelectionTimeoutMS=5000)
            db = client.get_default_database()
            collection = db["perfumes"]

            perfumes = list(collection.find(
                {"isActive": {"$ne": False}},
                {
                    "_id": 1, "name": 1, "brand": 1, "olfactoryFamily": 1,
                    "topNotes": 1, "middleNotes": 1, "baseNotes": 1,
                    "accords": 1, "gender": 1, "season": 1, "occasion": 1,
                    "longevity": 1, "sillage": 1, "priceRange": 1,
                    "metadataSoup": 1, "price": 1, "rating": 1,
                    "reviewCount": 1, "popularityScore": 1,
                    "imageUrl": 1, "description": 1,
                    "isFeatured": 1, "isTrending": 1,
                    "country": 1, "isAttar": 1, "indianCity": 1,
                }
            ))
            client.close()

            if not perfumes:
                logger.warning("No perfumes found in MongoDB.")
                self.perfumes_df = pd.DataFrame()
                return

            records = []
            for p in perfumes:
                top    = [normalize_note(n) for n in p.get("topNotes", [])]
                middle = [normalize_note(n) for n in p.get("middleNotes", [])]
                base   = [normalize_note(n) for n in p.get("baseNotes", [])]
                all_notes = list(set(top + middle + base))

                soup = " ".join(
                    top * 3 + middle * 2 + base +
                    [p.get("olfactoryFamily", "")] * 4 +
                    p.get("accords", []) * 2 +
                    [p.get("gender", "")] +
                    p.get("season", []) +
                    (p.get("occasion") or []) +
                    (["indian", "india", p.get("country", "").lower()] if p.get("country") == "India" else []) +
                    (["attar", "traditional", "classic"] if p.get("isAttar") else [])
                ).lower()

                pop_score = p.get("popularityScore") or (
                    (p.get("rating", 3.0) / 5.0) * 0.5 +
                    min(p.get("reviewCount", 0), 5000) / 5000 * 0.3 +
                    (0.2 if p.get("isTrending") else 0) +
                    (0.1 if p.get("isFeatured") else 0)
                )

                records.append({
                    "id": str(p["_id"]),
                    "name": p.get("name", ""),
                    "brand": p.get("brand", ""),
                    "family": p.get("olfactoryFamily", ""),
                    "top_notes": top,
                    "middle_notes": middle,
                    "base_notes": base,
                    "all_notes": all_notes,
                    "accords": p.get("accords", []),
                    "gender": p.get("gender", "unisex"),
                    "season": p.get("season", []),
                    "occasion": p.get("occasion") or [],
                    "longevity": p.get("longevity", ""),
                    "sillage": p.get("sillage", ""),
                    "price": float(p.get("price", 0)),
                    "rating": float(p.get("rating", 3.0)),
                    "review_count": int(p.get("reviewCount", 0)),
                    "popularity_score": float(pop_score),
                    "image_url": p.get("imageUrl", ""),
                    "description": p.get("description", ""),
                    "soup": soup,
                    "country": p.get("country", ""),
                    "is_attar": bool(p.get("isAttar", False)),
                    "indian_cities": p.get("indianCity", []),
                })

            self.perfumes_df = pd.DataFrame(records)
            logger.info(f"Loaded {len(self.perfumes_df)} perfumes from MongoDB")

        except Exception as e:
            logger.error(f"MongoDB load error: {e}")
            self.perfumes_df = pd.DataFrame()

    # ─── Model Fitting ─────────────────────────────────────────────────────────

    def fit(self):
        if self.perfumes_df is None or self.perfumes_df.empty:
            logger.warning("No data to fit. Skipping.")
            return

        self.vectorizer = TfidfVectorizer(
            ngram_range=(1, 2),
            min_df=1,
            max_features=10000,
            sublinear_tf=True,
        )
        self.tfidf_matrix = self.vectorizer.fit_transform(self.perfumes_df["soup"].fillna(""))
        self.is_fitted = True
        logger.info(f"TF-IDF fitted. Vocab: {len(self.vectorizer.vocabulary_)} terms, {len(self.perfumes_df)} perfumes")

    # ─── Utility ───────────────────────────────────────────────────────────────

    def _jaccard(self, set_a: set, set_b: set) -> float:
        if not set_a and not set_b:
            return 0.0
        union = len(set_a | set_b)
        return len(set_a & set_b) / union if union > 0 else 0.0

    def _budget_score(self, price: float, budget: float) -> float:
        if budget <= 0:
            return 0.5
        if price <= budget:
            ratio = price / budget
            return 0.5 + 0.5 * ratio
        else:
            return max(0.05, budget / price * 0.4)

    def _season_score(self, perfume_seasons: list, query_seasons: list) -> float:
        if not query_seasons:
            return 0.5
        if not perfume_seasons:
            return 0.3
        overlap = len(set(perfume_seasons) & set(query_seasons))
        return overlap / len(set(query_seasons) | set(perfume_seasons))

    def _gender_penalty(self, perfume_gender: str, query_gender: str) -> float:
        if not query_gender or query_gender == "any":
            return 1.0
        if perfume_gender == "unisex":
            return 0.9
        return 1.0 if perfume_gender == query_gender else 0.2

    def _city_climate_score(self, row: pd.Series, city: str) -> float:
        """Score based on Indian city climate compatibility with strict penalties."""
        if not city:
            return 0.5
        city_lower = city.lower().strip()
        climate = CITY_CLIMATE.get(city_lower)
        if not climate:
            return 0.5

        score = 0.5
        # Prefer preferred families
        if row["family"] in climate.get("prefer_families", []):
            score += 0.35
        
        # Harsh penalties for avoided families (e.g. Gourmand in Mumbai)
        if row["family"] in climate.get("avoid_families", []):
            score -= 0.35
        # Boost heavier families in continental/winter cities
        elif city_lower in ["delhi", "chandigarh", "lucknow"] and row["family"] in ["Oriental", "Gourmand", "Spicy", "Woody"]:
            score += 0.20

        # Season match
        city_seasons = climate.get("season", [])
        perfume_seasons = row.get("season", [])
        if isinstance(perfume_seasons, list) and city_seasons:
            if any(s in perfume_seasons for s in city_seasons):
                score += 0.15
        
        # Boost Indian perfumes for Indian cities
        if row.get("country") == "India":
            score += 0.1

        return max(0.0, min(1.0, score))

    def _indian_heritage_score(self, row: pd.Series) -> float:
        """Boost international/local perfumes containing classic Indian ingredients."""
        classic_notes = {"oud", "sandalwood", "jasmine", "rose", "saffron", "cardamom", "vetiver", "patchouli", "henna", "petrichor"}
        perfume_notes = {n.lower() for n in row.get("all_notes", [])}
        overlap = classic_notes & perfume_notes
        if not overlap:
            return 0.0
        # Give up to 0.10 boost based on number of classic notes
        return min(0.10, len(overlap) * 0.035)

    def _occasion_score(self, row: pd.Series, occasion: str) -> float:
        """Score based on Indian occasion fit."""
        if not occasion:
            return 0.5
        occ_lower = occasion.lower().replace(" ", "_")
        profile = OCCASION_PROFILES.get(occ_lower)
        if not profile:
            return 0.5

        score = 0.3
        # Family match for occasion
        if row["family"] in profile.get("families", []):
            score += 0.4
        # Note overlap
        preferred_notes = {n.lower() for n in profile.get("notes", [])}
        perfume_notes = {n.lower() for n in row.get("all_notes", [])}
        overlap = preferred_notes & perfume_notes
        if overlap:
            score += min(0.3, len(overlap) * 0.08)
        # Occasion field match
        perfume_occasions = [o.lower() for o in (row.get("occasion") or [])]
        if occ_lower in perfume_occasions:
            score += 0.15

        return max(0.0, min(1.0, score))

    # ─── Core Recommendation ──────────────────────────────────────────────────

    def recommend(
        self,
        top_notes: list, middle_notes: list, base_notes: list,
        family: str = "", budget=None, longevity: str = "",
        sillage: str = "", gender: str = "", season: str = "",
        top_k: int = 20, exclude_id: str = None,
        city: str = "",        # NEW: Indian city
        occasion: str = "",    # NEW: Indian occasion
        prefer_indian: bool = False,  # NEW: prefer Indian brands
        prefer_attar: bool = False,   # NEW: prefer attars
    ) -> dict:

        if self.perfumes_df is None or self.perfumes_df.empty:
            return {"recommendations": [], "total_candidates": 0, "query_soup": ""}

        df = self.perfumes_df.copy()

        top_notes    = normalize_notes_list(top_notes)
        middle_notes = normalize_notes_list(middle_notes)
        base_notes   = normalize_notes_list(base_notes)

        if exclude_id:
            df = df[df["id"] != exclude_id]

        # Parse budget
        budget_num = None
        if budget is not None:
            try:
                budget_num = float(budget)
            except (TypeError, ValueError):
                budget_num = None

        # Attar filter (hard)
        if prefer_attar:
            df_attar = df[df["is_attar"] == True]
            if len(df_attar) > 0:
                df = df_attar

        # Gender filter
        if gender and gender != "any":
            df_gen = df[df["gender"].isin([gender, "unisex"])]
            if len(df_gen) > 0:
                df = df_gen

        # Budget filter (hard cutoff, allow up to 20% over budget)
        if budget_num is not None and budget_num > 0:
            df_budget = df[df["price"] <= (budget_num * 1.2)]
            if len(df_budget) >= 5:
                df = df_budget

        # Build query soup — include city/occasion context
        seasons_list = [season] if isinstance(season, str) and season else (season if isinstance(season, list) else [])
        
        # Auto-detect city seasons if city provided
        if city and not seasons_list:
            city_data = CITY_CLIMATE.get(city.lower().strip(), {})
            seasons_list = city_data.get("season", [])

        # Add occasion notes to query
        occ_profile = OCCASION_PROFILES.get(occasion.lower().replace(" ", "_"), {}) if occasion else {}
        occasion_notes = occ_profile.get("notes", [])
        occasion_families = occ_profile.get("families", [])

        all_user_notes = set(top_notes + middle_notes + base_notes + occasion_notes)

        query_parts = (
            list(top_notes) * 3 +
            list(middle_notes) * 2 +
            list(base_notes) +
            ([family] * 4 if family else []) +
            ([occasion_families[0]] * 2 if occasion_families else []) +
            seasons_list +
            (["india", "indian", "attar"] if prefer_indian or prefer_attar else [])
        )
        query_soup = " ".join(query_parts).lower().strip() or family or "floral woody"

        # TF-IDF Cosine Similarity
        query_vec = self.vectorizer.transform([query_soup])
        filtered_indices = df.index.tolist()
        filtered_matrix = self.tfidf_matrix[filtered_indices]
        cosine_scores = cosine_similarity(query_vec, filtered_matrix).flatten()

        # Per-row scoring
        hybrid_scores = []

        for i, (_, row) in enumerate(df.iterrows()):
            perfume_notes = set(row["all_notes"])

            j = self._jaccard(all_user_notes, perfume_notes)
            b = self._budget_score(row["price"], budget_num or 999999)
            fam = 1.0 if (family and row["family"].lower() == family.lower()) else (0.5 if not family else 0.15)
            s = self._season_score(row["season"] if isinstance(row["season"], list) else [], seasons_list)
            p = min(row["popularity_score"], 1.0)
            g_pen = self._gender_penalty(row["gender"], gender)

            # NEW: Indian city climate score
            city_s = self._city_climate_score(row, city) if city else 0.5

            # NEW: Occasion score
            occ_s = self._occasion_score(row, occasion) if occasion else 0.5

            # NEW: Indian brand bonus
            indian_bonus = 0.08 if (prefer_indian and row.get("country") == "India") else 0.0
            heritage_bonus = self._indian_heritage_score(row) if prefer_indian else 0.0
            attar_bonus = 0.1 if (prefer_attar and row.get("is_attar")) else 0.0

            # ── Weighted formula v3.1 (Dialed-in India Edition) ─────────────────
            # 40% TF-IDF + 10% Jaccard + 15% city + 15% occ + 10% family + 5% budget + 5% pop
            score = (
                0.40 * cosine_scores[i] +
                0.10 * j +
                0.15 * city_s +
                0.15 * occ_s +
                0.10 * fam +
                0.05 * b +
                0.05 * p
            ) * g_pen + indian_bonus + heritage_bonus + attar_bonus

            hybrid_scores.append(score)

        df = df.copy()
        df["hybrid_score"] = hybrid_scores
        df["cosine_score"] = cosine_scores

        df = df.sort_values(["hybrid_score", "rating"], ascending=[False, False])
        top_results = df.head(top_k)

        # Build Response
        recommendations = []
        for rank, (_, row) in enumerate(top_results.iterrows(), start=1):
            perfume_notes = set(row["all_notes"])
            shared = sorted(all_user_notes & perfume_notes)

            # Dynamic reasoning with Indian context
            reasons = []
            if shared:
                reasons.append(f"shares {', '.join(shared[:3])} with your profile")
            if family and row["family"].lower() == family.lower():
                reasons.append(f"belongs to your preferred {family} family")
            if city and city.lower() in CITY_CLIMATE:
                reasons.append(f"great for {city.title()}'s climate")
            if occasion and occasion in OCCASION_PROFILES:
                reasons.append(f"perfect for {occasion.replace('_', ' ')}")
            if budget_num and row["price"] <= budget_num:
                reasons.append(f"fits your ₹{int(budget_num):,} budget")
            if row.get("is_attar"):
                reasons.append("a traditional Indian attar")
            if row["rating"] >= 4.5:
                reasons.append(f"highly rated ({row['rating']}/5)")

            reasoning = "Recommended because it " + " and ".join(reasons) if reasons else "Excellent match for your fragrance profile"

            raw = float(row["hybrid_score"])
            match_pct = int(min(99, max(30, raw * 90 + 20)))

            recommendations.append({
                "rank": rank,
                "perfume_id": row["id"],
                "name": row["name"],
                "brand": row["brand"],
                "family": row["family"],
                "hybrid_score": round(raw, 4),
                "cosine_score": round(float(row["cosine_score"]), 4),
                "match_percent": match_pct,
                "shared_notes": shared,
                "reasoning": reasoning,
                "price": row["price"],
                "rating": row["rating"],
                "image_url": row["image_url"],
                "is_attar": row.get("is_attar", False),
                "country": row.get("country", ""),
            })

        return {
            "recommendations": recommendations,
            "total_candidates": len(df),
            "query_soup": query_soup,
            "city_applied": city or None,
            "occasion_applied": occasion or None,
        }
