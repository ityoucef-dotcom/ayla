// Islamic corner, part 2: everyday manners (آداب) and the tasbih counter.
// Kept short, gentle and widely agreed on; no Quran verses are read by the device voice.

// e = picture, t = short title, x = one sentence a child can remember
export const ADAB = [
  { e: '👋', tAr: 'نلقي السلام', tEn: 'We say salam', ar: 'عندما نلتقي نقول: السلام عليكم.', en: 'When we meet, we say: Assalamu alaikum.' },
  { e: '🍽️', tAr: 'آداب الطعام', tEn: 'Table manners', ar: 'نقول بسم الله، ونأكل باليد اليمنى مما يلينا.', en: 'We say Bismillah and eat with our right hand, from what is near us.' },
  { e: '😊', tAr: 'نبتسم', tEn: 'We smile', ar: 'تبسّمك في وجه أخيك لك صدقة.', en: 'Smiling at others is a kind of charity.' },
  { e: '💝', tAr: 'نشكر من ساعدنا', tEn: 'We say thank you', ar: 'نقول لمن ساعدنا: جزاك الله خيرًا.', en: 'We say JazakAllahu khayran to anyone who helps us.' },
  { e: '🤧', tAr: 'عند العطاس', tEn: 'When we sneeze', ar: 'من عطس يقول: الحمد لله، ونقول له: يرحمك الله.', en: 'When we sneeze we say Alhamdulillah, and others say: Yarhamuk Allah.' },
  { e: '👨‍👩‍👧', tAr: 'نبرّ الوالدين', tEn: 'We honour our parents', ar: 'نسمع كلام ماما وبابا ونساعدهما.', en: 'We listen to Mom and Dad and help them.' },
  { e: '🧼', tAr: 'النظافة', tEn: 'We keep clean', ar: 'نغسل أيدينا قبل الأكل وبعده.', en: 'We wash our hands before and after eating.' },
  { e: '🚪', tAr: 'نستأذن', tEn: 'We ask first', ar: 'نطرق الباب ونستأذن قبل أن ندخل.', en: 'We knock and ask before we go in.' },
  { e: '🐱', tAr: 'نرحم الحيوانات', tEn: 'Kind to animals', ar: 'نطعم الحيوانات ونسقيها ولا نؤذيها.', en: 'We feed animals, give them water and never hurt them.' },
  { e: '🤝', tAr: 'نشارك', tEn: 'We share', ar: 'نشارك ألعابنا مع إخوتنا وأصدقائنا.', en: 'We share our toys with our brothers, sisters and friends.' },
  { e: '🗣️', tAr: 'نقول الصدق', tEn: 'We tell the truth', ar: 'نقول الصدق دائمًا، حتى عندما نخطئ.', en: 'We always tell the truth, even when we make a mistake.' },
  { e: '🗑️', tAr: 'نحافظ على النظافة', tEn: 'We keep places tidy', ar: 'نضع القمامة في السلة ونرتّب ألعابنا.', en: 'We put rubbish in the bin and tidy up our toys.' },
];

// tasbih: the Arabic text is the same as in DHIKR (data.js), so the human recording is used
export const TASBIH = [
  { ar: 'سبحان الله', tr: 'SubhanAllah', c: '#10ac84' },
  { ar: 'الحمد لله', tr: 'Alhamdulillah', c: '#4b7bec' },
  { ar: 'الله أكبر', tr: 'Allahu Akbar', c: '#fa8231' },
  { ar: 'لا إله إلا الله', tr: 'La ilaha illa Allah', c: '#8854d0' },
  { ar: 'أستغفر الله', tr: 'Astaghfirullah', c: '#eb3b5a' },
];
export const TASBIH_GOALS = [3, 10, 33];
