# PowerShell script to create all Arabic locale files

# Define locale codes and their respective translations
$locales = @{
    "ar" = @{
        name = "Modern Standard Arabic"
        navigation = @"
{
  "navigation": {"techniques": "جميع التقنيات", "about": "عن القلق", "resources": "المصادر", "github": "GitHub", "openMobileMenu": "فتح قائمة التنقل", "closeMobileMenu": "إغلاق قائمة التنقل", "mobileMenuLabel": "التنقل الرئيسي", "skipToMain": "التخطي إلى المحتوى الرئيسي"},
  "header": {"title": "أدوات مساعدة القلق", "subtitle": "مجموعة أدوات القلق مفتوحة المصدر"},
  "hero": {"title": "مجموعة أدوات القلق", "description": "أدوات مجانية للمساعدة عندما تشعر بالقلق. هذه التمارين سهلة الاتباع ولا تتطلب أي معدات خاصة - استخدمها عندما يكون عقلك مشغولاً جداً أو عندما تحتاج إلى لحظة من الهدوء."},
  "breadcrumb": {"backToHome": "العودة إلى الرئيسية"},
  "relatedTechniques": {"title": "جرب هذه تالياً", "description": "واصل ممارستك مع هذه التقنيات التكميلية:"},
  "error": {"page-not-found": "الصفحة غير موجودة", "return": "العودة إلى الرئيسية", "message": "الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نرجعك إلى أدوات تخفيف القلق."}
}
"@
    }
    "ar-EG" = @{
        name = "Egyptian"
        navigation = @"
{
  "navigation": {"techniques": "كل التقنيات", "about": "عن القلق", "resources": "مصادر مساعدة", "github": "GitHub", "openMobileMenu": "افتح القايمة", "closeMobileMenu": "اقفل القايمة", "mobileMenuLabel": "القايمة الرئيسية", "skipToMain": "روح للمحتوى الأساسي"},
  "header": {"title": "أدوات مساعدة القلق", "subtitle": "مجموعة أدوات مفتوحة المصدر للقلق"},
  "hero": {"title": "أدوات للقلق", "description": "أدوات ببلاش تساعدك لما تحس بقلق. التمارين دي سهلة ومش محتاجة أي حاجة مخصوصة - استخدمها لما تحس إن دماغك زحمة أو لما تكون محتاج لحظة هدوء."},
  "breadcrumb": {"backToHome": "ارجع للرئيسية"},
  "relatedTechniques": {"title": "جرّب دول بعد كده", "description": "كمّل تمرينك مع التقنيات التكميلية دي:"},
  "error": {"page-not-found": "الصفحة مش موجودة", "return": "ارجع للرئيسية", "message": "الصفحة اللي بتدور عليها مش موجودة أو اتنقلت. يلا نرجعك لأدوات تخفيف القلق."}
}
"@
    }
    "ar-SY" = @{
        name = "Levantine"
        navigation = @"
{
  "navigation": {"techniques": "كل التقنيات", "about": "عن القلق", "resources": "المصادر", "github": "GitHub", "openMobileMenu": "افتح القائمة", "closeMobileMenu": "سكّر القائمة", "mobileMenuLabel": "القائمة الرئيسية", "skipToMain": "روح عالمحتوى الرئيسي"},
  "header": {"title": "أدوات مساعدة القلق", "subtitle": "مجموعة أدوات للقلق مفتوحة المصدر"},
  "hero": {"title": "صندوق أدوات القلق", "description": "أدوات مجانية بتساعدك لما تحس بقلق. هيدا التمارين سهلة وما بدها أي شي خصوصي - استعملها لما يكون راسك مشغول أو لما تكون بحاجة للحظة رواق."},
  "breadcrumb": {"backToHome": "ارجع للرئيسية"},
  "relatedTechniques": {"title": "جرّب هدول بعدين", "description": "كمّل تمرينك مع هي التقنيات التكميلية:"},
  "error": {"page-not-found": "الصفحة مو موجودة", "return": "ارجع للرئيسية", "message": "الصفحة اللي عم تدور عليها مو موجودة أو انتقلت. خلينا نرجعك لأدوات تخفيف القلق."}
}
"@
    }
    "ar-MA" = @{
        name = "Maghrebi"
        navigation = @"
{
  "navigation": {"techniques": "كاع التقنيات", "about": "على القلق", "resources": "المصادر", "github": "GitHub", "openMobileMenu": "حل الموني", "closeMobileMenu": "سد الموني", "mobileMenuLabel": "القائمة الرئيسية", "skipToMain": "دوز للمحتوى الرئيسي"},
  "header": {"title": "أدوات مساعدة القلق", "subtitle": "مجموعة أدوات ديال القلق مفتوحة المصدر"},
  "hero": {"title": "صندوق أدوات القلق", "description": "أدوات فابور باش تعاونك فاش كتحس بالقلق. هاد التمارين ساهلين وما كيطلبوا حتى شي حاجة سبيسيال - استعملهم فاش يكون عقلك عامر بزاف أولا فاش تحتاج شوية ديال الهدوء."},
  "breadcrumb": {"backToHome": "رجع للرئيسية"},
  "relatedTechniques": {"title": "جرّب هادو من بعد", "description": "كمّل التمرين ديالك مع هاد التقنيات التكميلية:"},
  "error": {"page-not-found": "الصفحة ماكيناش", "return": "رجع للرئيسية", "message": "الصفحة اللي كتقلب عليها ماكيناش أو تبدلات بلاصتها. أجي نرجعوك لأدوات تخفيف القلق."}
}
"@
    }
}

Write-Host "Creating Arabic locale files..." -ForegroundColor Green

foreach ($locale in $locales.Keys) {
    $basePath = "C:\Users\khorm\Desktop\anxietykit\i18n\locales\$locale"
    
    Write-Host "Processing $($locales[$locale].name) ($locale)..." -ForegroundColor Yellow
    
    # Create navigation.json
    $locales[$locale].navigation | Out-File -FilePath "$basePath\navigation.json" -Encoding UTF8
    
    Write-Host "  ✓ Created navigation.json" -ForegroundColor Gray
}

Write-Host "`n✅ All navigation files created!" -ForegroundColor Green
Write-Host "Next: Create pages.json, meta.json, and exercises.json for each locale" -ForegroundColor Cyan
