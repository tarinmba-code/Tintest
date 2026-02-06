"""
Fortune Teller Engine - Chinese Zodiac & Thai Fortune Telling
Combines traditional Chinese zodiac analysis with Thai cultural fortune elements.
"""

from datetime import datetime, date


# ============================================================================
# Chinese Zodiac Data
# ============================================================================

CHINESE_ZODIAC_ANIMALS = [
    "Monkey", "Rooster", "Dog", "Pig",
    "Rat", "Ox", "Tiger", "Rabbit",
    "Dragon", "Snake", "Horse", "Goat"
]

CHINESE_ZODIAC_ANIMALS_TH = [
    "ลิง", "ไก่", "หมา", "หมู",
    "ชวด (หนู)", "ฉลู (วัว)", "ขาล (เสือ)", "เถาะ (กระต่าย)",
    "มะโรง (งูใหญ่)", "มะเส็ง (งูเล็ก)", "มะเมีย (ม้า)", "มะแม (แพะ)"
]

CHINESE_ZODIAC_EMOJI = [
    "🐒", "🐓", "🐕", "🐖",
    "🐀", "🐂", "🐅", "🐇",
    "🐉", "🐍", "🐎", "🐐"
]

CHINESE_ELEMENTS = ["Metal", "Metal", "Water", "Water", "Wood", "Wood",
                    "Fire", "Fire", "Earth", "Earth"]

CHINESE_ELEMENTS_TH = {
    "Metal": "ธาตุทอง (金)",
    "Water": "ธาตุน้ำ (水)",
    "Wood": "ธาตุไม้ (木)",
    "Fire": "ธาตุไฟ (火)",
    "Earth": "ธาตุดิน (土)"
}

ZODIAC_PERSONALITIES = {
    "Rat": {
        "en": "Quick-witted, resourceful, and versatile. You are charming and have strong intuition.",
        "th": "เฉลียวฉลาด มีไหวพริบ และปรับตัวเก่ง คุณมีเสน่ห์และมีสัญชาตญาณที่แข็งแกร่ง"
    },
    "Ox": {
        "en": "Diligent, dependable, and determined. You are strong and honest with great patience.",
        "th": "ขยันขันแข็ง เชื่อถือได้ และมุ่งมั่น คุณแข็งแกร่งและซื่อสัตย์ด้วยความอดทนอันยิ่งใหญ่"
    },
    "Tiger": {
        "en": "Brave, confident, and competitive. You are a natural leader with magnetic charisma.",
        "th": "กล้าหาญ มั่นใจ และชอบการแข่งขัน คุณเป็นผู้นำโดยธรรมชาติที่มีเสน่ห์ดึงดูด"
    },
    "Rabbit": {
        "en": "Gentle, quiet, and elegant. You are kind and responsible with excellent taste.",
        "th": "อ่อนโยน สงบ และสง่างาม คุณมีน้ำใจและรับผิดชอบ มีรสนิยมที่ดีเยี่ยม"
    },
    "Dragon": {
        "en": "Confident, intelligent, and ambitious. You are energetic and a born leader.",
        "th": "มั่นใจ ฉลาด และทะเยอทะยาน คุณเปี่ยมพลังและเป็นผู้นำโดยกำเนิด"
    },
    "Snake": {
        "en": "Enigmatic, intelligent, and wise. You are intuitive with deep philosophical mind.",
        "th": "ลึกลับ ฉลาด และรอบรู้ คุณมีสัญชาตญาณและจิตใจที่ลุ่มลึกทางปรัชญา"
    },
    "Horse": {
        "en": "Animated, active, and energetic. You love freedom and are full of life.",
        "th": "มีชีวิตชีวา กระฉับกระเฉง และเปี่ยมพลัง คุณรักอิสระและเต็มเปี่ยมด้วยชีวิต"
    },
    "Goat": {
        "en": "Calm, gentle, and sympathetic. You are creative and have a strong sense of beauty.",
        "th": "สงบ อ่อนโยน และเห็นอกเห็นใจ คุณมีความคิดสร้างสรรค์และสุนทรียภาพ"
    },
    "Monkey": {
        "en": "Sharp, smart, and curious. You are witty and have a magnetic personality.",
        "th": "เฉียบแหลม ฉลาด และอยากรู้อยากเห็น คุณมีปฏิภาณและบุคลิกที่น่าดึงดูด"
    },
    "Rooster": {
        "en": "Observant, hardworking, and courageous. You are honest and loyal to those you love.",
        "th": "ช่างสังเกต ขยัน และกล้าหาญ คุณซื่อสัตย์และจงรักภักดีต่อคนที่คุณรัก"
    },
    "Dog": {
        "en": "Loyal, honest, and faithful. You are reliable and have a strong sense of justice.",
        "th": "ซื่อสัตย์ จริงใจ และศรัทธา คุณเชื่อถือได้และมีความยุติธรรม"
    },
    "Pig": {
        "en": "Compassionate, generous, and diligent. You have great concentration and determination.",
        "th": "เมตตา ใจกว้าง และขยัน คุณมีสมาธิและความมุ่งมั่นอย่างยิ่ง"
    }
}

ZODIAC_COMPATIBILITY = {
    "Rat": {"best": ["Dragon", "Monkey", "Ox"], "avoid": ["Horse", "Goat", "Rabbit"]},
    "Ox": {"best": ["Rat", "Snake", "Rooster"], "avoid": ["Tiger", "Dragon", "Horse"]},
    "Tiger": {"best": ["Dragon", "Horse", "Pig"], "avoid": ["Ox", "Tiger", "Snake"]},
    "Rabbit": {"best": ["Goat", "Monkey", "Dog", "Pig"], "avoid": ["Snake", "Rooster"]},
    "Dragon": {"best": ["Rooster", "Rat", "Monkey"], "avoid": ["Ox", "Goat", "Dog"]},
    "Snake": {"best": ["Dragon", "Rooster"], "avoid": ["Tiger", "Rabbit", "Snake", "Horse", "Pig"]},
    "Horse": {"best": ["Tiger", "Goat", "Rabbit"], "avoid": ["Rat", "Ox", "Rooster", "Horse"]},
    "Goat": {"best": ["Rabbit", "Horse", "Pig"], "avoid": ["Ox", "Tiger", "Dog"]},
    "Monkey": {"best": ["Ox", "Rabbit"], "avoid": ["Tiger", "Pig"]},
    "Rooster": {"best": ["Ox", "Snake"], "avoid": ["Rat", "Rabbit", "Horse", "Rooster", "Dog"]},
    "Dog": {"best": ["Rabbit", "Tiger", "Horse"], "avoid": ["Dragon", "Goat", "Rooster"]},
    "Pig": {"best": ["Tiger", "Rabbit", "Goat"], "avoid": ["Snake", "Monkey"]},
}

ELEMENT_TRAITS = {
    "Metal": {
        "en": "Determined, self-reliant, and forceful. You pursue your goals with great conviction.",
        "th": "มุ่งมั่น พึ่งพาตนเอง และหนักแน่น คุณไล่ตามเป้าหมายด้วยความเชื่อมั่นอย่างยิ่ง"
    },
    "Water": {
        "en": "Persuasive, intuitive, and empathetic. You have great emotional depth and flexibility.",
        "th": "โน้มน้าวใจ มีสัญชาตญาณ และเข้าอกเข้าใจ คุณมีอารมณ์ลึกซึ้งและยืดหยุ่น"
    },
    "Wood": {
        "en": "Generous, cooperative, and idealistic. You are warm and growth-oriented.",
        "th": "ใจกว้าง ร่วมมือ และมีอุดมคติ คุณอบอุ่นและมุ่งเน้นการเติบโต"
    },
    "Fire": {
        "en": "Dynamic, passionate, and enthusiastic. You are a natural leader full of energy.",
        "th": "มีพลัง หลงใหล และกระตือรือร้น คุณเป็นผู้นำโดยธรรมชาติที่เต็มเปี่ยมด้วยพลัง"
    },
    "Earth": {
        "en": "Nurturing, stable, and logical. You are grounded and bring harmony to those around you.",
        "th": "เอาใจใส่ มั่นคง และมีเหตุผล คุณมีรากฐานมั่นคงและนำความกลมกลืนมาสู่คนรอบข้าง"
    }
}

# ============================================================================
# Thai Fortune Data (วันเกิด - Birth Day Fortune)
# ============================================================================

THAI_DAY_FORTUNE = {
    0: {  # Sunday - วันอาทิตย์
        "day_th": "วันอาทิตย์",
        "day_en": "Sunday",
        "color": "แดง (Red)",
        "color_hex": "#FF0000",
        "lucky_color": "เขียว (Green)",
        "lucky_color_hex": "#00AA00",
        "unlucky_color": "น้ำเงิน (Blue)",
        "planet": "พระอาทิตย์ (Sun)",
        "element_th": "ธาตุไฟ",
        "personality_th": "เป็นผู้นำโดยธรรมชาติ มีความมั่นใจในตัวเอง มีเกียรติ มีศักดิ์ศรี ใจกว้าง รักเกียรติ",
        "personality_en": "Natural leader, self-confident, honorable, dignified, generous, proud",
        "lucky_number": [1, 6],
        "guardian_direction": "ทิศตะวันออกเฉียงเหนือ (Northeast)",
        "lucky_gem": "ทับทิม (Ruby)"
    },
    1: {  # Monday - วันจันทร์
        "day_th": "วันจันทร์",
        "day_en": "Monday",
        "color": "เหลือง (Yellow)",
        "color_hex": "#FFD700",
        "lucky_color": "ส้ม (Orange)",
        "lucky_color_hex": "#FF8C00",
        "unlucky_color": "แดง (Red)",
        "planet": "พระจันทร์ (Moon)",
        "element_th": "ธาตุดิน",
        "personality_th": "อ่อนโยน มีเสน่ห์ มีจิตใจดี รักสงบ มีความคิดสร้างสรรค์ อ่อนไหวง่าย",
        "personality_en": "Gentle, charming, kind-hearted, peaceful, creative, sensitive",
        "lucky_number": [2, 9],
        "guardian_direction": "ทิศตะวันออก (East)",
        "lucky_gem": "มุกดาหาร (Moonstone)"
    },
    2: {  # Tuesday - วันอังคาร
        "day_th": "วันอังคาร",
        "day_en": "Tuesday",
        "color": "ชมพู (Pink)",
        "color_hex": "#FF69B4",
        "lucky_color": "เหลือง (Yellow)",
        "lucky_color_hex": "#FFD700",
        "unlucky_color": "ดำ (Black)",
        "planet": "พระอังคาร (Mars)",
        "element_th": "ธาตุน้ำ",
        "personality_th": "กล้าหาญ เด็ดเดี่ยว มีพลัง ร้อนแรง มุ่งมั่น ไม่ยอมแพ้",
        "personality_en": "Brave, decisive, energetic, passionate, determined, never gives up",
        "lucky_number": [3, 8],
        "guardian_direction": "ทิศตะวันออกเฉียงใต้ (Southeast)",
        "lucky_gem": "ปะการัง (Coral)"
    },
    3: {  # Wednesday - วันพุธ
        "day_th": "วันพุธ",
        "day_en": "Wednesday",
        "color": "เขียว (Green)",
        "color_hex": "#00AA00",
        "lucky_color": "ชมพู (Pink)",
        "lucky_color_hex": "#FF69B4",
        "unlucky_color": "เหลือง (Yellow)",
        "planet": "พระพุธ (Mercury)",
        "element_th": "ธาตุลม",
        "personality_th": "ฉลาด ช่างพูด มีไหวพริบ เรียนรู้เร็ว มีมนุษยสัมพันธ์ดี ปรับตัวเก่ง",
        "personality_en": "Intelligent, eloquent, witty, quick learner, good social skills, adaptable",
        "lucky_number": [4, 7],
        "guardian_direction": "ทิศใต้ (South)",
        "lucky_gem": "มรกต (Emerald)"
    },
    4: {  # Thursday - วันพฤหัสบดี
        "day_th": "วันพฤหัสบดี",
        "day_en": "Thursday",
        "color": "ส้ม (Orange)",
        "color_hex": "#FF8C00",
        "lucky_color": "ม่วง (Purple)",
        "lucky_color_hex": "#800080",
        "unlucky_color": "ชมพู (Pink)",
        "planet": "พระพฤหัสบดี (Jupiter)",
        "element_th": "ธาตุดิน",
        "personality_th": "สุขุม มีสติปัญญา ใจบุญ มีเมตตา เป็นที่พึ่งของคนอื่น ชอบเรียนรู้",
        "personality_en": "Calm, wise, charitable, compassionate, dependable, loves learning",
        "lucky_number": [5, 9],
        "guardian_direction": "ทิศตะวันตกเฉียงใต้ (Southwest)",
        "lucky_gem": "บุษราคัม (Yellow Sapphire)"
    },
    5: {  # Friday - วันศุกร์
        "day_th": "วันศุกร์",
        "day_en": "Friday",
        "color": "ฟ้า (Light Blue)",
        "color_hex": "#87CEEB",
        "lucky_color": "ชมพู (Pink)",
        "lucky_color_hex": "#FF69B4",
        "unlucky_color": "ส้ม (Orange)",
        "planet": "พระศุกร์ (Venus)",
        "element_th": "ธาตุน้ำ",
        "personality_th": "รักสวยรักงาม มีเสน่ห์ อ่อนหวาน โรแมนติก ชอบศิลปะ รักความสุข",
        "personality_en": "Aesthetic, charming, sweet, romantic, artistic, pleasure-loving",
        "lucky_number": [6, 1],
        "guardian_direction": "ทิศตะวันตก (West)",
        "lucky_gem": "เพชร (Diamond)"
    },
    6: {  # Saturday - วันเสาร์
        "day_th": "วันเสาร์",
        "day_en": "Saturday",
        "color": "ม่วง (Purple)",
        "color_hex": "#800080",
        "lucky_color": "ดำ (Black)",
        "lucky_color_hex": "#333333",
        "unlucky_color": "เขียว (Green)",
        "planet": "พระเสาร์ (Saturn)",
        "element_th": "ธาตุไฟ",
        "personality_th": "อดทน มุ่งมั่น ขยัน จริงจัง มีความรับผิดชอบ ทำอะไรทำจริง",
        "personality_en": "Patient, determined, diligent, serious, responsible, committed",
        "lucky_number": [7, 2],
        "guardian_direction": "ทิศตะวันตกเฉียงเหนือ (Northwest)",
        "lucky_gem": "ไพลิน (Blue Sapphire)"
    }
}

# ============================================================================
# Thai Birth Year Fortune (ปีนักษัตร - Twelve Year Cycle)
# ============================================================================

THAI_NAKSAT = {
    "Rat": {"th": "ปีชวด (หนู)", "fortune": "ปีนี้การเงินดี มีโอกาสได้ลาภก้อนโต ระวังเรื่องสุขภาพ ควรทำบุญให้มากเพื่อเสริมดวง"},
    "Ox": {"th": "ปีฉลู (วัว)", "fortune": "การงานมั่นคง มีคนคอยช่วยเหลือ ความรักราบรื่น ระวังเรื่องค่าใช้จ่ายที่ไม่จำเป็น"},
    "Tiger": {"th": "ปีขาล (เสือ)", "fortune": "พลังแห่งเสือทำให้คุณมีความกล้า การงานก้าวหน้า แต่ระวังคนอิจฉา ควรสวดมนต์ภาวนาเป็นประจำ"},
    "Rabbit": {"th": "ปีเถาะ (กระต่าย)", "fortune": "ดวงดีเรื่องความรัก มีคนมาหลงรัก การเงินมีเข้ามาเรื่อยๆ ควรระวังการลงทุนที่เสี่ยงเกินไป"},
    "Dragon": {"th": "ปีมะโรง (งูใหญ่)", "fortune": "ดวงแห่งความสำเร็จ การงานรุ่งเรือง มีโอกาสได้เลื่อนตำแหน่ง ระวังเรื่องสุขภาพเรื่องท้อง"},
    "Snake": {"th": "ปีมะเส็ง (งูเล็ก)", "fortune": "ปัญญาแจ่มใส การเรียนรู้สิ่งใหม่จะนำพาโชคดี ระวังเรื่องความลับ ควรทำบุญถวายสังฆทาน"},
    "Horse": {"th": "ปีมะเมีย (ม้า)", "fortune": "การเดินทางนำพาโชคดี มีโอกาสได้พบคนดี ระวังอุบัติเหตุ ควรพกเครื่องรางของขลัง"},
    "Goat": {"th": "ปีมะแม (แพะ)", "fortune": "ดวงดีเรื่องครอบครัว มีความสุขในบ้าน การเงินค่อยๆ ดีขึ้น ควรทำบุญเรื่องอาหาร"},
    "Monkey": {"th": "ปีวอก (ลิง)", "fortune": "สติปัญญาเฉียบแหลม โอกาสดีๆ เข้ามาเรื่อยๆ ระวังคำพูดที่อาจทำร้ายคนอื่น ควรไหว้พระขอพร"},
    "Rooster": {"th": "ปีระกา (ไก่)", "fortune": "การงานรุ่งเรือง มีรายได้เพิ่ม ระวังเรื่องสุขภาพตา ควรทำบุญตักบาตร"},
    "Dog": {"th": "ปีจอ (หมา)", "fortune": "มิตรภาพนำพาโชคดี คนรอบข้างคอยช่วยเหลือ ระวังเรื่องความเครียด ควรนั่งสมาธิ"},
    "Pig": {"th": "ปีกุน (หมู)", "fortune": "ความอุดมสมบูรณ์เข้ามา มีโชคลาภ การเงินดี ระวังเรื่องน้ำหนักตัว ควรทำบุญให้ทานมากๆ"},
}

# ============================================================================
# Thai Hourly Fortune (ยามเกิด)
# ============================================================================

THAI_BIRTH_HOURS = [
    {"range": "06:00-08:29", "name": "ยามเช้า (สุริยะ)", "fortune_th": "เกิดยามสุริยะ ดวงรุ่งเรือง มีพลัง เป็นคนตื่นเช้า ทำอะไรสำเร็จได้ง่าย", "fortune_en": "Born in the Sun hour - prosperous destiny, energetic, early riser, success comes naturally"},
    {"range": "08:30-10:59", "name": "ยามสาย (จันทระ)", "fortune_th": "เกิดยามจันทระ มีเสน่ห์ อ่อนโยน คนรักหลง ดวงดีเรื่องความรัก", "fortune_en": "Born in the Moon hour - charming, gentle, attractive, lucky in love"},
    {"range": "11:00-13:29", "name": "ยามเที่ยง (อังคาร)", "fortune_th": "เกิดยามอังคาร มีความกล้า เด็ดเดี่ยว ทำอะไรจริงจัง ดวงดีเรื่องการงาน", "fortune_en": "Born in the Mars hour - brave, decisive, serious, lucky in career"},
    {"range": "13:30-15:59", "name": "ยามบ่าย (พุทธะ)", "fortune_th": "เกิดยามพุทธะ ฉลาด มีปัญญา เรียนรู้เร็ว ดวงดีเรื่องการศึกษา", "fortune_en": "Born in the Mercury hour - intelligent, wise, quick learner, lucky in education"},
    {"range": "16:00-18:29", "name": "ยามเย็น (พฤหัส)", "fortune_th": "เกิดยามพฤหัส ใจบุญ มีเมตตา เป็นที่รักของคนรอบข้าง ดวงดีเรื่องครอบครัว", "fortune_en": "Born in the Jupiter hour - charitable, compassionate, beloved, lucky in family"},
    {"range": "18:30-20:59", "name": "ยามค่ำ (ศุกระ)", "fortune_th": "เกิดยามศุกระ รักสวยรักงาม มีรสนิยม ดวงดีเรื่องเงินทอง", "fortune_en": "Born in the Venus hour - aesthetic, tasteful, lucky in wealth"},
    {"range": "21:00-23:29", "name": "ยามดึก (เสารี)", "fortune_th": "เกิดยามเสารี อดทน มุ่งมั่น ทำอะไรสำเร็จในระยะยาว ดวงดีเรื่องอสังหาริมทรัพย์", "fortune_en": "Born in the Saturn hour - patient, determined, long-term success, lucky in property"},
    {"range": "23:30-05:59", "name": "ยามดึกสงัด (ราหู)", "fortune_th": "เกิดยามราหู ลึกลับ มีพลังพิเศษ สัญชาตญาณแม่นยำ ดวงดีเรื่องโชคลาภ", "fortune_en": "Born in the Rahu hour - mysterious, special powers, accurate intuition, lucky in fortune"},
]

# ============================================================================
# Advice and Recommendations
# ============================================================================

THAI_MERIT_ADVICE = {
    0: "ควรถวายสังฆทาน ทำบุญตักบาตร และสวดมนต์บทอาทิตยาธิคุณ",
    1: "ควรถวายดอกบัว ทำบุญเลี้ยงพระ และสวดมนต์บทจันทร์คาถา",
    2: "ควรถวายอาหารเผ็ด ทำบุญปล่อยนก และสวดมนต์บทอังคารคาถา",
    3: "ควรถวายผลไม้ ทำบุญถวายหนังสือ และสวดมนต์บทพุทธคาถา",
    4: "ควรถวายผ้าเหลือง ทำบุญสร้างโบสถ์ และสวดมนต์บทพฤหัสคาถา",
    5: "ควรถวายดอกไม้หอม ทำบุญช่วยสัตว์ และสวดมนต์บทศุกร์คาถา",
    6: "ควรถวายน้ำมันตะเกียง ทำบุญสร้างพระ และสวดมนต์บทเสาร์คาถา",
}


# ============================================================================
# Core Functions
# ============================================================================

def get_chinese_zodiac(year):
    """Get Chinese zodiac animal and element for a given year."""
    idx = year % 12
    animal_en = CHINESE_ZODIAC_ANIMALS[idx]
    animal_th = CHINESE_ZODIAC_ANIMALS_TH[idx]
    emoji = CHINESE_ZODIAC_EMOJI[idx]

    element_idx = year % 10
    element_en = CHINESE_ELEMENTS[element_idx]
    element_th = CHINESE_ELEMENTS_TH[element_en]

    return {
        "animal_en": animal_en,
        "animal_th": animal_th,
        "emoji": emoji,
        "element_en": element_en,
        "element_th": element_th,
        "personality": ZODIAC_PERSONALITIES[animal_en],
        "element_traits": ELEMENT_TRAITS[element_en],
        "compatibility": ZODIAC_COMPATIBILITY[animal_en],
        "thai_naksat": THAI_NAKSAT[animal_en]
    }


def get_birth_hour_fortune(hour, minute):
    """Get Thai birth hour fortune."""
    time_val = hour * 60 + minute

    if 360 <= time_val < 510:      # 06:00-08:29
        return THAI_BIRTH_HOURS[0]
    elif 510 <= time_val < 660:     # 08:30-10:59
        return THAI_BIRTH_HOURS[1]
    elif 660 <= time_val < 810:     # 11:00-13:29
        return THAI_BIRTH_HOURS[2]
    elif 810 <= time_val < 960:     # 13:30-15:59
        return THAI_BIRTH_HOURS[3]
    elif 960 <= time_val < 1110:    # 16:00-18:29
        return THAI_BIRTH_HOURS[4]
    elif 1110 <= time_val < 1260:   # 18:30-20:59
        return THAI_BIRTH_HOURS[5]
    elif 1260 <= time_val < 1410:   # 21:00-23:29
        return THAI_BIRTH_HOURS[6]
    else:                            # 23:30-05:59
        return THAI_BIRTH_HOURS[7]


def calculate_life_path_number(birth_date):
    """Calculate numerology life path number."""
    date_str = birth_date.strftime("%d%m%Y")
    total = sum(int(d) for d in date_str)
    while total > 9 and total not in (11, 22, 33):
        total = sum(int(d) for d in str(total))
    return total


LIFE_PATH_MEANINGS = {
    1: {"en": "The Leader - Independent, ambitious, innovative. You are destined to lead and create.", "th": "ผู้นำ - เป็นอิสระ ทะเยอทะยาน มีนวัตกรรม คุณถูกกำหนดให้เป็นผู้นำและสร้างสรรค์"},
    2: {"en": "The Diplomat - Cooperative, sensitive, balanced. You bring harmony and peace.", "th": "นักการทูต - ร่วมมือ อ่อนไหว สมดุล คุณนำความกลมกลืนและสันติสุข"},
    3: {"en": "The Communicator - Creative, expressive, joyful. You inspire others with your words.", "th": "นักสื่อสาร - สร้างสรรค์ แสดงออก สนุกสนาน คุณสร้างแรงบันดาลใจด้วยคำพูด"},
    4: {"en": "The Builder - Practical, stable, disciplined. You create strong foundations.", "th": "ผู้สร้าง - ปฏิบัติได้จริง มั่นคง มีวินัย คุณสร้างรากฐานที่แข็งแกร่ง"},
    5: {"en": "The Adventurer - Free-spirited, dynamic, versatile. You thrive on change.", "th": "นักผจญภัย - จิตวิญญาณเสรี มีพลัง อเนกประสงค์ คุณเจริญงอกงามจากการเปลี่ยนแปลง"},
    6: {"en": "The Nurturer - Responsible, loving, protective. You care deeply for family.", "th": "ผู้เลี้ยงดู - รับผิดชอบ เปี่ยมรัก ปกป้อง คุณดูแลครอบครัวอย่างลึกซึ้ง"},
    7: {"en": "The Seeker - Analytical, introspective, spiritual. You seek deeper truths.", "th": "ผู้แสวงหา - วิเคราะห์ พินิจภายใน จิตวิญญาณ คุณแสวงหาความจริงที่ลึกซึ้ง"},
    8: {"en": "The Powerhouse - Ambitious, authoritative, successful. You are destined for achievement.", "th": "ผู้ทรงอำนาจ - ทะเยอทะยาน มีอำนาจ สำเร็จ คุณถูกกำหนดให้ประสบความสำเร็จ"},
    9: {"en": "The Humanitarian - Compassionate, generous, wise. You serve a higher purpose.", "th": "นักมนุษยธรรม - เมตตา ใจกว้าง รอบรู้ คุณรับใช้จุดประสงค์ที่สูงกว่า"},
    11: {"en": "The Illuminator (Master Number) - Intuitive, spiritual, inspiring. You have extraordinary insight.", "th": "ผู้ส่องสว่าง (เลขมาสเตอร์) - สัญชาตญาณ จิตวิญญาณ สร้างแรงบันดาลใจ มีวิสัยทัศน์พิเศษ"},
    22: {"en": "The Master Builder (Master Number) - Visionary, practical, powerful. You can manifest great dreams.", "th": "สถาปนิกแห่งจักรวาล (เลขมาสเตอร์) - มีวิสัยทัศน์ ปฏิบัติได้จริง ทรงพลัง สามารถทำฝันยิ่งใหญ่ให้เป็นจริง"},
    33: {"en": "The Master Teacher (Master Number) - Selfless, spiritual, devoted. You uplift humanity.", "th": "ครูผู้ยิ่งใหญ่ (เลขมาสเตอร์) - ไม่เห็นแก่ตัว จิตวิญญาณ อุทิศตน คุณยกระดับมนุษยชาติ"},
}


def get_full_fortune(birth_date_str, birth_time_str=None):
    """
    Generate a comprehensive fortune reading.

    Args:
        birth_date_str: Date string in YYYY-MM-DD format
        birth_time_str: Time string in HH:MM format (optional)

    Returns:
        Dictionary with complete fortune reading
    """
    birth_date = datetime.strptime(birth_date_str, "%Y-%m-%d").date()
    year = birth_date.year
    weekday = birth_date.weekday()
    # Python weekday: 0=Monday, we need 0=Sunday for Thai system
    thai_weekday = (weekday + 1) % 7

    # Chinese Zodiac
    zodiac = get_chinese_zodiac(year)

    # Thai Day Fortune
    day_fortune = THAI_DAY_FORTUNE[thai_weekday]

    # Life Path Number
    life_path = calculate_life_path_number(birth_date)
    life_path_meaning = LIFE_PATH_MEANINGS.get(life_path, LIFE_PATH_MEANINGS[9])

    # Birth Hour Fortune
    hour_fortune = None
    if birth_time_str:
        parts = birth_time_str.split(":")
        hour = int(parts[0])
        minute = int(parts[1]) if len(parts) > 1 else 0
        hour_fortune = get_birth_hour_fortune(hour, minute)

    # Age calculation
    today = date.today()
    age = today.year - birth_date.year
    if (today.month, today.day) < (birth_date.month, birth_date.day):
        age -= 1

    # Merit advice
    merit_advice = THAI_MERIT_ADVICE[thai_weekday]

    # Compile result
    result = {
        "birth_date": birth_date_str,
        "birth_time": birth_time_str,
        "age": age,
        "weekday": day_fortune["day_en"],
        "weekday_th": day_fortune["day_th"],

        # Chinese Zodiac
        "zodiac_animal": zodiac["animal_en"],
        "zodiac_animal_th": zodiac["animal_th"],
        "zodiac_emoji": zodiac["emoji"],
        "zodiac_element": zodiac["element_en"],
        "zodiac_element_th": zodiac["element_th"],
        "zodiac_personality": zodiac["personality"],
        "zodiac_element_traits": zodiac["element_traits"],
        "zodiac_compatibility": zodiac["compatibility"],
        "thai_naksat": zodiac["thai_naksat"],

        # Thai Day Fortune
        "birth_color": day_fortune["color"],
        "birth_color_hex": day_fortune["color_hex"],
        "lucky_color": day_fortune["lucky_color"],
        "lucky_color_hex": day_fortune["lucky_color_hex"],
        "unlucky_color": day_fortune["unlucky_color"],
        "planet": day_fortune["planet"],
        "thai_element": day_fortune["element_th"],
        "day_personality_th": day_fortune["personality_th"],
        "day_personality_en": day_fortune["personality_en"],
        "lucky_numbers": day_fortune["lucky_number"],
        "guardian_direction": day_fortune["guardian_direction"],
        "lucky_gem": day_fortune["lucky_gem"],

        # Numerology
        "life_path_number": life_path,
        "life_path_meaning": life_path_meaning,

        # Birth Hour
        "hour_fortune": hour_fortune,

        # Advice
        "merit_advice": merit_advice,
    }

    return result


def generate_daily_guidance(fortune_data):
    """Generate a personalized daily guidance message based on fortune data."""
    today = date.today()
    today_weekday = today.weekday()
    thai_today_weekday = (today_weekday + 1) % 7
    today_fortune = THAI_DAY_FORTUNE[thai_today_weekday]

    animal = fortune_data["zodiac_animal"]
    element = fortune_data["zodiac_element"]

    guidance = {
        "today_date": today.strftime("%Y-%m-%d"),
        "today_day_th": today_fortune["day_th"],
        "today_day_en": today_fortune["day_en"],
        "today_color": today_fortune["color"],
        "today_color_hex": today_fortune["color_hex"],
        "today_lucky_color": today_fortune["lucky_color"],
        "message_th": f"สวัสดีค่ะ ท่านผู้เกิดปี{fortune_data['thai_naksat']['th']} "
                      f"วันนี้{today_fortune['day_th']} "
                      f"สี{today_fortune['color']} เป็นสีประจำวัน "
                      f"แนะนำให้สวมใส่สี{today_fortune['lucky_color']}เพื่อเสริมดวง "
                      f"เลขมงคลวันนี้คือ {today_fortune['lucky_number']}",
        "message_en": f"Hello! As a {element} {animal}, today ({today_fortune['day_en']}) "
                      f"the color of the day is {today_fortune['color']}. "
                      f"Wear {today_fortune['lucky_color']} for good luck. "
                      f"Lucky numbers today: {today_fortune['lucky_number']}"
    }

    return guidance
