import { useState, useEffect, useCallback, useRef } from "react";

const LETTERS = [
  { letter: "ا", name: "ألف", trans: "Alif", sound: "a" },
  { letter: "ب", name: "باء", trans: "Ba", sound: "b" },
  { letter: "ت", name: "تاء", trans: "Ta", sound: "t" },
  { letter: "ث", name: "ثاء", trans: "Tha", sound: "th" },
  { letter: "ج", name: "جيم", trans: "Jim", sound: "j" },
  { letter: "ح", name: "حاء", trans: "Ha", sound: "ha" },
  { letter: "خ", name: "خاء", trans: "Kha", sound: "kha" },
  { letter: "د", name: "دال", trans: "Dal", sound: "d" },
  { letter: "ذ", name: "ذال", trans: "Dhal", sound: "dhal" },
  { letter: "ر", name: "راء", trans: "Ra", sound: "r" },
  { letter: "ز", name: "زاي", trans: "Zay", sound: "z" },
  { letter: "س", name: "سين", trans: "Sin", sound: "s" },
  { letter: "ش", name: "شين", trans: "Shin", sound: "sh" },
  { letter: "ص", name: "صاد", trans: "Sad", sound: "sad" },
  { letter: "ض", name: "ضاد", trans: "Dad", sound: "dad" },
  { letter: "ط", name: "طاء", trans: "Taa", sound: "taa" },
  { letter: "ع", name: "عين", trans: "Ain", sound: "ain" },
  { letter: "غ", name: "غين", trans: "Ghain", sound: "ghain" },
  { letter: "ف", name: "فاء", trans: "Fa", sound: "f" },
  { letter: "ق", name: "قاف", trans: "Qaf", sound: "qaf" },
  { letter: "ك", name: "كاف", trans: "Kaf", sound: "k" },
  { letter: "ل", name: "لام", trans: "Lam", sound: "l" },
  { letter: "م", name: "ميم", trans: "Mim", sound: "m" },
  { letter: "ن", name: "نون", trans: "Nun", sound: "n" },
  { letter: "ه", name: "هاء", trans: "Ha", sound: "h" },
  { letter: "و", name: "واو", trans: "Waw", sound: "w" },
  { letter: "ي", name: "ياء", trans: "Ya", sound: "y" },
];

const VOWELS = [
  { name: "فَتْحة", trans: "Fatha", symbol: "َ", example: "بَ", exampleTrans: "ba", description: "Short 'a' sound — like 'bad'" },
  { name: "كَسْرة", trans: "Kasra", symbol: "ِ", example: "بِ", exampleTrans: "bi", description: "Short 'i' sound — like 'bit'" },
  { name: "ضَمَّة", trans: "Damma", symbol: "ُ", example: "بُ", exampleTrans: "bu", description: "Short 'u' sound — like 'put'" },
  { name: "سُكون", trans: "Sukun", symbol: "ْ", example: "بْ", exampleTrans: "b", description: "No vowel — consonant only" },
  { name: "شَدَّة", trans: "Shadda", symbol: "ّ", example: "بّ", exampleTrans: "bb", description: "Double consonant — stress it!" },
  { name: "تَنوين فتح", trans: "Tanwin Fath", symbol: "ً", example: "بً", exampleTrans: "an", description: "'-an' ending sound" },
];

const SENTENCES = [
  { arabic: "مرحباً بك", english: "Welcome", level: 1 },
  { arabic: "كيف حالك؟", english: "How are you?", level: 1 },
  { arabic: "أنا بخير", english: "I am fine", level: 1 },
  { arabic: "هذا كتاب", english: "This is a book", level: 2 },
  { arabic: "أنا أحب المدرسة", english: "I love school", level: 2 },
  { arabic: "الشمس مضيئة", english: "The sun is bright", level: 3 },
];

const CATEGORIES = [
  {
    id: "animals", label: "Animals", labelAr: "الحيوانات", emoji: "🐾",
    words: [
      { arabic: "قطة", english: "Cat", pronun: "qitta", emoji: "🐱", level: 1 },
      { arabic: "كلب", english: "Dog", pronun: "kalb", emoji: "🐶", level: 1 },
      { arabic: "أسد", english: "Lion", pronun: "asad", emoji: "🦁", level: 1 },
      { arabic: "فيل", english: "Elephant", pronun: "feel", emoji: "🐘", level: 1 },
      { arabic: "قرد", english: "Monkey", pronun: "qird", emoji: "🐒", level: 1 },
      { arabic: "أرنب", english: "Rabbit", pronun: "arnab", emoji: "🐰", level: 1 },
      { arabic: "بقرة", english: "Cow", pronun: "baqara", emoji: "🐄", level: 1 },
      { arabic: "حصان", english: "Horse", pronun: "husaan", emoji: "🐴", level: 1 },
      { arabic: "دجاجة", english: "Chicken", pronun: "dajaaja", emoji: "🐔", level: 1 },
      { arabic: "سمكة", english: "Fish", pronun: "samaka", emoji: "🐟", level: 1 },
      { arabic: "طائر", english: "Bird", pronun: "taaer", emoji: "🐦", level: 1 },
      { arabic: "فأر", english: "Mouse", pronun: "faar", emoji: "🐭", level: 1 },
      { arabic: "ضفدع", english: "Frog", pronun: "difda", emoji: "🐸", level: 2 },
      { arabic: "تمساح", english: "Crocodile", pronun: "timsaah", emoji: "🐊", level: 2 },
      { arabic: "زرافة", english: "Giraffe", pronun: "zaraafa", emoji: "🦒", level: 2 },
      { arabic: "نمر", english: "Tiger", pronun: "namir", emoji: "🐯", level: 2 },
      { arabic: "دب", english: "Bear", pronun: "dubb", emoji: "🐻", level: 2 },
      { arabic: "بومة", english: "Owl", pronun: "booma", emoji: "🦉", level: 2 },
      { arabic: "ذئب", english: "Wolf", pronun: "dheeb", emoji: "🐺", level: 2 },
      { arabic: "خروف", english: "Sheep", pronun: "kharoof", emoji: "🐑", level: 2 },
      { arabic: "بطة", english: "Duck", pronun: "batta", emoji: "🦆", level: 2 },
      { arabic: "حمار", english: "Donkey", pronun: "himaar", emoji: "🫏", level: 2 },
      { arabic: "خنزير", english: "Pig", pronun: "khinzeer", emoji: "🐷", level: 3 },
      { arabic: "عقرب", english: "Scorpion", pronun: "aqrab", emoji: "🦂", level: 3 },
      { arabic: "ثعبان", english: "Snake", pronun: "thuban", emoji: "🐍", level: 3 },
      { arabic: "فراشة", english: "Butterfly", pronun: "faraasha", emoji: "🦋", level: 3 },
      { arabic: "نحلة", english: "Bee", pronun: "nahla", emoji: "🐝", level: 3 },
      { arabic: "سلحفاة", english: "Turtle", pronun: "sulhufaa", emoji: "🐢", level: 3 },
      { arabic: "دلفين", english: "Dolphin", pronun: "dulfeen", emoji: "🐬", level: 3 },
      { arabic: "خفاش", english: "Bat", pronun: "khuffaash", emoji: "🦇", level: 3 },
    ]
  },
  {
    id: "colors", label: "Colors", labelAr: "الألوان", emoji: "🎨",
    words: [
      { arabic: "أحمر", english: "Red", pronun: "ahmar", emoji: "🔴", level: 1 },
      { arabic: "أزرق", english: "Blue", pronun: "azraq", emoji: "🔵", level: 1 },
      { arabic: "أصفر", english: "Yellow", pronun: "asfar", emoji: "🟡", level: 1 },
      { arabic: "أخضر", english: "Green", pronun: "akhdar", emoji: "🟢", level: 1 },
      { arabic: "أبيض", english: "White", pronun: "abyad", emoji: "⚪", level: 1 },
      { arabic: "أسود", english: "Black", pronun: "aswad", emoji: "⚫", level: 1 },
      { arabic: "برتقالي", english: "Orange", pronun: "burtuqaali", emoji: "🟠", level: 1 },
      { arabic: "بنفسجي", english: "Purple", pronun: "banafsaji", emoji: "🟣", level: 1 },
      { arabic: "وردي", english: "Pink", pronun: "wardi", emoji: "🩷", level: 1 },
      { arabic: "بني", english: "Brown", pronun: "bunni", emoji: "🟤", level: 1 },
      { arabic: "رمادي", english: "Gray", pronun: "ramaadi", emoji: "🩶", level: 2 },
      { arabic: "ذهبي", english: "Golden", pronun: "dhahabi", emoji: "🟨", level: 2 },
      { arabic: "فضي", english: "Silver", pronun: "fiddi", emoji: "⬜", level: 2 },
      { arabic: "سماوي", english: "Sky blue", pronun: "samaawi", emoji: "🩵", level: 2 },
      { arabic: "زيتوني", english: "Olive", pronun: "zaytooni", emoji: "🫒", level: 2 },
      { arabic: "كحلي", english: "Navy", pronun: "kuhli", emoji: "🟦", level: 2 },
      { arabic: "تركوازي", english: "Turquoise", pronun: "turkwaazi", emoji: "🩵", level: 3 },
      { arabic: "قرمزي", english: "Crimson", pronun: "qirmizi", emoji: "🟥", level: 3 },
      { arabic: "عنابي", english: "Maroon", pronun: "annaabi", emoji: "🔴", level: 3 },
      { arabic: "خوخي", english: "Peach", pronun: "khawkhi", emoji: "🍑", level: 3 },
    ]
  },
  {
    id: "numbers", label: "Numbers", labelAr: "الأرقام", emoji: "🔢",
    words: [
      { arabic: "واحد", english: "One", pronun: "waahid", emoji: "1️⃣", level: 1 },
      { arabic: "اثنان", english: "Two", pronun: "ithnayn", emoji: "2️⃣", level: 1 },
      { arabic: "ثلاثة", english: "Three", pronun: "thalaatha", emoji: "3️⃣", level: 1 },
      { arabic: "أربعة", english: "Four", pronun: "arba'a", emoji: "4️⃣", level: 1 },
      { arabic: "خمسة", english: "Five", pronun: "khamsa", emoji: "5️⃣", level: 1 },
      { arabic: "ستة", english: "Six", pronun: "sitta", emoji: "6️⃣", level: 1 },
      { arabic: "سبعة", english: "Seven", pronun: "sab'a", emoji: "7️⃣", level: 1 },
      { arabic: "ثمانية", english: "Eight", pronun: "thamaaniya", emoji: "8️⃣", level: 1 },
      { arabic: "تسعة", english: "Nine", pronun: "tis'a", emoji: "9️⃣", level: 1 },
      { arabic: "عشرة", english: "Ten", pronun: "ashara", emoji: "🔟", level: 1 },
      { arabic: "عشرون", english: "Twenty", pronun: "ishreen", emoji: "🔢", level: 2 },
      { arabic: "ثلاثون", english: "Thirty", pronun: "thalaathoon", emoji: "🔢", level: 2 },
      { arabic: "أربعون", english: "Forty", pronun: "arba'oon", emoji: "🔢", level: 2 },
      { arabic: "خمسون", english: "Fifty", pronun: "khamsoon", emoji: "🔢", level: 2 },
      { arabic: "مئة", english: "Hundred", pronun: "mia", emoji: "💯", level: 2 },
      { arabic: "ألف", english: "Thousand", pronun: "alf", emoji: "🔢", level: 2 },
      { arabic: "أول", english: "First", pronun: "awwal", emoji: "🥇", level: 2 },
      { arabic: "ثاني", english: "Second", pronun: "thaani", emoji: "🥈", level: 2 },
      { arabic: "نصف", english: "Half", pronun: "nisf", emoji: "🔢", level: 3 },
      { arabic: "ربع", english: "Quarter", pronun: "rub", emoji: "🔢", level: 3 },
    ]
  },
  {
    id: "body", label: "Body Parts", labelAr: "أجزاء الجسم", emoji: "🧍",
    words: [
      { arabic: "رأس", english: "Head", pronun: "raas", emoji: "🗣️", level: 1 },
      { arabic: "عين", english: "Eye", pronun: "ayn", emoji: "👁️", level: 1 },
      { arabic: "أنف", english: "Nose", pronun: "anf", emoji: "👃", level: 1 },
      { arabic: "فم", english: "Mouth", pronun: "famm", emoji: "👄", level: 1 },
      { arabic: "أذن", english: "Ear", pronun: "udhun", emoji: "👂", level: 1 },
      { arabic: "يد", english: "Hand", pronun: "yad", emoji: "✋", level: 1 },
      { arabic: "رجل", english: "Leg", pronun: "rijl", emoji: "🦵", level: 1 },
      { arabic: "قدم", english: "Foot", pronun: "qadam", emoji: "🦶", level: 1 },
      { arabic: "أصبع", english: "Finger", pronun: "usba", emoji: "👆", level: 1 },
      { arabic: "شعر", english: "Hair", pronun: "sha'r", emoji: "💇", level: 1 },
      { arabic: "كتف", english: "Shoulder", pronun: "katif", emoji: "🧍", level: 2 },
      { arabic: "ظهر", english: "Back", pronun: "dhar", emoji: "🔙", level: 2 },
      { arabic: "بطن", english: "Belly", pronun: "batn", emoji: "🫃", level: 2 },
      { arabic: "ركبة", english: "Knee", pronun: "rukba", emoji: "🦵", level: 2 },
      { arabic: "مرفق", english: "Elbow", pronun: "mirfaq", emoji: "💪", level: 2 },
      { arabic: "عنق", english: "Neck", pronun: "unuq", emoji: "🧣", level: 2 },
      { arabic: "صدر", english: "Chest", pronun: "sadr", emoji: "🫀", level: 2 },
      { arabic: "خد", english: "Cheek", pronun: "khadd", emoji: "😊", level: 2 },
      { arabic: "جبهة", english: "Forehead", pronun: "jabha", emoji: "🤔", level: 3 },
      { arabic: "ذقن", english: "Chin", pronun: "dhaqn", emoji: "🧔", level: 3 },
    ]
  },
  {
    id: "food", label: "Food & Drinks", labelAr: "الطعام والشراب", emoji: "🍽️",
    words: [
      { arabic: "ماء", english: "Water", pronun: "maa", emoji: "💧", level: 1 },
      { arabic: "خبز", english: "Bread", pronun: "khubz", emoji: "🍞", level: 1 },
      { arabic: "أرز", english: "Rice", pronun: "aruzz", emoji: "🍚", level: 1 },
      { arabic: "لحم", english: "Meat", pronun: "lahm", emoji: "🥩", level: 1 },
      { arabic: "دجاج", english: "Chicken", pronun: "dajaaj", emoji: "🍗", level: 1 },
      { arabic: "بيضة", english: "Egg", pronun: "bayda", emoji: "🥚", level: 1 },
      { arabic: "حليب", english: "Milk", pronun: "haleeb", emoji: "🥛", level: 1 },
      { arabic: "جبن", english: "Cheese", pronun: "jubna", emoji: "🧀", level: 1 },
      { arabic: "عسل", english: "Honey", pronun: "asal", emoji: "🍯", level: 1 },
      { arabic: "سكر", english: "Sugar", pronun: "sukkar", emoji: "🍬", level: 1 },
      { arabic: "ملح", english: "Salt", pronun: "milh", emoji: "🧂", level: 2 },
      { arabic: "زيت", english: "Oil", pronun: "zayt", emoji: "🫙", level: 2 },
      { arabic: "شاي", english: "Tea", pronun: "shay", emoji: "🍵", level: 2 },
      { arabic: "قهوة", english: "Coffee", pronun: "qahwa", emoji: "☕", level: 2 },
      { arabic: "عصير", english: "Juice", pronun: "aseer", emoji: "🧃", level: 2 },
      { arabic: "حساء", english: "Soup", pronun: "hasaa", emoji: "🍲", level: 2 },
      { arabic: "سلطة", english: "Salad", pronun: "salata", emoji: "🥗", level: 2 },
      { arabic: "بيتزا", english: "Pizza", pronun: "bizza", emoji: "🍕", level: 2 },
      { arabic: "مكرونة", english: "Pasta", pronun: "makaroona", emoji: "🍝", level: 3 },
      { arabic: "كعكة", english: "Cake", pronun: "ka'ka", emoji: "🎂", level: 3 },
    ]
  },
  {
    id: "family", label: "Family", labelAr: "العائلة", emoji: "👨‍👩‍👧‍👦",
    words: [
      { arabic: "أم", english: "Mother", pronun: "umm", emoji: "👩", level: 1 },
      { arabic: "أب", english: "Father", pronun: "abb", emoji: "👨", level: 1 },
      { arabic: "أخ", english: "Brother", pronun: "akh", emoji: "👦", level: 1 },
      { arabic: "أخت", english: "Sister", pronun: "ukht", emoji: "👧", level: 1 },
      { arabic: "جد", english: "Grandfather", pronun: "jadd", emoji: "👴", level: 1 },
      { arabic: "جدة", english: "Grandmother", pronun: "jadda", emoji: "👵", level: 1 },
      { arabic: "عم", english: "Uncle (paternal)", pronun: "amm", emoji: "👨", level: 1 },
      { arabic: "خال", english: "Uncle (maternal)", pronun: "khaal", emoji: "👨", level: 1 },
      { arabic: "ابن", english: "Son", pronun: "ibn", emoji: "👦", level: 1 },
      { arabic: "بنت", english: "Daughter", pronun: "bint", emoji: "👧", level: 1 },
      { arabic: "عمة", english: "Aunt (paternal)", pronun: "amma", emoji: "👩", level: 2 },
      { arabic: "خالة", english: "Aunt (maternal)", pronun: "khaala", emoji: "👩", level: 2 },
      { arabic: "ابن عم", english: "Cousin", pronun: "ibn amm", emoji: "🧑", level: 2 },
      { arabic: "زوج", english: "Husband", pronun: "zawj", emoji: "👨", level: 2 },
      { arabic: "زوجة", english: "Wife", pronun: "zawja", emoji: "👩", level: 2 },
      { arabic: "حفيد", english: "Grandson", pronun: "hafeed", emoji: "👦", level: 2 },
      { arabic: "حفيدة", english: "Granddaughter", pronun: "hafeeda", emoji: "👧", level: 2 },
      { arabic: "توأم", english: "Twin", pronun: "taw-am", emoji: "👫", level: 3 },
      { arabic: "يتيم", english: "Orphan", pronun: "yateem", emoji: "🧒", level: 3 },
      { arabic: "عائلة", english: "Family", pronun: "aa-ila", emoji: "👨‍👩‍👧‍👦", level: 1 },
    ]
  },
  {
    id: "clothes", label: "Clothes", labelAr: "الملابس", emoji: "👗",
    words: [
      { arabic: "قميص", english: "Shirt", pronun: "qamees", emoji: "👕", level: 1 },
      { arabic: "بنطال", english: "Pants", pronun: "bantaloon", emoji: "👖", level: 1 },
      { arabic: "فستان", english: "Dress", pronun: "fustaan", emoji: "👗", level: 1 },
      { arabic: "حذاء", english: "Shoe", pronun: "hidhaa", emoji: "👟", level: 1 },
      { arabic: "جورب", english: "Sock", pronun: "jawrab", emoji: "🧦", level: 1 },
      { arabic: "قبعة", english: "Hat", pronun: "qubba'a", emoji: "🧢", level: 1 },
      { arabic: "معطف", english: "Coat", pronun: "mi'taf", emoji: "🧥", level: 1 },
      { arabic: "سترة", english: "Jacket", pronun: "sutra", emoji: "🧣", level: 1 },
      { arabic: "حزام", english: "Belt", pronun: "hizaam", emoji: "👔", level: 2 },
      { arabic: "نظارة", english: "Glasses", pronun: "nadhdhara", emoji: "👓", level: 2 },
      { arabic: "وشاح", english: "Scarf", pronun: "wishaa", emoji: "🧣", level: 2 },
      { arabic: "قفاز", english: "Glove", pronun: "quffaaz", emoji: "🧤", level: 2 },
      { arabic: "بيجامة", english: "Pajama", pronun: "bijaama", emoji: "😴", level: 2 },
      { arabic: "زي مدرسي", english: "School uniform", pronun: "zayy madrasi", emoji: "🏫", level: 2 },
      { arabic: "بدلة", english: "Suit", pronun: "badla", emoji: "👔", level: 3 },
      { arabic: "عباءة", english: "Abaya", pronun: "abaaya", emoji: "👘", level: 3 },
      { arabic: "خوذة", english: "Helmet", pronun: "khoodha", emoji: "⛑️", level: 3 },
      { arabic: "صندل", english: "Sandal", pronun: "sandal", emoji: "👡", level: 2 },
      { arabic: "تنورة", english: "Skirt", pronun: "tannoora", emoji: "👗", level: 2 },
      { arabic: "سروال", english: "Shorts", pronun: "sirwaal", emoji: "🩳", level: 2 },
    ]
  },
  {
    id: "school", label: "School Supplies", labelAr: "أدوات مدرسية", emoji: "🎒",
    words: [
      { arabic: "كتاب", english: "Book", pronun: "kitaab", emoji: "📚", level: 1 },
      { arabic: "قلم", english: "Pen", pronun: "qalam", emoji: "✏️", level: 1 },
      { arabic: "مسطرة", english: "Ruler", pronun: "mastara", emoji: "📏", level: 1 },
      { arabic: "مقص", english: "Scissors", pronun: "miqass", emoji: "✂️", level: 1 },
      { arabic: "حقيبة", english: "Bag", pronun: "haqeeba", emoji: "🎒", level: 1 },
      { arabic: "ورقة", english: "Paper", pronun: "waraqa", emoji: "📄", level: 1 },
      { arabic: "ممحاة", english: "Eraser", pronun: "mimhaah", emoji: "🧹", level: 1 },
      { arabic: "مبراة", english: "Pencil sharpener", pronun: "mibraah", emoji: "🖊️", level: 1 },
      { arabic: "دفتر", english: "Notebook", pronun: "daftar", emoji: "📓", level: 1 },
      { arabic: "لوح", english: "Board", pronun: "lawh", emoji: "📋", level: 1 },
      { arabic: "طباشير", english: "Chalk", pronun: "tabbaasheer", emoji: "✏️", level: 2 },
      { arabic: "منقلة", english: "Protractor", pronun: "minqala", emoji: "📐", level: 2 },
      { arabic: "آلة حاسبة", english: "Calculator", pronun: "aala haasiba", emoji: "🧮", level: 2 },
      { arabic: "خريطة", english: "Map", pronun: "khareeta", emoji: "🗺️", level: 2 },
      { arabic: "مجلة", english: "Magazine", pronun: "majalla", emoji: "📰", level: 2 },
      { arabic: "قاموس", english: "Dictionary", pronun: "qaamooss", emoji: "📖", level: 2 },
      { arabic: "ملصق", english: "Sticker", pronun: "milsaq", emoji: "🏷️", level: 2 },
      { arabic: "بوصلة", english: "Compass", pronun: "boossala", emoji: "🧭", level: 3 },
      { arabic: "مجهر", english: "Microscope", pronun: "mujhar", emoji: "🔬", level: 3 },
      { arabic: "تلسكوب", english: "Telescope", pronun: "tiliskoob", emoji: "🔭", level: 3 },
    ]
  },
  {
    id: "nature", label: "Nature", labelAr: "الطبيعة", emoji: "🌿",
    words: [
      { arabic: "شمس", english: "Sun", pronun: "shams", emoji: "☀️", level: 1 },
      { arabic: "قمر", english: "Moon", pronun: "qamar", emoji: "🌙", level: 1 },
      { arabic: "نجمة", english: "Star", pronun: "najma", emoji: "⭐", level: 1 },
      { arabic: "سماء", english: "Sky", pronun: "samaa", emoji: "🌤️", level: 1 },
      { arabic: "أرض", english: "Earth", pronun: "ard", emoji: "🌍", level: 1 },
      { arabic: "بحر", english: "Sea", pronun: "bahr", emoji: "🌊", level: 1 },
      { arabic: "نهر", english: "River", pronun: "nahr", emoji: "🏞️", level: 1 },
      { arabic: "جبل", english: "Mountain", pronun: "jabal", emoji: "⛰️", level: 1 },
      { arabic: "شجرة", english: "Tree", pronun: "shajara", emoji: "🌳", level: 1 },
      { arabic: "زهرة", english: "Flower", pronun: "zahra", emoji: "🌸", level: 1 },
      { arabic: "صخرة", english: "Rock", pronun: "sakhrah", emoji: "🪨", level: 2 },
      { arabic: "رمل", english: "Sand", pronun: "raml", emoji: "🏖️", level: 2 },
      { arabic: "غابة", english: "Forest", pronun: "ghaaba", emoji: "🌲", level: 2 },
      { arabic: "صحراء", english: "Desert", pronun: "sahraa", emoji: "🏜️", level: 2 },
      { arabic: "بركان", english: "Volcano", pronun: "burkaan", emoji: "🌋", level: 2 },
      { arabic: "بحيرة", english: "Lake", pronun: "buhayra", emoji: "🏞️", level: 2 },
      { arabic: "شلال", english: "Waterfall", pronun: "shallaal", emoji: "💦", level: 2 },
      { arabic: "كهف", english: "Cave", pronun: "kahf", emoji: "🕳️", level: 3 },
      { arabic: "مرجان", english: "Coral", pronun: "marjaan", emoji: "🪸", level: 3 },
      { arabic: "مستنقع", english: "Swamp", pronun: "mustanqa", emoji: "🌾", level: 3 },
    ]
  },
  {
    id: "weather", label: "Weather", labelAr: "الطقس", emoji: "🌦️",
    words: [
      { arabic: "مشمس", english: "Sunny", pronun: "mushmis", emoji: "☀️", level: 1 },
      { arabic: "ممطر", english: "Rainy", pronun: "mumtir", emoji: "🌧️", level: 1 },
      { arabic: "غائم", english: "Cloudy", pronun: "ghaaim", emoji: "☁️", level: 1 },
      { arabic: "ثلج", english: "Snow", pronun: "thalj", emoji: "❄️", level: 1 },
      { arabic: "ريح", english: "Wind", pronun: "reeh", emoji: "💨", level: 1 },
      { arabic: "عاصفة", english: "Storm", pronun: "aasifa", emoji: "⛈️", level: 1 },
      { arabic: "برق", english: "Lightning", pronun: "barq", emoji: "⚡", level: 1 },
      { arabic: "رعد", english: "Thunder", pronun: "ra'd", emoji: "🌩️", level: 1 },
      { arabic: "ضباب", english: "Fog", pronun: "dabaab", emoji: "🌫️", level: 2 },
      { arabic: "قوس قزح", english: "Rainbow", pronun: "qaws quzah", emoji: "🌈", level: 2 },
      { arabic: "بَرَد", english: "Hail", pronun: "barad", emoji: "🌨️", level: 2 },
      { arabic: "حار", english: "Hot", pronun: "haar", emoji: "🌡️", level: 1 },
      { arabic: "بارد", english: "Cold", pronun: "baarid", emoji: "🥶", level: 1 },
      { arabic: "دافئ", english: "Warm", pronun: "daafi", emoji: "🌤️", level: 2 },
      { arabic: "رطب", english: "Humid", pronun: "ratib", emoji: "💧", level: 2 },
      { arabic: "جاف", english: "Dry", pronun: "jaaf", emoji: "🏜️", level: 2 },
      { arabic: "إعصار", english: "Hurricane", pronun: "isaar", emoji: "🌀", level: 3 },
      { arabic: "موجة حر", english: "Heat wave", pronun: "mawjat harr", emoji: "🔥", level: 3 },
      { arabic: "صقيع", english: "Frost", pronun: "saqee", emoji: "🌨️", level: 3 },
      { arabic: "ندى", english: "Dew", pronun: "nada", emoji: "💦", level: 3 },
    ]
  },
  {
    id: "transport", label: "Transportation", labelAr: "المواصلات", emoji: "🚗",
    words: [
      { arabic: "سيارة", english: "Car", pronun: "sayyaara", emoji: "🚗", level: 1 },
      { arabic: "حافلة", english: "Bus", pronun: "haafila", emoji: "🚌", level: 1 },
      { arabic: "قطار", english: "Train", pronun: "qitaar", emoji: "🚂", level: 1 },
      { arabic: "طائرة", english: "Airplane", pronun: "taa-ira", emoji: "✈️", level: 1 },
      { arabic: "سفينة", english: "Ship", pronun: "safeena", emoji: "🚢", level: 1 },
      { arabic: "دراجة", english: "Bicycle", pronun: "darraaja", emoji: "🚲", level: 1 },
      { arabic: "شاحنة", english: "Truck", pronun: "shaahina", emoji: "🚛", level: 1 },
      { arabic: "مترو", english: "Metro", pronun: "metro", emoji: "🚇", level: 1 },
      { arabic: "سيارة إسعاف", english: "Ambulance", pronun: "sayyaarat is'aaf", emoji: "🚑", level: 2 },
      { arabic: "سيارة إطفاء", english: "Fire truck", pronun: "sayyaarat itfaa", emoji: "🚒", level: 2 },
      { arabic: "دراجة نارية", english: "Motorcycle", pronun: "darraja naariyya", emoji: "🏍️", level: 2 },
      { arabic: "مروحية", english: "Helicopter", pronun: "marwahiyya", emoji: "🚁", level: 2 },
      { arabic: "قارب", english: "Boat", pronun: "qaarib", emoji: "⛵", level: 2 },
      { arabic: "تاكسي", english: "Taxi", pronun: "taksi", emoji: "🚕", level: 1 },
      { arabic: "مترو أنفاق", english: "Subway", pronun: "metro anfaaq", emoji: "🚇", level: 2 },
      { arabic: "جرار", english: "Tractor", pronun: "jarraar", emoji: "🚜", level: 2 },
      { arabic: "غواصة", english: "Submarine", pronun: "ghawwaasa", emoji: "🤿", level: 3 },
      { arabic: "صاروخ", english: "Rocket", pronun: "saarookh", emoji: "🚀", level: 3 },
      { arabic: "عربة", english: "Carriage", pronun: "araba", emoji: "🛻", level: 3 },
      { arabic: "ترام", english: "Tram", pronun: "traam", emoji: "🚊", level: 3 },
    ]
  },
  {
    id: "home", label: "Home & Furniture", labelAr: "البيت والأثاث", emoji: "🏠",
    words: [
      { arabic: "بيت", english: "House", pronun: "bayt", emoji: "🏠", level: 1 },
      { arabic: "باب", english: "Door", pronun: "baab", emoji: "🚪", level: 1 },
      { arabic: "نافذة", english: "Window", pronun: "naafidha", emoji: "🪟", level: 1 },
      { arabic: "كرسي", english: "Chair", pronun: "kursi", emoji: "🪑", level: 1 },
      { arabic: "طاولة", english: "Table", pronun: "taawila", emoji: "🪑", level: 1 },
      { arabic: "سرير", english: "Bed", pronun: "sareer", emoji: "🛏️", level: 1 },
      { arabic: "مطبخ", english: "Kitchen", pronun: "matbakh", emoji: "🍳", level: 1 },
      { arabic: "حمام", english: "Bathroom", pronun: "hammaam", emoji: "🛁", level: 1 },
      { arabic: "غرفة", english: "Room", pronun: "ghurfa", emoji: "🚪", level: 1 },
      { arabic: "سقف", english: "Ceiling", pronun: "saqf", emoji: "🏠", level: 2 },
      { arabic: "أرضية", english: "Floor", pronun: "ardiyya", emoji: "⬛", level: 2 },
      { arabic: "جدار", english: "Wall", pronun: "jidaar", emoji: "🧱", level: 2 },
      { arabic: "مرآة", english: "Mirror", pronun: "mir-aa", emoji: "🪞", level: 2 },
      { arabic: "ثلاجة", english: "Fridge", pronun: "thallaaja", emoji: "🧊", level: 2 },
      { arabic: "تلفاز", english: "Television", pronun: "tilfaaz", emoji: "📺", level: 2 },
      { arabic: "مروحة", english: "Fan", pronun: "marwaha", emoji: "🌬️", level: 2 },
      { arabic: "مكيف", english: "Air conditioner", pronun: "mukayyif", emoji: "❄️", level: 2 },
      { arabic: "مكنسة", english: "Broom", pronun: "miknasa", emoji: "🧹", level: 2 },
      { arabic: "صنبور", english: "Faucet", pronun: "sunboor", emoji: "🚿", level: 3 },
      { arabic: "مصباح", english: "Lamp", pronun: "misbah", emoji: "💡", level: 1 },
    ]
  },
  {
    id: "sports", label: "Sports", labelAr: "الرياضة", emoji: "⚽",
    words: [
      { arabic: "كرة قدم", english: "Football", pronun: "kurat qadam", emoji: "⚽", level: 1 },
      { arabic: "سباحة", english: "Swimming", pronun: "sibaaha", emoji: "🏊", level: 1 },
      { arabic: "جري", english: "Running", pronun: "jary", emoji: "🏃", level: 1 },
      { arabic: "تنس", english: "Tennis", pronun: "tinis", emoji: "🎾", level: 1 },
      { arabic: "ملاكمة", english: "Boxing", pronun: "mulaakama", emoji: "🥊", level: 1 },
      { arabic: "كرة سلة", english: "Basketball", pronun: "kurat salla", emoji: "🏀", level: 1 },
      { arabic: "كرة طائرة", english: "Volleyball", pronun: "kurat taa-ira", emoji: "🏐", level: 1 },
      { arabic: "ركض", english: "Sprint", pronun: "rakd", emoji: "💨", level: 2 },
      { arabic: "رياضة", english: "Sport", pronun: "riyaada", emoji: "🏅", level: 1 },
      { arabic: "تسلق", english: "Climbing", pronun: "tasalluk", emoji: "🧗", level: 2 },
      { arabic: "ركوب الخيل", english: "Horse riding", pronun: "rukub al-khayl", emoji: "🏇", level: 2 },
      { arabic: "كاراتيه", english: "Karate", pronun: "karaatih", emoji: "🥋", level: 2 },
      { arabic: "جمباز", english: "Gymnastics", pronun: "jumbaaz", emoji: "🤸", level: 2 },
      { arabic: "تزلج", english: "Skating", pronun: "tazalluj", emoji: "⛸️", level: 2 },
      { arabic: "رماية", english: "Archery", pronun: "rimaaya", emoji: "🏹", level: 3 },
      { arabic: "غوص", english: "Diving", pronun: "ghaws", emoji: "🤿", level: 3 },
      { arabic: "رفع أثقال", english: "Weightlifting", pronun: "raf'a athqaal", emoji: "🏋️", level: 3 },
      { arabic: "مصارعة", english: "Wrestling", pronun: "musaara'a", emoji: "🤼", level: 3 },
      { arabic: "بولينج", english: "Bowling", pronun: "boolng", emoji: "🎳", level: 2 },
      { arabic: "غولف", english: "Golf", pronun: "golf", emoji: "⛳", level: 3 },
    ]
  },
  {
    id: "fruits", label: "Fruits & Vegetables", labelAr: "الفواكه والخضروات", emoji: "🍎",
    words: [
      { arabic: "تفاحة", english: "Apple", pronun: "tuffaaha", emoji: "🍎", level: 1 },
      { arabic: "موزة", english: "Banana", pronun: "mawza", emoji: "🍌", level: 1 },
      { arabic: "برتقالة", english: "Orange", pronun: "burtuqaala", emoji: "🍊", level: 1 },
      { arabic: "عنب", english: "Grapes", pronun: "inab", emoji: "🍇", level: 1 },
      { arabic: "فراولة", english: "Strawberry", pronun: "farawla", emoji: "🍓", level: 1 },
      { arabic: "طماطم", english: "Tomato", pronun: "tamaatim", emoji: "🍅", level: 1 },
      { arabic: "خيار", english: "Cucumber", pronun: "khiyaar", emoji: "🥒", level: 1 },
      { arabic: "جزرة", english: "Carrot", pronun: "jazara", emoji: "🥕", level: 1 },
      { arabic: "بطاطس", english: "Potato", pronun: "batatas", emoji: "🥔", level: 1 },
      { arabic: "بصل", english: "Onion", pronun: "basal", emoji: "🧅", level: 1 },
      { arabic: "خس", english: "Lettuce", pronun: "khass", emoji: "🥬", level: 2 },
      { arabic: "فلفل", english: "Pepper", pronun: "filfil", emoji: "🌶️", level: 2 },
      { arabic: "باذنجان", english: "Eggplant", pronun: "baadhinjaan", emoji: "🍆", level: 2 },
      { arabic: "كوسة", english: "Zucchini", pronun: "koosa", emoji: "🥦", level: 2 },
      { arabic: "مانجا", english: "Mango", pronun: "manga", emoji: "🥭", level: 2 },
      { arabic: "أناناس", english: "Pineapple", pronun: "anaanaas", emoji: "🍍", level: 2 },
      { arabic: "بطيخ", english: "Watermelon", pronun: "batteekh", emoji: "🍉", level: 2 },
      { arabic: "كمثرى", english: "Pear", pronun: "kummathra", emoji: "🍐", level: 2 },
      { arabic: "رمان", english: "Pomegranate", pronun: "rummaan", emoji: "🍎", level: 3 },
      { arabic: "توت", english: "Blueberry", pronun: "toot", emoji: "🫐", level: 3 },
    ]
  },
  {
    id: "emotions", label: "Emotions", labelAr: "المشاعر", emoji: "😊",
    words: [
      { arabic: "سعيد", english: "Happy", pronun: "sa'eed", emoji: "😊", level: 1 },
      { arabic: "حزين", english: "Sad", pronun: "hazeen", emoji: "😢", level: 1 },
      { arabic: "غاضب", english: "Angry", pronun: "ghaadib", emoji: "😠", level: 1 },
      { arabic: "خائف", english: "Scared", pronun: "khaa-if", emoji: "😨", level: 1 },
      { arabic: "متفاجئ", english: "Surprised", pronun: "mutafaaji", emoji: "😲", level: 1 },
      { arabic: "محب", english: "Loving", pronun: "muhibb", emoji: "🥰", level: 1 },
      { arabic: "متعب", english: "Tired", pronun: "mut'ab", emoji: "😴", level: 1 },
      { arabic: "جائع", english: "Hungry", pronun: "jaai", emoji: "😋", level: 1 },
      { arabic: "عطشان", english: "Thirsty", pronun: "atshaan", emoji: "😮", level: 1 },
      { arabic: "مريض", english: "Sick", pronun: "mareed", emoji: "🤒", level: 1 },
      { arabic: "فرحان", english: "Joyful", pronun: "farhaan", emoji: "😁", level: 2 },
      { arabic: "خجول", english: "Shy", pronun: "khajool", emoji: "😳", level: 2 },
      { arabic: "قلق", english: "Worried", pronun: "qaliq", emoji: "😟", level: 2 },
      { arabic: "فخور", english: "Proud", pronun: "fakhoor", emoji: "😤", level: 2 },
      { arabic: "محرج", english: "Embarrassed", pronun: "muharraj", emoji: "😳", level: 2 },
      { arabic: "مشتاق", english: "Nostalgic", pronun: "mushtaaq", emoji: "🥹", level: 3 },
      { arabic: "متحمس", english: "Excited", pronun: "mutahammis", emoji: "🤩", level: 2 },
      { arabic: "محبط", english: "Frustrated", pronun: "muhbat", emoji: "😞", level: 3 },
      { arabic: "ممتن", english: "Grateful", pronun: "mumtann", emoji: "🙏", level: 3 },
      { arabic: "هادئ", english: "Calm", pronun: "haadi", emoji: "😌", level: 2 },
    ]
  },
  {
    id: "days", label: "Days & Months", labelAr: "الأيام والشهور", emoji: "📅",
    words: [
      { arabic: "الأحد", english: "Sunday", pronun: "al-ahad", emoji: "📅", level: 1 },
      { arabic: "الاثنين", english: "Monday", pronun: "al-ithnayn", emoji: "📅", level: 1 },
      { arabic: "الثلاثاء", english: "Tuesday", pronun: "ath-thulaathaa", emoji: "📅", level: 1 },
      { arabic: "الأربعاء", english: "Wednesday", pronun: "al-arbi'aa", emoji: "📅", level: 1 },
      { arabic: "الخميس", english: "Thursday", pronun: "al-khamees", emoji: "📅", level: 1 },
      { arabic: "الجمعة", english: "Friday", pronun: "al-jumu'a", emoji: "📅", level: 1 },
      { arabic: "السبت", english: "Saturday", pronun: "as-sabt", emoji: "📅", level: 1 },
      { arabic: "يناير", english: "January", pronun: "yanaayr", emoji: "🗓️", level: 2 },
      { arabic: "فبراير", english: "February", pronun: "fibraayir", emoji: "🗓️", level: 2 },
      { arabic: "مارس", english: "March", pronun: "maaris", emoji: "🗓️", level: 2 },
      { arabic: "أبريل", english: "April", pronun: "abreel", emoji: "🗓️", level: 2 },
      { arabic: "مايو", english: "May", pronun: "maayo", emoji: "🗓️", level: 2 },
      { arabic: "يونيو", english: "June", pronun: "yoonyo", emoji: "🗓️", level: 2 },
      { arabic: "يوليو", english: "July", pronun: "yoolyo", emoji: "🗓️", level: 2 },
      { arabic: "أغسطس", english: "August", pronun: "aghustus", emoji: "🗓️", level: 2 },
      { arabic: "سبتمبر", english: "September", pronun: "sibtambir", emoji: "🗓️", level: 2 },
      { arabic: "أكتوبر", english: "October", pronun: "uktoobir", emoji: "🗓️", level: 2 },
      { arabic: "نوفمبر", english: "November", pronun: "nofambir", emoji: "🗓️", level: 2 },
      { arabic: "ديسمبر", english: "December", pronun: "deesambir", emoji: "🗓️", level: 2 },
      { arabic: "اليوم", english: "Today", pronun: "al-yawm", emoji: "📆", level: 1 },
    ]
  },
  {
    id: "professions", label: "Professions", labelAr: "المهن", emoji: "👨‍⚕️",
    words: [
      { arabic: "معلم", english: "Teacher", pronun: "mu'allim", emoji: "👨‍🏫", level: 1 },
      { arabic: "طبيب", english: "Doctor", pronun: "tabeeb", emoji: "👨‍⚕️", level: 1 },
      { arabic: "مهندس", english: "Engineer", pronun: "muhandis", emoji: "👷", level: 1 },
      { arabic: "طيار", english: "Pilot", pronun: "tayyaar", emoji: "👨‍✈️", level: 1 },
      { arabic: "شرطي", english: "Police officer", pronun: "shurtiyy", emoji: "👮", level: 1 },
      { arabic: "طاهي", english: "Chef", pronun: "taahi", emoji: "👨‍🍳", level: 1 },
      { arabic: "ممرض", english: "Nurse", pronun: "mumarrid", emoji: "👩‍⚕️", level: 1 },
      { arabic: "محامي", english: "Lawyer", pronun: "muhaami", emoji: "⚖️", level: 2 },
      { arabic: "مزارع", english: "Farmer", pronun: "muzaari", emoji: "👨‍🌾", level: 2 },
      { arabic: "رسام", english: "Artist", pronun: "rassaam", emoji: "🎨", level: 2 },
      { arabic: "موسيقي", english: "Musician", pronun: "mooseqi", emoji: "🎵", level: 2 },
      { arabic: "صحفي", english: "Journalist", pronun: "sahafi", emoji: "📰", level: 2 },
      { arabic: "بنّاء", english: "Builder", pronun: "bannaa", emoji: "🏗️", level: 2 },
      { arabic: "ميكانيكي", english: "Mechanic", pronun: "meekaaneeki", emoji: "🔧", level: 2 },
      { arabic: "عالم", english: "Scientist", pronun: "aalim", emoji: "🔬", level: 2 },
      { arabic: "رياضي", english: "Athlete", pronun: "riyaadi", emoji: "🏅", level: 2 },
      { arabic: "مصور", english: "Photographer", pronun: "musawwir", emoji: "📷", level: 3 },
      { arabic: "دبلوماسي", english: "Diplomat", pronun: "dibleomaasi", emoji: "🤝", level: 3 },
      { arabic: "فلكي", english: "Astronomer", pronun: "falaki", emoji: "🔭", level: 3 },
      { arabic: "بيطري", english: "Veterinarian", pronun: "baytari", emoji: "🐾", level: 3 },
    ]
  },
  {
    id: "places", label: "Places in the City", labelAr: "أماكن في المدينة", emoji: "🏙️",
    words: [
      { arabic: "مدرسة", english: "School", pronun: "madrasa", emoji: "🏫", level: 1 },
      { arabic: "مستشفى", english: "Hospital", pronun: "mustashfa", emoji: "🏥", level: 1 },
      { arabic: "مسجد", english: "Mosque", pronun: "masjid", emoji: "🕌", level: 1 },
      { arabic: "سوق", english: "Market", pronun: "sooq", emoji: "🛒", level: 1 },
      { arabic: "مطعم", english: "Restaurant", pronun: "mat'am", emoji: "🍽️", level: 1 },
      { arabic: "مكتبة", english: "Library", pronun: "maktaba", emoji: "📚", level: 1 },
      { arabic: "حديقة", english: "Park", pronun: "hadeeqa", emoji: "🌳", level: 1 },
      { arabic: "ملعب", english: "Playground", pronun: "mal'ab", emoji: "⚽", level: 1 },
      { arabic: "شارع", english: "Street", pronun: "shaari'", emoji: "🛣️", level: 1 },
      { arabic: "بنك", english: "Bank", pronun: "bank", emoji: "🏦", level: 2 },
      { arabic: "مطار", english: "Airport", pronun: "mataar", emoji: "✈️", level: 2 },
      { arabic: "محطة", english: "Station", pronun: "mahatta", emoji: "🚉", level: 2 },
      { arabic: "فندق", english: "Hotel", pronun: "funduq", emoji: "🏨", level: 2 },
      { arabic: "متحف", english: "Museum", pronun: "mathaf", emoji: "🏛️", level: 2 },
      { arabic: "ملهى", english: "Theater", pronun: "malha", emoji: "🎭", level: 2 },
      { arabic: "صيدلية", english: "Pharmacy", pronun: "saydaliyya", emoji: "💊", level: 2 },
      { arabic: "جامعة", english: "University", pronun: "jaami'a", emoji: "🎓", level: 3 },
      { arabic: "ميناء", english: "Port", pronun: "meenaa", emoji: "⚓", level: 3 },
      { arabic: "سفارة", english: "Embassy", pronun: "sifaara", emoji: "🏛️", level: 3 },
      { arabic: "ملعب رياضي", english: "Stadium", pronun: "mal'ab riyaadi", emoji: "🏟️", level: 3 },
    ]
  },
  {
    id: "opposites", label: "Opposites", labelAr: "الأضداد", emoji: "↔️",
    words: [
      { arabic: "كبير", english: "Big", pronun: "kabeer", emoji: "🐘", level: 1 },
      { arabic: "صغير", english: "Small", pronun: "sagheer", emoji: "🐭", level: 1 },
      { arabic: "طويل", english: "Tall/Long", pronun: "taweel", emoji: "📏", level: 1 },
      { arabic: "قصير", english: "Short", pronun: "qaseer", emoji: "🔽", level: 1 },
      { arabic: "سريع", english: "Fast", pronun: "saree'", emoji: "🏃", level: 1 },
      { arabic: "بطيء", english: "Slow", pronun: "batee", emoji: "🐢", level: 1 },
      { arabic: "جديد", english: "New", pronun: "jadeed", emoji: "✨", level: 1 },
      { arabic: "قديم", english: "Old", pronun: "qadeem", emoji: "🏚️", level: 1 },
      { arabic: "نظيف", english: "Clean", pronun: "natheef", emoji: "🧹", level: 1 },
      { arabic: "متسخ", english: "Dirty", pronun: "mutasikh", emoji: "🪣", level: 1 },
      { arabic: "ثقيل", english: "Heavy", pronun: "thaqeel", emoji: "⚓", level: 2 },
      { arabic: "خفيف", english: "Light", pronun: "khafeef", emoji: "🪶", level: 2 },
      { arabic: "صعب", english: "Difficult", pronun: "sa'b", emoji: "🧩", level: 2 },
      { arabic: "سهل", english: "Easy", pronun: "sahil", emoji: "😊", level: 2 },
      { arabic: "غني", english: "Rich", pronun: "ghani", emoji: "💰", level: 2 },
      { arabic: "فقير", english: "Poor", pronun: "faqeer", emoji: "🪙", level: 2 },
      { arabic: "قوي", english: "Strong", pronun: "qawi", emoji: "💪", level: 2 },
      { arabic: "ضعيف", english: "Weak", pronun: "da'eef", emoji: "🥺", level: 2 },
      { arabic: "مفتوح", english: "Open", pronun: "maftooh", emoji: "🔓", level: 1 },
      { arabic: "مغلق", english: "Closed", pronun: "mughlaq", emoji: "🔒", level: 1 },
    ]
  },
  {
    id: "actions", label: "Actions & Verbs", labelAr: "الأفعال", emoji: "🏃",
    words: [
      { arabic: "يأكل", english: "Eats", pronun: "ya-kul", emoji: "🍽️", level: 1 },
      { arabic: "يشرب", english: "Drinks", pronun: "yashrab", emoji: "🥤", level: 1 },
      { arabic: "يجري", english: "Runs", pronun: "yajri", emoji: "🏃", level: 1 },
      { arabic: "يقفز", english: "Jumps", pronun: "yaqfiz", emoji: "🦘", level: 1 },
      { arabic: "يلعب", english: "Plays", pronun: "yallab", emoji: "⚽", level: 1 },
      { arabic: "يقرأ", english: "Reads", pronun: "yaqra", emoji: "📚", level: 1 },
      { arabic: "يكتب", english: "Writes", pronun: "yaktub", emoji: "✏️", level: 1 },
      { arabic: "ينام", english: "Sleeps", pronun: "yanaam", emoji: "😴", level: 1 },
      { arabic: "يضحك", english: "Laughs", pronun: "yadhak", emoji: "😂", level: 1 },
      { arabic: "يبكي", english: "Cries", pronun: "yabki", emoji: "😢", level: 1 },
      { arabic: "يسبح", english: "Swims", pronun: "yasbah", emoji: "🏊", level: 2 },
      { arabic: "يطبخ", english: "Cooks", pronun: "yatbukh", emoji: "🍳", level: 2 },
      { arabic: "يرسم", english: "Draws", pronun: "yarsim", emoji: "🎨", level: 2 },
      { arabic: "يغني", english: "Sings", pronun: "yughanni", emoji: "🎵", level: 2 },
      { arabic: "يرقص", english: "Dances", pronun: "yarqus", emoji: "💃", level: 2 },
      { arabic: "يقود", english: "Drives", pronun: "yaqood", emoji: "🚗", level: 2 },
      { arabic: "يبني", english: "Builds", pronun: "yabni", emoji: "🏗️", level: 2 },
      { arabic: "يفكر", english: "Thinks", pronun: "yufakkir", emoji: "🤔", level: 3 },
      { arabic: "يختار", english: "Chooses", pronun: "yakhtaar", emoji: "✅", level: 3 },
      { arabic: "يساعد", english: "Helps", pronun: "yusaa'id", emoji: "🤝", level: 3 },
    ]
  },
];

const AR_KEYBOARD = [
  ["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج"],
  ["ش","س","ي","ب","ل","ا","ت","ن","م","ك","ط"],
  ["ئ","ء","ؤ","ر","لا","ى","ة","و","ز","ظ","ذ","د"],
  ["⌫","SPACE","،","."],
];

const C = {
  purple:"#7F77DD", purpleL:"#EEEDFE",
  teal:"#1D9E75", tealL:"#E1F5EE",
  coral:"#D85A30", coralL:"#FAECE7",
  amber:"#BA7517", amberL:"#FAEEDA",
  green:"#639922", greenL:"#EAF3DE",
  pink:"#D4537E", pinkL:"#FBEAF0",
  blue:"#378ADD", blueL:"#E6F1FB",
};

const LEVEL_THRESHOLDS = [0, 10, 30, 60, 100];
const TEACHER_CREDS = { username: "teacher", password: "arabic123" };
const defaultData = () => ({
  stars: 0, level: 1,
  progress: {},
  quizScore: { correct: 0, total: 0 },
  lastActive: new Date().toLocaleDateString(),
});

const speak = (text, lang = "ar-SA") => {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.rate = 0.75;
  window.speechSynthesis.speak(u);
};

const getAI = async (prompt) => {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages: [{ role: "user", content: prompt }] }),
  });
  const d = await res.json();
  return d.content?.[0]?.text || "Great try!";
};

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

const ProgressBar = ({ val, color }) => (
  <div style={{ height: 6, background: "var(--color-background-secondary)", borderRadius: 3, overflow: "hidden", marginTop: 3 }}>
    <div style={{ height: "100%", width: `${Math.min(val||0,100)}%`, background: color, borderRadius: 3, transition: "width 0.4s" }} />
  </div>
);

function PronunciationCheck({ target, targetAr, onResult }) {
  const [state, setState] = useState("idle");
  const [result, setResult] = useState(null);

  const start = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setResult({ pass: false, msg: "Try Chrome for speech recognition support." }); setState("done"); return; }
    const r = new SR();
    r.lang = "ar-SA"; r.continuous = false; r.interimResults = false;
    setState("recording");
    r.start();
    r.onresult = (e) => {
      const heard = e.results[0][0].transcript.trim();
      setState("checking");
      const norm = s => s.replace(/[^أ-ي\u0600-\u06FF]/g,"").toLowerCase();
      const pass = norm(heard).includes(norm(targetAr)) || norm(targetAr).includes(norm(heard)) || heard.toLowerCase().includes(target.toLowerCase());
      const conf = Math.round(e.results[0][0].confidence * 100);
      setResult({ pass, msg: pass ? `Great! (${conf}% match)` : `You said: "${heard}". Try again!` });
      setState("done");
      if (onResult) onResult(pass);
    };
    r.onerror = e => { setResult({ pass: false, msg: "Mic error. Try again." }); setState("done"); };
  };

  return (
    <div style={{ background: "var(--color-background-secondary)", borderRadius: 10, padding: "10px 12px", marginTop: 8 }}>
      <p style={{ fontSize: 11, color: "var(--color-text-secondary)", margin: "0 0 6px", fontWeight: 500 }}>🎤 Say it out loud</p>
      {state === "idle" && <button onClick={start} style={{ background: C.purple, color: "#fff", border: "none", borderRadius: 8, padding: "7px 18px", fontSize: 13, cursor: "pointer", width: "100%" }}>🎙 Record</button>}
      {state === "recording" && <p style={{ fontSize: 13, color: C.coral, textAlign: "center", margin: 0 }}>🔴 Listening...</p>}
      {state === "checking" && <p style={{ fontSize: 13, color: "var(--color-text-secondary)", textAlign: "center", margin: 0 }}>Checking...</p>}
      {state === "done" && result && (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ flex: 1, fontSize: 13, color: result.pass ? "#27500A" : "#712B13", background: result.pass ? C.greenL : C.coralL, borderRadius: 8, padding: "6px 10px" }}>{result.pass ? "✓ " : "✗ "}{result.msg}</span>
          <button onClick={() => { setState("idle"); setResult(null); }} style={{ background: "none", border: `0.5px solid ${C.purple}`, borderRadius: 6, padding: "4px 10px", fontSize: 12, color: C.purple, cursor: "pointer" }}>↩</button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [appState, setAppState] = useState("splash");
  const [loginMode, setLoginMode] = useState("student");
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [students, setStudents] = useState([
    { id: 1, name: "Layla", username: "layla", password: "1234", avatar: "🌸", data: defaultData() },
    { id: 2, name: "Omar", username: "omar", password: "1234", avatar: "⭐", data: defaultData() },
  ]);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: "", username: "", password: "", avatar: "🌟" });
  const [addError, setAddError] = useState("");
  const [selectedStudentView, setSelectedStudentView] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [screen, setScreen] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [wordIdx, setWordIdx] = useState(0);
  const [wordInput, setWordInput] = useState("");
  const [wordFB, setWordFB] = useState(null);
  const [wordLoading, setWordLoading] = useState(false);
  const [selLetter, setSelLetter] = useState(null);
  const [letterPage, setLetterPage] = useState(0);
  const [alphabetTab, setAlphabetTab] = useState("letters");
  const [selVowel, setSelVowel] = useState(null);
  const [sentIdx, setSentIdx] = useState(0);
  const [sentInput, setSentInput] = useState("");
  const [sentFB, setSentFB] = useState(null);
  const [sentLoading, setSentLoading] = useState(false);
  const [quizQ, setQuizQ] = useState(null);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [kbTarget, setKbTarget] = useState(null);

  const AVATARS = ["🌸","⭐","🌟","🦁","🐬","🦋","🌈","🎯","🚀","🎨","🐣","🦊"];
  const currentStudent = currentUser?.role === "student" ? students.find(s => s.name === currentUser.name) : null;
  const sData = currentStudent?.data || defaultData();
  const levelColors = [C.teal, C.purple, C.coral, C.amber];

  const updateStudentData = (updates) => {
    setStudents(prev => prev.map(s =>
      s.name === currentUser?.name ? { ...s, data: { ...s.data, ...updates, lastActive: new Date().toLocaleDateString() } } : s
    ));
  };
  const addStars = (n) => {
    const ns = (sData.stars||0) + n;
    const lvl = LEVEL_THRESHOLDS.findIndex((t,i) => ns >= t && (i === LEVEL_THRESHOLDS.length-1 || ns < LEVEL_THRESHOLDS[i+1])) + 1;
    updateStudentData({ stars: ns, level: Math.min(lvl,4) });
  };
  const updateCatProgress = (catId, val) => {
    const prog = { ...(sData.progress||{}) };
    prog[catId] = Math.min(100, (prog[catId]||0) + val);
    updateStudentData({ progress: prog });
  };

  const generateQuiz = useCallback(() => {
    const idx = Math.floor(Math.random() * LETTERS.length);
    const correct = LETTERS[idx];
    const others = shuffle(LETTERS.filter((_,i) => i !== idx)).slice(0,3);
    setQuizQ({ letter: correct, options: shuffle([correct,...others]) });
    setQuizAnswer(null);
    speak(correct.name);
  }, []);

  useEffect(() => { if (screen === "quiz" && !quizQ) generateQuiz(); }, [screen, quizQ, generateQuiz]);
  useEffect(() => { setTimeout(() => setAppState("login"), 1500); }, []);

  const handleLogin = () => {
    setLoginError("");
    if (loginMode === "teacher") {
      if (loginUser === TEACHER_CREDS.username && loginPass === TEACHER_CREDS.password) {
        setCurrentUser({ name: "Teacher", role: "teacher" }); setAppState("dashboard");
      } else setLoginError("Incorrect username or password.");
    } else {
      const s = students.find(st => st.username === loginUser && st.password === loginPass);
      if (s) { setCurrentUser({ name: s.name, role: "student" }); setAppState("home"); setScreen("home"); }
      else setLoginError("Student not found.");
    }
  };

  const handleKbPress = (key) => {
    const setter = kbTarget === "word" ? setWordInput : setSentInput;
    if (key === "⌫") setter(v => v.slice(0,-1));
    else if (key === "SPACE") setter(v => v + " ");
    else setter(v => v + key);
  };

  const ArabicKeyboard = ({ target }) => (
    <div style={{ marginTop: 8, background: "var(--color-background-secondary)", borderRadius: 10, padding: 6, border: "0.5px solid var(--color-border-tertiary)" }}>
      {AR_KEYBOARD.map((row,ri) => (
        <div key={ri} style={{ display: "flex", gap: 3, justifyContent: "center", marginBottom: 3, flexWrap: "wrap" }}>
          {row.map(k => (
            <button key={k} onClick={() => { setKbTarget(target); handleKbPress(k); }}
              style={{ minWidth: k==="SPACE"?65:k==="⌫"?38:26, height: 32, fontSize: k==="SPACE"?9:14, borderRadius: 5, border: "0.5px solid var(--color-border-tertiary)", background: k==="⌫"?C.coralL:"var(--color-background-primary)", color: k==="⌫"?C.coral:"var(--color-text-primary)", cursor: "pointer", direction: "rtl", fontFamily: "var(--font-sans)" }}>
              {k==="SPACE"?"مسافة":k}
            </button>
          ))}
        </div>
      ))}
    </div>
  );

  const BackHeader = ({ title, color, onBack }) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem 1.5rem 0.5rem", borderBottom: "0.5px solid var(--color-border-tertiary)", marginBottom: "0.75rem" }}>
      <button onClick={onBack || (() => setScreen("home"))} style={{ fontSize: 13, color: "var(--color-text-secondary)", background: "none", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, padding: "4px 12px", cursor: "pointer" }}>← Back</button>
      <span style={{ fontSize: 16, fontWeight: 500, color: color||C.purple }}>{title}</span>
      <span style={{ fontSize: 13, fontWeight: 500, color: C.amber }}>★ {sData.stars||0}</span>
    </div>
  );

  // SPLASH
  if (appState === "splash") return (
    <div style={{ fontFamily: "var(--font-sans)", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: C.purpleL }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>🌙</div>
      <h1 style={{ fontSize: 28, fontWeight: 500, color: C.purple, margin: "0 0 6px" }}>Arabic Start</h1>
      <p style={{ fontSize: 14, color: "#534AB7" }}>Learn Arabic from zero</p>
    </div>
  );

  // LOGIN
  if (appState === "login") return (
    <div style={{ fontFamily: "var(--font-sans)", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 1.5rem" }}>
      <div style={{ fontSize: 40, marginBottom: 10 }}>🌙</div>
      <h1 style={{ fontSize: 22, fontWeight: 500, color: C.purple, margin: "0 0 4px" }}>Arabic Start</h1>
      <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: "0 0 20px" }}>Learn Arabic from zero</p>
      <div style={{ width: "100%", maxWidth: 340, background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 16, padding: "1.25rem" }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          {["student","teacher"].map(m => (
            <button key={m} onClick={() => { setLoginMode(m); setLoginError(""); }}
              style={{ flex: 1, padding: 8, borderRadius: 8, border: loginMode===m?`1.5px solid ${C.purple}`:"0.5px solid var(--color-border-tertiary)", background: loginMode===m?C.purpleL:"var(--color-background-secondary)", color: loginMode===m?C.purple:"var(--color-text-secondary)", cursor: "pointer", fontSize: 13, fontWeight: loginMode===m?500:400 }}>
              {m==="student"?"👤 Student":"🎓 Teacher"}
            </button>
          ))}
        </div>
        {[{label:"Username",val:loginUser,set:setLoginUser,ph:loginMode==="teacher"?"teacher":"username"},
          {label:"Password",val:loginPass,set:setLoginPass,ph:"password",type:"password"}].map(f => (
          <div key={f.label} style={{ marginBottom: 10 }}>
            <label style={{ fontSize: 12, color: "var(--color-text-secondary)", display: "block", marginBottom: 3 }}>{f.label}</label>
            <input type={f.type||"text"} value={f.val} onChange={e=>f.set(e.target.value)} placeholder={f.ph} onKeyDown={e=>e.key==="Enter"&&handleLogin()}
              style={{ width: "100%", fontSize: 14, padding: "9px 12px", borderRadius: 8, border: "0.5px solid var(--color-border-tertiary)", boxSizing: "border-box", background: "var(--color-background-primary)", color: "var(--color-text-primary)", fontFamily: "var(--font-sans)" }} />
          </div>
        ))}
        {loginError && <p style={{ fontSize: 12, color: C.coral, margin: "0 0 8px" }}>{loginError}</p>}
        <button onClick={handleLogin} style={{ width: "100%", background: C.purple, color: "#fff", border: "none", borderRadius: 10, padding: 11, fontSize: 14, cursor: "pointer", fontWeight: 500 }}>Log In →</button>
        <p style={{ fontSize: 11, color: "var(--color-text-secondary)", textAlign: "center", marginTop: 10, marginBottom: 0 }}>
          {loginMode==="student"?"Ask your teacher for your login":"Default: teacher / arabic123"}
        </p>
      </div>
    </div>
  );

  // TEACHER DASHBOARD
  if (appState === "dashboard") {
    if (selectedStudentView) {
      const s = students.find(st => st.id === selectedStudentView);
      const d = s?.data;
      return (
        <div style={{ fontFamily: "var(--font-sans)", minHeight: "100vh", paddingBottom: "2rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem 1.5rem 0.5rem", borderBottom: "0.5px solid var(--color-border-tertiary)", marginBottom: "0.75rem" }}>
            <button onClick={() => { setSelectedStudentView(null); setConfirmReset(false); }} style={{ fontSize: 13, color: "var(--color-text-secondary)", background: "none", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, padding: "4px 12px", cursor: "pointer" }}>← Back</button>
            <span style={{ fontSize: 16, fontWeight: 500, color: C.pink }}>{s?.avatar} {s?.name}</span>
            <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>Level {d?.level}</span>
          </div>
          <div style={{ padding: "0 1.5rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
              {[{label:"Stars",val:d?.stars,color:C.amber},{label:"Level",val:d?.level,color:C.purple},{label:"Quiz",val:`${d?.quizScore?.correct}/${d?.quizScore?.total}`,color:C.blue},{label:"Last Active",val:d?.lastActive,color:C.teal}].map(m => (
                <div key={m.label} style={{ background: "var(--color-background-secondary)", borderRadius: 10, padding: "10px 12px" }}>
                  <p style={{ fontSize: 11, color: "var(--color-text-secondary)", margin: "0 0 2px" }}>{m.label}</p>
                  <p style={{ fontSize: 18, fontWeight: 500, color: m.color, margin: 0 }}>{m.val}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 13, fontWeight: 500, marginBottom: 8 }}>Category Progress</p>
            {CATEGORIES.map(cat => (
              <div key={cat.id} style={{ marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--color-text-secondary)" }}>
                  <span>{cat.emoji} {cat.label}</span><span>{Math.round(d?.progress?.[cat.id]||0)}%</span>
                </div>
                <ProgressBar val={d?.progress?.[cat.id]||0} color={C.purple} />
              </div>
            ))}
            <div style={{ marginTop: 16, borderTop: "0.5px solid var(--color-border-tertiary)", paddingTop: 14 }}>
              {!confirmReset ? (
                <button onClick={() => setConfirmReset(true)} style={{ background: C.coralL, color: C.coral, border: `0.5px solid ${C.coral}`, borderRadius: 10, padding: "9px 20px", fontSize: 13, cursor: "pointer", width: "100%" }}>🔄 Reset {s?.name}'s progress</button>
              ) : (
                <div style={{ background: C.coralL, border: `0.5px solid ${C.coral}`, borderRadius: 12, padding: 12 }}>
                  <p style={{ fontSize: 13, color: "#712B13", margin: "0 0 8px", fontWeight: 500 }}>Reset all progress for {s?.name}?</p>
                  <p style={{ fontSize: 12, color: "#993C1D", margin: "0 0 12px" }}>This cannot be undone.</p>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => { setStudents(prev => prev.map(st => st.id===s.id?{...st,data:defaultData()}:st)); setConfirmReset(false); setSelectedStudentView(null); }} style={{ background: C.coral, color: "#fff", border: "none", borderRadius: 8, padding: "7px 18px", fontSize: 13, cursor: "pointer", fontWeight: 500 }}>Yes, reset</button>
                    <button onClick={() => setConfirmReset(false)} style={{ background: "none", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, padding: "7px 14px", fontSize: 13, cursor: "pointer", color: "var(--color-text-secondary)" }}>Cancel</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }
    return (
      <div style={{ fontFamily: "var(--font-sans)", minHeight: "100vh", paddingBottom: "2rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem 1.5rem 0.5rem", borderBottom: "0.5px solid var(--color-border-tertiary)", marginBottom: "0.75rem" }}>
          <button onClick={() => { setAppState("login"); setLoginUser(""); setLoginPass(""); }} style={{ fontSize: 13, color: "var(--color-text-secondary)", background: "none", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, padding: "4px 12px", cursor: "pointer" }}>← Log out</button>
          <span style={{ fontSize: 16, fontWeight: 500, color: C.pink }}>🎓 Teacher Dashboard</span>
          <button onClick={() => setShowAddStudent(true)} style={{ fontSize: 12, background: C.tealL, color: C.teal, border: `0.5px solid ${C.teal}`, borderRadius: 8, padding: "4px 12px", cursor: "pointer" }}>+ Add</button>
        </div>
        {showAddStudent && (
          <div style={{ margin: "0 1.5rem 14px", background: C.purpleL, border: `0.5px solid ${C.purple}`, borderRadius: 14, padding: "1rem" }}>
            <p style={{ fontSize: 13, fontWeight: 500, color: C.purple, margin: "0 0 10px" }}>Add New Student</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
              {AVATARS.map(a => (
                <button key={a} onClick={() => setNewStudent(s => ({...s,avatar:a}))}
                  style={{ fontSize: 20, background: newStudent.avatar===a?C.purple:"var(--color-background-primary)", border: newStudent.avatar===a?`2px solid ${C.purple}`:"0.5px solid var(--color-border-tertiary)", borderRadius: 8, width: 36, height: 36, cursor: "pointer" }}>{a}</button>
              ))}
            </div>
            {[{key:"name",label:"Full name",ph:"Sara Ahmed"},{key:"username",label:"Username",ph:"sara"},{key:"password",label:"Password",ph:"1234"}].map(f => (
              <div key={f.key} style={{ marginBottom: 7 }}>
                <label style={{ fontSize: 11, color: "var(--color-text-secondary)", display: "block", marginBottom: 2 }}>{f.label}</label>
                <input value={newStudent[f.key]} onChange={e => setNewStudent(s=>({...s,[f.key]:e.target.value}))} placeholder={f.ph}
                  style={{ width: "100%", fontSize: 13, padding: "7px 10px", borderRadius: 8, border: "0.5px solid var(--color-border-tertiary)", boxSizing: "border-box", background: "var(--color-background-primary)", color: "var(--color-text-primary)", fontFamily: "var(--font-sans)" }} />
              </div>
            ))}
            {addError && <p style={{ fontSize: 12, color: C.coral, margin: "0 0 6px" }}>{addError}</p>}
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => {
                setAddError("");
                if (!newStudent.name.trim()||!newStudent.username.trim()||!newStudent.password.trim()) { setAddError("All fields required."); return; }
                if (students.find(s=>s.username===newStudent.username)) { setAddError("Username taken."); return; }
                setStudents(prev=>[...prev,{id:Date.now(),...newStudent,name:newStudent.name.trim(),data:defaultData()}]);
                setNewStudent({name:"",username:"",password:"",avatar:"🌟"});
                setShowAddStudent(false);
              }} style={{ background: C.teal, color: "#fff", border: "none", borderRadius: 8, padding: "7px 18px", fontSize: 12, cursor: "pointer", fontWeight: 500 }}>Add</button>
              <button onClick={() => { setShowAddStudent(false); setAddError(""); }} style={{ background: "none", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, padding: "7px 12px", fontSize: 12, cursor: "pointer", color: "var(--color-text-secondary)" }}>Cancel</button>
            </div>
          </div>
        )}
        <div style={{ padding: "0 1.5rem" }}>
          <p style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 10 }}>{students.length} students</p>
          {students.map(s => (
            <div key={s.id} onClick={() => setSelectedStudentView(s.id)}
              style={{ display: "flex", alignItems: "center", gap: 10, background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 12, padding: "10px 12px", marginBottom: 8, cursor: "pointer" }}>
              <span style={{ fontSize: 26 }}>{s.avatar}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 500, margin: "0 0 1px", color: "var(--color-text-primary)" }}>{s.name}</p>
                <p style={{ fontSize: 11, color: "var(--color-text-secondary)", margin: 0 }}>@{s.username} · Level {s.data.level} · ★ {s.data.stars||0}</p>
                <ProgressBar val={Math.round(Object.values(s.data.progress||{}).reduce((a,b)=>a+b,0)/Math.max(Object.keys(s.data.progress||{}).length,1))} color={C.purple} />
              </div>
              <span style={{ fontSize: 16, color: "var(--color-text-secondary)" }}>›</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // STUDENT APP
  const studentAvatar = students.find(s => s.name === currentUser?.name)?.avatar || "🌟";

  const HomeHeader = () => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem 1.5rem 0.5rem", borderBottom: "0.5px solid var(--color-border-tertiary)", marginBottom: "0.75rem" }}>
      <button onClick={() => { setAppState("login"); setCurrentUser(null); setLoginUser(""); setLoginPass(""); }} style={{ fontSize: 12, color: "var(--color-text-secondary)", background: "none", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, padding: "4px 10px", cursor: "pointer" }}>Exit</button>
      <span style={{ fontSize: 15, fontWeight: 500, color: C.purple }}>{studentAvatar} {currentUser?.name}</span>
      <span style={{ fontSize: 13, fontWeight: 500, color: C.amber }}>★ {sData.stars||0}</span>
    </div>
  );

  // VOCAB CATEGORY LIST
  if (screen === "vocab" && !selectedCategory) {
    return (
      <div style={{ fontFamily: "var(--font-sans)", minHeight: "100vh", paddingBottom: "2rem" }}>
        <BackHeader title="الكلمات — 20 Categories" color={C.teal} />
        <div style={{ padding: "0 1.5rem" }}>
          <p style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 10 }}>Choose a category to practice</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {CATEGORIES.map(cat => {
              const prog = sData.progress?.[cat.id] || 0;
              const levelWords = cat.words.filter(w => w.level <= sData.level);
              return (
                <div key={cat.id} onClick={() => { setSelectedCategory(cat); setWordIdx(0); setWordInput(""); setWordFB(null); }}
                  style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 14, padding: "12px 10px", cursor: "pointer", textAlign: "center" }}>
                  <span style={{ fontSize: 28, display: "block", marginBottom: 4 }}>{cat.emoji}</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: C.teal, display: "block", marginBottom: 2 }}>{cat.label}</span>
                  <span style={{ fontSize: 10, color: "var(--color-text-secondary)", display: "block", direction: "rtl", marginBottom: 4 }}>{cat.labelAr}</span>
                  <span style={{ fontSize: 10, color: "var(--color-text-secondary)" }}>{levelWords.length} words</span>
                  <ProgressBar val={prog} color={C.teal} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // VOCAB WORD PRACTICE
  if (screen === "vocab" && selectedCategory) {
    const levelWords = selectedCategory.words.filter(w => w.level <= sData.level);
    const safeIdx = wordIdx % Math.max(levelWords.length, 1);
    const word = levelWords[safeIdx];
    if (!word) return null;
    return (
      <div style={{ fontFamily: "var(--font-sans)", minHeight: "100vh", paddingBottom: "2rem" }}>
        <BackHeader title={`${selectedCategory.emoji} ${selectedCategory.label}`} color={C.teal} onBack={() => { setSelectedCategory(null); setWordFB(null); setWordInput(""); }} />
        <div style={{ padding: "0 1.5rem" }}>
          <div style={{ background: C.tealL, borderRadius: 16, overflow: "hidden", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 0 12px", fontSize: 80 }}>{word.emoji}</div>
            <div style={{ padding: "0 14px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <div>
                  <p style={{ fontSize: 18, fontWeight: 500, margin: "0 0 2px", color: "var(--color-text-primary)" }}>{word.english}</p>
                  <p style={{ fontSize: 13, color: C.teal }}>Pronunciation: <strong>{word.pronun}</strong></p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span style={{ fontSize: 28, direction: "rtl", color: C.teal, fontWeight: 500 }}>{word.arabic}</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => speak(word.arabic)} style={{ background: C.teal, color: "#fff", border: "none", borderRadius: 8, padding: "5px 14px", fontSize: 12, cursor: "pointer" }}>🔊 Arabic</button>
                <button onClick={() => speak(word.pronun, "en-US")} style={{ background: "var(--color-background-primary)", color: C.teal, border: `0.5px solid ${C.teal}`, borderRadius: 8, padding: "5px 14px", fontSize: 12, cursor: "pointer" }}>🔊 How to say</button>
              </div>
            </div>
          </div>
          <PronunciationCheck target={word.pronun} targetAr={word.arabic} onResult={(pass) => { if (pass) { addStars(1); updateCatProgress(selectedCategory.id, 3); } }} />
          <div style={{ marginTop: 10 }}>
            <p style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 4 }}>Type the Arabic word:</p>
            <textarea readOnly value={wordInput} placeholder="اكتب هنا..." rows={2}
              style={{ width: "100%", fontSize: 20, padding: "9px", borderRadius: 10, border: `0.5px solid ${C.teal}`, textAlign: "right", direction: "rtl", boxSizing: "border-box", resize: "none", background: "var(--color-background-primary)", color: "var(--color-text-primary)", fontFamily: "var(--font-sans)" }} />
            <ArabicKeyboard target="word" />
            {wordLoading && <p style={{ textAlign: "center", fontSize: 12, color: "var(--color-text-secondary)", padding: "6px 0" }}>Getting feedback...</p>}
            {wordFB && (
              <div style={{ background: wordFB.correct?C.greenL:C.coralL, border: `0.5px solid ${wordFB.correct?C.green:C.coral}`, borderRadius: 10, padding: "8px 12px", fontSize: 13, lineHeight: 1.5, marginBottom: 8, marginTop: 6, color: wordFB.correct?"#27500A":"#712B13" }}>
                {wordFB.correct?"✓ ":"✗ "}{wordFB.text}
              </div>
            )}
            <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
              {!wordFB && !wordLoading && (
                <button onClick={async () => {
                  if (!wordInput.trim()) return;
                  setWordLoading(true);
                  const ok = wordInput.trim() === word.arabic;
                  if (ok) { addStars(1); updateCatProgress(selectedCategory.id, 4); }
                  const fb = await getAI(`Warm Arabic teacher ages 6–8. Child saw "${word.english}" (${selectedCategory.label}), typed: "${wordInput.trim()}". Correct: ${word.arabic}. ${ok?"Celebrate in 2 sentences!":"Encourage, hint: "+word.pronun}`);
                  setWordFB({ text: fb, correct: ok });
                  setWordLoading(false);
                }} style={{ background: C.teal, color: "#fff", border: "none", borderRadius: 10, padding: "9px 22px", fontSize: 13, cursor: "pointer", fontWeight: 500 }}>Check ✓</button>
              )}
              {wordFB && <button onClick={() => { setWordIdx(i=>i+1); setWordInput(""); setWordFB(null); }} style={{ background: C.purple, color: "#fff", border: "none", borderRadius: 10, padding: "9px 22px", fontSize: 13, cursor: "pointer", fontWeight: 500 }}>Next →</button>}
              <span style={{ alignSelf: "center", fontSize: 11, color: "var(--color-text-secondary)" }}>{safeIdx+1}/{levelWords.length}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ALPHABET
  if (screen === "alphabet") {
    const perPage = 7, totalP = Math.ceil(LETTERS.length/perPage);
    const visible = LETTERS.slice(letterPage*perPage, (letterPage+1)*perPage);
    if (selLetter) return (
      <div style={{ fontFamily: "var(--font-sans)", minHeight: "100vh", paddingBottom: "2rem" }}>
        <BackHeader title="الحروف" color={C.purple} onBack={() => setSelLetter(null)} />
        <div style={{ padding: "0 1.5rem", textAlign: "center" }}>
          <div style={{ background: C.purpleL, borderRadius: 16, padding: "1.5rem", marginBottom: 12 }}>
            <span style={{ fontSize: 96, color: C.purple, display: "block", direction: "rtl", lineHeight: 1.1 }}>{selLetter.letter}</span>
            <p style={{ fontSize: 18, fontWeight: 500, direction: "rtl", margin: "6px 0 2px" }}>{selLetter.name}</p>
            <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: 0 }}>{selLetter.trans} · /{selLetter.sound}/</p>
            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 12, flexWrap: "wrap" }}>
              <button onClick={() => speak(selLetter.letter)} style={{ background: C.purple, color: "#fff", border: "none", borderRadius: 10, padding: "7px 16px", fontSize: 13, cursor: "pointer" }}>🔊 Letter</button>
              <button onClick={() => speak(selLetter.name)} style={{ background: "var(--color-background-primary)", color: C.purple, border: `0.5px solid ${C.purple}`, borderRadius: 10, padding: "7px 16px", fontSize: 13, cursor: "pointer" }}>🔊 Name</button>
            </div>
          </div>
          <PronunciationCheck target={selLetter.trans} targetAr={selLetter.letter} onResult={(pass) => { if (pass) { addStars(1); }}} />
        </div>
      </div>
    );
    if (selVowel) return (
      <div style={{ fontFamily: "var(--font-sans)", minHeight: "100vh", paddingBottom: "2rem" }}>
        <BackHeader title="الحركات" color={C.teal} onBack={() => setSelVowel(null)} />
        <div style={{ padding: "0 1.5rem", textAlign: "center" }}>
          <div style={{ background: C.tealL, borderRadius: 16, padding: "1.5rem", marginBottom: 12 }}>
            <span style={{ fontSize: 80, color: C.teal, display: "block", direction: "rtl", lineHeight: 1.3 }}>{selVowel.example}</span>
            <p style={{ fontSize: 18, fontWeight: 500, direction: "rtl", margin: "6px 0 2px" }}>{selVowel.name}</p>
            <p style={{ fontSize: 14, fontWeight: 500, color: C.teal, margin: "0 0 4px" }}>{selVowel.trans}</p>
            <p style={{ fontSize: 12, color: "var(--color-text-secondary)", margin: "0 0 4px" }}>{selVowel.description}</p>
            <p style={{ fontSize: 13, margin: "0 0 12px" }}>Say: <strong style={{ color: C.teal }}>{selVowel.exampleTrans}</strong></p>
            <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
              <button onClick={() => speak(selVowel.example)} style={{ background: C.teal, color: "#fff", border: "none", borderRadius: 10, padding: "7px 16px", fontSize: 13, cursor: "pointer" }}>🔊 Arabic</button>
              <button onClick={() => speak(selVowel.exampleTrans, "en-US")} style={{ background: "var(--color-background-primary)", color: C.teal, border: `0.5px solid ${C.teal}`, borderRadius: 10, padding: "7px 16px", fontSize: 13, cursor: "pointer" }}>🔊 English</button>
            </div>
          </div>
          <PronunciationCheck target={selVowel.exampleTrans} targetAr={selVowel.example} onResult={(pass) => { if (pass) addStars(1); }} />
        </div>
      </div>
    );
    return (
      <div style={{ fontFamily: "var(--font-sans)", minHeight: "100vh", paddingBottom: "2rem" }}>
        <BackHeader title="الحروف والحركات" color={C.purple} />
        <div style={{ padding: "0 1.5rem" }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            {[{id:"letters",label:"Letters الحروف"},{id:"vowels",label:"Vowels الحركات"}].map(t => (
              <button key={t.id} onClick={() => setAlphabetTab(t.id)}
                style={{ flex: 1, padding: 7, borderRadius: 8, border: alphabetTab===t.id?`1.5px solid ${C.purple}`:"0.5px solid var(--color-border-tertiary)", background: alphabetTab===t.id?C.purpleL:"var(--color-background-secondary)", color: alphabetTab===t.id?C.purple:"var(--color-text-secondary)", cursor: "pointer", fontSize: 12, fontWeight: alphabetTab===t.id?500:400 }}>
                {t.label}
              </button>
            ))}
          </div>
          {alphabetTab === "letters" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>Page {letterPage+1}/{totalP}</span>
                <div style={{ display: "flex", gap: 6 }}>
                  <button disabled={letterPage===0} onClick={() => setLetterPage(p=>p-1)} style={{ background: "none", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 6, padding: "3px 10px", cursor: "pointer", fontSize: 12, color: "var(--color-text-primary)" }}>←</button>
                  <button disabled={letterPage===totalP-1} onClick={() => setLetterPage(p=>p+1)} style={{ background: "none", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 6, padding: "3px 10px", cursor: "pointer", fontSize: 12, color: "var(--color-text-primary)" }}>→</button>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                {visible.map(l => (
                  <div key={l.letter} onClick={() => { setSelLetter(l); speak(l.letter); }}
                    style={{ background: C.purpleL, border: `0.5px solid ${C.purple}22`, borderRadius: 12, padding: "12px 4px", textAlign: "center", cursor: "pointer" }}>
                    <span style={{ fontSize: 32, color: C.purple, display: "block", direction: "rtl" }}>{l.letter}</span>
                    <span style={{ fontSize: 10, color: "#3C3489", display: "block", marginTop: 3 }}>{l.trans}</span>
                  </div>
                ))}
              </div>
            </>
          )}
          {alphabetTab === "vowels" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {VOWELS.map(v => (
                <div key={v.trans} onClick={() => { setSelVowel(v); speak(v.example); }}
                  style={{ background: C.tealL, border: `0.5px solid ${C.teal}22`, borderRadius: 14, padding: "12px 8px", textAlign: "center", cursor: "pointer" }}>
                  <span style={{ fontSize: 40, color: C.teal, display: "block", direction: "rtl", lineHeight: 1.3 }}>{v.example}</span>
                  <span style={{ fontSize: 12, fontWeight: 500, color: C.teal, display: "block", direction: "rtl", marginTop: 3 }}>{v.name}</span>
                  <span style={{ fontSize: 10, color: "var(--color-text-secondary)" }}>{v.trans} · "{v.exampleTrans}"</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // SENTENCES
  if (screen === "sentences") {
    const sentFiltered = SENTENCES.filter(s => s.level <= sData.level);
    const safeSentIdx = sentIdx % Math.max(sentFiltered.length, 1);
    const s = sentFiltered[safeSentIdx];
    return (
      <div style={{ fontFamily: "var(--font-sans)", minHeight: "100vh", paddingBottom: "2rem" }}>
        <BackHeader title="الجمل" color={C.coral} />
        <div style={{ padding: "0 1.5rem" }}>
          <div style={{ background: C.coralL, borderRadius: 16, padding: "1.25rem", marginBottom: 10 }}>
            <p style={{ fontSize: 12, color: "var(--color-text-secondary)", margin: "0 0 6px" }}>Read this:</p>
            <p style={{ fontSize: 26, fontWeight: 500, direction: "rtl", color: C.coral, margin: "0 0 4px" }}>{s.arabic}</p>
            <p style={{ fontSize: 14, color: "var(--color-text-secondary)", margin: "0 0 10px" }}>{s.english}</p>
            <button onClick={() => speak(s.arabic)} style={{ background: C.coral, color: "#fff", border: "none", borderRadius: 8, padding: "5px 14px", fontSize: 12, cursor: "pointer", marginBottom: 8 }}>🔊 Hear it</button>
            <textarea readOnly value={sentInput} placeholder="اكتب هنا..." rows={2}
              style={{ width: "100%", fontSize: 18, padding: "9px", borderRadius: 10, border: `0.5px solid ${C.coral}`, textAlign: "right", direction: "rtl", boxSizing: "border-box", resize: "none", background: "var(--color-background-primary)", color: "var(--color-text-primary)", fontFamily: "var(--font-sans)" }} />
          </div>
          <ArabicKeyboard target="sent" />
          {sentLoading && <p style={{ textAlign: "center", fontSize: 12, color: "var(--color-text-secondary)", padding: "6px 0" }}>Getting feedback...</p>}
          {sentFB && <div style={{ background: sentFB.correct?C.greenL:C.coralL, border: `0.5px solid ${sentFB.correct?C.green:C.coral}`, borderRadius: 10, padding: "8px 12px", fontSize: 13, lineHeight: 1.5, marginBottom: 8, marginTop: 6, color: sentFB.correct?"#27500A":"#712B13" }}>{sentFB.correct?"✓ ":"✗ "}{sentFB.text}</div>}
          <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
            {!sentFB && !sentLoading && (
              <button onClick={async () => {
                if (!sentInput.trim()) return;
                setSentLoading(true);
                const ok = sentInput.trim() === s.arabic;
                if (ok) addStars(1);
                const fb = await getAI(`Kind Arabic teacher ages 6–8. Typed "${sentInput.trim()}" for "${s.english}". Correct: ${s.arabic}. ${ok?"Celebrate!":"Be kind, show correct."}`);
                setSentFB({ text: fb, correct: ok });
                setSentLoading(false);
              }} style={{ background: C.coral, color: "#fff", border: "none", borderRadius: 10, padding: "9px 22px", fontSize: 13, cursor: "pointer", fontWeight: 500 }}>Check ✓</button>
            )}
            {sentFB && <button onClick={() => { setSentIdx(i=>i+1); setSentInput(""); setSentFB(null); }} style={{ background: C.purple, color: "#fff", border: "none", borderRadius: 10, padding: "9px 22px", fontSize: 13, cursor: "pointer", fontWeight: 500 }}>Next →</button>}
          </div>
        </div>
      </div>
    );
  }

  // QUIZ
  if (screen === "quiz") return (
    <div style={{ fontFamily: "var(--font-sans)", minHeight: "100vh", paddingBottom: "2rem" }}>
      <BackHeader title="اختبار" color={C.blue} />
      <div style={{ padding: "0 1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>Score: {sData.quizScore?.correct||0}/{sData.quizScore?.total||0}</span>
          <button onClick={generateQuiz} style={{ fontSize: 12, background: C.blueL, color: C.blue, border: `0.5px solid ${C.blue}`, borderRadius: 8, padding: "3px 10px", cursor: "pointer" }}>🔄 New</button>
        </div>
        {quizQ && (
          <>
            <div style={{ background: C.blueL, borderRadius: 14, padding: "1.25rem", textAlign: "center", marginBottom: 12 }}>
              <p style={{ fontSize: 12, color: "#185FA5", marginBottom: 8 }}>Which letter did you hear?</p>
              <button onClick={() => speak(quizQ.letter.name)} style={{ background: C.blue, color: "#fff", border: "none", borderRadius: 10, padding: "10px 24px", fontSize: 15, cursor: "pointer" }}>🔊 Play again</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
              {quizQ.options.map(opt => {
                const isCorrect = opt.letter === quizQ.letter.letter;
                const chosen = quizAnswer === opt.letter;
                return (
                  <button key={opt.letter} disabled={!!quizAnswer}
                    onClick={() => {
                      setQuizAnswer(opt.letter);
                      const nq = { correct: (sData.quizScore?.correct||0)+(isCorrect?1:0), total: (sData.quizScore?.total||0)+1 };
                      updateStudentData({ quizScore: nq });
                      if (isCorrect) addStars(1);
                      speak(opt.letter);
                    }}
                    style={{ background: quizAnswer?(isCorrect?C.greenL:chosen?C.coralL:"var(--color-background-primary)"):"var(--color-background-primary)", border: quizAnswer?`1.5px solid ${isCorrect?C.green:chosen?C.coral:"var(--color-border-tertiary)"}`:"0.5px solid var(--color-border-tertiary)", borderRadius: 12, padding: "16px 8px", cursor: quizAnswer?"default":"pointer", textAlign: "center" }}>
                    <span style={{ fontSize: 42, color: C.purple, display: "block", direction: "rtl" }}>{opt.letter}</span>
                    <span style={{ fontSize: 11, color: "var(--color-text-secondary)", display: "block", marginTop: 3 }}>{opt.trans}</span>
                  </button>
                );
              })}
            </div>
            {quizAnswer && (
              <>
                <div style={{ background: quizAnswer===quizQ.letter.letter?C.greenL:C.coralL, border: `0.5px solid ${quizAnswer===quizQ.letter.letter?C.green:C.coral}`, borderRadius: 10, padding: "8px 12px", fontSize: 13, marginBottom: 8, color: quizAnswer===quizQ.letter.letter?"#27500A":"#712B13" }}>
                  {quizAnswer===quizQ.letter.letter?"✓ Excellent! ":"✗ Correct: "}<strong style={{ direction: "rtl" }}>{quizQ.letter.letter}</strong> — {quizQ.letter.name}
                </div>
                <button onClick={generateQuiz} style={{ background: C.purple, color: "#fff", border: "none", borderRadius: 10, padding: "9px 22px", fontSize: 13, cursor: "pointer", fontWeight: 500 }}>Next →</button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );

  // HOME
  const navModules = [
    { id: "alphabet", icon: "ا", label: "الحروف", sub: "Letters + Vowels", color: C.purple, bg: C.purpleL },
    { id: "vocab", icon: "🗂️", label: "الكلمات", sub: "20 Categories · 400+ words", color: C.teal, bg: C.tealL },
    { id: "sentences", icon: "📖", label: "الجمل", sub: "Sentences", color: C.coral, bg: C.coralL },
    { id: "quiz", icon: "❓", label: "اختبار", sub: "Sound Quiz", color: C.blue, bg: C.blueL },
  ];

  const totalCatProgress = Object.values(sData.progress||{}).reduce((a,b)=>a+b,0) / Math.max(CATEGORIES.length,1);

  return (
    <div style={{ fontFamily: "var(--font-sans)", minHeight: "100vh", paddingBottom: "2rem" }}>
      <HomeHeader />
      <div style={{ padding: "0 1.5rem", marginBottom: 12 }}>
        <div style={{ background: `${levelColors[sData.level-1]}18`, border: `0.5px solid ${levelColors[sData.level-1]}44`, borderRadius: 10, padding: "7px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 12, color: levelColors[sData.level-1], fontWeight: 500 }}>Level {sData.level}</span>
          <div style={{ flex: 1, margin: "0 10px", height: 6, background: "var(--color-background-secondary)", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${sData.level>=4?100:Math.round(((sData.stars-LEVEL_THRESHOLDS[sData.level-1])/(LEVEL_THRESHOLDS[sData.level]-LEVEL_THRESHOLDS[sData.level-1]))*100)}%`, background: levelColors[sData.level-1], borderRadius: 3, transition: "width 0.4s" }} />
          </div>
          <span style={{ fontSize: 10, color: "var(--color-text-secondary)" }}>{sData.level<4?`${LEVEL_THRESHOLDS[sData.level]-(sData.stars||0)} to next`:"Max!"}</span>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, padding: "0 1.5rem" }}>
        {navModules.map(m => (
          <div key={m.id} onClick={() => { setScreen(m.id); if (m.id==="vocab") setSelectedCategory(null); }}
            style={{ background: m.bg, border: `0.5px solid ${m.color}22`, borderRadius: 14, padding: "1rem 0.75rem", cursor: "pointer", textAlign: "center", gridColumn: m.id==="quiz"?"1 / -1":"auto" }}>
            <span style={{ fontSize: m.id==="alphabet"?36:26, display: "block", marginBottom: 5 }}>{m.icon}</span>
            <span style={{ fontSize: 16, fontWeight: 500, color: m.color, display: "block", direction: "rtl", marginBottom: 2 }}>{m.label}</span>
            <span style={{ fontSize: 10, color: "var(--color-text-secondary)", display: "block", marginBottom: 4 }}>{m.sub}</span>
            {m.id === "vocab" && <ProgressBar val={Math.round(totalCatProgress)} color={m.color} />}
          </div>
        ))}
      </div>
    </div>
  );
}