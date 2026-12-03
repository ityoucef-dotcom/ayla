// Listen & Write (إملاء) for 6–10 year olds — a full spelling & grammar path.
// Each level:  { id, icon, ar, en, tip:{ar, en, ex:[...]}, items:[[text, picture, wrongChoices?]], ...flags }
//   dots    – one dot per letter as a hint (short-word levels)
//   marks   – the child writes the harakat too (فتحة ضمة كسرة سكون شدة) – graded with them
//   tanween – the child writes the tanween (ً ٌ ٍ); other harakat are not graded
//   strict  – hamza / ة / ى must be exactly right (no "almost") – the level is about that rule
//   rules   – which kinds of wrong spellings to propose first in "Choose" mode (see dictation.js)
// Text may carry tashkeel: it helps the voice read correctly; it is only graded on marks/tanween levels.

export const DICT_LEVELS = {
  ar: [
    { id: 'a01', icon: '🐣', ar: 'كلمات قصيرة', en: 'Short words', dots: true, rules: ['letters'],
      tip: { ar: 'استمع جيدًا لكل حرف، واكتب الحروف بالترتيب من اليمين إلى اليسار.', en: 'Listen to every letter and write them in order, right to left.', ex: ['باب', 'قلم', 'شمس'] },
      items: [['باب', '🚪'], ['بيت', '🏠'], ['قلم', '✏️'], ['كلب', '🐶'], ['شمس', '☀️'], ['قمر', '🌙'], ['نمر', '🐯'], ['فيل', '🐘'],
        ['جمل', '🐪'], ['سمك', '🐟'], ['خبز', '🍞'], ['موز', '🍌'], ['عنب', '🍇'], ['حوت', '🐋'], ['بحر', '🌊'], ['ولد', '👦'], ['يد', '✋'], ['دب', '🐻']] },

    { id: 'a02', vid: '07J5iNy835c', icon: '🎵', ar: 'الحركات: فتحة، ضمة، كسرة', en: 'Harakat: a, u, i', marks: true, dots: true, rules: ['marks'],
      tip: { ar: 'الفتحة (ـَ) صوتها «a»، والضمة (ـُ) صوتها «u»، والكسرة (ـِ) صوتها «i». اكتب الحرف ثم حركته.', en: 'Fatha (ـَ) says "a", damma (ـُ) says "u", kasra (ـِ) says "i". Write the letter, then its haraka.', ex: ['كَتَبَ', 'كَرُمَ', 'شَرِبَ'] },
      items: [['كَتَبَ', '✍️'], ['ذَهَبَ', '🚶'], ['جَلَسَ', '🪑'], ['لَعِبَ', '⚽'], ['شَرِبَ', '🥤'], ['فَهِمَ', '💡'], ['رَسَمَ', '🎨'], ['فَتَحَ', '🚪'],
        ['سَمِعَ', '👂'], ['ضَحِكَ', '😄'], ['رَكِبَ', '🚲'], ['نَظَرَ', '👀'], ['كَرُمَ', '🎁'], ['حَزِنَ', '😢'], ['حَمَلَ', '🎒'], ['صَغُرَ', '🐜']] },

    { id: 'a03', icon: '🔘', ar: 'السكون والشدة', en: 'Sukun & shadda', marks: true, rules: ['marks'],
      tip: { ar: 'السكون (ـْ) حرف بلا حركة. الشدة (ـّ) حرف مكرر: الأول ساكن والثاني متحرك، فنكتبه مرة واحدة ونضع فوقه شدة.', en: 'Sukun (ـْ) = a letter with no vowel. Shadda (ـّ) = a letter said twice: write it once with a shadda on top.', ex: ['يَلْعَبُ', 'عَلَّمَ', 'مَدْرَسَةٌ'] },
      items: [['يَلْعَبُ', '⚽'], ['يَكْتُبُ', '✍️'], ['يَشْرَبُ', '🥤'], ['يَرْسُمُ', '🎨'], ['يَسْمَعُ', '👂'], ['قِرْدٌ', '🐒'], ['بَحْرٌ', '🌊'], ['شَمْسٌ', '☀️'],
        ['عَلَّمَ', '🧑‍🏫'], ['رَتَّبَ', '🧸'], ['نَظَّفَ', '🧽'], ['كَسَّرَ', '💥'], ['قِطٌّ', '🐱'], ['دُبٌّ', '🐻'], ['سُكَّرٌ', '🍬'], ['جَدَّتِي', '👵']] },

    { id: 'a04', vid: 'Pacv5gi3aQ4', icon: '🎶', ar: 'المدود: ا و ي', en: 'Long vowels ا و ي', dots: true, rules: ['madd', 'letters'],
      tip: { ar: 'الصوت الطويل يحتاج حرفًا: ألف بعد الفتحة (بَا)، واو بعد الضمة (بُو)، ياء بعد الكسرة (بِي).', en: 'A long sound needs a letter: alif after fatha (baa), waw after damma (buu), ya after kasra (bii).', ex: ['نار', 'نور', 'فيل'] },
      items: [['نار', '🔥'], ['نور', '💡'], ['فيل', '🐘'], ['سوق', '🛒'], ['ريش', '🪶'], ['كتاب', '📕'], ['صاروخ', '🚀'], ['فانوس', '🏮'],
        ['عصفور', '🐦'], ['طاووس', '🦚'], ['زيتون', '🫒'], ['سكين', '🔪'], ['قاموس', '📖'], ['بالون', '🎈'], ['تاج', '👑'], ['حليب', '🥛']] },

    { id: 'a05', vid: 'kSuBERWbNwo', icon: '🎀', ar: 'التاء المربوطة والمفتوحة والهاء', en: 'ة, ت or ه', strict: true, rules: ['taa'],
      tip: { ar: 'إذا وقفنا على الكلمة فنطقناها «هـ» نكتبها تاءً مربوطة (ة) مثل: شجرة. وإذا بقيت «ت» نكتبها مفتوحة (ت) مثل: بيت، بنات. وإذا كانت «هـ» دائمًا فهي هاء: وجه.', en: 'If the end sounds "h" when you stop, write ة (shajara). If it stays "t", write ت (bayt, banaat). If it is always "h", write ه (wajh).', ex: ['شجرة', 'بيت', 'وجه'] },
      items: [['قطة', '🐱'], ['شجرة', '🌳'], ['تفاحة', '🍎'], ['مدرسة', '🏫'], ['فراشة', '🦋'], ['ساعة', '⌚'], ['بنت', '👧'], ['بيت', '🏠'],
        ['حوت', '🐋'], ['زيت', '🫒'], ['صوت', '🔊'], ['وقت', '⏰'], ['بنات', '👧👧'], ['نبتة', '🌱'], ['وجه', '😊'], ['فواكه', '🍓'], ['مياه', '💧'], ['شفاه', '👄']] },

    { id: 'a06', vid: 'chfSXsFL3Wg', icon: '☀️', ar: 'اللام الشمسية', en: 'Sun letters (ال)', strict: true, rules: ['shams'],
      tip: { ar: 'اللام الشمسية نكتبها ولا ننطقها، ويأتي بعدها حرف مشدد: الشَّمس، النَّجمة. حروفها: ت ث د ذ ر ز س ش ص ض ط ظ ل ن.', en: 'Sun lam: we write ل but do not say it; the next letter is doubled: ash-shams, an-najma.', ex: ['الشمس', 'النجمة', 'الدب'] },
      items: [['الشمس', '☀️'], ['السمك', '🐟'], ['التفاحة', '🍎'], ['النجمة', '⭐'], ['الشجرة', '🌳'], ['الصديق', '🤝'], ['الطبيب', '🧑‍⚕️'], ['الدب', '🐻'],
        ['الذئب', '🐺'], ['الزرافة', '🦒'], ['الرمل', '🏖️'], ['الثوب', '👘'], ['الضفدع', '🐸'], ['النمر', '🐯'], ['السماء', '🌌'], ['الليل', '🌃']] },

    { id: 'a07', vid: 'WwKe_sTPi-A', icon: '🌙', ar: 'اللام القمرية', en: 'Moon letters (ال)', strict: true, rules: ['shams', 'hamzaq'],
      tip: { ar: 'اللام القمرية نكتبها وننطقها ساكنة: القَمَر، البَيت. حروفها مجموعة في: «ابغِ حجك وخف عقيمه».', en: 'Moon lam: we write ل and say it: al-qamar, al-bayt.', ex: ['القمر', 'البيت', 'الكتاب'] },
      items: [['القمر', '🌙'], ['الكتاب', '📕'], ['البيت', '🏠'], ['الحليب', '🥛'], ['الفيل', '🐘'], ['الأرنب', '🐰'], ['الجمل', '🐪'], ['الخبز', '🍞'],
        ['العين', '👁️'], ['الغيمة', '☁️'], ['الكرة', '⚽'], ['الموز', '🍌'], ['الولد', '👦'], ['الهلال', '🌙'], ['اليد', '✋'], ['الباب', '🚪']] },

    { id: 'a08', vid: '-_qoW13IpKc', icon: '🔔', ar: 'التنوين', en: 'Tanween', tanween: true, rules: ['tanween'],
      tip: { ar: 'التنوين نون ساكنة ننطقها ولا نكتبها نونًا، بل نكتب: ـً ـٌ ـٍ. تنوين الفتح نضيف معه ألفًا: شكرًا، إلا بعد التاء المربوطة (قطةً) وبعد الهمزة التي قبلها ألف (ماءً).', en: 'Tanween sounds like "n" but we never write ن: we write ـً ـٌ ـٍ. With ـً add an alif (shukran) — except after ة (qittatan) and after اء (maa-an).', ex: ['شكرًا', 'كتابٌ', 'في بيتٍ'] },
      items: [['شُكْرًا', '🙏'], ['عَفْوًا', '😊'], ['أَهْلًا', '👋'], ['كِتَابٌ', '📕'], ['قَلَمٌ', '✏️'], ['شَجَرَةٌ', '🌳'], ['رَأَيْتُ قِطَّةً', '🐱'], ['شَرِبْتُ مَاءً', '💧'],
        ['أَكَلْتُ مَوْزًا', '🍌'], ['فِي بَيْتٍ', '🏠'], ['مَعَ صَدِيقٍ', '🤝'], ['رَسَمْتُ وَرْدَةً', '🌸'], ['لَعِبْتُ بِكُرَةٍ', '⚽'], ['أَرَى نَجْمًا', '⭐'], ['وَلَدٌ جَمِيلٌ', '👦']] },

    { id: 'a09', icon: '✂️', ar: 'همزة القطع', en: 'Hamzat al-qat (أ إ)', strict: true, rules: ['hamzaq'],
      tip: { ar: 'همزة القطع ننطقها دائمًا، حتى في وسط الكلام. نكتبها فوق الألف (أ) مع الفتحة والضمة، وتحتها (إ) مع الكسرة.', en: 'Hamzat al-qat is always said, even mid-sentence: write أ with fatha/damma, إ with kasra.', ex: ['أرنب', 'أُم', 'إبرة'] },
      items: [['أرنب', '🐰'], ['أسد', '🦁'], ['أم', '👩'], ['أب', '👨'], ['إبرة', '🪡'], ['أذن', '👂'], ['إصبع', '☝️'], ['أخ', '👦'],
        ['إناء', '🥣'], ['أنف', '👃'], ['أشجار', '🌳'], ['أكل', '🍽️'], ['إبريق', '🫖'], ['أحمر', '🔴'], ['إشارة', '🚦'], ['أسنان', '🦷']] },

    { id: 'a10', icon: '🔗', ar: 'همزة الوصل', en: 'Hamzat al-wasl (ا)', strict: true, rules: ['hamzaw'],
      tip: { ar: 'همزة الوصل ننطقها في أول الكلام فقط، ونكتبها ألفًا بلا همزة (ا): ابن، اسم، اثنان، امرأة، وفي الأمر: اكتب، اجلس.', en: 'Hamzat al-wasl is only said at the start: write a plain ا with no hamza: ibn, ism, uktub.', ex: ['ابن', 'اسم', 'اكتب'] },
      items: [['ابن', '👦'], ['ابنة', '👧'], ['اسم', '📛'], ['اثنان', '2️⃣'], ['اثنتان', '✌️'], ['امرأة', '👩'], ['اكتب', '✍️'], ['اجلس', '🪑'],
        ['اشرب', '🥤'], ['استمع', '👂'], ['انتبه', '👀'], ['اسمع', '🔊'], ['اذهب', '🚶'], ['اقرأ', '📖'], ['انظر', '🔭']] },

    { id: 'a11', icon: '🪜', ar: 'الهمزة المتوسطة والمتطرفة', en: 'Hamza in the middle & end', strict: true, rules: ['hamzam'],
      tip: { ar: 'في الوسط نكتب الهمزة على حرف يناسب أقوى حركة: الكسرة أقوى (ئ)، ثم الضمة (ؤ)، ثم الفتحة (أ). وفي الآخر بعد حرف ساكن أو ألف نكتبها على السطر (ء).', en: 'In the middle, the strongest vowel picks the seat: kasra → ئ, damma → ؤ, fatha → أ. At the end after a sukun or alif, write ء on the line.', ex: ['بئر', 'سؤال', 'سماء'] },
      items: [['سؤال', '❓'], ['بئر', '🕳️'], ['فأر', '🐭'], ['رأس', '🙂'], ['كأس', '🏆'], ['ذئب', '🐺'], ['لؤلؤ', '🦪'], ['سماء', '🌌'],
        ['ماء', '💧'], ['هدوء', '🤫'], ['شاطئ', '🏖️'], ['مساء', '🌆'], ['يقرأ', '📖'], ['يسأل', '🙋'], ['رئة', '🫁'], ['دفء', '🔥']] },

    { id: 'a12', icon: '🪁', ar: 'الألف اللينة (ا / ى)', en: 'Alif: ا or ى', strict: true, rules: ['alif'],
      tip: { ar: 'في آخر الفعل الثلاثي: إذا كان أصلها واوًا نكتبها (ا) مثل دعا (يدعو)، وإذا كان أصلها ياءً نكتبها (ى) مثل مشى (يمشي). وفي الكلمات الأطول نكتبها (ى) إلا إذا سبقتها ياء: دنيا.', en: 'At the end of a 3-letter verb: from و → ا (da‘aa, yad‘uu); from ي → ى (mashaa, yamshii). Longer words → ى, unless a ي comes before it: dunyaa.', ex: ['دعا', 'مشى', 'مستشفى'] },
      items: [['مشى', '🚶'], ['بكى', '😢'], ['رمى', '🤾'], ['بنى', '🏗️'], ['دعا', '🤲'], ['عصا', '🦯'], ['نجا', '🛟'], ['علا', '⬆️'],
        ['مستشفى', '🏥'], ['إلى', '➡️'], ['على', '⬇️'], ['دنيا', '🌍'], ['هدايا', '🎁'], ['حلوى', '🍬'], ['ليلى', '👧'], ['موسيقى', '🎼']] },

    { id: 'a13', icon: '👻', ar: 'حروف تُنطق ولا تُكتب', en: 'Hidden letters', strict: true, rules: ['hidden'],
      tip: { ar: 'بعض الكلمات فيها ألف ننطقها ولا نكتبها: هذا، هذه، ذلك، لكن، الله، الرحمن، هؤلاء. وبعضها فيها حرف نكتبه ولا ننطقه: عمرو، مائة، ذهبوا.', en: 'Some words hide an alif we say but never write: haadha, haadhihi, dhaalika, laakin, Allah. Some have a letter we write but do not say: ‘Amr, mi’a, dhahabuu.', ex: ['هذا', 'لكن', 'ذهبوا'] },
      items: [['هذا', '👉'], ['هذه', '👉'], ['ذلك', '👈'], ['لكن', '🤔'], ['الله', '🤲'], ['الرحمن', '💛'], ['هؤلاء', '👨‍👩‍👧'], ['أولئك', '👥'],
        ['عمرو', '👦'], ['مائة', '💯'], ['ذهبوا', '🚶'], ['لعبوا', '⚽'], ['كتبوا', '✍️'], ['إله', '☝️']] },

    { id: 'a14', icon: '👫', ar: 'المذكر والمؤنث', en: 'Boy words & girl words', rules: ['gender'],
      tip: { ar: 'نضيف التاء المربوطة لنصف البنت: ولد صغير ← بنت صغيرة. وللفعل تاء ساكنة: كتب الولد ← كتبت البنت.', en: 'Add ة to describe a girl: walad sagheer → bint sagheera. Verbs add ت: kataba → katabat.', ex: ['بنت صغيرة', 'كتبت البنت', 'هي تلعب'] },
      items: [['ولد صغير', '👦'], ['بنت صغيرة', '👧', ['بنت صغير', 'بنت صغيره']], ['قط أبيض', '🐈'], ['قطة بيضاء', '🐈', ['قطة أبيض', 'قطة بيضا']],
        ['معلم نشيط', '🧑‍🏫'], ['معلمة نشيطة', '👩‍🏫', ['معلمة نشيط', 'معلمه نشيطه']], ['طبيب ماهر', '🧑‍⚕️'], ['طبيبة ماهرة', '👩‍⚕️', ['طبيبة ماهر', 'طبيبه ماهره']],
        ['هو يلعب', '👦', ['هو تلعب', 'هوا يلعب']], ['هي تلعب', '👧', ['هي يلعب', 'هيا تلعب']], ['كتب الولد', '✍️', ['كتبت الولد', 'كتب الوالد']], ['كتبت البنت', '✍️', ['كتب البنت', 'كتبة البنت']],
        ['جمل كبير', '🐪'], ['سيارة جديدة', '🚗', ['سيارة جديد', 'سياره جديده']]] },

    { id: 'a15', icon: '👥', ar: 'المفرد والمثنى والجمع', en: 'One, two, many', rules: ['number'],
      tip: { ar: 'المثنى نضيف له «ان»: كتابان، شجرتان. جمع المذكر نضيف «ون»: معلمون. جمع المؤنث نضيف «ات»: معلمات. وبعض الجموع تتغير: كتب، بيوت.', en: 'Two: add ـان (kitaabaan). Many boys: add ـون (mu‘allimuun). Many girls: add ـات (mu‘allimaat). Some plurals change shape: kutub, buyuut.', ex: ['كتابان', 'معلمون', 'معلمات'] },
      items: [['ولدان', '👦👦', ['ولدين', 'ولادان']], ['بنتان', '👧👧', ['بنتين', 'بنتتان']], ['قلمان', '✏️✏️', ['قلمين', 'قلمن']], ['شجرتان', '🌳🌳', ['شجرتين', 'شجرةان']],
        ['سمكتان', '🐟🐟', ['سمكةان', 'سمكتين']], ['معلمون', '🧑‍🏫🧑‍🏫🧑‍🏫', ['معلمين', 'معلمونا']], ['لاعبون', '⚽⚽⚽', ['لاعبين', 'لاعبوون']], ['معلمات', '👩‍🏫👩‍🏫👩‍🏫', ['معلمة', 'معلماة']],
        ['طالبات', '👧👧👧', ['طالبة', 'طالباة']], ['أقلام', '✏️✏️✏️', ['اقلام', 'قلمات']], ['كتب', '📚', ['كتابات', 'كتابون']], ['بيوت', '🏘️', ['بيتات', 'بيتون']],
        ['نجوم', '✨', ['نجمات', 'نجومة']], ['أطفال', '🧒🧒🧒', ['اطفال', 'طفلون']]] },

    { id: 'a16', icon: '👉', ar: 'الضمائر وأسماء الإشارة', en: 'Pronouns & this / that', rules: ['hamzaq', 'hidden'],
      tip: { ar: 'أنا، أنتَ، أنتِ، هو، هي، نحن، هم. للقريب: هذا (مذكر)، هذه (مؤنث)، هؤلاء (جمع). للبعيد: ذلك، تلك، أولئك.', en: 'I, you, he, she, we, they. Near: haadha (boy), haadhihi (girl), haa’ulaa’ (many). Far: dhaalika, tilka, ulaa’ika.', ex: ['أنا', 'هذه وردة', 'تلك شجرة'] },
      items: [['أنا', '🙋', ['انا', 'أنى']], ['أنت', '🫵', ['انت', 'أنتي']], ['هو', '👦', ['هوا', 'هوو']], ['هي', '👧', ['هيا', 'هى']], ['نحن', '👨‍👩‍👧', ['نحنو', 'نحنا']], ['هم', '👥', ['هما', 'همو']],
        ['هذا كتاب', '📕', ['هاذا كتاب', 'هذه كتاب']], ['هذه وردة', '🌸', ['هاذه وردة', 'هذا وردة']], ['ذلك جبل', '⛰️', ['ذالك جبل', 'تلك جبل']], ['تلك شجرة', '🌳', ['ذلك شجرة', 'تالك شجرة']],
        ['هؤلاء أطفال', '🧒🧒', ['هاؤلاء أطفال', 'هؤلاء اطفال']], ['نحن أصدقاء', '🤝', ['نحن اصدقاء', 'نحنو أصدقاء']]] },

    { id: 'a17', icon: '⏳', ar: 'الماضي والمضارع والأمر', en: 'Past, present & command', rules: ['hamzaw', 'taa'],
      tip: { ar: 'الماضي حدث وانتهى: لعبَ. المضارع يحدث الآن ويبدأ بأحد حروف «أنيت»: ألعب، نلعب، يلعب، تلعب. الأمر طلب: العبْ، اكتبْ (بهمزة وصل).', en: 'Past = finished: la‘iba. Present = now, starts with أ ن ي ت: al‘abu, yal‘abu. Command = do it: il‘ab, uktub (plain ا).', ex: ['لعبت', 'ألعب', 'العب'] },
      items: [['ذهبت إلى المدرسة', '🏫'], ['أذهب إلى الحديقة', '🏡'], ['اذهب إلى النوم', '😴'], ['شرب الولد الحليب', '🥛'], ['يشرب القط الماء', '🐱'], ['اشرب الماء', '💧'],
        ['لعبت البنت بالكرة', '⚽'], ['تلعب البنت', '👧'], ['العب معي', '🤝'], ['قرأت قصة', '📖'], ['أقرأ القرآن', '📗'], ['اقرأ كتابك', '📕']] },

    { id: 'a18', icon: '🧭', ar: 'حروف الجر', en: 'Little words: in, on, from…', rules: ['prep', 'hamzaq'],
      tip: { ar: 'حروف الجر: من، إلى، عن، على، في، الباء، الكاف، اللام. إذا دخلت اللام على «ال» حذفنا ألفها: لِلمسجد. وإذا دخلت الباء أو الكاف بقيت الألف: بالقلم، كالأسد.', en: 'min, ilaa, ‘an, ‘alaa, fii, bi-, ka-, li-. li- + al- loses the alif: lil-masjid. bi- and ka- keep it: bil-qalam, kal-asad.', ex: ['إلى البحر', 'للمسجد', 'بالقلم'] },
      items: [['في البيت', '🏠'], ['على الطاولة', '🪑', ['علا الطاولة', 'على الطاوله']], ['من السوق', '🛒'], ['إلى البحر', '🌊', ['الى البحر', 'إلا البحر']], ['عن القمر', '🌙'],
        ['كتبت بالقلم', '✏️', ['كتبت ب القلم', 'كتبت بلقلم']], ['ذهبت للمسجد', '🕌', ['ذهبت لالمسجد', 'ذهبت ل المسجد']], ['الكرة للولد', '⚽', ['الكرة لالولد', 'الكرة للوالد']],
        ['قوي كالأسد', '🦁', ['قوي كلأسد', 'قوي ك الأسد']], ['القطة تحت الطاولة', '🐱'], ['الطائر فوق الشجرة', '🐦'], ['سلمت على أمي', '👩', ['سلمت علا أمي', 'سلمت على امي']]] },

    { id: 'a19', icon: '📜', ar: 'جمل مفيدة', en: 'Sentences', rules: ['taa', 'hamzaq', 'shams'],
      tip: { ar: 'الجملة الاسمية تبدأ باسم: الشمسُ مشرقةٌ. والجملة الفعلية تبدأ بفعل: ذهبَ الولدُ. اترك مسافة بين الكلمات.', en: 'A noun sentence starts with a noun: the sun is bright. A verb sentence starts with a verb: the boy went. Leave a space between words.', ex: ['الشمس مشرقة', 'ذهب الولد'] },
      items: [['الشمس مشرقة', '☀️'], ['السماء زرقاء', '🌌'], ['أحب أمي وأبي', '👨‍👩‍👧'], ['ذهبت إلى المدرسة', '🏫'], ['أكلت تفاحة حمراء', '🍎'], ['الولد يقرأ القصة', '📖'],
        ['القطة تشرب الحليب', '🐱'], ['أساعد أمي في البيت', '🧹'], ['نلعب في الحديقة', '🏡'], ['المسجد بيت الله', '🕌'], ['العلم نور', '💡'], ['النظافة من الإيمان', '🧼']] },

    { id: 'a20', icon: '🕌', ar: 'كلمات إسلامية', en: 'Islamic words', rules: ['hidden', 'hamzaq'],
      tip: { ar: 'في لفظ الجلالة «الله» ألف ننطقها ولا نكتبها، وكذلك «إله» و«الرحمن».', en: 'Allah, ilaah and ar-Rahmaan hide an alif: we say it but do not write it.', ex: ['الله', 'إن شاء الله', 'الرحمن'] },
      items: [['بسم الله', '🤲'], ['الحمد لله', '💛'], ['سبحان الله', '✨'], ['الله أكبر', '🕌'], ['لا إله إلا الله', '☝️'], ['السلام عليكم', '👋'],
        ['جزاك الله خيرا', '🎁'], ['إن شاء الله', '🌙'], ['ما شاء الله', '😍'], ['أستغفر الله', '🤲'], ['القرآن الكريم', '📗'], ['رمضان كريم', '🏮']] },
  ],

  en: [
    { id: 'e01', vid: 'lFXaB4zZvMI', icon: '🐣', ar: 'كلمات من ٣ أحرف', en: 'CVC words', dots: true, rules: ['vowel'],
      tip: { ar: 'كل كلمة: حرف ساكن + حرف علة + حرف ساكن. استمع للصوت الأوسط جيدًا.', en: 'Consonant + vowel + consonant. Listen carefully to the middle sound: a, e, i, o, u.', ex: ['cat', 'bed', 'pig'] },
      items: [['cat', '🐱'], ['dog', '🐶'], ['sun', '☀️'], ['pig', '🐷'], ['bed', '🛏️'], ['hat', '🎩'], ['cup', '☕'], ['bus', '🚌'],
        ['fox', '🦊'], ['hen', '🐔'], ['red', '🔴'], ['box', '📦'], ['map', '🗺️'], ['net', '🥅'], ['jam', '🍓'], ['bug', '🐛']] },

    { id: 'e02', vid: 'vwxNBQnhRrM', icon: '🐥', ar: 'sh ch th ck', en: 'sh, ch, th, ck', dots: true, rules: ['digraph'],
      tip: { ar: 'حرفان يعطيان صوتًا واحدًا: sh = ش، ch = تش، th = ث، و ck في آخر الكلمة بعد حرف علة قصير.', en: 'Two letters, one sound: sh (ship), ch (chick), th (bath). Use ck after a short vowel at the end: duck.', ex: ['ship', 'chick', 'duck'] },
      items: [['ship', '🚢'], ['fish', '🐟'], ['shell', '🐚'], ['chick', '🐤'], ['chin', '🙂'], ['lunch', '🥪'], ['bath', '🛁'], ['moth', '🦋'],
        ['duck', '🦆'], ['sock', '🧦'], ['clock', '⏰'], ['rock', '🪨'], ['shop', '🏪'], ['chips', '🍟'], ['thin', '🥢'], ['shed', '🛖']] },

    { id: 'e03', icon: '🐸', ar: 'حروف متتالية', en: 'Blends', dots: true, rules: ['vowel', 'double'],
      tip: { ar: 'حرفان ساكنان معًا ونسمع الاثنين: fr، st، pl، nd.', en: 'Two consonants together and you hear both: fr (frog), st (star), nd (hand).', ex: ['frog', 'star', 'hand'] },
      items: [['frog', '🐸'], ['flag', '🚩'], ['drum', '🥁'], ['crab', '🦀'], ['star', '⭐'], ['plant', '🌱'], ['sled', '🛷'], ['tent', '⛺'],
        ['hand', '✋'], ['milk', '🥛'], ['nest', '🪺'], ['swim', '🏊'], ['stop', '🛑'], ['truck', '🚚'], ['desk', '🪑'], ['gift', '🎁']] },

    { id: 'e04', icon: '🪄', ar: 'حرف e السحري', en: 'Magic e', dots: true, rules: ['magic'],
      tip: { ar: 'حرف e في آخر الكلمة لا يُنطق، لكنه يجعل حرف العلة يقول اسمه: cap ← cape، kit ← kite.', en: 'The e at the end is silent but makes the vowel say its name: cap → cape, kit → kite.', ex: ['cake', 'bike', 'rose'] },
      items: [['cake', '🎂'], ['bike', '🚲'], ['rose', '🌹'], ['cube', '🧊'], ['kite', '🪁'], ['plane', '✈️'], ['snake', '🐍'], ['bone', '🦴'],
        ['five', '5️⃣'], ['nine', '9️⃣'], ['home', '🏠'], ['smile', '😊'], ['grape', '🍇'], ['flute', '🪈'], ['slide', '🛝'], ['whale', '🐋']] },

    { id: 'e05', icon: '🌈', ar: 'حرفا علة معًا', en: 'Vowel teams', rules: ['team'],
      tip: { ar: 'حرفا علة معًا يعطيان صوتًا طويلًا: ai/ay، ee/ea، oa/ow، oo.', en: 'Two vowels walk together, one long sound: ai/ay (rain, day), ee/ea (tree, sea), oa/ow (boat, snow), oo (moon).', ex: ['rain', 'tree', 'boat'] },
      items: [['rain', '🌧️'], ['tree', '🌳'], ['boat', '⛵'], ['moon', '🌙'], ['book', '📖'], ['sea', '🌊'], ['leaf', '🍃'], ['train', '🚂'],
        ['snow', '❄️'], ['bee', '🐝'], ['coat', '🧥'], ['mouse', '🐭'], ['cloud', '☁️'], ['paint', '🎨'], ['queen', '👸'], ['play', '🎮']] },

    { id: 'e06', icon: '🚗', ar: 'ar or er ir ur', en: 'ar, or, er, ir, ur', rules: ['rvowel'],
      tip: { ar: 'حرف r يغيّر صوت حرف العلة قبله: ar (car)، or (fork)، و er / ir / ur لها نفس الصوت تقريبًا — احفظها.', en: 'r changes the vowel: ar (car), or (fork). er, ir, ur sound the same — learn which one each word uses.', ex: ['car', 'bird', 'nurse'] },
      items: [['car', '🚗'], ['farm', '🚜'], ['shark', '🦈'], ['horse', '🐴'], ['fork', '🍴'], ['corn', '🌽'], ['bird', '🐦'], ['girl', '👧'],
        ['shirt', '👕'], ['nurse', '🧑‍⚕️'], ['turtle', '🐢'], ['purple', '🟣'], ['flower', '🌸'], ['letter', '✉️'], ['sister', '👧'], ['star', '⭐']] },

    { id: 'e07', icon: '👯', ar: 'حروف مكررة', en: 'Double letters', rules: ['double'],
      tip: { ar: 'بعد حرف علة قصير نكرر الحرف أحيانًا: apple، rabbit، bell. وفي آخر الكلمات القصيرة نكرر ll، ss، ff.', en: 'After a short vowel we often double the letter: apple, rabbit. Short words end in ll, ss, ff: bell, grass, cliff.', ex: ['apple', 'rabbit', 'bell'] },
      items: [['apple', '🍎'], ['bell', '🔔'], ['ball', '⚽'], ['doll', '🪆'], ['kitten', '🐱'], ['rabbit', '🐰'], ['puppy', '🐶'], ['butter', '🧈'],
        ['carrot', '🥕'], ['balloon', '🎈'], ['dinner', '🍽️'], ['happy', '😊'], ['sunny', '☀️'], ['hill', '⛰️'], ['egg', '🥚'], ['grass', '🌿']] },

    { id: 'e08', icon: '➕', ar: 'الجمع و ing', en: 'Plurals & -ing', rules: ['plural'],
      tip: { ar: 'الجمع: نضيف s (cats)، أو es بعد s x sh ch (boxes)، و y تصبح ies (babies). مع ing: نحذف e (make ← making) ونكرر الحرف بعد حرف علة قصير (run ← running).', en: 'Plural: add s, or es after s x sh ch (boxes); y → ies (babies). -ing: drop the e (making), double after a short vowel (running).', ex: ['boxes', 'babies', 'running'] },
      items: [['cats', '🐱🐱'], ['boxes', '📦📦'], ['foxes', '🦊🦊'], ['buses', '🚌🚌'], ['babies', '👶👶'], ['mice', '🐭🐭'], ['feet', '🦶🦶'], ['children', '🧒🧒'],
        ['running', '🏃'], ['swimming', '🏊'], ['making', '🎂'], ['playing', '🎮'], ['sleeping', '😴'], ['jumping', '🦘'], ['sitting', '🪑'], ['writing', '✍️']] },

    { id: 'e09', icon: '🤫', ar: 'حروف صامتة وكلمات صعبة', en: 'Silent letters & tricky words', strict: true, rules: ['silent'],
      tip: { ar: 'بعض الحروف نكتبها ولا ننطقها: k في knife، w في write، b في lamb، gh في light. وبعض الكلمات تُحفظ كما هي: said، friend، people.', en: 'Some letters are written but not said: knife, write, lamb, light. Some words must just be learned: said, friend, people.', ex: ['knife', 'lamb', 'light'] },
      items: [['knife', '🔪'], ['knee', '🦵'], ['write', '✍️'], ['lamb', '🐑'], ['thumb', '👍'], ['comb', '🪮'], ['light', '💡'], ['night', '🌙'],
        ['eight', '8️⃣'], ['laugh', '😂'], ['friend', '🤝'], ['said', '💬'], ['people', '👨‍👩‍👧'], ['school', '🏫'], ['two', '2️⃣'], ['ghost', '👻']] },

    { id: 'e10', icon: '📅', ar: 'الأيام والشهور والأعداد', en: 'Days, months & numbers', rules: ['team', 'silent'],
      tip: { ar: 'أيام الأسبوع والشهور تبدأ بحرف كبير دائمًا: Monday، April.', en: 'Days of the week and months always start with a capital letter: Monday, April.', ex: ['Monday', 'April', 'twelve'] },
      items: [['Monday', '📅'], ['Tuesday', '📅'], ['Wednesday', '📅'], ['Thursday', '📅'], ['Friday', '🕌'], ['Saturday', '📅'], ['Sunday', '☀️'],
        ['January', '❄️'], ['April', '🌷'], ['July', '🏖️'], ['October', '🍂'], ['December', '⛄'], ['eleven', '1️⃣1️⃣'], ['twelve', '1️⃣2️⃣'], ['twenty', '2️⃣0️⃣'], ['hundred', '💯']] },

    { id: 'e11', icon: '✏️', ar: 'قواعد: a / an، is / are', en: 'Grammar: a/an, is/are, was/were', rules: ['grammar'],
      tip: { ar: 'نستخدم an قبل صوت حرف علة (an apple) و a قبل غيره (a cat). للمفرد is و was، وللجمع are و were. he/she has، I/you/we/they have.', en: 'an before a vowel sound (an apple), a before others (a cat). One → is / was, many → are / were. He/she has; I/you/we/they have.', ex: ['an apple', 'they are friends', 'she has a dog'] },
      items: [['an apple', '🍎'], ['a banana', '🍌'], ['an egg', '🥚'], ['an owl', '🦉'], ['a cat', '🐱'], ['this is a cat', '🐱'], ['these are cats', '🐱🐱'], ['she is happy', '😊'],
        ['they are friends', '🤝'], ['he was sleeping', '😴'], ['we were playing', '⚽'], ['I have a pen', '🖊️'], ['she has a dog', '🐶'], ['the dog runs', '🐕'], ['the dogs run', '🐕🐕']] },

    { id: 'e12', icon: '📜', ar: 'جمل', en: 'Sentences', rules: ['grammar', 'double', 'magic'],
      tip: { ar: 'الجملة تبدأ بحرف كبير وتنتهي بنقطة. اترك مسافة بين الكلمات.', en: 'A sentence starts with a capital letter and ends with a full stop. Leave a space between words.', ex: ['I love my mother', 'The sun is hot'] },
      items: [['I love my mother', '💗'], ['The sun is hot', '☀️'], ['I can read a book', '📖'], ['The cat is on the bed', '🐱'], ['We play in the park', '🛝'], ['My dad has a big car', '🚗'],
        ['The bird can fly', '🐦'], ['I like green apples', '🍏'], ['She is my best friend', '🤝'], ['Thank you very much', '🙏'], ['It is raining today', '🌧️'], ['We go to school', '🏫']] },

    { id: 'e13', icon: '🕌', ar: 'كلمات إسلامية', en: 'Islamic words', rules: ['team', 'silent'],
      tip: { ar: 'كلمات نستخدمها كل يوم — أسماء الأماكن والأعياد تبدأ بحرف كبير: Makkah، Eid.', en: 'Words we use every day — names of places and festivals start with a capital letter: Makkah, Eid.', ex: ['mosque', 'prayer', 'Ramadan'] },
      items: [['mosque', '🕌'], ['prayer', '🤲'], ['Quran', '📗'], ['Ramadan', '🏮'], ['Eid', '🎉'], ['Muslim', '☪️'], ['prophet', '✨'], ['angel', '😇'],
        ['kind', '💛'], ['honest', '🤝'], ['charity', '🎁'], ['Makkah', '🕋'], ['fasting', '🌙'], ['thank you', '🙏'], ['peace', '🕊️']] },
  ],
};

// Big, colourful alphabet keyboards (alphabetical order is easier for children than QWERTY)
export const KEYBOARDS = {
  ar: [
    ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ'],
    ['د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص'],
    ['ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق'],
    ['ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'],
    ['أ', 'إ', 'آ', 'ء', 'ؤ', 'ئ', 'ة', 'ى'],
  ],
  en: [
    ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
    ['h', 'i', 'j', 'k', 'l', 'm', 'n'],
    ['o', 'p', 'q', 'r', 's', 't', 'u'],
    ['v', 'w', 'x', 'y', 'z'],
  ],
};
// harakat row, shown on levels that grade them (label shows the mark on a ـ so children can see it)
export const MARKS = ['َ', 'ُ', 'ِ', 'ْ', 'ّ', 'ً', 'ٌ', 'ٍ'];
