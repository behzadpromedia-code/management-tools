(function(){
  'use strict';

  const LANGS = ['ru','en','de','fa'];
  const tr = (key, ru, en, de, fa) => {
    if(typeof TRANSLATIONS === 'undefined') return;
    [ru,en,de,fa].forEach((value,index) => { TRANSLATIONS[LANGS[index]][key] = value; });
  };

  tr('nav.profile','Данные компании','Company data','Unternehmensdaten','داده‌های شرکت');
  tr('pw.kicker','Единый профиль данных','Single data profile','Zentrales Datenprofil','پروفایل یکپارچه داده');
  tr('pw.title','Введите данные компании один раз','Enter company data once','Unternehmensdaten einmal eingeben','داده‌های شرکت را یک‌بار وارد کنید');
  tr('pw.lead','Загрузите файл или заполните показатели вручную. После проверки данные можно одним действием перенести во все связанные калькуляторы.','Upload a file or enter the metrics manually. After review, apply the data to every connected calculator in one step.','Laden Sie eine Datei hoch oder erfassen Sie die Kennzahlen manuell. Nach der Prüfung lassen sich die Daten mit einem Schritt in alle verbundenen Rechner übernehmen.','فایل را بارگذاری کنید یا شاخص‌ها را دستی وارد کنید. پس از بررسی، داده‌ها را با یک اقدام به همه محاسبه‌گرهای مرتبط منتقل کنید.');
  tr('pw.private','Данные сохраняются только в этом браузере и никуда не отправляются.','Your data stays in this browser and is not sent anywhere.','Ihre Daten bleiben in diesem Browser und werden nirgendwohin gesendet.','داده‌های شما فقط در همین مرورگر ذخیره می‌شوند و به جایی ارسال نمی‌شوند.');
  tr('pw.step1','Загрузка','Import','Import','بارگذاری');
  tr('pw.step1sub','CSV, TXT или вручную','CSV, TXT or manual','CSV, TXT oder manuell','CSV، TXT یا دستی');
  tr('pw.step2','Проверка','Review','Prüfung','بررسی');
  tr('pw.step2sub','Сверьте показатели','Verify the metrics','Kennzahlen prüfen','کنترل شاخص‌ها');
  tr('pw.step3','Применение','Apply','Übernehmen','اعمال');
  tr('pw.step3sub','Заполните калькуляторы','Fill calculators','Rechner befüllen','تکمیل محاسبه‌گرها');
  tr('pw.importTitle','Импорт из файла','Import from file','Aus Datei importieren','بارگذاری از فایل');
  tr('pw.importDesc','Поддерживаются файлы из Excel, Google Sheets и обычные текстовые таблицы.','Files from Excel, Google Sheets and plain text tables are supported.','Dateien aus Excel, Google Sheets und einfache Texttabellen werden unterstützt.','فایل‌های Excel، Google Sheets و جدول‌های متنی ساده پشتیبانی می‌شوند.');
  tr('pw.dropTitle','Перетащите файл сюда','Drop your file here','Datei hier ablegen','فایل را اینجا رها کنید');
  tr('pw.dropOr','или выберите его на устройстве','or choose it on your device','oder auf Ihrem Gerät auswählen','یا آن را از دستگاه انتخاب کنید');
  tr('pw.browse','Выбрать CSV / TXT','Choose CSV / TXT','CSV / TXT auswählen','انتخاب CSV / TXT');
  tr('pw.supported','До 1 МБ · UTF-8, Windows-1251 и Windows-1256','Up to 1 MB · UTF-8, Windows-1251 and Windows-1256','Bis 1 MB · UTF-8, Windows-1251 und Windows-1256','تا ۱ مگابایت · UTF-8، Windows-1251 و Windows-1256');
  tr('pw.sample','Скачать готовый пример','Download a ready sample','Beispieldatei herunterladen','دریافت فایل نمونه');
  tr('pw.noFile','Файл ещё не выбран','No file selected yet','Noch keine Datei ausgewählt','هنوز فایلی انتخاب نشده است');
  tr('pw.formatTitle','Как подготовить файл','How to prepare the file','So bereiten Sie die Datei vor','روش آماده‌سازی فایل');
  tr('pw.formatText','Один показатель в строке: название и значение. Можно использовать запятую, точку с запятой, двоеточие или табуляцию. Заголовок необязателен.','Use one metric per row: name and value. Comma, semicolon, colon or tab separators are accepted. A header is optional.','Eine Kennzahl pro Zeile: Bezeichnung und Wert. Komma, Semikolon, Doppelpunkt oder Tabulator sind möglich. Eine Kopfzeile ist optional.','در هر سطر یک شاخص بنویسید: نام و مقدار. جداکننده می‌تواند ویرگول، نقطه‌ویرگول، دونقطه یا تب باشد. سطر عنوان اختیاری است.');
  tr('pw.formatExample1','Выручка,10000000','Revenue,10000000','Umsatz,10000000','درآمد فروش,10000000');
  tr('pw.formatExample2','Число сотрудников: 120','Headcount: 120','Anzahl Mitarbeitende: 120','تعداد کارکنان: ۱۲۰');
  tr('pw.previewTitle','Предварительная проверка','Import preview','Importvorschau','پیش‌نمایش و بررسی');
  tr('pw.recognized','Распознано','Recognized','Erkannt','شناسایی‌شده');
  tr('pw.attention','Требуют внимания','Need attention','Zu prüfen','نیازمند بررسی');
  tr('pw.encoding','Кодировка','Encoding','Kodierung','کدگذاری');
  tr('pw.sourceCol','В файле','In file','In der Datei','در فایل');
  tr('pw.matchCol','Показатель','Metric','Kennzahl','شاخص');
  tr('pw.valueCol','Значение','Value','Wert','مقدار');
  tr('pw.statusCol','Статус','Status','Status','وضعیت');
  tr('pw.rowOk','Готово','Ready','Bereit','آماده');
  tr('pw.rowUnknown','Не найдено','Not matched','Nicht erkannt','شناسایی نشد');
  tr('pw.rowInvalid','Неверное число','Invalid number','Ungültige Zahl','عدد نامعتبر');
  tr('pw.rowDuplicate','Повтор — взято последнее','Duplicate — last used','Duplikat — letzter Wert','تکراری — مقدار آخر');
  tr('pw.useValues','Перенести распознанные значения','Use recognized values','Erkannte Werte übernehmen','استفاده از مقادیر شناسایی‌شده');
  tr('pw.fileTooLarge','Файл больше 1 МБ. Сохраните только таблицу с ключевыми показателями.','The file is over 1 MB. Keep only the table with key metrics.','Die Datei ist größer als 1 MB. Speichern Sie nur die Tabelle mit den wichtigsten Kennzahlen.','حجم فایل بیش از ۱ مگابایت است. فقط جدول شاخص‌های اصلی را نگه دارید.');
  tr('pw.fileReadError','Не удалось прочитать файл. Попробуйте сохранить его как CSV UTF-8.','The file could not be read. Try saving it as CSV UTF-8.','Die Datei konnte nicht gelesen werden. Speichern Sie sie als CSV UTF-8.','فایل خوانده نشد. آن را با قالب CSV UTF-8 ذخیره کنید.');
  tr('pw.noneRecognized','Показатели не распознаны. Сверьте названия с примером файла.','No metrics were recognized. Compare the names with the sample file.','Es wurden keine Kennzahlen erkannt. Vergleichen Sie die Bezeichnungen mit der Beispieldatei.','هیچ شاخصی شناسایی نشد. نام‌ها را با فایل نمونه مقایسه کنید.');
  tr('pw.fileReady','Файл проверен. Сначала просмотрите строки, затем перенесите значения в форму.','File checked. Review the rows, then use the values in the form.','Datei geprüft. Kontrollieren Sie die Zeilen und übernehmen Sie anschließend die Werte.','فایل بررسی شد. ابتدا سطرها را کنترل و سپس مقادیر را به فرم منتقل کنید.');
  tr('pw.valuesUsed','Значения перенесены. Проверьте их перед применением.','Values added. Review them before applying.','Werte übernommen. Prüfen Sie sie vor der Anwendung.','مقادیر منتقل شدند. پیش از اعمال، آن‌ها را بررسی کنید.');
  tr('pw.dataTitle','Проверьте данные','Review company data','Unternehmensdaten prüfen','بررسی داده‌های شرکت');
  tr('pw.dataDesc','Пустые поля можно оставить незаполненными — будут применены только указанные значения.','Fields may be left blank — only entered values will be applied.','Felder dürfen leer bleiben — nur eingetragene Werte werden übernommen.','می‌توانید بعضی فیلدها را خالی بگذارید؛ فقط مقادیر واردشده اعمال می‌شوند.');
  tr('pw.completeness','Заполнено','Completed','Ausgefüllt','تکمیل‌شده');
  tr('pw.fields','показателей','metrics','Kennzahlen','شاخص');
  tr('pw.validation','Проверка','Validation','Prüfung','اعتبارسنجی');
  tr('pw.noErrors','Ошибок нет','No errors','Keine Fehler','بدون خطا');
  tr('pw.autoCalc','Авторасчёт','Auto calculation','Automatische Berechnung','محاسبه خودکار');
  tr('pw.autoOn','включён','on','aktiv','فعال');
  tr('pw.financialGroup','Финансовый результат','Financial performance','Finanzergebnis','عملکرد مالی');
  tr('pw.balanceGroup','Баланс и команда','Balance sheet and team','Bilanz und Team','ترازنامه و تیم');
  tr('pw.currency','Денежные значения','Money values','Geldwerte','مقادیر پولی');
  tr('pw.autoBadge','Авто','Auto','Auto','خودکار');
  tr('pw.resetAuto','Вернуть автоматический расчёт EBIT и чистой прибыли','Restore automatic EBIT and net profit calculation','Automatische Berechnung von EBIT und Nettogewinn wiederherstellen','بازگردانی محاسبه خودکار EBIT و سود خالص');
  tr('pw.fieldRevenue','Выручка','Revenue','Umsatz','درآمد فروش');
  tr('pw.fieldCost','Себестоимость продаж','Cost of goods sold','Umsatzkosten','بهای تمام‌شده کالای فروش‌رفته');
  tr('pw.fieldOpex','Операционные расходы','Operating expenses','Betriebsaufwand','هزینه‌های عملیاتی');
  tr('pw.fieldEbit','EBIT — операционная прибыль','EBIT — operating profit','EBIT — Betriebsergebnis','EBIT — سود عملیاتی');
  tr('pw.fieldInterest','Процентные расходы','Interest expense','Zinsaufwand','هزینه بهره');
  tr('pw.fieldTax','Ставка налога, %','Tax rate, %','Steuersatz, %','نرخ مالیات، درصد');
  tr('pw.fieldNet','Чистая прибыль','Net profit','Nettogewinn','سود خالص');
  tr('pw.fieldAssets','Активы','Total assets','Gesamtvermögen','جمع دارایی‌ها');
  tr('pw.fieldEquity','Собственный капитал','Equity','Eigenkapital','حقوق صاحبان سهام');
  tr('pw.fieldDebt','Общий долг','Total debt','Gesamtschulden','کل بدهی');
  tr('pw.fieldHeadcount','Количество сотрудников','Headcount','Anzahl Mitarbeitende','تعداد کارکنان');
  tr('pw.taxError','Ставка налога должна быть от 0 до 100%.','Tax rate must be between 0 and 100%.','Der Steuersatz muss zwischen 0 und 100 % liegen.','نرخ مالیات باید بین ۰ تا ۱۰۰ درصد باشد.');
  tr('pw.negativeError','Выручка, расходы, активы, долг и численность не могут быть отрицательными.','Revenue, expenses, assets, debt and headcount cannot be negative.','Umsatz, Aufwendungen, Vermögen, Schulden und Mitarbeiterzahl dürfen nicht negativ sein.','درآمد، هزینه‌ها، دارایی‌ها، بدهی و تعداد کارکنان نمی‌توانند منفی باشند.');
  tr('pw.headcountError','Количество сотрудников должно быть целым числом.','Headcount must be a whole number.','Die Mitarbeiterzahl muss ganzzahlig sein.','تعداد کارکنان باید عدد صحیح باشد.');
  tr('pw.balanceWarning','Проверьте баланс: активы заметно отличаются от суммы капитала и долга.','Check the balance: assets differ materially from equity plus debt.','Bilanz prüfen: Das Vermögen weicht deutlich von Eigenkapital plus Schulden ab.','ترازنامه را بررسی کنید: دارایی‌ها با مجموع حقوق صاحبان سهام و بدهی تفاوت قابل‌توجهی دارند.');
  tr('pw.applyTitle','Всё готово к применению','Ready to apply','Bereit zur Übernahme','آماده اعمال');
  tr('pw.applyDesc','Заполненные показатели попадут в рентабельность, каскад прибыли, продажи, персонал и долговую нагрузку.','Entered metrics will flow to profitability, profit cascade, sales, HR and debt calculators.','Die eingetragenen Kennzahlen fließen in Rentabilität, Ergebnisrechnung, Vertrieb, Personal und Verschuldung.','شاخص‌های واردشده به بخش‌های سودآوری، آبشار سود، فروش، منابع انسانی و بار بدهی منتقل می‌شوند.');
  tr('pw.apply','Применить ко всем калькуляторам','Apply to all calculators','Auf alle Rechner anwenden','اعمال در همه محاسبه‌گرها');
  tr('pw.clear','Очистить','Clear','Leeren','پاک کردن');
  tr('pw.clearConfirm','Очистить все сохранённые данные компании?','Clear all saved company data?','Alle gespeicherten Unternehmensdaten löschen?','همه داده‌های ذخیره‌شده شرکت پاک شوند؟');
  tr('pw.destTitle','Куда будут переданы данные','Where the data will be used','Wo die Daten verwendet werden','داده‌ها کجا استفاده می‌شوند');
  tr('pw.destDesc','Показать связи между профилем и калькуляторами','Show connections between the profile and calculators','Verbindungen zwischen Profil und Rechnern anzeigen','نمایش ارتباط پروفایل با محاسبه‌گرها');
  tr('pw.destProfit','Рентабельность','Profitability','Rentabilität','سودآوری');
  tr('pw.destProfitDesc','Выручка, себестоимость, EBIT, чистая прибыль, активы и капитал','Revenue, cost, EBIT, net profit, assets and equity','Umsatz, Kosten, EBIT, Nettogewinn, Vermögen und Eigenkapital','درآمد، بهای تمام‌شده، EBIT، سود خالص، دارایی‌ها و حقوق صاحبان سهام');
  tr('pw.destCascade','Каскад прибыли','Profit cascade','Ergebniskaskade','آبشار سود');
  tr('pw.destCascadeDesc','Выручка, себестоимость, расходы, проценты и налог','Revenue, cost, expenses, interest and tax','Umsatz, Kosten, Aufwand, Zinsen und Steuern','درآمد، بهای تمام‌شده، هزینه‌ها، بهره و مالیات');
  tr('pw.destDebt','Долговая нагрузка','Debt burden','Verschuldung','بار بدهی');
  tr('pw.destDebtDesc','Долг, капитал, EBIT и процентные расходы','Debt, equity, EBIT and interest expense','Schulden, Eigenkapital, EBIT und Zinsaufwand','بدهی، حقوق صاحبان سهام، EBIT و هزینه بهره');
  tr('pw.destOther','Продажи и персонал','Sales and HR','Vertrieb und Personal','فروش و منابع انسانی');
  tr('pw.destOtherDesc','Выручка и количество сотрудников','Revenue and headcount','Umsatz und Mitarbeiterzahl','درآمد و تعداد کارکنان');
  tr('pw.applied','Данные применены. Связанные калькуляторы обновлены.','Data applied. Connected calculators have been updated.','Daten übernommen. Die verbundenen Rechner wurden aktualisiert.','داده‌ها اعمال و محاسبه‌گرهای مرتبط به‌روزرسانی شدند.');

  const FIELDS = {
    revenue:'pf_revenue', cost:'pf_cost', opex:'pf_opex', ebit:'pf_ebit', interest:'pf_interest',
    taxRate:'pf_taxRate', netProfit:'pf_netProfit', assets:'pf_assets', equity:'pf_equity',
    debt:'pf_debt', headcount:'pf_headcount'
  };
  const FIELD_KEYS = {
    revenue:'pw.fieldRevenue', cost:'pw.fieldCost', opex:'pw.fieldOpex', ebit:'pw.fieldEbit', interest:'pw.fieldInterest',
    taxRate:'pw.fieldTax', netProfit:'pw.fieldNet', assets:'pw.fieldAssets', equity:'pw.fieldEquity',
    debt:'pw.fieldDebt', headcount:'pw.fieldHeadcount'
  };
  const SYNONYMS = {
    revenue:['выручка','доход от продаж','продажи','оборот','revenue','sales revenue','sales','turnover','umsatz','erlöse','erloese','درآمد فروش','درآمد','فروش'],
    cost:['себестоимость продаж','себестоимость','cogs','cost of goods sold','cost of sales','umsatzkosten','herstellkosten','wareneinsatz','بهای تمام شده کالای فروش رفته','بهای تمام‌شده کالای فروش‌رفته','بهای تمام شده','بهای تمام‌شده'],
    opex:['операционные расходы','операционные затраты','opex','operating expenses','operating costs','betriebsaufwand','betriebskosten','هزینه های عملیاتی','هزینه‌های عملیاتی'],
    ebit:['ebit','операционная прибыль','operating profit','betriebsergebnis','سود عملیاتی'],
    interest:['процентные расходы','проценты по кредитам','проценты','interest expense','interest','zinsaufwand','zinsen','هزینه بهره','هزینه سود تسهیلات'],
    taxRate:['ставка налога','налог процент','налог %','налог','tax rate','tax percent','steuersatz','نرخ مالیات درصد','نرخ مالیات','مالیات درصد'],
    netProfit:['чистая прибыль','net profit','net income','nettogewinn','jahresüberschuss','jahresueberschuss','سود خالص'],
    assets:['всего активов','активы','total assets','assets','gesamtvermögen','gesamtvermoegen','vermögenswerte','vermoegenswerte','جمع دارایی ها','جمع دارایی‌ها','دارایی ها','دارایی‌ها'],
    equity:['собственный капитал','капитал','shareholders equity','equity','eigenkapital','حقوق صاحبان سهام'],
    debt:['общий долг','долг','total debt','debt','gesamtschulden','verbindlichkeiten','کل بدهی','بدهی کل'],
    headcount:['количество сотрудников','число сотрудников','численность','сотрудники','headcount','employees','number of employees','anzahl mitarbeitende','anzahl der mitarbeitenden','mitarbeitende','تعداد کارکنان','تعداد پرسنل']
  };
  const STORAGE_KEY = 'management-company-profile:v2';
  const MAX_FILE_SIZE = 1024 * 1024;
  const state = {autoEbit:true, autoNet:true, importResult:null, applied:false};

  function txt(key){
    if(typeof t === 'function') return t(key);
    const lang = typeof currentLang !== 'undefined' ? currentLang : 'ru';
    return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.ru[key] || key;
  }
  function esc(value){
    return String(value == null ? '' : value).replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch]));
  }
  function markup(){
    const field = (name, key, derived) => '<div class="profile-field'+(derived?' profile-derived':'')+'"><label for="'+FIELDS[name]+'"><span data-i18n="'+key+'"></span>'+(derived?'<span class="profile-auto-badge" data-i18n="pw.autoBadge"></span>':'')+'</label><input id="'+FIELDS[name]+'" type="number" inputmode="decimal" step="any" autocomplete="off"></div>';
    return '<div class="profile-wizard">'+
      '<header class="profile-hero"><div><p class="profile-kicker" data-i18n="pw.kicker"></p><h1 class="profile-title" data-i18n="pw.title"></h1><p class="profile-lead" data-i18n="pw.lead"></p></div>'+
      '<div class="profile-private"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"></rect><path d="M8 10V7a4 4 0 0 1 8 0v3"></path></svg><span data-i18n="pw.private"></span></div></header>'+
      '<div class="profile-steps" aria-label="Progress"><div class="profile-step is-active" data-profile-step="1"><span class="profile-step-number">1</span><div><strong data-i18n="pw.step1"></strong><small data-i18n="pw.step1sub"></small></div></div><div class="profile-step" data-profile-step="2"><span class="profile-step-number">2</span><div><strong data-i18n="pw.step2"></strong><small data-i18n="pw.step2sub"></small></div></div><div class="profile-step" data-profile-step="3"><span class="profile-step-number">3</span><div><strong data-i18n="pw.step3"></strong><small data-i18n="pw.step3sub"></small></div></div></div>'+
      '<div class="profile-grid">'+
        '<article class="profile-card profile-import-card"><div class="profile-card-head"><h2 class="profile-card-title"><span>01</span><b data-i18n="pw.importTitle"></b></h2><p class="profile-card-desc" data-i18n="pw.importDesc"></p></div><div class="profile-card-body">'+
          '<label class="profile-dropzone" id="profileDropzone" tabindex="0"><input id="profileFile" type="file" accept=".csv,.txt,.tsv,text/csv,text/plain"><span><span class="profile-drop-icon"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5"></path><path d="M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"></path></svg></span><strong data-i18n="pw.dropTitle"></strong><p><span data-i18n="pw.dropOr"></span><br><button type="button" class="profile-link-button" id="profileBrowse" data-i18n="pw.browse"></button></p><p data-i18n="pw.supported"></p></span></label>'+
          '<div class="profile-upload-actions"><div class="profile-file-meta"><span aria-hidden="true">◌</span><strong id="profileFileName" data-i18n="pw.noFile"></strong><span id="profileFileDetails"></span></div><button type="button" class="profile-link-button" id="profileDownloadSample" data-i18n="pw.sample"></button></div>'+
          '<details class="profile-format"><summary data-i18n="pw.formatTitle"></summary><div class="profile-format-content"><span data-i18n="pw.formatText"></span><code><span data-i18n="pw.formatExample1"></span><br><span data-i18n="pw.formatExample2"></span></code></div></details>'+
          '<p class="profile-import-status" id="profileFileStatus" role="status"></p>'+
          '<div class="profile-preview" id="profilePreview"><h3 class="profile-card-title" style="font-size:13px;margin-bottom:11px"><span>02</span><b data-i18n="pw.previewTitle"></b></h3><div class="profile-preview-summary"><div class="profile-summary-chip"><strong id="profileRecognizedCount">0</strong><span data-i18n="pw.recognized"></span></div><div class="profile-summary-chip"><strong id="profileAttentionCount">0</strong><span data-i18n="pw.attention"></span></div><div class="profile-summary-chip"><strong id="profileEncoding">—</strong><span data-i18n="pw.encoding"></span></div></div><div class="profile-preview-table-wrap"><table class="profile-preview-table"><thead><tr><th data-i18n="pw.sourceCol"></th><th data-i18n="pw.matchCol"></th><th data-i18n="pw.valueCol"></th><th data-i18n="pw.statusCol"></th></tr></thead><tbody id="profilePreviewRows"></tbody></table></div><div class="profile-import-commit"><button type="button" class="profile-btn profile-btn-primary" id="profileUseValues" data-i18n="pw.useValues"></button></div></div>'+
        '</div></article>'+
        '<article class="profile-card profile-fields-card"><div class="profile-card-head"><h2 class="profile-card-title"><span>02</span><b data-i18n="pw.dataTitle"></b></h2><p class="profile-card-desc" data-i18n="pw.dataDesc"></p></div><div class="profile-card-body">'+
          '<div class="profile-quality"><div class="profile-quality-item"><strong id="profileCompletion">0 / 11</strong><span><span data-i18n="pw.completeness"></span> · <span data-i18n="pw.fields"></span></span></div><div class="profile-quality-item"><strong id="profileValidationLabel" data-i18n="pw.noErrors"></strong><span data-i18n="pw.validation"></span></div><div class="profile-quality-item"><strong data-i18n="pw.autoOn"></strong><span data-i18n="pw.autoCalc"></span></div><div class="profile-progress"><span id="profileProgressBar"></span></div></div>'+
          '<div class="profile-field-groups"><section class="profile-field-group"><div class="profile-group-heading"><h3 data-i18n="pw.financialGroup"></h3><span class="profile-currency-note"><span data-i18n="pw.currency"></span>: <strong id="profileCurrency"></strong></span></div><div class="profile-field-grid">'+field('revenue','pw.fieldRevenue')+field('cost','pw.fieldCost')+field('opex','pw.fieldOpex')+field('ebit','pw.fieldEbit',true)+field('interest','pw.fieldInterest')+field('taxRate','pw.fieldTax')+field('netProfit','pw.fieldNet',true)+'</div><div class="profile-auto-reset"><button type="button" class="profile-link-button" id="profileResetAuto" data-i18n="pw.resetAuto"></button></div></section><section class="profile-field-group"><div class="profile-group-heading"><h3 data-i18n="pw.balanceGroup"></h3></div><div class="profile-field-grid">'+field('assets','pw.fieldAssets')+field('equity','pw.fieldEquity')+field('debt','pw.fieldDebt')+field('headcount','pw.fieldHeadcount')+'</div></section></div>'+
          '<div class="profile-validation" id="profileValidation" role="alert"></div>'+
          '<div class="profile-apply-bar"><div class="profile-apply-copy"><strong data-i18n="pw.applyTitle"></strong><span data-i18n="pw.applyDesc"></span></div><div class="profile-apply-actions"><button type="button" class="profile-btn profile-btn-danger" id="profileClear" data-i18n="pw.clear"></button><button type="button" class="profile-btn profile-btn-primary" id="profileApply" data-i18n="pw.apply"></button></div><p id="profileApplyStatus" role="status"></p></div>'+
        '</div></article>'+
      '</div>'+
      '<details class="profile-destinations"><summary><span class="profile-destinations-summary"><strong data-i18n="pw.destTitle"></strong><span data-i18n="pw.destDesc"></span></span></summary><div class="profile-destination-grid"><div class="profile-destination"><strong data-i18n="pw.destProfit"></strong><span data-i18n="pw.destProfitDesc"></span></div><div class="profile-destination"><strong data-i18n="pw.destCascade"></strong><span data-i18n="pw.destCascadeDesc"></span></div><div class="profile-destination"><strong data-i18n="pw.destDebt"></strong><span data-i18n="pw.destDebtDesc"></span></div><div class="profile-destination"><strong data-i18n="pw.destOther"></strong><span data-i18n="pw.destOtherDesc"></span></div></div></details>'+
    '</div>';
  }

  function normalizeDigits(value){
    return String(value || '').replace(/[۰-۹]/g,d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  }
  function normalizeKey(value){
    return normalizeDigits(value).normalize('NFKC').replace(/^\uFEFF/,'').replace(/[يى]/g,'ی').replace(/ك/g,'ک').toLowerCase().replace(/[%٪]/g,' درصد ').replace(/[\u200c\u200f\u202a-\u202e]/g,' ').replace(/[^\p{L}\p{N}]+/gu,' ').replace(/\s+/g,' ').trim();
  }
  function parseNumber(value){
    let raw = normalizeDigits(value).trim();
    if(!raw) return NaN;
    let negative = /^\(.*\)$/.test(raw);
    raw = raw.replace(/^\(|\)$/g,'').replace(/\u066C/g,'').replace(/\u066B/g,'.').replace(/[\s\u00a0\u202f'’٪%]/g,'').replace(/[^0-9.,+\-]/g,'');
    if(!raw || !/[0-9]/.test(raw)) return NaN;
    const comma = raw.lastIndexOf(','), dot = raw.lastIndexOf('.');
    if(comma !== -1 && dot !== -1){
      const decimal = comma > dot ? ',' : '.';
      const thousands = decimal === ',' ? /\./g : /,/g;
      raw = raw.replace(thousands,'').replace(decimal,'.');
    }else{
      const sep = comma !== -1 ? ',' : (dot !== -1 ? '.' : '');
      if(sep){
        const pieces = raw.split(sep);
        if(pieces.length > 2 || (pieces.length === 2 && pieces[1].length === 3 && pieces[0].replace(/[^0-9]/g,'').length > 0)) raw = pieces.join('');
        else raw = pieces.join('.');
      }
    }
    const number = Number(raw);
    return Number.isFinite(number) ? (negative ? -Math.abs(number) : number) : NaN;
  }
  function splitDelimited(line, delimiter){
    const cells=[]; let cell=''; let quoted=false;
    for(let i=0;i<line.length;i++){
      const ch=line[i];
      if(ch==='"'){
        if(quoted && line[i+1]==='"'){ cell+='"'; i++; }
        else quoted=!quoted;
      }else if(ch===delimiter && !quoted){ cells.push(cell.trim()); cell=''; }
      else cell+=ch;
    }
    cells.push(cell.trim());
    return cells;
  }
  function splitRow(line){
    const clean=line.trim();
    if(!clean) return null;
    for(const delimiter of ['\t',';','=',':',',']){
      const parts=splitDelimited(clean,delimiter);
      if(parts.length >= 2) return {key:parts[0], value:parts.slice(1).join(delimiter).trim()};
    }
    return {key:clean,value:''};
  }
  const synonymIndex = Object.keys(SYNONYMS).flatMap(field => SYNONYMS[field].map(name => ({field,name:normalizeKey(name)}))).sort((a,b)=>b.name.length-a.name.length);
  function matchField(rawKey){
    const key=normalizeKey(rawKey);
    if(!key) return null;
    const exact=synonymIndex.find(item=>item.name===key);
    if(exact) return exact.field;
    const fuzzy=synonymIndex.find(item=>item.name.length>3 && (key.includes(item.name) || item.name.includes(key)));
    return fuzzy ? fuzzy.field : null;
  }
  function isHeader(key,value){
    const k=normalizeKey(key),v=normalizeKey(value);
    return ['показатель','метрика','название','metric','indicator','kennzahl','bezeichnung','شاخص','عنوان'].includes(k) && ['значение','value','wert','مقدار'].includes(v);
  }
  function parseDetailed(text){
    const found={}, rows=[], seen={};
    String(text || '').replace(/^\uFEFF/,'').split(/\r?\n/).forEach((line,index)=>{
      if(!line.trim() || /^\s*[#;]/.test(line)) return;
      const pair=splitRow(line);
      if(!pair || isHeader(pair.key,pair.value)) return;
      const field=matchField(pair.key);
      const value=parseNumber(pair.value);
      let status='unknown';
      if(field && !Number.isFinite(value)) status='invalid';
      else if(field){ status=seen[field] ? 'duplicate' : 'ok'; found[field]=value; seen[field]=true; }
      rows.push({line:index+1,key:pair.key,valueRaw:pair.value,value,field,status});
    });
    const recognized=rows.filter(row=>row.status==='ok'||row.status==='duplicate').length;
    const unknown=rows.filter(row=>row.status==='unknown').length;
    const invalid=rows.filter(row=>row.status==='invalid').length;
    const duplicates=rows.filter(row=>row.status==='duplicate').length;
    return {found,rows,recognized,unknown,invalid,duplicates};
  }
  function decodeBuffer(buffer){
    const options=[['UTF-8','utf-8'],['Windows-1251','windows-1251'],['Windows-1256','windows-1256']];
    let best=null;
    options.forEach(([label,encoding])=>{
      try{
        const text=new TextDecoder(encoding,{fatal:false}).decode(buffer);
        const result=parseDetailed(text);
        const replacement=(text.match(/\uFFFD/g)||[]).length;
        const score=Object.keys(result.found).length*30-result.unknown*2-result.invalid*6-replacement*10;
        if(!best || score>best.score) best={label,text,result,score};
      }catch(error){ /* Encoding not supported by this browser. */ }
    });
    return best;
  }
  function formatValue(value){
    const lang=typeof currentLang!=='undefined'?currentLang:'ru';
    const locale=({ru:'ru-RU',en:'en-US',de:'de-DE',fa:'fa-IR'})[lang]||'ru-RU';
    return Number.isFinite(value) ? Number(value).toLocaleString(locale,{maximumFractionDigits:4}) : '—';
  }

  const section=typeof document!=='undefined' ? document.getElementById('sec-profile') : null;
  const api={parseText:parseDetailed,parseNumber,decodeBuffer,markup};
  if(typeof globalThis!=='undefined') globalThis.__PROFILE_WIZARD_TEST__=api;
  if(!section) return;

  section.innerHTML=markup();
  const get=id=>document.getElementById(id);
  const inputs=()=>Object.keys(FIELDS).map(field=>({field,el:get(FIELDS[field])})).filter(item=>item.el);

  function setSteps(active){
    document.querySelectorAll('[data-profile-step]').forEach(node=>{
      const number=Number(node.dataset.profileStep);
      node.classList.toggle('is-active',number===active);
      node.classList.toggle('is-done',number<active || (number===3 && state.applied));
    });
  }
  function recalcDerived(){
    const base=['revenue','cost','opex','interest','taxRate'].some(field=>get(FIELDS[field]).value!=='');
    if(!base){
      if(state.autoEbit) get(FIELDS.ebit).value='';
      if(state.autoNet) get(FIELDS.netProfit).value='';
      return;
    }
    const value=field=>parseNumber(get(FIELDS[field]).value)||0;
    const ebit=value('revenue')-value('cost')-value('opex');
    const preTax=(state.autoEbit?ebit:value('ebit'))-value('interest');
    const tax=preTax>0?preTax*value('taxRate')/100:0;
    if(state.autoEbit) get(FIELDS.ebit).value=Math.round(ebit*100)/100;
    if(state.autoNet) get(FIELDS.netProfit).value=Math.round((preTax-tax)*100)/100;
  }
  function readValues(){
    const values={}; inputs().forEach(({field,el})=>{ if(el.value!=='') values[field]=Number(el.value); });
    return values;
  }
  function save(){
    try{ localStorage.setItem(STORAGE_KEY,JSON.stringify({values:readValues(),autoEbit:state.autoEbit,autoNet:state.autoNet})); }catch(error){ /* Private mode may disable storage. */ }
  }
  function restore(){
    try{
      const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');
      if(!saved||!saved.values) return;
      state.autoEbit=saved.autoEbit!==false; state.autoNet=saved.autoNet!==false;
      Object.keys(saved.values).forEach(field=>{ if(FIELDS[field]&&get(FIELDS[field])) get(FIELDS[field]).value=saved.values[field]; });
    }catch(error){ /* Ignore invalid old data. */ }
  }
  function validate(){
    const errors=[]; let invalidCount=0;
    const nonNegative=['revenue','cost','opex','interest','assets','debt','headcount'];
    inputs().forEach(({field,el})=>{
      let invalid=false;
      if(el.value!==''){
        const number=Number(el.value);
        if(field==='taxRate'&&(number<0||number>100)){ invalid=true; if(!errors.includes(txt('pw.taxError'))) errors.push(txt('pw.taxError')); }
        else if(field==='headcount'&&!Number.isInteger(number)){ invalid=true; if(!errors.includes(txt('pw.headcountError'))) errors.push(txt('pw.headcountError')); }
        else if(nonNegative.includes(field)&&number<0){ invalid=true; if(!errors.includes(txt('pw.negativeError'))) errors.push(txt('pw.negativeError')); }
      }
      el.setAttribute('aria-invalid',invalid?'true':'false');
      if(invalid) invalidCount++;
    });
    const values=readValues();
    if(values.assets>0 && Number.isFinite(values.equity) && Number.isFinite(values.debt)){
      const gap=Math.abs(values.assets-values.equity-values.debt)/values.assets;
      if(gap>.1) errors.push(txt('pw.balanceWarning'));
    }
    const box=get('profileValidation');
    box.textContent=errors.join(' ');
    box.classList.toggle('is-visible',errors.length>0);
    get('profileValidationLabel').textContent=invalidCount?String(invalidCount):txt('pw.noErrors');
    return invalidCount===0;
  }
  function updateDashboard(){
    const completed=inputs().filter(item=>item.el.value!=='').length;
    get('profileCompletion').textContent=completed+' / '+Object.keys(FIELDS).length;
    get('profileProgressBar').style.width=(completed/Object.keys(FIELDS).length*100)+'%';
    get('profileCurrency').textContent=typeof CUR!=='undefined'?CUR:'—';
    const valid=validate();
    get('profileApply').disabled=!completed||!valid;
    if(completed && !state.applied) setSteps(2);
  }
  function renderPreview(result){
    if(!result){ get('profilePreview').classList.remove('is-visible'); return; }
    get('profilePreview').classList.add('is-visible');
    get('profileRecognizedCount').textContent=Object.keys(result.found).length;
    get('profileAttentionCount').textContent=result.unknown+result.invalid+result.duplicates;
    get('profileEncoding').textContent=result.encoding||'—';
    get('profilePreviewRows').innerHTML=result.rows.map(row=>{
      const statusKey={ok:'pw.rowOk',unknown:'pw.rowUnknown',invalid:'pw.rowInvalid',duplicate:'pw.rowDuplicate'}[row.status];
      const klass=row.status==='ok'?'ok':(row.status==='invalid'?'error':'warn');
      return '<tr><td>'+esc(row.key)+'</td><td>'+(row.field?esc(txt(FIELD_KEYS[row.field])):'—')+'</td><td>'+esc(Number.isFinite(row.value)?formatValue(row.value):row.valueRaw||'—')+'</td><td><span class="profile-row-status '+klass+'">'+esc(txt(statusKey))+'</span></td></tr>';
    }).join('');
    get('profileUseValues').disabled=Object.keys(result.found).length===0;
  }
  async function handleFile(file){
    const status=get('profileFileStatus');
    status.classList.remove('is-error');
    if(!file) return;
    if(file.size>MAX_FILE_SIZE){ status.textContent=txt('pw.fileTooLarge'); status.classList.add('is-error'); return; }
    get('profileFileName').textContent=file.name;
    get('profileFileDetails').textContent=Math.max(1,Math.round(file.size/1024))+' KB';
    try{
      const decoded=decodeBuffer(await file.arrayBuffer());
      if(!decoded) throw new Error('decode');
      state.importResult=Object.assign(decoded.result,{encoding:decoded.label});
      renderPreview(state.importResult);
      if(Object.keys(state.importResult.found).length){ status.textContent=txt('pw.fileReady'); setSteps(2); }
      else{ status.textContent=txt('pw.noneRecognized'); status.classList.add('is-error'); }
    }catch(error){ status.textContent=txt('pw.fileReadError'); status.classList.add('is-error'); }
  }
  function useImportedValues(){
    if(!state.importResult) return;
    Object.entries(state.importResult.found).forEach(([field,value])=>{
      if(get(FIELDS[field])) get(FIELDS[field]).value=value;
      if(field==='ebit') state.autoEbit=false;
      if(field==='netProfit') state.autoNet=false;
    });
    if(!Object.prototype.hasOwnProperty.call(state.importResult.found,'ebit')) state.autoEbit=true;
    if(!Object.prototype.hasOwnProperty.call(state.importResult.found,'netProfit')) state.autoNet=true;
    recalcDerived(); save(); updateDashboard();
    get('profileFileStatus').textContent=txt('pw.valuesUsed');
    get('profileFileStatus').classList.remove('is-error');
  }
  function downloadSample(){
    const rows=[['pw.fieldRevenue',10000000],['pw.fieldCost',6000000],['pw.fieldOpex',1500000],['pw.fieldEbit',2000000],['pw.fieldInterest',200000],['pw.fieldTax',20],['pw.fieldNet',1500000],['pw.fieldAssets',12000000],['pw.fieldEquity',8000000],['pw.fieldDebt',4000000],['pw.fieldHeadcount',120]];
    const csv=rows.map(([key,value])=>'"'+txt(key).replace(/"/g,'""')+'",'+value).join('\n')+'\n';
    const blob=new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url; a.download='management-data-example-'+(typeof currentLang!=='undefined'?currentLang:'ru')+'.csv'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  }
  function clearAll(){
    if(!window.confirm(txt('pw.clearConfirm'))) return;
    inputs().forEach(({el})=>{el.value='';el.setAttribute('aria-invalid','false');});
    state.autoEbit=true;state.autoNet=true;state.importResult=null;state.applied=false;
    try{localStorage.removeItem(STORAGE_KEY);}catch(error){}
    get('profileFile').value='';get('profileFileName').textContent=txt('pw.noFile');get('profileFileDetails').textContent='';get('profileFileStatus').textContent='';get('profileApplyStatus').textContent='';
    renderPreview(null);setSteps(1);updateDashboard();
  }
  function applyAll(){
    if(!validate()) return;
    save();
    if(typeof applyProfileToAll==='function') applyProfileToAll();
    state.applied=true;setSteps(3);
    get('profileApplyStatus').textContent=txt('pw.applied');
  }
  function rerender(){
    renderPreview(state.importResult); updateDashboard();
  }

  restore();
  if(state.autoEbit||state.autoNet) recalcDerived();
  inputs().forEach(({field,el})=>{
    el.addEventListener('input',()=>{
      if(field==='ebit') state.autoEbit=false;
      if(field==='netProfit') state.autoNet=false;
      if(['revenue','cost','opex','interest','taxRate'].includes(field)) recalcDerived();
      state.applied=false;save();updateDashboard();
    });
  });
  get('profileResetAuto').addEventListener('click',()=>{state.autoEbit=true;state.autoNet=true;recalcDerived();save();updateDashboard();});
  get('profileFile').addEventListener('change',event=>handleFile(event.target.files[0]));
  get('profileBrowse').addEventListener('click',event=>{event.preventDefault();event.stopPropagation();get('profileFile').click();});
  get('profileDownloadSample').addEventListener('click',downloadSample);
  get('profileUseValues').addEventListener('click',useImportedValues);
  get('profileClear').addEventListener('click',clearAll);
  get('profileApply').addEventListener('click',applyAll);
  const drop=get('profileDropzone');
  ['dragenter','dragover'].forEach(type=>drop.addEventListener(type,event=>{event.preventDefault();drop.classList.add('is-dragging');}));
  ['dragleave','drop'].forEach(type=>drop.addEventListener(type,event=>{event.preventDefault();drop.classList.remove('is-dragging');}));
  drop.addEventListener('drop',event=>handleFile(event.dataTransfer.files[0]));
  drop.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();get('profileFile').click();}});
  document.getElementById('currencyToggle')?.addEventListener('click',()=>setTimeout(updateDashboard,0));
  if(typeof SECTION_RENDER!=='undefined') SECTION_RENDER.profile=rerender;
  window.MGMT_RELIABILITY_ADAPTERS=window.MGMT_RELIABILITY_ADAPTERS||{};
  window.MGMT_RELIABILITY_ADAPTERS.profileWizard={
    get:()=>({values:readValues(),autoEbit:state.autoEbit,autoNet:state.autoNet,applied:state.applied}),
    restore:data=>{
      if(!data||typeof data!=='object') return;
      state.autoEbit=data.autoEbit!==false;
      state.autoNet=data.autoNet!==false;
      state.applied=!!data.applied;
      inputs().forEach(({field,el})=>{
        if(data.values&&Object.prototype.hasOwnProperty.call(data.values,field)) el.value=data.values[field];
        else el.value='';
      });
      if(state.autoEbit||state.autoNet) recalcDerived();
      save();
      rerender();
    }
  };
  window.downloadSampleFile=downloadSample;
  if(typeof applyTranslations==='function') applyTranslations(typeof currentLang!=='undefined'?currentLang:'ru');
  updateDashboard();
})();
