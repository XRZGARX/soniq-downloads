/* ============================================================
   SONIQ Landing — i18n + interactions
   Languages: ar (Arabic RTL), en (English LTR), ckb (Kurdish Sorani RTL)
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'soniq_lang';
  var FALLBACK = 'ar';

  /* ---------- Dictionaries ---------- */
  var AR = {
    'header.cta': 'حمّل الآن',
    'nav.features': 'المميزات',
    'nav.apps': 'تطبيق المتجر',
    'nav.how': 'طريقة العمل',
    'nav.download': 'التحميل',
    'hero.badge': 'تطبيق المتجر — نظام التوصيل الذكي',
    'hero.h1': 'أدر طلبات متجرك ووصّلها <span class="grad-text">بذكاء مع SONIQ</span>',
    'hero.sub': 'سجّل متجرك، أنشئ طلبات التوصيل بضغطة زر، وتابع سائقك لحظياً على الخريطة — واستلم سعر بضاعتك فوراً. يعمل على أندرويد والكمبيوتر.',
    'hero.downloadBtn': 'حمّل تطبيق المتجر',
    'hero.statApps': '1',
    'hero.statAppsLbl': 'تطبيق متجر متكامل',
    'hero.statPlat': '2',
    'hero.statPlatLbl': 'منصات (أندرويد + ويندوز)',
    'hero.statLang': '3 لغات الواجهة',
    'ps.store': 'متجرك',
    'ps.hello': 'أهلاً بك',
    'ps.newOrder': 'طلب توصيل جديد',
    'ps.from': 'من',
    'ps.fromVal': 'مخبز الأمانة',
    'ps.to': 'إلى',
    'ps.toVal': 'حي الجامعة - شارع المعلمين',
    'ps.total': 'الإجمالي',
    'ps.t1': 'قُبل الطلب',
    'ps.t2': 'السائق في الطريق',
    'ps.t3': 'تم التوصيل',
    'ps.chip1': 'تتبع لحظي',
    'ps.chip2': 'استلم سعر بضاعتك',
    'ps.customer': 'الزبون',
    'ps.cur': 'د.ع',
    'ps.waiting': 'بانتظار سائق...',
    'ps.accepted': 'تم قبول الطلب',
    'ps.driverName': 'السائق: أريب',
    'ps.movingHint': 'السائق في الطريق إليك',
    'ps.delivered': 'تم التوصيل',
    'ps.moneyRecv': 'استلمت 8,000 د.ع من السائق',
    'features.eyebrow': 'المميزات',
    'features.title': 'كل ما يحتاجه متجرك في مكان واحد',
    'features.sub': 'صمّمنا تطبيق المتجر ليسهّل عملية التوصيل من الطلب حتى الدفع.',
    'f1.t': 'تتبع لحظي على الخريطة',
    'f1.d': 'تابع طلبك من لحظة القبول حتى وصوله لباب الزبون، بخرائط عراقية مدمجة.',
    'f2.t': 'إشعارات فورية',
    'f2.d': 'تصلك إشعارات فورية بكل طلب جديد، وكل تغيير في حالة الطلب.',
    'f3.t': 'سجل كامل ومحاسبة',
    'f3.d': 'تسجل جميع طلباتك وأموالك تلقائياً، مع تقارير واضحة لكل فترة مالية.',
    'f4.t': 'أفضل مسار للتوصيل',
    'f4.d': 'يوجّه السائق بأفضل طريق من متجرك إلى الزبون، مع خيار تحويل الطلب عند الحاجة.',
    'f5.t': 'واجهات بعدة لغات',
    'f5.d': 'الواجهة بالعربية والكردية السورانية مع دعم إنجليزي كامل — اختر لغتك.',
    'f6.t': 'على هاتفك أو كمبيوتر المتجر',
    'f6.d': 'تطبيق أندرويد للجوال ونسخة ويندوز للمكتب — نفس الحساب يعمل على الاثنين.',
    'apps.eyebrow': 'التطبيق',
    'apps.title': 'تطبيق المتجر',
    'apps.sub': 'حمّله على هاتفك أو كمبيوتر متجرك — وابدأ التوصيل خلال دقائق.',
    'apps.storeTag': 'النسخة الرسمية',
    'apps.store': 'تطبيق المتجر',
    'apps.storeDesc': 'سجّل متجرك، أنشئ طلبات التوصيل بضغطة زر، استلم سعر بضاعتك فوراً، وتابع سائقك لحظياً على الخريطة.',
    'apps.storeL1': 'إنشاء طلب توصيل خلال ثوانٍ',
    'apps.storeL2': 'استلام سعر البضاعة من السائق عند الاستلام',
    'apps.storeL3': 'متابعة الطلب لحظياً حتى التوصيل',
    'dl.android': 'تحميل أندرويد',
    'dl.windows': 'تحميل ويندوز',
    'dl.apk': 'APK · 845 KB',
    'dl.exe': 'EXE · 86 MB',
    'dl.android2': 'أندرويد APK',
    'dl.windows2': 'ويندوز EXE',
    'dl.eyebrow': 'تحميل مباشر',
    'dl.title': 'جاهز لبدء التوصيل؟',
    'dl.sub': 'حمّل تطبيق المتجر الآن — على هاتفك أو كمبيوتر متجرك.',
    'dl.note': 'ملاحظة: على أندرويد، عند تثبيت الـ APK قد يُطلب منك السماح بالتثبيت من مصادر غير معروفة. نسخة الكمبيوتر تُثبّت بالطريقة المعتادة.',
    'how.eyebrow': 'طريقة العمل',
    'how.title': 'أربع خطوات بسيطة',
    'how.sub': 'من إنشاء الطلب حتى استلام سعر بضاعتك — كل شيء آلي وواضح.',
    'step1.t': 'سجّل متجرك',
    'step1.d': 'أفتح التطبيق وسجّل متجرك ببيانات بسيطة، أو سجّل الدخول إن كان لديك حساب.',
    'step2.t': 'أنشئ طلب توصيل',
    'step2.d': 'حدّد عنوان الزبون وسعر البضاعة واضغط إنشاء — يصلك الطلب لأقرب السائقين فوراً.',
    'step3.t': 'استلم سعر بضاعتك',
    'step3.d': 'السائق يستلم البضاعة من متجرك ويدفع لك سعرها فوراً، ثم يوصلها للزبون.',
    'step4.t': 'تابع طلبك لحظياً',
    'step4.d': 'شاهد السائق على الخريطة حتى يُسلّم الطلب ويُغلق في سجلك تلقائياً.',
    'footer.tagline': 'تطبيق المتجر الذكي — أدر طلباتك ووصّلها بسهولة.',
    'footer.rights': 'جميع الحقوق محفوظة.',
    'footer.lang': 'صُنع بثلاث لغات 💙'
  };

  var EN = {
    'header.cta': 'Download now',
    'nav.features': 'Features',
    'nav.apps': 'Store App',
    'nav.how': 'How it works',
    'nav.download': 'Download',
    'hero.badge': 'Store App — Smart Delivery System',
    'hero.h1': 'Manage and deliver your store orders <span class="grad-text">smartly with SONIQ</span>',
    'hero.sub': 'Register your store, create delivery orders with one tap, track your driver live on the map — and get paid instantly. Works on Android and Windows.',
    'hero.downloadBtn': 'Download the Store App',
    'hero.statApps': '1',
    'hero.statAppsLbl': 'All-in-one store app',
    'hero.statPlat': '2',
    'hero.statPlatLbl': 'Platforms (Android + Windows)',
    'hero.statLang': '3 UI languages',
    'ps.store': 'Your store',
    'ps.hello': 'Welcome back',
    'ps.newOrder': 'New delivery order',
    'ps.from': 'From',
    'ps.fromVal': 'Al-Amana Bakery',
    'ps.to': 'To',
    'ps.toVal': 'University district - 28th Street',
    'ps.total': 'Total',
    'ps.t1': 'Order accepted',
    'ps.t2': 'Driver on the way',
    'ps.t3': 'Delivered',
    'ps.chip1': 'Live tracking',
    'ps.chip2': 'Get paid instantly',
    'ps.customer': 'Customer',
    'ps.cur': 'IQD',
    'ps.waiting': 'Waiting for a driver...',
    'ps.accepted': 'Order accepted',
    'ps.driverName': 'Driver: Arib',
    'ps.movingHint': 'Driver is on the way to you',
    'ps.delivered': 'Delivered',
    'ps.moneyRecv': 'Received 8,000 IQD from the driver',
    'features.eyebrow': 'Features',
    'features.title': 'Everything your store needs in one place',
    'features.sub': 'We built the Store App to simplify delivery from order to payment.',
    'f1.t': 'Real-time map tracking',
    'f1.d': 'Follow your order from acceptance until it reaches the customer\'s door, with built-in Iraq maps.',
    'f2.t': 'Instant notifications',
    'f2.d': 'Get instant notifications for every new order and every status change.',
    'f3.t': 'Full history & accounting',
    'f3.d': 'All your orders and money are recorded automatically, with clear reports for every period.',
    'f4.t': 'Best delivery route',
    'f4.d': 'Guides the driver on the best path from your store to the customer, with order transfer when needed.',
    'f5.t': 'Multi-language UI',
    'f5.d': 'The interface is available in Arabic and Kurdish (Sorani) with full English support — pick your language.',
    'f6.t': 'On your phone or store computer',
    'f6.d': 'An Android app for mobile and a Windows version for the office — the same account works on both.',
    'apps.eyebrow': 'The App',
    'apps.title': 'The Store App',
    'apps.sub': 'Install it on your phone or store computer — and start delivering within minutes.',
    'apps.storeTag': 'Official release',
    'apps.store': 'Store App',
    'apps.storeDesc': 'Register your store, create delivery orders with a tap, get paid instantly, and track your driver live on the map.',
    'apps.storeL1': 'Create a delivery order in seconds',
    'apps.storeL2': 'Receive the goods price from the driver on pickup',
    'apps.storeL3': 'Follow the order live until delivery',
    'dl.android': 'Download for Android',
    'dl.windows': 'Download for Windows',
    'dl.apk': 'APK · 845 KB',
    'dl.exe': 'EXE · 86 MB',
    'dl.android2': 'Android APK',
    'dl.windows2': 'Windows EXE',
    'dl.eyebrow': 'Direct download',
    'dl.title': 'Ready to start delivering?',
    'dl.sub': 'Download the Store App now — on your phone or store computer.',
    'dl.note': 'Note: on Android, when installing the APK you may be asked to allow installation from unknown sources. The computer version installs the usual way.',
    'how.eyebrow': 'How it works',
    'how.title': 'Four simple steps',
    'how.sub': 'From creating an order to receiving your money — everything is automatic and clear.',
    'step1.t': 'Register your store',
    'step1.d': 'Open the app and register your store with simple details, or log in if you already have an account.',
    'step2.t': 'Create a delivery order',
    'step2.d': 'Enter the customer\'s address and the goods price, then tap create — the order reaches the nearest drivers instantly.',
    'step3.t': 'Get paid for your goods',
    'step3.d': 'The driver picks up the goods from your store and pays you the price instantly, then delivers them.',
    'step4.t': 'Track your order live',
    'step4.d': 'Watch the driver on the map until the order is delivered and closed automatically in your records.',
    'footer.tagline': 'The smart store app — manage and deliver your orders easily.',
    'footer.rights': 'All rights reserved.',
    'footer.lang': 'Made with three languages 💙'
  };

  var CKB = {
    'header.cta': 'ئێستا دابگرە',
    'nav.features': 'تایبەتمەندییەکان',
    'nav.apps': 'بەرنامەی فرۆشگا',
    'nav.how': 'شێوازی کار',
    'nav.download': 'داگرتن',
    'hero.badge': 'بەرنامەی فرۆشگا — سیستەمی گەیاندنی زیرەک',
    'hero.h1': 'داواکارییەکانی فرۆشگاکەت بەڕێوەببە و بگەیەنە <span class="grad-text">بە زیرەکی لەگەڵ SONIQ</span>',
    'hero.sub': 'فرۆشگاکەت تۆمار بکە، بە یەک کرتە داواکاریی گەیاندن دروست بکە، شۆفێرەکەت لەسەر نەخشە بە ڕاستەوخۆیی ببینە — و دەستبەجێ نرخی کاڵاکەت وەربگرە. کار دەکات لە ئەندرۆید و ویندۆز.',
    'hero.downloadBtn': 'داگرتنی بەرنامەی فرۆشگا',
    'hero.statApps': '1',
    'hero.statAppsLbl': 'بەرنامەی فرۆشگای تەواو',
    'hero.statPlat': '2',
    'hero.statPlatLbl': 'پلاتفۆرم (ئەندرۆید + ویندۆز)',
    'hero.statLang': '3 زمانی وێبگەر',
    'ps.store': 'فرۆشگاکەت',
    'ps.hello': 'بەخێربێیت',
    'ps.newOrder': 'داواکارییەکی نوێ',
    'ps.from': 'لە',
    'ps.fromVal': 'نانوای ئەمانە',
    'ps.to': 'بۆ',
    'ps.toVal': 'گەڕەکی زانکۆ - شەقامی ٢٨',
    'ps.total': 'کۆی گشتی',
    'ps.t1': 'داواکاری وەرگیرا',
    'ps.t2': 'شۆفێر لە ڕێگایە',
    'ps.t3': 'گەیەندرا',
    'ps.chip1': 'چاودێری ڕاستەوخۆ',
    'ps.chip2': 'نرخی کاڵاکەت وەربگرە',
    'ps.customer': 'کڕیار',
    'ps.cur': 'د.ع',
    'ps.waiting': 'چاوەڕوانی شۆفێر...',
    'ps.accepted': 'داواکاری وەرگیرا',
    'ps.driverName': 'شۆفێر: ئاریب',
    'ps.movingHint': 'شۆفێر لە ڕێگایە بۆ لات',
    'ps.delivered': 'گەیەندرا',
    'ps.moneyRecv': '٨٬٠٠٠ د.ع لە شۆفێر وەرگیرا',
    'features.eyebrow': 'تایبەتمەندییەکان',
    'features.title': 'هەموو ئەوەی فرۆشگاکەت پێویستی بەوەیە لە شوێنێکدا',
    'features.sub': 'ئێمە بەرنامەی فرۆشگا داھێناوە بۆ ئاسانکردنی گەیاندن لە داواکارییەوە هەتا پارەدان.',
    'f1.t': 'چاودێری ڕاستەوخۆ لەسەر نەخشە',
    'f1.d': 'داواکارییەکەت ببینە لە وەرگرتنەوە هەتا گەیشتن بە دەرگای کڕیار، بە نەخشەی عێراقی تێکەڵکراو.',
    'f2.t': 'ئاگانامەی خێرا',
    'f2.d': 'ئاگانامەی خێرا بۆ هەر داواکارییەکی نوێ و هەر گۆڕانکارییەک لە دۆخی داواکارییەکەدا.',
    'f3.t': 'مێژووی تەواو و ژمێریاری',
    'f3.d': 'هەموو داواکاری و پارەکانت بە شێوەی خۆکار تۆمار دەبن، لەگەڵ ڕاپۆرتی ڕوون بۆ هەر ماوەیەک.',
    'f4.t': 'باشترین ڕێگای گەیاندن',
    'f4.d': 'شۆفێر بە باشترین ڕێگا ڕێدەخات لە فرۆشگاکەوە بۆ کڕیار، لەگەڵ گواستنەوەی داواکاری کاتێک پێویست بێت.',
    'f5.t': 'وێبگەری چەند زمانی',
    'f5.d': 'وێبگەرەکە بە عەرەبی و کوردی سۆرانی لەگەڵ پشتیوانی تەواوی ئینگلیزی — زمانەکەت هەڵبژێرە.',
    'f6.t': 'لە مۆبایل یان کۆمپیوتەری فرۆشگا',
    'f6.d': 'بەرنامەی ئەندرۆید بۆ مۆبایل و وەشانی ویندۆز بۆ نووسینگە — هەمان هەژمار لە هەردووکیاندا کار دەکات.',
    'apps.eyebrow': 'بەرنامەکە',
    'apps.title': 'بەرنامەی فرۆشگا',
    'apps.sub': 'لە مۆبایل یان کۆمپیوتەری فرۆشگاکەت دایمەزرێنە — و لە چەند خولەکێکدا دەست بە گەیاندن بکە.',
    'apps.storeTag': 'وەشانی فەرمی',
    'apps.store': 'بەرنامەی فرۆشگا',
    'apps.storeDesc': 'فرۆشگاکەت تۆمار بکە، بە یەک کرتە داواکاری دروست بکە، دەستبەجێ نرخی کاڵاکەت وەربگرە و شۆفێرەکەت بە ڕاستەوخۆیی لەسەر نەخشە ببینە.',
    'apps.storeL1': 'دروستکردنی داواکاری لە چەند چرکەیەکدا',
    'apps.storeL2': 'وەرگرتنی نرخی کاڵاکە لە شۆفێر کاتێک دەیبات',
    'apps.storeL3': 'شوێنکەوتنی داواکاری هەتا گەیاندن',
    'dl.android': 'داگرتن بۆ ئەندرۆید',
    'dl.windows': 'داگرتن بۆ ویندۆز',
    'dl.apk': 'APK · 845 KB',
    'dl.exe': 'EXE · 86 MB',
    'dl.android2': 'ئەندرۆید APK',
    'dl.windows2': 'ویندۆز EXE',
    'dl.eyebrow': 'داگرتنی ڕاستەوخۆ',
    'dl.title': 'ئامادەیت دەست بە گەیاندن بکەیت؟',
    'dl.sub': 'ئێستا بەرنامەی فرۆشگا دابگرە — لە مۆبایل یان کۆمپیوتەری فرۆشگاکەت.',
    'dl.note': 'تێبینی: لە ئەندرویددا، کاتێک APK دادەمەزرێنیت لەوانەیە داوا بکرێت ڕێگەبدەیت بە دامەزراندن لە سەرچاوەی نەناسراو. وەشانی کۆمپیوتەر بە شێوەی ئاسایی دادەمەزرێت.',
    'how.eyebrow': 'شێوازی کار',
    'how.title': 'چوار هەنگاوی سادە',
    'how.sub': 'لە دروستکردنی داواکارییەوە هەتا وەرگرتنی نرخی کاڵاکەت — هەموو شتێک خۆکار و ڕوونە.',
    'step1.t': 'فرۆشگاکەت تۆمار بکە',
    'step1.d': 'بەرنامەکە بکەرەوە و فرۆشگاکەت بە زانیارییە سادەکان تۆمار بکە، یان بچۆ ژوورەوە ئەگەر هەژمارت هەیە.',
    'step2.t': 'داواکارییەکی گەیاندن دروست بکە',
    'step2.d': 'ناونیشانی کڕیار و نرخی کاڵاکە بنووسە و دابگرە دروستکردن — داواکارییەکە دەستبەجێ دەگاتە نزیکترین شۆفێرەکان.',
    'step3.t': 'نرخی کاڵاکەت وەربگرە',
    'step3.d': 'شۆفێر کاڵاکە لە فرۆشگاکەت وەردەگرێت و دەستبەجێ نرخەکەی دەداتێ، پاشان دەیگەیەنێت.',
    'step4.t': 'داواکارییەکەت بە ڕاستەوخۆیی ببینە',
    'step4.d': 'شۆفێرەکە لەسەر نەخشە ببینە هەتا داواکارییەکە دەگەیەنرێت و بە شێوەی خۆکار لە تۆمارەکەت دادەخرێت.',
    'footer.tagline': 'بەرنامەی زیرەکی فرۆشگا — داواکارییەکانت بەڕێوەببە و بە ئاسانی بگەیەنە.',
    'footer.rights': 'هەموو مافەکان پارێزراون.',
    'footer.lang': 'دروستکراوە بە سێ زمان 💙'
  };

  var LANGS = { ar: AR, en: EN, ckb: CKB };

  var langToDir = { ar: 'rtl', en: 'ltr', ckb: 'rtl' };

  /* ---------- Dynamic phone demo ---------- */
  var currentLang = FALLBACK;
  var DEMO = { scenes: ['new', 'accepted', 'moving', 'delivered'], idx: 0, timer: null, orderNo: 1042, current: 'new', started: false };
  var DEMO_DUR = { new: 2800, accepted: 2000, moving: 2600, delivered: 2600 };
  var STORE_POS = { x: 20, y: 62 };
  var HOME_POS = { x: 76, y: 26 };

  function t(key) {
    var d = LANGS[currentLang];
    return (d && d[key] !== undefined) ? d[key] : key;
  }

  function psTrackHTML() {
    return '<div class="ps-track">' +
      '<div class="ps-track-item on"><span>1</span><em>' + t('ps.t1') + '</em></div>' +
      '<div class="ps-track-item on"><span>2</span><em>' + t('ps.t2') + '</em></div>' +
      '<div class="ps-track-item"><span>3</span><em>' + t('ps.t3') + '</em></div>' +
      '</div>';
  }

  function renderSceneHTML(state) {
    var o = DEMO.orderNo;
    var fromVal = t('ps.fromVal');
    var toVal = t('ps.toVal');

    if (state === 'new') {
      return '<div class="ps-card">' +
        '<div class="ps-card-top"><span>#' + o + ' · ' + t('ps.newOrder') + '</span><span class="ps-badge">🛵</span></div>' +
        '<div class="ps-row"><span>' + t('ps.from') + '</span><b>' + fromVal + '</b></div>' +
        '<div class="ps-row"><span>' + t('ps.to') + '</span><b>' + toVal + '</b></div>' +
        '<div class="ps-divider"></div>' +
        '<div class="ps-money"><span>' + t('ps.total') + '</span><b>8,000 ' + t('ps.cur') + '</b></div>' +
        '<div class="ps-status"><span class="ps-pulse"></span>' + t('ps.waiting') + '</div>' +
        '</div>';
    }
    if (state === 'accepted') {
      return '<div class="ps-accepted">' +
        '<span class="ps-check">✓</span>' +
        '<div><b>' + t('ps.accepted') + '</b><small>' + t('ps.driverName') + '</small></div>' +
        '</div>' +
        '<div class="ps-mini-order">#' + o + ' · ' + fromVal + ' → ' + toVal + '</div>';
    }
    if (state === 'moving') {
      return psTrackHTML() +
        '<div class="ps-status"><span class="ps-pulse blue"></span>' + t('ps.movingHint') + '</div>';
    }
    return '<div class="ps-success">' +
      '<span class="ps-check">💰</span>' +
      '<div><b>' + t('ps.delivered') + '</b><small>' + t('ps.moneyRecv') + '</small></div>' +
      '</div>' +
      '<div class="ps-mini-order">#' + o + ' · ' + fromVal + ' → ' + toVal + ' ✓</div>';
  }

  function setDriver(p) {
    var d = document.getElementById('psDriver');
    if (!d) return;
    d.style.left = p.x + '%';
    d.style.top = p.y + '%';
  }

  function updateDriver(state) {
    var d = document.getElementById('psDriver');
    if (!d) return;
    if (state === 'new') {
      d.style.transition = 'none';
      d.style.opacity = '0';
      setDriver(STORE_POS);
    } else if (state === 'accepted') {
      d.style.transition = 'none';
      d.style.opacity = '1';
      setDriver(STORE_POS);
      void d.offsetWidth;
      d.style.transition = 'left 2.3s linear, top 2.3s linear';
    } else if (state === 'moving') {
      d.style.opacity = '1';
      setDriver(HOME_POS);
    } else {
      d.style.opacity = '1';
      setDriver(HOME_POS);
    }
  }

  function updateDots(state) {
    var c = document.getElementById('psDots');
    if (!c) return;
    var html = '';
    DEMO.scenes.forEach(function (s) {
      html += '<span class="' + (s === state ? 'is-active' : '') + '"></span>';
    });
    c.innerHTML = html;
  }

  function demoNext() {
    DEMO.idx = (DEMO.idx + 1) % DEMO.scenes.length;
    if (DEMO.scenes[DEMO.idx] === 'new') DEMO.orderNo++;
    demoShow(DEMO.scenes[DEMO.idx]);
  }

  function demoShow(state) {
    var scene = document.getElementById('psScene');
    if (!scene) return;
    DEMO.current = state;
    scene.innerHTML = renderSceneHTML(state);
    scene.classList.remove('is-active');
    void scene.offsetWidth;
    scene.classList.add('is-active');
    updateDriver(state);
    updateDots(state);
    clearTimeout(DEMO.timer);
    DEMO.timer = setTimeout(demoNext, DEMO_DUR[state] || 2200);
  }

  function demoStart() {
    if (!document.getElementById('psScene')) return;
    DEMO.started = true;
    demoShow('new');
  }

  /* ---------- i18n apply ---------- */
  function applyLang(lang) {
    var dict = LANGS[lang];
    if (!dict) { lang = FALLBACK; dict = LANGS[lang]; }

    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', langToDir[lang]);
    currentLang = lang;

    var nodes = document.querySelectorAll('[data-i18n]');
    Array.prototype.forEach.call(nodes, function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    var btns = document.querySelectorAll('.lang-opt');
    Array.prototype.forEach.call(btns, function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-lang') === lang);
    });

    if (DEMO.started) demoShow(DEMO.current);

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }

  /* ---------- Init ---------- */
  function init() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
    var lang = (saved && LANGS[saved]) ? saved : FALLBACK;
    applyLang(lang);

    var switchEl = document.getElementById('langSwitch');
    if (switchEl) {
      var btns = switchEl.querySelectorAll('.lang-opt');
      Array.prototype.forEach.call(btns, function (b) {
        b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
      });
    }

    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('mainNav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () { nav.classList.toggle('is-open'); });
      nav.addEventListener('click', function () { nav.classList.remove('is-open'); });
    }

    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    demoStart();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
