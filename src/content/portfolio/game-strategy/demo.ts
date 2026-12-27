import type { Localized } from '../../schema';

/**
 * Copy for the economy model. Words in braces are filled in by the demo.
 * Player ids, days and prices are defined with the model, in
 * src/components/portfolio/demos/game-economy/model.ts.
 */
export interface GameEconomyCopy {
  player: string;
  names: Record<'vivian' | 'yuki' | 'marcus' | 'victor', string>;
  /** {name}, {from}, {to}, {sessions}, {minutes} */
  playing: string;
  retention: {
    title: string;
    text: string;
    dayOne: string;
    fall: string;
    fallHelp: string;
    /** {d1}, {d7}, {d14}, {d30} */
    description: string;
  };
  wallet: {
    title: string;
    text: string;
    coins: string;
    price: string;
    /** {growth} */
    priceHelp: string;
    /** {start}, {highest}, {highestDay}, {end} */
    description: string;
    /** {day} */
    dry: string;
  };
  axis: string;
  day: string;
  /** {day}, {value} */
  dayLabel: string;
  /** {day}, {share}, {name}, {coins} */
  dayText: string;
  reset: string;
  results: {
    title: string;
    day7: string;
    day30: string;
    /** {share} */
    ofDayOne: string;
    daysPlayed: string;
    daysPlayedText: string;
    dry: string;
    /** {day} */
    dryValue: string;
    /** {share} */
    dryText: string;
    never: string;
    neverText: string;
    /** {day30}, {dry} */
    announce: string;
  };
  advice: {
    dryTitle: string;
    /** {name}, {day}, {share} */
    dry: string;
    /** {coins}, {price} */
    fixBoth: string;
    fixCoins: string;
    fixPrice: string;
    fixTogether: string;
    pileTitle: string;
    /** {name}, {times} */
    pile: string;
    /** {price} */
    pilePrice: string;
    /** {coins} */
    pileCoins: string;
    holdsTitle: string;
    /** {coins}, {price} */
    holds: string;
  };
  model: {
    title: string;
    /** Each paragraph may use {start}, {minutes} and {upgrades}. */
    text: string[];
  };
}

export const gameEconomyCopy: Localized<GameEconomyCopy> = {
  en: {
    player: 'Who is playing',
    names: { vivian: 'Vivian', yuki: 'Yuki', marcus: 'Marcus', victor: 'Victor' },
    playing: '{name} plays {from}–{to} hours a week: about {sessions} sessions of {minutes} minutes a day.',
    retention: {
      title: 'Retention',
      text: 'Share of installs still playing on each day',
      dayOne: 'Day-1 retention',
      fall: 'How fast it falls',
      fallHelp: 'The exponent k. The higher it is, the sooner players leave.',
      description:
        'Retention curve over 30 days. Day 1: {d1}. Day 7: {d7}. Day 14: {d14}. Day 30: {d30}.',
    },
    wallet: {
      title: 'Coin balance',
      text: 'Coins left at the end of each day',
      coins: 'Coins earned per session',
      price: 'Price of the first upgrade',
      priceHelp: 'Each upgrade costs {growth} more than the last.',
      description:
        'Coin balance over 30 days. It starts at {start}, is highest on day {highestDay} at {highest} and ends at {end}.',
      dry: 'Runs dry on day {day}',
    },
    axis: 'Days since install',
    day: 'Day',
    dayLabel: 'Day {day}: {value}',
    dayText: 'Day {day}: {share} of installs still play. Coins in the balance: {coins}.',
    reset: 'Reset the example',
    results: {
      title: 'Results',
      day7: 'Day-7 retention',
      day30: 'Day-30 retention',
      ofDayOne: '{share} of the day-1 players',
      daysPlayed: 'Days played per install',
      daysPlayedText: 'Area under the curve, days 0–30',
      dry: 'Day the coins run out',
      dryValue: 'Day {day}',
      dryText: '{share} of installs still play then',
      never: 'None',
      neverText: 'The balance lasts all 30 days',
      announce: 'Day-30 retention {day30}. Day the coins run out: {dry}.',
    },
    advice: {
      dryTitle: 'The balance runs dry',
      dry: '{name} runs out of coins on day {day}, while {share} of installs still play.',
      fixBoth:
        'The balance would last 30 days with at least {coins} coins per session, or with a first upgrade at {price} coins or less.',
      fixCoins: 'The balance would last 30 days with at least {coins} coins per session.',
      fixPrice: 'The balance would last 30 days with a first upgrade at {price} coins or less.',
      fixTogether: 'One slider is not enough here: raise the pay and lower the price together.',
      pileTitle: 'The coins pile up',
      pile: '{name} never runs dry, but on day 30 the balance is worth {times} times the next upgrade, so prices stop mattering.',
      pilePrice: 'The first upgrade could cost {price} coins and the balance would still last.',
      pileCoins: 'With {coins} coins per session the balance would still last.',
      holdsTitle: 'The balance holds',
      holds:
        'The coins last all 30 days without piling up: {coins} are left on day 30, when the next upgrade costs {price}.',
    },
    model: {
      title: 'The model',
      text: [
        'This is a teaching model with example inputs, not data from a game. R is the share of installs still playing on day d. B is the coin balance: each day the player earns coins in every session and pays the price P of that day’s upgrade. When the coins do not cover the price, the balance is empty.',
        'Sessions per day come from the persona cards: the middle of the weekly hours, divided by the {minutes}-minute average session and rounded. Every player starts with {start} coins. Coins pile up when the day-30 balance is worth more than {upgrades} upgrades. The two halves do not affect each other: an empty balance does not lower retention here.',
        'The study benchmarks D1, D7 and D30 but gives no target values for them, so the chart marks the days and draws no targets.',
      ],
    },
  },
  fi: {
    player: 'Kuka pelaa',
    names: { vivian: 'Vivian', yuki: 'Yuki', marcus: 'Marcus', victor: 'Victor' },
    playing: '{name} pelaa {from}–{to} tuntia viikossa eli noin {sessions} sessiota päivässä ({minutes} min / sessio).',
    retention: {
      title: 'Pysyvyys',
      text: 'Kunakin päivänä yhä pelaavien osuus asennuksista',
      dayOne: '1. päivän pysyvyys',
      fall: 'Laskun jyrkkyys',
      fallHelp: 'Eksponentti k. Mitä suurempi arvo, sitä nopeammin pelaajat lähtevät.',
      description:
        'Pysyvyyskäyrä 30 päivän ajalta. Päivä 1: {d1}. Päivä 7: {d7}. Päivä 14: {d14}. Päivä 30: {d30}.',
    },
    wallet: {
      title: 'Kolikkosaldo',
      text: 'Kolikoita jäljellä kunkin päivän lopussa',
      coins: 'Kolikoita sessiota kohti',
      price: 'Ensimmäisen parannuksen hinta',
      priceHelp: 'Jokainen parannus maksaa {growth} edellistä enemmän.',
      description:
        'Kolikkosaldo 30 päivän ajalta. Alkusaldo on {start}, korkein saldo {highest} päivänä {highestDay} ja loppusaldo {end}.',
      dry: 'Tyhjä päivänä {day}',
    },
    axis: 'Päiviä asennuksesta',
    day: 'Päivä',
    dayLabel: 'Päivä {day}: {value}',
    dayText: 'Päivä {day}: {share} asentaneista pelaa yhä. Kolikoita saldossa: {coins}.',
    reset: 'Palauta esimerkki',
    results: {
      title: 'Tulokset',
      day7: '7. päivän pysyvyys',
      day30: '30. päivän pysyvyys',
      ofDayOne: '{share} päivän 1 pelaajista',
      daysPlayed: 'Pelipäiviä asennusta kohti',
      daysPlayedText: 'Käyrän alle jäävä ala, päivät 0–30',
      dry: 'Päivä, jona kolikot loppuvat',
      dryValue: 'Päivä {day}',
      dryText: 'Silloin {share} asentaneista pelaa yhä',
      never: 'Ei lopu',
      neverText: 'Saldo riittää kaikki 30 päivää',
      announce: '30. päivän pysyvyys {day30}. Päivä, jona kolikot loppuvat: {dry}.',
    },
    advice: {
      dryTitle: 'Kolikot loppuvat kesken',
      dry: '{name} jää ilman kolikoita päivänä {day}, vaikka {share} asentaneista pelaa yhä.',
      fixBoth:
        'Saldo riittäisi 30 päivää, jos sessiosta saisi vähintään {coins} kolikkoa tai jos ensimmäinen parannus maksaisi enintään {price} kolikkoa.',
      fixCoins: 'Saldo riittäisi 30 päivää, jos sessiosta saisi vähintään {coins} kolikkoa.',
      fixPrice: 'Saldo riittäisi 30 päivää, jos ensimmäinen parannus maksaisi enintään {price} kolikkoa.',
      fixTogether: 'Yksi säädin ei tässä riitä: nosta palkkiota ja laske hintaa yhtä aikaa.',
      pileTitle: 'Kolikoita kertyy liikaa',
      pile: 'Kolikot eivät lopu kesken, mutta päivänä 30 saldo on {times}-kertainen seuraavan parannuksen hintaan nähden, joten hinnoilla ei ole enää väliä.',
      pilePrice: 'Ensimmäinen parannus voisi maksaa {price} kolikkoa, ja saldo riittäisi silti.',
      pileCoins: 'Saldo riittäisi, vaikka sessiosta saisi vain {coins} kolikkoa.',
      holdsTitle: 'Saldo kestää',
      holds:
        'Kolikot riittävät kaikki 30 päivää eivätkä kerry liikaa: päivänä 30 niitä on jäljellä {coins}, ja seuraava parannus maksaa {price}.',
    },
    model: {
      title: 'Malli',
      text: [
        'Tämä on opetusmalli esimerkkiluvuilla, ei oikean pelin dataa. R on päivänä d yhä pelaavien osuus asennuksista. B on kolikkosaldo: pelaaja ansaitsee joka päivä kolikoita jokaisesta sessiosta ja maksaa päivän parannuksesta hinnan P. Kun kolikot eivät kata hintaa, saldo on tyhjä.',
        'Päivän sessiot tulevat persoonakorteista: viikkotuntien keskikohta jaettuna {minutes} minuutin keskimääräisellä sessiolla ja pyöristettynä. Jokainen pelaaja aloittaa {start} kolikolla. Kolikoita kertyy liikaa, kun päivän 30 saldo on yli {upgrades} parannuksen arvoinen. Mallin puoliskot eivät vaikuta toisiinsa: tyhjä saldo ei laske pysyvyyttä.',
        'Tapaustutkimus käyttää vertailupisteinä päiviä D1, D7 ja D30 mutta ei anna niille tavoitearvoja, joten kaavioon on merkitty päivät eikä tavoitteita.',
      ],
    },
  },
  ar: {
    player: 'من يلعب',
    names: { vivian: 'فيفيان', yuki: 'يوكي', marcus: 'ماركوس', victor: 'فيكتور' },
    playing:
      'ساعات اللعب الأسبوعية لدى {name}: من {from} إلى {to}. عدد الجلسات اليومية التقريبي: {sessions}، ومدة الجلسة {minutes} دقيقة.',
    retention: {
      title: 'الاحتفاظ باللاعبين',
      text: 'نسبة من ثبّتوا اللعبة وما زالوا يلعبون في كل يوم',
      dayOne: 'الاحتفاظ في اليوم الأول',
      fall: 'سرعة الانخفاض',
      fallHelp: 'الأس k، وكلما ارتفع غادر اللاعبون أسرع.',
      description:
        'منحنى الاحتفاظ خلال 30 يوماً. اليوم 1: {d1}. اليوم 7: {d7}. اليوم 14: {d14}. اليوم 30: {d30}.',
    },
    wallet: {
      title: 'رصيد العملات',
      text: 'العملات المتبقية في نهاية كل يوم',
      coins: 'العملات المكتسبة في الجلسة',
      price: 'سعر أول ترقية',
      priceHelp: 'يزيد سعر كل ترقية {growth} على سابقتها.',
      description:
        'رصيد العملات خلال 30 يوماً. يبدأ الرصيد عند {start}، ويبلغ أعلى مستوى له في اليوم {highestDay} وهو {highest}، وينتهي عند {end}.',
      dry: 'ينفد الرصيد في اليوم {day}',
    },
    axis: 'الأيام منذ التثبيت',
    day: 'اليوم',
    dayLabel: 'اليوم {day}: {value}',
    dayText: 'اليوم {day}: ما زال {share} ممن ثبّتوا اللعبة يلعبون. رصيد العملات: {coins}.',
    reset: 'إعادة ضبط المثال',
    results: {
      title: 'النتائج',
      day7: 'الاحتفاظ في اليوم 7',
      day30: 'الاحتفاظ في اليوم 30',
      ofDayOne: '{share} من لاعبي اليوم الأول',
      daysPlayed: 'أيام اللعب لكل تثبيت',
      daysPlayedText: 'المساحة تحت المنحنى، من اليوم 0 إلى 30',
      dry: 'يوم نفاد العملات',
      dryValue: 'اليوم {day}',
      dryText: 'ما زال {share} ممن ثبّتوا اللعبة يلعبون حينها',
      never: 'لا يوجد',
      neverText: 'يكفي الرصيد طوال 30 يوماً',
      announce: 'الاحتفاظ في اليوم 30: {day30}. يوم نفاد العملات: {dry}.',
    },
    advice: {
      dryTitle: 'ينفد الرصيد',
      dry: 'ينفد رصيد {name} في اليوم {day}، بينما ما زال {share} ممن ثبّتوا اللعبة يلعبون.',
      fixBoth:
        'ليكفي الرصيد 30 يوماً، ارفع عملات الجلسة إلى {coins} على الأقل، أو اخفض سعر أول ترقية إلى {price} أو أقل.',
      fixCoins: 'ليكفي الرصيد 30 يوماً، ارفع عملات الجلسة إلى {coins} على الأقل.',
      fixPrice: 'ليكفي الرصيد 30 يوماً، اخفض سعر أول ترقية إلى {price} أو أقل.',
      fixTogether: 'لا يكفي هنا تعديل واحد: ارفع عملات الجلسة واخفض السعر معاً.',
      pileTitle: 'تتراكم العملات',
      pile: 'لا ينفد رصيد {name} أبداً، لكنه في اليوم 30 يعادل سعر الترقية التالية مضروباً في {times}، فلا يعود للأسعار أثر.',
      pilePrice: 'لو كان سعر أول ترقية {price} لبقي الرصيد كافياً.',
      pileCoins: 'لو كانت عملات الجلسة {coins} لبقي الرصيد كافياً.',
      holdsTitle: 'الرصيد متوازن',
      holds:
        'تكفي العملات طوال 30 يوماً دون أن تتراكم: الرصيد المتبقي في اليوم 30 هو {coins}، وسعر الترقية التالية {price}.',
    },
    model: {
      title: 'النموذج',
      text: [
        'هذا نموذج تعليمي بمدخلات افتراضية، وليس بيانات من لعبة حقيقية. يرمز R إلى نسبة من ثبّتوا اللعبة وما زالوا يلعبون في اليوم d، ويرمز B إلى رصيد العملات: يكسب اللاعب كل يوم عملات في كل جلسة، ويدفع السعر P لترقية ذلك اليوم. وعندما لا تغطي العملات السعر يصبح الرصيد صفراً.',
        'عدد الجلسات اليومية مأخوذ من بطاقات الشخصيات: متوسط ساعات اللعب الأسبوعية مقسوماً على مدة الجلسة البالغة {minutes} دقيقة ثم مقرّباً. يبدأ كل لاعب برصيد {start} من العملات. ونعدّ العملات متراكمة إذا تجاوز رصيد اليوم 30 قيمة {upgrades} ترقيات. ولا يؤثر أحد جزأي النموذج في الآخر: نفاد الرصيد هنا لا يخفض الاحتفاظ.',
        'تعتمد الدراسة D1 وD7 وD30 نقاطاً مرجعية دون تحديد قيم مستهدفة لها، ولذلك يحدد الرسم هذه الأيام ولا يعرض أهدافاً.',
      ],
    },
  },
};
