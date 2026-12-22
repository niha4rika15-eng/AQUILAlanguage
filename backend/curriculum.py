"""Pre-seeded curriculum data for Aquila language learning app.

Structure:
- languages: 7 supported languages
- Each language has a list of units (skills)
- Each unit has a list of exercises (listen or speak)
"""

# BCP-47 codes for browser SpeechSynthesis / SpeechRecognition
LANGUAGES = [
    {"code": "it", "name": "Italian", "flag": "🇮🇹", "bcp47": "it-IT", "greeting": "Ciao"},
    {"code": "es", "name": "Spanish", "flag": "🇪🇸", "bcp47": "es-ES", "greeting": "Hola"},
    {"code": "de", "name": "German", "flag": "🇩🇪", "bcp47": "de-DE", "greeting": "Hallo"},
    {"code": "fr", "name": "French", "flag": "🇫🇷", "bcp47": "fr-FR", "greeting": "Bonjour"},
    {"code": "zh", "name": "Chinese", "flag": "🇨🇳", "bcp47": "zh-CN", "greeting": "你好"},
    {"code": "ja", "name": "Japanese", "flag": "🇯🇵", "bcp47": "ja-JP", "greeting": "こんにちは"},
    {"code": "mr", "name": "Marathi", "flag": "🇮🇳", "bcp47": "mr-IN", "greeting": "नमस्कार"},
]


def _unit(uid, title, icon, exercises):
    return {"id": uid, "title": title, "icon": icon, "exercises": exercises}


def _listen(phrase, translation, options, phonetic=None):
    return {
        "type": "listen",
        "phrase": phrase,
        "translation": translation,
        "options": options,
        "phonetic": phonetic or phrase,
    }


def _speak(phrase, translation, accepted, phonetic=None):
    """`accepted` is a list of lowercased accepted transcripts (fuzzy)."""
    return {
        "type": "speak",
        "phrase": phrase,
        "translation": translation,
        "accepted": [a.lower() for a in accepted],
        "phonetic": phonetic or phrase,
    }


def _build(phrase, translation, target_words, distractors=None, phonetic=None):
    """User hears `phrase` in target language and taps English `target_words` in order."""
    return {
        "type": "build",
        "phrase": phrase,
        "translation": translation,
        "target_words": target_words,
        "distractors": distractors or [],
        "phonetic": phonetic or phrase,
    }


# 5 units per language, each with ~5 exercises mixing listen/speak
CURRICULUM = {
    "it": [
        _unit("basics", "Basics", "sparkles", [
            _listen("Ciao", "Hello", ["Hello", "Goodbye", "Thank you", "Please"]),
            _speak("Ciao", "Hello", ["ciao", "chao"]),
            _listen("Grazie", "Thank you", ["Sorry", "Thank you", "Yes", "Hello"]),
            _speak("Grazie", "Thank you", ["grazie", "gratzie"]),
            _listen("Per favore", "Please", ["Please", "Thanks", "Excuse me", "Sorry"]),
        ]),
        _unit("greetings", "Greetings", "hand", [
            _listen("Buongiorno", "Good morning", ["Good night", "Good morning", "Good evening", "Goodbye"]),
            _speak("Buongiorno", "Good morning", ["buongiorno", "bon giorno", "buon giorno"]),
            _listen("Buonasera", "Good evening", ["Good morning", "Good night", "Good evening", "Hello"]),
            _speak("Come stai?", "How are you?", ["come stai", "come stai?"]),
            _listen("Arrivederci", "Goodbye", ["Hello", "Please", "Goodbye", "See you"]),
        ]),
        _unit("food", "Food", "utensils", [
            _listen("Acqua", "Water", ["Bread", "Water", "Wine", "Cheese"]),
            _speak("Pizza", "Pizza", ["pizza"]),
            _listen("Pane", "Bread", ["Cheese", "Water", "Bread", "Milk"]),
            _speak("Vino", "Wine", ["vino", "veno"]),
            _listen("Formaggio", "Cheese", ["Bread", "Cheese", "Wine", "Water"]),
        ]),
        _unit("travel", "Travel", "plane", [
            _listen("Dove?", "Where?", ["What?", "Where?", "When?", "Who?"]),
            _speak("Grazie mille", "Thanks a lot", ["grazie mille", "grazie milia"]),
            _listen("Aiuto!", "Help!", ["Stop!", "Help!", "Wait!", "Look!"]),
            _speak("Buon viaggio", "Have a good trip", ["buon viaggio", "bon viaggio"]),
            _listen("Stazione", "Station", ["Airport", "Station", "Hotel", "Bus"]),
        ]),
        _unit("family", "Family", "users", [
            _listen("Famiglia", "Family", ["Friend", "Family", "House", "Love"]),
            _speak("Mamma", "Mom", ["mamma", "mama"]),
            _listen("Papà", "Dad", ["Brother", "Sister", "Dad", "Mom"]),
            _speak("Amore", "Love", ["amore", "amoray"]),
            _listen("Fratello", "Brother", ["Sister", "Brother", "Son", "Daughter"]),
        ]),
    ],
    "es": [
        _unit("basics", "Basics", "sparkles", [
            _listen("Hola", "Hello", ["Hello", "Goodbye", "Thank you", "Please"]),
            _speak("Hola", "Hello", ["hola", "ola"]),
            _listen("Gracias", "Thank you", ["Please", "Thank you", "Sorry", "Hello"]),
            _speak("Gracias", "Thank you", ["gracias", "grassias"]),
            _listen("Por favor", "Please", ["Thank you", "Please", "Sorry", "Yes"]),
        ]),
        _unit("greetings", "Greetings", "hand", [
            _listen("Buenos días", "Good morning", ["Good night", "Good morning", "Good evening", "Goodbye"]),
            _speak("Buenos días", "Good morning", ["buenos dias", "buenos días"]),
            _listen("Buenas noches", "Good night", ["Good morning", "Good night", "Good evening", "Hello"]),
            _speak("¿Cómo estás?", "How are you?", ["como estas", "cómo estás", "como estas?"]),
            _listen("Adiós", "Goodbye", ["Hello", "Please", "Goodbye", "See you"]),
        ]),
        _unit("food", "Food", "utensils", [
            _listen("Agua", "Water", ["Bread", "Water", "Wine", "Cheese"]),
            _speak("Pan", "Bread", ["pan", "pane"]),
            _listen("Leche", "Milk", ["Cheese", "Water", "Bread", "Milk"]),
            _speak("Vino", "Wine", ["vino", "veno"]),
            _listen("Queso", "Cheese", ["Bread", "Cheese", "Wine", "Water"]),
        ]),
        _unit("travel", "Travel", "plane", [
            _listen("¿Dónde?", "Where?", ["What?", "Where?", "When?", "Who?"]),
            _speak("Muchas gracias", "Thanks a lot", ["muchas gracias", "mucha gracias"]),
            _listen("¡Ayuda!", "Help!", ["Stop!", "Help!", "Wait!", "Look!"]),
            _speak("Buen viaje", "Have a good trip", ["buen viaje", "buen viahe"]),
            _listen("Estación", "Station", ["Airport", "Station", "Hotel", "Bus"]),
        ]),
        _unit("family", "Family", "users", [
            _listen("Familia", "Family", ["Friend", "Family", "House", "Love"]),
            _speak("Mamá", "Mom", ["mama", "mamá"]),
            _listen("Papá", "Dad", ["Brother", "Sister", "Dad", "Mom"]),
            _speak("Amor", "Love", ["amor", "amore"]),
            _listen("Hermano", "Brother", ["Sister", "Brother", "Son", "Daughter"]),
        ]),
    ],
    "de": [
        _unit("basics", "Basics", "sparkles", [
            _listen("Hallo", "Hello", ["Hello", "Goodbye", "Thank you", "Please"]),
            _speak("Hallo", "Hello", ["hallo", "hello"]),
            _listen("Danke", "Thank you", ["Please", "Thank you", "Sorry", "Hello"]),
            _speak("Danke", "Thank you", ["danke", "donka"]),
            _listen("Bitte", "Please", ["Thank you", "Please", "Sorry", "Yes"]),
        ]),
        _unit("greetings", "Greetings", "hand", [
            _listen("Guten Morgen", "Good morning", ["Good night", "Good morning", "Good evening", "Goodbye"]),
            _speak("Guten Morgen", "Good morning", ["guten morgen", "gooten morgen"]),
            _listen("Gute Nacht", "Good night", ["Good morning", "Good night", "Good evening", "Hello"]),
            _speak("Wie geht's?", "How are you?", ["wie geht's", "wie gehts", "vee gets"]),
            _listen("Tschüss", "Bye", ["Hello", "Please", "Bye", "See you"]),
        ]),
        _unit("food", "Food", "utensils", [
            _listen("Wasser", "Water", ["Bread", "Water", "Wine", "Cheese"]),
            _speak("Brot", "Bread", ["brot", "broat"]),
            _listen("Milch", "Milk", ["Cheese", "Water", "Bread", "Milk"]),
            _speak("Wein", "Wine", ["wein", "vine", "wine"]),
            _listen("Käse", "Cheese", ["Bread", "Cheese", "Wine", "Water"]),
        ]),
        _unit("travel", "Travel", "plane", [
            _listen("Wo?", "Where?", ["What?", "Where?", "When?", "Who?"]),
            _speak("Vielen Dank", "Thanks a lot", ["vielen dank", "feelen dank"]),
            _listen("Hilfe!", "Help!", ["Stop!", "Help!", "Wait!", "Look!"]),
            _speak("Gute Reise", "Have a good trip", ["gute reise", "goote reise"]),
            _listen("Bahnhof", "Station", ["Airport", "Station", "Hotel", "Bus"]),
        ]),
        _unit("family", "Family", "users", [
            _listen("Familie", "Family", ["Friend", "Family", "House", "Love"]),
            _speak("Mama", "Mom", ["mama", "mom"]),
            _listen("Papa", "Dad", ["Brother", "Sister", "Dad", "Mom"]),
            _speak("Liebe", "Love", ["liebe", "leebe"]),
            _listen("Bruder", "Brother", ["Sister", "Brother", "Son", "Daughter"]),
        ]),
    ],
    "fr": [
        _unit("basics", "Basics", "sparkles", [
            _listen("Bonjour", "Hello", ["Hello", "Goodbye", "Thank you", "Please"]),
            _speak("Bonjour", "Hello", ["bonjour", "bon jour"]),
            _listen("Merci", "Thank you", ["Please", "Thank you", "Sorry", "Hello"]),
            _speak("Merci", "Thank you", ["merci", "mercy"]),
            _listen("S'il vous plaît", "Please", ["Thank you", "Please", "Sorry", "Yes"]),
        ]),
        _unit("greetings", "Greetings", "hand", [
            _listen("Bonsoir", "Good evening", ["Good night", "Good morning", "Good evening", "Goodbye"]),
            _speak("Bonsoir", "Good evening", ["bonsoir", "bon soir"]),
            _listen("Bonne nuit", "Good night", ["Good morning", "Good night", "Good evening", "Hello"]),
            _speak("Comment ça va?", "How are you?", ["comment ca va", "comment ça va"]),
            _listen("Au revoir", "Goodbye", ["Hello", "Please", "Goodbye", "See you"]),
        ]),
        _unit("food", "Food", "utensils", [
            _listen("Eau", "Water", ["Bread", "Water", "Wine", "Cheese"]),
            _speak("Pain", "Bread", ["pain", "pan"]),
            _listen("Lait", "Milk", ["Cheese", "Water", "Bread", "Milk"]),
            _speak("Vin", "Wine", ["vin", "van"]),
            _listen("Fromage", "Cheese", ["Bread", "Cheese", "Wine", "Water"]),
        ]),
        _unit("travel", "Travel", "plane", [
            _listen("Où?", "Where?", ["What?", "Where?", "When?", "Who?"]),
            _speak("Merci beaucoup", "Thanks a lot", ["merci beaucoup", "mercy boku"]),
            _listen("Au secours!", "Help!", ["Stop!", "Help!", "Wait!", "Look!"]),
            _speak("Bon voyage", "Have a good trip", ["bon voyage", "bon vwayaj"]),
            _listen("Gare", "Station", ["Airport", "Station", "Hotel", "Bus"]),
        ]),
        _unit("family", "Family", "users", [
            _listen("Famille", "Family", ["Friend", "Family", "House", "Love"]),
            _speak("Maman", "Mom", ["maman", "mama"]),
            _listen("Papa", "Dad", ["Brother", "Sister", "Dad", "Mom"]),
            _speak("Amour", "Love", ["amour", "amor"]),
            _listen("Frère", "Brother", ["Sister", "Brother", "Son", "Daughter"]),
        ]),
    ],
    "zh": [
        _unit("basics", "Basics", "sparkles", [
            _listen("你好", "Hello", ["Hello", "Goodbye", "Thank you", "Please"], phonetic="Nǐ hǎo"),
            _speak("你好", "Hello", ["ni hao", "nihao", "你好"], phonetic="Nǐ hǎo"),
            _listen("谢谢", "Thank you", ["Please", "Thank you", "Sorry", "Hello"], phonetic="Xièxiè"),
            _speak("谢谢", "Thank you", ["xie xie", "xiexie", "谢谢"], phonetic="Xièxiè"),
            _listen("请", "Please", ["Thank you", "Please", "Sorry", "Yes"], phonetic="Qǐng"),
        ]),
        _unit("greetings", "Greetings", "hand", [
            _listen("早上好", "Good morning", ["Good night", "Good morning", "Good evening", "Goodbye"], phonetic="Zǎoshang hǎo"),
            _speak("早上好", "Good morning", ["zaoshang hao", "早上好"], phonetic="Zǎoshang hǎo"),
            _listen("晚安", "Good night", ["Good morning", "Good night", "Good evening", "Hello"], phonetic="Wǎn'ān"),
            _speak("你好吗", "How are you?", ["ni hao ma", "你好吗"], phonetic="Nǐ hǎo ma"),
            _listen("再见", "Goodbye", ["Hello", "Please", "Goodbye", "See you"], phonetic="Zàijiàn"),
        ]),
        _unit("food", "Food", "utensils", [
            _listen("水", "Water", ["Bread", "Water", "Wine", "Cheese"], phonetic="Shuǐ"),
            _speak("茶", "Tea", ["cha", "茶"], phonetic="Chá"),
            _listen("米饭", "Rice", ["Cheese", "Water", "Rice", "Milk"], phonetic="Mǐfàn"),
            _speak("面条", "Noodles", ["mian tiao", "面条"], phonetic="Miàntiáo"),
            _listen("牛奶", "Milk", ["Bread", "Cheese", "Milk", "Water"], phonetic="Niúnǎi"),
        ]),
        _unit("travel", "Travel", "plane", [
            _listen("哪里", "Where?", ["What?", "Where?", "When?", "Who?"], phonetic="Nǎlǐ"),
            _speak("非常感谢", "Thanks a lot", ["fei chang gan xie", "非常感谢"], phonetic="Fēicháng gǎnxiè"),
            _listen("救命", "Help!", ["Stop!", "Help!", "Wait!", "Look!"], phonetic="Jiùmìng"),
            _speak("旅途愉快", "Have a good trip", ["lv tu yu kuai", "旅途愉快"], phonetic="Lǚtú yúkuài"),
            _listen("车站", "Station", ["Airport", "Station", "Hotel", "Bus"], phonetic="Chēzhàn"),
        ]),
        _unit("family", "Family", "users", [
            _listen("家庭", "Family", ["Friend", "Family", "House", "Love"], phonetic="Jiātíng"),
            _speak("妈妈", "Mom", ["ma ma", "mama", "妈妈"], phonetic="Māma"),
            _listen("爸爸", "Dad", ["Brother", "Sister", "Dad", "Mom"], phonetic="Bàba"),
            _speak("爱", "Love", ["ai", "爱"], phonetic="Ài"),
            _listen("哥哥", "Older brother", ["Sister", "Older brother", "Son", "Daughter"], phonetic="Gēge"),
        ]),
    ],
    "ja": [
        _unit("basics", "Basics", "sparkles", [
            _listen("こんにちは", "Hello", ["Hello", "Goodbye", "Thank you", "Please"], phonetic="Konnichiwa"),
            _speak("こんにちは", "Hello", ["konnichiwa", "konichiwa", "こんにちは"], phonetic="Konnichiwa"),
            _listen("ありがとう", "Thank you", ["Please", "Thank you", "Sorry", "Hello"], phonetic="Arigatō"),
            _speak("ありがとう", "Thank you", ["arigato", "arigatou", "ありがとう"], phonetic="Arigatō"),
            _listen("お願いします", "Please", ["Thank you", "Please", "Sorry", "Yes"], phonetic="Onegai shimasu"),
        ]),
        _unit("greetings", "Greetings", "hand", [
            _listen("おはよう", "Good morning", ["Good night", "Good morning", "Good evening", "Goodbye"], phonetic="Ohayō"),
            _speak("おはよう", "Good morning", ["ohayo", "ohayou", "おはよう"], phonetic="Ohayō"),
            _listen("おやすみ", "Good night", ["Good morning", "Good night", "Good evening", "Hello"], phonetic="Oyasumi"),
            _speak("元気ですか", "How are you?", ["genki desu ka", "元気ですか"], phonetic="Genki desu ka"),
            _listen("さようなら", "Goodbye", ["Hello", "Please", "Goodbye", "See you"], phonetic="Sayōnara"),
        ]),
        _unit("food", "Food", "utensils", [
            _listen("水", "Water", ["Bread", "Water", "Wine", "Cheese"], phonetic="Mizu"),
            _speak("お茶", "Tea", ["ocha", "お茶"], phonetic="Ocha"),
            _listen("ご飯", "Rice", ["Cheese", "Water", "Rice", "Milk"], phonetic="Gohan"),
            _speak("寿司", "Sushi", ["sushi", "寿司"], phonetic="Sushi"),
            _listen("牛乳", "Milk", ["Bread", "Cheese", "Milk", "Water"], phonetic="Gyūnyū"),
        ]),
        _unit("travel", "Travel", "plane", [
            _listen("どこ", "Where?", ["What?", "Where?", "When?", "Who?"], phonetic="Doko"),
            _speak("どうもありがとう", "Thanks a lot", ["domo arigato", "どうもありがとう"], phonetic="Dōmo arigatō"),
            _listen("助けて", "Help!", ["Stop!", "Help!", "Wait!", "Look!"], phonetic="Tasukete"),
            _speak("良い旅を", "Have a good trip", ["yoi tabi wo", "良い旅を"], phonetic="Yoi tabi wo"),
            _listen("駅", "Station", ["Airport", "Station", "Hotel", "Bus"], phonetic="Eki"),
        ]),
        _unit("family", "Family", "users", [
            _listen("家族", "Family", ["Friend", "Family", "House", "Love"], phonetic="Kazoku"),
            _speak("お母さん", "Mom", ["okaasan", "お母さん"], phonetic="Okāsan"),
            _listen("お父さん", "Dad", ["Brother", "Sister", "Dad", "Mom"], phonetic="Otōsan"),
            _speak("愛", "Love", ["ai", "愛"], phonetic="Ai"),
            _listen("兄", "Older brother", ["Sister", "Older brother", "Son", "Daughter"], phonetic="Ani"),
        ]),
    ],
    "mr": [
        _unit("basics", "Basics", "sparkles", [
            _listen("नमस्कार", "Hello", ["Hello", "Goodbye", "Thank you", "Please"], phonetic="Namaskār"),
            _speak("नमस्कार", "Hello", ["namaskar", "namaste", "नमस्कार"], phonetic="Namaskār"),
            _listen("धन्यवाद", "Thank you", ["Please", "Thank you", "Sorry", "Hello"], phonetic="Dhanyavād"),
            _speak("धन्यवाद", "Thank you", ["dhanyavad", "dhanyawad", "धन्यवाद"], phonetic="Dhanyavād"),
            _listen("कृपया", "Please", ["Thank you", "Please", "Sorry", "Yes"], phonetic="Krupayā"),
        ]),
        _unit("greetings", "Greetings", "hand", [
            _listen("सुप्रभात", "Good morning", ["Good night", "Good morning", "Good evening", "Goodbye"], phonetic="Suprabhāt"),
            _speak("सुप्रभात", "Good morning", ["suprabhat", "सुप्रभात"], phonetic="Suprabhāt"),
            _listen("शुभ रात्री", "Good night", ["Good morning", "Good night", "Good evening", "Hello"], phonetic="Shubh rātri"),
            _speak("कसे आहात", "How are you?", ["kase ahat", "कसे आहात"], phonetic="Kase āhāt"),
            _listen("पुन्हा भेटू", "See you again", ["Hello", "Please", "See you again", "Sorry"], phonetic="Punhā bheṭū"),
        ]),
        _unit("food", "Food", "utensils", [
            _listen("पाणी", "Water", ["Bread", "Water", "Wine", "Cheese"], phonetic="Pāṇī"),
            _speak("चहा", "Tea", ["chaha", "चहा"], phonetic="Chahā"),
            _listen("भात", "Rice", ["Cheese", "Water", "Rice", "Milk"], phonetic="Bhāt"),
            _speak("पोळी", "Bread", ["poli", "पोळी"], phonetic="Poḷī"),
            _listen("दूध", "Milk", ["Bread", "Cheese", "Milk", "Water"], phonetic="Dūdh"),
        ]),
        _unit("travel", "Travel", "plane", [
            _listen("कुठे", "Where?", ["What?", "Where?", "When?", "Who?"], phonetic="Kuṭhe"),
            _speak("खूप धन्यवाद", "Thanks a lot", ["khup dhanyavad", "खूप धन्यवाद"], phonetic="Khūp dhanyavād"),
            _listen("मदत करा", "Help!", ["Stop!", "Help!", "Wait!", "Look!"], phonetic="Madat karā"),
            _speak("शुभ प्रवास", "Have a good trip", ["shubh pravas", "शुभ प्रवास"], phonetic="Shubh pravās"),
            _listen("स्थानक", "Station", ["Airport", "Station", "Hotel", "Bus"], phonetic="Sthānak"),
        ]),
        _unit("family", "Family", "users", [
            _listen("कुटुंब", "Family", ["Friend", "Family", "House", "Love"], phonetic="Kuṭumb"),
            _speak("आई", "Mom", ["aai", "आई"], phonetic="Āī"),
            _listen("बाबा", "Dad", ["Brother", "Sister", "Dad", "Mom"], phonetic="Bābā"),
            _speak("प्रेम", "Love", ["prem", "प्रेम"], phonetic="Prem"),
            _listen("भाऊ", "Brother", ["Sister", "Brother", "Son", "Daughter"], phonetic="Bhāū"),
        ]),
    ],
}


def get_language_meta(code: str):
    for lang in LANGUAGES:
        if lang["code"] == code:
            return lang
    return None


# ----- Additional content: build exercises + Numbers/Colors units -----

# For each language, one build exercise per existing unit id.
# Format: (target_phrase, translation, target_words_in_order, distractors, phonetic)
_BUILD_EXERCISES = {
    "it": {
        "basics": ("Ciao amico", "Hello my friend", ["Hello", "my", "friend"], ["goodbye", "please"], None),
        "greetings": ("Buongiorno a tutti", "Good morning everyone", ["Good", "morning", "everyone"], ["night", "evening"], None),
        "food": ("Vorrei del pane", "I would like some bread", ["I", "would", "like", "some", "bread"], ["water", "wine"], None),
        "travel": ("Dov'è la stazione?", "Where is the station?", ["Where", "is", "the", "station"], ["airport", "hotel"], None),
        "family": ("La mia famiglia", "This is my family", ["This", "is", "my", "family"], ["friend", "brother"], None),
    },
    "es": {
        "basics": ("Hola amigo", "Hello my friend", ["Hello", "my", "friend"], ["goodbye", "please"], None),
        "greetings": ("Buenos días a todos", "Good morning everyone", ["Good", "morning", "everyone"], ["night", "evening"], None),
        "food": ("Quiero un poco de pan", "I want some bread", ["I", "want", "some", "bread"], ["water", "wine"], None),
        "travel": ("¿Dónde está la estación?", "Where is the station?", ["Where", "is", "the", "station"], ["airport", "hotel"], None),
        "family": ("Esta es mi familia", "This is my family", ["This", "is", "my", "family"], ["friend", "brother"], None),
    },
    "de": {
        "basics": ("Hallo mein Freund", "Hello my friend", ["Hello", "my", "friend"], ["goodbye", "please"], None),
        "greetings": ("Guten Morgen alle", "Good morning everyone", ["Good", "morning", "everyone"], ["night", "evening"], None),
        "food": ("Ich möchte Brot", "I would like bread", ["I", "would", "like", "bread"], ["water", "wine"], None),
        "travel": ("Wo ist der Bahnhof?", "Where is the station?", ["Where", "is", "the", "station"], ["airport", "hotel"], None),
        "family": ("Das ist meine Familie", "This is my family", ["This", "is", "my", "family"], ["friend", "brother"], None),
    },
    "fr": {
        "basics": ("Bonjour mon ami", "Hello my friend", ["Hello", "my", "friend"], ["goodbye", "please"], None),
        "greetings": ("Bonsoir tout le monde", "Good evening everyone", ["Good", "evening", "everyone"], ["night", "morning"], None),
        "food": ("Je voudrais du pain", "I would like some bread", ["I", "would", "like", "some", "bread"], ["water", "wine"], None),
        "travel": ("Où est la gare?", "Where is the station?", ["Where", "is", "the", "station"], ["airport", "hotel"], None),
        "family": ("Voici ma famille", "This is my family", ["This", "is", "my", "family"], ["friend", "brother"], None),
    },
    "zh": {
        "basics": ("你好朋友", "Hello my friend", ["Hello", "my", "friend"], ["goodbye", "please"], "Nǐ hǎo péngyǒu"),
        "greetings": ("大家早上好", "Good morning everyone", ["Good", "morning", "everyone"], ["night", "evening"], "Dàjiā zǎoshang hǎo"),
        "food": ("我想要米饭", "I want rice", ["I", "want", "rice"], ["water", "wine"], "Wǒ xiǎng yào mǐfàn"),
        "travel": ("车站在哪里?", "Where is the station?", ["Where", "is", "the", "station"], ["airport", "hotel"], "Chēzhàn zài nǎlǐ"),
        "family": ("这是我的家人", "This is my family", ["This", "is", "my", "family"], ["friend", "brother"], "Zhè shì wǒ de jiārén"),
    },
    "ja": {
        "basics": ("こんにちは友達", "Hello my friend", ["Hello", "my", "friend"], ["goodbye", "please"], "Konnichiwa tomodachi"),
        "greetings": ("皆さんおはよう", "Good morning everyone", ["Good", "morning", "everyone"], ["night", "evening"], "Minasan ohayō"),
        "food": ("ご飯を食べたい", "I want to eat rice", ["I", "want", "to", "eat", "rice"], ["drink", "bread"], "Gohan wo tabetai"),
        "travel": ("駅はどこですか?", "Where is the station?", ["Where", "is", "the", "station"], ["airport", "hotel"], "Eki wa doko desu ka"),
        "family": ("これは私の家族です", "This is my family", ["This", "is", "my", "family"], ["friend", "brother"], "Kore wa watashi no kazoku desu"),
    },
    "mr": {
        "basics": ("नमस्कार मित्रा", "Hello my friend", ["Hello", "my", "friend"], ["goodbye", "please"], "Namaskār mitrā"),
        "greetings": ("सर्वांना सुप्रभात", "Good morning everyone", ["Good", "morning", "everyone"], ["night", "evening"], "Sarvānnā suprabhāt"),
        "food": ("मला भात हवा", "I want rice", ["I", "want", "rice"], ["water", "wine"], "Malā bhāt havā"),
        "travel": ("स्थानक कुठे आहे?", "Where is the station?", ["Where", "is", "the", "station"], ["airport", "hotel"], "Sthānak kuṭhe āhe"),
        "family": ("हे माझं कुटुंब आहे", "This is my family", ["This", "is", "my", "family"], ["friend", "brother"], "He mājha kuṭumb āhe"),
    },
}

# Numbers unit content per language: list of (target, english, phonetic_or_None)
_NUMBERS_DATA = {
    "it": [("uno","one",None),("due","two",None),("tre","three",None),("quattro","four",None),("cinque","five",None)],
    "es": [("uno","one",None),("dos","two",None),("tres","three",None),("cuatro","four",None),("cinco","five",None)],
    "de": [("eins","one",None),("zwei","two",None),("drei","three",None),("vier","four",None),("fünf","five",None)],
    "fr": [("un","one",None),("deux","two",None),("trois","three",None),("quatre","four",None),("cinq","five",None)],
    "zh": [("一","one","Yī"),("二","two","Èr"),("三","three","Sān"),("四","four","Sì"),("五","five","Wǔ")],
    "ja": [("一","one","Ichi"),("二","two","Ni"),("三","three","San"),("四","four","Yon"),("五","five","Go")],
    "mr": [("एक","one","Ek"),("दोन","two","Don"),("तीन","three","Tīn"),("चार","four","Chār"),("पाच","five","Pāch")],
}

# Colors unit content per language
_COLORS_DATA = {
    "it": [("rosso","red",None),("blu","blue",None),("verde","green",None),("giallo","yellow",None),("nero","black",None)],
    "es": [("rojo","red",None),("azul","blue",None),("verde","green",None),("amarillo","yellow",None),("negro","black",None)],
    "de": [("rot","red",None),("blau","blue",None),("grün","green",None),("gelb","yellow",None),("schwarz","black",None)],
    "fr": [("rouge","red",None),("bleu","blue",None),("vert","green",None),("jaune","yellow",None),("noir","black",None)],
    "zh": [("红","red","Hóng"),("蓝","blue","Lán"),("绿","green","Lǜ"),("黄","yellow","Huáng"),("黑","black","Hēi")],
    "ja": [("赤","red","Aka"),("青","blue","Ao"),("緑","green","Midori"),("黄","yellow","Kiiro"),("黒","black","Kuro")],
    "mr": [("लाल","red","Lāl"),("निळा","blue","Nilā"),("हिरवा","green","Hirvā"),("पिवळा","yellow","Pivḷā"),("काळा","black","Kāḷā")],
}


def _make_numbers_unit(data):
    """Build a 6-exercise Numbers unit from 5 (target, english, phonetic) tuples."""
    (t1, e1, p1), (t2, e2, p2), (t3, e3, p3), (t4, e4, p4), (t5, e5, p5) = data
    all_english = [e1, e2, e3, e4, e5]
    accepted_map = {
        e1: [t1, e1], e2: [t2, e2], e3: [t3, e3], e4: [t4, e4], e5: [t5, e5],
    }
    return _unit("numbers", "Numbers", "hash", [
        _listen(t1, e1, [e1, e2, e3, e4], phonetic=p1),
        _speak(t2, e2, accepted_map[e2], phonetic=p2),
        _listen(t3, e3, [e3, e1, e2, e4], phonetic=p3),
        _speak(t4, e4, accepted_map[e4], phonetic=p4),
        _listen(t5, e5, [e5, e2, e3, e1], phonetic=p5),
        _build(
            f"{t1} {t2} {t3}", f"{e1} {e2} {e3}",
            [e1, e2, e3],
            [x for x in all_english if x not in (e1, e2, e3)],
            phonetic=f"{p1 or t1} {p2 or t2} {p3 or t3}",
        ),
    ])


def _make_colors_unit(data):
    (t1, e1, p1), (t2, e2, p2), (t3, e3, p3), (t4, e4, p4), (t5, e5, p5) = data
    return _unit("colors", "Colors", "palette", [
        _listen(t1, e1, [e1, e2, e3, e4], phonetic=p1),
        _speak(t2, e2, [t2, e2], phonetic=p2),
        _listen(t3, e3, [e3, e1, e2, e4], phonetic=p3),
        _speak(t4, e4, [t4, e4], phonetic=p4),
        _listen(t5, e5, [e5, e2, e3, e1], phonetic=p5),
        _build(
            f"{t1} {t2}", f"The {e1} and {e2}",
            ["The", e1, "and", e2],
            [e3, e4, e5],
            phonetic=f"{p1 or t1} {p2 or t2}",
        ),
    ])


# Inject build exercises into every existing unit and append Numbers/Colors units.
for _code, _units in CURRICULUM.items():
    for _u in _units:
        _b = _BUILD_EXERCISES.get(_code, {}).get(_u["id"])
        if _b:
            _u["exercises"].append(_build(*_b))
    CURRICULUM[_code].append(_make_numbers_unit(_NUMBERS_DATA[_code]))
    CURRICULUM[_code].append(_make_colors_unit(_COLORS_DATA[_code]))
