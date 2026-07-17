(function(){
  'use strict';

  function addPack(lang,prefix,pack){
    Object.keys(pack).forEach(key=>{ TRANSLATIONS[lang][prefix+'.'+key]=pack[key]; });
  }
  Object.assign(TRANSLATIONS.ru,{
    'overview.desc':'20 расчётных и аналитических инструментов по финансам, маркетингу, персоналу, стратегии и контролю — плюс практические рабочие доски и справочник понятий.',
    'overview.countFinance':'12 инструментов','overview.countMarketing':'6 инструментов','overview.countControl':'7 инструментов','visual.sections':'разделов',
    'nav.adPerformance':'Эффективность рекламы','nav.abTest':'A/B-тестирование','nav.workingCapital':'Оборотный капитал и CCC','nav.risk':'Реестр и карта рисков',
    'approved.title':'Новые одобренные инструменты','approved.desc':'Все четыре модуля собраны здесь для быстрого доступа.',
    'card.ad_performance.title':'Эффективность рекламы','card.ad_performance.desc':'CTR, CPC, CPM, CPL, CPA, ROAS, ROMI и MER в одном отчёте.',
    'card.ab_test.title':'A/B-тестирование','card.ab_test.desc':'Значимость результата, доверительный интервал и требуемый размер выборки.',
    'card.working_capital.title':'Оборотный капитал и CCC','card.working_capital.desc':'DSO, DIO, DPO и денежный цикл: сколько дней деньги связаны в операциях.',
    'card.risk.title':'Реестр и карта рисков','card.risk.desc':'Вероятность, влияние, EMV, остаточный риск, владелец и план реагирования.'
  });
  Object.assign(TRANSLATIONS.en,{
    'overview.desc':'20 calculation and analysis tools for finance, marketing, people, strategy and control—plus practical work boards and a management glossary.',
    'overview.countFinance':'12 tools','overview.countMarketing':'6 tools','overview.countControl':'7 tools',
    'nav.adPerformance':'Advertising performance','nav.abTest':'A/B testing','nav.workingCapital':'Working capital and CCC','nav.risk':'Risk register and heatmap',
    'approved.title':'New approved tools','approved.desc':'All four modules are collected here for quick access.',
    'card.ad_performance.title':'Advertising performance','card.ad_performance.desc':'CTR, CPC, CPM, CPL, CPA, ROAS, ROMI and MER in one report.',
    'card.ab_test.title':'A/B testing','card.ab_test.desc':'Statistical significance, confidence interval and required sample size.',
    'card.working_capital.title':'Working capital and CCC','card.working_capital.desc':'DSO, DIO, DPO and the cash conversion cycle: how long cash is tied up in operations.',
    'card.risk.title':'Risk register and heatmap','card.risk.desc':'Probability, impact, EMV, residual risk, owner and response plan.'
  });
  Object.assign(TRANSLATIONS.de,{
    'overview.desc':'20 Rechen- und Analysewerkzeuge für Finanzen, Marketing, Personal, Strategie und Kontrolle – ergänzt um praktische Arbeitsboards und ein Management-Glossar.',
    'overview.countFinance':'12 Werkzeuge','overview.countMarketing':'6 Werkzeuge','overview.countControl':'7 Werkzeuge',
    'nav.adPerformance':'Werbeleistung','nav.abTest':'A/B-Tests','nav.workingCapital':'Working Capital und CCC','nav.risk':'Risikoregister und Heatmap',
    'approved.title':'Neue freigegebene Werkzeuge','approved.desc':'Alle vier Module sind hier für den schnellen Zugriff zusammengefasst.',
    'card.ad_performance.title':'Werbeleistung','card.ad_performance.desc':'CTR, CPC, CPM, CPL, CPA, ROAS, ROMI und MER in einem Bericht.',
    'card.ab_test.title':'A/B-Tests','card.ab_test.desc':'Signifikanz, Konfidenzintervall und erforderliche Stichprobengröße.',
    'card.working_capital.title':'Working Capital und CCC','card.working_capital.desc':'DSO, DIO, DPO und Kapitalbindungsdauer: wie lange Geld im Betrieb gebunden ist.',
    'card.risk.title':'Risikoregister und Heatmap','card.risk.desc':'Wahrscheinlichkeit, Auswirkung, EMV, Restrisiko, Verantwortliche und Maßnahmen.'
  });
  Object.assign(TRANSLATIONS.fa,{
    'overview.desc':'۲۰ ابزار محاسباتی و تحلیلی برای مالی، بازاریابی، منابع انسانی، راهبرد و کنترل، همراه با تابلوهای کاری کاربردی و واژه‌نامه مدیریت.',
    'overview.countFinance':'۱۲ ابزار','overview.countMarketing':'۶ ابزار','overview.countControl':'۷ ابزار',
    'nav.adPerformance':'عملکرد تبلیغات','nav.abTest':'آزمون A/B','nav.workingCapital':'سرمایه در گردش و CCC','nav.risk':'ثبت و نقشه ریسک',
    'approved.title':'ابزارهای جدید تأییدشده','approved.desc':'هر چهار ماژول برای دسترسی سریع در این بخش قرار گرفته‌اند.',
    'card.ad_performance.title':'عملکرد تبلیغات','card.ad_performance.desc':'CTR، CPC، CPM، CPL، CPA، ROAS، ROMI و MER در یک گزارش.',
    'card.ab_test.title':'آزمون A/B','card.ab_test.desc':'معناداری آماری، فاصله اطمینان و حجم نمونه موردنیاز.',
    'card.working_capital.title':'سرمایه در گردش و CCC','card.working_capital.desc':'DSO، DIO، DPO و چرخه تبدیل وجه نقد؛ مدت زمان درگیر بودن پول در عملیات.',
    'card.risk.title':'ثبت و نقشه ریسک','card.risk.desc':'احتمال، اثر، EMV، ریسک باقیمانده، مالک و برنامه واکنش.'
  });

  addPack('ru','ad',{
    eyebrow:'A01 — Performance-маркетинг',title:'Эффективность рекламных кампаний',desc:'Оцените весь путь от показа до выручки и сравнивайте каналы по стоимости результата, а не только по кликам.',
    impressions:'Показы',clicks:'Клики',spend:'Расходы на рекламу',leads:'Лиды',conversions:'Продажи / конверсии',revenue:'Выручка, связанная с рекламой',totalRevenue:'Общая выручка компании',margin:'Валовая маржа, %',
    formulaCtr:'Клики / Показы',formulaCpc:'Расходы / Клики',formulaCpm:'Расходы / Показы × 1000',formulaCpl:'Расходы / Лиды',formulaCpa:'Расходы / Продажи',formulaRoas:'Рекламная выручка / Расходы',formulaRomi:'(Валовая прибыль − Расходы) / Расходы',formulaMer:'Общая выручка / Расходы',
    note:'ROAS показывает рекламную выручку на единицу расходов. ROMI учитывает валовую маржу и лучше отвечает на вопрос, окупилась ли реклама.',chartTitle:'Стоимость результата по этапам'
  });
  addPack('en','ad',{
    eyebrow:'A01 — Performance marketing',title:'Advertising campaign performance',desc:'Evaluate the full path from impression to revenue and compare channels by the cost of results, not clicks alone.',
    impressions:'Impressions',clicks:'Clicks',spend:'Advertising spend',leads:'Leads',conversions:'Sales / conversions',revenue:'Revenue attributed to advertising',totalRevenue:'Total company revenue',margin:'Gross margin, %',
    formulaCtr:'Clicks / Impressions',formulaCpc:'Spend / Clicks',formulaCpm:'Spend / Impressions × 1,000',formulaCpl:'Spend / Leads',formulaCpa:'Spend / Sales',formulaRoas:'Attributed revenue / Spend',formulaRomi:'(Gross profit − Spend) / Spend',formulaMer:'Total revenue / Spend',
    note:'ROAS shows attributed revenue per unit of ad spend. ROMI includes gross margin and better answers whether advertising paid off.',chartTitle:'Cost per result by funnel stage'
  });
  addPack('de','ad',{
    eyebrow:'A01 — Performance-Marketing',title:'Leistung von Werbekampagnen',desc:'Bewerten Sie den gesamten Weg von der Impression bis zum Umsatz und vergleichen Sie Kanäle anhand der Ergebniskosten, nicht nur anhand der Klicks.',
    impressions:'Impressionen',clicks:'Klicks',spend:'Werbeausgaben',leads:'Leads',conversions:'Verkäufe / Conversions',revenue:'Der Werbung zugeordneter Umsatz',totalRevenue:'Gesamtumsatz des Unternehmens',margin:'Bruttomarge, %',
    formulaCtr:'Klicks / Impressionen',formulaCpc:'Ausgaben / Klicks',formulaCpm:'Ausgaben / Impressionen × 1.000',formulaCpl:'Ausgaben / Leads',formulaCpa:'Ausgaben / Verkäufe',formulaRoas:'Zugeordneter Umsatz / Ausgaben',formulaRomi:'(Bruttogewinn − Ausgaben) / Ausgaben',formulaMer:'Gesamtumsatz / Ausgaben',
    note:'ROAS zeigt den zugeordneten Umsatz je Werbeeinheit. ROMI berücksichtigt die Bruttomarge und zeigt besser, ob sich Werbung gerechnet hat.',chartTitle:'Ergebniskosten je Funnel-Stufe'
  });
  addPack('fa','ad',{
    eyebrow:'A01 — بازاریابی عملکردی',title:'عملکرد کمپین‌های تبلیغاتی',desc:'مسیر کامل از نمایش تا درآمد را بسنجید و کانال‌ها را بر اساس هزینه نتیجه، نه فقط کلیک، مقایسه کنید.',
    impressions:'نمایش‌ها',clicks:'کلیک‌ها',spend:'هزینه تبلیغات',leads:'سرنخ‌ها',conversions:'فروش / تبدیل',revenue:'درآمد منتسب به تبلیغات',totalRevenue:'کل درآمد شرکت',margin:'حاشیه سود ناخالص، ٪',
    formulaCtr:'کلیک / نمایش',formulaCpc:'هزینه / کلیک',formulaCpm:'هزینه / نمایش × ۱۰۰۰',formulaCpl:'هزینه / سرنخ',formulaCpa:'هزینه / فروش',formulaRoas:'درآمد منتسب / هزینه',formulaRomi:'(سود ناخالص − هزینه) / هزینه',formulaMer:'کل درآمد / هزینه',
    note:'ROAS درآمد منتسب به ازای هر واحد هزینه تبلیغات را نشان می‌دهد. ROMI حاشیه سود ناخالص را هم در نظر می‌گیرد و بازگشت واقعی تبلیغ را بهتر می‌سنجد.',chartTitle:'هزینه نتیجه در مراحل قیف'
  });

  addPack('ru','ab',{
    eyebrow:'A02 — Эксперименты',title:'A/B-тест и размер выборки',desc:'Проверьте, является ли разница между вариантами статистически значимой, и заранее рассчитайте объём выборки.',observedTitle:'Результаты эксперимента',
    visitorsA:'Посетители — контроль A',conversionsA:'Конверсии — контроль A',visitorsB:'Посетители — вариант B',conversionsB:'Конверсии — вариант B',confidence:'Уровень доверия',rateA:'Конверсия A',rateB:'Конверсия B',uplift:'Относительный прирост',interval:'Интервал разницы',
    planTitle:'Планирование выборки',baseline:'Базовая конверсия, %',mde:'Минимальный эффект, п.п.',power:'Статистическая мощность',samplePerVariant:'Требуется на вариант',people:'посетителей',note:'Статистическая значимость не гарантирует бизнес-ценность: дополнительно оцените размер эффекта, стоимость внедрения и длительность теста.',chartTitle:'Конверсия вариантов',
    pp:'п.п.',invalid:'Проверьте данные: посетителей должно быть больше нуля, а конверсий — не больше посетителей.',variantWins:'Вариант B статистически значимо лучше контроля A.',controlWins:'Контроль A статистически значимо лучше варианта B.',noDifference:'Статистически значимая разница пока не подтверждена.',diffLabel:'Абсолютная разница',twoSided:'Двусторонняя проверка',sampleFormula:'Нормальное приближение для двух долей',controlA:'Контроль A',variantB:'Вариант B'
  });
  addPack('en','ab',{
    eyebrow:'A02 — Experiments',title:'A/B test and sample size',desc:'Check whether the difference between variants is statistically significant and calculate the required sample in advance.',observedTitle:'Experiment results',
    visitorsA:'Visitors — control A',conversionsA:'Conversions — control A',visitorsB:'Visitors — variant B',conversionsB:'Conversions — variant B',confidence:'Confidence level',rateA:'Conversion A',rateB:'Conversion B',uplift:'Relative uplift',interval:'Difference interval',
    planTitle:'Sample planning',baseline:'Baseline conversion, %',mde:'Minimum effect, pp',power:'Statistical power',samplePerVariant:'Required per variant',people:'visitors',note:'Statistical significance does not guarantee business value: also assess effect size, implementation cost and test duration.',chartTitle:'Variant conversion rates',
    pp:'pp',invalid:'Check the data: visitors must be above zero and conversions cannot exceed visitors.',variantWins:'Variant B is statistically significantly better than control A.',controlWins:'Control A is statistically significantly better than variant B.',noDifference:'A statistically significant difference has not yet been demonstrated.',diffLabel:'Absolute difference',twoSided:'Two-sided test',sampleFormula:'Normal approximation for two proportions',controlA:'Control A',variantB:'Variant B'
  });
  addPack('de','ab',{
    eyebrow:'A02 — Experimente',title:'A/B-Test und Stichprobengröße',desc:'Prüfen Sie, ob der Unterschied zwischen Varianten statistisch signifikant ist, und berechnen Sie die erforderliche Stichprobe im Voraus.',observedTitle:'Testergebnisse',
    visitorsA:'Besucher — Kontrolle A',conversionsA:'Conversions — Kontrolle A',visitorsB:'Besucher — Variante B',conversionsB:'Conversions — Variante B',confidence:'Konfidenzniveau',rateA:'Conversion A',rateB:'Conversion B',uplift:'Relativer Uplift',interval:'Differenzintervall',
    planTitle:'Stichprobenplanung',baseline:'Basis-Conversion, %',mde:'Minimaler Effekt, Prozentpunkte',power:'Teststärke',samplePerVariant:'Erforderlich je Variante',people:'Besucher',note:'Statistische Signifikanz garantiert keinen Geschäftswert. Bewerten Sie zusätzlich Effektgröße, Umsetzungskosten und Testdauer.',chartTitle:'Conversion der Varianten',
    pp:'Pp.',invalid:'Daten prüfen: Die Besucherzahl muss größer als null sein und Conversions dürfen Besucher nicht übersteigen.',variantWins:'Variante B ist statistisch signifikant besser als Kontrolle A.',controlWins:'Kontrolle A ist statistisch signifikant besser als Variante B.',noDifference:'Ein statistisch signifikanter Unterschied ist noch nicht nachgewiesen.',diffLabel:'Absolute Differenz',twoSided:'Zweiseitiger Test',sampleFormula:'Normalapproximation für zwei Anteile',controlA:'Kontrolle A',variantB:'Variante B'
  });
  addPack('fa','ab',{
    eyebrow:'A02 — آزمایش‌ها',title:'آزمون A/B و حجم نمونه',desc:'بررسی کنید آیا تفاوت دو نسخه از نظر آماری معنادار است و حجم نمونه لازم را از پیش محاسبه کنید.',observedTitle:'نتایج آزمایش',
    visitorsA:'بازدیدکنندگان — کنترل A',conversionsA:'تبدیل‌ها — کنترل A',visitorsB:'بازدیدکنندگان — نسخه B',conversionsB:'تبدیل‌ها — نسخه B',confidence:'سطح اطمینان',rateA:'نرخ تبدیل A',rateB:'نرخ تبدیل B',uplift:'رشد نسبی',interval:'فاصله تفاوت',
    planTitle:'برنامه‌ریزی نمونه',baseline:'نرخ تبدیل پایه، ٪',mde:'حداقل اثر، واحد درصد',power:'توان آماری',samplePerVariant:'تعداد لازم برای هر نسخه',people:'بازدیدکننده',note:'معناداری آماری به‌تنهایی ارزش تجاری را تضمین نمی‌کند؛ اندازه اثر، هزینه اجرا و مدت آزمون را نیز بررسی کنید.',chartTitle:'نرخ تبدیل نسخه‌ها',
    pp:'واحد درصد',invalid:'داده‌ها را بررسی کنید: تعداد بازدیدکننده باید بیش از صفر باشد و تبدیل‌ها نباید از بازدیدکنندگان بیشتر باشند.',variantWins:'نسخه B به‌طور معناداری بهتر از کنترل A است.',controlWins:'کنترل A به‌طور معناداری بهتر از نسخه B است.',noDifference:'هنوز تفاوت معنادار آماری تأیید نشده است.',diffLabel:'تفاوت مطلق',twoSided:'آزمون دوطرفه',sampleFormula:'تقریب نرمال برای دو نسبت',controlA:'کنترل A',variantB:'نسخه B'
  });

  addPack('ru','wc',{
    eyebrow:'A05 — Финансовая эффективность',title:'Оборотный капитал и денежный цикл',desc:'Рассчитайте ликвидный запас бизнеса и срок, на который деньги заморожены в дебиторской задолженности и запасах.',currentAssets:'Оборотные активы',currentLiab:'Краткосрочные обязательства',arStart:'Дебиторская задолженность — начало',arEnd:'Дебиторская задолженность — конец',revenue:'Выручка за период',invStart:'Запасы — начало',invEnd:'Запасы — конец',cogs:'Себестоимость продаж',apStart:'Кредиторская задолженность — начало',apEnd:'Кредиторская задолженность — конец',days:'Дней в периоде',workingCapital:'Оборотный капитал',formulaCapital:'Активы − Обязательства',currentRatio:'Текущая ликвидность',dsoLabel:'Дни дебиторской задолженности',dioLabel:'Дни хранения запасов',dpoLabel:'Дни оплаты поставщикам',operatingCycle:'Операционный цикл',note:'Чем короче CCC, тем быстрее вложенные в операции деньги возвращаются на счёт. DPO рассчитан по себестоимости как приближение, если сумма закупок неизвестна.',chartTitle:'Структура денежного цикла',dayUnit:'дн.',formulaDso:'Средняя дебиторская задолженность / Выручка в день',formulaDio:'Средние запасы / Себестоимость в день',formulaDpo:'Средняя кредиторская задолженность / Себестоимость в день'
  });
  addPack('en','wc',{
    eyebrow:'A05 — Financial efficiency',title:'Working capital and cash conversion cycle',desc:'Calculate the business liquidity buffer and how long cash remains tied up in receivables and inventory.',currentAssets:'Current assets',currentLiab:'Current liabilities',arStart:'Accounts receivable — opening',arEnd:'Accounts receivable — closing',revenue:'Revenue for the period',invStart:'Inventory — opening',invEnd:'Inventory — closing',cogs:'Cost of goods sold',apStart:'Accounts payable — opening',apEnd:'Accounts payable — closing',days:'Days in period',workingCapital:'Working capital',formulaCapital:'Assets − Liabilities',currentRatio:'Current ratio',dsoLabel:'Days sales outstanding',dioLabel:'Days inventory outstanding',dpoLabel:'Days payable outstanding',operatingCycle:'Operating cycle',note:'A shorter CCC means cash invested in operations returns sooner. DPO uses cost of goods sold as an approximation when purchases are unavailable.',chartTitle:'Cash conversion cycle structure',dayUnit:'days',formulaDso:'Average receivables / Revenue per day',formulaDio:'Average inventory / COGS per day',formulaDpo:'Average payables / COGS per day'
  });
  addPack('de','wc',{
    eyebrow:'A05 — Finanzielle Effizienz',title:'Working Capital und Kapitalbindungsdauer',desc:'Berechnen Sie den Liquiditätspuffer und wie lange Geld in Forderungen und Vorräten gebunden bleibt.',currentAssets:'Umlaufvermögen',currentLiab:'Kurzfristige Verbindlichkeiten',arStart:'Forderungen — Anfang',arEnd:'Forderungen — Ende',revenue:'Umsatz im Zeitraum',invStart:'Vorräte — Anfang',invEnd:'Vorräte — Ende',cogs:'Umsatzkosten',apStart:'Lieferverbindlichkeiten — Anfang',apEnd:'Lieferverbindlichkeiten — Ende',days:'Tage im Zeitraum',workingCapital:'Working Capital',formulaCapital:'Umlaufvermögen − Verbindlichkeiten',currentRatio:'Liquiditätsgrad',dsoLabel:'Debitorenlaufzeit',dioLabel:'Lagerdauer',dpoLabel:'Kreditorenlaufzeit',operatingCycle:'Operativer Zyklus',note:'Je kürzer der CCC, desto schneller fließt das im Betrieb gebundene Geld zurück. DPO wird näherungsweise mit den Umsatzkosten berechnet, wenn Einkaufswerte fehlen.',chartTitle:'Struktur der Kapitalbindungsdauer',dayUnit:'Tage',formulaDso:'Durchschnittliche Forderungen / Tagesumsatz',formulaDio:'Durchschnittlicher Bestand / Umsatzkosten pro Tag',formulaDpo:'Durchschnittliche Verbindlichkeiten / Umsatzkosten pro Tag'
  });
  addPack('fa','wc',{
    eyebrow:'A05 — کارایی مالی',title:'سرمایه در گردش و چرخه تبدیل وجه نقد',desc:'ذخیره نقدینگی کسب‌وکار و مدت درگیر بودن پول در مطالبات و موجودی را محاسبه کنید.',currentAssets:'دارایی‌های جاری',currentLiab:'بدهی‌های جاری',arStart:'حساب‌های دریافتنی — ابتدای دوره',arEnd:'حساب‌های دریافتنی — پایان دوره',revenue:'درآمد دوره',invStart:'موجودی — ابتدای دوره',invEnd:'موجودی — پایان دوره',cogs:'بهای تمام‌شده فروش',apStart:'حساب‌های پرداختنی — ابتدای دوره',apEnd:'حساب‌های پرداختنی — پایان دوره',days:'روزهای دوره',workingCapital:'سرمایه در گردش',formulaCapital:'دارایی جاری − بدهی جاری',currentRatio:'نسبت جاری',dsoLabel:'روزهای وصول مطالبات',dioLabel:'روزهای نگهداری موجودی',dpoLabel:'روزهای پرداخت به تأمین‌کننده',operatingCycle:'چرخه عملیاتی',note:'هرچه CCC کوتاه‌تر باشد، پول درگیر در عملیات سریع‌تر بازمی‌گردد. وقتی مبلغ خرید در دسترس نیست، DPO به‌طور تقریبی با بهای تمام‌شده محاسبه می‌شود.',chartTitle:'ساختار چرخه تبدیل وجه نقد',dayUnit:'روز',formulaDso:'میانگین مطالبات / درآمد روزانه',formulaDio:'میانگین موجودی / بهای تمام‌شده روزانه',formulaDpo:'میانگین پرداختنی / بهای تمام‌شده روزانه'
  });

  addPack('ru','risk',{
    eyebrow:'A08 — Риск-менеджмент',title:'Реестр и карта рисков',desc:'Зафиксируйте ключевые угрозы, назначьте владельцев и сравните ожидаемый ущерб до и после мер контроля.',total:'Всего рисков',highCount:'Высоких и критических',totalEmv:'Суммарный EMV',residualEmv:'Остаточный EMV',note:'Оценка = уровень вероятности × влияние. EMV показывает ожидаемый денежный ущерб, а остаточный EMV учитывает эффективность действующих мер контроля.',heatmapTitle:'Карта рисков 5 × 5',colRisk:'Риск',colProb:'Вероятность, %',colImpact:'Влияние, 1–5',colFinancial:'Финансовый ущерб',colScore:'Оценка',colControl:'Контроль, %',colResidual:'Остаточный EMV',colOwner:'Владелец',colResponse:'Реагирование',add:'Добавить риск',delete:'Удалить риск','level.low':'Низкий','level.medium':'Средний','level.high':'Высокий','level.critical':'Критический',defaultFx:'Резкое изменение валютного курса',defaultSupply:'Срыв поставок ключевого поставщика',defaultIt:'Недоступность ИТ-систем',ownerFinance:'Финансы',ownerOperations:'Операции',ownerIt:'ИТ',responseHedge:'Лимиты и валютное хеджирование',responseSupplier:'Резервный поставщик и страховой запас',responseBackup:'Резервирование и план восстановления',newRisk:'Новый риск'
  });
  addPack('en','risk',{
    eyebrow:'A08 — Risk management',title:'Risk register and heatmap',desc:'Record the main threats, assign owners and compare expected loss before and after controls.',total:'Total risks',highCount:'High and critical',totalEmv:'Total EMV',residualEmv:'Residual EMV',note:'Score = probability band × impact. EMV is expected monetary loss; residual EMV also accounts for the effectiveness of current controls.',heatmapTitle:'5 × 5 risk heatmap',colRisk:'Risk',colProb:'Probability, %',colImpact:'Impact, 1–5',colFinancial:'Financial loss',colScore:'Score',colControl:'Control, %',colResidual:'Residual EMV',colOwner:'Owner',colResponse:'Response',add:'Add risk',delete:'Delete risk','level.low':'Low','level.medium':'Medium','level.high':'High','level.critical':'Critical',defaultFx:'Sharp exchange-rate movement',defaultSupply:'Key supplier disruption',defaultIt:'IT systems unavailable',ownerFinance:'Finance',ownerOperations:'Operations',ownerIt:'IT',responseHedge:'Limits and currency hedging',responseSupplier:'Backup supplier and safety stock',responseBackup:'Redundancy and recovery plan',newRisk:'New risk'
  });
  addPack('de','risk',{
    eyebrow:'A08 — Risikomanagement',title:'Risikoregister und Heatmap',desc:'Erfassen Sie wesentliche Gefahren, benennen Sie Verantwortliche und vergleichen Sie den erwarteten Schaden vor und nach Kontrollen.',total:'Risiken gesamt',highCount:'Hoch und kritisch',totalEmv:'Gesamter EMV',residualEmv:'Verbleibender EMV',note:'Bewertung = Wahrscheinlichkeitsstufe × Auswirkung. EMV ist der erwartete finanzielle Schaden; der verbleibende EMV berücksichtigt die Wirksamkeit bestehender Kontrollen.',heatmapTitle:'5 × 5 Risiko-Heatmap',colRisk:'Risiko',colProb:'Wahrscheinlichkeit, %',colImpact:'Auswirkung, 1–5',colFinancial:'Finanzieller Schaden',colScore:'Bewertung',colControl:'Kontrolle, %',colResidual:'Verbleibender EMV',colOwner:'Verantwortlich',colResponse:'Maßnahme',add:'Risiko hinzufügen',delete:'Risiko löschen','level.low':'Niedrig','level.medium':'Mittel','level.high':'Hoch','level.critical':'Kritisch',defaultFx:'Starke Wechselkursänderung',defaultSupply:'Ausfall eines Hauptlieferanten',defaultIt:'Ausfall der IT-Systeme',ownerFinance:'Finanzen',ownerOperations:'Betrieb',ownerIt:'IT',responseHedge:'Limite und Währungsabsicherung',responseSupplier:'Ersatzlieferant und Sicherheitsbestand',responseBackup:'Redundanz und Wiederanlaufplan',newRisk:'Neues Risiko'
  });
  addPack('fa','risk',{
    eyebrow:'A08 — مدیریت ریسک',title:'ثبت و نقشه ریسک',desc:'تهدیدهای اصلی را ثبت کنید، مالک تعیین کنید و زیان مورد انتظار را پیش و پس از کنترل‌ها مقایسه کنید.',total:'کل ریسک‌ها',highCount:'زیاد و بحرانی',totalEmv:'مجموع EMV',residualEmv:'EMV باقیمانده',note:'امتیاز = سطح احتمال × شدت اثر. EMV زیان پولی مورد انتظار است و EMV باقیمانده اثربخشی کنترل‌های فعلی را نیز لحاظ می‌کند.',heatmapTitle:'نقشه ریسک ۵ × ۵',colRisk:'ریسک',colProb:'احتمال، ٪',colImpact:'اثر، ۱ تا ۵',colFinancial:'زیان مالی',colScore:'امتیاز',colControl:'کنترل، ٪',colResidual:'EMV باقیمانده',colOwner:'مالک',colResponse:'واکنش',add:'افزودن ریسک',delete:'حذف ریسک','level.low':'کم','level.medium':'متوسط','level.high':'زیاد','level.critical':'بحرانی',defaultFx:'تغییر شدید نرخ ارز',defaultSupply:'اختلال تأمین‌کننده اصلی',defaultIt:'از دسترس خارج شدن سامانه‌های فناوری',ownerFinance:'مالی',ownerOperations:'عملیات',ownerIt:'فناوری اطلاعات',responseHedge:'تعیین سقف و پوشش ریسک ارزی',responseSupplier:'تأمین‌کننده جایگزین و ذخیره اطمینان',responseBackup:'افزونگی و برنامه بازیابی',newRisk:'ریسک جدید'
  });

  GLOSSARY.push(
    {group:'18 · Эффективность рекламы',name:'ROAS и ROMI',formula:'ROAS = Выручка от рекламы / Расходы; ROMI = (Валовая прибыль − Расходы) / Расходы',desc:'ROAS измеряет выручку на единицу рекламных расходов. ROMI учитывает валовую маржу и показывает, создала ли кампания прибыль после рекламных затрат. CTR, CPC, CPM, CPL и CPA помогают найти проблемный этап воронки, а MER связывает все расходы на рекламу с общей выручкой.'},
    {group:'19 · A/B-тестирование',name:'Статистическая значимость A/B-теста',formula:'z = (pB − pA) / SE',desc:'Показывает, насколько вероятно, что наблюдаемая разница конверсий возникла случайно. Решение следует принимать вместе с доверительным интервалом, размером эффекта, мощностью теста и заранее рассчитанной выборкой.'},
    {group:'20 · Оборотный капитал',name:'Денежный цикл (CCC)',formula:'CCC = DSO + DIO − DPO',desc:'Количество дней от оплаты ресурсов до получения денег от клиентов. DSO — срок сбора дебиторской задолженности, DIO — хранение запасов, DPO — отсрочка оплаты поставщикам. Более короткий CCC обычно означает меньшую потребность в финансировании.'},
    {group:'21 · Управление рисками',name:'Оценка риска и EMV',formula:'Оценка = Вероятность × Влияние; EMV = P × Финансовый ущерб',desc:'Оценка риска помогает расставить приоритеты на карте вероятность–влияние. EMV переводит угрозу в ожидаемый денежный ущерб, а остаточный EMV показывает риск после действующих мер контроля.'}
  );
  Object.assign(GLOSSARY_GROUPS.en,{'18 · Эффективность рекламы':'18 · Advertising performance','19 · A/B-тестирование':'19 · A/B testing','20 · Оборотный капитал':'20 · Working capital','21 · Управление рисками':'21 · Risk management'});
  Object.assign(GLOSSARY_GROUPS.de,{'18 · Эффективность рекламы':'18 · Werbeleistung','19 · A/B-тестирование':'19 · A/B-Tests','20 · Оборотный капитал':'20 · Working Capital','21 · Управление рисками':'21 · Risikomanagement'});
  Object.assign(GLOSSARY_GROUPS.fa,{'18 · Эффективность рекламы':'۱۸ · عملکرد تبلیغات','19 · A/B-тестирование':'۱۹ · آزمون A/B','20 · Оборотный капитал':'۲۰ · سرمایه در گردش','21 · Управление рисками':'۲۱ · مدیریت ریسک'});
  GLOSSARY_LOCALIZED.en.push(
    ['ROAS and ROMI','ROAS = Attributed revenue / Spend; ROMI = (Gross profit − Spend) / Spend','ROAS measures attributed revenue per unit of advertising spend. ROMI includes gross margin and shows whether the campaign created profit after ad cost. CTR, CPC, CPM, CPL and CPA identify weak funnel stages, while MER links all ad spend to total revenue.'],
    ['A/B test statistical significance','z = (pB − pA) / SE','Indicates how likely the observed conversion difference could arise by chance. Use it together with the confidence interval, effect size, test power and a sample size planned before the experiment.'],
    ['Cash conversion cycle (CCC)','CCC = DSO + DIO − DPO','The number of days between paying for resources and collecting cash from customers. DSO covers receivables, DIO inventory and DPO supplier credit. A shorter CCC usually reduces financing needs.'],
    ['Risk score and EMV','Score = Probability × Impact; EMV = P × Financial loss','The risk score prioritizes threats on a probability–impact map. EMV converts a threat into expected monetary loss, while residual EMV shows exposure after current controls.']
  );
  GLOSSARY_LOCALIZED.de.push(
    ['ROAS und ROMI','ROAS = Zugeordneter Umsatz / Ausgaben; ROMI = (Bruttogewinn − Ausgaben) / Ausgaben','ROAS misst den zugeordneten Umsatz je Werbeeinheit. ROMI berücksichtigt die Bruttomarge und zeigt, ob die Kampagne nach Werbekosten Gewinn geschaffen hat. CTR, CPC, CPM, CPL und CPA lokalisieren Schwächen im Funnel; MER verbindet alle Werbeausgaben mit dem Gesamtumsatz.'],
    ['Statistische Signifikanz eines A/B-Tests','z = (pB − pA) / SE','Zeigt, wie wahrscheinlich der beobachtete Conversion-Unterschied zufällig entstanden ist. Die Entscheidung sollte auch Konfidenzintervall, Effektgröße, Teststärke und eine vorab geplante Stichprobe berücksichtigen.'],
    ['Kapitalbindungsdauer (CCC)','CCC = DSO + DIO − DPO','Tage zwischen der Bezahlung von Ressourcen und dem Zahlungseingang der Kunden. DSO beschreibt Forderungen, DIO Vorräte und DPO Lieferantenkredite. Ein kürzerer CCC senkt meist den Finanzierungsbedarf.'],
    ['Risikobewertung und EMV','Bewertung = Wahrscheinlichkeit × Auswirkung; EMV = P × finanzieller Schaden','Die Bewertung priorisiert Gefahren auf einer Wahrscheinlichkeits-Auswirkungs-Matrix. EMV übersetzt eine Gefahr in erwarteten Geldschaden; der verbleibende EMV zeigt die Exposition nach Kontrollen.']
  );
  GLOSSARY_LOCALIZED.fa.push(
    ['ROAS و ROMI','ROAS = درآمد منتسب / هزینه؛ ROMI = (سود ناخالص − هزینه) / هزینه','ROAS درآمد منتسب به هر واحد هزینه تبلیغات را می‌سنجد. ROMI حاشیه سود ناخالص را نیز لحاظ می‌کند و نشان می‌دهد کمپین پس از هزینه تبلیغ سود ساخته است یا نه. CTR، CPC، CPM، CPL و CPA مرحله ضعیف قیف را مشخص می‌کنند و MER کل هزینه تبلیغات را به کل درآمد مرتبط می‌سازد.'],
    ['معناداری آماری آزمون A/B','z = (pB − pA) / SE','نشان می‌دهد احتمال اینکه تفاوت مشاهده‌شده نرخ تبدیل تصادفی باشد چقدر است. تصمیم باید همراه با فاصله اطمینان، اندازه اثر، توان آزمون و حجم نمونه از پیش تعیین‌شده گرفته شود.'],
    ['چرخه تبدیل وجه نقد (CCC)','CCC = DSO + DIO − DPO','تعداد روزهای میان پرداخت منابع و دریافت پول از مشتریان. DSO دوره وصول مطالبات، DIO دوره نگهداری موجودی و DPO مهلت پرداخت به تأمین‌کننده است. CCC کوتاه‌تر معمولاً نیاز مالی را کاهش می‌دهد.'],
    ['امتیاز ریسک و EMV','امتیاز = احتمال × اثر؛ EMV = P × زیان مالی','امتیاز ریسک تهدیدها را روی نقشه احتمال–اثر اولویت‌بندی می‌کند. EMV تهدید را به زیان پولی مورد انتظار تبدیل می‌کند و EMV باقیمانده وضعیت پس از کنترل‌های فعلی را نشان می‌دهد.']
  );

  Object.assign(TRANSLATIONS.ru,{'ad.eyebrow':'Performance-маркетинг','ab.eyebrow':'Эксперименты','wc.eyebrow':'Финансовая эффективность','risk.eyebrow':'Риск-менеджмент'});
  Object.assign(TRANSLATIONS.en,{'ad.eyebrow':'Performance marketing','ab.eyebrow':'Experiments','wc.eyebrow':'Financial efficiency','risk.eyebrow':'Risk management'});
  Object.assign(TRANSLATIONS.de,{'ad.eyebrow':'Performance-Marketing','ab.eyebrow':'Experimente','wc.eyebrow':'Finanzielle Effizienz','risk.eyebrow':'Risikomanagement'});
  Object.assign(TRANSLATIONS.fa,{'ad.eyebrow':'بازاریابی عملکردی','ab.eyebrow':'آزمایش‌ها','wc.eyebrow':'کارایی مالی','risk.eyebrow':'مدیریت ریسک'});

  function valueOf(id){
    const el = document.getElementById(id);
    const value = el ? parseFloat(el.value) : NaN;
    return isFinite(value) ? value : 0;
  }
  function put(id, value){
    const el = document.getElementById(id);
    if(el) el.textContent = value;
  }
  function times(value){
    return isFinite(value) ? fmtDecimal(value, 2) + '×' : '—';
  }
  function days(value){
    return isFinite(value) ? fmtDecimal(value, 1) + ' ' + t('wc.dayUnit') : '—';
  }

  /* A01 — Performance advertising */
  function recalcAdPerformance(){
    if(!document.getElementById('ad_impressions')) return;
    const impressions = valueOf('ad_impressions');
    const clicks = valueOf('ad_clicks');
    const spend = valueOf('ad_spend');
    const leads = valueOf('ad_leads');
    const conversions = valueOf('ad_conversions');
    const revenue = valueOf('ad_revenue');
    const totalRevenue = valueOf('ad_totalRevenue');
    const margin = Math.max(0, Math.min(100, valueOf('ad_margin'))) / 100;
    const ctr = impressions ? clicks / impressions * 100 : NaN;
    const cpc = clicks ? spend / clicks : NaN;
    const cpm = impressions ? spend / impressions * 1000 : NaN;
    const cpl = leads ? spend / leads : NaN;
    const cpa = conversions ? spend / conversions : NaN;
    const roas = spend ? revenue / spend : NaN;
    const romi = spend ? (revenue * margin - spend) / spend * 100 : NaN;
    const mer = spend ? totalRevenue / spend : NaN;

    put('ad_ctr', fmtPct(ctr)); put('ad_cpc', fmtMoney(cpc)); put('ad_cpm', fmtMoney(cpm));
    put('ad_cpl', fmtMoney(cpl)); put('ad_cpa', fmtMoney(cpa)); put('ad_roas', times(roas));
    put('ad_romi', fmtPct(romi)); put('ad_mer', times(mer));
    document.getElementById('ad_calcSteps').innerHTML =
      stepLine('CTR', t('ad.formulaCtr'), fmtN(clicks)+' / '+fmtN(impressions), fmtPct(ctr)) +
      stepLine('CPC', t('ad.formulaCpc'), fmtN(spend)+' / '+fmtN(clicks), fmtMoney(cpc)) +
      stepLine('CPA', t('ad.formulaCpa'), fmtN(spend)+' / '+fmtN(conversions), fmtMoney(cpa)) +
      stepLine('ROAS', t('ad.formulaRoas'), fmtN(revenue)+' / '+fmtN(spend), times(roas)) +
      stepLine('ROMI', t('ad.formulaRomi'), '('+fmtN(revenue)+' × '+fmtPct(margin*100)+' − '+fmtN(spend)+') / '+fmtN(spend), fmtPct(romi));
    drawBarChart('chart_ad_performance', ['CPC','CPL','CPA'], [isFinite(cpc)?cpc:0,isFinite(cpl)?cpl:0,isFinite(cpa)?cpa:0], [CLR.ink,CLR.gold,CLR.teal], {valueFmt:fmtMoney,axisFmt:fmtN});
  }

  /* A02 — A/B test */
  function erfApprox(x){
    const sign = x < 0 ? -1 : 1;
    x = Math.abs(x);
    const a1=.254829592,a2=-.284496736,a3=1.421413741,a4=-1.453152027,a5=1.061405429,p=.3275911;
    const q = 1/(1+p*x);
    return sign*(1-(((((a5*q+a4)*q+a3)*q+a2)*q+a1)*q)*Math.exp(-x*x));
  }
  function normalCdf(x){ return .5*(1+erfApprox(x/Math.sqrt(2))); }
  function recalcAbTest(){
    if(!document.getElementById('ab_visitorsA')) return;
    const nA=valueOf('ab_visitorsA'), xA=valueOf('ab_conversionsA');
    const nB=valueOf('ab_visitorsB'), xB=valueOf('ab_conversionsB');
    const confidence=valueOf('ab_confidence') || 95;
    const zCritical=confidence===90?1.645:(confidence===99?2.576:1.96);
    const alpha=1-confidence/100;
    const valid=nA>0&&nB>0&&xA>=0&&xB>=0&&xA<=nA&&xB<=nB;
    let pA=NaN,pB=NaN,diff=NaN,uplift=NaN,pValue=NaN,ciLow=NaN,ciHigh=NaN,z=NaN;
    if(valid){
      pA=xA/nA; pB=xB/nB; diff=pB-pA; uplift=pA?diff/pA*100:NaN;
      const pooled=(xA+xB)/(nA+nB);
      const pooledSe=Math.sqrt(pooled*(1-pooled)*(1/nA+1/nB));
      z=pooledSe?diff/pooledSe:0;
      pValue=Math.min(1,2*(1-normalCdf(Math.abs(z))));
      const ciSe=Math.sqrt(pA*(1-pA)/nA+pB*(1-pB)/nB);
      ciLow=diff-zCritical*ciSe; ciHigh=diff+zCritical*ciSe;
    }
    put('ab_rateA',fmtPct(pA*100)); put('ab_rateB',fmtPct(pB*100)); put('ab_uplift',fmtPct(uplift));
    put('ab_pvalue',isFinite(pValue)?(pValue<.0001?'< 0.0001':fmtDecimal(pValue,4)):'—');
    put('ab_ci',isFinite(ciLow)?fmtDecimal(ciLow*100,2)+'…'+fmtDecimal(ciHigh*100,2)+' '+t('ab.pp'):'—');
    const verdict=document.getElementById('ab_verdict');
    verdict.className='verdict-box neutral';
    if(!valid){ verdict.textContent=t('ab.invalid'); }
    else if(pValue<alpha&&diff>0){ verdict.className='verdict-box win'; verdict.textContent=t('ab.variantWins'); }
    else if(pValue<alpha&&diff<0){ verdict.className='verdict-box lose'; verdict.textContent=t('ab.controlWins'); }
    else verdict.textContent=t('ab.noDifference');
    if(valid){
      const lowCounts=Math.min(xA,nA-xA,xB,nB-xB)<5;
      const sampleImbalance=Math.abs(nA-nB)/(nA+nB)>.1;
      if(lowCounts){ verdict.className='verdict-box neutral'; verdict.textContent+=' '+t('reliability.abLowCounts'); }
      if(sampleImbalance){ verdict.className='verdict-box neutral'; verdict.textContent+=' '+t('reliability.abSampleMismatch'); }
    }

    const baseline=valueOf('ab_baseline')/100, mde=valueOf('ab_mde')/100;
    const power=valueOf('ab_power')||80, zBeta=power===90?1.282:.842;
    const target=baseline+mde;
    let sample=NaN;
    if(baseline>0&&baseline<1&&target>0&&target<1&&mde>0){
      const mid=(baseline+target)/2;
      sample=Math.ceil(Math.pow(zCritical*Math.sqrt(2*mid*(1-mid))+zBeta*Math.sqrt(baseline*(1-baseline)+target*(1-target)),2)/Math.pow(target-baseline,2));
    }
    put('ab_sample',isFinite(sample)?fmtN(sample):'—');
    document.getElementById('ab_calcSteps').innerHTML = valid
      ? stepLine(t('ab.diffLabel'), 'pB − pA', fmtPct(pB*100)+' − '+fmtPct(pA*100), fmtDecimal(diff*100,2)+' '+t('ab.pp'))+
        stepLine('z', '(pB − pA) / SE', fmtDecimal(diff,4)+' / SE', fmtDecimal(z,3))+
        stepLine('p-value', t('ab.twoSided'), '2 × (1 − Φ(|z|))', pValue<.0001?'&lt; 0.0001':fmtDecimal(pValue,4))+
        stepLine(t('ab.samplePerVariant'), t('ab.sampleFormula'), fmtPct(baseline*100)+' → '+fmtPct(target*100), isFinite(sample)?fmtN(sample):'—')
      : '<div class="calc-line">'+t('ab.invalid')+'</div>';
    drawBarChart('chart_ab',[t('ab.controlA'),t('ab.variantB')],[isFinite(pA)?pA*100:0,isFinite(pB)?pB*100:0],[CLR.ink,CLR.teal],{valueFmt:fmtPct,axisFmt:(v)=>fmtDecimal(v,1)+'%'});
  }

  /* A05 — Working capital */
  function recalcWorkingCapital(){
    if(!document.getElementById('wc_currentAssets')) return;
    const ca=valueOf('wc_currentAssets'),cl=valueOf('wc_currentLiab');
    const avgAr=(valueOf('wc_arStart')+valueOf('wc_arEnd'))/2;
    const revenue=valueOf('wc_revenue');
    const avgInv=(valueOf('wc_invStart')+valueOf('wc_invEnd'))/2;
    const cogs=valueOf('wc_cogs');
    const avgAp=(valueOf('wc_apStart')+valueOf('wc_apEnd'))/2;
    const periodDays=valueOf('wc_days');
    const capital=ca-cl,ratio=cl?ca/cl:NaN;
    const dso=revenue&&periodDays?avgAr/(revenue/periodDays):NaN;
    const dio=cogs&&periodDays?avgInv/(cogs/periodDays):NaN;
    const dpo=cogs&&periodDays?avgAp/(cogs/periodDays):NaN;
    const operating=dso+dio,ccc=operating-dpo;
    put('wc_capital',fmtMoney(capital));put('wc_ratio',times(ratio));put('wc_dso',days(dso));put('wc_dio',days(dio));put('wc_dpo',days(dpo));put('wc_operating',days(operating));put('wc_ccc',days(ccc));
    document.getElementById('wc_calcSteps').innerHTML =
      stepLine(t('wc.workingCapital'),t('wc.formulaCapital'),fmtN(ca)+' − '+fmtN(cl),fmtMoney(capital))+
      stepLine('DSO',t('wc.formulaDso'),fmtN(avgAr)+' / ('+fmtN(revenue)+' / '+fmtN(periodDays)+')',days(dso))+
      stepLine('DIO',t('wc.formulaDio'),fmtN(avgInv)+' / ('+fmtN(cogs)+' / '+fmtN(periodDays)+')',days(dio))+
      stepLine('DPO',t('wc.formulaDpo'),fmtN(avgAp)+' / ('+fmtN(cogs)+' / '+fmtN(periodDays)+')',days(dpo))+
      stepLine('CCC','DSO + DIO − DPO',fmtDecimal(dso,1)+' + '+fmtDecimal(dio,1)+' − '+fmtDecimal(dpo,1),days(ccc));
    drawBarChart('chart_working_capital',['DSO','DIO','DPO','CCC'],[isFinite(dso)?dso:0,isFinite(dio)?dio:0,isFinite(dpo)?dpo:0,isFinite(ccc)?Math.max(0,ccc):0],[CLR.ink,CLR.gold,CLR.teal,CLR.rust],{valueFmt:days,axisFmt:(v)=>fmtDecimal(v,0)});
  }

  /* A08 — Risk register */
  const RISK_STATE=[
    {nameKey:'risk.defaultFx',probability:65,impact:4,financial:1800000,control:35,ownerKey:'risk.ownerFinance',responseKey:'risk.responseHedge'},
    {nameKey:'risk.defaultSupply',probability:45,impact:5,financial:2600000,control:50,ownerKey:'risk.ownerOperations',responseKey:'risk.responseSupplier'},
    {nameKey:'risk.defaultIt',probability:25,impact:4,financial:1400000,control:70,ownerKey:'risk.ownerIt',responseKey:'risk.responseBackup'}
  ];
  function riskText(row,field){
    const custom=row[field];
    const key=row[field+'Key'];
    return custom!==undefined?custom:(key?t(key):'');
  }
  function escapeMarkup(value){
    return String(value==null?'':value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }
  function probabilityBand(probability){ return Math.max(1,Math.min(5,Math.ceil(Math.max(0,probability)/20)||1)); }
  function riskClass(score){ return score<=4?'low':score<=9?'medium':score<=16?'high':'critical'; }
  function riskLevel(score){ return t('risk.level.'+riskClass(score)); }
  function updateRisk(index,field,value){
    const row=RISK_STATE[index]; if(!row)return;
    if(['probability','impact','financial','control'].includes(field)) row[field]=parseFloat(value)||0;
    else { row[field]=value; row[field+'Key']=null; }
    renderRisk();
  }
  function removeRisk(index){ RISK_STATE.splice(index,1); renderRisk(); }
  function addRiskRow(){
    RISK_STATE.push({nameKey:'risk.newRisk',probability:20,impact:3,financial:500000,control:0,owner:'',response:''});
    renderRisk();
  }
  function renderRisk(){
    const tbody=document.getElementById('riskTable'),heatmap=document.getElementById('riskHeatmap');
    if(!tbody||!heatmap)return;
    let totalEmv=0,residualEmv=0,highCount=0;
    const counts=Array.from({length:5},()=>Array(5).fill(0));
    tbody.innerHTML=RISK_STATE.map((row,index)=>{
      row.probability=Math.max(0,Math.min(100,Number(row.probability)||0));
      row.impact=Math.max(1,Math.min(5,Math.round(Number(row.impact)||1)));
      row.control=Math.max(0,Math.min(100,Number(row.control)||0));
      row.financial=Math.max(0,Number(row.financial)||0);
      const band=probabilityBand(row.probability),score=band*row.impact,level=riskClass(score);
      const emv=row.probability/100*row.financial,residual=emv*(1-row.control/100);
      totalEmv+=emv;residualEmv+=residual;if(score>=10)highCount++;counts[row.impact-1][band-1]++;
      const options=[1,2,3,4,5].map(v=>'<option value="'+v+'"'+(v===row.impact?' selected':'')+'>'+v+'</option>').join('');
      return '<tr data-risk-row="'+index+'">'+
        '<td><input class="risk-name" data-field="name" value="'+escapeMarkup(riskText(row,'name'))+'"></td>'+
        '<td><input type="number" min="0" max="100" data-field="probability" value="'+row.probability+'"></td>'+
        '<td><select data-field="impact">'+options+'</select></td>'+
        '<td><input type="number" min="0" data-field="financial" value="'+row.financial+'"></td>'+
        '<td><span class="risk-level '+level+'">'+score+' · '+escapeMarkup(riskLevel(score))+'</span></td>'+
        '<td><input type="number" min="0" max="100" data-field="control" value="'+row.control+'"></td>'+
        '<td><b>'+fmtMoney(residual)+'</b></td>'+
        '<td><input class="risk-owner" data-field="owner" value="'+escapeMarkup(riskText(row,'owner'))+'"></td>'+
        '<td><input class="risk-response" data-field="response" value="'+escapeMarkup(riskText(row,'response'))+'"></td>'+
        '<td><button class="risk-delete" type="button" data-delete-risk="'+index+'" aria-label="'+escapeMarkup(t('risk.delete'))+'">×</button></td></tr>';
    }).join('');
    tbody.querySelectorAll('[data-field]').forEach(el=>{
      el.addEventListener('change',()=>updateRisk(Number(el.closest('tr').dataset.riskRow),el.dataset.field,el.value));
    });
    tbody.querySelectorAll('[data-delete-risk]').forEach(el=>el.addEventListener('click',()=>removeRisk(Number(el.dataset.deleteRisk))));
    put('risk_total',fmtN(RISK_STATE.length));put('risk_high',fmtN(highCount));put('risk_emv',fmtMoney(totalEmv));put('risk_residual',fmtMoney(residualEmv));
    let html='<div class="axis"></div>'+[1,2,3,4,5].map(v=>'<div class="axis">P'+v+'</div>').join('');
    for(let impact=5;impact>=1;impact--){
      html+='<div class="axis">I'+impact+'</div>';
      for(let band=1;band<=5;band++){
        const score=impact*band,level=riskClass(score),count=counts[impact-1][band-1];
        html+='<div class="cell '+level+'" title="'+escapeMarkup(riskLevel(score))+'">'+count+'</div>';
      }
    }
    heatmap.innerHTML=html;
  }

  const adIds=['ad_impressions','ad_clicks','ad_spend','ad_leads','ad_conversions','ad_revenue','ad_totalRevenue','ad_margin'];
  const abIds=['ab_visitorsA','ab_conversionsA','ab_visitorsB','ab_conversionsB','ab_confidence','ab_baseline','ab_mde','ab_power'];
  const wcIds=['wc_currentAssets','wc_currentLiab','wc_arStart','wc_arEnd','wc_revenue','wc_invStart','wc_invEnd','wc_cogs','wc_apStart','wc_apEnd','wc_days'];
  adIds.forEach(id=>document.getElementById(id).addEventListener('input',recalcAdPerformance));
  abIds.forEach(id=>document.getElementById(id).addEventListener('input',recalcAbTest));
  wcIds.forEach(id=>document.getElementById(id).addEventListener('input',recalcWorkingCapital));
  document.getElementById('currencyToggle').addEventListener('click',()=>{recalcAdPerformance();recalcWorkingCapital();renderRisk();});
  let approvedResize;
  window.addEventListener('resize',()=>{clearTimeout(approvedResize);approvedResize=setTimeout(()=>{recalcAdPerformance();recalcAbTest();recalcWorkingCapital();},160);});

  SECTION_RENDER['ad-performance']=recalcAdPerformance;
  SECTION_RENDER['ab-test']=recalcAbTest;
  SECTION_RENDER['working-capital']=recalcWorkingCapital;
  SECTION_RENDER.risk=renderRisk;
  window.recalcAdPerformance=recalcAdPerformance;
  window.recalcAbTest=recalcAbTest;
  window.recalcWorkingCapital=recalcWorkingCapital;
  window.renderRisk=renderRisk;
  window.addRiskRow=addRiskRow;
  window.MGMT_RELIABILITY_ADAPTERS=window.MGMT_RELIABILITY_ADAPTERS||{};
  window.MGMT_RELIABILITY_ADAPTERS.riskRegister={
    get:()=>JSON.parse(JSON.stringify(RISK_STATE)),
    restore:data=>{if(!Array.isArray(data))return;RISK_STATE.splice(0,RISK_STATE.length,...data);renderRisk();}
  };
  applyTranslations(currentLang);
  recalcAdPerformance();recalcAbTest();recalcWorkingCapital();renderRisk();
})();
