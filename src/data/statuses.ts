import { StatusItem } from '../types/app';
import { EXTRA_STATUS_ITEMS } from './statusesExtra';

const CORE_STATUS_ITEMS: StatusItem[] = [
  // ISLAMIC (11)
  {
    id: 'isl-1',
    category: 'islamic',
    urdu: 'بے شک مشکل کے ساتھ آسانی ہے۔',
    roman: 'Beshak mushkil ke sath aasani hai.',
    poet: 'Surah Ash-Sharh 94:6',
  },
  {
    id: 'isl-2',
    category: 'islamic',
    urdu: 'نماز ہر پریشانی کا سکون ہے،\nسجدے میں گر جاؤ تو رب تھام لیتا ہے۔',
    roman: 'Namaz har pareshani ka sukoon hai,\nSajde mein gir jao to Rab thaam leta hai.',
  },
  {
    id: 'isl-3',
    category: 'islamic',
    urdu: 'جو اللہ پر بھروسہ کرتا ہے،\nاللہ اس کے لیے کافی ہے۔',
    roman: 'Jo Allah par bharosa karta hai,\nAllah us ke liye kaafi hai.',
    poet: 'Surah At-Talaq 65:3',
  },
  {
    id: 'isl-4',
    category: 'islamic',
    urdu: 'صبر کرو، اللہ تمہارے خوابوں سے\nزیادہ خوبصورت نصیب لکھتا ہے۔',
    roman: 'Sabar karo, Allah tumhare khwabon se\nzyada khoobsurat naseeb likhta hai.',
  },
  {
    id: 'isl-5',
    category: 'islamic',
    urdu: 'دلوں کا اطمینان صرف اللہ کے ذکر میں ہے۔',
    roman: 'Dilon ka itminan sirf Allah ke zikr mein hai.',
    poet: 'Surah Ar-Ra’d 13:28',
  },
  {
    id: 'isl-6',
    category: 'islamic',
    urdu: 'درود شریف پڑھا کرو،\nیہ روح کی غذا اور رحمت کی کنجی ہے۔',
    roman: 'Durood Sharif parha karo,\nYeh rooh ki ghiza aur rehmat ki kunji hai.',
  },
  {
    id: 'isl-7',
    category: 'islamic',
    urdu: 'جب ساری دنیا منہ موڑ لے،\nتب بھی میرا رب دعا سنتا ہے۔',
    roman: 'Jab saari duniya munh mor le,\nTab bhi mera Rab dua sunta hai.',
  },
  {
    id: 'isl-8',
    category: 'islamic',
    urdu: 'اخلاق سب سے بہترین دولت ہے،\nاسے بانٹنے سے کبھی کمی نہیں آتی۔',
    roman: 'Akhlaq sab se behtareen daulat hai,\nIse baantne se kabhi kami nahi aati.',
  },
  {
    id: 'isl-9',
    category: 'islamic',
    urdu: 'جو رزق تمہارے نام لکھا جا چکا ہے،\nاسے کوئی نہیں روک سکتا۔',
    roman: 'Jo rizq tumhare naam likha ja chuka hai,\nUse koi nahi rok sakta.',
  },
  {
    id: 'isl-10',
    category: 'islamic',
    urdu: 'توبہ کا دروازہ ہمیشہ کھلا ہے،\nبس سچے دل سے لوٹ آؤ۔',
    roman: 'Taubah ka darwaza hamesha khula hai,\nBas sache dil se laut aao.',
  },
  {
    id: 'isl-11',
    category: 'islamic',
    urdu: 'الحمد للہ ہر حال میں،\nکیونکہ میرا رب سب جانتا ہے۔',
    roman: 'Alhamdulillah har haal mein,\nKyunke mera Rab sab jaanta hai.',
  },

  // ATTITUDE (12)
  {
    id: 'att-1',
    category: 'attitude',
    urdu: 'ہماری خاموشی کو کمزوری مت سمجھنا،\nطوفان سے پہلے سمندر بھی خاموش ہوتا ہے۔',
    roman: 'Hamari khamoshi ko kamzori mat samajhna,\nToofan se pehle samandar bhi khamosh hota hai.',
  },
  {
    id: 'att-2',
    category: 'attitude',
    urdu: 'جٹ کا مزاج بھی موسم جیسا نہیں،\nایک بار جو ٹھان لیا سو ٹھان لیا۔',
    roman: 'Jatt ka mizaj bhi mausam jaisa nahi,\nEk baar jo thaan liya so thaan liya.',
  },
  {
    id: 'att-3',
    category: 'attitude',
    urdu: 'ہم کسی کی نقل نہیں کرتے،\nلوگ ہمارا اسٹائل کاپی کرتے ہیں۔',
    roman: 'Hum kisi ki naqal nahi karte,\nLog hamara style copy karte hain.',
  },
  {
    id: 'att-4',
    category: 'attitude',
    urdu: 'عزت دو گے تو عزت ملے گی،\nہم بادشاہ ہیں اپنے اصولوں کے۔',
    roman: 'Izzat do ge to izzat mile gi,\nHum badshah hain apne usoolon ke.',
  },
  {
    id: 'att-5',
    category: 'attitude',
    urdu: 'نام ہمارا لینا ہو تو ادب سے لینا،\nمحفل میں چرچے ہمیشہ شیر کے ہوتے ہیں۔',
    roman: 'Naam hamara lena ho to adab se lena,\nMehfil mein charche hamesha sher ke hote hain.',
  },
  {
    id: 'att-6',
    category: 'attitude',
    urdu: 'وقت آنے پر جواب دیں گے،\nفی الحال ہم خاموش نہیں، مصروف ہیں۔',
    roman: 'Waqt aane par jawab dein ge,\nFilhaal hum khamosh nahi, masroof hain.',
  },
  {
    id: 'att-7',
    category: 'attitude',
    urdu: 'اپنے دم پر جینا سیکھو،\nسہاروں کی عادت کمزور بنا دیتی ہے۔',
    roman: 'Apne dam par jeena seekho,\nSaharon ki aadat kamzor bana deti hai.',
  },
  {
    id: 'att-8',
    category: 'attitude',
    urdu: 'دشمن کتنے بھی ہوں فرق نہیں پڑتا،\nجگرا شیر والا رکھتے ہیں۔',
    roman: 'Dushman kitne bhi hon farq nahi parta,\nJigra sher wala rakhte hain.',
  },
  {
    id: 'att-9',
    category: 'attitude',
    urdu: 'سادہ رہتے ہیں مگر بے وقوف نہیں،\nچہرے پڑھنے کا فن ہم بھی رکھتے ہیں۔',
    roman: 'Saada rehte hain magar bewaqoof nahi,\nChehre parhne ka fan hum bhi rakhte hain.',
  },
  {
    id: 'att-10',
    category: 'attitude',
    urdu: 'پیسے سے نہیں، کردار سے پہچان بنتی ہے،\nاسی لیے ہمارا نام ہی کافی ہے۔',
    roman: 'Paise se nahi, kirdar se pehchan banti hai,\nIsi liye hamara naam hi kaafi hai.',
  },
  {
    id: 'att-11',
    category: 'attitude',
    urdu: 'جو چھوڑ جائیں ان کا غم نہیں،\nجو ساتھ نبھائیں ان کا جواب نہیں۔',
    roman: 'Jo chhor jayein un ka gham nahi,\nJo saath nibhayein un ka jawab nahi.',
  },
  {
    id: 'att-12',
    category: 'attitude',
    urdu: 'شہرت کا شوق نہیں جناب،\nبس ماں باپ کا سر فخر سے اونچا رہے۔',
    roman: 'Shohrat ka shauq nahi janab,\nBas maa baap ka sar fakhr se ooncha rahe.',
  },

  // SAD (11)
  {
    id: 'sad-1',
    category: 'sad',
    urdu: 'کچھ لوگ اتنی خاموشی سے بدل جاتے ہیں،\nکہ یقین ہی نہیں آتا کبھی اپنے تھے۔',
    roman: 'Kuch log itni khamoshi se badal jaate hain,\nKe yaqeen hi nahi aata kabhi apne the.',
  },
  {
    id: 'sad-2',
    category: 'sad',
    urdu: 'مسکرانا تو عادت ہے ہماری،\nورنہ دل کا حال کون سمجھتا ہے۔',
    roman: 'Muskurana to aadat hai hamari,\nWarna dil ka haal kaun samajhta hai.',
  },
  {
    id: 'sad-3',
    category: 'sad',
    urdu: 'ہم نے ہر کسی کو اپنا سمجھا،\nاور ہر کسی نے ہمیں سبق سکھایا۔',
    roman: 'Hum ne har kisi ko apna samjha,\nAur har kisi ne hamein sabaq sikhaya.',
  },
  {
    id: 'sad-4',
    category: 'sad',
    urdu: 'نیند بھی کیا عجیب چیز ہے،\nآئے تو سب بھلا دیتی ہے، نہ آئے تو سب یاد دلا دیتی ہے۔',
    roman: 'Neend bhi kya ajeeb cheez hai,\nAaye to sab bhula deti hai, na aaye to sab yaad dila deti hai.',
  },
  {
    id: 'sad-5',
    category: 'sad',
    urdu: 'کبھی کبھی ہم ٹوٹ جاتے ہیں،\nمگر کسی کو خبر تک نہیں ہوتی۔',
    roman: 'Kabhi kabhi hum toot jaate hain,\nMagar kisi ko khabar tak nahi hoti.',
  },
  {
    id: 'sad-6',
    category: 'sad',
    urdu: 'خاموش رہنا ہی بہتر ہے،\nلفظوں کی اب کسی کو قدر نہیں۔',
    roman: 'Khamosh rehna hi behtar hai,\nLafzon ki ab kisi ko qadar nahi.',
  },
  {
    id: 'sad-7',
    category: 'sad',
    urdu: 'جن کے لیے ہم سب سے لڑے،\nآخر وہی ہم سے روٹھ گئے۔',
    roman: 'Jin ke liye hum sab se lare,\nAakhir wohi hum se rooth gaye.',
  },
  {
    id: 'sad-8',
    category: 'sad',
    urdu: 'وقت گزر جاتا ہے،\nپر کچھ زخم ہمیشہ ہرے رہتے ہیں۔',
    roman: 'Waqt guzar jaata hai,\nPar kuch zakhm hamesha hare rehte hain.',
  },
  {
    id: 'sad-9',
    category: 'sad',
    urdu: 'بھیڑ میں رہ کر بھی تنہا ہونا،\nسب سے بڑی اداسی ہے۔',
    roman: 'Bheer mein reh kar bhi tanha hona,\nSab se bari udaasi hai.',
  },
  {
    id: 'sad-10',
    category: 'sad',
    urdu: 'اب شکایت کسی سے نہیں رہی،\nبس خود سے ہی خاموشی ہو گئی ہے۔',
    roman: 'Ab shikayat kisi se nahi rahi,\nBas khud se hi khamoshi ho gayi hai.',
  },
  {
    id: 'sad-11',
    category: 'sad',
    urdu: 'دل کی بات دل میں رہ گئی،\nاور شام یونہی ڈھل گئی۔',
    roman: 'Dil ki baat dil mein reh gayi,\nAur shaam yun hi dhal gayi.',
  },

  // FRIENDSHIP (11)
  {
    id: 'frd-1',
    category: 'friendship',
    urdu: 'یار پرانے ہی اچھے لگتے ہیں،\nوقت کے ساتھ دوستی سونا بن جاتی ہے۔',
    roman: 'Yaar purane hi acche lagte hain,\nWaqt ke sath dosti sona ban jaati hai.',
  },
  {
    id: 'frd-2',
    category: 'friendship',
    urdu: 'دولت کی کیا اوقات جناب،\nمیرے یار ہی میری اصل کمائی ہیں۔',
    roman: 'Daulat ki kya auqat janab,\nMere yaar hi meri asal kamai hain.',
  },
  {
    id: 'frd-3',
    category: 'friendship',
    urdu: 'دوست کم رکھو پر وہ رکھو،\nجو مشکل میں ڈھال بن جائیں۔',
    roman: 'Dost kam rakho par wo rakho,\nJo mushkil mein dhaal ban jayein.',
  },
  {
    id: 'frd-4',
    category: 'friendship',
    urdu: 'خون کے رشتوں سے بھی گہری ہوتی ہے،\nوہ دوستی جو دل سے نبھائی جائے۔',
    roman: 'Khoon ke rishton se bhi gehri hoti hai,\nWo dosti jo dil se nibhaye jaaye.',
  },
  {
    id: 'frd-5',
    category: 'friendship',
    urdu: 'یاری ہو تو سچی ہو،\nورنہ اکیلے رہنا ہی شان ہے۔',
    roman: 'Yaari ho to sachi ho,\nWarna akele rehna hi shaan hai.',
  },
  {
    id: 'frd-6',
    category: 'friendship',
    urdu: 'تیری یاری نے سکھایا جینا،\nتیرے بغیر ہر محفل ادھوری ہے۔',
    roman: 'Teri yaari ne sikhaya jeena,\nTere baghair har mehfil adhoori hai.',
  },
  {
    id: 'frd-7',
    category: 'friendship',
    urdu: 'بھائیوں جیسے یار ملے ہیں،\nشکر ہے رب کا ہم امیر ہیں۔',
    roman: 'Bhaiyon jaise yaar mile hain,\nShukar hai Rab ka hum ameer hain.',
  },
  {
    id: 'frd-8',
    category: 'friendship',
    urdu: 'مطلب کی دنیا میں،\nبے غرض یار نصیب سے ملتے ہیں۔',
    roman: 'Matlab ki duniya mein,\nBe-gharz yaar naseeb se milte hain.',
  },
  {
    id: 'frd-9',
    category: 'friendship',
    urdu: 'چائے کا کپ اور پرانے یار،\nساری تھکن اتر جاتی ہے۔',
    roman: 'Chai ka cup aur purane yaar,\nSaari thakan utar jaati hai.',
  },
  {
    id: 'frd-10',
    category: 'friendship',
    urdu: 'ہم لڑ بھی لیں، روٹھ بھی جائیں،\nپر دوستی کبھی ٹوٹنے نہیں دیتے۔',
    roman: 'Hum lar bhi lein, rooth bhi jayein,\nPar dosti kabhi tootne nahi dete.',
  },
  {
    id: 'frd-11',
    category: 'friendship',
    urdu: 'یاروں کے نام کی ہر دعا،\nقبول ہو میرے رب۔',
    roman: 'Yaaron ke naam ki har dua,\nQabool ho mere Rab.',
  },

  // LOVE (11)
  {
    id: 'lov-1',
    category: 'love',
    urdu: 'تم مسکرا دو تو دن بن جائے،\nتم پاس رہو تو زندگی سنور جائے۔',
    roman: 'Tum muskura do to din ban jaaye,\nTum paas raho to zindagi sanwar jaaye.',
  },
  {
    id: 'lov-2',
    category: 'love',
    urdu: 'محبت لفظوں کی محتاج نہیں،\nخاموش نگاہیں سب کہہ دیتی ہیں۔',
    roman: 'Mohabbat lafzon ki mohtaj nahi,\nKhamosh nigahein sab keh deti hain.',
  },
  {
    id: 'lov-3',
    category: 'love',
    urdu: 'میری ہر دعا میں تیرا نام ہے،\nتو ہی میری صبح، تو ہی شام ہے۔',
    roman: 'Meri har dua mein tera naam hai,\nTu hi meri subah, tu hi shaam hai.',
  },
  {
    id: 'lov-4',
    category: 'love',
    urdu: 'تجھے دیکھا تو جانا،\nسکون کسے کہتے ہیں۔',
    roman: 'Tujhe dekha to jaana,\nSukoon kise kehte hain.',
  },
  {
    id: 'lov-5',
    category: 'love',
    urdu: 'لاکھ چہرے ہیں اس دنیا میں،\nپر دل کو صرف تیرا ہی انتظار ہے۔',
    roman: 'Laakh chehre hain is duniya mein,\nPar dil ko sirf tera hi intezar hai.',
  },
  {
    id: 'lov-6',
    category: 'love',
    urdu: 'تو ساتھ ہو تو ساری دنیا اپنی لگتی ہے،\nدوری ہو تو ہر سانس ادھوری لگتی ہے۔',
    roman: 'Tu saath ho to saari duniya apni lagti hai,\nDoori ho to har saans adhoori lagti hai.',
  },
  {
    id: 'lov-7',
    category: 'love',
    urdu: 'چاہت کا کوئی مول نہیں،\nسچا پیار بس نصیب سے ملتا ہے۔',
    roman: 'Chahat ka koi mol nahi,\nSacha pyar bas naseeb se milta hai.',
  },
  {
    id: 'lov-8',
    category: 'love',
    urdu: 'آنکھوں میں تیری تصویر بسی ہے،\nہر دھڑکن تجھ سے جڑی ہے۔',
    roman: 'Aankhon mein teri tasveer basi hai,\nHar dhadkan tujh se juri hai.',
  },
  {
    id: 'lov-9',
    category: 'love',
    urdu: 'ہم نے تمہیں صرف چاہا نہیں،\nرب سے دعاؤں میں مانگا ہے۔',
    roman: 'Hum ne tumhein sirf chaha nahi,\nRab se duaon mein maanga hai.',
  },
  {
    id: 'lov-10',
    category: 'love',
    urdu: 'پیار وہ نہیں جو دکھایا جائے،\nمحبت وہ ہے جو عمر بھر نبھایا جائے۔',
    roman: 'Pyar wo nahi jo dikhaya jaaye,\nMohabbat wo hai jo umar bhar nibhaya jaaye.',
  },
  {
    id: 'lov-11',
    category: 'love',
    urdu: 'تیری اک جھلک ہی کافی ہے،\nمیرے اداس دل کو خوش کرنے کے لیے۔',
    roman: 'Teri ik jhalak hi kaafi hai,\nMere udas dil ko khush karne ke liye.',
  },
];

export const STATUS_ITEMS: StatusItem[] = [...CORE_STATUS_ITEMS, ...EXTRA_STATUS_ITEMS];
