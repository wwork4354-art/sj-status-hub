import { UiLanguage } from '../types/app';

interface Translations {
  brandShort: string;
  appTitle: string;
  appSubtitle: string;
  tabs: {
    names: string;
    status: string;
    bio: string;
    poster: string;
    dp: string;
  };
  actions: {
    copy: string;
    copied: string;
    whatsapp: string;
    save: string;
    saved: string;
    clear: string;
    downloadPng: string;
    uploadPhoto: string;
    useOnDp: string;
    install: string;
    reset: string;
    editBio: string;
    saveCustomBio: string;
    shareApp: string;
  };
  names: {
    heading: string;
    description: string;
    inputPlaceholder: string;
    symbolHint: string;
    emptySaved: string;
    searchLabel: string;
    categories: {
      all: string;
      fonts: string;
      gaming: string;
      tiktok: string;
      decorated: string;
      royal: string;
      saved: string;
    };
  };
  status: {
    heading: string;
    description: string;
    searchPlaceholder: string;
    emptyResult: string;
    emptySaved: string;
    langBoth: string;
    langUrdu: string;
    langRoman: string;
    addYourOwn: string;
    customBadge: string;
    categories: {
      all: string;
      islamic: string;
      attitude: string;
      sad: string;
      friendship: string;
      love: string;
      jatt: string;
      salam: string;
      custom: string;
      saved: string;
    };
  };
  bio: {
    heading: string;
    description: string;
    editorTitle: string;
    previewTitle: string;
    fontTransform: string;
    charCount: string;
    instaLimit: string;
    tiktokLimit: string;
    customSaved: string;
    categories: {
      all: string;
      attitude: string;
      royal: string;
      islamic: string;
      gaming: string;
      minimal: string;
      aesthetic: string;
      saved: string;
    };
  };
  dp: {
    heading: string;
    description: string;
    ringStyle: string;
    borderWidth: string;
    glowStrength: string;
    zoom: string;
    panX: string;
    panY: string;
    overlayText: string;
    overlayPlaceholder: string;
    textFont: string;
    textColor: string;
    textSize: string;
    textPos: string;
    crownTop: string;
    transparentCorners: string;
    textGlow: string;
    samplePhotos: string;
  };
  offline: string;
}

export const TRANSLATIONS: Record<UiLanguage, Translations> = {
  en: {
    brandShort: 'Jatt Hub',
    appTitle: 'Jatt Status & Stylish Name Hub',
    appSubtitle: 'Fancy Unicode names, Urdu & Roman poetry, stylish bios, and glowing neon DPs.',
    tabs: {
      names: 'Names',
      status: 'Status',
      bio: 'Bios',
      poster: 'Poster',
      dp: 'DP Maker',
    },
    actions: {
      copy: 'Copy',
      copied: 'Copied',
      whatsapp: 'WhatsApp',
      save: 'Save',
      saved: 'Saved',
      clear: 'Clear',
      downloadPng: 'Download PNG',
      uploadPhoto: 'Upload Photo',
      useOnDp: 'Use on DP',
      install: 'Install App',
      reset: 'Reset',
      editBio: 'Edit in Maker',
      saveCustomBio: 'Save Bio',
      shareApp: 'Share Hub',
    },
    names: {
      heading: 'Stylish Name Generator',
      description: 'Type any name to create 36+ fancy Unicode fonts, PUBG clans, and TikTok styles.',
      inputPlaceholder: 'Type your name (e.g. Jatt, Hamza, Ali)...',
      symbolHint: 'Tap a symbol to add:',
      emptySaved: 'No saved styles yet. Tap the heart icon on any style to bookmark it.',
      searchLabel: 'Your Name',
      categories: {
        all: 'All Styles',
        fonts: 'Fancy Fonts',
        gaming: 'PUBG & Gaming',
        tiktok: 'TikTok VIP',
        decorated: 'Decorated',
        royal: 'Royal & Crown',
        saved: 'Saved',
      },
    },
    status: {
      heading: 'Status & Poetry Hub',
      description: '160+ ready-made Urdu Nastaliq and Roman English shayari with 1-click copy, WhatsApp share, and custom poetry saving.',
      searchPlaceholder: 'Search shayari, poet, or keyword...',
      emptyResult: 'No matching statuses found. Try another word or category.',
      emptySaved: 'No saved statuses yet. Tap the heart icon to save your favorite lines.',
      langBoth: 'Both',
      langUrdu: 'Urdu',
      langRoman: 'Roman',
      addYourOwn: '+ Add Your Own Shayari',
      customBadge: 'Your Shayari',
      categories: {
        all: 'All',
        islamic: 'Islamic',
        attitude: 'Attitude',
        sad: 'Sad',
        friendship: 'Friendship',
        love: 'Love',
        jatt: 'Jatt Swag',
        salam: 'Salam & Morning',
        custom: 'My Shayari',
        saved: 'Saved',
      },
    },
    bio: {
      heading: 'TikTok & Instagram Bio Maker',
      description: 'Pick a ready-made stylish bio, customize it live with emojis or fancy fonts, and copy in one tap.',
      editorTitle: 'Live Bio Editor',
      previewTitle: 'Profile Preview',
      fontTransform: 'Font Style',
      charCount: 'Characters',
      instaLimit: 'Instagram',
      tiktokLimit: 'TikTok',
      customSaved: 'Saved Custom Bio',
      categories: {
        all: 'All Bios',
        attitude: 'Attitude',
        royal: 'Jatt & Royal',
        islamic: 'Islamic',
        gaming: 'Gaming',
        minimal: 'Minimal VIP',
        aesthetic: 'Aesthetic',
        saved: 'Saved',
      },
    },
    dp: {
      heading: 'Neon DP Border & Text Maker',
      description: 'Upload a photo, wrap it in a glowing neon ring, add Urdu or English text, and export crisp PNG.',
      ringStyle: 'Glowing Ring Style',
      borderWidth: 'Ring Thickness',
      glowStrength: 'Neon Glow',
      zoom: 'Photo Zoom',
      panX: 'Move Left / Right',
      panY: 'Move Up / Down',
      overlayText: 'Name / Caption Text',
      overlayPlaceholder: 'Type Urdu or English name...',
      textFont: 'Text Font',
      textColor: 'Text Color',
      textSize: 'Text Size',
      textPos: 'Vertical Position',
      crownTop: 'Top Crown Emblem',
      transparentCorners: 'Transparent Corners',
      textGlow: 'Text Neon Glow',
      samplePhotos: 'Quick Backgrounds',
    },
    offline: 'Offline mode — all names, statuses, and DP tools still work.',
  },
  roman: {
    brandShort: 'Jatt Hub',
    appTitle: 'Jatt Status aur Stylish Name Hub',
    appSubtitle: 'Fancy Unicode naam, Urdu aur Roman shayari, VIP bios, aur neon DP maker.',
    tabs: {
      names: 'Naam',
      status: 'Status',
      bio: 'Bios',
      poster: 'Poster',
      dp: 'DP Maker',
    },
    actions: {
      copy: 'Copy',
      copied: 'Copy Ho Gaya',
      whatsapp: 'WhatsApp',
      save: 'Save',
      saved: 'Saved',
      clear: 'Saaf',
      downloadPng: 'PNG Download',
      uploadPhoto: 'Photo Lagao',
      useOnDp: 'DP Pe Lagao',
      install: 'App Install',
      reset: 'Reset',
      editBio: 'Edit Karo',
      saveCustomBio: 'Bio Save',
      shareApp: 'Share Karo',
    },
    names: {
      heading: 'Stylish Name Generator',
      description: 'Apna naam likho aur 36+ fancy Unicode, PUBG aur TikTok styles foran copy karo.',
      inputPlaceholder: 'Apna naam likho (maslan Jatt, Hamza, Ali)...',
      symbolHint: 'Symbol jorne ke liye tap karo:',
      emptySaved: 'Abhi koi style save nahi. Pasandida style pe dil daba ke save karo.',
      searchLabel: 'Aap Ka Naam',
      categories: {
        all: 'Sab Styles',
        fonts: 'Fancy Fonts',
        gaming: 'PUBG / Gaming',
        tiktok: 'TikTok VIP',
        decorated: 'Sajay Huay',
        royal: 'Royal / Crown',
        saved: 'Saved',
      },
    },
    status: {
      heading: 'Status aur Shayari Hub',
      description: '160+ Urdu aur Roman English shayari ek click mein copy karo, WhatsApp pe bhejo, ya apni shayari add karo.',
      searchPlaceholder: 'Shayari, shayar ya lafz dhoondo...',
      emptyResult: 'Koi status nahi mila. Koi aur lafz try karo.',
      emptySaved: 'Abhi koi status save nahi. Dil daba ke save karo.',
      langBoth: 'Dono',
      langUrdu: 'Urdu',
      langRoman: 'Roman',
      addYourOwn: '+ Apni Shayari Likho',
      customBadge: 'Aap Ki Shayari',
      categories: {
        all: 'Sab',
        islamic: 'Islamic',
        attitude: 'Attitude',
        sad: 'Sad / Udas',
        friendship: 'Dosti',
        love: 'Mohabbat',
        jatt: 'Jatt Swag',
        salam: 'Salam / Subah',
        custom: 'Meri Shayari',
        saved: 'Saved',
      },
    },
    bio: {
      heading: 'TikTok & Instagram Bio Maker',
      description: 'Ready-made VIP bios chuno, apni marzi se edit karo aur foran copy kar lo.',
      editorTitle: 'Live Bio Editor',
      previewTitle: 'Profile Preview',
      fontTransform: 'Font Style',
      charCount: 'Harf',
      instaLimit: 'Instagram',
      tiktokLimit: 'TikTok',
      customSaved: 'Bio Save Ho Gaya',
      categories: {
        all: 'Sab Bios',
        attitude: 'Attitude',
        royal: 'Jatt / Royal',
        islamic: 'Islamic',
        gaming: 'Gaming',
        minimal: 'Simple VIP',
        aesthetic: 'Aesthetic',
        saved: 'Saved',
      },
    },
    dp: {
      heading: 'Neon DP Border & Text Maker',
      description: 'Apni photo upload karo, glowing neon border aur Urdu/English naam laga kar PNG download karo.',
      ringStyle: 'Neon Ring Style',
      borderWidth: 'Ring Motai',
      glowStrength: 'Glow Taiz',
      zoom: 'Photo Zoom',
      panX: 'Bayein / Dayein',
      panY: 'Upar / Neeche',
      overlayText: 'Naam ya Caption',
      overlayPlaceholder: 'Urdu ya English naam likho...',
      textFont: 'Text Font',
      textColor: 'Text Rang',
      textSize: 'Text Size',
      textPos: 'Upar / Neeche',
      crownTop: 'Upar Crown Icon',
      transparentCorners: 'Transparent Kone',
      textGlow: 'Text Neon Glow',
      samplePhotos: 'Sample Backgrounds',
    },
    offline: 'Offline mode — naam, shayari aur DP maker bina internet chal rahe hain.',
  },
  ur: {
    brandShort: 'جٹ ہب',
    appTitle: 'جٹ اسٹیٹس اینڈ اسٹائلش نیم ہب',
    appSubtitle: 'فینسی نام، اردو و رومن شاعری، خوبصورت بایو اور نیون ڈی پی میکر۔',
    tabs: {
      names: 'نام',
      status: 'اسٹیٹس',
      bio: 'بایو',
      poster: 'پوسٹر',
      dp: 'ڈی پی',
    },
    actions: {
      copy: 'کاپی',
      copied: 'کاپی ہوگیا',
      whatsapp: 'واٹس ایپ',
      save: 'محفوظ',
      saved: 'محفوظ ہے',
      clear: 'صاف',
      downloadPng: 'PNG ڈاؤنلوڈ',
      uploadPhoto: 'تصویر لگائیں',
      useOnDp: 'ڈی پی پر لگائیں',
      install: 'ایپ انسٹال',
      reset: 'ری سیٹ',
      editBio: 'ترمیم کریں',
      saveCustomBio: 'محفوظ کریں',
      shareApp: 'شیئر کریں',
    },
    names: {
      heading: 'اسٹائلش نیم جنریٹر',
      description: 'کوئی بھی نام لکھیں اور پب جی، ٹک ٹاک اور فینسی یونیکوڈ اسٹائل ایک کلک میں کاپی کریں۔',
      inputPlaceholder: 'اپنا نام لکھیں (جیسے جٹ، حمزہ، علی)...',
      symbolHint: 'سمبل شامل کرنے کے لیے ٹیپ کریں:',
      emptySaved: 'ابھی کوئی اسٹائل محفوظ نہیں۔ پسندیدہ اسٹائل کو دل پر ٹیپ کر کے محفوظ کریں۔',
      searchLabel: 'آپ کا نام',
      categories: {
        all: 'سب اسٹائل',
        fonts: 'فینسی فونٹس',
        gaming: 'پب جی گیمنگ',
        tiktok: 'ٹک ٹاک VIP',
        decorated: 'سجاوٹ والے',
        royal: 'شاہی اور تاج',
        saved: 'محفوظ',
      },
    },
    status: {
      heading: 'اسٹیٹس اور شاعری ہب',
      description: '160 سے زائد مشہور اردو اور رومن شاعری، ایک کلک کاپی، واٹس ایپ شیئر اور اپنی شاعری محفوظ کرنے کی سہولت۔',
      searchPlaceholder: 'شاعری، شاعر یا لفظ تلاش کریں...',
      emptyResult: 'کوئی اسٹیٹس نہیں ملا۔ دوسرا لفظ آزمائیں۔',
      emptySaved: 'ابھی کوئی اسٹیٹس محفوظ نہیں۔',
      langBoth: 'دونوں',
      langUrdu: 'اردو',
      langRoman: 'رومن',
      addYourOwn: '+ اپنی شاعری شامل کریں',
      customBadge: 'آپ کی شاعری',
      categories: {
        all: 'سب',
        islamic: 'اسلامی',
        attitude: 'ایٹی ٹیوڈ',
        sad: 'اداس',
        friendship: 'دوستی',
        love: 'محبت',
        jatt: 'جٹ سویگ',
        salam: 'سلام و صبح',
        custom: 'میری شاعری',
        saved: 'محفوظ',
      },
    },
    bio: {
      heading: 'ٹک ٹاک اور انسٹاگرام بایو میکر',
      description: 'تیار شدہ اسٹائلش بایو منتخب کریں، اپنی مرضی سے تبدیل کریں اور کاپی کریں۔',
      editorTitle: 'لائیو بایو ایڈیٹر',
      previewTitle: 'پروفائل پریویو',
      fontTransform: 'فونٹ اسٹائل',
      charCount: 'حروف',
      instaLimit: 'انسٹاگرام',
      tiktokLimit: 'ٹک ٹاک',
      customSaved: 'بایو محفوظ ہوگیا',
      categories: {
        all: 'سب بایو',
        attitude: 'ایٹی ٹیوڈ',
        royal: 'جٹ / شاہی',
        islamic: 'اسلامی',
        gaming: 'گیمنگ',
        minimal: 'سادہ VIP',
        aesthetic: 'خوبصورت',
        saved: 'محفوظ',
      },
    },
    dp: {
      heading: 'نیون ڈی پی بارڈر اور ٹیکسٹ میکر',
      description: 'تصویر اپلوڈ کریں، چمکتا نیون رنگ بارڈر اور اردو یا انگلش نام لگا کر PNG ڈاؤنلوڈ کریں۔',
      ringStyle: 'نیون رنگ اسٹائل',
      borderWidth: 'بارڈر کی موٹائی',
      glowStrength: 'نیون چمک',
      zoom: 'تصویر زوم',
      panX: 'بائیں / دائیں',
      panY: 'اوپر / نیچے',
      overlayText: 'نام یا شعر',
      overlayPlaceholder: 'اردو یا انگلش نام لکھیں...',
      textFont: 'ٹیکسٹ فونٹ',
      textColor: 'ٹیکسٹ رنگ',
      textSize: 'سائز',
      textPos: 'مقام',
      crownTop: 'تاج آئیکن',
      transparentCorners: 'شفاف کونے',
      textGlow: 'ٹیکسٹ چمک',
      samplePhotos: 'تیار بیک گراؤنڈ',
    },
    offline: 'آف لائن موڈ — تمام ٹولز بغیر انٹرنیٹ کام کر رہے ہیں۔',
  },
};
