/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Vehicle, Testimonial } from "../types";

export const featuredVehicles: Vehicle[] = [
  {
    id: "v-elixir",
    name: "Aerové Elixir Hyper-GT",
    category: "hyper-ev",
    description: {
      en: "A limited-series grand tourer featuring absolute solid-state battery technology, quad-motor layout, and handcrafted bamboo silk veneers.",
      fr: "Un grand tourisme en série limitée doté d'une technologie de batterie solide, d'un groupe motopropulseur à quatre moteurs et de placages en soie de bambou faits main.",
      ar: "سيارة سياحية كبرى بإصدار محدود للغاية تتميز ببطاريات الحالة الصلبة، وأربعة محركات كهربائية ذات عزم ذكي، وتجهيزات من خشب الساج الفاخر.",
      am: "ሙሉ በሙሉ በሶሊድ-ስቴት ባትሪ ቴክኖሎጂ፣ በአራት ሞተር አቀማመጥ እና በእጅ የተሰሩ የቀርከሃ ሐር ማጠናቀቂያዎችን የያዘ ባለአነስተኛ ቁጥር ስሪት ግራንድ ቱረር።"
    },
    specs: {
      power: "1,920 HP / 1,430 kW",
      acceleration: "1.78 s",
      range: "920 km / 571 mi",
      topSpeed: "412 km/h / 256 mph"
    },
    priceEtb: 145000000,
    imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1200&auto=format&fit=crop",
    featured: true
  },
  {
    id: "v-aether",
    name: "Aerové Aether Roadster",
    category: "hyper-ev",
    description: {
      en: "Unveiling open-air cinematic mobility with active-acoustic shielding and monolithic carbon tub sculpture.",
      fr: "Dévoilement d'une mobilité cabriolet cinématographique avec blindage acoustique actif et carrosserie monocoque sculptée.",
      ar: "رودستر سينمائية مكشوفة السقف ذات عزل صوتي نشط وهيكل كربوني منحوت من كتلة واحدة.",
      am: "በንቁ-አኮስቲክ መከላከያ እና በአንድ ወጥ የካርበን አካል የተቀረጸ ክፍት የአየር ላይ ሲኒማቲክ ተንቀሳቃሽነትን ይፋ ያደረገ አስደናቂ የስፖርት መኪና።"
    },
    specs: {
      power: "1,550 HP / 1,155 kW",
      acceleration: "1.95 s",
      range: "810 km / 503 mi",
      topSpeed: "385 km/h / 239 mph"
    },
    priceEtb: 128000000,
    imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
    featured: true
  },
  {
    id: "v-apex",
    name: "Aerové Apex Coupe",
    category: "performance",
    description: {
      en: "A street-legal track weapon with absolute thermal-insulated lightweight chassis and motorsport traction systems.",
      fr: "Une arme de piste homologuée pour la route dotée d'un châssis ultraléger à isolation thermique absolue et de systèmes de motricité compétition.",
      ar: "سلاح حلبات مرخص للطرقات يتميز بهيكل خفيف الوزن وحراري العزل مع أنظمة توزيع عزم ذكية مستوحاة من سباقات الحلبات العالمية.",
      am: "ሙሉ በሙሉ በሙቀት-የተከለለ ቀላል ክብደት ቻሲስ እና የሞተር ስፖርት መሳቢያ ስርዓቶች የታገዘ ለጎዳና ተስማሚ የውድድር መኪና።"
    },
    specs: {
      power: "820 HP / 611 kW",
      acceleration: "2.45 s",
      range: "650 km / 404 mi",
      topSpeed: "330 km/h / 205 mph"
    },
    priceEtb: 92000000,
    imageUrl: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=1200&auto=format&fit=crop",
    featured: true
  },
  {
    id: "v-horizon",
    name: "Aerové Horizon SUV-e",
    category: "performance",
    description: {
      en: "Active lifestyle utility refined using active air suspension, thermal comfort glass, and dual active motors.",
      fr: "Un SUV de luxe façonné pour le grand confort avec suspension pneumatique active, vitrage isotherme et double moteur arrière.",
      ar: "سيارة دفع رباعي فارهة هادئة ومجهزة بنظام تعليق هوائي نشط، وزجاج مقصورة عازل للحرارة، ومحركات طاقة مزدوجة للمناطق الرملية.",
      am: "በንቁ የአየር እገዳ፣ በሙቀት ምቾት መስታወት እና ባለሁለት ንቁ ሞተሮች የተሻሻለ ንቁ የአኗኗር ዘይቤ የስፖርት መገልገያ መኪና።"
    },
    specs: {
      power: "780 HP / 582 kW",
      acceleration: "3.10 s",
      range: "880 km / 546 mi",
      topSpeed: "280 km/h / 174 mph"
    },
    priceEtb: 75000000,
    imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop",
    featured: true
  },
  {
    id: "v-phantom",
    name: "Aerové Phantom Sovereign",
    category: "hyper-ev",
    description: {
      en: "An ultra-exclusive luxury saloon engineered with a silent 2,000 HP electric core and customized gold plating accents.",
      fr: "Une berline de luxe ultra-exclusive dotée d'un moteur électrique silencieux de 2 000 CH et de finitions en or personnalisées.",
      ar: "صالون فاخر فائق الخصوصية مجهز بقلب كهربائي صامت بقوة ٢,٠٠٠ حصان وتطعيمات ذهبية مخصصة.",
      am: "በጸጥታ የሚሰራ የ 2,000 HP የኤሌክትሪክ እምብርት እና በተበጁ የወርቅ ቅብ ማጠናቀቂያዎች የተሰራ እጅግ በጣም የቅንጦት ሳሎን መኪና።"
    },
    specs: {
      power: "2,000 HP / 1,491 kW",
      acceleration: "1.85 s",
      range: "950 km / 590 mi",
      topSpeed: "395 km/h / 245 mph"
    },
    priceEtb: 160000000,
    imageUrl: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1200&auto=format&fit=crop",
    featured: true
  },
  {
    id: "v-chronos",
    name: "Aerové Chronos Trackmaster",
    category: "performance",
    description: {
      en: "A pure carbon-fibre track weapon with ground-effect aerodynamics and direct-drive torque distribution systems.",
      fr: "Une arme de piste 100% fibre de carbone avec aérodynamisme à effet de sol et répartition de couple direct-drive.",
      ar: "سلاح حلبات نقي من ألياف الكربون مع أيروديناميكا التأثير الأرضي ونظام توزيع عزم القيادة المباشር.",
      am: "ከግጭት ጸረ-አየር መከላከያ ኤሮዳይናሚክስ እና የቀጥታ-ድራይቭ ጥንካሬ ስርጭት ስርዓቶች ጋር የተገናኘ ፍጹም የካርበን-ፋይበር የትራክ መኪና።"
    },
    specs: {
      power: "950 HP / 708 kW",
      acceleration: "2.10 s",
      range: "700 km / 435 mi",
      topSpeed: "360 km/h / 224 mph"
    },
    priceEtb: 110000000,
    imageUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop",
    featured: true
  },
  {
    id: "v-zephyr",
    name: "Aerové Zephyr Volante",
    category: "hyper-ev",
    description: {
      en: "A sensory convertible experience marrying extreme aerodynamic efficiency with a hand-stitched vegan bamboo silk cockpit.",
      fr: "Un cabriolet sensoriel associant une efficacité aérodynamique extrême à un habitacle en soie de bambou végétal cousu main.",
      ar: "تجربة مكشوفة حسية تمزج بين الكفاءة الأيروديناميكية القصوى ومقصورة مشغولة يدوياً من حرير الخيزران النباتي.",
      am: "ከፍተኛ የኤሮዳይናሚክስ ብቃትን በእጅ ከተሰፋ የቪጋን የቀርከሃ ሐር ኮክፒት ጋር የሚያገናኝ አስደናቂ የሚቀየር መኪና።"
    },
    specs: {
      power: "1,680 HP / 1,252 kW",
      acceleration: "1.89 s",
      range: "850 km / 528 mi",
      topSpeed: "390 km/h / 242 mph"
    },
    priceEtb: 132000000,
    imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1200&auto=format&fit=crop",
    featured: true
  },
  {
    id: "v-monolith",
    name: "Aerové Carbon Monolith",
    category: "performance",
    description: {
      en: "Rugged high-performance EV engineered with military-grade ballistic carbon and dual high-torque solid-state battery cells.",
      fr: "Un véhicule électrique tout-terrain robuste conçu en carbone balistique de grade militaire et cellules à batteries solides.",
      ar: "ميكانيكا فائقة الأداء مُصنعة من الكربون الباليستي العسكري وخلايا بطاريات الحالة الصلبة عالية العزم.",
      am: "በወታደራዊ-ደረጃ ባሊስቲክ ካርበን እና ባለከፍተኛ ጥንካሬ ሶሊድ-ስቴት ባትሪዎች የተሰራ ጠንካራ ከፍተኛ አፈጻጸም ያለው የኤሌክትሪክ መኪና።"
    },
    specs: {
      power: "1,100 HP / 820 kW",
      acceleration: "2.80 s",
      range: "800 km / 497 mi",
      topSpeed: "290 km/h / 180 mph"
    },
    priceEtb: 118000000,
    imageUrl: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=1200&auto=format&fit=crop",
    featured: true
  },
  {
    id: "v-storm",
    name: "Aerové Solar Storm",
    category: "hyper-ev",
    description: {
      en: "Next-gen hypercar incorporating active solar-curing outer coating, quad motors, and variable spatial acoustic feedback.",
      fr: "Hypercar de nouvelle génération intégrant un revêtement extérieur solaire actif, quatre moteurs እና acoustique spatiale variable.",
      ar: "سيارة هايبر من الجيل الجديد تدمج طلاءً خارجياً بالطاقة الشمسية النشطة، وأربعة محركات፣ ونظام صوتي فراغي ذكي.",
      am: "ንቁ የፀሐይ ብርሃን መሳቢያ ውጫዊ ሽፋን፣ አራት ሞተሮች እና ተለዋዋጭ የቦታ አኮስቲክ ግብረመልስን ያካተተ ቀጣዩ ትውልድ ሃይፐር መኪና።"
    },
    specs: {
      power: "1,850 HP / 1,379 kW",
      acceleration: "1.72 s",
      range: "890 km / 553 mi",
      topSpeed: "420 km/h / 261 mph"
    },
    priceEtb: 152000000,
    imageUrl: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1200&auto=format&fit=crop",
    featured: true
  },
  {
    id: "v-nemesis",
    name: "Aerové Nemesis Track-X",
    category: "performance",
    description: {
      en: "A pure performance racing monster using adaptive aero-blades, thermal-insulated kinetic regeneration, and laser tracking guidance.",
      fr: "Un monstre de course pur doté de lames aérodynamiques adaptatives, de régénération cinétique thermiquement isolée et de guidage laser.",
      ar: "وحش سباقات نقي الأداء يعتمد على شفرات هوائية تكيفية، تجديد حركي معزول حرارياً፣ وتوجيه تتبع بالليزر.",
      am: "የሚቀያየሩ የኤሮ-ስፖይለር ክንፎች፣ በሙቀት-የተከለለ የእንቅስቃሴ ኃይል መልሶ ማግኛ እና የሌዘር መከታተያ መመሪያን የሚጠቀም እውነተኛ የውድድር መኪና።"
    },
    specs: {
      power: "1,050 HP / 783 kW",
      acceleration: "2.05 s",
      range: "680 km / 422 mi",
      topSpeed: "370 km/h / 230 mph"
    },
    priceEtb: 98000000,
    imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop",
    featured: true
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    name: "Alastair Sterling",
    role: {
      en: "President, Sovereign Trust Capital",
      fr: "Président, Sovereign Trust Capital",
      ar: "رئيس مجلس الإدارة، سوفرين تراست كابيتال",
      am: "ፕሬዝዳንት፣ ሶቨሪን ትረስት ካፒታል"
    },
    company: "Sovereign Trust",
    comment: {
      en: "The commissioning workflow at Aerové Labs is an experience of its own. Building my Elixir Hyper-GT felt like configuring a high-performance super-yacht. Exceptional compliance and peerless carbon execution.",
      fr: "Le processus de commande chez Aerové Labs est une expérience en soi. Concevoir mon Elixir Hyper-GT s'apparentait à configurer un yacht d'exception. Une rigueur rare et une exécution sublime du carbone.",
      ar: "خطوات التكليف الفني في إيروفي تجربة استثنائية فريدة. إن بناء سيارتي الإكسير هايبر كان شبيهاً تماماً بصناعة وتصميم يخت بحري فاخر وعالي الأداء. انضباط فني مطلق وألياف كربون لا يعلى عليها.",
      am: "በአይሮቬ ላብስ መኪና የማዘዝ ሂደት ራሱን የቻለ ልዩ ልምድ ነው። የእኔን ኤሊክስር ሃይፐር-ጂቲ መገንባት ልክ ከፍተኛ አፈጸረም ያለውን የቅንጦት ጀልባ እንደ መቅረጽ ነበር። ልዩ ጥራትና ወደር የለሽ የካርበን ፋይበር ሥራ።"
    },
    stars: 5,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "t-2",
    name: "Amara El-Amin",
    role: {
      en: "Founder, Zenith Green Energy",
      fr: "Fondatrice, Zenith Green Energy",
      ar: "مؤسسة زنيث طاقة خضراء",
      am: "መስራች፣ ዜኒት ግሪን ኢነርጂ"
    },
    company: "Zenith Green",
    comment: {
      en: "Sustainability without compromise is a myth elsewhere, but Aerové achieved absolute carbon-neutral grandeur. Every detail in my custom performance SUV is a masterclass in elegant human-centered design.",
      fr: "La durabilité sans compromis est un mythe ailleurs, mais Aerové a atteint une grandeur neutre en carbone. Chaque détail de mon SUV de performance est une leçon magistrale d'ergonomie et d'élégance.",
      ar: "الاستدامة الحقيقية دون التضحية بالفخامة أسطورة وخيال في كل مكان، لكن إيروفي حققت ذلك بامتياز وعظمة خالية تماماً من الانبعاثات. كل زاوية في سيارتي الرياضية تمثل لوحة في التصميم الفاخر.",
      am: "ያለ ምንም ስምምነት ዘላቂነትን ማግኘት በሌላ ቦታ የማይታሰብ ነው፣ ነገር ግን አይሮቬ ፍጹም ከካርቦን-ነፃ የሆነ ታላቅነትን አስመዝግቧል። በእኔ የተበጀ የሽልማት SUV ውስጥ ያለው እያንዳንዱ ዝርዝር ነገር የተራቀቀና በሰው ላይ ያተኮረ ንድፍ ማሳያ ነው።"
    },
    stars: 5,
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop"
  }
];

export const faqs = [
  {
    id: "faq-1",
    question: {
      en: "What defines an Aerové build slot commission, and what is the typical timeline?",
      fr: "Qu'est-ce qu'une réservation de slot Aerové et quel est le délai classique ?",
      ar: "ماذا يعني حجز فتحة تصنيع (build slot) لدى إيروفي، وما هي الفترة الزمنية المتوقعة ؟",
      am: "የአይሮቬ ግንባታ ማስገቢያ ትዕዛዝ ምንነት እና የተለመደው የጊዜ ሰሌዳ ምንድን ነው?"
    },
    answer: {
      en: "To secure absolute exclusivity, we curate exactly 36 vehicle builds annually. From digital CAD blueprints and scale models to leather matching, the curation process takes approximately 4 to 8 months depending on personalization density.",
      fr: "Pour garantir une exclusivité absolue, nous limitons notre production à exactement 36 châssis par an. Des premiers croquis 3D à l'harmonisation des selleries et aux tests d'accélération, le processus de maturation s'étend sur 4 à 8 mois.",
      ar: "لضمان الندرة المطلقة والتميز، نقوم بحياكة وصناعة ٣٦ مركبة فقط سنوياً على مستوى العالم. تمتد فترات التصنيع والتعديل ومطابقة الجلود واختبارات السلامة ومقاومة الهواء من ٤ إلى ٨ أشهر تقريباً بناءً على كثافة التخصيص المطلوبة.",
      am: "ፍጹም ብቸኛነትን ለማረጋገጥ በየዓመቱ በትክክል 36 ተሽከርካሪዎችን ብቻ እናዘጋጃለን። ከዲጂታል CAD ንድፎች ጀምሮ እስከ ቆዳ ማዛመጃ ድረስ ያለው የማዘጋጀት ሂደት እንደ ግለሰባዊ ፍላጎት መጠን ከ 4 እስከ 8 ወራት ይወስዳል።"
    }
  },
  {
    id: "faq-2",
    question: {
      en: "How does the pricing work and is tax / customs registration managed in ETB?",
      fr: "Comment fonctionnent les tarifs et les frais de douane en ETB ?",
      ar: "كيف تعمل أسعار سياراتكم وما إذا كانت الضرائب والجمارك مدفوعة ومسجلة بالبر الإثيوبي (ETB) ؟",
      am: "የዋጋ አወጣጥ እንዴት ይሰራል እና ታክስ / የጉምሩክ ምዝገባ በ Birr (ETB) ነው የሚተዳደረው?"
    },
    answer: {
      en: "All services are quoted in Birr (ETB). Our listed commissions include international customs compliance, secure container handling, and duty clearance managed directly by our Addis Ababa logistics syndicate. Highly transparent and turn-key.",
      fr: "Tous nos services sont libellés en Birr (ETB). Nos tarifs de commande incluent les formalités de grand import, la sécurisation des conteneurs et les frais douaniers pris en charge par notre bureau d'Addis-Abeba.",
      ar: "كافة عروض الأسعار مخصصة ومسجلة بالبر الإثيوبي (ETB). العمولات والأسعار المعلنة لدينا شاملة لكافة الإجراءات الجمركية والاستيراد، والشحن في حاويات آمنة، وضريبة القيمة المضافة التي تسوى تماماً عن طريق ممثلي المكتب والجمارك في أديس أبابا.",
      am: "ሁሉም አገልግሎቶች በኢትዮጵያ ብር (ETB) የተመኑ ናቸው። የተዘረዘሩት ክፍያዎች በአዲስ አበባ የሎጅስቲክስ ቡድናችን የሚተዳደሩ አለምአቀፍ የጉምሩክ ተገዢነት፣ አስተማማኝ የእቃ መያዣ አያያዝ እና የቀረጥ ክሊራንስን ያካትታሉ።"
    }
  },
  {
    id: "faq-3",
    question: {
      en: "What battery safety standards do you utilize in your Hyper-EV powerplants?",
      fr: "Quelles normes de sécurité appliquées sur vos batteries Hyper-EV ?",
      ar: "ما هي معايير السلامة والأمان المستخدمة في محركات بطاريات الهايبر الكهربائي ؟",
      am: "በእርስዎ Hyper-EV የኃይል ማመንጫዎች ውስጥ ምን ዓይነት የባትሪ ደህንነት መስፈርቶችን ይጠቀማሉ?"
    },
    answer: {
      en: "Aerové employs breakthrough solid-state battery technology, completely eliminating flammable liquid electrolytes. Combined with double-wall carbon shielding and custom liquid-gel thermal plates, our cells are certified against thermal runaway in motorsport environments.",
      fr: "Aerové exploite des batteries solides innovantes, supprimant les électrolytes liquides inflammables. Avec un bouclier double enveloppe en carbone et un refroidissement par gel liquide, nos cellules résistent à toute surchauffe thermique.",
      ar: "تتبنى إيروفي تكنولوجيا بطاريات الحالة الصلبة الرائدة التي تمنع تماماً استخدام السوائل والمحاليل القابلة للاشتعال. مع غلاف كربوني مزدوج معزز، ومبرّدات هيدروليكية مخصصة لراحة تامة وأمان في أقسى درجات الحرارة.",
      am: "አይሮቬ ተቀጣጣይ ፈሳሽ ኤሌክትሮላይቶችን ሙሉ በሙሉ የሚያስቀር አዲስ የሶሊድ-ስቴት ባትሪ ቴክኖሎጂን ይጠቀማል። ከድርብ-ግድግዳ የካርበን መከላከያ እና ከፈሳሽ-ጄል የሙቀት ሰሌዳዎች ጋር ተዳምሮ ባትሪዎቻችን እጅግ በጣም አስተማማኝ ናቸው።"
    }
  },
  {
    id: "faq-4",
    question: {
      en: "Can I bring an existing vehicle for the Bespoke Customization services?",
      fr: "Puis-je apporter mon propre véhicule pour des services de personnalisation ?",
      ar: "هل يمكنني إرسال سيارتي الحالية للحصول على خدمات التعديل والتخصيص الفني الخاص للأتيليه ؟",
      am: "ለግል ብጁ አገልግሎቶች ነባር ተሽከርካሪ ማምጣት እችላለሁን?"
    },
    answer: {
      en: "Absolutely. Our Bespoke Customization Studio accepts eligible high-end donor chassis. Our engineers will audit the frame, test structural rigidity, and coordinate an extensive visual blueprinting process to rebuild the vehicle's interior, electronic layers, and skin.",
      fr: "Tout à fait. Notre Atelier accepte les châssis donneurs de prestige éligibles. Nos ingénieurs valident la rigidité, étudient la structure et orchestrent le re-design complet à vos mesures.",
      ar: "بالتأكيد. يستقبل مكتب التخصيص الفني الخاص بنا المركبات والهياكل المؤهلة لهذا المشروع الفريد. يقوم مهندسونا بفحص تماسك ومتانة الهيكل الخارجي، وتقديم مخططات مخصصة لإعادة صياغة الهيكل، المقصورة والمتحكمات الداخلية.",
      am: "በፍጹም። የእኛ ብጁ ስቱዲዮ ብቁ የሆኑ ከፍተኛ ደረጃ ያላቸውን መኪኖች ይቀበላል። መሐንዲሶቻችን ክፈፉን ይመረምራሉ፣ መዋቅራዊ ጥንካሬውን ይፈትሻሉ፣ እንዲሁም የተሽከርካሪውን የውስጥ ክፍል፣ የኤሌክትሮኒክስ ንብርብሮችን እና ውጫዊ አካልን እንደገና ለመገንባት ሰፊ ንድፍ ያዘጋጃሉ።"
    }
  }
];
