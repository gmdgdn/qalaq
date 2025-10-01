# Arabic Translation for Anxiety Aid Tools (أدوات مساعدة القلق)

This document contains ALL the text that needs to be translated from English to Arabic for the complete anxiety toolkit application.

## 1. Navigation & Header (التنقل والرأس)

```json
{
  "navigation": {
    "techniques": "All Techniques → جميع التقنيات",
    "about": "About Anxiety → حول القلق", 
    "resources": "Resources → الموارد",
    "github": "GitHub → جت هب",
    "openMobileMenu": "Open navigation menu → فتح قائمة التنقل",
    "closeMobileMenu": "Close navigation menu → إغلاق قائمة التنقل", 
    "mobileMenuLabel": "Main navigation → التنقل الرئيسي",
    "skipToMain": "Skip to main content → التخطي إلى المحتوى الرئيسي"
  },
  "header": {
    "title": "AnxietyAidTools → أدوات مساعدة القلق",
    "subtitle": "Open source anxiety toolkit → مجموعة أدوات القلق مفتوحة المصدر"
  }
}
```

## 2. Home Page Content (محتوى الصفحة الرئيسية)

```json
{
  "hero": {
    "title": "Anxiety Toolkit → مجموعة أدوات القلق",
    "description": "Free tools to help when you're feeling anxious. These exercises are simple to follow and don't require any special equipment - use them whenever your mind feels too busy or when you need a moment of calm. → أدوات مجانية للمساعدة عندما تشعر بالقلق. هذه التمارين سهلة الاتباع ولا تتطلب أي معدات خاصة - استخدمها عندما يكون عقلك مشغولاً جداً أو عندما تحتاج إلى لحظة من الهدوء."
  }
}
```

## 3. Technique Names & Descriptions (أسماء ووصف التقنيات)

```json
{
  "techniques": {
    "breathing": {
      "name": "2-Minute Breathing → التنفس لمدة دقيقتين",
      "short_description": "Simple breathing exercise that calm your nervous system and reduce anxiety in just minutes → تمرين تنفس بسيط يهدئ جهازك العصبي ويقلل القلق في دقائق معدودة",
      "description": "When anxiety strikes, your breathing becomes shallow and rapid. This technique teaches you simple breathing patterns that activate your body's natural relaxation response. → عندما يضربك القلق، يصبح تنفسك ضحلاً وسريعاً. تعلمك هذه التقنية أنماط تنفس بسيطة تفعل استجابة الاسترخاء الطبيعية في جسمك.",
      "duration": "2-3 min → 2-3 دقائق"
    },
    
    "grounding": {
      "name": "5-4-3-2-1 Grounding → تقنية التأريض 5-4-3-2-1",
      "short_description": "A sensory technique that pulls you out of anxious thoughts by focusing on what's around you right now → تقنية حسية تخرجك من الأفكار القلقة بالتركيز على ما حولك الآن",
      "description": "Grounding technique uses your five senses to anchor you in the present moment... → تقنية التأريض تستخدم حواسك الخمس لتثبيتك في اللحظة الحالية...",
      "duration": "3-5 min → 3-5 دقائق"
    },
    
    "guidedBreathing": {
      "name": "Guided Breathing → التنفس الموجه",
      "short_description": "Step-by-step breathing patterns to slow your heart rate and ease tension → أنماط تنفس خطوة بخطوة لإبطاء معدل ضربات قلبك وتخفيف التوتر",
      "description": "Follow structured breathing exercises designed to regulate your autonomic nervous system... → اتبع تمارين التنفس المنظمة المصممة لتنظيم جهازك العصبي اللاإرادي...",
      "duration": "5-10 min → 5-10 دقائق"
    },
    
    "progressiveMuscleRelaxation": {
      "name": "Progressive Muscle Relaxation → الاسترخاء العضلي التدريجي",
      "short_description": "Release physical tension by systematically tightening and relaxing muscle groups throughout your body → حرر التوتر الجسدي عبر شد واسترخاء مجموعات العضلات في جسمك بشكل منهجي",
      "description": "Anxiety often creates physical tension that you might not even notice... → القلق غالباً ما يخلق توتراً جسدياً قد لا تلاحظه حتى...",
      "duration": "8-12 min → 8-12 دقيقة"
    },
    
    "peacefulVisualization": {
      "name": "Peaceful Visualization → التصور الهادئ",
      "short_description": "Guided mental imagery that transports you to calming environments to reduce stress and worry → صور ذهنية موجهة تنقلك إلى بيئات مهدئة لتقليل التوتر والقلق",
      "description": "Your mind has the power to create vivid, calming experiences through visualization... → عقلك لديه القدرة على خلق تجارب حية ومهدئة من خلال التصور...",
      "duration": "10-12 min → 10-12 دقيقة"
    },
    
    "thoughtLabeling": {
      "name": "Thought Labeling → تصنيف الأفكار",
      "short_description": "A mindfulness technique that helps you recognize anxious thoughts as temporary mental events, not facts → تقنية الذهن الواعي التي تساعدك على التعرف على الأفكار القلقة كأحداث ذهنية مؤقتة وليس حقائق",
      "description": "Anxious thoughts can feel overwhelming when you treat them as absolute truths... → الأفكار القلقة يمكن أن تبدو ساحقة عندما تتعامل معها كحقائق مطلقة...",
      "duration": "5-15 min → 5-15 دقيقة"
    },
    
    "stressReliefBubbles": {
      "name": "Stress Relief Bubbles → فقاقيع تخفيف التوتر",
      "short_description": "Interactive bubble-popping activity that redirects anxious energy into playful, repetitive motion → نشاط تفاعلي لفرقعة الفقاقيع يوجه الطاقة القلقة إلى حركة مرحة ومتكررة",
      "description": "Sometimes the best way to deal with anxiety is through gentle distraction and play... → أحياناً أفضل طريقة للتعامل مع القلق هي من خلال التشتيت اللطيف واللعب...",
      "duration": "2-5 min → 2-5 دقائق"
    },
    
    "soundTherapy": {
      "name": "Sound Therapy → العلاج بالصوت",
      "short_description": "Healing frequencies that promote relaxation and mental clarity → ترددات شافية تعزز الاسترخاء والوضوح الذهني",
      "description": "Specific sound frequencies have been shown to influence brainwave patterns... → ترددات صوتية معينة ثبت أنها تؤثر على أنماط موجات الدماغ...",
      "duration": "5-30 min → 5-30 دقيقة"
    },
    
    "stressBall": {
      "name": "Stress Ball → كرة التوتر",
      "short_description": "Interactive stress ball to squeeze away tension and redirect anxious energy through tactile engagement → كرة توتر تفاعلية للضغط عليها لإزالة التوتر وتوجيه الطاقة القلقة من خلال التفاعل اللمسي",
      "description": "Sometimes physical tension needs a physical release... → أحياناً التوتر الجسدي يحتاج إلى تحرير جسدي...",
      "duration": "1-5 min → 1-5 دقائق"
    }
  }
}
```

## 4. Exercise Interface Terms (مصطلحات واجهة التمارين)

### Breathing Exercise (تمرين التنفس)
```json
{
  "breathing": {
    "benefits": {
      "calm": {
        "title": "Calm → هدوء",
        "description": "Lower heart rate and blood pressure → خفض معدل ضربات القلب وضغط الدم"
      },
      "focus": {
        "title": "Focus → تركيز", 
        "description": "More oxygen to brain for clearer thinking → المزيد من الأكسجين للدماغ لتفكير أوضح"
      },
      "relax": {
        "title": "Relax → استرخاء",
        "description": "Activate natural relaxation response → تفعيل استجابة الاسترخاء الطبيعية"
      }
    },
    "session": {
      "title": "Breathing Session → جلسة التنفس",
      "subtitle": "4:6 Calming Rhythm → إيقاع مهدئ 4:6",
      "elapsed": "elapsed → انقضى",
      "inhaling": "Inhaling → الشهيق",
      "exhaling": "Exhaling → الزفير", 
      "breatheIn": "breathe in → استنشق",
      "breatheOut": "breathe out → ازفر",
      "fourSeconds": "4 seconds → 4 ثوانٍ",
      "sixSeconds": "6 seconds → 6 ثوانٍ",
      "sessionProgress": "Session Progress → تقدم الجلسة",
      "currentBreath": "Current Breath → النفس الحالي",
      "breaths": "breaths → أنفاس"
    },
    "buttons": {
      "begin": "Begin Exercise → ابدأ التمرين",
      "stop": "Stop → توقف",
      "practiceAgain": "Practice Again → تدرب مرة أخرى"
    },
    "completion": {
      "title": "Excellent Work → عمل ممتاز",
      "description": "You've completed {count} breathing cycles in {time}... → لقد أكملت {count} دورة تنفس في {time}...",
      "benefits": {
        "heartRate": "Heart rate lowered → معدل ضربات القلب منخفض",
        "mind": "Mind calmed → العقل هادئ",
        "breathing": "Breathing regulated → التنفس منتظم"
      }
    }
  }
}
```

### Grounding Exercise (تمرين التأريض)
```json
{
  "grounding": {
    "exercise": {
      "title": "5-4-3-2-1 Grounding → تأريض 5-4-3-2-1",
      "beginExercise": "Begin Exercise → ابدأ التمرين",
      "practiceAgain": "Practice Again → تدرب مرة أخرى",
      "ofSteps": "of 5 steps → من 5 خطوات",
      "itemsFound": "items found → عناصر موجودة",
      "found": "found → موجود",
      "greatAwareness": "Great awareness! → وعي رائع!",
      "keepExploring": "Keep exploring... → استمر في الاستكشاف...",
      "back": "Back → رجوع",
      "next": "Next → التالي",
      "complete": "Complete → مكتمل",
      "youAreGrounded": "You Are Grounded → أنت مؤرض",
      "groundedDescription": "By engaging your five senses, you've successfully anchored yourself in the present moment. → من خلال إشراك حواسك الخمس، تمكنت من تثبيت نفسك في اللحظة الحالية بنجاح."
    }
  }
}
```

## 5. About & Resources (حول والموارد)

```json
{
  "about": {
    "title": "Understanding Anxiety → فهم القلق",
    "whatHappens": {
      "title": "What Happens During Anxiety → ما يحدث أثناء القلق",
      "description": "Your body activates the \"fight-or-flight\" response, increasing heart rate, speeding up breathing, and releasing stress hormones like adrenaline... → جسمك يفعل استجابة \"القتال أو الفرار\"، زيادة معدل ضربات القلب، تسريع التنفس، وإطلاق هرمونات التوتر مثل الأدرينالين..."
    },
    "howHelp": {
      "title": "How These Techniques Help → كيف تساعد هذه التقنيات",
      "description": "These evidence-based techniques activate your parasympathetic nervous system... → هذه التقنيات المبنية على الأدلة تفعل جهازك العصبي الباراسمبثاوي..."
    },
    "tips": {
      "title": "Tips for Best Results → نصائح لأفضل النتائج",
      "items": [
        "Find a quiet, comfortable space where you won't be interrupted → اعثر على مكان هادئ ومريح حيث لن تنقطع",
        "Start with shorter techniques (2-5 minutes) if you're feeling very anxious → ابدأ بالتقنيات الأقصر (2-5 دقائق) إذا كنت تشعر بقلق شديد",
        "Practice regularly, even when you're not anxious, to build your skills → تدرب بانتظام، حتى عندما لا تكون قلقاً، لبناء مهاراتك",
        "Be patient with yourself - these techniques get easier with practice → كن صبوراً مع نفسك - هذه التقنيات تصبح أسهل مع الممارسة"
      ]
    }
  }
}
```

## 6. Professional Resources (الموارد المهنية)

```json
{
  "resources": {
    "title": "Additional Resources → موارد إضافية",
    "professional": {
      "title": "When to Seek Professional Help → متى تطلب المساعدة المهنية",
      "description": "If anxiety is significantly impacting your daily life, work, or relationships, consider reaching out to a mental health professional. → إذا كان القلق يؤثر بشكل كبير على حياتك اليومية أو عملك أو علاقاتك، فكر في طلب المساعدة من متخصص الصحة النفسية.",
      "signs": [
        "Anxiety attacks are frequent or severe → نوبات القلق متكررة أو شديدة",
        "You're avoiding important activities → تتجنب الأنشطة المهمة",
        "Physical symptoms persist → الأعراض الجسدية مستمرة", 
        "Sleep or appetite is significantly affected → النوم أو الشهية متأثران بشكل كبير"
      ]
    }
  }
}
```

## 7. Exercise-Specific Terms

### Progressive Muscle Relaxation (الاسترخاء العضلي التدريجي)
```json
{
  "muscleGroups": {
    "rightHand": {
      "name": "Right Hand & Forearm → اليد والساعد الأيمن",
      "tensionCue": [
        "Make a tight fist → اصنع قبضة محكمة",
        "Squeeze hard → اضغط بقوة",
        "Feel the tension in your fingers and forearm → اشعر بالتوتر في أصابعك وساعدك"
      ],
      "relaxationCue": [
        "Open your hand → افتح يدك",
        "Let it go completely limp → دعها ترتخي تماماً",
        "Feel fingers naturally curved and relaxed → اشعر بأصابع منحنية ومسترخية بطبيعتها"
      ]
    }
    // Continue for all muscle groups...
  }
}
```

## 8. Guided Breathing Techniques (تقنيات التنفس الموجه)

```json
{
  "guidedBreathing": {
    "techniques": {
      "boxBreathing": {
        "name": "Box Breathing → تنفس الصندوق",
        "description": "Equal timing for calm focus → توقيت متساوي للتركيز الهادئ",
        "timing": "4-4-4-4",
        "bestFor": "Focus & concentration → التركيز والانتباه"
      },
      "calming": {
        "name": "4-7-8 Technique → تقنية 4-7-8",
        "description": "Extended hold for deep relaxation → حبس مطول للاسترخاء العميق",
        "timing": "4-7-8",
        "bestFor": "Deep relaxation & sleep → الاسترخاء العميق والنوم"
      }
    }
  }
}
```

## 9. Peaceful Visualization Scenes (مشاهد التصور الهادئ)

```json
{
  "peacefulVisualization": {
    "scenes": {
      "mountainPeakSunrise": {
        "name": "Mountain Peak Sunrise → شروق الشمس على قمة الجبل",
        "description": "Standing atop a gentle mountain, watching the sun rise over endless peaks → الوقوف على قمة جبل لطيف، مراقبة شروق الشمس فوق قمم لا نهاية لها",
        "soundscape": "Mountain wind → رياح الجبل",
        "atmosphere": "Cool, crisp air → هواء بارد ومنعش"
      },
      "tranquilForestGrove": {
        "name": "Tranquil Forest Grove → بستان الغابة الهادئ",
        "description": "In a sun-dappled clearing surrounded by ancient, gentle trees → في مقاصة مرقطة بالشمس محاطة بأشجار قديمة ولطيفة",
        "soundscape": "Birdsong & leaves → غناء الطيور والأوراق",
        "atmosphere": "Dappled sunlight → أشعة شمس مرقطة"
      }
    }
  }
}
```

## 10. Meta Information (معلومات التعريف)

```json
{
  "meta": {
    "home": {
      "title": "Open Source Anxiety Toolkit → مجموعة أدوات القلق مفتوحة المصدر",
      "description": "Community-built tools for anxiety relief including breathing techniques, grounding, and muscle relaxation. → أدوات مبنية من المجتمع لتخفيف القلق تشمل تقنيات التنفس والتأريض واسترخاء العضلات."
    },
    "breathing": {
      "title": "2-Minute Breathing Exercise → تمرين التنفس لمدة دقيقتين", 
      "description": "Free guided breathing exercise using 4:6 breathing pattern. Activates parasympathetic nervous system to reduce anxiety and stress naturally. → تمرين تنفس موجه مجاني باستخدام نمط التنفس 4:6. ينشط الجهاز العصبي الباراسمبثاوي لتقليل القلق والتوتر بطبيعية."
    }
  }
}
```

## 11. Error Messages & Navigation (رسائل الخطأ والتنقل)

```json
{
  "error": {
    "page-not-found": "Page Not Found → الصفحة غير موجودة",
    "return": "Return Home → العودة إلى الرئيسية", 
    "message": "The page you're looking for doesn't exist or has been moved. Let's get you back to the anxiety relief tools. → الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى أدوات تخفيف القلق."
  },
  "breadcrumb": {
    "backToHome": "Back to Home → العودة إلى الرئيسية"
  },
  "relatedTechniques": {
    "title": "Try These Next → جرب هذه التالية",
    "description": "Continue your practice with these complementary techniques: → واصل تدربك مع هذه التقنيات التكميلية:"
  }
}
```

## 12. Footer Information (معلومات التذييل)

```json
{
  "footer": {
    "title": "Anxiety Aid Tools → أدوات مساعدة القلق",
    "description": "Free open source tools to help you find calm when you need it most. → أدوات مجانية ومفتوحة المصدر لمساعدتك في العثور على الهدوء عندما تحتاجه أكثر.",
    "disclaimer": "This site provides general anxiety information and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult with a healthcare provider for persistent anxiety. → هذا الموقع يقدم معلومات عامة عن القلق وليس بديلاً للمشورة الطبية المهنية أو التشخيص أو العلاج. استشر دائماً مقدم الرعاية الصحية للقلق المستمر.",
    "contribute": {
      "title": "Contribute → ساهم",
      "github": "GitHub → جت هب",
      "discussions": "Discussions → المناقشات"
    }
  }
}
```

---

## Translation Notes for Arabic (ملاحظات الترجمة للعربية):

1. **Right-to-Left (RTL)**: Arabic reads from right to left, so the UI will need to be adjusted
2. **Cultural Sensitivity**: Mental health concepts may need cultural adaptation 
3. **Technical Terms**: Some modern terms like "GitHub" are often kept in English
4. **Formal vs. Informal**: The translations above use a mix - adjust based on target audience
5. **Religious Considerations**: Consider Islamic concepts of peace, calm, and mindfulness
6. **Regional Dialects**: These are Modern Standard Arabic - may need adjustment for Gulf Arabic

## Recommended Next Steps:

1. Review translations with native Arabic speakers
2. Test RTL layout implementation
3. Consider cultural adaptation of mental health concepts
4. Add Arabic language to Nuxt i18n configuration
5. Update component layouts for RTL support