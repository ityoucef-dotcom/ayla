// Study corner for 8–12: reading passages with questions, grammar, seerah. (Fractions are made fresh each time in school.js.)
// In every question the first option is the right one; the app shuffles them.

export const PASSAGES = [
  // ---------- Arabic ----------
  { id: 'ar-bee', l: 'ar', e: '🐝', t: 'النحلة النشيطة',
    text: 'في صباحٍ مشمسٍ خرجت نحلةٌ صغيرةٌ من خليتها. طارت فوق الحقل حتى وصلت إلى زهرةٍ حمراءَ كبيرة، فجمعت منها الرحيق. ثم طارت إلى زهرةٍ صفراءَ وأخرى بيضاء. وفي المساء عادت إلى الخلية تحمل الرحيق، فصنعت منه مع أخواتها عسلًا لذيذًا. قالت الملكة: أحسنتِ أيتها النحلة، فالعمل الجماعي يجعلنا أقوى. والعسل فيه شفاءٌ للناس كما أخبرنا الله تعالى في القرآن الكريم.',
    qs: [
      { q: 'من أين خرجت النحلة؟', o: ['من خليتها', 'من شجرةٍ عالية', 'من بيتٍ صغير'] },
      { q: 'ماذا صنع النحل من الرحيق؟', o: ['عسلًا', 'حليبًا', 'خبزًا'] },
      { q: 'ما الذي يجعل النحل أقوى كما قالت الملكة؟', o: ['العمل الجماعي', 'النوم الطويل', 'الطيران وحده'] },
    ] },
  { id: 'ar-sea', l: 'ar', e: '🏖️', t: 'رحلة إلى البحر',
    text: 'في يوم الجمعة ذهبت سارة مع أسرتها إلى شاطئ البحر. بنت سارة قلعةً من الرمل، وجمع أخوها يوسف أصدافًا ملوّنة. وعند الظهر صلّت الأسرة ثم تناولت الغداء تحت مظلةٍ كبيرة. رأت سارة كيسًا بلاستيكيًّا على الرمل، فوضعته في سلة المهملات وقالت: البحر بيت الأسماك، ويجب أن نحافظ عليه نظيفًا. فرح أبوها وقال: أحسنتِ يا سارة.',
    qs: [
      { q: 'متى ذهبت سارة إلى البحر؟', o: ['يوم الجمعة', 'يوم السبت', 'يوم الاثنين'] },
      { q: 'ماذا جمع يوسف؟', o: ['أصدافًا ملوّنة', 'حجارةً كبيرة', 'أسماكًا صغيرة'] },
      { q: 'لماذا وضعت سارة الكيس في السلة؟', o: ['لتحافظ على نظافة البحر', 'لأنها تريد أن تلعب به', 'لأنه كان ثقيلًا'] },
    ] },
  { id: 'ar-camel', l: 'ar', e: '🐪', t: 'الجمل سفينة الصحراء',
    text: 'يعيش الجمل في الصحراء الحارّة، ويُسمّى سفينة الصحراء لأنه يحمل الناس والأمتعة في رحلاتٍ طويلة. يستطيع الجمل أن يصبر على العطش أيامًا كثيرة. وله سنامٌ على ظهره يخزّن فيه الدهون، فيأخذ منها الطاقة عندما لا يجد الطعام. ورموش عينيه طويلةٌ تحميها من الرمال، وأقدامه عريضةٌ لا تغوص في الرمل.',
    qs: [
      { q: 'لماذا يُسمّى الجمل سفينة الصحراء؟', o: ['لأنه يحمل الناس والأمتعة في رحلاتٍ طويلة', 'لأنه يسبح في البحر', 'لأنه يعيش قرب السفن'] },
      { q: 'ماذا يخزّن الجمل في سنامه؟', o: ['الدهون', 'الرمل', 'الحجارة'] },
      { q: 'ما فائدة رموش الجمل الطويلة؟', o: ['تحمي عينيه من الرمال', 'تساعده على الطيران', 'تجعله يرى في الظلام'] },
    ] },
  { id: 'ar-truth', l: 'ar', e: '🏺', t: 'الصدق منجاة',
    text: 'كان عمر يلعب بالكرة في البيت، فاصطدمت الكرة بمزهريةٍ فانكسرت. خاف عمر كثيرًا، وفكّر أن يقول إن القطة كسرتها. لكنه تذكّر أن الصدق من أخلاق المسلم، فذهب إلى أمه وقال: يا أمي، أنا كسرتُ المزهرية، وأنا آسف. ابتسمت الأم وقالت: شكرًا لأنك صدقت يا عمر، فالصدق أجمل من كل المزهريات. وتعلّم عمر ألّا يلعب بالكرة داخل البيت.',
    qs: [
      { q: 'ماذا كسر عمر؟', o: ['مزهرية', 'نافذة', 'كوبًا'] },
      { q: 'ماذا فكّر عمر أن يقول أولًا؟', o: ['إن القطة كسرتها', 'إن أخاه كسرها', 'إن الريح كسرتها'] },
      { q: 'ماذا تعلّم عمر في النهاية؟', o: ['ألّا يلعب بالكرة داخل البيت', 'أن يخفي أخطاءه', 'أن يلعب مع القطة'] },
    ] },
  // ---------- English ----------
  { id: 'en-ant', l: 'en', e: '🐜', t: 'The Busy Ant',
    text: "In summer, a little ant worked every day. She carried seeds and crumbs into her nest, one by one. A grasshopper laughed at her. \"Why work so hard? Come and sing with me!\" \"I am saving food for winter,\" said the ant. When winter came, the fields were cold and empty. The grasshopper was hungry, but the ant had plenty of food. She shared some with the grasshopper, and he learned to plan ahead.",
    qs: [
      { q: 'What did the ant carry into her nest?', o: ['Seeds and crumbs', 'Leaves and flowers', 'Drops of water'] },
      { q: 'Why did the ant work so hard?', o: ['To save food for winter', 'To win a race', 'To build a house for the grasshopper'] },
      { q: 'What did the grasshopper learn?', o: ['To plan ahead', 'To sing louder', 'To sleep all winter'] },
    ] },
  { id: 'en-plant', l: 'en', e: '🌱', t: 'How Plants Grow',
    text: 'A plant starts as a small seed. When the seed gets water and warmth in the soil, it begins to grow. First, a tiny root goes down into the ground. The root drinks water. Then a green shoot pushes up toward the light. The leaves use sunlight, air and water to make food for the plant. Soon the plant grows bigger, and some plants grow flowers and fruit with new seeds inside.',
    qs: [
      { q: 'What grows first from the seed?', o: ['A root', 'A flower', 'A fruit'] },
      { q: 'What do the leaves use to make food?', o: ['Sunlight, air and water', 'Sand and stones', 'Only soil'] },
      { q: 'Where can new seeds be found?', o: ['Inside the fruit', 'On the root', 'In the air'] },
    ] },
  { id: 'en-moon', l: 'en', e: '🌙', t: 'The Moon',
    text: "The Moon is Earth's closest neighbour in space. It does not make its own light. It shines because sunlight bounces off it. As the Moon travels around Earth, we see it in different shapes, called phases: a thin crescent, a half moon and a full moon. Muslims look for the new crescent moon to know when a new month begins, like the month of Ramadan. The Moon takes about a month to go around Earth.",
    qs: [
      { q: 'Why does the Moon shine?', o: ['Sunlight bounces off it', 'It has its own fire', 'It is full of lamps'] },
      { q: "What are the Moon's different shapes called?", o: ['Phases', 'Planets', 'Comets'] },
      { q: 'Why do Muslims look for the new crescent?', o: ['To know when a new month begins', 'To find their way home', 'To count the stars'] },
    ] },
  { id: 'en-garden', l: 'en', e: '🍋', t: "Grandpa's Garden",
    text: "Every Saturday, Adam helps his grandpa in the garden. Grandpa grows tomatoes, mint and lemons. Adam waters the plants with a green watering can, and Grandpa shows him how to pull out weeds. \"Weeds take the water that our plants need,\" Grandpa explains. After their work, they sit under the lemon tree and drink mint tea. Adam says \"Bismillah\" before he drinks, and Grandpa smiles.",
    qs: [
      { q: 'When does Adam help his grandpa?', o: ['Every Saturday', 'Every evening', 'Every Friday'] },
      { q: 'Why do they pull out the weeds?', o: ['Weeds take the water the plants need', 'Weeds are too pretty', 'Weeds are used to make tea'] },
      { q: 'What do Adam and Grandpa drink?', o: ['Mint tea', 'Lemon juice', 'Milk'] },
    ] },
];

// ---------- grammar ----------
export const GRAMMAR = {
  ar: [
    { q: 'ما نوع كلمة «الكتاب» في جملة: الكتابُ مفيدٌ؟', o: ['اسم', 'فعل', 'حرف'], why: 'الكتاب اسم: يدل على شيء، ويقبل «ال» التعريف.' },
    { q: 'ما نوع كلمة «كَتَبَ»؟', o: ['فعل', 'اسم', 'حرف'], why: 'كَتَبَ فعل ماضٍ: يدل على عمل حدث في الزمن الماضي.' },
    { q: 'ما نوع كلمة «في»؟', o: ['حرف', 'اسم', 'فعل'], why: '«في» حرف جر، لا يتضح معناه إلا مع غيره.' },
    { q: 'ما الفعل في جملة: يلعبُ الولدُ في الحديقة؟', o: ['يلعبُ', 'الولدُ', 'الحديقة'], why: '«يلعب» فعل مضارع يدل على عمل يحدث الآن.' },
    { q: 'ما المبتدأ في جملة: الشمسُ مشرقةٌ؟', o: ['الشمسُ', 'مشرقةٌ', 'لا يوجد'], why: 'الجملة الاسمية تبدأ بالمبتدأ: الشمسُ، ثم الخبر: مشرقةٌ.' },
    { q: 'ما الخبر في جملة: الجوُّ جميلٌ؟', o: ['جميلٌ', 'الجوُّ', 'لا يوجد'], why: 'الخبر يُتمّ معنى المبتدأ: الجوّ (مبتدأ) جميلٌ (خبر).' },
    { q: 'ما الفاعل في جملة: قرأ الطالبُ الكتابَ؟', o: ['الطالبُ', 'الكتابَ', 'قرأ'], why: 'الفاعل هو من قام بالفعل، وهو مرفوع: الطالبُ.' },
    { q: 'ما المفعول به في جملة: قرأ الطالبُ الكتابَ؟', o: ['الكتابَ', 'الطالبُ', 'قرأ'], why: 'المفعول به هو ما وقع عليه الفعل، وهو منصوب: الكتابَ.' },
    { q: 'ما جمع كلمة «معلّم»؟', o: ['معلّمون', 'معلّمات', 'معاليم'], why: 'جمع المذكر السالم: نضيف «ون» أو «ين» إلى المفرد.' },
    { q: 'ما جمع كلمة «معلّمة»؟', o: ['معلّمات', 'معلّمون', 'معلّمتان'], why: 'جمع المؤنث السالم: نضيف «ات» إلى المفرد بعد حذف التاء المربوطة.' },
    { q: 'ما جمع كلمة «كتاب»؟', o: ['كُتُب', 'كتابون', 'كتابات'], why: '«كُتُب» جمع تكسير: يتغير فيه شكل المفرد.' },
    { q: 'ما مثنى كلمة «قلم»؟', o: ['قلمان', 'أقلام', 'قلمون'], why: 'المثنى يدل على اثنين: نضيف «ان» أو «ين» إلى المفرد.' },
    { q: 'أيّ هذه الأفعال فعل ماضٍ؟', o: ['ذهبَ', 'يذهبُ', 'اذهبْ'], why: 'ذهبَ ماضٍ، يذهبُ مضارع، اذهبْ أمر.' },
    { q: 'أيّ هذه الأفعال فعل أمر؟', o: ['اكتبْ', 'كتبَ', 'يكتبُ'], why: 'فعل الأمر نطلب به عمل شيء: اكتبْ.' },
    { q: 'ما ضمير المتكلّم المفرد؟', o: ['أنا', 'أنتَ', 'هو'], why: '«أنا» للمتكلم، «أنتَ» للمخاطب، «هو» للغائب.' },
    { q: 'ما اسم الإشارة للمفردة المؤنثة القريبة؟', o: ['هذه', 'هذا', 'هؤلاء'], why: 'هذا للمذكر، هذه للمؤنث، هؤلاء للجمع.' },
    { q: 'ما حرف الجر في جملة: ذهبتُ إلى المدرسة؟', o: ['إلى', 'ذهبتُ', 'المدرسة'], why: 'من حروف الجر: من، إلى، عن، على، في، الباء، اللام.' },
    { q: 'ما الاسم المجرور في: جلستُ في البيتِ؟', o: ['البيتِ', 'جلستُ', 'في'], why: 'الاسم الذي يأتي بعد حرف الجر يكون مجرورًا، وعلامته الكسرة.' },
    { q: 'ما مؤنث كلمة «كبير»؟', o: ['كبيرة', 'كبار', 'أكبر'], why: 'نضيف التاء المربوطة لتأنيث كثير من الصفات: كبير ← كبيرة.' },
    { q: 'ما علامة رفع المبتدأ المفرد؟', o: ['الضمة', 'الفتحة', 'الكسرة'], why: 'المبتدأ مرفوع، وعلامة رفع الاسم المفرد الضمة: الولدُ.' },
  ],
  en: [
    { q: 'Which word is a noun? "The cat sleeps."', o: ['cat', 'sleeps', 'the'], why: 'A noun names a person, animal, place or thing.' },
    { q: 'Which word is a verb? "Birds fly high."', o: ['fly', 'birds', 'high'], why: 'A verb is an action word.' },
    { q: 'Which word is an adjective? "a red apple"', o: ['red', 'apple', 'a'], why: 'An adjective describes a noun.' },
    { q: 'What is the past tense of "go"?', o: ['went', 'goed', 'gone'], why: '"Go" is irregular: today I go, yesterday I went.' },
    { q: 'What is the past tense of "play"?', o: ['played', 'plaied', 'plays'], why: 'Most verbs add -ed for the past: play → played.' },
    { q: 'What is the plural of "child"?', o: ['children', 'childs', 'childes'], why: '"Child" has an irregular plural: children.' },
    { q: 'What is the plural of "box"?', o: ['boxes', 'boxs', 'boxen'], why: 'Words ending in x, s, sh or ch add -es.' },
    { q: 'Choose the right word: "She ___ to school every day."', o: ['goes', 'go', 'going'], why: 'With he, she or it in the present, add -s or -es: she goes.' },
    { q: 'Choose the right word: "They ___ happy."', o: ['are', 'is', 'am'], why: 'I am, he/she/it is, we/you/they are.' },
    { q: 'Which pronoun can replace "Sara"?', o: ['she', 'he', 'they'], why: 'Use "she" for one girl or woman.' },
    { q: 'Which word needs a capital letter?', o: ['london', 'apple', 'table'], why: 'Names of people and places start with a capital: London.' },
    { q: 'Choose the right word: "___ orange"', o: ['an', 'a', 'the a'], why: 'Use "an" before a vowel sound: an orange, an egg.' },
    { q: 'Which word is an adverb? "He runs quickly."', o: ['quickly', 'runs', 'he'], why: 'An adverb tells how something is done; many end in -ly.' },
    { q: 'How should this end? "Where are you going"', o: ['?', '.', '!'], why: 'A question ends with a question mark.' },
    { q: 'Choose the joining word: "I like tea ___ I like milk."', o: ['and', 'but not', 'because of'], why: '"And" joins two ideas that go together.' },
    { q: 'Choose the right word: "Tomorrow I ___ visit Grandma."', o: ['will', 'did', 'was'], why: 'For the future, use "will" + verb.' },
    { q: 'What is the past tense of "eat"?', o: ['ate', 'eated', 'eaten'], why: '"Eat" is irregular: today I eat, yesterday I ate.' },
    { q: 'Compare: Ali is ___ than Omar.', o: ['taller', 'tallest', 'more tall'], why: 'To compare two, add -er: tall → taller.' },
    { q: 'This is the ___ cake I have ever eaten!', o: ['best', 'good', 'better'], why: 'good → better → best. Use "best" for the top of all.' },
    { q: 'Which is a complete sentence?', o: ['The dog barked.', 'Barked loudly.', 'The big dog.'], why: 'A sentence needs a subject (the dog) and a verb (barked).' },
  ],
};

// ---------- seerah ----------
const Q = (ar, en, oAr, oEn) => ({ q: { ar, en }, o: oAr.map((x, k) => ({ ar: x, en: oEn[k] })) });
export const SEERAH = [
  { id: 'birth', e: '🌙', t: { ar: 'مولده ﷺ', en: 'His birth' },
    text: {
      ar: 'وُلد النبي محمد ﷺ في مكة المكرمة في عام الفيل. توفي أبوه عبد الله قبل أن يولد، فرعته أمه آمنة وجدّه عبد المطلب. وكان من عادة العرب أن يُرسلوا أطفالهم إلى البادية، فأرضعته حليمة السعدية، ونشأ هناك قويًّا في الهواء النقي، وحلّت البركة في بيت حليمة.',
      en: "Prophet Muhammad ﷺ was born in Makkah in the Year of the Elephant. His father, Abdullah, died before he was born, so his mother Aminah and his grandfather Abdul-Muttalib cared for him. Arabs used to send their babies to the desert, so Halimah As-Sa'diyyah nursed him there. He grew up strong in the fresh desert air, and Halimah's home was filled with blessings.",
    },
    qs: [
      Q('أين وُلد النبي ﷺ؟', 'Where was the Prophet ﷺ born?', ['مكة المكرمة', 'المدينة المنورة', 'الطائف'], ['Makkah', 'Madinah', "Ta'if"]),
      Q('في أيّ عام وُلد النبي ﷺ؟', 'In which year was he ﷺ born?', ['عام الفيل', 'عام الحزن', 'عام الهجرة'], ['The Year of the Elephant', 'The Year of Sadness', 'The Year of the Hijrah']),
      Q('من أرضعته في البادية؟', 'Who nursed him in the desert?', ['حليمة السعدية', 'خديجة', 'فاطمة'], ["Halimah As-Sa'diyyah", 'Khadijah', 'Fatimah']),
    ] },
  { id: 'amin', e: '🤝', t: { ar: 'الصادق الأمين', en: 'The truthful, the trustworthy' },
    text: {
      ar: 'توفيت أمه آمنة وهو في السادسة من عمره، ثم توفي جدّه، فكفله عمّه أبو طالب. عمل ﷺ في رعي الغنم، ثم في التجارة. وكان صادقًا لا يكذب، وأمينًا يحفظ الأمانات، حتى سمّاه أهل مكة «الصادق الأمين». وكانوا يتركون عنده أموالهم وأشياءهم الثمينة لأنهم يثقون به.',
      en: 'His mother Aminah died when he was six years old, and later his grandfather died, so his uncle Abu Talib took care of him. He ﷺ worked as a shepherd and later as a trader. He never lied and always kept safe what people trusted him with, so the people of Makkah called him "As-Sadiq Al-Amin" – the truthful, the trustworthy. They left their money and precious things with him because they trusted him.',
    },
    qs: [
      Q('من كفله بعد وفاة جدّه؟', 'Who took care of him after his grandfather died?', ['عمّه أبو طالب', 'عمّه أبو لهب', 'أبو بكر الصديق'], ['His uncle Abu Talib', 'His uncle Abu Lahab', 'Abu Bakr As-Siddiq']),
      Q('بماذا لقّبه أهل مكة؟', 'What did the people of Makkah call him?', ['الصادق الأمين', 'القويّ', 'الغنيّ'], ['The truthful, the trustworthy', 'The strong one', 'The rich one']),
      Q('ماذا عمل في شبابه؟', 'What work did he do when he was young?', ['رعي الغنم ثم التجارة', 'الزراعة', 'صيد السمك'], ['A shepherd, then a trader', 'A farmer', 'A fisherman']),
    ] },
  { id: 'stone', e: '🕋', t: { ar: 'الحجر الأسود', en: 'The Black Stone' },
    text: {
      ar: 'تزوّج النبي ﷺ السيدة خديجة رضي الله عنها وعمره خمسٌ وعشرون سنة. ولمّا بلغ خمسًا وثلاثين سنة أعادت قريش بناء الكعبة، واختلفت القبائل: من يضع الحجر الأسود في مكانه؟ فاتفقوا أن يحكم بينهم أول من يدخل المسجد، فكان محمدًا ﷺ. فوضع الحجر على ثوب، وأمسكت كل قبيلة بطرفٍ منه، ثم وضعه بيده الشريفة في مكانه، فرضي الجميع.',
      en: 'The Prophet ﷺ married Khadijah (may Allah be pleased with her) when he was 25. When he was 35, the Quraysh rebuilt the Ka\'bah, and the tribes argued: who would put the Black Stone back in its place? They agreed that the first man to enter the mosque would decide – and it was Muhammad ﷺ. He placed the stone on a cloth, each tribe held one edge, and then he set it in its place with his own hands. Everyone was happy.',
    },
    qs: [
      Q('كم كان عمره ﷺ حين تزوّج خديجة؟', 'How old was he ﷺ when he married Khadijah?', ['خمسٌ وعشرون سنة', 'أربعون سنة', 'خمس عشرة سنة'], ['25', '40', '15']),
      Q('كيف حلّ مشكلة الحجر الأسود؟', 'How did he solve the problem of the Black Stone?', ['أمسكت كل قبيلة بطرف الثوب', 'اختار أقوى قبيلة', 'أجّل الأمر'], ['Every tribe held an edge of the cloth', 'He chose the strongest tribe', 'He put it off for later']),
      Q('ماذا نتعلّم من هذه القصة؟', 'What do we learn from this story?', ['أن نجمع الناس بالعدل', 'أن نفوز على الآخرين', 'أن نبتعد عن الناس'], ['To bring people together fairly', 'To beat other people', 'To stay away from people']),
    ] },
  { id: 'hira', e: '⛰️', t: { ar: 'غار حراء', en: 'The Cave of Hira' },
    text: {
      ar: 'كان النبي ﷺ يحب أن يخلو في غار حراء في جبل النور ليتفكّر ويعبد الله. ولمّا بلغ الأربعين جاءه المَلَك جبريل عليه السلام وقال: اقرأ. فنزلت أول آيات القرآن: «اقرأ باسم ربك الذي خلق». رجع النبي ﷺ إلى بيته خائفًا، فطمأنته خديجة، وكانت أول من آمن به.',
      en: "The Prophet ﷺ liked to spend time alone in the Cave of Hira on Jabal An-Nur, thinking and worshipping Allah. When he was forty, the angel Jibril (peace be upon him) came to him and said, \"Read!\" The first verses of the Qur'an came down: \"Read in the name of your Lord who created.\" He ﷺ went home afraid, and Khadijah comforted him. She was the first person to believe in him.",
    },
    qs: [
      Q('أيّ مَلَك جاءه في الغار؟', 'Which angel came to him in the cave?', ['جبريل', 'ميكائيل', 'إسرافيل'], ['Jibril', 'Mika\'il', 'Israfil']),
      Q('ما أول كلمة نزلت من القرآن؟', "What was the first word of the Qur'an to come down?", ['اقرأ', 'صلِّ', 'اكتب'], ["Read (Iqra')", 'Pray', 'Write']),
      Q('من أول من آمن به؟', 'Who was the first person to believe in him?', ['خديجة', 'أبو لهب', 'أبو جهل'], ['Khadijah', 'Abu Lahab', 'Abu Jahl']),
    ] },
  { id: 'hijrah', e: '🐪', t: { ar: 'الهجرة', en: 'The Hijrah' },
    text: {
      ar: 'آذت قريش المسلمين في مكة، فأذن الله لهم بالهجرة إلى المدينة. خرج النبي ﷺ مع صاحبه أبي بكر الصديق، واختبآ في غار ثور ثلاثة أيام. ولمّا وصلا إلى المدينة استقبلهما أهلها بفرحٍ وأنشدوا: «طلع البدر علينا». ومن الهجرة يبدأ التقويم الهجري الذي نعرف به مواعيد رمضان والأعياد.',
      en: "The Quraysh hurt the Muslims in Makkah, so Allah allowed them to migrate to Madinah. The Prophet ﷺ left with his friend Abu Bakr As-Siddiq, and they hid in the Cave of Thawr for three days. When they reached Madinah, its people welcomed them with joy, singing \"Tala'a al-badru 'alayna\". The Islamic (Hijri) calendar, which tells us when Ramadan and Eid come, starts from the Hijrah.",
    },
    qs: [
      Q('من رافق النبي ﷺ في الهجرة؟', 'Who travelled with the Prophet ﷺ?', ['أبو بكر الصديق', 'عمر بن الخطاب', 'بلال بن رباح'], ['Abu Bakr As-Siddiq', 'Umar ibn Al-Khattab', 'Bilal ibn Rabah']),
      Q('أين اختبآ ثلاثة أيام؟', 'Where did they hide for three days?', ['في غار ثور', 'في غار حراء', 'في خيمة في الصحراء'], ['The Cave of Thawr', 'The Cave of Hira', 'A tent in the desert']),
      Q('ماذا يبدأ من الهجرة؟', 'What starts from the Hijrah?', ['التقويم الهجري', 'بناء الكعبة', 'بئر زمزم'], ['The Islamic (Hijri) calendar', "The building of the Ka'bah", 'The well of Zamzam']),
    ] },
  { id: 'mercy', e: '🕊️', t: { ar: 'فتح مكة والعفو', en: 'Makkah and forgiveness' },
    text: {
      ar: 'بعد سنوات عاد النبي ﷺ إلى مكة مع عشرة آلاف من المسلمين، فدخلها فاتحًا. واجتمع أهل مكة خائفين، وهم الذين آذوه وأخرجوه من بلده. فسألهم: ما تظنون أني فاعلٌ بكم؟ قالوا: خيرًا، أخٌ كريم وابن أخٍ كريم. فقال: اذهبوا فأنتم الطلقاء. فعفا عنهم جميعًا، فدخل كثيرٌ منهم في الإسلام.',
      en: 'Years later, the Prophet ﷺ returned to Makkah with ten thousand Muslims and entered it in victory. The people of Makkah, who had hurt him and driven him out of his home, gathered in fear. He asked them, "What do you think I will do with you?" They said, "Good – you are a noble brother and the son of a noble brother." He said, "Go, you are free." He forgave them all, and many of them became Muslims.',
    },
    qs: [
      Q('كم كان عدد المسلمين معه؟', 'How many Muslims came with him?', ['عشرة آلاف', 'مئة', 'ثلاثمئة'], ['Ten thousand', 'One hundred', 'Three hundred']),
      Q('ماذا فعل مع الذين آذوه؟', 'What did he do with the people who had hurt him?', ['عفا عنهم', 'عاقبهم', 'طردهم من مكة'], ['He forgave them', 'He punished them', 'He drove them out of Makkah']),
      Q('ماذا نتعلّم من هذه القصة؟', 'What do we learn from this story?', ['العفو والتسامح', 'الانتقام', 'الغضب الدائم'], ['To forgive', 'To take revenge', 'To stay angry']),
    ] },
];
