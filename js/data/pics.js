/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* A small picture for a word, by its English meaning, to give new words a memory hook.
 * Words without a clear picture simply have none. */
(function (g) {
  "use strict";
  g.PICS = {
    "hello": "👋", "thank you": "🙏", "sorry": "😔", "it's okay / you're welcome": "🤷", "yes": "✅", "not / no": "❌", "name": "📛", "goodbye": "👋",
    "I (male)": "🙋‍♂️", "I (female or informal)": "🙋‍♀️", "you": "🫵", "he / she": "🧑", "we": "👫", "dad / father": "👨","dad": "👨", "mom / mother": "👩","mom": "👩", "older brother or sister": "🧑",
    "younger brother or sister": "🧒", "child (son or daughter)": "👶", "friend": "🤝", "teacher": "🧑‍🏫", "doctor": "🧑‍⚕️", "person": "🧍", "kid": "🧒",
    "one": "1️⃣", "two": "2️⃣", "three": "3️⃣", "four": "4️⃣", "five": "5️⃣", "six": "6️⃣", "seven": "7️⃣", "eight": "8️⃣", "nine": "9️⃣", "ten": "🔟", "hundred": "💯", "thousand": "🔢",
    "rice": "🍚", "water": "💧", "fish": "🐟", "chicken": "🐔", "pork": "🐖", "vegetables": "🥬", "egg": "🥚", "coffee": "☕", "tea": "🍵", "milk": "🥛",
    "snack / sweet": "🍬", "delicious": "😋", "spicy": "🌶️", "sweet": "🍭", "hungry": "🤤", "house / home": "🏠", "store": "🏪", "market": "🧺", "school": "🏫",
    "hotel": "🏨", "hospital": "🏥", "temple": "🛕", "bathroom": "🚻", "car": "🚗", "train": "🚆", "boat": "⛵", "airport": "✈️", "road": "🛣️", "city / town": "🏙️",
    "day": "📅", "today": "📅", "tomorrow": "➡️", "yesterday": "⬅️", "morning": "🌅", "evening / cool": "🌇", "night": "🌙", "month": "🗓️", "year": "🎆",
    "eat": "🍽️", "drink": "🥤", "go": "🚶", "come": "👈", "sleep": "😴", "read": "📖", "write": "✍️", "speak": "🗣️", "listen": "👂", "watch / look": "👀",
    "buy": "🛒", "sell": "🏷️", "like": "👍", "love": "❤️", "work": "💼", "study": "📚", "know": "💡", "understand": "💡", "play": "⚽", "good": "👍",
    "big": "🐘", "small": "🐜", "hot": "🔥", "cold (weather)": "🥶", "expensive": "💰", "beautiful": "🌸", "tired": "😩", "fast": "🐇", "slow": "🐢",
    "new": "✨", "old (thing)": "🏚️", "fun": "🎉", "color": "🎨", "red": "🟥", "green": "🟩", "white": "⬜", "black": "⬛", "yellow": "🟨", "sky blue / sky": "🟦",
    "head": "🙆", "eye": "👁️", "ear": "👂", "mouth": "👄", "nose": "👃", "hand": "✋", "foot": "🦶", "tooth": "🦷",
    "what": "❓", "who": "🕵️", "where": "📍", "when": "⏰", "why": "🤔", "how much": "💵", "with": "🤝", "give / let": "🎁", "the most": "🏆",
    "glass (of)": "🥛", "plate (of)": "🍽️", "book": "📕", "dog": "🐕", "horse": "🐎", "cat": "🐈", "rain": "🌧️", "fall": "🍂", "language": "🔤",
    "Thai": "🇹🇭", "English": "🇺🇸", "money": "💵", "work / job": "💼", "together": "👫", "help": "🆘", "think": "💭", "time": "⏱️", "important": "⭐",
    "country": "🗺️", "difficult": "🧗", "easy": "🙂", "elephant": "🐘", "bird": "🐦", "cow": "🐄", "monkey": "🐒", "tiger": "🐅", "frog": "🐸", "ant": "🐜",
    "snake": "🐍", "mouse": "🐭", "room": "🚪", "door": "🚪", "table": "🪑", "chair": "🪑", "bed": "🛏️", "bowl": "🥣", "spoon": "🥄", "light / fire": "🔥", "key": "🔑",
    "shirt": "👕", "pants": "👖", "shoes": "👟", "hat": "👒", "bag": "👜", "umbrella": "☂️", "weather / air": "🌤️", "sunshine": "☀️", "wind": "🌬️", "star": "⭐",
    "tree": "🌳", "flower": "🌺", "sea": "🌊", "mountain": "⛰️", "glad": "😊", "sorry / sad": "😢", "angry": "😠", "afraid": "😨", "sleepy": "🥱", "sick": "🤒", "hurt": "🤕",
    "fine / well": "😊", "left": "⬅️", "right": "➡️", "straight ahead": "⬆️", "near": "📍", "far": "🔭", "ticket": "🎫", "arrive": "🏁", "go back": "↩️", "price": "🏷️", "baht": "💵",
    "pay": "💳", "fresh": "🌿", "fruit": "🍎", "banana": "🍌", "orange": "🍊", "mango": "🥭", "up": "⬆️", "down": "⬇️", "sit": "🪑", "walk": "🚶", "run": "🏃",
    "ask": "🙋", "see": "👀", "look for": "🔍", "open": "🔓", "close": "🔒", "wait": "⏳", "take a shower": "🚿", "wake up": "⏰", "o'clock": "🕐", "half": "🌗", "cute": "🥰",
    "turn": "↪️", "movie": "🎬", "TV / television": "📺", "meet": "🤝", "ache": "🤕", "stomach": "🫃", "heavy": "🏋️", "strong": "💪", "forget": "🫥", "outside": "🌳",
    "pen": "🖊️", "notebook": "📓", "student": "🧑‍🎓", "classroom": "🏫", "exam": "📝", "word": "🔤", "practice": "🔁", "boss": "👔", "start": "▶️", "finished": "🏁",
    "busy": "📆", "send": "📤", "menu": "📜", "order": "📝", "the check, please": "🧾", "fried rice": "🍛", "tom yum soup": "🍲", "beef / meat": "🥩", "shrimp": "🦐",
    "sour": "🍋", "salty": "🧂", "ice": "🧊", "full (from eating)": "😌", "medicine": "💊", "fever": "🤒", "cough": "😷", "drugstore / pharmacy": "💊", "rest": "🛌", "warm": "🧣",
    "strong and healthy": "💪", "book / reserve": "📅", "floor / level": "🏢", "suitcase / pocket": "🧳", "passport": "🛂", "elevator": "🛗", "swim": "🏊", "pool": "🏊",
    "free of charge": "🆓", "sing": "🎤", "song": "🎵", "sport": "🏅", "soccer": "⚽", "take photos": "📷", "draw": "🖍️", "travel for fun": "🧳", "bored": "😑",
    "call someone": "📞", "phone number": "☎️", "message": "💬", "hear": "👂", "slowly": "🐢", "a moment": "⏱️", "Songkran (Thai New Year)": "💦",
    "Loy Krathong festival": "🪷", "monk": "🧘", "make merit": "🙏", "greet with palms together": "🙏", "tradition": "🎎", "splash water": "💦", "river": "🏞️",
    "moon": "🌕", "the moon": "🌕", "hour": "⏰", "dessert": "🍮", "picture": "🖼️", "family": "👨‍👩‍👧", "answer": "💬", "noon": "🕛", "hello (on the phone)": "📞",
    "phone": "📱", "floating offering": "🪷", "float": "🛟", "food": "🍜", "wash": "🧼", "use": "🛠️", "interesting": "🤩", "Chiang Mai": "⛰️", "from": "🛫",
  };
})(typeof window !== "undefined" ? window : globalThis);
