(function(){
  'use strict';

  const STORAGE_KEY='management-workspace-v2';
  const SETTINGS_KEY='management-reliability-settings-v2';
  const VERSION=2;
  const CURRENCIES={
    '₽':{code:'RUB',label:'₽ RUB'},
    '€':{code:'EUR',label:'€ EUR'},
    '$':{code:'USD',label:'$ USD'},
    '﷼':{code:'IRR',label:'﷼ IRR'}
  };
  const TEXT={
    ru:{
      'overview.title':'Единая система практических инструментов для управленческих решений',
      'overview.desc':'87 калькуляторов, аналитических инструментов, тестов и заполняемых шаблонов по финансам, маркетингу, продажам, продукту, персоналу, операциям, стратегии и контролю.',
      'be.fieldActualSales':'Фактический объём продаж, шт.','be.statMargin20':'Фактический запас прочности','be.formulaMargin20':'(Фактические продажи − Точка безуб.) / Фактические продажи',
      'ue.desc':'Сравните полную стоимость привлечения с валовой ценностью клиента после прямых затрат на обслуживание.','card.unit_econ.desc':'CAC, вклад клиента в валовую прибыль, LTV/CAC и конверсия — с учётом маржи и обслуживания.','ue.grossMargin':'Валовая маржа, %','ue.serviceCost':'Стоимость обслуживания клиента за весь срок','ue.formulaLtv':'(Чек × Частота × Срок) × Валовая маржа − Обслуживание','ue.note':'LTV здесь считается по валовой прибыли после стоимости обслуживания. Ориентир <b>LTV/CAC ≥ 3</b> полезен только при одинаковом периоде и сопоставимых затратах.',
      'roi.statMonthly':'Простой средний ROI в месяц','roi.formulaMonthly':'Общий ROI / Срок; без капитализации','roi.note':'ROI показывает общую отдачу. Средний ROI в месяц — простое деление, а не сложная месячная доходность. Окупаемость предполагает равномерное получение прибыли.',
      'el.formulaPriceChange':'(Новая − Старая) / Средняя цена','el.formulaQtyChange':'(Новый − Старый) / Средний объём','el.note':'Используется midpoint-метод: изменение делится на среднее двух значений, поэтому результат не зависит от направления сравнения. |Эластичность| > 1 означает чувствительный спрос.',
      'sales.winRate':'Доля выигранных сделок, %','ab.note':'Заранее зафиксируйте размер выборки и длительность, не останавливайте тест после первого значимого результата. При нескольких вариантах учитывайте множественные проверки; статистическая значимость не гарантирует бизнес-ценность.',
      'decisionx.costScore':'Низкая стоимость: 10 = лучше','decisionx.weightCost':'Вес критерия «Низкая стоимость», %',
      'advanced.forecast.coverage':'Покрытие оставшейся квоты','advanced.attribution.title':'Сценарное распределение вклада каналов','advanced.attribution.card':'Сравнение распределения вклада каналов без создания дополнительных конверсий.','advanced.attribution.desc':'Распределите наблюдаемые конверсии между каналами по выбранной модели. Общая сумма конверсий сохраняется.','advanced.attribution.note':'Это сценарная модель, а не пользовательская атрибуция по цепочкам касаний. Общая сумма равна наблюдаемым last-touch конверсиям; бюджетные решения проверяйте по CRM.',
      'cx.ces':'Доля лёгких ответов','qualityx.rpnWarn':'RPN: порог внимания','qualityx.rpnHigh':'RPN: высокий приоритет',
      'reliability.workspace':'Рабочая область','reliability.demo':'Пример данных','reliability.userData':'Мои данные','reliability.period':'Период отчётности','reliability.month':'Месяц','reliability.quarter':'Квартал','reliability.year':'Год','reliability.custom':'Другой период','reliability.currencyNote':'Выбранная валюта применяется к вводу и результатам. Числа не конвертируются без указанного курса.','reliability.storageNote':'Данные хранятся только в этом браузере. Для резервной копии используйте экспорт.','reliability.export':'Экспорт','reliability.import':'Импорт','reliability.clear':'Очистить','reliability.saved':'Работа сохранена в этом браузере','reliability.saveError':'Не удалось сохранить: хранилище браузера недоступно','reliability.imported':'Рабочая область восстановлена','reliability.invalidImport':'Файл не является корректной рабочей областью','reliability.clearConfirm':'Удалить все сохранённые данные, шаблоны и настройки этого сайта?','reliability.validationTitle':'Проверьте исходные данные','reliability.rangeError':'Значение «{field}» находится вне допустимого диапазона.','reliability.sequenceError':'Этапы воронки должны последовательно уменьшаться.','reliability.npsInvalid':'Сумма промоутеров и критиков не может превышать 100%.','reliability.abInvalid':'Конверсии не могут превышать число посетителей.','reliability.breakEvenInvalid':'Цена должна быть выше переменных затрат на единицу.','reliability.oeeInvalid':'Данные OEE противоречат друг другу: время работы ≤ планового, годные единицы ≤ общего выпуска, каждый компонент ≤ 100%.','reliability.probabilityInvalid':'Сумма вероятностей сценариев должна быть ровно 100%.','reliability.countInvalid':'Часть не может быть больше общего количества.','reliability.abLowCounts':'Слишком мало событий для надёжного нормального приближения.','reliability.abSampleMismatch':'Проверьте распределение трафика: размеры выборок различаются более чем на 10%.','reliability.takt':'Такт','reliability.cycle':'Время цикла','reliability.availability':'Доступность','reliability.performance':'Производительность','reliability.quality':'Качество','reliability.oeeFormula':'Доступность × Производительность × Качество','reliability.unitMinutes':'мин','reliability.unitHour':'ч','reliability.context':'Контекст расчётов'
    },
    en:{
      'overview.title':'A practical management toolkit for better business decisions',
      'overview.desc':'87 calculators, analytical tools, assessments, and fillable templates for finance, marketing, sales, product, people, operations, strategy, and control.',
      'be.fieldActualSales':'Actual sales volume, units','be.statMargin20':'Actual margin of safety','be.formulaMargin20':'(Actual sales − Break-even sales) / Actual sales',
      'ue.desc':'Compare full acquisition cost with customer lifetime gross contribution after direct servicing cost.','card.unit_econ.desc':'CAC, customer gross contribution, LTV/CAC, and conversion with margin and servicing cost included.','ue.grossMargin':'Gross margin, %','ue.serviceCost':'Lifetime customer servicing cost','ue.formulaLtv':'(Order value × Frequency × Lifetime) × Gross margin − Servicing cost','ue.note':'LTV is based on gross profit after customer servicing cost. The <b>LTV/CAC ≥ 3</b> guide is meaningful only with consistent periods and comparable costs.',
      'roi.statMonthly':'Simple average monthly ROI','roi.formulaMonthly':'Total ROI / Months; no compounding','roi.note':'ROI shows total return. Monthly ROI is a simple average, not a compounded monthly return. Payback assumes profit is earned evenly.',
      'el.formulaPriceChange':'(New − Old) / Average price','el.formulaQtyChange':'(New − Old) / Average quantity','el.note':'The midpoint method is used, so the result does not depend on comparison direction. |Elasticity| above 1 indicates price-sensitive demand.',
      'sales.winRate':'Win rate, %','ab.note':'Set sample size and duration in advance; do not stop at the first significant result. Account for multiple comparisons when testing several variants. Statistical significance does not guarantee business value.','decisionx.costScore':'Low cost: 10 = better','decisionx.weightCost':'Low-cost criterion weight, %',
      'advanced.forecast.coverage':'Remaining-quota coverage','advanced.attribution.title':'Channel contribution scenario','advanced.attribution.card':'Compare channel-credit scenarios without creating extra conversions.','advanced.attribution.desc':'Allocate observed conversions between channels using the selected model. The total number of conversions is conserved.','advanced.attribution.note':'This is a planning scenario, not user-path attribution. The total equals observed last-touch conversions; validate budget decisions against CRM data.',
      'cx.ces':'Easy-response rate','qualityx.rpnWarn':'RPN attention threshold','qualityx.rpnHigh':'RPN high-priority threshold',
      'reliability.workspace':'Workspace','reliability.demo':'Example data','reliability.userData':'My data','reliability.period':'Reporting period','reliability.month':'Month','reliability.quarter':'Quarter','reliability.year':'Year','reliability.custom':'Custom period','reliability.currencyNote':'The selected currency is used for inputs and results. Values are not converted without an exchange rate.','reliability.storageNote':'Data stays in this browser only. Use export to create a backup.','reliability.export':'Export','reliability.import':'Import','reliability.clear':'Clear','reliability.saved':'Work saved in this browser','reliability.saveError':'Could not save: browser storage is unavailable','reliability.imported':'Workspace restored','reliability.invalidImport':'This is not a valid workspace file','reliability.clearConfirm':'Delete all saved data, templates, and settings for this site?','reliability.validationTitle':'Check the input data','reliability.rangeError':'“{field}” is outside the permitted range.','reliability.sequenceError':'Funnel stages must decrease in sequence.','reliability.npsInvalid':'Promoters and detractors cannot total more than 100%.','reliability.abInvalid':'Conversions cannot exceed visitors.','reliability.breakEvenInvalid':'Price must be higher than variable cost per unit.','reliability.oeeInvalid':'OEE inputs conflict: run time ≤ planned time, good units ≤ total units, and every component ≤ 100%.','reliability.probabilityInvalid':'Scenario probabilities must total exactly 100%.','reliability.countInvalid':'A subset cannot exceed the total.','reliability.abLowCounts':'There are too few events for a reliable normal approximation.','reliability.abSampleMismatch':'Check traffic allocation: sample sizes differ by more than 10%.','reliability.takt':'Takt','reliability.cycle':'Cycle time','reliability.availability':'Availability','reliability.performance':'Performance','reliability.quality':'Quality','reliability.oeeFormula':'Availability × Performance × Quality','reliability.unitMinutes':'min','reliability.unitHour':'h','reliability.context':'Calculation context'
    },
    de:{
      'overview.title':'Eine praktische Management-Toolbox für bessere Entscheidungen',
      'overview.desc':'87 Rechner, Analysewerkzeuge, Assessments und ausfüllbare Vorlagen für Finanzen, Marketing, Vertrieb, Produkt, Personal, Betrieb, Strategie und Kontrolle.',
      'be.fieldActualSales':'Tatsächliche Absatzmenge, Stück','be.statMargin20':'Tatsächliche Sicherheitsmarge','be.formulaMargin20':'(Ist-Absatz − Break-even-Absatz) / Ist-Absatz',
      'ue.desc':'Vergleichen Sie vollständige Akquisekosten mit dem Brutto-Kundenwert nach direkten Betreuungskosten.','card.unit_econ.desc':'CAC, Brutto-Kundenwert, LTV/CAC und Conversion unter Einbezug von Marge und Betreuungskosten.','ue.grossMargin':'Bruttomarge, %','ue.serviceCost':'Betreuungskosten je Kunde über die Laufzeit','ue.formulaLtv':'(Bestellwert × Häufigkeit × Laufzeit) × Bruttomarge − Betreuungskosten','ue.note':'Der LTV basiert auf dem Bruttoertrag nach Betreuungskosten. Der Richtwert <b>LTV/CAC ≥ 3</b> ist nur bei gleichen Zeiträumen und vergleichbaren Kosten sinnvoll.',
      'roi.statMonthly':'Einfacher durchschnittlicher Monats-ROI','roi.formulaMonthly':'Gesamt-ROI / Monate; ohne Zinseszins','roi.note':'ROI zeigt die Gesamtrendite. Der Monatswert ist ein einfacher Durchschnitt, keine aufgezinst berechnete Monatsrendite. Die Amortisation unterstellt gleichmäßige Gewinne.',
      'el.formulaPriceChange':'(Neu − Alt) / Durchschnittspreis','el.formulaQtyChange':'(Neu − Alt) / Durchschnittsmenge','el.note':'Es wird die Mittelpunktmethode verwendet; das Ergebnis ist unabhängig von der Vergleichsrichtung. |Elastizität| über 1 bedeutet preissensiblen Bedarf.',
      'sales.winRate':'Abschlussquote, %','ab.note':'Stichprobengröße und Dauer vorab festlegen und den Test nicht beim ersten signifikanten Ergebnis stoppen. Bei mehreren Varianten Mehrfachtests berücksichtigen; Signifikanz garantiert keinen Geschäftswert.','decisionx.costScore':'Niedrige Kosten: 10 = besser','decisionx.weightCost':'Gewicht „Niedrige Kosten“, %',
      'advanced.forecast.coverage':'Abdeckung des Restziels','advanced.attribution.title':'Szenario für Kanalbeiträge','advanced.attribution.card':'Kanalbeiträge vergleichen, ohne zusätzliche Conversions zu erzeugen.','advanced.attribution.desc':'Beobachtete Conversions nach dem gewählten Modell auf Kanäle verteilen; die Gesamtsumme bleibt erhalten.','advanced.attribution.note':'Planungsszenario statt Nutzerpfad-Attribution. Die Summe entspricht den beobachteten Last-touch-Conversions; Budgetentscheidungen mit CRM-Daten prüfen.',
      'cx.ces':'Anteil einfacher Antworten','qualityx.rpnWarn':'RPN-Aufmerksamkeitsschwelle','qualityx.rpnHigh':'RPN-Hochprioritätsschwelle',
      'reliability.workspace':'Arbeitsbereich','reliability.demo':'Beispieldaten','reliability.userData':'Meine Daten','reliability.period':'Berichtszeitraum','reliability.month':'Monat','reliability.quarter':'Quartal','reliability.year':'Jahr','reliability.custom':'Anderer Zeitraum','reliability.currencyNote':'Die gewählte Währung gilt für Eingaben und Ergebnisse. Ohne Wechselkurs werden Werte nicht umgerechnet.','reliability.storageNote':'Die Daten bleiben nur in diesem Browser. Für eine Sicherung bitte exportieren.','reliability.export':'Export','reliability.import':'Import','reliability.clear':'Löschen','reliability.saved':'Arbeit in diesem Browser gespeichert','reliability.saveError':'Speichern nicht möglich: Browserspeicher ist nicht verfügbar','reliability.imported':'Arbeitsbereich wiederhergestellt','reliability.invalidImport':'Keine gültige Arbeitsbereichsdatei','reliability.clearConfirm':'Alle gespeicherten Daten, Vorlagen und Einstellungen dieser Website löschen?','reliability.validationTitle':'Eingabedaten prüfen','reliability.rangeError':'„{field}“ liegt außerhalb des zulässigen Bereichs.','reliability.sequenceError':'Trichterstufen müssen nacheinander kleiner werden.','reliability.npsInvalid':'Promotoren und Kritiker dürfen zusammen 100 % nicht überschreiten.','reliability.abInvalid':'Conversions dürfen Besucher nicht übersteigen.','reliability.breakEvenInvalid':'Der Preis muss über den variablen Stückkosten liegen.','reliability.oeeInvalid':'OEE-Daten widersprechen sich: Laufzeit ≤ Planzeit, Gutteile ≤ Gesamtmenge und jede Komponente ≤ 100 %.','reliability.probabilityInvalid':'Szenariowahrscheinlichkeiten müssen genau 100 % ergeben.','reliability.countInvalid':'Eine Teilmenge darf die Gesamtmenge nicht überschreiten.','reliability.abLowCounts':'Zu wenige Ereignisse für eine zuverlässige Normalapproximation.','reliability.abSampleMismatch':'Traffic-Verteilung prüfen: Stichproben unterscheiden sich um mehr als 10 %.','reliability.takt':'Takt','reliability.cycle':'Zykluszeit','reliability.availability':'Verfügbarkeit','reliability.performance':'Leistung','reliability.quality':'Qualität','reliability.oeeFormula':'Verfügbarkeit × Leistung × Qualität','reliability.unitMinutes':'Min.','reliability.unitHour':'Std.','reliability.context':'Berechnungskontext'
    },
    fa:{
      'overview.title':'مجموعه‌ای کاربردی از ابزارهای مدیریت برای تصمیم‌گیری بهتر',
      'overview.desc':'۸۷ محاسبه‌گر، ابزار تحلیلی، ارزیابی و الگوی قابل تکمیل برای مالی، بازاریابی، فروش، محصول، منابع انسانی، عملیات، راهبرد و کنترل.',
      'nav.pricing':'قیمت و مارک‌آپ','nav.converter':'تبدیل مارک‌آپ ↔ مارجین','card.pricing.title':'قیمت و مارک‌آپ','card.pricing.desc':'قیمت فروش را با مارک‌آپ بر بهای تمام‌شده یا مارجین هدف محاسبه کنید.','card.converter.title':'تبدیل مارک‌آپ ↔ مارجین','card.converter.desc':'تبدیل دقیق میان دو مبنای محاسبه برای جلوگیری از اشتباه درصدها.','pr.title':'محاسبه قیمت فروش','pr.desc':'قیمت فروش را از بهای تمام‌شده به دو روش تعیین کنید: مارک‌آپ بر هزینه یا مارجین هدف از قیمت.','pr.fieldMarkup':'مارک‌آپ، درصد','pr.tabMarkup':'بر اساس مارک‌آپ','pr.formulaPrice':'بهای تمام‌شده × (۱ + مارک‌آپ)','pr.statEqMarkup':'مارک‌آپ معادل','pr.formulaEqMarkup':'سود / بهای تمام‌شده','pr.formulaMarginFromMarkup':'مارک‌آپ / (۱ + مارک‌آپ)','pr.calcCheckMarkup':'راستی‌آزمایی از طریق مارک‌آپ','pr.formulaMarkupFromMargin':'مارجین / (۱ − مارجین)','conv.eyebrow':'۰۳ — تبدیل مارک‌آپ ↔ مارجین','conv.title':'مبدّل مارک‌آپ و مارجین','conv.desc':'یک مقدار را وارد کنید تا معادل دقیق آن بر مبنای دیگر، همراه با مثال قیمتی، محاسبه شود.','conv.statMarkup':'مارک‌آپ','conv.tabMarkup':'ورود مارک‌آپ','conv.formulaMarginDirect':'مارک‌آپ / (۱ + مارک‌آپ)','conv.formulaMarkupFromMargin':'مارجین / (۱ − مارجین)','conv.chartTitle':'مارک‌آپ در برابر مارجین — نتیجه یکسان','conv.chartMarkup':'مارک‌آپ (بر مبنای بهای تمام‌شده)',
      'be.fieldActualSales':'حجم واقعی فروش، واحد','be.statMargin20':'حاشیه ایمنی واقعی','be.formulaMargin20':'(فروش واقعی − فروش سربه‌سر) / فروش واقعی',
      'ue.desc':'هزینه کامل جذب را با سهم سود ناخالص طول عمر مشتری پس از هزینه مستقیم خدمت مقایسه کنید.','card.unit_econ.desc':'CAC، سهم سود ناخالص مشتری، LTV/CAC و نرخ تبدیل با لحاظ حاشیه و هزینه خدمت.','ue.grossMargin':'حاشیه سود ناخالص، درصد','ue.serviceCost':'هزینه خدمت‌رسانی به مشتری در کل دوره','ue.formulaLtv':'(میانگین خرید × تکرار × عمر مشتری) × حاشیه ناخالص − هزینه خدمت','ue.note':'LTV بر پایه سود ناخالص پس از هزینه خدمت‌رسانی محاسبه می‌شود. معیار <b>LTV/CAC ≥ 3</b> فقط با دوره‌ها و هزینه‌های همسان معنادار است.',
      'roi.statMonthly':'میانگین ساده ROI ماهانه','roi.formulaMonthly':'ROI کل / ماه‌ها؛ بدون اثر مرکب','roi.note':'ROI بازده کل را نشان می‌دهد. مقدار ماهانه میانگین ساده است، نه بازده مرکب ماهانه. دوره بازگشت، توزیع یکنواخت سود را فرض می‌کند.',
      'el.formulaPriceChange':'(جدید − قدیم) / میانگین قیمت','el.formulaQtyChange':'(جدید − قدیم) / میانگین مقدار','el.note':'روش نقطه میانی استفاده می‌شود؛ نتیجه به جهت مقایسه وابسته نیست. قدرمطلق کشش بالاتر از ۱ نشان‌دهنده تقاضای حساس به قیمت است.',
      'sales.winRate':'نرخ برد معامله، درصد','ab.note':'اندازه نمونه و مدت آزمون را از پیش تعیین کنید و با اولین نتیجه معنادار آزمون را متوقف نکنید. در چند گزینه، آزمون‌های متعدد را لحاظ کنید؛ معناداری آماری لزوماً ارزش تجاری نیست.','decisionx.costScore':'هزینه پایین: ۱۰ = بهتر','decisionx.weightCost':'وزن معیار «هزینه پایین»، درصد',
      'advanced.forecast.coverage':'پوشش سهمیه باقی‌مانده','advanced.attribution.title':'سناریوی تخصیص اعتبار کانال‌ها','advanced.attribution.card':'مقایسه سهم کانال‌ها بدون ایجاد تبدیل اضافی.','advanced.attribution.desc':'تبدیل‌های مشاهده‌شده را بر اساس مدل انتخابی میان کانال‌ها توزیع کنید؛ جمع کل ثابت می‌ماند.','advanced.attribution.note':'این یک سناریوی برنامه‌ریزی است، نه اتریبیوشن مسیر کاربر. جمع برابر تبدیل‌های تماس آخر است؛ تصمیم بودجه را با داده CRM کنترل کنید.',
      'cx.ces':'نرخ پاسخ‌های آسان','qualityx.rpnWarn':'آستانه توجه RPN','qualityx.rpnHigh':'آستانه اولویت بالای RPN',
      'reliability.workspace':'فضای کاری','reliability.demo':'داده نمونه','reliability.userData':'داده‌های من','reliability.period':'دوره گزارش','reliability.month':'ماه','reliability.quarter':'فصل','reliability.year':'سال','reliability.custom':'دوره دیگر','reliability.currencyNote':'واحد پول انتخاب‌شده برای ورودی و نتیجه است. بدون نرخ تبدیل، اعداد تبدیل نمی‌شوند.','reliability.storageNote':'داده‌ها فقط در همین مرورگر می‌مانند. برای نسخه پشتیبان از خروجی استفاده کنید.','reliability.export':'خروجی','reliability.import':'ورود فایل','reliability.clear':'پاک کردن','reliability.saved':'کار در این مرورگر ذخیره شد','reliability.saveError':'ذخیره ممکن نیست: حافظه مرورگر در دسترس نیست','reliability.imported':'فضای کاری بازیابی شد','reliability.invalidImport':'فایل فضای کاری معتبر نیست','reliability.clearConfirm':'همه داده‌ها، الگوها و تنظیمات ذخیره‌شده این سایت حذف شوند؟','reliability.validationTitle':'داده‌های ورودی را بررسی کنید','reliability.rangeError':'مقدار «{field}» خارج از محدوده مجاز است.','reliability.sequenceError':'مراحل قیف باید به‌ترتیب کاهش یابند.','reliability.npsInvalid':'جمع مروجان و منتقدان نمی‌تواند بیشتر از ۱۰۰٪ باشد.','reliability.abInvalid':'تعداد تبدیل نمی‌تواند بیشتر از بازدیدکننده باشد.','reliability.breakEvenInvalid':'قیمت باید از هزینه متغیر هر واحد بیشتر باشد.','reliability.oeeInvalid':'داده‌های OEE ناسازگارند: زمان کار ≤ زمان برنامه، واحد سالم ≤ کل تولید و هر جزء ≤ ۱۰۰٪.','reliability.probabilityInvalid':'جمع احتمال سناریوها باید دقیقاً ۱۰۰٪ باشد.','reliability.countInvalid':'مقدار جزء نمی‌تواند از کل بیشتر باشد.','reliability.abLowCounts':'تعداد رویدادها برای تقریب نرمال قابل اتکا کافی نیست.','reliability.abSampleMismatch':'توزیع ترافیک را بررسی کنید؛ اندازه نمونه‌ها بیش از ۱۰٪ تفاوت دارد.','reliability.takt':'تکت','reliability.cycle':'زمان چرخه','reliability.availability':'دسترس‌پذیری','reliability.performance':'عملکرد','reliability.quality':'کیفیت','reliability.oeeFormula':'دسترس‌پذیری × عملکرد × کیفیت','reliability.unitMinutes':'دقیقه','reliability.unitHour':'ساعت','reliability.context':'زمینه محاسبات'
    }
  };

  TEXT.ru['reliability.benchmarkCaution']='Ориентиры являются справочными: сравнивайте показатель с отраслью, бизнес-моделью, регионом и динамикой самой компании.';
  TEXT.en['reliability.benchmarkCaution']='Benchmarks are indicative: compare the metric with your industry, business model, region, and the company’s own trend.';
  TEXT.de['reliability.benchmarkCaution']='Benchmarks sind Richtwerte: mit Branche, Geschäftsmodell, Region und der eigenen Unternehmensentwicklung vergleichen.';
  TEXT.fa['reliability.benchmarkCaution']='مقادیر مرجع تقریبی‌اند؛ شاخص را با صنعت، مدل کسب‌وکار، منطقه و روند خود شرکت مقایسه کنید.';
  Object.assign(TEXT.ru,{'reliability.dateFrom':'Дата от','reliability.dateTo':'Дата до','reliability.periodApply':'ОК','reliability.dateInvalid':'Укажите обе даты. Дата «от» не может быть позже даты «до».','reliability.panelToggle':'Открыть или закрыть рабочую область'});
  Object.assign(TEXT.en,{'reliability.dateFrom':'From date','reliability.dateTo':'To date','reliability.periodApply':'Apply','reliability.dateInvalid':'Enter both dates. The start date cannot be later than the end date.','reliability.panelToggle':'Open or close the workspace'});
  Object.assign(TEXT.de,{'reliability.dateFrom':'Datum von','reliability.dateTo':'Datum bis','reliability.periodApply':'Übernehmen','reliability.dateInvalid':'Beide Daten angeben. Das Startdatum darf nicht nach dem Enddatum liegen.','reliability.panelToggle':'Arbeitsbereich öffnen oder schließen'});
  Object.assign(TEXT.fa,{'reliability.dateFrom':'تاریخ از','reliability.dateTo':'تاریخ تا','reliability.periodApply':'تأیید','reliability.dateInvalid':'هر دو تاریخ را وارد کنید. تاریخ شروع نباید بعد از تاریخ پایان باشد.','reliability.panelToggle':'باز یا بسته کردن فضای کاری'});

  let restoring=false;
  let saveTimer=0;
  let validateTimer=0;
  let workspaceTouched=false;
  let lastModalFocus=null;
  let appliedPeriod='year';
  let appliedDateFrom='';
  let appliedDateTo='';

  function clone(value){return JSON.parse(JSON.stringify(value));}
  function by(id){return document.getElementById(id);}
  function num(id){const el=by(id);const value=el?parseFloat(el.value):NaN;return isFinite(value)?value:0;}
  function safeJson(value,fallback){try{return JSON.parse(value);}catch(_error){return fallback;}}
  function settings(){try{return safeJson(localStorage.getItem(SETTINGS_KEY)||'{}',{});}catch(_error){return {};}}
  function saveSettings(next){try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(Object.assign(settings(),next)));}catch(_error){}}
  function selectedPeriod(){const el=by('reliabilityPeriod');return el?el.value:'year';}
  function currentPeriod(){return appliedPeriod;}
  function currencyCode(){return (CURRENCIES[typeof CUR==='string'?CUR:'₽']||CURRENCIES['₽']).code;}

  Object.keys(TEXT).forEach(lang=>Object.assign(TRANSLATIONS[lang],TEXT[lang]));

  function updateGlossary(){
    if(typeof GLOSSARY==='undefined'||typeof GLOSSARY_LOCALIZED==='undefined')return;
    const ltvIndex=GLOSSARY.findIndex(entry=>entry.name&&entry.name.indexOf('LTV —')===0);
    const ratioIndex=GLOSSARY.findIndex(entry=>entry.name==='LTV / CAC');
    const elasticityIndex=GLOSSARY.findIndex(entry=>entry.name&&entry.name.indexOf('Эластичность спроса')===0);
    if(ltvIndex>=0){
      Object.assign(GLOSSARY[ltvIndex],{formula:'(Чек × Частота × Срок) × Валовая маржа − Обслуживание',desc:'Ожидаемая валовая прибыль от клиента за всё время отношений после прямых затрат на обслуживание. Для сравнения с CAC используйте одинаковый период и полный состав затрат на привлечение.'});
      GLOSSARY_LOCALIZED.en[ltvIndex]=['LTV — customer lifetime value','(Order value × Frequency × Lifetime) × Gross margin − Servicing cost','Expected lifetime gross profit after direct customer servicing cost. Use consistent periods and a complete acquisition-cost definition when comparing LTV with CAC.'];
      GLOSSARY_LOCALIZED.de[ltvIndex]=['LTV — Kundenlebenszeitwert','(Bestellwert × Häufigkeit × Laufzeit) × Bruttomarge − Betreuungskosten','Erwarteter Bruttoertrag über die Kundenlaufzeit nach direkten Betreuungskosten. Für LTV/CAC gleiche Zeiträume und vollständige Akquisekosten verwenden.'];
      GLOSSARY_LOCALIZED.fa[ltvIndex]=['LTV — ارزش طول عمر مشتری','(میانگین خرید × تکرار × عمر مشتری) × حاشیه ناخالص − هزینه خدمت','سود ناخالص مورد انتظار مشتری در کل رابطه پس از هزینه مستقیم خدمت‌رسانی. برای مقایسه با CAC دوره و تعریف هزینه جذب باید یکسان باشد.'];
    }
    if(ratioIndex>=0){
      GLOSSARY[ratioIndex].desc='Соотношение валовой ценности клиента и стоимости привлечения. Значение ниже 1 означает отрицательную юнит-экономику; ориентир 3× не является универсальной нормой и зависит от отрасли, капиталоёмкости и скорости возврата CAC.';
      GLOSSARY_LOCALIZED.en[ratioIndex]=['LTV / CAC','Contribution LTV / Customer acquisition cost','Compares lifetime gross contribution with acquisition cost. Below 1 indicates negative unit economics; 3× is a contextual guide, not a universal rule.'];
      GLOSSARY_LOCALIZED.de[ratioIndex]=['LTV / CAC','Deckungsbeitrags-LTV / Kundenakquisekosten','Vergleicht den Brutto-Kundenwert mit den Akquisekosten. Unter 1 ist die Unit Economics negativ; 3× ist ein kontextabhängiger Richtwert.'];
      GLOSSARY_LOCALIZED.fa[ratioIndex]=['LTV / CAC','LTV سودآور / هزینه جذب مشتری','سهم سود طول عمر مشتری را با هزینه جذب مقایسه می‌کند. کمتر از ۱ یعنی اقتصاد واحد منفی؛ عدد ۳ یک راهنمای وابسته به زمینه است، نه قانون عمومی.'];
    }
    if(elasticityIndex>=0){
      Object.assign(GLOSSARY[elasticityIndex],{formula:'[(Q₂−Q₁)/((Q₂+Q₁)/2)] / [(P₂−P₁)/((P₂+P₁)/2)]',desc:'Дуговая эластичность по midpoint-методу измеряет реакцию спроса между двумя точками и даёт одинаковый результат независимо от направления сравнения.'});
      GLOSSARY_LOCALIZED.en[elasticityIndex]=['Price elasticity of demand','[(Q₂−Q₁)/Average Q] / [(P₂−P₁)/Average P]','Arc elasticity using the midpoint method measures demand response between two points and is independent of comparison direction.'];
      GLOSSARY_LOCALIZED.de[elasticityIndex]=['Preiselastizität der Nachfrage','[(Q₂−Q₁)/Ø Q] / [(P₂−P₁)/Ø P]','Die Bogenelastizität nach der Mittelpunktmethode misst die Reaktion zwischen zwei Punkten unabhängig von der Vergleichsrichtung.'];
      GLOSSARY_LOCALIZED.fa[elasticityIndex]=['کشش قیمتی تقاضا','[(Q₂−Q₁)/میانگین Q] / [(P₂−P₁)/میانگین P]','کشش قوسی با روش نقطه میانی واکنش تقاضا میان دو نقطه را مستقل از جهت مقایسه اندازه می‌گیرد.'];
    }
  }
  updateGlossary();

  function injectQualityThresholds(){
    if(by('qx_rpnWarn'))return;
    const grid=document.querySelector('#sec-quality-management .field-grid');
    if(!grid)return;
    [['qualityx.rpnWarn','qx_rpnWarn',100],['qualityx.rpnHigh','qx_rpnHigh',200]].forEach(item=>{
      const wrap=document.createElement('div');wrap.className='field';
      const label=document.createElement('label');label.setAttribute('data-i18n',item[0]);label.textContent=t(item[0]);
      const input=document.createElement('input');input.type='number';input.id=item[1];input.value=String(item[2]);input.min='1';input.max='1000';
      wrap.append(label,input);grid.appendChild(wrap);
      input.addEventListener('input',()=>{if(SECTION_RENDER['quality-management'])SECTION_RENDER['quality-management']();});
    });
  }

  function injectWorkspacePanel(){
    if(by('reliabilityPanel'))return;
    const nav=by('nav');if(!nav)return;
    const panel=document.createElement('aside');panel.id='reliabilityPanel';panel.className='reliability-panel';
    panel.innerHTML='<button type="button" class="reliability-panel-toggle" id="reliabilityPanelToggle" aria-expanded="false" aria-controls="reliabilityPanelBody" data-i18n-aria-label="reliability.panelToggle">'+
      '<span class="reliability-panel-label"><strong data-i18n="reliability.workspace"></strong><small id="reliabilityPanelSummary"></small></span><span class="reliability-workspace-badge" id="reliabilityBadge"></span><span class="reliability-panel-chevron" aria-hidden="true"></span></button>'+
      '<div class="reliability-panel-body" id="reliabilityPanelBody" hidden>'+
      '<div class="reliability-field"><label for="reliabilityPeriod" data-i18n="reliability.period"></label><select id="reliabilityPeriod"><option value="month" data-i18n="reliability.month"></option><option value="quarter" data-i18n="reliability.quarter"></option><option value="year" data-i18n="reliability.year"></option><option value="custom" data-i18n="reliability.custom"></option></select></div>'+
      '<div class="reliability-date-range" id="reliabilityCustomDates" hidden><div class="reliability-field"><label for="reliabilityDateFrom" data-i18n="reliability.dateFrom"></label><input type="date" id="reliabilityDateFrom"></div><div class="reliability-field"><label for="reliabilityDateTo" data-i18n="reliability.dateTo"></label><input type="date" id="reliabilityDateTo"></div></div>'+
      '<span class="reliability-period-error" id="reliabilityPeriodError" role="alert" aria-live="polite"></span><button type="button" class="reliability-period-apply" id="reliabilityPeriodApply" data-i18n="reliability.periodApply"></button>'+
      '<p class="reliability-currency-note" data-i18n="reliability.currencyNote"></p><p class="reliability-storage-note" data-i18n="reliability.storageNote"></p>'+
      '<div class="reliability-actions"><button type="button" class="reliability-action" id="reliabilityExport" data-i18n="reliability.export"></button><button type="button" class="reliability-action" id="reliabilityImport" data-i18n="reliability.import"></button><button type="button" class="reliability-action is-danger" id="reliabilityClear" data-i18n="reliability.clear"></button></div>'+
      '<input type="file" id="reliabilityImportFile" accept="application/json,.json" hidden><span class="reliability-save-state" id="reliabilitySaveState" aria-live="polite"></span></div>';
    const sidebarFoot=document.querySelector('.sidebar-foot');
    if(sidebarFoot)sidebarFoot.before(panel);else nav.after(panel);
    const current=document.querySelector('.site-header-current');
    if(current&&!by('reliabilityContextPill')){const pill=document.createElement('span');pill.id='reliabilityContextPill';pill.className='reliability-context-pill';current.appendChild(pill);}
  }

  function setWorkspacePanelOpen(open,persist){
    const panel=by('reliabilityPanel'),body=by('reliabilityPanelBody'),toggle=by('reliabilityPanelToggle');if(!panel||!body||!toggle)return;
    panel.classList.toggle('is-open',open);body.hidden=!open;toggle.setAttribute('aria-expanded',String(open));
    if(persist)saveSettings({panelOpen:open});
  }

  function updateCustomDateFields(){
    const custom=selectedPeriod()==='custom',wrap=by('reliabilityCustomDates'),from=by('reliabilityDateFrom'),to=by('reliabilityDateTo'),error=by('reliabilityPeriodError');
    if(wrap)wrap.hidden=!custom;[from,to].forEach(input=>{if(input){input.required=custom;input.removeAttribute('aria-invalid');}});if(from&&to){from.max=to.value||'';to.min=from.value||'';}if(error)error.textContent='';
  }

  function formatPeriodDate(value){if(!value)return '';try{return new Date(value+'T00:00:00').toLocaleDateString(localeCode(),{day:'2-digit',month:'2-digit',year:'numeric'});}catch(_error){return value;}}
  function periodText(){const key={month:'reliability.month',quarter:'reliability.quarter',year:'reliability.year',custom:'reliability.custom'}[currentPeriod()]||'reliability.year';return currentPeriod()==='custom'&&appliedDateFrom&&appliedDateTo?t(key)+': '+formatPeriodDate(appliedDateFrom)+'–'+formatPeriodDate(appliedDateTo):t(key);}

  function updateContextPill(){
    const value=periodText()+' · '+currencyCode(),pill=by('reliabilityContextPill'),summary=by('reliabilityPanelSummary');if(pill)pill.textContent=value;if(summary)summary.textContent=value;
  }

  function applyPeriodSelection(){
    const period=selectedPeriod(),from=by('reliabilityDateFrom'),to=by('reliabilityDateTo'),error=by('reliabilityPeriodError'),fromValue=from?from.value:'',toValue=to?to.value:'';
    const valid=period!=='custom'||(fromValue&&toValue&&fromValue<=toValue);
    if(!valid){if(error)error.textContent=t('reliability.dateInvalid');[from,to].forEach(input=>{if(input)input.setAttribute('aria-invalid','true');});setWorkspacePanelOpen(true,false);return;}
    appliedPeriod=period;appliedDateFrom=period==='custom'?fromValue:'';appliedDateTo=period==='custom'?toValue:'';
    saveSettings({period:appliedPeriod,dateFrom:appliedDateFrom,dateTo:appliedDateTo});updateCustomDateFields();updateContextPill();saveWorkspace();setWorkspacePanelOpen(false,true);
  }

  function updateToggleA11y(){
    document.querySelectorAll('#langToggle button[data-lang]').forEach(button=>button.setAttribute('aria-pressed',String(button.classList.contains('active'))));
    document.querySelectorAll('#currencyToggle button[data-cur]').forEach(button=>{const meta=CURRENCIES[button.dataset.cur];if(meta)button.dataset.currencyCode=meta.code;button.setAttribute('aria-pressed',String(button.classList.contains('active')));button.title=t('reliability.currencyNote');});
  }

  function applyAccessibility(){
    document.querySelectorAll('button:not([type])').forEach(button=>button.type='button');
    document.querySelectorAll('label:not([for])').forEach(label=>{
      const parent=label.parentElement;
      const control=label.querySelector('input,select,textarea')||(parent&&parent.querySelector(':scope > input, :scope > select, :scope > textarea'));
      if(control&&control.id)label.htmlFor=control.id;
    });
    document.querySelectorAll('canvas').forEach(canvas=>{
      if(!canvas.getAttribute('role'))canvas.setAttribute('role','img');
      const box=canvas.closest('.chart-box,.panel,.section');
      const title=box&&box.querySelector('.panel-title,.section-title');
      canvas.setAttribute('aria-label',title?title.textContent.trim():t('reliability.context'));
    });
    document.querySelectorAll('table').forEach(table=>{
      const box=table.closest('.panel,.section');const title=box&&box.querySelector('.panel-title,.section-title');
      if(title)table.setAttribute('aria-label',title.textContent.trim());
    });
    document.querySelectorAll('.section').forEach(section=>{const title=section.querySelector('.section-title');if(title){if(!title.id)title.id=section.id+'-title';section.setAttribute('aria-labelledby',title.id);}});
    document.querySelectorAll('.nav-group-toggle').forEach((button,index)=>{if(!button.id)button.id='nav-group-toggle-'+index;const panel=button.nextElementSibling;if(panel&&panel.classList.contains('nav-group-items'))panel.setAttribute('aria-labelledby',button.id);});
    document.querySelectorAll('.modal-backdrop').forEach(modal=>{modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-hidden',String(!modal.classList.contains('open')));const title=modal.querySelector('.modal-title');if(title){if(!title.id)title.id=modal.id+'-title';modal.setAttribute('aria-labelledby',title.id);}});
    document.querySelectorAll('.plan-card').forEach(card=>{card.setAttribute('role','radio');card.tabIndex=0;card.setAttribute('aria-checked',String(card.classList.contains('selected')));});
    updateToggleA11y();
  }

  function applyConstraints(){
    ['nps_promoters','nps_detractors','hra_promoters','hra_detractors','dx_optProb','dx_baseProb','dx_pessProb','ue_grossMargin','sl_winrate','ad_margin','pf_taxRate','p_mTax','cs_taxRate','bn_rate','bn_cap','mx_marginA','mx_marginB','mx_marginC'].forEach(id=>{const input=by(id);if(input){input.min='0';input.max='100';}});
    ['be_fixed','be_price','be_varcost','be_actualSales','ue_spend','ue_newcust','ue_check','ue_freq','ue_years','ue_serviceCost','ue_visitors','ab_visitorsA','ab_conversionsA','ab_visitorsB','ab_conversionsB','hf_applied','hf_screened','hf_interviewed','hf_offered','hf_hired','px_available','px_demand','px_wip','px_completed','px_run','px_planned','px_ideal','px_total','px_good'].forEach(id=>{const input=by(id);if(input&&!input.hasAttribute('min'))input.min='0';});
  }

  function setupModalA11y(){
    const originalOpen=window.openModal;
    const originalClose=window.closeModal;
    window.openModal=function(id){lastModalFocus=document.activeElement;if(typeof originalOpen==='function')originalOpen(id);const modal=by(id);if(!modal)return;modal.setAttribute('aria-hidden','false');const focusable=modal.querySelector('input,button,select,textarea,[tabindex="0"]');if(focusable)setTimeout(()=>focusable.focus(),0);};
    window.closeModal=function(id){if(typeof originalClose==='function')originalClose(id);const modal=by(id);if(modal)modal.setAttribute('aria-hidden','true');if(lastModalFocus&&typeof lastModalFocus.focus==='function')lastModalFocus.focus();};
    document.addEventListener('keydown',event=>{
      const modal=document.querySelector('.modal-backdrop.open');if(!modal)return;
      if(event.key==='Escape'){event.preventDefault();window.closeModal(modal.id);return;}
      if(event.key!=='Tab')return;
      const items=Array.from(modal.querySelectorAll('button,input,select,textarea,[tabindex="0"]')).filter(el=>!el.disabled&&el.offsetParent!==null);
      if(!items.length)return;const first=items[0],last=items[items.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    });
    document.querySelectorAll('.plan-card').forEach(card=>card.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();card.click();document.querySelectorAll('.plan-card').forEach(item=>item.setAttribute('aria-checked',String(item.classList.contains('selected'))));}}));
    document.addEventListener('click',event=>{
      if(event.target.classList&&event.target.classList.contains('modal-backdrop')){event.target.setAttribute('aria-hidden','true');if(lastModalFocus&&typeof lastModalFocus.focus==='function')lastModalFocus.focus();}
      if(event.target.closest&&event.target.closest('.plan-card'))setTimeout(()=>document.querySelectorAll('.plan-card').forEach(item=>item.setAttribute('aria-checked',String(item.classList.contains('selected')))),0);
    });
  }

  function updateWorkspaceBadge(){
    const badge=by('reliabilityBadge');if(!badge)return;
    badge.textContent=t(workspaceTouched?'reliability.userData':'reliability.demo');
    badge.classList.toggle('is-user',workspaceTouched);
    document.querySelectorAll('.reliability-demo-chip').forEach(chip=>chip.hidden=workspaceTouched);
    updateContextPill();
  }

  function addDemoChips(){
    document.querySelectorAll('.section-head').forEach(head=>{if(head.querySelector('.reliability-demo-chip'))return;const chip=document.createElement('span');chip.className='reliability-demo-chip';chip.setAttribute('data-i18n','reliability.demo');chip.textContent=t('reliability.demo');head.appendChild(chip);});
  }

  function addBenchmarkCautions(){
    ['sec-finhealth','sec-debt','sec-hr'].forEach(id=>{const section=by(id);if(!section||section.querySelector('.reliability-benchmark-note'))return;const note=document.createElement('p');note.className='note reliability-benchmark-note';note.setAttribute('data-i18n','reliability.benchmarkCaution');note.textContent=t('reliability.benchmarkCaution');const panel=section.querySelector('.panel');if(panel)panel.appendChild(note);});
  }

  function fieldLabel(input){
    if(input&&input.labels&&input.labels.length)return input.labels[0].textContent.trim();
    const label=input.id&&document.querySelector('label[for="'+CSS.escape(input.id)+'"]');
    return label?label.textContent.trim():(input.getAttribute('aria-label')||input.id||input.name||'—');
  }
  function sectionFor(id){const el=by(id);return el&&el.closest('.section');}
  function issue(list,id,key,scope){
    const section=sectionFor(id);
    if(!section||(scope&&section!==scope))return;
    list.push({section,key,ids:Array.prototype.slice.call(arguments,4)});
  }
  function sequenceInvalid(ids){const values=ids.map(num);return values.some((value,index)=>index>0&&value>values[index-1]);}

  function validateScope(scope){
    const issues=[];
    const root=scope||document;
    root.querySelectorAll('.reliability-validation').forEach(box=>box.remove());
    root.querySelectorAll('.reliability-invalid').forEach(el=>{el.classList.remove('reliability-invalid');el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby');});
    root.querySelectorAll('input[type="number"]').forEach(input=>{
      if(input.value==='')return;const value=parseFloat(input.value),min=input.min===''?null:parseFloat(input.min),max=input.max===''?null:parseFloat(input.max);
      if(!isFinite(value)||(min!==null&&value<min)||(max!==null&&value>max)){const section=input.closest('.section');if(section&&(!scope||section===scope))issues.push({section,key:'reliability.rangeError',field:fieldLabel(input),ids:[input.id]});}
    });
    if(by('be_price')&&num('be_price')<=num('be_varcost'))issue(issues,'be_price','reliability.breakEvenInvalid',scope,'be_price','be_varcost');
    if(by('nps_promoters')&&num('nps_promoters')+num('nps_detractors')>100)issue(issues,'nps_promoters','reliability.npsInvalid',scope,'nps_promoters','nps_detractors');
    if(by('hra_promoters')&&num('hra_promoters')+num('hra_detractors')>100)issue(issues,'hra_promoters','reliability.npsInvalid',scope,'hra_promoters','hra_detractors');
    [['ad_impressions','ad_clicks','ad_leads','ad_conversions'],['hf_applied','hf_screened','hf_interviewed','hf_offered','hf_hired'],['adv_fun_impr','adv_fun_clicks','adv_fun_leads','adv_fun_mql','adv_fun_sql','adv_fun_deals'],['adv_ch_affected','adv_ch_aware','adv_ch_understand','adv_ch_trained','adv_ch_using','adv_ch_sustained']].forEach(ids=>{if(by(ids[0])&&sequenceInvalid(ids))issue(issues,ids[0],'reliability.sequenceError',scope,...ids);});
    if(by('ab_visitorsA')&&(num('ab_conversionsA')>num('ab_visitorsA')||num('ab_conversionsB')>num('ab_visitorsB')))issue(issues,'ab_visitorsA','reliability.abInvalid',scope,'ab_visitorsA','ab_conversionsA','ab_visitorsB','ab_conversionsB');
    if(by('px_run')&&(num('px_run')>num('px_planned')||num('px_good')>num('px_total')||num('px_ideal')*num('px_total')>num('px_run')))issue(issues,'px_run','reliability.oeeInvalid',scope,'px_run','px_planned','px_good','px_total','px_ideal');
    if(by('dx_optProb')&&Math.abs(num('dx_optProb')+num('dx_baseProb')+num('dx_pessProb')-100)>.001)issue(issues,'dx_optProb','reliability.probabilityInvalid',scope,'dx_optProb','dx_baseProb','dx_pessProb');
    [['ch_lost','ch_start'],['ue_newcust','ue_visitors'],['cx_satisfied','cx_surveys'],['cx_easy','cx_cesTotal'],['cx_repeat','cx_contacts'],['cx_firstResolved','cx_cases'],['cx_slaMet','cx_cases'],['hra_offersAccepted','hra_offersTotal'],['inv_fulfilled','inv_total'],['qx_defects','qx_inspected'],['qx_firstPass','qx_inspected']].forEach(pair=>{if(by(pair[0])&&num(pair[0])>num(pair[1]))issue(issues,pair[0],'reliability.countInvalid',scope,pair[0],pair[1]);});
    const grouped=new Map();
    issues.forEach(item=>{if(!grouped.has(item.section))grouped.set(item.section,[]);grouped.get(item.section).push(item);(item.ids||[]).forEach(id=>{const input=by(id);if(input){input.classList.add('reliability-invalid');input.setAttribute('aria-invalid','true');}});});
    grouped.forEach((items,section)=>{
      const box=document.createElement('div');box.className='reliability-validation';box.id=section.id+'-validation';box.setAttribute('role','alert');
      const messages=[];items.forEach(item=>{let message=t(item.key);if(item.field)message=message.replace('{field}',item.field);if(!messages.includes(message))messages.push(message);});
      const esc=window.MGMT_DOM&&window.MGMT_DOM.escapeHtml?window.MGMT_DOM.escapeHtml:(v=>String(v).replace(/[&<>]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[char])));
      box.innerHTML='<strong>'+esc(t('reliability.validationTitle'))+'</strong><ul>'+messages.map(message=>'<li>'+esc(message)+'</li>').join('')+'</ul>';
      const head=section.querySelector('.section-head');if(head)head.after(box);else section.prepend(box);
      items.forEach(item=>(item.ids||[]).forEach(id=>{const input=by(id);if(input)input.setAttribute('aria-describedby',box.id);}));
    });
    return issues;
  }

  function validateAll(){return validateScope(null);}
  function validateActive(){const active=document.querySelector('.section.active');return validateScope(active||null);}
  function scheduleValidate(){clearTimeout(validateTimer);validateTimer=setTimeout(validateActive,180);}

  function collectControls(){
    const result={};
    document.querySelectorAll('input[id],textarea[id],select[id]').forEach(control=>{
      if(control.type==='file'||control.id.indexOf('reliability')===0)return;
      result[control.id]={value:control.value,checked:!!control.checked,type:control.type||control.tagName.toLowerCase()};
    });
    return result;
  }

  function collectBaseState(){
    const state={};
    if(typeof BSC_STATE!=='undefined')state.bsc=clone(BSC_STATE);
    if(typeof KPI_STATE!=='undefined')state.kpi=clone(KPI_STATE);
    if(typeof OKR_STATE!=='undefined')state.okr=clone(OKR_STATE);
    if(typeof CHECK_STATE!=='undefined')state.checklist=clone(CHECK_STATE);
    if(typeof RACI_STATE!=='undefined')state.raci=clone(RACI_STATE);
    if(typeof KANBAN_STATE!=='undefined')state.kanban=clone(KANBAN_STATE);
    if(typeof BUDGET_STATE!=='undefined')state.budget=clone(BUDGET_STATE);
    if(typeof SMART_STATE!=='undefined')state.smart=clone(SMART_STATE);
    if(typeof TIMELOG_STATE!=='undefined')state.timelog=clone(TIMELOG_STATE);
    return state;
  }

  function restoreBaseState(state){
    if(!state)return;const replace=(target,value)=>{if(Array.isArray(value))target.splice(0,target.length,...clone(value));};
    if(typeof BSC_STATE!=='undefined')replace(BSC_STATE,state.bsc);
    if(typeof KPI_STATE!=='undefined')replace(KPI_STATE,state.kpi);
    if(typeof OKR_STATE!=='undefined')replace(OKR_STATE,state.okr);
    if(typeof CHECK_STATE!=='undefined')replace(CHECK_STATE,state.checklist);
    if(typeof RACI_STATE!=='undefined')replace(RACI_STATE,state.raci);
    if(typeof KANBAN_STATE!=='undefined'&&state.kanban)Object.keys(KANBAN_STATE).forEach(key=>{KANBAN_STATE[key]=clone(state.kanban[key]||[]);});
    if(typeof BUDGET_STATE!=='undefined')replace(BUDGET_STATE,state.budget);
    if(typeof SMART_STATE!=='undefined'&&state.smart)Object.assign(SMART_STATE,state.smart);
    if(typeof TIMELOG_STATE!=='undefined')replace(TIMELOG_STATE,state.timelog);
  }

  function collectAdapters(){const data={};Object.entries(window.MGMT_RELIABILITY_ADAPTERS||{}).forEach(([name,adapter])=>{try{data[name]=adapter.get();}catch(_error){}});return data;}
  function restoreAdapters(data){Object.entries(data||{}).forEach(([name,value])=>{const adapter=(window.MGMT_RELIABILITY_ADAPTERS||{})[name];if(adapter&&typeof adapter.restore==='function'){try{adapter.restore(value);}catch(_error){}}});}
  function workspaceData(){return {version:VERSION,savedAt:new Date().toISOString(),locale:currentLang,currency:currencyCode(),currencySymbol:typeof CUR==='string'?CUR:'₽',period:currentPeriod(),dateFrom:appliedDateFrom,dateTo:appliedDateTo,section:typeof currentSection==='string'?currentSection:'overview',touched:workspaceTouched,controls:collectControls(),baseState:collectBaseState(),adapters:collectAdapters()};}

  function setSaveState(key){const el=by('reliabilitySaveState');if(el)el.textContent=t(key);}
  function saveWorkspace(){
    if(restoring)return;try{const snapshot=workspaceData();localStorage.setItem(STORAGE_KEY,JSON.stringify(snapshot));saveSettings({locale:currentLang,currency:currencyCode(),currencySymbol:CUR,period:currentPeriod(),dateFrom:appliedDateFrom,dateTo:appliedDateTo});setSaveState('reliability.saved');window.dispatchEvent(new CustomEvent('management:workspace-saved',{detail:{workspace:snapshot}}));}catch(_error){setSaveState('reliability.saveError');}
  }
  function scheduleSave(){clearTimeout(saveTimer);saveTimer=setTimeout(saveWorkspace,350);}

  function runAllRenderers(){
    const seen=new Set();Object.values(SECTION_RENDER||{}).forEach(fn=>{if(typeof fn==='function'&&!seen.has(fn)){seen.add(fn);try{fn();}catch(_error){}}});
    ['renderBsc','renderKpi','renderOkr','renderChecklist','renderRaci','renderKanban','renderBudget','renderSmart','renderTimelog'].forEach(name=>{try{if(typeof window[name]==='function')window[name]();}catch(_error){}});
  }

  function applyControlState(controls){
    Object.entries(controls||{}).forEach(([id,data])=>{const control=by(id);if(!control||!data)return;if(control.type==='checkbox'||control.type==='radio')control.checked=!!data.checked;else control.value=data.value;});
  }

  function restoreWorkspace(data){
    if(!data||data.version!==VERSION)return false;restoring=true;
    try{
      workspaceTouched=!!data.touched;
      restoreBaseState(data.baseState);restoreAdapters(data.adapters);applyControlState(data.controls);
      const symbol=data.currencySymbol&&CURRENCIES[data.currencySymbol]?data.currencySymbol:'₽';CUR=symbol;
      const currencyButton=document.querySelector('#currencyToggle button[data-cur="'+symbol.replace(/"/g,'')+'"]');
      if(currencyButton){document.querySelectorAll('#currencyToggle button').forEach(button=>button.classList.toggle('active',button===currencyButton));}
      appliedPeriod=['month','quarter','year','custom'].includes(data.period)?data.period:'year';appliedDateFrom=data.dateFrom||'';appliedDateTo=data.dateTo||'';
      if(by('reliabilityPeriod'))by('reliabilityPeriod').value=appliedPeriod;if(by('reliabilityDateFrom'))by('reliabilityDateFrom').value=appliedDateFrom;if(by('reliabilityDateTo'))by('reliabilityDateTo').value=appliedDateTo;updateCustomDateFields();
      if(data.locale&&TRANSLATIONS[data.locale]){document.querySelectorAll('#langToggle button').forEach(button=>button.classList.toggle('active',button.dataset.lang===data.locale));applyTranslations(data.locale);}
      runAllRenderers();if(data.section&&by('sec-'+data.section)&&typeof goTo==='function')goTo(data.section);applyAccessibility();updateWorkspaceBadge();updateToggleA11y();validateAll();
      return true;
    }finally{restoring=false;}
  }

  function exportWorkspace(){saveWorkspace();const blob=new Blob([JSON.stringify(workspaceData(),null,2)],{type:'application/json;charset=utf-8'});const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='management-workspace-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(link);link.click();setTimeout(()=>{URL.revokeObjectURL(link.href);link.remove();},0);}
  function importWorkspace(file){if(!file)return;const reader=new FileReader();reader.onload=()=>{const data=safeJson(String(reader.result||''),null);if(!data||!restoreWorkspace(data)){setSaveState('reliability.invalidImport');return;}saveWorkspace();setSaveState('reliability.imported');};reader.readAsText(file,'UTF-8');}
  function clearWorkspace(){if(!window.confirm(t('reliability.clearConfirm')))return;try{const keys=[];for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key&&(key.indexOf('management-')===0||key===SETTINGS_KEY))keys.push(key);}keys.forEach(key=>localStorage.removeItem(key));}catch(_error){}window.location.reload();}

  function restoreSettingsAndWorkspace(){
    const savedSettings=settings();
    appliedPeriod=['month','quarter','year','custom'].includes(savedSettings.period)?savedSettings.period:'year';appliedDateFrom=savedSettings.dateFrom||'';appliedDateTo=savedSettings.dateTo||'';
    if(by('reliabilityPeriod'))by('reliabilityPeriod').value=appliedPeriod;if(by('reliabilityDateFrom'))by('reliabilityDateFrom').value=appliedDateFrom;if(by('reliabilityDateTo'))by('reliabilityDateTo').value=appliedDateTo;updateCustomDateFields();setWorkspacePanelOpen(savedSettings.panelOpen===true,false);
    let saved=null;try{saved=safeJson(localStorage.getItem(STORAGE_KEY)||'null',null);}catch(_error){}
    if(saved&&restoreWorkspace(saved))return;
    workspaceTouched=false;
    const locale=savedSettings.locale&&TRANSLATIONS[savedSettings.locale]?savedSettings.locale:currentLang;
    document.querySelectorAll('#langToggle button').forEach(button=>button.classList.toggle('active',button.dataset.lang===locale));applyTranslations(locale);
    const symbol=savedSettings.currencySymbol&&CURRENCIES[savedSettings.currencySymbol]?savedSettings.currencySymbol:'₽';CUR=symbol;
    document.querySelectorAll('#currencyToggle button').forEach(button=>button.classList.toggle('active',button.dataset.cur===symbol));
    runAllRenderers();updateWorkspaceBadge();updateToggleA11y();validateAll();
  }

  function normalizeDigits(value){return String(value).replace(/[۰-۹]/g,char=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(char))).replace(/[٠-٩]/g,char=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(char))).replace(/٫/g,'.').replace(/٬/g,'');}
  function setupEvents(){
    document.addEventListener('input',event=>{
      const control=event.target;if(!(control instanceof HTMLInputElement||control instanceof HTMLTextAreaElement||control instanceof HTMLSelectElement))return;
      if(control.matches('input[type="number"]')){const normalized=normalizeDigits(control.value);if(normalized!==control.value)control.value=normalized;}
      if(!control.closest('#reliabilityPanel')&&!control.closest('#langToggle')&&!control.closest('#currencyToggle')){workspaceTouched=true;updateWorkspaceBadge();}
      scheduleValidate();scheduleSave();
    });
    document.addEventListener('change',event=>{const control=event.target;if(control&&(control.id==='reliabilityPeriod'||control.id==='reliabilityDateFrom'||control.id==='reliabilityDateTo')){updateCustomDateFields();validateActive();return;}scheduleValidate();scheduleSave();});
    document.addEventListener('paste',event=>{const control=event.target;if(!control.matches||!control.matches('input[type="number"]'))return;const text=event.clipboardData&&event.clipboardData.getData('text');const normalized=normalizeDigits(text||'');if(text&&normalized!==text){event.preventDefault();control.value=normalized;control.dispatchEvent(new Event('input',{bubbles:true}));}});
    document.addEventListener('click',event=>{if(event.target.closest&&event.target.closest('.nav-item,.overview-card,[data-site-home]'))setTimeout(()=>{validateActive();},0);});
    by('langToggle').addEventListener('click',()=>setTimeout(()=>{saveSettings({locale:currentLang});updateToggleA11y();applyAccessibility();updateWorkspaceBadge();validateAll();scheduleSave();},0));
    by('currencyToggle').addEventListener('click',()=>setTimeout(()=>{saveSettings({currency:currencyCode(),currencySymbol:CUR});updateToggleA11y();updateContextPill();scheduleSave();},0));
    by('reliabilityPanelToggle').addEventListener('click',()=>setWorkspacePanelOpen(!by('reliabilityPanel').classList.contains('is-open'),true));
    by('reliabilityPeriodApply').addEventListener('click',applyPeriodSelection);
    by('reliabilityExport').addEventListener('click',exportWorkspace);
    by('reliabilityImport').addEventListener('click',()=>by('reliabilityImportFile').click());
    by('reliabilityImportFile').addEventListener('change',event=>{importWorkspace(event.target.files[0]);event.target.value='';});
    by('reliabilityClear').addEventListener('click',clearWorkspace);
    window.addEventListener('beforeunload',saveWorkspace);
  }

  if(typeof window.MGMT_BOOT!=='undefined')window.MGMT_BOOT.ready=true;
  injectQualityThresholds();injectWorkspacePanel();addDemoChips();addBenchmarkCautions();applyConstraints();applyAccessibility();setupModalA11y();
  document.querySelectorAll('input[type="number"]').forEach(input=>{if(!input.inputMode)input.inputMode='decimal';});
  restoreSettingsAndWorkspace();setupEvents();
  if(SECTION_RENDER['quality-management'])SECTION_RENDER['quality-management']();
  applyTranslations(currentLang);applyAccessibility();updateWorkspaceBadge();validateAll();
  window.MANAGEMENT_RELIABILITY={version:VERSION,save:saveWorkspace,restore:restoreWorkspace,validate:validateAll,validateActive:validateActive,exportData:workspaceData};
})();
