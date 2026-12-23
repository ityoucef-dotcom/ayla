// v5.6 "Life skills" (مهارات الحياة): everyday life taught in many ways.
// Each unit mixes teaching methods: picture steps (learn, then put in order), right-or-wrong scenes
// (judging a situation), "what would you do?" choices (role play), sorting into baskets (classifying),
// tap-to-hear picture cards, calm breathing, copy-the-move exercise, a little shop with coins,
// and real children's videos (found on YouTube in Dec 2026). Every sentence is short and recorded.
// No Quran verse is written here, and the device voice never reads one.

// ---- videos for the life units (c: 'life' in the video list, u = unit) ----
export const LIFE_VIDEOS = [
  // hygiene
  { id: 'L89nN03pBzI', u: 'clean', l: 'en', m: true, a: 'l', t: 'Wash Your Hands with Baby Shark' },
  { id: 'emy_SBGqLLA', u: 'clean', l: 'en', m: true, a: 'l', t: 'Wash Your Hands Song' },
  { id: 'IMQBumkdQR0', u: 'clean', l: 'en', m: true, t: 'Happy Hands – hand washing song' },
  { id: 'wxMrtK-kYnE', u: 'clean', l: 'en', m: true, t: 'Elmo: Brushy Brush' },
  { id: 'RVW_owHkj-I', u: 'clean', l: 'ar', m: true, t: 'أغنية النظافة' },
  { id: '6UbrAtXvdWo', u: 'clean', l: 'ar', m: true, a: 'l', t: 'أغنية النظافة – حموص وحموصة' },
  { id: 'CrItYCwJWx8', u: 'clean', l: 'ar', m: true, a: 'l', t: 'أغنية نظيف نظيف' },
  { id: '4eHm6u29Q_w', u: 'clean', l: 'ar', m: true, t: 'أنشودة نظافة الأبدان' },
  // safety
  { id: 'XNr7-mbj3Dg', u: 'safety', l: 'ar', m: true, t: 'قوانين المرور للأطفال' },
  { id: '0PkCf8kcNyU', u: 'safety', l: 'ar', m: true, t: 'إشارات المرور وقواعد السلامة' },
  { id: '6vmo6QFqY3E', u: 'safety', l: 'ar', m: true, t: 'حزام الأمان – صديق الطريق' },
  { id: 'fglYQiYKCGQ', u: 'safety', l: 'ar', m: true, t: 'السلامة في المنزل' },
  { id: '3hjvLTPstGo', u: 'safety', l: 'en', m: true, t: 'How to Cross the Road Safely' },
  // feelings
  { id: 'lQZX1IIAnLw', u: 'feelings', l: 'en', m: true, a: 'l', t: 'This Is A Happy Face' },
  { id: 'KivttwaXQZ4', u: 'feelings', l: 'en', m: true, t: 'Feelings Song' },
  { id: '0076ZF4jg3o', u: 'feelings', l: 'en', m: true, t: 'Feelings and Emotions Song' },
  { id: 'XubS7NoAva4', u: 'feelings', l: 'ar', m: true, t: 'المشاعر والعواطف مع زكريا' },
  { id: 'ODAYr6J25Dk', u: 'feelings', l: 'ar', m: true, t: 'المشاعر للأطفال – آدم ومشمش' },
  { id: 'EKyKHAd7Bxo', u: 'feelings', l: 'ar', m: true, a: 'l', t: 'كيف نشعر؟' },
  // healthy food
  { id: 'Fa3giR1vnIo', u: 'food', l: 'ar', m: true, t: 'طعام صحي طعام ضار' },
  { id: 'zI7vGpAfyyg', u: 'food', l: 'ar', m: true, a: 'l', t: 'يمي الأكل الصحي' },
  { id: 'y3p8euFqBkI', u: 'food', l: 'ar', m: true, t: 'ما بك ثعلوب؟ الأكل الصحي' },
  { id: '5dR22hbln6w', u: 'food', l: 'en', m: true, t: 'Good Foods' },
  { id: 'tjT_nFtKTas', u: 'food', l: 'en', m: true, a: 'l', t: 'I Love Eating Vegetables' },
  { id: 'KBMxpDbp51A', u: 'food', l: 'en', m: true, t: 'Healthy Foods Rap with Cookie Monster' },
  // environment
  { id: '37JLoAGdv1c', u: 'earth', l: 'ar', m: true, t: 'حماية البيئة – آدم ومشمش' },
  { id: 'Oe0IJHNIytE', u: 'earth', l: 'ar', m: true, a: 'b', t: 'سراج: البيئة' },
  { id: 'lJToF8D9bdU', u: 'earth', l: 'en', m: true, t: 'Save the Planet' },
  { id: 'BaFpv03hq-4', u: 'earth', l: 'en', m: true, t: 'Recycle!' },
  // manners
  { id: 'TXH-qwmsWm0', u: 'manners', l: 'ar', m: true, t: 'آداب الطعام' },
  { id: 'FYj0nChyoxc', u: 'manners', l: 'en', m: true, a: 'l', t: 'Please & Thank You' },
  { id: 'qSnAVyqYT6c', u: 'manners', l: 'en', m: true, t: 'Please & Thank You – Fuzz Bunch' },
  // time
  { id: 'yhUD1gsxh6A', u: 'time', l: 'ar', m: true, a: 'l', t: 'أغنية أيام الأسبوع – كرزة' },
  { id: 'p4PgArjCZnA', u: 'time', l: 'ar', m: true, a: 'l', t: 'أيام الأسبوع – طيور بيبي' },
  { id: '2Vb7Zo8YXd8', u: 'time', l: 'ar', m: true, t: 'أنشودة أيام الأسبوع' },
  { id: 'mXMofxtDPUQ', u: 'time', l: 'en', m: true, t: 'Days of the Week Song' },
  { id: 'loINl3Ln6Ck', u: 'time', l: 'en', m: true, a: 'l', t: 'Days Of The Week' },
  // senses
  { id: 'aNpYAjqgjJs', u: 'senses', l: 'ar', m: true, t: 'أنشودة الحواس الخمس' },
  { id: 'b1RicSEcI2g', u: 'senses', l: 'ar', m: true, t: 'تعلم الحواس الخمس مع زكريا' },
  { id: 'GOtZ7z9vym8', u: 'senses', l: 'ar', m: true, t: 'الحواس الخمس – كرزة' },
  { id: 'KVymeq5NSTI', u: 'senses', l: 'en', m: true, a: 'l', t: 'Five Senses' },
  { id: 'vXXiyIGqliE', u: 'senses', l: 'en', m: true, t: 'Five Senses – The Kiboomers' },
  // money
  { id: 'KEPizjyUBaA', u: 'money', l: 'ar', m: true, a: 'b', t: 'د. سكيبو: النقود' },
];

// ---- the units ----
// acts: which activities the unit has. Activity data sits in the unit under the same name.
export const LIFE = [
  {
    id: 'clean', e: '🧼', ar: 'النظافة', en: 'Keeping clean', color: '#0fb9b1',
    intro: ['النظافة تحمينا من الجراثيم.', 'Keeping clean keeps germs away.'],
    acts: ['hands', 'teeth', 'rw', 'videos'],
    hands: { e: '🧼', ar: 'غسل اليدين', en: 'Washing hands', steps: [
      ['🚰', 'نبلل اليدين بالماء', 'Wet your hands with water'],
      ['🧴', 'نضع الصابون', 'Put on some soap'],
      ['🫧', 'نفرك اليدين جيدًا', 'Rub your hands well'],
      ['🖐️', 'ننظف بين الأصابع والأظافر', 'Clean between the fingers and the nails'],
      ['💦', 'نشطف اليدين بالماء', 'Rinse your hands with water'],
      ['🧻', 'ننشف اليدين بالمنشفة', 'Dry your hands with a towel'],
    ]},
    teeth: { e: '🪥', ar: 'تنظيف الأسنان', en: 'Brushing teeth', steps: [
      ['🪥', 'نبلل الفرشاة بالماء', 'Wet the toothbrush'],
      ['🫛', 'نضع قليلًا من المعجون', 'Put on a little toothpaste'],
      ['😁', 'نفرّش الأسنان من الأمام', 'Brush the front teeth'],
      ['🦷', 'نفرّش الأسنان من الداخل والخلف', 'Brush inside and at the back'],
      ['👅', 'ننظف اللسان بلطف', 'Gently clean your tongue'],
      ['💧', 'نمضمض بالماء', 'Rinse your mouth with water'],
    ]},
    rw: [
      ['🍽️', 'نغسل أيدينا قبل الأكل.', 'We wash our hands before eating.', true],
      ['🚽', 'نغسل أيدينا بعد الحمّام.', 'We wash our hands after the toilet.', true],
      ['🤧', 'نعطس ونغطي الفم بالمنديل.', 'We sneeze into a tissue.', true],
      ['🌙', 'ننام دون أن ننظف أسناننا.', 'We go to bed without brushing our teeth.', false],
      ['💅', 'نقضم أظافرنا بأسناننا.', 'We bite our nails.', false],
      ['🛁', 'نستحم ونلبس ملابس نظيفة.', 'We take a bath and wear clean clothes.', true],
      ['🗑️', 'نرمي المنديل على الأرض.', 'We throw the tissue on the floor.', false],
      ['🍎', 'نأكل التفاحة دون أن نغسلها.', 'We eat the apple without washing it.', false],
    ],
  },
  {
    id: 'safety', e: '🦺', ar: 'السلامة', en: 'Staying safe', color: '#eb3b5a',
    intro: ['نتعلم كيف نحافظ على أنفسنا.', 'We learn how to keep ourselves safe.'],
    acts: ['road', 'rw', 'what', 'videos'],
    road: { e: '🚦', ar: 'عبور الطريق', en: 'Crossing the road', steps: [
      ['🧑‍🧒', 'نمسك يد أحد الكبار', 'Hold a grown-up’s hand'],
      ['🛑', 'نقف على الرصيف', 'Stop on the pavement'],
      ['🚸', 'نذهب إلى ممر المشاة', 'Go to the crossing'],
      ['👀', 'ننظر يمينًا ويسارًا', 'Look right and left'],
      ['👂', 'نستمع إلى صوت السيارات', 'Listen for cars'],
      ['🟢', 'نعبر عندما يكون الطريق آمنًا', 'Cross when the road is safe'],
    ]},
    rw: [
      ['🔥', 'نلمس الفرن وهو ساخن.', 'We touch the oven when it is hot.', false],
      ['💊', 'نأكل الدواء وحدنا مثل الحلوى.', 'We eat medicine by ourselves like sweets.', false],
      ['🔌', 'نضع أصابعنا في الكهرباء.', 'We put our fingers in the socket.', false],
      ['🚗', 'نلبس حزام الأمان في السيارة.', 'We wear a seat belt in the car.', true],
      ['🚲', 'نلبس الخوذة عندما نركب الدراجة.', 'We wear a helmet on a bike.', true],
      ['🚪', 'نفتح الباب لشخص لا نعرفه.', 'We open the door to someone we do not know.', false],
      ['🏊', 'نسبح مع أحد الكبار.', 'We swim with a grown-up.', true],
      ['🧴', 'نشرب من زجاجة التنظيف.', 'We drink from a cleaning bottle.', false],
      ['✂️', 'نمشي بالمقص ورأسه إلى الأسفل.', 'We walk with scissors pointing down.', true],
      ['🪟', 'نتسلق على النافذة.', 'We climb on the window.', false],
    ],
    what: [
      { e: '🧍', ar: 'ضعنا في السوق. ماذا نفعل؟', en: 'You are lost in the shop. What do you do?',
        o: [['🧑‍💼', 'أبقى مكاني وأطلب المساعدة من موظف', 'Stay where I am and ask a worker for help'], ['🏃', 'أخرج وحدي إلى الشارع', 'Go out to the street alone'], ['🙈', 'أختبئ', 'Hide']] },
      { e: '🍬', ar: 'شخص غريب يعطينا حلوى. ماذا نفعل؟', en: 'A stranger offers you sweets. What do you do?',
        o: [['🙅', 'أقول لا، وأخبر أمي أو أبي', 'Say no, and tell mum or dad'], ['😋', 'آخذها وأذهب معه', 'Take them and go with him'], ['🤫', 'آخذها ولا أخبر أحدًا', 'Take them and tell nobody']] },
      { e: '✋', ar: 'شخص يلمسنا لمسة لا نحبها. ماذا نفعل؟', en: 'Someone touches you in a way you do not like. What do you do?',
        o: [['🗣️', 'أقول: لا! وأخبر من أثق به', 'Say “No!” and tell someone I trust'], ['🤐', 'أسكت وأحفظ السر', 'Keep quiet and keep the secret'], ['😢', 'أبكي ولا أقول شيئًا', 'Cry and say nothing']] },
      { e: '🔥', ar: 'رأينا نارًا في البيت. ماذا نفعل؟', en: 'You see a fire at home. What do you do?',
        o: [['📢', 'أخرج بسرعة وأنادي الكبار', 'Get out fast and call a grown-up'], ['💧', 'أطفئها وحدي', 'Put it out by myself'], ['🛏️', 'أختبئ تحت السرير', 'Hide under the bed']] },
      { e: '⚽', ar: 'الكرة ذهبت إلى الشارع. ماذا نفعل؟', en: 'The ball rolled into the street. What do you do?',
        o: [['🧑', 'أطلب من أحد الكبار أن يحضرها', 'Ask a grown-up to get it'], ['🏃', 'أركض وراءها بسرعة', 'Run after it fast'], ['🚗', 'أوقف السيارات بيدي', 'Stop the cars with my hand']] },
    ],
  },
  {
    id: 'feelings', e: '😊', ar: 'مشاعري', en: 'My feelings', color: '#f7b731',
    intro: ['كل المشاعر طبيعية. نتعلم أن نسميها ونهدأ.', 'All feelings are normal. We learn to name them and calm down.'],
    acts: ['cards', 'face', 'breathe', 'what', 'videos'],
    cards: [
      ['😊', 'سعيد', 'Happy', 'أبتسم وأشكر الله.', 'I smile and thank Allah.'],
      ['😢', 'حزين', 'Sad', 'أخبر أمي وأطلب حضنًا.', 'I tell mum and ask for a hug.'],
      ['😠', 'غاضب', 'Angry', 'أتنفس ببطء وأعدّ إلى عشرة.', 'I breathe slowly and count to ten.'],
      ['😨', 'خائف', 'Scared', 'أذهب إلى من أحب وأقول: بسم الله.', 'I go to someone I love and say Bismillah.'],
      ['😮', 'متفاجئ', 'Surprised', 'واو! شيء جديد!', 'Wow! Something new!'],
      ['🥱', 'متعب', 'Tired', 'أرتاح وأنام قليلًا.', 'I rest and have a little sleep.'],
      ['😳', 'خجول', 'Shy', 'أبدأ بكلمة صغيرة: السلام عليكم.', 'I start with one small word: Assalamu alaikum.'],
      ['🥰', 'محبوب', 'Loved', 'أعانق عائلتي.', 'I hug my family.'],
      ['😎', 'فخور', 'Proud', 'نجحت لأني حاولت.', 'I did it because I tried.'],
      ['😟', 'قلق', 'Worried', 'أتكلم مع من أثق به.', 'I talk to someone I trust.'],
    ],
    face: [
      ['🎁', 'حصل على هدية.', 'He got a present.', 0],
      ['🧸', 'ضاعت لعبته.', 'He lost his toy.', 1],
      ['🏰', 'أخوه هدم برجه.', 'His brother knocked down his tower.', 2],
      ['⛈️', 'سمع صوت الرعد.', 'He heard the thunder.', 3],
      ['🎉', 'جاء الضيوف فجأة.', 'Guests arrived all of a sudden.', 4],
      ['🌙', 'لعب طوال اليوم.', 'He played all day long.', 5],
      ['🏆', 'ربح السباق.', 'He won the race.', 8],
      ['🤗', 'عانقته جدته.', 'His grandma hugged him.', 7],
    ],
    what: [
      { e: '😠', ar: 'غضبنا كثيرًا. ماذا نفعل؟', en: 'You are very angry. What do you do?',
        o: [['🌬️', 'أتنفس ببطء وأهدأ', 'Breathe slowly and calm down'], ['👊', 'أضرب أخي', 'Hit my brother'], ['📢', 'أصرخ وأكسر الألعاب', 'Shout and break toys']] },
      { e: '😢', ar: 'صديقنا يبكي. ماذا نفعل؟', en: 'Your friend is crying. What do you do?',
        o: [['🤗', 'أسأله: ما بك؟ وأساعده', 'Ask “What is wrong?” and help'], ['😂', 'أضحك عليه', 'Laugh at him'], ['🚶', 'أتركه وأذهب', 'Walk away']] },
      { e: '🧩', ar: 'اللعبة صعبة علينا. ماذا نفعل؟', en: 'The game is hard for you. What do you do?',
        o: [['💪', 'أحاول مرة أخرى أو أطلب المساعدة', 'Try again or ask for help'], ['😤', 'أرمي اللعبة', 'Throw the game'], ['😭', 'أبكي وأتوقف', 'Cry and give up']] },
    ],
  },
  {
    id: 'food', e: '🥗', ar: 'طعامي الصحي', en: 'Healthy food', color: '#20bf6b',
    intro: ['الطعام الصحي يجعلنا أقوياء.', 'Healthy food makes us strong.'],
    acts: ['sort', 'rw', 'videos'],
    sort: { ar: 'صحي أم قليلًا فقط؟', en: 'Healthy, or only a little?', bins: [['💪', 'نأكله كل يوم', 'Every day'], ['🤏', 'قليلًا فقط', 'Only a little']], items: [
      ['🍎', 'تفاحة', 'Apple', 0], ['🥕', 'جزر', 'Carrot', 0], ['🥛', 'حليب', 'Milk', 0], ['🍌', 'موز', 'Banana', 0], ['🥦', 'بروكلي', 'Broccoli', 0],
      ['🐟', 'سمك', 'Fish', 0], ['🥚', 'بيض', 'Egg', 0], ['💧', 'ماء', 'Water', 0], ['🫘', 'عدس', 'Lentils', 0], ['🍞', 'خبز', 'Bread', 0], ['🌰', 'تمر', 'Dates', 0],
      ['🍭', 'مصاصة', 'Lollipop', 1], ['🍟', 'بطاطا مقلية', 'Chips', 1], ['🍩', 'دونات', 'Doughnut', 1], ['🥤', 'مشروب غازي', 'Fizzy drink', 1],
      ['🍫', 'شوكولاتة', 'Chocolate', 1], ['🍬', 'حلوى', 'Sweets', 1], ['🍰', 'كعكة', 'Cake', 1],
    ]},
    rw: [
      ['🍳', 'نأكل الفطور كل صباح.', 'We eat breakfast every morning.', true],
      ['💧', 'نشرب الماء كثيرًا.', 'We drink lots of water.', true],
      ['🍭', 'نأكل الحلوى بدل الغداء.', 'We eat sweets instead of lunch.', false],
      ['🥗', 'نأكل الخضار والفواكه.', 'We eat vegetables and fruit.', true],
      ['🤲', 'نقول بسم الله ونأكل باليمين.', 'We say Bismillah and eat with the right hand.', true],
      ['🍔', 'نأكل حتى نتعب من الشبع.', 'We eat until we feel sick.', false],
    ],
  },
  {
    id: 'earth', e: '🌍', ar: 'بيئتي', en: 'Our earth', color: '#26de81',
    intro: ['الأرض بيتنا. نحافظ عليها نظيفة.', 'The earth is our home. We keep it clean.'],
    acts: ['sort', 'rw', 'videos'],
    sort: { ar: 'في أي سلة نضعها؟', en: 'Which bin does it go in?', bins: [['📄', 'ورق', 'Paper'], ['🧴', 'بلاستيك', 'Plastic'], ['🍂', 'بقايا طعام', 'Food scraps']], items: [
      ['📰', 'جريدة', 'Newspaper', 0], ['📦', 'صندوق كرتون', 'Cardboard box', 0], ['✉️', 'ظرف', 'Envelope', 0], ['📄', 'ورقة', 'Paper sheet', 0],
      ['🍼', 'زجاجة بلاستيك', 'Plastic bottle', 1], ['🛍️', 'كيس بلاستيك', 'Plastic bag', 1], ['🥤', 'كوب بلاستيك', 'Plastic cup', 1], ['🧃', 'علبة عصير', 'Juice box', 1],
      ['🍌', 'قشر الموز', 'Banana peel', 2], ['🍎', 'بقايا تفاحة', 'Apple core', 2], ['🥚', 'قشر البيض', 'Egg shells', 2], ['🍂', 'أوراق الشجر', 'Leaves', 2],
    ]},
    rw: [
      ['🚰', 'نترك الماء مفتوحًا.', 'We leave the water running.', false],
      ['💡', 'نطفئ الضوء عندما نخرج.', 'We switch off the light when we leave.', true],
      ['🌳', 'نزرع شجرة ونسقيها.', 'We plant a tree and water it.', true],
      ['🗑️', 'نرمي القمامة في الشارع.', 'We throw rubbish in the street.', false],
      ['🌸', 'نقطف الزهور في الحديقة.', 'We pick the flowers in the park.', false],
      ['🐦', 'نضع ماء للطيور.', 'We put out water for the birds.', true],
      ['🛍️', 'نحمل كيس القماش للتسوق.', 'We take a cloth bag to the shop.', true],
    ],
  },
  {
    id: 'manners', e: '🤝', ar: 'آدابي', en: 'Good manners', color: '#a55eea',
    intro: ['الكلمة الطيبة صدقة.', 'A kind word is a charity.'],
    acts: ['cards', 'what', 'rw', 'videos'],
    cards: [
      ['👋', 'السلام عليكم', 'Assalamu alaikum', 'نقولها عندما نلقى الناس.', 'We say it when we meet people.'],
      ['🙏', 'من فضلك', 'Please', 'نقولها عندما نطلب شيئًا.', 'We say it when we ask for something.'],
      ['💐', 'شكرًا', 'Thank you', 'نقولها عندما يساعدنا أحد.', 'We say it when someone helps us.'],
      ['😔', 'آسف', 'Sorry', 'نقولها عندما نخطئ.', 'We say it when we make a mistake.'],
      ['🚶', 'عن إذنك', 'Excuse me', 'نقولها عندما نريد أن نمر.', 'We say it when we want to pass.'],
      ['🍽️', 'بسم الله', 'Bismillah', 'نقولها قبل الأكل.', 'We say it before we eat.'],
      ['🤲', 'الحمد لله', 'Alhamdulillah', 'نقولها بعد الأكل.', 'We say it after we eat.'],
      ['🤧', 'يرحمك الله', 'Yarhamuk Allah', 'نقولها لمن عطس وقال الحمد لله.', 'We say it when someone sneezes and says Alhamdulillah.'],
    ],
    what: [
      { e: '🎁', ar: 'الجدة أعطتنا هدية. ماذا نقول؟', en: 'Grandma gives you a present. What do you say?',
        o: [['💐', 'شكرًا', 'Thank you'], ['😔', 'آسف', 'Sorry'], ['🚶', 'عن إذنك', 'Excuse me']] },
      { e: '🧃', ar: 'نريد عصيرًا. ماذا نقول؟', en: 'You want some juice. What do you say?',
        o: [['🙏', 'من فضلك', 'Please'], ['🤧', 'يرحمك الله', 'Yarhamuk Allah'], ['👋', 'مع السلامة', 'Goodbye']] },
      { e: '💥', ar: 'كسرنا لعبة صديقنا. ماذا نقول؟', en: 'You broke your friend’s toy. What do you say?',
        o: [['😔', 'آسف', 'Sorry'], ['💐', 'شكرًا', 'Thank you'], ['🍽️', 'بسم الله', 'Bismillah']] },
      { e: '🏠', ar: 'دخلنا البيت. ماذا نقول؟', en: 'You come into the house. What do you say?',
        o: [['👋', 'السلام عليكم', 'Assalamu alaikum'], ['🙏', 'من فضلك', 'Please'], ['🤲', 'الحمد لله', 'Alhamdulillah']] },
      { e: '🍽️', ar: 'انتهينا من الأكل. ماذا نقول؟', en: 'You finished eating. What do you say?',
        o: [['🤲', 'الحمد لله', 'Alhamdulillah'], ['😔', 'آسف', 'Sorry'], ['🚶', 'عن إذنك', 'Excuse me']] },
      { e: '🚪', ar: 'نريد أن نمر بين الناس. ماذا نقول؟', en: 'You want to pass between people. What do you say?',
        o: [['🚶', 'عن إذنك', 'Excuse me'], ['💐', 'شكرًا', 'Thank you'], ['🍽️', 'بسم الله', 'Bismillah']] },
    ],
    rw: [
      ['🧸', 'نشارك ألعابنا مع أصدقائنا.', 'We share our toys with our friends.', true],
      ['🗣️', 'نقاطع الكبار وهم يتكلمون.', 'We interrupt grown-ups while they talk.', false],
      ['👵', 'نساعد الجدة في حمل الأغراض.', 'We help grandma carry things.', true],
      ['🧹', 'نرتب ألعابنا بعد اللعب.', 'We tidy our toys after playing.', true],
      ['😝', 'نسخر من الآخرين.', 'We make fun of others.', false],
      ['⏳', 'ننتظر دورنا في اللعب.', 'We wait for our turn.', true],
    ],
  },
  {
    id: 'time', e: '📅', ar: 'يومي ووقتي', en: 'My day and time', color: '#4b7bec',
    intro: ['نرتب يومنا: صباح وظهر ومساء وليل.', 'We plan our day: morning, noon, evening and night.'],
    acts: ['week', 'morning', 'bedtime', 'pick', 'videos'],
    week: { e: '📅', ar: 'أيام الأسبوع', en: 'Days of the week', steps: [
      ['☀️', 'الأحد', 'Sunday'], ['🌤️', 'الإثنين', 'Monday'], ['⛅', 'الثلاثاء', 'Tuesday'], ['🌥️', 'الأربعاء', 'Wednesday'],
      ['🌈', 'الخميس', 'Thursday'], ['🕌', 'الجمعة', 'Friday'], ['🎈', 'السبت', 'Saturday'],
    ]},
    morning: { e: '🌅', ar: 'روتين الصباح', en: 'Morning routine', steps: [
      ['⏰', 'أستيقظ وأقول: الحمد لله', 'Wake up and say Alhamdulillah'],
      ['🚽', 'أذهب إلى الحمّام', 'Go to the toilet'],
      ['🧼', 'أغسل وجهي ويديّ', 'Wash my face and hands'],
      ['🪥', 'أنظف أسناني', 'Brush my teeth'],
      ['👕', 'ألبس ملابسي', 'Get dressed'],
      ['🥣', 'آكل الفطور', 'Eat breakfast'],
      ['🎒', 'أحمل حقيبتي وأقول: بسم الله', 'Take my bag and say Bismillah'],
    ]},
    bedtime: { e: '🌙', ar: 'روتين النوم', en: 'Bedtime routine', steps: [
      ['🧸', 'أرتب ألعابي', 'Tidy my toys'],
      ['🛁', 'أستحم', 'Have a bath'],
      ['👚', 'ألبس ملابس النوم', 'Put on my pyjamas'],
      ['🪥', 'أنظف أسناني', 'Brush my teeth'],
      ['📖', 'أسمع قصة', 'Listen to a story'],
      ['🤲', 'أقول دعاء النوم', 'Say the sleeping dua'],
      ['😴', 'أنام مبكرًا', 'Sleep early'],
    ]},
    pick: [
      { e: '🌅', ar: 'متى تشرق الشمس؟', en: 'When does the sun rise?', o: [['🌅', 'في الصباح', 'In the morning'], ['🌙', 'في الليل', 'At night'], ['🌇', 'في المساء', 'In the evening']] },
      { e: '😴', ar: 'متى ننام؟', en: 'When do we sleep?', o: [['🌙', 'في الليل', 'At night'], ['☀️', 'في الظهر', 'At noon'], ['🌅', 'في الصباح', 'In the morning']] },
      { e: '🥣', ar: 'متى نأكل الفطور؟', en: 'When do we eat breakfast?', o: [['🌅', 'في الصباح', 'In the morning'], ['🌙', 'في الليل', 'At night'], ['🌇', 'في المساء', 'In the evening']] },
      { e: '🕌', ar: 'في أي يوم نصلي الجمعة؟', en: 'On which day do we pray Jumuah?', o: [['🕌', 'الجمعة', 'Friday'], ['☀️', 'الأحد', 'Sunday'], ['🌤️', 'الإثنين', 'Monday']] },
      { e: '📅', ar: 'كم يومًا في الأسبوع؟', en: 'How many days are in a week?', o: [['7', 'سبعة', 'Seven'], ['5', 'خمسة', 'Five'], ['10', 'عشرة', 'Ten']] },
      { e: '🗓️', ar: 'كم شهرًا في السنة؟', en: 'How many months are in a year?', o: [['12', 'اثنا عشر', 'Twelve'], ['7', 'سبعة', 'Seven'], ['30', 'ثلاثون', 'Thirty']] },
      { e: '❄️', ar: 'في أي فصل يكون الجو باردًا؟', en: 'Which season is cold?', o: [['❄️', 'الشتاء', 'Winter'], ['☀️', 'الصيف', 'Summer'], ['🌸', 'الربيع', 'Spring']] },
      { e: '🌸', ar: 'في أي فصل تتفتح الزهور؟', en: 'In which season do flowers bloom?', o: [['🌸', 'الربيع', 'Spring'], ['❄️', 'الشتاء', 'Winter'], ['🍂', 'الخريف', 'Autumn']] },
      { e: '🍂', ar: 'في أي فصل تسقط أوراق الشجر؟', en: 'In which season do leaves fall?', o: [['🍂', 'الخريف', 'Autumn'], ['☀️', 'الصيف', 'Summer'], ['🌸', 'الربيع', 'Spring']] },
      { e: '🏖️', ar: 'في أي فصل يكون الجو حارًا؟', en: 'Which season is hot?', o: [['☀️', 'الصيف', 'Summer'], ['❄️', 'الشتاء', 'Winter'], ['🍂', 'الخريف', 'Autumn']] },
    ],
  },
  {
    id: 'senses', e: '👀', ar: 'حواسي الخمس', en: 'My five senses', color: '#fa8231',
    intro: ['خلق الله لنا خمس حواس نكتشف بها العالم.', 'Allah gave us five senses to explore the world.'],
    acts: ['cards', 'sort', 'videos'],
    cards: [
      ['👀', 'البصر', 'Sight', 'أرى بعينيّ الألوان والأشكال.', 'I see colours and shapes with my eyes.'],
      ['👂', 'السمع', 'Hearing', 'أسمع بأذنيّ الأصوات.', 'I hear sounds with my ears.'],
      ['👃', 'الشم', 'Smell', 'أشم بأنفي رائحة الوردة.', 'I smell the flower with my nose.'],
      ['👅', 'التذوق', 'Taste', 'أتذوق بلساني الحلو والمالح.', 'I taste sweet and salty with my tongue.'],
      ['✋', 'اللمس', 'Touch', 'ألمس بيديّ الناعم والخشن.', 'I feel soft and rough with my hands.'],
    ],
    sort: { ar: 'بأي حاسة نعرفه؟', en: 'Which sense do we use?', bins: [['👀', 'البصر', 'Sight'], ['👂', 'السمع', 'Hearing'], ['👃', 'الشم', 'Smell'], ['👅', 'التذوق', 'Taste'], ['✋', 'اللمس', 'Touch']], items: [
      ['🌈', 'قوس قزح', 'Rainbow', 0], ['🎨', 'الألوان', 'Colours', 0], ['⭐', 'النجوم', 'Stars', 0],
      ['🔔', 'الجرس', 'Bell', 1], ['🐦', 'تغريد العصفور', 'Birdsong', 1], ['🥁', 'الطبل', 'Drum', 1],
      ['🌹', 'الوردة', 'Rose', 2], ['🧄', 'الثوم', 'Garlic', 2], ['🧼', 'الصابون', 'Soap', 2],
      ['🍯', 'العسل', 'Honey', 3], ['🍋', 'الليمون', 'Lemon', 3], ['🧂', 'الملح', 'Salt', 3],
      ['🧸', 'الدب الناعم', 'Soft teddy', 4], ['🧊', 'الثلج البارد', 'Cold ice', 4], ['🌵', 'الصبار', 'Cactus', 4],
    ]},
  },
  {
    id: 'body', e: '🤸', ar: 'جسمي يتحرك', en: 'Move my body', color: '#ff6b6b',
    intro: ['الرياضة والنوم والماء تجعل جسمنا قويًا.', 'Exercise, sleep and water make our body strong.'],
    acts: ['move', 'rw', 'breathe'],
    move: [
      ['🦘', 'اقفز', 'Jump', 'اقفزي'], ['👏', 'صفّق', 'Clap', 'صفّقي'], ['🙆', 'ارفع يديك إلى السماء', 'Reach up to the sky', 'ارفعي يديكِ إلى السماء'], ['🙇', 'المس أصابع قدميك', 'Touch your toes', 'المسي أصابع قدميكِ'],
      ['🌀', 'استدر حول نفسك', 'Turn around', 'استديري حول نفسكِ'], ['🦩', 'قف على قدم واحدة', 'Stand on one foot', 'قفي على قدم واحدة'], ['🏃', 'اركض في مكانك', 'Run on the spot', 'اركضي في مكانكِ'],
      ['🐸', 'اقفز مثل الضفدع', 'Jump like a frog', 'اقفزي مثل الضفدع'], ['🦅', 'رفرف مثل الطائر', 'Flap like a bird', 'رفرفي مثل الطائر'], ['🐢', 'امشِ ببطء مثل السلحفاة', 'Walk slowly like a turtle', 'امشي ببطء مثل السلحفاة'],
    ],
    rw: [
      ['💧', 'نشرب الماء عندما نعطش.', 'We drink water when we are thirsty.', true],
      ['📱', 'نلعب بالهاتف طوال اليوم.', 'We play on the phone all day.', false],
      ['😴', 'ننام مبكرًا لنكبر بصحة.', 'We sleep early to grow healthy.', true],
      ['⚽', 'نلعب ونجري في الهواء الطلق.', 'We play and run outside.', true],
      ['🛋️', 'نجلس طوال اليوم ولا نتحرك.', 'We sit all day and never move.', false],
      ['🧢', 'نلبس القبعة في الشمس الحارة.', 'We wear a hat in the hot sun.', true],
    ],
  },
  {
    id: 'helpers', e: '🧑‍🚒', ar: 'من يساعدنا؟', en: 'Who helps us?', color: '#2d98da',
    intro: ['في مجتمعنا ناس يساعدوننا كل يوم.', 'People in our community help us every day.'],
    acts: ['pick', 'rw'],
    pick: [
      { e: '🔥', ar: 'من يطفئ النار؟', en: 'Who puts out fires?', o: [['🧑‍🚒', 'رجل الإطفاء', 'Firefighter'], ['🧑‍🍳', 'الطباخ', 'Cook'], ['🧑‍🌾', 'المزارع', 'Farmer']] },
      { e: '🤒', ar: 'من يعالجنا عندما نمرض؟', en: 'Who helps us when we are ill?', o: [['🧑‍⚕️', 'الطبيب', 'Doctor'], ['🧑‍✈️', 'الطيار', 'Pilot'], ['🧑‍🎨', 'الرسام', 'Painter']] },
      { e: '📚', ar: 'من يعلمنا في المدرسة؟', en: 'Who teaches us at school?', o: [['🧑‍🏫', 'المعلم', 'Teacher'], ['👮', 'الشرطي', 'Police officer'], ['🧑‍🔧', 'الميكانيكي', 'Mechanic']] },
      { e: '🥕', ar: 'من يزرع الخضار؟', en: 'Who grows vegetables?', o: [['🧑‍🌾', 'المزارع', 'Farmer'], ['🧑‍⚕️', 'الطبيب', 'Doctor'], ['🧑‍✈️', 'الطيار', 'Pilot']] },
      { e: '🚔', ar: 'من يحافظ على الأمن في الشارع؟', en: 'Who keeps the street safe?', o: [['👮', 'الشرطي', 'Police officer'], ['🧑‍🍳', 'الطباخ', 'Cook'], ['🧑‍🏫', 'المعلم', 'Teacher']] },
      { e: '🚗', ar: 'من يصلح السيارة؟', en: 'Who fixes the car?', o: [['🧑‍🔧', 'الميكانيكي', 'Mechanic'], ['🧑‍🌾', 'المزارع', 'Farmer'], ['🧑‍🎨', 'الرسام', 'Painter']] },
      { e: '✈️', ar: 'من يقود الطائرة؟', en: 'Who flies the plane?', o: [['🧑‍✈️', 'الطيار', 'Pilot'], ['🧑‍🔧', 'الميكانيكي', 'Mechanic'], ['🧑‍⚕️', 'الطبيب', 'Doctor']] },
      { e: '🦷', ar: 'من يعالج أسناننا؟', en: 'Who looks after our teeth?', o: [['🧑‍⚕️', 'طبيب الأسنان', 'Dentist'], ['🧑‍🍳', 'الطباخ', 'Cook'], ['👮', 'الشرطي', 'Police officer']] },
      { e: '🍞', ar: 'من يخبز الخبز؟', en: 'Who bakes bread?', o: [['🧑‍🍳', 'الخباز', 'Baker'], ['🧑‍✈️', 'الطيار', 'Pilot'], ['🧑‍🏫', 'المعلم', 'Teacher']] },
    ],
    rw: [
      ['🧹', 'نشكر عامل النظافة.', 'We thank the cleaner.', true],
      ['📞', 'نتصل بالطوارئ للعب والمزاح.', 'We call the emergency number for fun.', false],
      ['🚌', 'نجلس بهدوء في الحافلة.', 'We sit quietly on the bus.', true],
      ['🏥', 'نصرخ ونلعب في المستشفى.', 'We shout and play in the hospital.', false],
    ],
  },
  {
    id: 'money', e: '🪙', ar: 'المال والتسوق', en: 'Money and shopping', color: '#f39c12', minAge: 'mid',
    intro: ['نعدّ النقود، نشتري ما نحتاج، نوفّر، ونتصدق.', 'We count money, buy what we need, save, and give.'],
    acts: ['shop', 'cards', 'what', 'videos'],
    shop: [['🍎', 'تفاحة', 'Apple', 1], ['🥛', 'حليب', 'Milk', 2], ['🍞', 'خبز', 'Bread', 2], ['🍌', 'موز', 'Bananas', 3], ['🧃', 'عصير', 'Juice', 3],
      ['✏️', 'قلم', 'Pencil', 4], ['📒', 'دفتر', 'Notebook', 5], ['⚽', 'كرة', 'Ball', 6], ['🧸', 'دبدوب', 'Teddy', 8], ['🎨', 'ألوان', 'Paints', 7]],
    cards: [
      ['🐷', 'التوفير', 'Saving', 'نضع جزءًا من المال في الحصالة.', 'We put some money in the money box.'],
      ['🛒', 'الشراء', 'Spending', 'نشتري ما نحتاج أولًا.', 'We buy what we need first.'],
      ['💝', 'الصدقة', 'Giving', 'نعطي الفقراء جزءًا من مالنا.', 'We give part of our money to people in need.'],
      ['📝', 'التخطيط', 'Planning', 'نعرف ماذا نريد قبل أن نذهب إلى السوق.', 'We know what we want before we go shopping.'],
    ],
    what: [
      { e: '🪙', ar: 'معنا قليل من المال. ماذا نشتري أولًا؟', en: 'You have a little money. What do you buy first?',
        o: [['🍞', 'ما أحتاجه، مثل الخبز', 'What I need, like bread'], ['🍬', 'كل الحلوى', 'All the sweets'], ['🎈', 'بالونات كثيرة', 'Lots of balloons']] },
      { e: '🐷', ar: 'أعطتنا الجدة نقودًا. ماذا نفعل؟', en: 'Grandma gives you money. What do you do?',
        o: [['🐷', 'أوفّر بعضها وأتصدق ببعضها', 'Save some and give some'], ['🗑️', 'أضيعها', 'Lose it'], ['🍭', 'أشتري بها حلوى كلها', 'Spend it all on sweets']] },
      { e: '👛', ar: 'وجدنا محفظة في الطريق. ماذا نفعل؟', en: 'You find a purse on the road. What do you do?',
        o: [['🧑', 'أعطيها لأحد الكبار ليعيدها لصاحبها', 'Give it to a grown-up to return it'], ['🤫', 'آخذها لنفسي', 'Keep it for myself'], ['🗑️', 'أرميها', 'Throw it away']] },
    ],
  },
];

// fixed prompts said by the life screens (both genders where Arabic changes)
export const LIFE_SAY = {
  title: ['مهارات الحياة', 'Life skills'],
  rwAsk: ['صح أم خطأ؟', 'Right or wrong?'],
  rwRight: ['صح!', 'Right!'],
  rwWrong: ['خطأ!', 'Wrong!'],
  rwGood: ['هذا تصرف صحيح', 'That is the right thing to do'],
  rwBad: ['هذا تصرف خاطئ', 'That is not a good thing to do'],
  faceAsk: ['بماذا يشعر؟', 'How does he feel?'],
  breatheIn: ['خذ نفسًا عميقًا', 'Breathe in slowly', 'خذي نفسًا عميقًا'],
  breatheOut: ['أخرج النفس ببطء', 'Breathe out slowly', 'أخرجي النفس ببطء'],
  breatheDone: ['أحسنت! أنت الآن هادئ', 'Well done! Now you feel calm', 'أحسنتِ! أنتِ الآن هادئة'],
  breatheStart: ['هيا نتنفس معًا مثل البالون', 'Let’s breathe together like a balloon'],
  moveStart: ['قلّدني!', 'Copy me!', 'قلّديني!'],
  moveDone: ['رائع! جسمك قوي', 'Great! Your body is strong'],
  shopAsk: ['اضغط على النقود لتدفع', 'Tap the coins to pay', 'اضغطي على النقود لتدفعي'],
  shopPaid: ['اشتريتها! شكرًا', 'You bought it! Thank you', 'اشتريتِها! شكرًا'],
  shopTooMuch: ['هذا كثير! لنبدأ من جديد', 'That is too much! Let’s start again'],
  sortDone: ['رتّبت كل الأشياء!', 'You sorted everything!', 'رتّبتِ كل الأشياء!'],
  pickAsk: ['اختر الجواب الصحيح', 'Choose the right answer', 'اختاري الجواب الصحيح'],
  videos: ['فيديوهات', 'Videos'],
  learnSteps: ['تعلّم الخطوات', 'Learn the steps'],
  cards: ['بطاقات', 'Picture cards'],
  watch: ['شاهد', 'Watch'],
};
// labels of the activity tiles
export const LIFE_ACTS = {
  rw: ['👍', 'صح أم خطأ؟', 'Right or wrong?'],
  what: ['🤔', 'ماذا نفعل؟', 'What would you do?'],
  sort: ['🧺', 'رتّب في السلال', 'Sort it'],
  cards: ['🖼️', 'بطاقات', 'Picture cards'],
  face: ['🎭', 'بماذا يشعر؟', 'How does he feel?'],
  breathe: ['🎈', 'تنفّس البالون', 'Balloon breathing'],
  move: ['🤸', 'قلّدني', 'Copy me'],
  shop: ['🛒', 'الدكان', 'The shop'],
  pick: ['❓', 'سؤال وجواب', 'Quiz'],
  videos: ['🎬', 'فيديوهات', 'Videos'],
};
export const isStepsAct = (u, a) => !!(u[a] && u[a].steps);

// every sentence the life screens can say (for tools/phrases.js)
export function lifePhrases() {
  const out = [];
  const p = (a, e) => out.push([a, e]);
  Object.values(LIFE_SAY).forEach(([a, e, f]) => { p(a, e); if (f) p(f, e); });
  Object.values(LIFE_ACTS).forEach(([, a, e]) => p(a, e));
  for (const u of LIFE) {
    p(u.ar, u.en); p(u.intro[0], u.intro[1]);
    for (const a of u.acts) {
      const d = u[a];
      if (!d) continue;
      if (d.steps) { p(d.ar, d.en); d.steps.forEach(([, sa, se]) => p(sa, se)); continue; }
      if (a === 'rw') d.forEach(([, sa, se]) => p(sa, se));
      if (a === 'what' || a === 'pick') d.forEach((q) => { p(q.ar, q.en); q.o.forEach(([, oa, oe]) => p(oa, oe)); });
      if (a === 'cards') d.forEach(([, ca, ce, xa, xe]) => { p(ca, ce); p(xa, xe); });
      if (a === 'face') d.forEach(([, sa, se]) => p(sa, se));
      if (a === 'sort') { p(d.ar, d.en); d.bins.forEach(([, ba, be]) => p(ba, be)); d.items.forEach(([, ia, ie]) => p(ia, ie)); }
      if (a === 'move') d.forEach(([, ma, me, mf]) => { p(ma, me); p(mf, me); });
      if (a === 'shop') d.forEach(([, ia, ie]) => p(ia, ie));
    }
  }
  return out;
}
