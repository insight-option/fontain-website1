import type { Service } from "@/lib/services";

/**
 * Services added after the first ten. Same shape, shown on the services page, in the sitemap and in the contact form.
 * Field work (shoots, print, fabrication, staffing) is run by us and carried out with production partners, and the copy says so.
 */
export const extraServices: Service[] = [
  // ───────────────────────── Marketing & Growth ─────────────────────────
  {
    slug: "campaign-strategy",
    group: "marketing",
    icon: "campaign",
    accent: ["#F59E0B", "#1D7CF2"],
    title: { en: "Campaign Strategy & Creative Concepts", ar: "استراتيجية الحملات والأفكار الإبداعية" },
    short: {
      en: "One idea people remember, planned across every channel.",
      ar: "فكرة واحدة يتذكرها الناس، مخططة على كل القنوات.",
    },
    description: {
      en: "A launch, a new market or a seasonal push starts with an idea people remember. We study the audience and the local culture, write the concept and the messages in Arabic and English, design the key visual, and plan the content and the channels around it.",
      ar: "إطلاق منتج أو دخول سوق جديد أو حملة موسمية يبدأ بفكرة يتذكرها الناس. ندرس الجمهور والثقافة المحلية، نكتب الفكرة والرسائل بالعربية والإنجليزية، نصمم التصميم الرئيسي، ونخطط المحتوى والقنوات حولها.",
    },
    features: {
      en: [
        "Audience and local-market research",
        "Creative concept, campaign name and tagline",
        "Messaging in Arabic and English",
        "Key visual with post, story and print adaptations",
        "Content calendar and channel plan",
        "Launch playbook, online and offline",
      ],
      ar: [
        "بحث الجمهور والسوق المحلي",
        "الفكرة الإبداعية واسم الحملة وشعارها اللفظي",
        "الرسائل بالعربية والإنجليزية",
        "التصميم الرئيسي وتكييفه للمنشور والستوري والمطبوعات",
        "تقويم المحتوى وخطة القنوات",
        "دليل الإطلاق، رقمياً وميدانياً",
      ],
    },
    steps: [
      { title: { en: "Insight", ar: "الفهم" }, text: { en: "We learn who we are talking to and what already matters to them.", ar: "نعرف من نخاطب وما الذي يهمه أصلاً." } },
      { title: { en: "Idea", ar: "الفكرة" }, text: { en: "One concept, its messages and its key visual, ready to approve.", ar: "فكرة واحدة برسائلها وتصميمها الرئيسي، جاهزة للاعتماد." } },
      { title: { en: "Rollout plan", ar: "خطة التنفيذ" }, text: { en: "Week-by-week content, channels and what we measure.", ar: "محتوى أسبوعاً بأسبوع، والقنوات، وما الذي نقيسه." } },
    ],
    idealFor: {
      en: ["Product and market launches", "Ramadan, National Day and seasonal campaigns", "Brands entering Qatar or the wider region"],
      ar: ["إطلاق المنتجات ودخول الأسواق", "حملات رمضان واليوم الوطني والمواسم", "العلامات التي تدخل قطر أو المنطقة"],
    },
    tools: ["Meta Business Suite", "Google Trends", "DataReportal", "Figma"],
  },
  {
    slug: "influencer-marketing",
    group: "marketing",
    icon: "influencer",
    accent: ["#E0245E", "#F59E0B"],
    title: { en: "Influencer Marketing", ar: "التسويق عبر المؤثرين" },
    short: {
      en: "The right creators, clear briefs and results you can measure.",
      ar: "المؤثرون المناسبون، وتوجيه واضح، ونتائج تُقاس.",
    },
    description: {
      en: "We shortlist creators whose audience matches yours, check their numbers, negotiate and contract on your behalf, write the brief and review the content before it goes live. Then we report what each collaboration delivered.",
      ar: "نرشّح المؤثرين الذين يطابق جمهورهم جمهورك، نتحقق من أرقامهم، نفاوض ونتعاقد بالنيابة عنك، نكتب التوجيه ونراجع المحتوى قبل نشره. ثم نقدم تقريراً بما حققه كل تعاون.",
    },
    features: {
      en: [
        "Creator research and shortlists with audience data",
        "Negotiation, contracts and ad-disclosure compliance",
        "Creative briefs and content review",
        "Visit, shoot and posting schedule",
        "Paid amplification of creator content",
        "Reporting on reach, engagement and sales",
      ],
      ar: [
        "بحث المؤثرين وقوائم ترشيح مع بيانات الجمهور",
        "التفاوض والعقود والالتزام بالإفصاح عن الإعلان",
        "التوجيه الإبداعي ومراجعة المحتوى",
        "جدول الزيارات والتصوير والنشر",
        "ترويج مدفوع لمحتوى المؤثرين",
        "تقارير الوصول والتفاعل والمبيعات",
      ],
    },
    steps: [
      { title: { en: "Shortlist", ar: "الترشيح" }, text: { en: "Creators that fit your audience, budget and tone.", ar: "مؤثرون يناسبون جمهورك وميزانيتك وأسلوبك." } },
      { title: { en: "Brief & manage", ar: "التوجيه والإدارة" }, text: { en: "One brief, agreed deliverables and content approved before posting.", ar: "توجيه واحد، ومخرجات متفق عليها، ومحتوى معتمد قبل النشر." } },
      { title: { en: "Report", ar: "التقرير" }, text: { en: "What each creator delivered, with the numbers.", ar: "ما حققه كل مؤثر، بالأرقام." } },
    ],
    idealFor: {
      en: ["Restaurants, cafés and beauty", "Openings, launches and events", "Online stores building trust"],
      ar: ["المطاعم والمقاهي وقطاع التجميل", "الافتتاحات والإطلاقات والفعاليات", "المتاجر الإلكترونية التي تبني الثقة"],
    },
    tools: ["Instagram", "TikTok", "Snapchat", "YouTube", "Meta Partnership Ads"],
  },
  {
    slug: "media-relations-pr",
    group: "marketing",
    icon: "press",
    accent: ["#0B1D33", "#087A71"],
    title: { en: "Media Relations & Press Releases", ar: "العلاقات الإعلامية والبيانات الصحفية" },
    short: {
      en: "Your news written properly and sent to the right outlets.",
      ar: "أخبارك مكتوبة بإتقان وتصل إلى المنابر المناسبة.",
    },
    description: {
      en: "We write your press releases in Arabic and English, prepare the media kit, and pitch the story to newspapers, news sites and broadcasters. After that we follow the coverage and send you the report.",
      ar: "نكتب بياناتك الصحفية بالعربية والإنجليزية، نجهّز الملف الإعلامي، ونعرض الخبر على الصحف والمواقع الإخبارية والقنوات. ثم نتابع التغطية ونرسل لك التقرير.",
    },
    features: {
      en: [
        "Press releases in Arabic and English",
        "Media kits, fact sheets and spokesperson notes",
        "Pitching to newspapers, news sites and broadcast",
        "Press invitations and media handling at events",
        "Coverage monitoring and reports",
        "Company profiles and announcements",
      ],
      ar: [
        "بيانات صحفية بالعربية والإنجليزية",
        "ملفات إعلامية وأوراق حقائق ونقاط للمتحدث الرسمي",
        "التواصل مع الصحف والمواقع الإخبارية والقنوات",
        "دعوات الإعلاميين واستقبالهم في الفعاليات",
        "رصد التغطية وتقاريرها",
        "ملفات تعريف الشركة والإعلانات الرسمية",
      ],
    },
    steps: [
      { title: { en: "Story", ar: "الخبر" }, text: { en: "We find the angle an editor would run and write it.", ar: "نجد الزاوية التي ينشرها المحرر ونكتبها." } },
      { title: { en: "Outreach", ar: "التواصل" }, text: { en: "The release and the kit go to the right desks.", ar: "يصل البيان والملف إلى الأقسام المناسبة." } },
      { title: { en: "Coverage report", ar: "تقرير التغطية" }, text: { en: "Every published piece, collected in one report.", ar: "كل ما نُشر، مجموعاً في تقرير واحد." } },
    ],
    idealFor: {
      en: ["Company launches and openings", "Partnerships, awards and milestones", "Events and exhibitions"],
      ar: ["إطلاق الشركات والافتتاحات", "الشراكات والجوائز والإنجازات", "الفعاليات والمعارض"],
    },
    tools: ["Media lists", "Media kits", "Google Alerts", "Coverage reports"],
  },

  // ───────────────────────── Creative & Content ─────────────────────────
  {
    slug: "motion-graphics",
    group: "creative",
    icon: "motion",
    accent: ["#1D7CF2", "#00B8A9"],
    title: { en: "Motion Graphics & Animation", ar: "الموشن جرافيك والأنيميشن" },
    short: {
      en: "Explainers, animated ads and logo stings that make ideas move.",
      ar: "فيديوهات شرح وإعلانات متحركة وافتتاحيات شعار تجعل الفكرة تتحرك.",
    },
    description: {
      en: "Some messages are easier to show than to film. We turn products, apps and numbers into clean animation in 2D and 3D, with Arabic and English typography, sound design and voice-over, sized for every platform.",
      ar: "بعض الرسائل شرحها بالحركة أسهل من تصويرها. نحوّل المنتجات والتطبيقات والأرقام إلى أنيميشن نظيف ثنائي وثلاثي الأبعاد، بخطوط عربية وإنجليزية ومؤثرات صوتية وتعليق صوتي، وبمقاسات كل منصة.",
    },
    features: {
      en: [
        "2D and 3D motion graphics",
        "App and website explainers with real screens",
        "Animated ads for social and screens",
        "Logo animation and brand stings",
        "Kinetic typography in Arabic and English",
        "Sound design, music and voice-over",
      ],
      ar: [
        "موشن جرافيك ثنائي وثلاثي الأبعاد",
        "شرح التطبيقات والمواقع بشاشاتها الحقيقية",
        "إعلانات متحركة للسوشال والشاشات",
        "تحريك الشعار وافتتاحيات العلامة",
        "نصوص متحركة بالعربية والإنجليزية",
        "مؤثرات صوتية وموسيقى وتعليق صوتي",
      ],
    },
    steps: [
      { title: { en: "Script & style frames", ar: "السكربت ولقطات الأسلوب" }, text: { en: "You see the words and the look before anything moves.", ar: "ترى الكلام والشكل قبل أن يتحرك أي شيء." } },
      { title: { en: "Animatic", ar: "المسودة المتحركة" }, text: { en: "A rough cut on the voice and the music to lock the timing.", ar: "نسخة أولية على الصوت والموسيقى لتثبيت التوقيت." } },
      { title: { en: "Animation & sound", ar: "التحريك والصوت" }, text: { en: "Final animation, mix and exports for each platform.", ar: "التحريك النهائي والمكساج والتصدير لكل منصة." } },
    ],
    idealFor: {
      en: ["Apps and software that need explaining", "Launches and offers with a short life", "Brands that want one animated look"],
      ar: ["التطبيقات والبرمجيات التي تحتاج شرحاً", "الإطلاقات والعروض قصيرة المدة", "العلامات التي تريد أسلوباً متحركاً موحداً"],
    },
    tools: ["Remotion", "Three.js", "DaVinci Resolve", "ElevenLabs"],
  },
  {
    slug: "photography",
    group: "creative",
    icon: "camera",
    accent: ["#0B1D33", "#F59E0B"],
    title: { en: "Photography", ar: "التصوير الفوتوغرافي" },
    short: {
      en: "Product, food, place and team photos shot for your brand.",
      ar: "صور للمنتجات والأطباق والمكان والفريق، مصوّرة لعلامتك.",
    },
    description: {
      en: "Good photos are the base of every design and ad. Our creative team plans the shoot and directs it on set with professional photographers from our production network, then we retouch and deliver a library sized for web, social and print.",
      ar: "الصور الجيدة أساس كل تصميم وإعلان. يخطط فريقنا الإبداعي جلسة التصوير ويديرها في الموقع مع مصوّرين محترفين من شبكة شركائنا في الإنتاج، ثم نعالج الصور ونسلّمك مكتبة جاهزة للموقع والسوشال والطباعة.",
    },
    features: {
      en: [
        "Product and packshot photography",
        "Food and menu photography",
        "Interiors, branches and finished projects",
        "Team portraits and corporate headshots",
        "Event coverage",
        "Retouching and a ready-to-use image library",
      ],
      ar: [
        "تصوير المنتجات والعبوات",
        "تصوير الأطباق وقوائم الطعام",
        "تصوير الديكورات والفروع والمشاريع المنجزة",
        "صور الفريق والصور الرسمية للإدارة",
        "تغطية الفعاليات",
        "معالجة الصور ومكتبة جاهزة للاستخدام",
      ],
    },
    steps: [
      { title: { en: "Shot list", ar: "قائمة اللقطات" }, text: { en: "Every photo you need, agreed before the day.", ar: "كل صورة تحتاجها، متفق عليها قبل يوم التصوير." } },
      { title: { en: "Shoot day", ar: "يوم التصوير" }, text: { en: "Lighting, styling and direction on location or in studio.", ar: "إضاءة وتنسيق وإدارة في موقعك أو في الاستوديو." } },
      { title: { en: "Retouch & deliver", ar: "المعالجة والتسليم" }, text: { en: "Edited photos in the sizes each channel needs.", ar: "صور معالجة بالمقاسات التي تحتاجها كل قناة." } },
    ],
    idealFor: {
      en: ["Restaurants, cafés and retail", "Real estate, contracting and interiors", "Companies refreshing their website or profile"],
      ar: ["المطاعم والمقاهي ومحلات التجزئة", "العقارات والمقاولات والديكور", "الشركات التي تجدد موقعها أو ملفها التعريفي"],
    },
    tools: ["Full-frame cameras", "Studio lighting", "Adobe Lightroom", "Adobe Photoshop"],
  },
  {
    slug: "videography-editing",
    group: "creative",
    icon: "film",
    accent: ["#E0245E", "#0B1D33"],
    title: { en: "Videography & Editing", ar: "تصوير الفيديو والمونتاج" },
    short: {
      en: "Shoots, reels and edits, from the first frame to the final cut.",
      ar: "تصوير وريلز ومونتاج، من أول لقطة إلى النسخة النهائية.",
    },
    description: {
      en: "We plan the shoot, film with a professional crew from our production network, and edit in-house: stabilised, colour-graded, captioned word by word and mixed to platform loudness. Already have footage? We turn it into ads and reels.",
      ar: "نخطط التصوير وننفذه مع طاقم محترف من شبكة شركائنا في الإنتاج، ثم نتولى المونتاج داخلياً: تثبيت اللقطات، وتصحيح الألوان، وكتابة على الشاشة تطابق الكلام كلمة بكلمة، ومكساج بمستوى صوت المنصات. لديك لقطات جاهزة؟ نحوّلها إلى إعلانات وريلز.",
    },
    features: {
      en: [
        "Commercials, reels and brand films",
        "Interviews, testimonials and podcasts",
        "Event and project coverage",
        "Editing of footage you already have",
        "Colour grading, sound mix and captions",
        "Versions for every platform: 9:16, 1:1 and 16:9",
      ],
      ar: [
        "إعلانات وريلز وأفلام تعريفية",
        "مقابلات وشهادات عملاء وبودكاست",
        "تغطية الفعاليات والمشاريع",
        "مونتاج اللقطات المتوفرة لديك",
        "تصحيح الألوان ومكساج الصوت والكتابة على الشاشة",
        "نسخ لكل منصة: 9:16 و1:1 و16:9",
      ],
    },
    steps: [
      { title: { en: "Pre-production", ar: "التحضير" }, text: { en: "Idea, script, shot list and schedule.", ar: "الفكرة والسكربت وقائمة اللقطات والجدول." } },
      { title: { en: "Shoot", ar: "التصوير" }, text: { en: "Crew, cameras, lighting and sound on location.", ar: "طاقم وكاميرات وإضاءة وصوت في الموقع." } },
      { title: { en: "Post-production", ar: "المونتاج" }, text: { en: "Edit, grade, captions, mix and your revisions.", ar: "مونتاج وألوان وكتابة ومكساج، ثم تعديلاتك." } },
    ],
    idealFor: {
      en: ["Businesses with a place or a product worth showing", "Owners who want to speak to camera", "Teams with raw footage and no editor"],
      ar: ["الأعمال التي لديها مكان أو منتج يستحق العرض", "أصحاب الأعمال الذين يريدون الحديث أمام الكاميرا", "الفرق التي لديها لقطات خام وبلا مونتير"],
    },
    tools: ["DaVinci Resolve", "Remotion", "Whisper", "CapCut"],
  },
  {
    slug: "voice-over",
    group: "creative",
    icon: "mic",
    accent: ["#087A71", "#00D4FF"],
    title: { en: "Voice-over & Audio", ar: "التعليق الصوتي والصوتيات" },
    short: {
      en: "Arabic and English voices, studio talent or AI, mixed and ready.",
      ar: "أصوات عربية وإنجليزية، بمعلّقين في الاستوديو أو بالذكاء الاصطناعي، بمكساج جاهز.",
    },
    description: {
      en: "The right voice changes how an ad lands. We cast and record voice talent in Qatari and Gulf dialects, Modern Standard Arabic and English with partner studios, and produce AI voice-over when speed matters. Every track is cleaned, mixed with music and delivered at platform loudness.",
      ar: "الصوت المناسب يغيّر وقع الإعلان. نختار المعلّقين ونسجل معهم باللهجة القطرية والخليجية وبالعربية الفصحى والإنجليزية في استوديوهات شريكة، وننتج تعليقاً صوتياً بالذكاء الاصطناعي حين تكون السرعة أهم. كل تسجيل يُنظَّف ويُدمج مع الموسيقى ويُسلَّم بمستوى صوت المنصات.",
    },
    features: {
      en: [
        "Studio voice-over in Qatari and Gulf dialects",
        "Modern Standard Arabic and English narration",
        "AI voice-over in Arabic and English",
        "Casting with voice samples to choose from",
        "Music licensing and sound effects",
        "Mixing and mastering to platform standards",
      ],
      ar: [
        "تعليق صوتي في الاستوديو باللهجة القطرية والخليجية",
        "تعليق بالعربية الفصحى وبالإنجليزية",
        "تعليق صوتي بالذكاء الاصطناعي بالعربية والإنجليزية",
        "اختيار المعلّق من عينات صوتية",
        "ترخيص الموسيقى والمؤثرات الصوتية",
        "مكساج وماسترينغ بمعايير المنصات",
      ],
    },
    steps: [
      { title: { en: "Cast", ar: "الاختيار" }, text: { en: "You hear samples and pick the voice.", ar: "تسمع العينات وتختار الصوت." } },
      { title: { en: "Record", ar: "التسجيل" }, text: { en: "Directed session, with pronunciation checked line by line.", ar: "جلسة بإدارتنا، مع مراجعة النطق سطراً بسطر." } },
      { title: { en: "Mix", ar: "المكساج" }, text: { en: "Voice, music and effects balanced and delivered.", ar: "موازنة الصوت والموسيقى والمؤثرات ثم التسليم." } },
    ],
    idealFor: {
      en: ["TV, radio and social ads", "Explainers, courses and IVR messages", "Brands that want one recognisable voice"],
      ar: ["إعلانات التلفزيون والإذاعة والسوشال", "فيديوهات الشرح والدورات ورسائل الرد الآلي", "العلامات التي تريد صوتاً واحداً معروفاً"],
    },
    tools: ["ElevenLabs", "Partner recording studios", "DaVinci Resolve Fairlight", "Whisper"],
  },
  {
    slug: "script-storyboard",
    group: "creative",
    icon: "script",
    accent: ["#15375C", "#00B8A9"],
    title: { en: "Script Writing & Storyboards", ar: "كتابة السكربت والستوري بورد" },
    short: {
      en: "Ideas, scripts and frame-by-frame boards before the camera rolls.",
      ar: "أفكار وسكربتات وستوري بورد لقطة بلقطة قبل أن تدور الكاميرا.",
    },
    description: {
      en: "A video is decided on paper. We write the idea, the script and the on-screen text in Arabic and English, then draw the storyboard and build an animatic, so you approve the timing and the message before production money is spent.",
      ar: "الفيديو يُحسم على الورق. نكتب الفكرة والسكربت والنص الظاهر على الشاشة بالعربية والإنجليزية، ثم نرسم الستوري بورد ونبني مسودة متحركة، لتعتمد التوقيت والرسالة قبل صرف ميزانية الإنتاج.",
    },
    features: {
      en: [
        "Creative concept and key message",
        "Ad scripts in Gulf Arabic, Modern Standard Arabic and English",
        "Voice-over and caption copy",
        "Shot list and storyboard frames",
        "Animatic with timing and music",
        "Cut-downs for 6, 15 and 30 seconds",
      ],
      ar: [
        "الفكرة الإبداعية والرسالة الأساسية",
        "سكربتات إعلانية بالخليجية والفصحى والإنجليزية",
        "نص التعليق الصوتي والكتابة على الشاشة",
        "قائمة اللقطات ولوحات الستوري بورد",
        "مسودة متحركة بالتوقيت والموسيقى",
        "نسخ مختصرة لـ 6 و15 و30 ثانية",
      ],
    },
    steps: [
      { title: { en: "Brief", ar: "الملخص" }, text: { en: "Audience, offer and the one thing the viewer should do.", ar: "الجمهور والعرض والشيء الوحيد المطلوب من المشاهد." } },
      { title: { en: "Script", ar: "السكربت" }, text: { en: "Words written to be heard, timed to the second.", ar: "كلام مكتوب ليُسمع، وموقّت بالثانية." } },
      { title: { en: "Board", ar: "اللوحات" }, text: { en: "Each shot drawn, with what is said and shown.", ar: "كل لقطة مرسومة، مع ما يُقال وما يظهر." } },
    ],
    idealFor: {
      en: ["Brands planning a TV or social campaign", "Teams that shoot in-house and need a plan", "Launch films and explainers"],
      ar: ["العلامات التي تخطط لحملة تلفزيونية أو رقمية", "الفرق التي تصوّر داخلياً وتحتاج خطة", "أفلام الإطلاق وفيديوهات الشرح"],
    },
    tools: ["Figma", "Google Docs", "Remotion"],
  },

  // ───────────────────────── Events & Activations ─────────────────────────
  {
    slug: "event-booth-branding",
    group: "events",
    icon: "booth",
    accent: ["#087A71", "#F59E0B"],
    title: { en: "Exhibition Booths & Event Branding", ar: "أجنحة المعارض وهوية الفعاليات" },
    short: {
      en: "Booths, stages and signage: designed, built and installed.",
      ar: "أجنحة ومنصات ولوحات: تصميم وتنفيذ وتركيب.",
    },
    description: {
      en: "We design the booth and every branded surface around it: backdrops, stage, signage, giveaways and screen content. Fabrication and installation are carried out by vetted production partners under our management, so you deal with one team from the first sketch to the last day of the show.",
      ar: "نصمم الجناح وكل سطح يحمل علامتك حوله: الخلفيات والمنصة واللوحات والهدايا ومحتوى الشاشات. يتولى التصنيع والتركيب شركاء إنتاج معتمدون وبإدارتنا، فتتعامل مع فريق واحد من أول رسمة إلى آخر يوم في المعرض.",
    },
    features: {
      en: [
        "Booth concept and 3D design",
        "Fabrication, printing and installation management",
        "Stage, backdrop and photo-wall design",
        "Wayfinding, roll-ups and signage",
        "Screen content and event videos",
        "Branded giveaways and uniforms",
      ],
      ar: [
        "فكرة الجناح وتصميمه ثلاثي الأبعاد",
        "إدارة التصنيع والطباعة والتركيب",
        "تصميم المنصة والخلفية وجدار التصوير",
        "اللوحات الإرشادية والرول أب واللافتات",
        "محتوى الشاشات وفيديوهات الفعالية",
        "هدايا وأزياء تحمل العلامة",
      ],
    },
    steps: [
      { title: { en: "Design", ar: "التصميم" }, text: { en: "Layout and 3D views for you and the organiser to approve.", ar: "المخطط والمناظير ثلاثية الأبعاد لاعتمادك واعتماد المنظّم." } },
      { title: { en: "Build", ar: "التنفيذ" }, text: { en: "Production with our partners, checked before delivery.", ar: "التصنيع مع شركائنا، مع الفحص قبل التسليم." } },
      { title: { en: "On site", ar: "في الموقع" }, text: { en: "Installation, handover and dismantling.", ar: "التركيب والتسليم ثم الفك." } },
    ],
    idealFor: {
      en: ["Exhibitions and trade shows", "Openings and corporate events", "Mall and outdoor pop-ups"],
      ar: ["المعارض التجارية", "الافتتاحات وفعاليات الشركات", "الأكشاك المؤقتة في المولات والأماكن المفتوحة"],
    },
    tools: ["3D booth visualisation", "Large-format print", "Carpentry and CNC partners", "LED screens"],
  },
  {
    slug: "vehicle-branding",
    group: "events",
    icon: "vehicle",
    accent: ["#1D7CF2", "#087A71"],
    title: { en: "Vehicle Branding", ar: "تلبيس وتغليف المركبات" },
    short: {
      en: "Cars, vans and whole fleets wrapped in your brand.",
      ar: "سيارات وفانات وأساطيل كاملة بهوية علامتك.",
    },
    description: {
      en: "Every vehicle on the road is a moving billboard. We design the wrap on the exact model template and show it to you as a mock-up. Printing and installation are done by specialist wrap workshops under our management.",
      ar: "كل مركبة على الطريق لوحة إعلانية متحركة. نصمم التلبيس على قالب الموديل نفسه ونعرضه عليك في نموذج قبل الطباعة. تتولى الطباعة والتركيب ورش تلبيس متخصصة وبإدارتنا.",
    },
    features: {
      en: [
        "Wrap design on the exact vehicle template",
        "Full wraps, half wraps and decals",
        "Realistic mock-ups before printing",
        "Print and installation management",
        "Fleet roll-out with one consistent design",
        "Removal and re-branding",
      ],
      ar: [
        "تصميم التلبيس على قالب المركبة نفسها",
        "تلبيس كامل أو جزئي وملصقات",
        "نماذج واقعية قبل الطباعة",
        "إدارة الطباعة والتركيب",
        "تعميم التصميم على الأسطول بشكل موحد",
        "الإزالة وإعادة التلبيس",
      ],
    },
    steps: [
      { title: { en: "Template & design", ar: "القالب والتصميم" }, text: { en: "Artwork built on your vehicle model, every side.", ar: "تصميم مبني على موديل مركبتك، من كل الجهات." } },
      { title: { en: "Mock-up approval", ar: "اعتماد النموذج" }, text: { en: "You see the vehicle dressed before anything is printed.", ar: "ترى المركبة بتصميمها قبل طباعة أي شيء." } },
      { title: { en: "Print & install", ar: "الطباعة والتركيب" }, text: { en: "Workshop booking, installation and a final check.", ar: "حجز الورشة والتركيب والفحص النهائي." } },
    ],
    idealFor: {
      en: ["Delivery and logistics fleets", "Contracting and maintenance companies", "Food trucks and mobile services"],
      ar: ["أساطيل التوصيل والخدمات اللوجستية", "شركات المقاولات والصيانة", "عربات الطعام والخدمات المتنقلة"],
    },
    tools: ["Vehicle templates", "Vector artwork", "Cast vinyl and lamination", "Partner wrap workshops"],
  },
  {
    slug: "event-staffing",
    group: "events",
    icon: "staff",
    accent: ["#15375C", "#E0245E"],
    title: { en: "Event Staffing: Hosts, Promoters & Marshals", ar: "طاقم الفعاليات: مضيفون ومروّجون ومنظّمون" },
    short: {
      en: "Briefed, uniformed teams for your event.",
      ar: "فرق ملمّة بعلامتك وبزيّ موحّد لفعاليتك.",
    },
    description: {
      en: "The people at your stand are your brand for the day. Through our staffing partners we provide hosts and hostesses, promoters and crowd marshals. We brief them on your product and messages, dress them in your uniform and supervise them on site.",
      ar: "الواقفون في جناحك هم علامتك في ذلك اليوم. نوفّر عبر شركائنا مضيفين ومضيفات ومروّجين ومنظّمي حشود. نعرّفهم بمنتجك ورسائلك، ونجهزهم بزيّك الموحّد، ونشرف عليهم في الموقع.",
    },
    features: {
      en: [
        "Hosts and hostesses, Arabic and English speaking",
        "Promoters and brand ambassadors",
        "Crowd marshals and ushers",
        "Product and message briefing",
        "Uniforms and appearance guidelines",
        "On-site supervisor and daily report",
      ],
      ar: [
        "مضيفون ومضيفات يتحدثون العربية والإنجليزية",
        "مروّجون وسفراء للعلامة",
        "منظّمو حشود ومرشدون",
        "تعريف بالمنتج والرسائل",
        "الزيّ الموحّد وإرشادات المظهر",
        "مشرف في الموقع وتقرير يومي",
      ],
    },
    steps: [
      { title: { en: "Requirements", ar: "المتطلبات" }, text: { en: "Numbers, languages, shifts and dress code.", ar: "الأعداد واللغات والمناوبات والزيّ." } },
      { title: { en: "Briefing", ar: "التعريف" }, text: { en: "The team learns the product and what to say.", ar: "يتعرف الفريق على المنتج وعلى ما يقوله." } },
      { title: { en: "Event days", ar: "أيام الفعالية" }, text: { en: "Supervised shifts and a report at the end of each day.", ar: "مناوبات بإشراف وتقرير في نهاية كل يوم." } },
    ],
    idealFor: {
      en: ["Exhibitions and conferences", "Store openings and mall activations", "Sampling and roadshows"],
      ar: ["المعارض والمؤتمرات", "افتتاح المتاجر وتفعيلات المولات", "حملات العينات والجولات الترويجية"],
    },
    tools: ["Staffing partners", "Briefing packs", "Shift schedules", "Daily reports"],
  },
  {
    slug: "brand-activations",
    group: "events",
    icon: "activation",
    accent: ["#F59E0B", "#00B8A9"],
    title: { en: "Brand Activations & Games", ar: "التفعيلات الميدانية والألعاب" },
    short: {
      en: "Experiences people stop for, photograph and share.",
      ar: "تجارب يتوقف الناس عندها، يصوّرونها ويشاركونها.",
    },
    description: {
      en: "An activation gives people something to do with your brand. We design the idea, the game and the prizes, produce the set-up with our partners, staff it, and capture content and leads while it runs.",
      ar: "التفعيل يمنح الناس شيئاً يفعلونه مع علامتك. نصمم الفكرة واللعبة والجوائز، ننفذ التجهيزات مع شركائنا، نوفر الطاقم، ونلتقط المحتوى وبيانات المهتمين أثناء التشغيل.",
    },
    features: {
      en: [
        "Activation concept and visitor journey",
        "Physical and digital games: spin, quiz and touch screens",
        "Sampling, pop-ups and roadshows",
        "Lead capture linked to WhatsApp and CRM",
        "Prizes, giveaways and logistics",
        "Photo and video coverage for social",
      ],
      ar: [
        "فكرة التفعيل ورحلة الزائر",
        "ألعاب ميدانية ورقمية: عجلة ومسابقة وشاشات لمس",
        "توزيع العينات والأكشاك المؤقتة والجولات",
        "تسجيل المهتمين وربطه بواتساب ونظام العملاء",
        "الجوائز والهدايا والترتيبات اللوجستية",
        "تغطية بالصور والفيديو للسوشال",
      ],
    },
    steps: [
      { title: { en: "Concept", ar: "الفكرة" }, text: { en: "The idea, the mechanics and what the visitor leaves with.", ar: "الفكرة وطريقة اللعب وما يخرج به الزائر." } },
      { title: { en: "Production", ar: "التجهيز" }, text: { en: "Set-up, games and prizes prepared and tested.", ar: "تجهيز الموقع والألعاب والجوائز واختبارها." } },
      { title: { en: "Live & report", ar: "التشغيل والتقرير" }, text: { en: "We run it, then report visitors, leads and content.", ar: "نشغّله، ثم نقدم تقرير الزوار والمهتمين والمحتوى." } },
    ],
    idealFor: {
      en: ["Malls, events and exhibitions", "Product launches and seasonal campaigns", "Brands that want leads, not only footfall"],
      ar: ["المولات والفعاليات والمعارض", "إطلاق المنتجات والحملات الموسمية", "العلامات التي تريد عملاء محتملين لا مجرد زوار"],
    },
    tools: ["Touch-screen and web games", "QR lead capture", "WhatsApp Business", "CRM integration"],
  },
];
