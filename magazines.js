// ============================================================
//  ملف المجلات - كل مجلة لها صفحات بالترتيب
//  لإضافة مجلة جديدة: انسخي الكتلة كلها وغيّري البيانات
//  t=عنوان المجلة  d=وصف  source=اسم المنتدى/الموقع  sourceUrl=رابط الموضوع
//  pages = صفحات المجلة بالترتيب (t=اسم الصفحة، image=مسار الصورة)
// ============================================================
const magazines=[

  // ============ قالب لإضافة موضوع جديد (شيل // من أول كل سطر وعدّلي) ============
  // {
  //   id:"topic-2",                          // اسم إنجليزي فريد بدون مسافات
  //   t:"عنوان الموضوع",
  //   d:"وصف قصير عن العمل",
  //   source:"اسم المنتدى أو الموقع",
  //   sourceUrl:"https://رابط-الموضوع-الأصلي",
  //   linkText:"شاهد الموضوع الكامل ↗",   // اختياري
  //   openText:"شاهد النبذة",               // اختياري
  //   unit:"صور",                            // اختياري: صفحة أو صور
  //   pages:[                                // نبذة: صورة أو كام صورة
  //     {t:"وصف الصورة 1",image:"images/topics/t2-1.png"},
  //     {t:"وصف الصورة 2",image:"images/topics/t2-2.png"}
  //   ]
  // },
  {
    id:"sham-alro7-1",
    t:"مجلة سهام الروح — العدد الأول",
    d:"إعداد وتصميم كل الصفحات الداخلية: المدخل والفهرس والافتتاحية وكل الأبواب بتصميم أحمر ملكي وإطارات ذهبية.",
    source:"منتديات سهام الروح",
    sourceUrl:"https://www.sham-alro7.com/vb/ads.php?id=77",
    linkText:"اقرأ المجلة الأصلية ↗",
    openText:"تصفّح المجلة",
    pages:[
    {t:"المدخل",image:"images/magazine/m01.gif"},
    {t:"الفهرس",image:"images/magazine/m02.gif"},
    {t:"الافتتاحية: رؤية لا تشبه المألوف",image:"images/magazine/m03.gif"},
    {t:"كلمة ملكة السور",image:"images/magazine/m04.gif"},
    {t:"حلّة ديسمبر: تحية للبحرين",image:"images/magazine/m05.gif"},
    {t:"حلّة ديسمبر: مزاجات تشبهك",image:"images/magazine/m06.gif"},
    {t:"حروف وتأملات (1)",image:"images/magazine/m07.gif"},
    {t:"حروف وتأملات (2)",image:"images/magazine/m08.gif"},
    {t:"رؤية وتصميم (1)",image:"images/magazine/m09.gif"},
    {t:"رؤية وتصميم (2)",image:"images/magazine/m10.gif"},
    {t:"رؤية وتصميم (3)",image:"images/magazine/m11.gif"},
    {t:"رؤية وتصميم (4)",image:"images/magazine/m12.gif"},
    {t:"مائدة الشغف (1)",image:"images/magazine/m13.gif"},
    {t:"مائدة الشغف (2)",image:"images/magazine/m14.gif"},
    {t:"مختارات برؤيتنا",image:"images/magazine/m15.gif"},
    {t:"خلف الكواليس (1)",image:"images/magazine/m16.gif"},
    {t:"خلف الكواليس (2)",image:"images/magazine/m17.gif"},
    {t:"ختام العدد الأول",image:"images/magazine/m18.gif"}
    ]
  }
];
