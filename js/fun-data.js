// v5.4 content: the Arabic letter games, "Know my deen" (pillars, beautiful names, months, wudu and salah steps)
// and the Islamic quiz. Kept short, gentle and widely agreed on. No Quran verse is read by the device voice:
// Surat al-Fatiha is only named, never written out.

// ---- Arabic: short words to build letter by letter (e = picture, en = meaning)
export const AR_WORDS = [
  ['يد', '✋', 'hand'], ['دب', '🐻', 'bear'], ['أسد', '🦁', 'lion'], ['بطة', '🦆', 'duck'], ['فيل', '🐘', 'elephant'],
  ['قمر', '🌙', 'moon'], ['شمس', '☀️', 'sun'], ['كرة', '⚽', 'ball'], ['عنب', '🍇', 'grapes'], ['بيت', '🏠', 'house'],
  ['موز', '🍌', 'bananas'], ['باب', '🚪', 'door'], ['جمل', '🐪', 'camel'], ['ذرة', '🌽', 'corn'], ['قلم', '✏️', 'pencil'],
  ['بحر', '🌊', 'sea'], ['قطة', '🐱', 'cat'], ['وردة', '🌸', 'flower'], ['سمكة', '🐟', 'fish'], ['نحلة', '🐝', 'bee'],
  ['حليب', '🥛', 'milk'], ['كتاب', '📖', 'book'], ['نجمة', '⭐', 'star'], ['شجرة', '🌳', 'tree'], ['سيارة', '🚗', 'car'],
  ['تفاحة', '🍎', 'apple'], ['أرنب', '🐰', 'rabbit'], ['حصان', '🐴', 'horse'], ['مسجد', '🕌', 'mosque'], ['ساعة', '⌚', 'watch'],
].map(([w, e, en]) => ({ w, e, en }));

// ---- Islam: the five pillars of Islam and the six pillars of iman
export const PILLARS = [
  { e: '☝️', ar: 'الشهادتان', en: 'The two testimonies', xAr: 'أشهد أن لا إله إلا الله، وأشهد أن محمدًا رسول الله.', xEn: 'There is no god but Allah, and Muhammad is the Messenger of Allah.' },
  { e: '🕌', ar: 'الصلاة', en: 'Prayer', xAr: 'نصلي خمس صلوات في اليوم والليلة.', xEn: 'We pray five times every day.' },
  { e: '💝', ar: 'الزكاة', en: 'Zakat', xAr: 'نعطي جزءًا من المال للفقراء.', xEn: 'We give part of our money to people in need.' },
  { e: '🌙', ar: 'صوم رمضان', en: 'Fasting in Ramadan', xAr: 'نصوم شهر رمضان من الفجر إلى المغرب.', xEn: 'We fast in Ramadan from dawn until sunset.' },
  { e: '🕋', ar: 'الحج', en: 'Hajj', xAr: 'نحج إلى بيت الله في مكة لمن استطاع.', xEn: 'We go on Hajj to the Kaaba in Makkah, if we are able.' },
];
export const IMAN = [
  { e: '💚', ar: 'الإيمان بالله', en: 'Belief in Allah', xAr: 'الله واحد، خلق كل شيء.', xEn: 'Allah is One, and He created everything.' },
  { e: '✨', ar: 'الإيمان بالملائكة', en: 'Belief in the angels', xAr: 'الملائكة خلقهم الله من نور، ويطيعونه دائمًا.', xEn: 'Allah made the angels from light, and they always obey Him.' },
  { e: '📚', ar: 'الإيمان بالكتب', en: 'Belief in the books', xAr: 'أنزل الله كتبًا، وآخرها القرآن الكريم.', xEn: 'Allah sent down books, and the last one is the Quran.' },
  { e: '🌟', ar: 'الإيمان بالرسل', en: 'Belief in the messengers', xAr: 'أرسل الله رسلًا، وآخرهم محمد صلى الله عليه وسلم.', xEn: 'Allah sent messengers, and the last one is Muhammad, peace be upon him.' },
  { e: '🌅', ar: 'الإيمان باليوم الآخر', en: 'Belief in the Last Day', xAr: 'يوم القيامة يجزي الله كل إنسان على عمله.', xEn: 'On the Day of Judgement Allah rewards everyone for what they did.' },
  { e: '🤲', ar: 'الإيمان بالقدر', en: 'Belief in qadar', xAr: 'كل شيء يحدث بعلم الله وتقديره، خيره وشره.', xEn: 'Everything happens by Allah’s knowledge and plan, the good and the bad.' },
];

// ---- Some of Allah's beautiful names, with a meaning a child can hold on to
export const NAMES = [
  ['الرَّحْمَن', 'Ar-Rahman', 'The Most Merciful', 'رحمته وسعت كل شيء.', 'His mercy covers everything.'],
  ['الرَّحِيم', 'Ar-Raheem', 'The Most Kind', 'يرحم عباده المؤمنين.', 'He is kind and merciful to the believers.'],
  ['المَلِك', 'Al-Malik', 'The King', 'هو مالك كل شيء.', 'Everything belongs to Him.'],
  ['السَّلَام', 'As-Salam', 'The Source of Peace', 'منه السلام والأمان.', 'Peace and safety come from Him.'],
  ['الخَالِق', 'Al-Khaliq', 'The Creator', 'خلق كل شيء: السماء والأرض والناس.', 'He created everything: the sky, the earth and people.'],
  ['الرَّزَّاق', 'Ar-Razzaq', 'The Provider', 'يرزقنا الطعام والماء وكل خير.', 'He gives us food, water and every good thing.'],
  ['السَّمِيع', 'As-Sami', 'The All-Hearing', 'يسمع كل شيء، ويسمع دعاءنا.', 'He hears everything, and He hears our duas.'],
  ['البَصِير', 'Al-Basir', 'The All-Seeing', 'يرى كل شيء.', 'He sees everything.'],
  ['العَلِيم', 'Al-Alim', 'The All-Knowing', 'يعلم كل شيء.', 'He knows everything.'],
  ['الكَرِيم', 'Al-Karim', 'The Most Generous', 'يعطينا الكثير من فضله.', 'He gives us so much from His kindness.'],
  ['الغَفُور', 'Al-Ghafur', 'The Most Forgiving', 'يغفر لمن يستغفره.', 'He forgives those who ask Him.'],
  ['الوَدُود', 'Al-Wadud', 'The Most Loving', 'يحب عباده الصالحين.', 'He loves His good servants.'],
  ['اللَّطِيف', 'Al-Latif', 'The Most Gentle', 'لطيف بعباده.', 'He is gentle with His servants.'],
  ['الحَفِيظ', 'Al-Hafiz', 'The Protector', 'يحفظنا ويحفظ كل شيء.', 'He protects us and keeps everything safe.'],
  ['الشَّكُور', 'Ash-Shakur', 'The Most Appreciative', 'يجزي على العمل القليل أجرًا كثيرًا.', 'He gives a big reward for a small good deed.'],
].map(([ar, tr, en, xAr, xEn]) => ({ ar, tr, en, xAr, xEn }));

// ---- The twelve Islamic (Hijri) months
export const MONTHS = [
  ['مُحَرَّم', 'Muharram', '🌱', 'أول شهر في السنة الهجرية.', 'The first month of the Hijri year.'],
  ['صَفَر', 'Safar', '🍃', '', ''],
  ['رَبِيع الأَوَّل', 'Rabi al-Awwal', '🌷', '', ''],
  ['رَبِيع الآخِر', 'Rabi al-Akhir', '🌼', '', ''],
  ['جُمَادَى الأُولَى', 'Jumada al-Ula', '☁️', '', ''],
  ['جُمَادَى الآخِرَة', 'Jumada al-Akhirah', '🌦️', '', ''],
  ['رَجَب', 'Rajab', '⭐', '', ''],
  ['شَعْبَان', 'Shaban', '🌛', 'الشهر الذي قبل رمضان.', 'The month before Ramadan.'],
  ['رَمَضَان', 'Ramadan', '🌙', 'شهر الصيام والقرآن.', 'The month of fasting and the Quran.'],
  ['شَوَّال', 'Shawwal', '🎉', 'في أوله عيد الفطر.', 'Eid al-Fitr is on its first day.'],
  ['ذُو القَعْدَة', 'Dhul-Qadah', '🐪', '', ''],
  ['ذُو الحِجَّة', 'Dhul-Hijjah', '🕋', 'شهر الحج وعيد الأضحى.', 'The month of Hajj and Eid al-Adha.'],
].map(([ar, en, e, xAr, xEn], i) => ({ n: i + 1, ar, en, e, xAr, xEn }));

// ---- Steps to put in order (each step: picture, Arabic, English)
export const STEPS = {
  wudu: { e: '💧', ar: 'خطوات الوضوء', en: 'Steps of wudu', steps: [
    ['🤲', 'ننوي ونقول: بسم الله', 'Intend, and say Bismillah'],
    ['✋', 'نغسل الكفين ثلاث مرات', 'Wash both hands three times'],
    ['👄', 'نتمضمض ثلاث مرات', 'Rinse the mouth three times'],
    ['👃', 'نستنشق الماء ثلاث مرات', 'Rinse the nose three times'],
    ['😊', 'نغسل الوجه ثلاث مرات', 'Wash the face three times'],
    ['💪', 'نغسل اليدين إلى المرفقين، اليمنى ثم اليسرى', 'Wash the arms up to the elbows, right then left'],
    ['💆', 'نمسح الرأس', 'Wipe over the head'],
    ['👂', 'نمسح الأذنين', 'Wipe the ears'],
    ['🦶', 'نغسل القدمين إلى الكعبين، اليمنى ثم اليسرى', 'Wash the feet up to the ankles, right then left'],
    ['☝️', 'نقول: أشهد أن لا إله إلا الله، وأشهد أن محمدًا رسول الله', 'Say the shahada: there is no god but Allah, and Muhammad is His Messenger'],
  ]},
  salah: { e: '🧎', ar: 'خطوات الصلاة', en: 'Steps of salah', steps: [
    ['🧭', 'نقف متجهين إلى القبلة', 'Stand facing the qibla'],
    ['🙌', 'نرفع اليدين ونقول: الله أكبر', 'Raise the hands and say: Allahu Akbar'],
    ['📖', 'نقرأ سورة الفاتحة', 'Recite Surat al-Fatiha'],
    ['🙇', 'نركع ونقول: سبحان ربي العظيم', 'Bow (ruku) and say: Subhana Rabbiyal Azim'],
    ['🧍', 'نرفع ونقول: سمع الله لمن حمده', 'Stand up and say: Sami Allahu liman hamidah'],
    ['🛐', 'نسجد ونقول: سبحان ربي الأعلى', 'Prostrate (sujud) and say: Subhana Rabbiyal Ala'],
    ['🪑', 'نجلس ونقول: رب اغفر لي، ثم نسجد مرة ثانية', 'Sit and say: Rabbighfir li, then prostrate again'],
    ['☝️', 'في آخر الصلاة نجلس ونقرأ التشهد', 'At the end of the prayer, sit and say the tashahhud'],
    ['👋', 'نسلّم: السلام عليكم ورحمة الله', 'Finish with salam: Assalamu alaikum wa rahmatullah'],
  ]},
};

// ---- Islamic quiz: the first option is right (the screen mixes them)
export const IQUIZ = [
  ['كم عدد أركان الإسلام؟', 'How many pillars of Islam are there?', [['5', 'خمسة', 'Five'], ['3', 'ثلاثة', 'Three'], ['10', 'عشرة', 'Ten']]],
  ['كم صلاة نصلي في اليوم؟', 'How many prayers do we pray each day?', [['5', 'خمس صلوات', 'Five'], ['2', 'صلاتان', 'Two'], ['7', 'سبع صلوات', 'Seven']]],
  ['كم عدد أركان الإيمان؟', 'How many pillars of iman are there?', [['6', 'ستة', 'Six'], ['4', 'أربعة', 'Four'], ['2', 'اثنان', 'Two']]],
  ['ما اسم كتاب الله؟', "What is the name of Allah's book?", [['📗', 'القرآن الكريم', 'The Quran'], ['📰', 'الجريدة', 'The newspaper'], ['📒', 'الدفتر', 'The notebook']]],
  ['في أي شهر نصوم؟', 'In which month do we fast?', [['🌙', 'رمضان', 'Ramadan'], ['⭐', 'رجب', 'Rajab'], ['🎉', 'شوال', 'Shawwal']]],
  ['من هو آخر الأنبياء؟', 'Who is the last prophet?', [['💚', 'محمد صلى الله عليه وسلم', 'Muhammad, peace be upon him'], ['🚢', 'نوح عليه السلام', 'Nuh, peace be upon him'], ['🌊', 'موسى عليه السلام', 'Musa, peace be upon him']]],
  ['ماذا نقول قبل الأكل؟', 'What do we say before eating?', [['🍽️', 'بسم الله', 'Bismillah'], ['😴', 'تصبح على خير', 'Good night'], ['👋', 'مع السلامة', 'Goodbye']]],
  ['ماذا نقول بعد الأكل؟', 'What do we say after eating?', [['🤲', 'الحمد لله', 'Alhamdulillah'], ['🌅', 'صباح الخير', 'Good morning'], ['👋', 'مع السلامة', 'Goodbye']]],
  ['ماذا نقول عندما نلتقي بالناس؟', 'What do we say when we meet people?', [['👋', 'السلام عليكم', 'Assalamu alaikum'], ['🍽️', 'بسم الله', 'Bismillah'], ['😴', 'تصبح على خير', 'Good night']]],
  ['ماذا نقول لمن عطس وقال: الحمد لله؟', 'What do we say when someone sneezes and says Alhamdulillah?', [['🤧', 'يرحمك الله', 'Yarhamuk Allah'], ['👋', 'مع السلامة', 'Goodbye'], ['🍽️', 'بالهناء', 'Enjoy your meal']]],
  ['أين توجد الكعبة؟', 'Where is the Kaaba?', [['🕋', 'في مكة', 'In Makkah'], ['🏙️', 'في القاهرة', 'In Cairo'], ['🏔️', 'فوق جبل الثلج', 'On a snowy mountain']]],
  ['في أي مدينة المسجد النبوي؟', "In which city is the Prophet's Mosque?", [['🕌', 'المدينة المنورة', 'Madinah'], ['🏙️', 'دمشق', 'Damascus'], ['🌆', 'بغداد', 'Baghdad']]],
  ['بماذا نتوضأ؟', 'What do we use for wudu?', [['💧', 'بالماء', 'Water'], ['🥛', 'بالحليب', 'Milk'], ['🧃', 'بالعصير', 'Juice']]],
  ['إلى أين نتجه في الصلاة؟', 'Which way do we face when we pray?', [['🕋', 'إلى القبلة', 'Towards the qibla'], ['☀️', 'إلى الشمس', 'Towards the sun'], ['🚪', 'إلى الباب', 'Towards the door']]],
  ['ما العيد الذي يأتي بعد رمضان؟', 'Which Eid comes after Ramadan?', [['🎉', 'عيد الفطر', 'Eid al-Fitr'], ['🐑', 'عيد الأضحى', 'Eid al-Adha'], ['🎂', 'عيد الميلاد', 'A birthday']]],
  ['في أي يوم صلاة الجمعة؟', 'On which day is the Jumuah prayer?', [['🕌', 'يوم الجمعة', 'Friday'], ['📅', 'يوم الاثنين', 'Monday'], ['🌞', 'يوم الأحد', 'Sunday']]],
  ['من بنى الكعبة مع ابنه إسماعيل؟', 'Who built the Kaaba with his son Ismail?', [['🧱', 'إبراهيم عليه السلام', 'Ibrahim, peace be upon him'], ['🚢', 'نوح عليه السلام', 'Nuh, peace be upon him'], ['🐳', 'يونس عليه السلام', 'Yunus, peace be upon him']]],
  ['أي نبي كان في بطن الحوت؟', 'Which prophet was inside the whale?', [['🐳', 'يونس عليه السلام', 'Yunus, peace be upon him'], ['🌊', 'موسى عليه السلام', 'Musa, peace be upon him'], ['🐜', 'سليمان عليه السلام', 'Sulayman, peace be upon him']]],
  ['أي نبي بنى السفينة؟', 'Which prophet built the ship?', [['🚢', 'نوح عليه السلام', 'Nuh, peace be upon him'], ['🕋', 'إبراهيم عليه السلام', 'Ibrahim, peace be upon him'], ['🐜', 'سليمان عليه السلام', 'Sulayman, peace be upon him']]],
  ['أي نبي سمع كلام النملة؟', 'Which prophet heard the ant speak?', [['🐜', 'سليمان عليه السلام', 'Sulayman, peace be upon him'], ['🐳', 'يونس عليه السلام', 'Yunus, peace be upon him'], ['🚢', 'نوح عليه السلام', 'Nuh, peace be upon him']]],
  ['من خلق السماء والأرض؟', 'Who created the sky and the earth?', [['☝️', 'الله سبحانه وتعالى', 'Allah'], ['👥', 'الناس', 'People'], ['☀️', 'الشمس', 'The sun']]],
  ['ما أول ركن من أركان الإسلام؟', 'What is the first pillar of Islam?', [['☝️', 'الشهادتان', 'The shahada'], ['🕋', 'الحج', 'Hajj'], ['💝', 'الزكاة', 'Zakat']]],
  ['ما الركن الذي نعطي فيه المال للفقراء؟', 'Which pillar is giving money to people in need?', [['💝', 'الزكاة', 'Zakat'], ['🌙', 'الصيام', 'Fasting'], ['🕋', 'الحج', 'Hajj']]],
  ['ما أول شهر في السنة الهجرية؟', 'What is the first month of the Hijri year?', [['🌱', 'محرم', 'Muharram'], ['🌙', 'رمضان', 'Ramadan'], ['🕋', 'ذو الحجة', 'Dhul-Hijjah']]],
  ['في أي شهر يكون الحج؟', 'In which month is Hajj?', [['🕋', 'ذو الحجة', 'Dhul-Hijjah'], ['🌙', 'رمضان', 'Ramadan'], ['🌱', 'محرم', 'Muharram']]],
  ['بأي يد نأكل؟', 'Which hand do we eat with?', [['👉', 'باليد اليمنى', 'The right hand'], ['👈', 'باليد اليسرى', 'The left hand'], ['🦶', 'بالقدم', 'The foot']]],
].map(([ar, en, o]) => ({ ar, en, o }));
