"""
Restaurant suggestion engine.

For the MVP this uses a curated sample dataset of Bangkok restaurants so the
app works with zero API keys. Swap `RESTAURANTS` / `suggest()` for a Google
Places API call later without changing the rest of the app.
"""

# price level: 1 = ฿, 2 = ฿฿, 3 = ฿฿฿, 4 = ฿฿฿฿ (approx baht per head)
RESTAURANTS = [
    {"name": "Baan Ying Cafe & Meal", "area": "siam", "cuisine": "thai", "price": 2, "rating": 4.3, "maps": "https://maps.google.com/?q=Baan+Ying+Siam"},
    {"name": "Som Tam Nua", "area": "siam", "cuisine": "thai", "price": 2, "rating": 4.2, "maps": "https://maps.google.com/?q=Som+Tam+Nua+Siam"},
    {"name": "After You Dessert Cafe", "area": "siam", "cuisine": "cafe", "price": 2, "rating": 4.4, "maps": "https://maps.google.com/?q=After+You+Siam"},
    {"name": "Gaggan Anand", "area": "sukhumvit", "cuisine": "fine", "price": 4, "rating": 4.8, "maps": "https://maps.google.com/?q=Gaggan+Anand"},
    {"name": "Bo.lan", "area": "sukhumvit", "cuisine": "thai", "price": 4, "rating": 4.6, "maps": "https://maps.google.com/?q=Bolan+Bangkok"},
    {"name": "Sushi Masato", "area": "sukhumvit", "cuisine": "japanese", "price": 4, "rating": 4.7, "maps": "https://maps.google.com/?q=Sushi+Masato+Bangkok"},
    {"name": "Roast Coffee & Eatery", "area": "sukhumvit", "cuisine": "cafe", "price": 3, "rating": 4.4, "maps": "https://maps.google.com/?q=Roast+EmQuartier"},
    {"name": "Greyhound Cafe", "area": "sukhumvit", "cuisine": "fusion", "price": 3, "rating": 4.2, "maps": "https://maps.google.com/?q=Greyhound+Cafe+Bangkok"},
    {"name": "Jay Fai", "area": "oldtown", "cuisine": "thai", "price": 3, "rating": 4.5, "maps": "https://maps.google.com/?q=Jay+Fai+Bangkok"},
    {"name": "Thip Samai Pad Thai", "area": "oldtown", "cuisine": "thai", "price": 1, "rating": 4.3, "maps": "https://maps.google.com/?q=Thip+Samai"},
    {"name": "Err Urban Rustic Thai", "area": "oldtown", "cuisine": "thai", "price": 2, "rating": 4.4, "maps": "https://maps.google.com/?q=Err+Bangkok"},
    {"name": "Iron Fairies", "area": "thonglor", "cuisine": "western", "price": 3, "rating": 4.3, "maps": "https://maps.google.com/?q=Iron+Fairies+Bangkok"},
    {"name": "Soul Food Mahanakorn", "area": "thonglor", "cuisine": "thai", "price": 2, "rating": 4.5, "maps": "https://maps.google.com/?q=Soul+Food+Mahanakorn"},
    {"name": "Sushi Oyama", "area": "thonglor", "cuisine": "japanese", "price": 4, "rating": 4.6, "maps": "https://maps.google.com/?q=Sushi+Oyama+Bangkok"},
    {"name": "Teppen Yakiniku", "area": "thonglor", "cuisine": "japanese", "price": 3, "rating": 4.4, "maps": "https://maps.google.com/?q=Teppen+Thonglor"},
    {"name": "Penny's Balcony", "area": "thonglor", "cuisine": "cafe", "price": 2, "rating": 4.1, "maps": "https://maps.google.com/?q=Pennys+Balcony+Thonglor"},
    {"name": "Hong Bao", "area": "ratchada", "cuisine": "chinese", "price": 2, "rating": 4.2, "maps": "https://maps.google.com/?q=Hong+Bao+Esplanade"},
    {"name": "Shabushi", "area": "ratchada", "cuisine": "japanese", "price": 2, "rating": 4.0, "maps": "https://maps.google.com/?q=Shabushi+Bangkok"},
    {"name": "The Rib Man BBQ", "area": "ratchada", "cuisine": "western", "price": 3, "rating": 4.3, "maps": "https://maps.google.com/?q=Rib+Man+Bangkok"},
    {"name": "Pier 21 Food Terminal", "area": "asok", "cuisine": "thai", "price": 1, "rating": 4.1, "maps": "https://maps.google.com/?q=Pier+21+Terminal+21"},
]

AREAS = {
    "any": "ที่ไหนก็ได้",
    "siam": "สยาม / สามย่าน",
    "sukhumvit": "สุขุมวิท / อโศก",
    "thonglor": "ทองหล่อ / เอกมัย",
    "ratchada": "รัชดา / ห้วยขวาง",
    "oldtown": "เมืองเก่า / เยาวราช",
    "asok": "อโศก",
}

CUISINES = {
    "any": "อะไรก็ได้",
    "thai": "ไทย",
    "japanese": "ญี่ปุ่น",
    "chinese": "จีน",
    "western": "ตะวันตก",
    "fusion": "ฟิวชัน",
    "fine": "ไฟน์ไดนิง",
    "cafe": "คาเฟ่ / ของหวาน",
}

PRICE_LABELS = {1: "฿ (ประหยัด)", 2: "฿฿ (กลางๆ)", 3: "฿฿฿ (พรีเมียม)", 4: "฿฿฿฿ (หรู)"}


def suggest(area="any", cuisine="any", max_price=4, limit=3):
    """Return up to `limit` restaurants matching the filters, best rating first.

    Filters relax gracefully: if nothing matches the exact area+cuisine, the
    area filter is dropped before the cuisine filter so the user still gets
    relevant ideas instead of an empty list.
    """
    def matches(r, use_area, use_cuisine):
        if r["price"] > max_price:
            return False
        if use_area and area != "any" and r["area"] != area:
            return False
        if use_cuisine and cuisine != "any" and r["cuisine"] != cuisine:
            return False
        return True

    for use_area, use_cuisine in [(True, True), (False, True), (True, False), (False, False)]:
        picks = [r for r in RESTAURANTS if matches(r, use_area, use_cuisine)]
        if picks:
            picks.sort(key=lambda r: -r["rating"])
            relaxed = not (use_area and use_cuisine)
            return picks[:limit], relaxed
    return [], True
