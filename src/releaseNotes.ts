// Release notes shown in Settings > About > What's new. Newest version first.
// Wording is for the person using the app, not for developers; one short line per change.

import type { Language } from './i18n';

export interface ReleaseNote {
  version: string;
  notes: Record<Language, readonly string[]>;
}

export const RELEASE_NOTES: readonly ReleaseNote[] = [
  {
    version: '0.10.8',
    notes: {
      tr: ['Günün azizleri ve bayramları artık Türkçe. Adlar bu uygulama için çevrildi ve henüz bir kaynakla karşılaştırılmadı; hata görürsen “Sorun bildir”den yaz.'],
      en: ['The saints and feasts of the day now show in Turkish when the app is in Turkish. The names were translated for this app and not yet checked against a source; if you see a mistake, tell us via “Report a problem”.'],
      ru: ['Святые и праздники дня теперь показываются по-турецки, если приложение на турецком. Имена переведены для этого приложения и пока не сверены с источником; если заметите ошибку, напишите через «Сообщить о проблеме».'],
    },
  },
  {
    version: '0.10.7',
    notes: {
      tr: ['Okumalar artık Türkçe: İncil, Elçilerin İşleri ve Mektuplar okumalarının ayetleri Türkçe gösterilir (Kutsal Pisidia Metropolisi, yazılı izniyle). Eski Ahit okumaları şimdilik İngilizce.'],
      en: ['Readings now in Turkish: the verses of Gospel, Acts and Epistle readings show in Turkish (Holy Metropolis of Pisidia, used with its written permission). Old Testament readings stay in English for now.'],
      ru: ['Чтения теперь и на турецком: стихи евангельских, апостольских чтений и Деяний показываются по-турецки (Святая Митрополия Писидии, с её письменного разрешения). Ветхозаветные чтения пока по-английски.'],
    },
  },
  {
    version: '0.10.6',
    notes: {
      tr: ['Oruç sürerken ilerleme en son günde %100 değil %99 gösterir; oruç bittikten sonraki gün widget, bildirim ve Bugün ekranında “… tamamlandı · %100” yazar.'],
      en: ['While a fast is running the progress shows 99% on its last day instead of 100%; the day after it ends, the widget, the notification and the Today screen say “… completed · 100%”.'],
      ru: ['Пока идёт пост, на его последний день показывается 99%, а не 100%; на следующий день после окончания виджет, уведомление и экран «Сегодня» пишут «… завершён · 100%».'],
    },
  },
  {
    version: '0.10.5',
    notes: {
      tr: ['Hizmetler listesine Türkçe metinler eklendi: Akşam Ayini, Sabah Ayini, sabah, akşam ve gece yarısı duâları, komünyon ve şükran duâları. Kaynak: Kutsal Pisidia Metropolisi (pisidia.church), yazılı izniyle.'],
      en: ['Turkish texts added to the services list: Vespers, Matins, the morning, evening and midnight prayers, and the prayers for and after Communion. Source: the Holy Metropolis of Pisidia (pisidia.church), used with its written permission.'],
      ru: ['В список служб добавлены турецкие тексты: вечерня, утреня, утренние, вечерние и полуночные молитвы, молитвы ко причащению и благодарственные. Источник: Святая Митрополия Писидии (pisidia.church), с её письменного разрешения.'],
    },
  },
  {
    version: '0.10.4',
    notes: {
      tr: ['Ayin ve dua metinleri artık ayrı dosyalarda: sonraki güncellemeler çok daha küçük iner, uygulama daha hafif açılır. Bir metin açılmazsa “Sorun bildir”den yaz.'],
      en: ['The texts of the services and prayers are now separate files: later updates download much smaller and the app starts lighter. If a text does not open, tell us via “Report a problem”.'],
      ru: ['Тексты служб и молитв теперь хранятся отдельными файлами: следующие обновления будут гораздо меньше, приложение запускается легче. Если текст не открывается, сообщите через «Сообщить о проблеме».'],
    },
  },
  {
    version: '0.10.3',
    notes: {
      tr: ['Güvenlik: uygulama yalnızca GitHub’ın özetini (SHA-256) bildirdiği APK’yı kurar.', 'Kararlılık: uygulama çökerse son hata telefonda saklanır; “Sorun bildir”de istersen bildirime eklersin (yalnızca hata adı ve kısa bir ileti, kişisel bilgi yok).'],
      en: ['Security: the app only installs an APK whose SHA-256 GitHub lists.', 'Stability: if the app crashes, the last error is kept on the phone; in “Report a problem” you can attach it (only the error name and a short message, nothing personal).'],
      ru: ['Безопасность: приложение устанавливает только тот APK, SHA-256 которого указан на GitHub.', 'Стабильность: при сбое последняя ошибка сохраняется на телефоне; в «Сообщить о проблеме» её можно приложить (только имя ошибки и короткое сообщение, ничего личного).'],
    },
  },
  {
    version: '0.10.2',
    notes: {
      tr: ['Okurken bir dokunuşla çubuklar yumuşakça gizlenir ve geri gelir; ekran geçişlerinde ve açılır gruplarda animasyon.', 'Duada, okumada ve ayinde metni seçip WhatsApp gibi uygulamalara gönderebilirsin; ayin metinlerinde her bölümün sonundaki “⋯” düğmesiyle de paylaşabilir ve yer imi koyabilirsin (yer imi artık uzun basmayla değil bu düğmeyle konur).'],
      en: ['While reading, one tap hides and shows the bars smoothly; animations on screen changes and on collapsible groups.', 'In prayers, readings and services you can select text and send it to apps like WhatsApp; in the services, the “⋯” button at the end of each passage also shares it and sets a bookmark (a bookmark is now set with this button, not with a long press).'],
      ru: ['При чтении одно нажатие плавно скрывает и показывает панели; анимации при переходах и в раскрывающихся группах.', 'В молитвах, чтениях и службах можно выделить текст и отправить его в WhatsApp и другие приложения; в службах кнопка «⋯» в конце отрывка тоже делится им и ставит закладку (закладка теперь ставится этой кнопкой, а не долгим нажатием).'],
    },
  },
  {
    version: '0.10.1',
    notes: {
      tr: ['Ayin okurken yer imi: bir metne uzun basarak kaldığın yeri işaretleyebilirsin. “Kaldığın yerden devam et” satırı artık yüzde kaç okuduğunu ve nerede kaldığını gösterir.'],
      en: ['Bookmarks while reading: long-press a text to mark where you stopped. “Continue where you left off” now shows how much you have read and where you stopped.'],
      ru: ['Закладки при чтении: долгое нажатие на текст отмечает, где вы остановились. «Продолжить с того места» теперь показывает, сколько прочитано и где вы остановились.'],
    },
  },
  {
    version: '0.10.0',
    notes: {
      tr: ['Oruç günleri ve bayramlar artık doğrudan telefonunun takviminde görünebilir (Bayramlar ve oruçlar ekranından). Uygulama da biraz küçüldü.'],
      en: ['Fasting days and feasts can now be added straight to your phone’s calendar (from the Feasts and fasts screen). The app is also a little smaller.'],
      ru: ['Дни поста и праздники теперь можно добавить прямо в календарь телефона (на экране «Праздники и посты»). Приложение также стало немного меньше.'],
    },
  },
  {
    version: '0.9.11',
    notes: {
      tr: ['Ayarlar’daki “Cihaz kontrolü” yerini “Sorun bildir” formuna bıraktı: yazdığın sorun hazır bir GitHub bildirimi olarak açılır.', 'Güncellemeler ekranı artık içerik sürümünü gösterir; yeni uygulama indirmeden gelen sürümler “Güncelleme olarak geldi” diye işaretlenir.'],
      en: ['“Device check” in Settings is now a “Report a problem” form: what you write opens as a ready GitHub issue.', 'The Updates screen now shows the content version; versions that arrived without a new app download are marked “Received as an update”.'],
      ru: ['«Проверка на телефоне» в настройках стала формой «Сообщить о проблеме»: написанное вами открывается как готовое обращение на GitHub.', 'Экран обновлений теперь показывает версию содержимого; версии, пришедшие без новой установки, отмечены «Получена обновлением».'],
    },
  },
  {
    version: '0.9.10',
    notes: {
      tr: ['Litürji’ye bir İngilizce metin daha eklendi (Slavca-İngilizce baskı, Rahip Sergey Şaşnikov); çevirmenin izni beklenmektedir.'],
      en: ['Another English text of the Liturgy was added (the Slavonic–English edition by Priest Sergius Shashnikov); the translator’s permission is pending.'],
      ru: ['В литургию добавлен ещё один английский текст (церковнославянско-английское издание свящ. Сергия Шашникова); разрешение переводчика ожидается.'],
    },
  },
  {
    version: '0.9.9',
    notes: {
      tr: ['Ayinler bölümüne İngilizce dualar eklendi: sabah ve akşam duaları, Büyük Kanon, Komünyona hazırlık, kanonlar ve akathistler (azbyka.ru’nun izniyle).'],
      en: ['English prayers added to the Services section: morning and evening prayers, the Great Canon, preparation for Holy Communion, canons and akathists (with the permission of azbyka.ru).'],
      ru: ['В раздел «Богослужения» добавлены молитвы на английском: утренние и вечерние, Великий канон, подготовка к Причастию, каноны и акафисты (с разрешения azbyka.ru).'],
    },
  },
  {
    version: '0.9.8',
    notes: {
      tr: ['Ayinler bölümüne azbyka.ru Molitvoslov’dan dualar eklendi: azizlere, Teotokos’a, ihtiyaç anlarına, hastalara, ölülere ve daha fazlası (Kilise Slavcası ve Rusça).'],
      en: ['The Services section now has the prayers of the azbyka.ru Molitvoslov: to the saints and the Theotokos, for every need, the sick, the departed and more (Church Slavonic and Russian).'],
      ru: ['В разделе «Богослужения» появились молитвы из Молитвослова azbyka.ru: святым и Богородице, на разные случаи жизни, о болящих, об усопших и другие (на церковнославянском и русском).'],
    },
  },
  {
    version: '0.9.7',
    notes: {
      tr: ['Ayinler bölümüne bayramlar, Büyük Oruç, Kutsal Hafta, Paskalya, Pazar Oktoih ve troparlar eklendi (Kilise Slavcası ve Rusça, azbyka.ru’nun izniyle).'],
      en: ['The Services section now also has the feasts, Great Lent, Holy Week, Pascha, the Sunday Octoechos and the troparia (Church Slavonic and Russian, with the permission of azbyka.ru).'],
      ru: ['В разделе «Богослужения» появились праздники, Великий пост, Страстная седмица, Пасха, воскресный Октоих и тропари (на церковнославянском и русском, с разрешения azbyka.ru).'],
    },
  },
  {
    version: '0.9.6',
    notes: {
      tr: ['Yeni “Ayinler” bölümü: Akşam, Sabah ve Gece Boyu Ayini, Saatler, Povecherie, kanonlar ve akathistler, vaftiz, evlilik, cenaze ve daha fazlası, Kilise Slavcası ve Rusça (azbyka.ru’nun izniyle).'],
      en: ['New “Services” section: Vespers, Matins, the All-Night Vigil, the Hours, Compline, canons and akathists, baptism, wedding, funeral and more, in Church Slavonic and Russian (with the permission of azbyka.ru).'],
      ru: ['Новый раздел «Богослужения»: вечерня, утреня, всенощное бдение, часы, повечерие, каноны и акафисты, крещение, венчание, отпевание и другое — на церковнославянском и русском (с разрешения azbyka.ru).'],
    },
  },
  {
    version: '0.9.5',
    notes: {
      tr: ['Litürji’nin Kilise Slavcası ve Rusça metni azbyka.ru’dan alındı; Büyük Basil ve Önceden Takdis Edilmiş Armağanlar litürjileri Slavca ve Rusça olarak eklendi.'],
      en: ['The Church Slavonic and Russian texts of the Liturgy now come from azbyka.ru; the Liturgies of St Basil and of the Presanctified Gifts were added in Church Slavonic and Russian.'],
      ru: ['Церковнославянский и русский тексты литургии теперь взяты с azbyka.ru; добавлены литургии святителя Василия Великого и Преждеосвященных Даров на церковнославянском и русском.'],
    },
  },
  {
    version: '0.9.4',
    notes: {
      tr: ['Litürji’ye Rusça metin eklendi (azbyka.ru’nun izniyle); Kaynaklar ekranında azbyka.ru’ya teşekkür.'],
      en: ['Russian text added to the Liturgy (with the permission of azbyka.ru); azbyka.ru is credited on the Sources screen.'],
      ru: ['В литургию добавлен русский текст (с разрешения azbyka.ru); azbyka.ru указан на экране «Источники».'],
    },
  },
  {
    version: '0.9.3',
    notes: {
      tr: ['Litürji’nin Türkçe metni düzeltilmiş sürümle değiştirildi.'],
      en: ['The Turkish text of the Liturgy was replaced with a corrected version.'],
      ru: ['Турецкий текст литургии заменён исправленной версией.'],
    },
  },
  {
    version: '0.9.2',
    notes: {
      tr: ['Litürji’ye Türkçe metin eklendi (OCR ile okunmuştur, hatalar olabilir).'],
      en: ['Turkish text added to the Liturgy (read by OCR, may contain errors).'],
      ru: ['В литургию добавлен турецкий текст (распознан OCR, возможны ошибки).'],
    },
  },
  {
    version: '0.9.1',
    notes: {
      tr: ['Litürji’de Slavca açıklamalarda kutucuk olarak görünen harfler düzeltildi.'],
      en: ['Fixed boxes showing instead of letters in the Church Slavonic directions of the Liturgy.'],
      ru: ['Исправлено отображение букв в церковнославянских ремарках литургии.'],
    },
  },
  {
    version: '0.9.0',
    notes: {
      tr: ['İlahi Litürji (Aziz Yuhanna Hrisostomos) artık Kilise Slavcası ve İngilizce metniyle okunabiliyor.'],
      en: ['The Divine Liturgy of St John Chrysostom can now be read in Church Slavonic and English.'],
      ru: ['Божественную литургию святителя Иоанна Златоуста теперь можно читать на церковнославянском и английском языках.'],
    },
  },
  {
    version: '0.8.3',
    notes: {
      tr: ['Akşam hatırlatması artık yarın kuralın bugünden nasıl değiştiğini ilk satırda söylüyor.'],
      en: ['The evening reminder now says first how tomorrow’s rule differs from today’s.'],
      ru: ['Вечернее напоминание теперь сначала говорит, чем завтрашнее правило отличается от сегодняшнего.'],
    },
  },
  {
    version: '0.8.2',
    notes: {
      tr: ['Ayarlar’da yeni “Cihaz kontrolü”: güncellemeden sonra telefonda denenecekler için kısa bir liste.'],
      en: ['New “Device check” in Settings: a short list of things to try on your phone after an update.'],
      ru: ['В настройках появилась «Проверка на телефоне»: короткий список того, что стоит проверить после обновления.'],
    },
  },
  {
    version: '0.8.1',
    notes: {
      tr: ['Azizlerim: aziz mi azize mi olduğunu seçebilirsin; dualar buna göre yazılır.'],
      en: ['My saints: choose saint or female saint; the prayers follow your choice.'],
      ru: ['Мои святые: можно выбрать «святой» или «святая»; молитвы изменяются соответственно.'],
    },
  },
  {
    version: '0.8.0',
    notes: {
      tr: ['Yeni ince widget (4x1): bugünün oruç kuralı tek satırda.'],
      en: ['New slim widget (4x1): today’s fasting rule in one row.'],
      ru: ['Новый узкий виджет (4×1): сегодняшнее правило поста в одной строке.'],
    },
  },
  {
    version: '0.7.0',
    notes: {
      tr: [
        'Güvenlik için imzalı güncellemeler: uygulama yalnızca doğrulanmış güncellemeleri kabul eder.',
        'Ana ekran widget’ında başlıklar artık serif yazı tipiyle.',
        'Dua okuma kipinde ekran açık kalır.',
        'Bildirim yardımı: bildirimler gelmiyorsa telefonun bildirimle ilgili durumunu gösterir, ayarlara götürür ve deneme bildirimi gönderir.',
        'Bugün ekranında günün özeti.',
        'Ayarlar’da “Yenilikler” ve “Sorun bildir”.',
        'Oruç günlerinde yiyecek listesi yine ✓ ve ✕ işaretleriyle.',
        'Takvimde oruç tuttuğun günlerde nokta; “Günleri işaretle” ile geçmiş günleri toplu işaretleme.',
        'Favori dualar ve “Kaldığın yerden devam et”.',
        'Güncellemeler bölümünde sürümün yenilikleri.',
        'Bayram duaları: 19 bayramın tropar ve kondağı; bayram gününde Bugün ekranından açılır.',
        'İstersen bildirim alanında widget’taki bilgilerin hepsini gösteren kalıcı bir bildirim (Ayarlar > Bildirimler).',
      ],
      en: [
        'Signed updates for safety: the app only accepts verified updates.',
        'Serif titles in the home-screen widget.',
        'The screen stays awake in the prayer reading mode.',
        'Notification help: if notifications do not arrive, see what the phone reports, jump to the right settings and send a test notification.',
        'A summary of the day on the Today screen.',
        '“What’s new” and “Report a problem” in Settings.',
        'The food list is back with ✓ and ✕ marks on fasting days.',
        'A dot on the calendar for days you fasted, and “Mark days” to mark past days in bulk.',
        'Favourite prayers and “Continue where you left off”.',
        'This version’s news in the Updates section.',
        'Feast prayers: the troparion and kontakion of 19 feasts, opened from Today on the feast day.',
        'An optional persistent notification with everything the widget shows (Settings > Notifications).',
      ],
      ru: [
        'Подписанные обновления для безопасности: приложение принимает только проверенные обновления.',
        'Заголовки виджета на главном экране теперь с засечками.',
        'В режиме чтения молитв экран не гаснет.',
        'Помощь с уведомлениями: если уведомления не приходят, можно увидеть состояние на телефоне, перейти в нужные настройки и отправить тестовое уведомление.',
        'Сводка дня на экране «Сегодня».',
        'В настройках появились «Что нового» и «Сообщить о проблеме».',
        'В постные дни список продуктов снова с отметками ✓ и ✕.',
        'В календаре точка у дней, когда вы постились, и «Отметить дни» для массовой отметки прошедших дней.',
        'Избранные молитвы и «Продолжить с того места, где остановились».',
        'Новости версии в разделе «Обновления».',
        'Праздничные молитвы: тропарь и кондак 19 праздников, открываются с экрана «Сегодня» в день праздника.',
        'По желанию — постоянное уведомление со всей информацией виджета (Настройки > Уведомления).',
      ],
    },
  },
  {
    version: '0.6.1',
    notes: {
      tr: [
        'Oruç günlerini “oruç tutuyorum” diye işaretleme.',
        'Her oruç için dönem raporu.',
        'Ayarlar kategorilere ayrıldı.',
        'Uygulama güncellemesi indirilirken ilerleme penceresi ve iptal düğmesi.',
        'Listede yukarı dönmek için düğme; etkin sekmeye çift dokunmak da başa götürür.',
      ],
      en: [
        'Mark fasting days with “I’m fasting”.',
        'A report for each fast’s period.',
        'Settings are grouped into categories.',
        'A progress window with a cancel button while an app update downloads.',
        'A back-to-top button; double-tapping the active tab also scrolls to the top.',
      ],
      ru: [
        'Отметка дней поста: «Я пощусь».',
        'Отчёт за период каждого поста.',
        'Настройки разделены на категории.',
        'Окно с ходом загрузки и кнопкой отмены при скачивании обновления приложения.',
        'Кнопка «наверх»; двойное нажатие на активную вкладку тоже возвращает к началу.',
      ],
    },
  },
  {
    version: '0.6.0',
    notes: {
      tr: [
        'Bildirimlerde Ortodoks haçı simgesi.',
        'Ay takvimi ve gün ayrıntıları ekranı.',
        'Dua okuma kipi.',
        'Yiyecek arama: bugün hangi yiyecek serbest.',
        'Yaklaşan oruç ve bayramlar için geri sayım.',
        'Ayarları yedekleme ve geri yükleme; oruç ya da bayramdan önceki akşam hatırlatma.',
      ],
      en: [
        'The Orthodox cross as the notification icon.',
        'A month calendar and a day detail screen.',
        'A prayer reading mode.',
        'Food lookup: what is allowed today.',
        'A countdown to the coming fasts and feasts.',
        'Backup and restore of your settings; a reminder the evening before a fast or feast.',
      ],
      ru: [
        'Православный крест в значке уведомлений.',
        'Календарь на месяц и экран с подробностями дня.',
        'Режим чтения молитв.',
        'Поиск продуктов: что разрешено сегодня.',
        'Обратный отсчёт до ближайших постов и праздников.',
        'Резервная копия и восстановление настроек; напоминание накануне поста или праздника.',
      ],
    },
  },
  {
    version: '0.5.0',
    notes: {
      tr: [
        'Ana ekran widget’ı: günün orucu, serbest yiyecekler ve bayram.',
        'Yeni, sade bileşenlerle yenilenen arayüz.',
        'Aylık takvim.',
        'Dua arama ve günü paylaşma.',
        'Erişilebilirlik: daha okunaklı renkler, daha büyük dokunma alanları.',
      ],
      en: [
        'A home-screen widget with today’s fast, the allowed foods and the feast.',
        'A refreshed look built from simpler, consistent components.',
        'A monthly calendar.',
        'Prayer search and sharing the day.',
        'Accessibility: clearer colours and larger touch targets.',
      ],
      ru: [
        'Виджет на главном экране: пост дня, разрешённая пища и праздник.',
        'Обновлённый внешний вид из более простых единых элементов.',
        'Календарь на месяц.',
        'Поиск молитв и возможность поделиться днём.',
        'Доступность: более читаемые цвета и крупнее области нажатия.',
      ],
    },
  },
  {
    version: '0.4.1',
    notes: {
      tr: ['Alt çubukta seçili sekmenin yuvarlak vurgusu düzeltildi.'],
      en: ['The selected tab’s round highlight in the tab bar is fixed.'],
      ru: ['Исправлено круглое выделение выбранной вкладки в нижней панели.'],
    },
  },
  {
    version: '0.4.0',
    notes: {
      tr: [
        'Cam görünümlü, yüzen alt sekme çubuğu.',
        '“Azizlerim”: seçtiğin azizler sabah ve akşam dualarında anılır.',
        'Okumalar için YouVersion bağlantıları (Türkçe, İngilizce, Rusça).',
        'Rusça Eski Antlaşma okumaları.',
        'Manasse’nin Duası.',
        '2028–2030 takvim ve okuma verileri.',
        'Ayarlar’da projenin GitHub bağlantısı.',
      ],
      en: [
        'A floating tab bar with a glass effect.',
        '“My saints”: the saints you choose are named in the morning and evening prayers.',
        'YouVersion links for the readings (Turkish, English, Russian).',
        'Russian Old Testament readings.',
        'The Prayer of Manasseh.',
        'Calendar and reading data for 2028–2030.',
        'A link to the project on GitHub in Settings.',
      ],
      ru: [
        'Плавающая нижняя панель со стеклянным эффектом.',
        '«Мои святые»: выбранные вами святые поминаются в утренних и вечерних молитвах.',
        'Ссылки YouVersion на чтения (турецкий, английский, русский).',
        'Чтения из Ветхого Завета на русском.',
        'Молитва Манассии.',
        'Календарь и чтения на 2028–2030 годы.',
        'Ссылка на проект на GitHub в настройках.',
      ],
    },
  },
];

/** Notes of one language, newest version first. */
export function releaseNotesFor(
  language: Language,
): { version: string; notes: readonly string[] }[] {
  return RELEASE_NOTES.map(({ version, notes }) => ({ version, notes: notes[language] }));
}

/** True when `version` is the one installed (ignores a build suffix such as "0.7.0-rc.1"). */
export function isInstalledVersion(version: string, installed: string | null | undefined): boolean {
  return !!installed && installed.split(/[-+]/)[0] === version;
}

/** Notes for one version in one language, or null when this build has none for it. */
export function notesForVersion(language: Language, version: string): readonly string[] | null {
  const entry = RELEASE_NOTES.find((note) => note.version === version.replace(/^v/i, ''));
  return entry ? entry.notes[language] : null;
}
