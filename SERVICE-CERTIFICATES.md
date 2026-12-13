# Сертификаты на услуги — перенос и сверка

Снимок публичного источника: 15 ноября 2026 года.

## Что сохранено

- 94 адреса / 93 уникальных пути: страницы сертификатов, SPA-меню, семь направлений, 79 товарных позиций и связанные условия. Для 58 адресов сохранены HTML и текст; ещё 36 получены обычным просмотром в Chromium после отказа прямому HTTP-чтению. Исходные попытки и восстановленные тексты сохранены раздельно.
- Все девять публичных выдач каталога: 79 корневых позиций и 115 вариантов. Названия, цены, старые цены, описание, полный состав, характеристики, варианты и галереи совпадают с прежним сохранённым каталогом. Потерянных или новых ID нет.
- Из 79 позиций: 58 уникальных услуг и абонементов, 20 видов упаковки, одна позиция сертификата на сумму. Услуга может относиться к нескольким направлениям.
- Поля оформления и четыре способа получения изучены в исходной форме: заполнены демонстрационные имя, телефон, получатель, почта, самовывоз и адрес доставки. Отправка формы и платёж не выполнялись; POST-запросы были заблокированы в проверочном браузере.

## Как работает демо

«Подарочные сертификаты» → «На сумму» или «На услугу». Далее: оформление → сумма/услуга → данные → пожелание → получение → проверка → демокорзина.

Ветка на услугу содержит поиск, направления, все 58 услуг, варианты и цены. В карточке программы есть кнопка «Подарить эту услугу», сохраняющая выбранный вариант. Полный состав, фотографии и ограничения доступны по ссылке из конструктора. Информация об услуге и варианте отображается на обороте и в итоговой проверке; на лицевой стороне остаются логотип и стоимость услуги.

Внесены поля покупателя, получателя, контакт, промокод, семь пунктов самовывоза из исходной формы, регион/адрес/время доставки и варианты оплаты. Промокод не проверяется в демо; запоминание личных контактов в браузере не включено. Доставка: 600 ₽ по Петербургу, 900 ₽ в область, от 10 000 ₽ — бесплатно по странице сертификатов. Скидка 5% за наличные при самовывозе применяется только к сертификатам на услуги, кроме абонементов.

## Различия условий, которые сохранены

Страница сертификатов говорит о годе действия; FAQ абонементов указывает шесть месяцев. Поэтому для абонемента не обещан год: показаны отдельные условия курса и необходимость подтверждения применимости администратором. На страницах есть сроки электронной отправки 30 минут и обработки заказа до часа; точный срок в демо не гарантируется. Формы самовывоза перечисляют семь адресов с часами 10:00–21:00, общий сайт — 10:00–22:00: в списке сохранены часы именно из формы.

Демо не выпускает действующие сертификаты, не отправляет персональные данные и не принимает оплату. СБП/PayKeeper обозначены как варианты будущей интеграции. Исходный сайт не изменён.

## Основные разделы

| Источник | В демо |
|---|---|
| [spamenu](https://xn--80aa2avdfcf0h.xn--p1ai/spamenu) | `#/catalog` |
| [spaforone](https://xn--80aa2avdfcf0h.xn--p1ai/spaforone) | `#/catalog?category=646199639901` |
| [spafortwo](https://xn--80aa2avdfcf0h.xn--p1ai/spafortwo) | `#/catalog?category=613836505981` |
| [henparty](https://xn--80aa2avdfcf0h.xn--p1ai/henparty) | `#/catalog?category=394068995641` |
| [massage](https://xn--80aa2avdfcf0h.xn--p1ai/massage) | `#/catalog?category=760876001801` |
| [facemassage](https://xn--80aa2avdfcf0h.xn--p1ai/facemassage) | `#/catalog?category=656569195171` |
| [slim](https://xn--80aa2avdfcf0h.xn--p1ai/slim) | `#/catalog?category=601476095411` |
| [subscription](https://xn--80aa2avdfcf0h.xn--p1ai/subscription) | `#/catalog?category=305408334121` |

## Карточки каталога

| Позиция | Источник | В демо | Вариантов |
|---|---|---|---|
| СПА "Горячий шоколад" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/goryachij-shokolad) | `#/service/636056615911` | 2 |
| СПА "Молочные ванны Клеопатры" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/spa-molochnye-vanny-kleopatry) | `#/service/847537222961` | 2 |
| СПА "Любовь к себе" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/spa-lyubov-k-sebe) | `#/service/563368634201` | 3 |
| СПА "Свежесть побережья" | [Открыть](https://экстраспа.рф/spa-svezhest-poberezhya) | `#/service/176043198642` | 2 |
| СПА "Райское время" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/spa-raiskoe-vremya) | `#/service/281927148381` | 2 |
| СПА "Остров наслаждения" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/spa-ostrov-naslazhdeniya) | `#/service/689972339751` | 2 |
| СПА "Пенная вечеринка" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/spa-pennaya-vecherinka) | `#/service/118972185311` | 4 |
| СПА "Арабская царица" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/spa-arabskaya-czaricza) | `#/service/636018881811` | 6 |
| СПА "Антистресс" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/spa-antistress) | `#/service/196931183241` | 1 |
| СПА "Extra Man" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/spa-extra-man) | `#/service/903321445841` | 1 |
| СПА "Восстановление сил" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/spa-vosstanovlenie-sil) | `#/service/528273031421` | 2 |
| СПА "Стройность" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/spa-strojnost) | `#/service/797973817361` | 1 |
| СПА "Дренаж и моделирование" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/drenazh-i-modelirovanie) | `#/service/828244652361` | 1 |
| СПА "Арабская сказка" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/spa-arabskaya-skazka) | `#/service/932175769771` | 2 |
| СПА "Сила и здоровье" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/sila-i-zdorove) | `#/service/218870233531` | 2 |
| СПА "Здоровая спина" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/spa-zdorovaya-spina) | `#/service/810921250371` | 1 |
| СПА-ритуал «Оазис тишины» | [Открыть](https://экстраспа.рф/spa-ritual-oasis) | `#/service/429485208412` | 4 |
| СПА "Extra slim" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/spa-extra-slim) | `#/service/364379813671` | 1 |
| СПА "Mini Spa" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/spa-mini-spa) | `#/service/321446590081` | 1 |
| Кедровая бочка и обертывание | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/kedrovaya-bochka-i-obertyvanie) | `#/service/223448813951` | 1 |
| Кедровая бочка | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/kedrovaya-bochka) | `#/service/250543440722` | 1 |
| Обертывание всего тела | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/obertyvanie-vsego-tela) | `#/service/807014364001` | 1 |
| Инфракрасная сауна | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/infrakrasnaya-sauna) | `#/service/588391661151` | 1 |
| Массаж в четыре руки (на выбор) | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/massazh-v-chetyre-ruki-na-vybor) | `#/service/594953081431` | 1 |
| Скрабирование всего тела | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/skrabirovanie-vsego-tela) | `#/service/941187803171` | 1 |
| Стоун-терапия | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/stoun-terapiya) | `#/service/408238850782` | 1 |
| Массаж для двоих (на выбор) | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/massazh-dlya-dvoikh-na-vybor) | `#/service/356125911431` | 1 |
| Антицеллюлитный массаж | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/anticzellyulitnyj-massazh) | `#/service/354424735981` | 1 |
| Классический массаж | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/klassicheskij-massazh) | `#/service/848870796411` | 1 |
| Лимфодренажный массаж | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/limfodrenazhnyj-massazh) | `#/service/424269184881` | 1 |
| Массаж спины | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/massazh-spiny) | `#/service/558478651001` | 1 |
| Медовый массаж | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/medovyj-massazh) | `#/service/845698254111` | 1 |
| Массаж ног | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/massazh-nog) | `#/service/784782261581` | 1 |
| Скульптурирующий массаж "Бразильская попа" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/skulpturiruyushhij-massazh-brazilskaya-popa) | `#/service/774714331071` | 1 |
| Массаж лица "Классический" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/massazh-licza-klassicheskij) | `#/service/557249416651` | 1 |
| Маска для лица | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/facemask) | `#/service/218691427782` | 1 |
| Массаж лица "Пластический" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/massazh-licza-plasticheskij) | `#/service/711001467511` | 1 |
| Массаж лица "Лимфодренажный" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/massazh-licza-limfodrenazhnyj) | `#/service/258566727631` | 1 |
| Абонемент на "Массаж лица" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-na-massazh-licza) | `#/service/659098730462` | 1 |
| Массаж+Кедровая бочка+Обертывание | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/massazhkedrovaya-bochkaobertyvanie) | `#/service/544400638782` | 1 |
| Идеальное тело | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/idealnoe-telo) | `#/service/240660612711` | 1 |
| Ничего лишнего | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/nichego-lishnego) | `#/service/151790144701` | 1 |
| Абонемент на антицеллюлитный массаж всего тела 10 сеансов | [Открыть](https://экстраспа.рф/abonement-na-anticzellyulitnyj-massazh-vsego-tela-10-seansov) | `#/service/994847204762` | 1 |
| Абонемент на массаж всего тела 10 сеансов | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-na-massazh-vsego-tela-10-seansov) | `#/service/897034019172` | 1 |
| Семейный абонемент на массаж всего тела 20 сеансов | [Открыть](https://экстраспа.рф/abonement-na-massazh-20-seansov) | `#/service/723653092882` | 1 |
| Абонемент на Массаж+Кедровая бочка+Обертывание | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-na-massazhkedrovaya-bochkaobertyvanie) | `#/service/975573750772` | 1 |
| Абонемент на "Массаж спины" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-na-massazh-spiny) | `#/service/236959656451` | 1 |
| Абонемент на спа "Стройность" для одного | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-na-spa-strojnost-dlya-odnogo) | `#/service/152153558661` | 2 |
| Абонемент на спа "Extra slim" для одного | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-na-spa-extra-slim-dlya-odnogo) | `#/service/477635289492` | 2 |
| Абонемент на спа "Mini Spa" для одного | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-na-spa-mini-spa-dlya-odnogo) | `#/service/953389090871` | 2 |
| Абонемент на спа "Райское время" для одного | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-na-spa-rajskoe-vremya-dlya-odnogo) | `#/service/880097668292` | 2 |
| Абонемент на "Кедровая бочка и обертывание" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-na-kedrovaya-bochka-i-obertyvanie) | `#/service/400310939511` | 1 |
| Абонемент на спа "Арабская царица" для одного | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-na-spa-arabskaya-czaricza-dlya-odnogo) | `#/service/326395440452` | 2 |
| Абонемент на СПА "Остров наслаждения" (3 посещения) | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-na-spa-ostrov-naslazhdeniya-3-poseshheniya) | `#/service/520793610311` | 2 |
| Абонемент на СПА «Остров наслаждения» (5 посещений) | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-na-spa-ostrov-naslazhdeniya-5-poseshhenij) | `#/service/693962321441` | 2 |
| Абонемент "Ничего лишнего" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-nichego-lishnego) | `#/service/186237045331` | 1 |
| Абонемент "Идеальное тело" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-idealnoe-telo) | `#/service/930985120611` | 1 |
| Абонемент "Инфракрасная сауна" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/abonement-infrakrasnaya-sauna) | `#/service/189742276631` | 1 |
| Коробка "Merry Christmas" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-336678013222-korobka-merry-christmas) | `#/service/336678013222` | 1 |
| Коробка "Волшебная ночь" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-131219586652-korobka-volshebnaya-noch) | `#/service/131219586652` | 1 |
| Коробка фигурная «Письмо дедушке морозу» | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-377376855402-korobka-figurnaya-pismo-dedushke-morozu) | `#/service/377376855402` | 1 |
| Коробка подарочная "Печенье" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-106557730431-korobka-podarochnaya-pechene) | `#/service/106557730431` | 1 |
| Коробка "Загадай желание" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-964318890711-korobka-zagadai-zhelanie) | `#/service/964318890711` | 1 |
| Коробка "Новогодний сюрприз" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-954829683412-korobka-novogodnii-syurpriz) | `#/service/954829683412` | 1 |
| Коробка подарочная «Верь в чудо» | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-862137246392-korobka-podarochnaya-ver-v-chudo) | `#/service/862137246392` | 1 |
| Коробка фигурная «Подарок от Деда Мороза» | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-883208587251-korobka-figurnaya-podarok-ot-deda-moroza) | `#/service/883208587251` | 1 |
| Коробка с крышкой "Алый бант" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-660806163822-korobka-s-krishkoi-alii-bant) | `#/service/660806163822` | 1 |
| Коробка «С любовью» | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-883425587962-korobka-s-lyubovyu) | `#/service/883425587962` | 1 |
| Коробка «С днём рождения» | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-102948788322-korobka-s-dnyom-rozhdeniya) | `#/service/102948788322` | 1 |
| Коробка подарочная "Love is" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-434597409431-korobka-podarochnaya-love-is) | `#/service/434597409431` | 1 |
| Складная коробка конверт «Best man» | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-331309996531-skladnaya-korobka-konvert-best-man) | `#/service/331309996531` | 1 |
| Коробка подарочная «Для него» | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-473829838472-korobka-podarochnaya-dlya-nego) | `#/service/473829838472` | 1 |
| Коробка складная «Джентельмен» | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-224316530421-korobka-skladnaya-dzhentelmen) | `#/service/224316530421` | 1 |
| Коробка подарочная «Приятных моментов» | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-872354447872-korobka-podarochnaya-priyatnih-momentov) | `#/service/872354447872` | 1 |
| Коробка подарочная "Розовая" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-318127180952-korobka-podarochnaya-rozovaya) | `#/service/318127180952` | 1 |
| Коробка подарочная "Голубая" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-180424233232-korobka-podarochnaya-golubaya) | `#/service/180424233232` | 1 |
| Коробка подарочная "Листья" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-325579946352-korobka-podarochnaya-listya) | `#/service/325579946352` | 1 |
| Коробка подарочная "Золотой бант" | [Открыть](https://xn--80aa2avdfcf0h.xn--p1ai/certificate/tproduct/725516233-143068316301-korobka-podarochnaya-zolotoi-bant) | `#/service/143068316301` | 1 |
| Сертификат на сумму | [Открыть](https://экстраспа.рф/sertifikat-na-summu) | `#/service/549785783081` | 9 |
