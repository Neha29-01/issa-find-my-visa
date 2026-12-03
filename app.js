/* Find My Visa — redesign concept prototype (vanilla JS, no build step).
   Visa rules are simplified for the prototype. Thresholds come from Issa Compass's own quiz
   (400k / 500k / 800k THB). Prices are illustrative. */
(function () {
  'use strict';

  /* ---------- Icons ---------- */
  const I = {
    gem: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M12 21 8 9l4-6 4 6-4 12"/></svg>',
    store: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8M10 20v-5h4v5"/></svg>',
    compass: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>',
    camera: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    star: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>',
    chat: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    map: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>',
    check: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7 10 17l-5-5"/></svg>',
    shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/></svg>',
    tag: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12 12 20l-8-8V4h8l8 8z"/><circle cx="8.5" cy="8.5" r="1.5"/></svg>',
    globe: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    pin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    id: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2.5"/><path d="M14 10h4M14 14h4"/></svg>',
    target: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',
    book: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
    alert: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>',
    laptop: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>',
    brief: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>',
    sun: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    heart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    cap: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m2 9 10-5 10 5-10 5L2 9z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>',
    plane: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5a2.1 2.1 0 0 0-3-3L13 8 4.8 6.2 3 8l7 3.5L7 15H4l-1 1 4 2 2 4 1-1v-3l3.5-3L17 22z"/></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    bank: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10 12 4l9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>',
    clock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    cal: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    swap: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h13l-3-3M17 17H4l3 3"/></svg>',
    people: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 0 1 6 5"/></svg>'
  };

  /* ---------- Data ---------- */
  const PASSPORTS = [
    ['IN','🇮🇳','India'],['US','🇺🇸','United States'],['GB','🇬🇧','United Kingdom'],['DE','🇩🇪','Germany'],['FR','🇫🇷','France'],
    ['AU','🇦🇺','Australia'],['CA','🇨🇦','Canada'],['CN','🇨🇳','China'],['RU','🇷🇺','Russia'],['JP','🇯🇵','Japan'],
    ['KR','🇰🇷','South Korea'],['NL','🇳🇱','Netherlands'],['IT','🇮🇹','Italy'],['ES','🇪🇸','Spain'],['SE','🇸🇪','Sweden'],
    ['PH','🇵🇭','Philippines'],['VN','🇻🇳','Vietnam'],['ID','🇮🇩','Indonesia'],['MY','🇲🇾','Malaysia'],['SG','🇸🇬','Singapore'],
    ['NG','🇳🇬','Nigeria'],['KE','🇰🇪','Kenya'],['ZA','🇿🇦','South Africa'],['EG','🇪🇬','Egypt'],['BR','🇧🇷','Brazil'],
    ['MX','🇲🇽','Mexico'],['AR','🇦🇷','Argentina'],['PK','🇵🇰','Pakistan'],['BD','🇧🇩','Bangladesh'],['LK','🇱🇰','Sri Lanka'],
    ['NP','🇳🇵','Nepal'],['IL','🇮🇱','Israel'],['AE','🇦🇪','United Arab Emirates'],['TR','🇹🇷','Türkiye'],['UA','🇺🇦','Ukraine'],
    ['PL','🇵🇱','Poland'],['NZ','🇳🇿','New Zealand'],['IE','🇮🇪','Ireland'],['CH','🇨🇭','Switzerland'],['XX','🏳️','Refugee or stateless travel document']
  ];
  const NATIONALITY_WORDS = {indian:'IN',american:'US',british:'GB',english:'GB',german:'DE',french:'FR',australian:'AU',canadian:'CA',chinese:'CN',russian:'RU',japanese:'JP',korean:'KR',dutch:'NL',italian:'IT',spanish:'ES',swedish:'SE',filipino:'PH',vietnamese:'VN',indonesian:'ID',malaysian:'MY',singaporean:'SG',nigerian:'NG',kenyan:'KE','south african':'ZA',egyptian:'EG',brazilian:'BR',mexican:'MX',pakistani:'PK',bangladeshi:'BD',nepali:'NP',israeli:'IL',polish:'PL',ukrainian:'UA',irish:'IE',swiss:'CH'};
  const OTHER_PLACES = ['paris','france','bali','indonesia','dubai','london','japan','tokyo','vietnam','portugal','lisbon','spain','barcelona','berlin','singapore','malaysia','kuala lumpur','australia','new york','canada'];

  const LOCATIONS = {
    outside: {label:'Outside Thailand', d:'At home, or living or travelling somewhere else'},
    exempt: {label:'In Thailand, visa-free', d:'You entered without a visa (visa exemption)'},
    visa: {label:'In Thailand, on a visa', d:'Tourist, study, work, family, retirement or another visa'}
  };
  const AGES = [{k:'u50', label:'Under 50', n:40}, {k:'50', label:'50 or over', n:50}, {k:'skip', label:'Prefer not to say', n:null}];
  const HELP = [{k:'diy', label:'I’ll do it myself', d:'A free checklist and forms', service:'diy'},
    {k:'check', label:'Check my plan', d:'An advisor reviews it before I apply', service:'full'},
    {k:'full', label:'Handle everything', d:'Issa prepares and files it for me', service:'full'}];
  const CURRENT = {
    tourist:{n:'tourist visa', label:'Tourist visa', d:'TR, SETV or METV', long:false},
    dependent:{n:'family (dependent) visa', label:'Family visa (dependent)', d:'Non-O — your partner or parent works here', long:true},
    marriage:{n:'marriage visa', label:'Married to a Thai citizen', d:'Non-O (marriage)', long:true},
    ed:{n:'study visa', label:'Study visa', d:'ED — university, language school, Muay Thai', long:true},
    retire:{n:'retirement visa', label:'Retirement visa', d:'Non-O (retirement) or O-A', long:true},
    dtv:{n:'DTV', label:'Destination Thailand Visa', d:'DTV — remote work or soft-power activities', long:true},
    nonb:{n:'work visa', label:'Work visa', d:'Non-B — you work for a Thai company', long:true},
    unsure:{n:'current visa', label:'Not sure', d:'We’ll help you work it out', long:false}
  };
  const GOALS = {
    remote:{label:'Work remotely or freelance', d:'For an employer or clients outside Thailand', short:'Work remotely', icon:'laptop'},
    thaijob:{label:'Work for a Thai company', d:'You have, or are looking for, a job here', short:'Work for a Thai company', icon:'brief'},
    business:{label:'Start or run a business', d:'Own or set up a company in Thailand', short:'Run a business', icon:'store'},
    retire:{label:'Retire here', d:'Settle in Thailand for the long term', short:'Retire', icon:'sun'},
    wealth:{label:'Live off savings or investments', d:'Wealth, passive income or a long break', short:'Live off savings', icon:'gem'},
    partner:{label:'Be with my Thai partner', d:'Married to, or with, a Thai citizen', short:'Be with Thai partner', icon:'heart'},
    family:{label:'Join family here', d:'A relative who works or studies in Thailand', short:'Join family here', icon:'people'},
    study:{label:'Study or train', d:'University, language school, Muay Thai, cooking', short:'Study or train', icon:'cap'},
    visit:{label:'Holiday or short visit', d:'A trip of a few weeks', short:'Holiday', icon:'plane'},
    notsure:{label:'Not sure yet', d:'Show me what’s possible', short:'Not sure yet', icon:'compass'}
  };
  const MONEY = [
    {k:'lt400', thb:[0,400000], label:'Under 400,000'},
    {k:'400', thb:[400000,500000], label:'400,000 – 499,999'},
    {k:'500', thb:[500000,800000], label:'500,000 – 799,999'},
    {k:'800', thb:[800000,3000000], label:'800,000 – 2,999,999'},
    {k:'3m', thb:[3000000,null], label:'3,000,000 or more'},
    {k:'skip', thb:null, label:'Not sure / prefer not to say'}
  ];
  /* Approximate THB per 1 unit, late 2026. Display only — label says "approx." */
  const CURRENCIES = [
    ['THB','Thai baht',1,'🇹🇭','Thailand'],['USD','US dollar',33.5,'🇺🇸','United States America'],['EUR','Euro',37.5,'🇪🇺','Europe Germany France Spain Italy Netherlands Ireland'],['GBP','British pound',45,'🇬🇧','United Kingdom Britain England'],['INR','Indian rupee',0.38,'🇮🇳','India'],
    ['AUD','Australian dollar',23.5,'🇦🇺','Australia'],['CAD','Canadian dollar',23.8,'🇨🇦','Canada'],['NZD','New Zealand dollar',19.5,'🇳🇿','New Zealand'],['SGD','Singapore dollar',26,'🇸🇬','Singapore'],
    ['MYR','Malaysian ringgit',8.1,'🇲🇾','Malaysia'],['IDR','Indonesian rupiah',0.002,'🇮🇩','Indonesia'],['PHP','Philippine peso',0.57,'🇵🇭','Philippines'],['VND','Vietnamese dong',0.00127,'🇻🇳','Vietnam'],
    ['CNY','Chinese yuan',4.95,'🇨🇳','China'],['HKD','Hong Kong dollar',4.3,'🇭🇰','Hong Kong'],['TWD','Taiwan dollar',1.05,'🇹🇼','Taiwan'],['JPY','Japanese yen',0.22,'🇯🇵','Japan'],['KRW','South Korean won',0.023,'🇰🇷','South Korea'],
    ['AED','UAE dirham',9.1,'🇦🇪','United Arab Emirates Dubai'],['SAR','Saudi riyal',8.9,'🇸🇦','Saudi Arabia'],['ILS','Israeli shekel',9.2,'🇮🇱','Israel'],['TRY','Turkish lira',0.8,'🇹🇷','Turkey Türkiye'],['EGP','Egyptian pound',0.67,'🇪🇬','Egypt'],
    ['CHF','Swiss franc',41,'🇨🇭','Switzerland'],['SEK','Swedish krona',3.5,'🇸🇪','Sweden'],['NOK','Norwegian krone',3.2,'🇳🇴','Norway'],['DKK','Danish krone',5,'🇩🇰','Denmark'],['PLN','Polish zloty',8.8,'🇵🇱','Poland'],
    ['RUB','Russian rouble',0.42,'🇷🇺','Russia'],['UAH','Ukrainian hryvnia',0.8,'🇺🇦','Ukraine'],['BRL','Brazilian real',6,'🇧🇷','Brazil'],['MXN','Mexican peso',1.8,'🇲🇽','Mexico'],['ARS','Argentine peso',0.03,'🇦🇷','Argentina'],
    ['ZAR','South African rand',1.9,'🇿🇦','South Africa'],['NGN','Nigerian naira',0.022,'🇳🇬','Nigeria'],['KES','Kenyan shilling',0.26,'🇰🇪','Kenya'],['PKR','Pakistani rupee',0.12,'🇵🇰','Pakistan'],
    ['BDT','Bangladeshi taka',0.27,'🇧🇩','Bangladesh'],['LKR','Sri Lankan rupee',0.1,'🇱🇰','Sri Lanka'],['NPR','Nepalese rupee',0.24,'🇳🇵','Nepal']
  ];
  const curOf = c => CURRENCIES.find(x => x[0] === c) || CURRENCIES[1];
  const curOpt = ([c, n, , fl]) => `<button type="button" class="copt" role="option" data-cur-pick="${c}" aria-selected="${S.facts.currency === c}"><span class="cflag" aria-hidden="true"><span>${fl}</span></span><b>${c}</b><span class="cname">${n}</span>${S.facts.currency === c ? '<span class="ctick" aria-hidden="true">✓</span>' : ''}</button>`;
  function curList(q) {
    q = (q || '').trim().toLowerCase();
    if (q) { const hits = CURRENCIES.filter(x => (x[0] + ' ' + x[1] + ' ' + x[4]).toLowerCase().includes(q)); return hits.length ? `<p class="cgroup">Results</p>${hits.map(curOpt).join('')}` : `<p class="cempty">No currency found for \u201c${esc(q)}\u201d</p>`; }
    const pop = [...new Set([PASS_CUR[S.facts.passport], 'THB', 'USD', 'EUR'].filter(Boolean))];
    const rest = CURRENCIES.filter(x => !pop.includes(x[0])).sort((a, b) => a[0].localeCompare(b[0]));
    return `<p class="cgroup">Popular currencies</p>${pop.map(c => curOpt(curOf(c))).join('')}<p class="cgroup">All currencies</p>${rest.map(curOpt).join('')}`;
  }
  const rate = c => curOf(c)[2];
  const approx = (thb, c) => { if (!c || c === 'THB') return ''; const v = thb / rate(c); const r = v >= 100000 ? Math.round(v / 1000) * 1000 : v >= 1000 ? Math.round(v / 100) * 100 : Math.round(v); return `≈ ${c} ${r.toLocaleString(c === 'INR' ? 'en-IN' : 'en-US')}`; };
  const money = (thb, c) => { c = c || S.facts.currency; if (thb === 0) return 'Free'; if (c === 'THB') return '฿' + thb.toLocaleString(); const v = thb / rate(c); const r = v >= 1000 ? Math.round(v / 10) * 10 : Math.round(v); try { return new Intl.NumberFormat('en', {style:'currency', currency:c, maximumFractionDigits:0}).format(r); } catch (e) { return c + ' ' + r.toLocaleString(); } };
  const plainCurrency = () => `<div class="brow"><span>${I.globe}</span><span class="pl">Currency</span><label class="sr" for="cur-plain">Currency</label><select id="cur-plain" class="sel-plain" data-cursel>${CURRENCIES.map(([c, , , fl]) => `<option value="${c}" ${S.facts.currency === c ? 'selected' : ''}>${fl} ${c}</option>`).join('')}</select></div>`;
  const currencySelect = (id) => { const [c, n, , fl] = curOf(S.facts.currency); return `<div class="cpick" id="${id}"><span class="cur-l">Show amounts in</span>
    <button type="button" class="cpick-btn" aria-haspopup="listbox" aria-expanded="false" data-cpick-toggle><span class="cflag" aria-hidden="true"><span>${fl}</span></span><b>${c}</b><span class="cname">${n}</span><span class="cchev" aria-hidden="true"></span></button>
    <div class="cpick-pop" hidden><label class="cpick-search">${I.search}<input type="text" placeholder="Type a currency / country" aria-label="Search currencies" autocomplete="off" data-cpick-q></label><div class="cpick-list" role="listbox" aria-label="Currencies">${curList('')}</div></div></div>`; };
  const PASS_CUR = {IN:'INR',US:'USD',GB:'GBP',DE:'EUR',FR:'EUR',NL:'EUR',IT:'EUR',ES:'EUR',IE:'EUR',AU:'AUD',CA:'CAD',CN:'CNY',RU:'RUB',JP:'JPY',KR:'KRW',SE:'SEK',PH:'PHP',VN:'VND',ID:'IDR',MY:'MYR',SG:'SGD',NG:'NGN',KE:'KES',ZA:'ZAR',EG:'EGP',BR:'BRL',MX:'MXN',AR:'ARS',PK:'PKR',BD:'BDT',LK:'LKR',NP:'NPR',IL:'ILS',AE:'AED',TR:'TRY',UA:'UAH',PL:'PLN',NZ:'NZD',CH:'CHF'};
  const autoCur = () => { if (!S.curPicked && S.facts.passport && PASS_CUR[S.facts.passport]) S.facts.currency = PASS_CUR[S.facts.passport]; };

  /* Visa detail pages. Facts checked 2 Dec 2026 against: Thaiger LTR & DTV guides (Aug 2026, reviewed against BOI / Thai embassy criteria),
     ThaiLawOnline (Sep 2026) for Non-O money rules, Nation Thailand / TAT (Sep 2026) for the 30-day exemption. */
  const DETAILS = {
    ltr: {
      intro:'A 10-year visa for four groups: wealthy investors, wealthy pensioners, remote professionals and highly skilled experts.',
      glance:[['cal','How long','10 years (5 + 5)'],['tag','Visa fee','฿50,000 per person',50000],['brief','Work','Allowed, with a digital work permit'],['pin','Apply','Online, via Thailand’s Board of Investment']],
      whoTitle:'Who can apply — pick one category',
      who:[
        ['sun','Wealthy pensioner','Age 50+. Pension or passive income of US$80,000 a year — or US$40,000+ plus US$250,000 invested in Thailand.'],
        ['laptop','Work-from-Thailand professional','US$80,000 a year (2-year average) from a foreign employer — or US$40,000+ with a master’s degree. Employer revenue of US$50M+ over 3 years.'],
        ['target','Wealthy global citizen','US$1,000,000 in assets, with US$500,000 invested in Thai bonds, property or business. No income test.'],
        ['cap','Highly skilled professional','US$80,000 a year — or US$40,000 with a master’s — working for a Thai company in a targeted industry.']],
      money:'Depends on your category — see above. Everyone also needs health cover of US$50,000, Thai social security, or US$100,000 in the bank.',
      need:['Passport valid 6+ months','Proof of income or assets for your category','Health insurance or proof of deposit','Category documents, like a degree or employment contract'],
      good:['Report once a year instead of every 90 days','Spouse and children under 20 can join you','Tax benefits on foreign income for most categories'],
      checked:'BOI criteria, via Thaiger (Aug 2026)'
    },
    dtv: {
      intro:'A 5-year visa for remote workers and people coming for Thai activities like Muay Thai or cooking courses.',
      glance:[['cal','How long','5 years, 180 days per entry'],['tag','Visa fee','About ฿10,000',10000],['brief','Work','Remote work for clients abroad only'],['pin','Apply','Outside Thailand, by e-visa']],
      whoTitle:'Who can apply',
      who:[['laptop','Remote workers and freelancers','Working for clients or an employer outside Thailand.'],['cap','Thai activities','Muay Thai, Thai cooking and other approved courses.'],['people','Family','Your spouse and children under 20, as dependants.']],
      money:'฿500,000 in savings, held for about 3 months. Each dependant needs another ฿500,000.',
      moneyThb:500000,
      need:['Age 20 or over','Bank statements showing the savings','A work contract, client proof, or course enrolment letter'],
      good:['Each stay can be extended once by 180 days in Thailand','You can’t work for a Thai company on this visa','Valid 5 years; it can’t be renewed'],
      checked:'Thai embassy rules, via Thaiger (Aug 2026)'
    },
    retire: {
      intro:'A 1-year renewable visa for people aged 50 and over.',
      glance:[['cal','How long','1 year, renewable'],['sun','Age','50 or over'],['brief','Work','Not allowed'],['pin','Apply','Thai embassy abroad, or in Thailand']],
      whoTitle:'Who can apply',
      who:[['sun','Retirees aged 50+','With savings or a pension — no job needed.']],
      money:'฿800,000 in a Thai bank, or ฿65,000 a month in income, or a mix of both.',
      moneyThb:800000,
      need:['Passport','Bank letter or proof of monthly income','Health insurance if you apply from abroad (O-A)'],
      good:['Report your address every 90 days','Savings can drop to ฿400,000 between renewals'],
      checked:'ThaiLawOnline (Sep 2026)'
    },
    marriage: {
      intro:'A 1-year renewable visa to live with your Thai husband or wife.',
      glance:[['cal','How long','1 year, renewable'],['heart','For','Spouses of Thai citizens'],['brief','Work','Allowed, with a work permit'],['pin','Apply','Thai embassy abroad, or in Thailand']],
      whoTitle:'Who can apply',
      who:[['heart','Married to a Thai citizen','Your marriage must be registered in Thailand.']],
      money:'฿400,000 in a Thai bank for 2 months before applying, or ฿40,000 a month in income.',
      moneyThb:400000,
      need:['Thai marriage certificate','Proof of money','Photos and documents about your life together'],
      good:['Immigration may visit your home','No minimum age'],
      checked:'ThaiLawOnline (Sep 2026)'
    },
    exempt: {
      intro:'Many passports can visit Thailand without a visa, for tourism only.',
      glance:[['cal','How long','Up to 30 days (most passports)'],['tag','Cost','Free'],['brief','Work','Not allowed'],['pin','Apply','No application — at the border']],
      whoTitle:'Who can come visa-free',
      who:[['globe','60 countries and territories','30 days for tourism, since 15 September 2026.'],['globe','A few others','15 days, or a visa on arrival.']],
      money:'You may be asked to show funds at the border.',
      need:['Passport valid 6+ months','Onward or return ticket'],
      good:['The old 60-day visa-free stay ended on 15 September 2026','Land-border entries are capped at twice a year'],
      checked:'Nation Thailand and TAT (Sep 2026)'
    }
  };
  const GLOSSARY = [
    ['DTV','Destination Thailand Visa. A 5-year visa for remote workers and people doing activities like Muay Thai or cooking courses. Stays of up to 180 days per entry. Needs 500,000 THB in savings.'],
    ['LTR','Long-Term Resident visa. A 10-year visa for high earners, wealthy retirees, skilled professionals and their families. High income or asset requirements.'],
    ['Non-O','Non-Immigrant O. A family-based visa: married to a Thai, joining a family member who works or studies here, or retiring (50+).'],
    ['Non-B','Non-Immigrant B. The usual work visa. A Thai employer sponsors you, then you get a work permit.'],
    ['ED','Education visa. For students at a school, university or registered course.'],
    ['TR / SETV / METV','Tourist visas — single or multiple entry. For holidays; you cannot work on them.'],
    ['Visa exemption','Entering visa-free. How long you can stay depends on your passport.'],
    ['Work permit','A separate permission to work for a Thai employer. You need the right visa underneath it.'],
    ['90-day report','A check-in with immigration every 90 days for people on long-stay visas.']
  ];

  const VISAS = {
    keep:{name:'Keep your current visa', code:null},
    workpermit:{short:'Work for a Thai employer', whereShort:'In Thailand', name:'Work permit on your current visa', code:'Work permit', lets:'Work legally for a Thai employer while keeping your current long-stay visa', length:'Same as your visa', where:'Your employer applies in Thailand', price:'Fixed after a free check', glossary:'Work permit'},
    nonb:{short:'Live and work for a Thai company', whereShort:'Thai embassy abroad', name:'Work visa, sponsored by a Thai employer', code:'Non-B', lets:'Live here and work for a Thai company', length:'1 year, renewable', where:'Thai embassy abroad, or a change of status where allowed', price:'Fixed after a free check', glossary:'Non-B'},
    dtv:{short:'Live here, work for clients abroad', whereShort:'Outside Thailand', name:'Long-stay visa for remote workers', code:'DTV', lets:'Live here while working for clients or a company outside Thailand', length:'5 years (180 days per entry)', where:'Outside Thailand — in your country of citizenship or residence', price:'฿10,000', fee:10000, glossary:'DTV', diy:true},
    tourist:{short:'Holidays, no work', whereShort:'Outside Thailand', name:'Tourist visa', code:'TR / SETV', lets:'Holidays and exploring — no work', length:'60 days, extendable', where:'Outside Thailand — home country or nearest Thai consulate', price:'Fixed after a free check', glossary:'TR / SETV / METV'},
    exempt:{short:'Short visits', whereShort:'On arrival', name:'Visa-free entry', code:'Visa exemption', lets:'Short visits with no visa', length:'Up to 30 days (most passports)', where:'No application — on arrival', price:'Free', fee:0, glossary:'Visa exemption'},
    retire:{short:'Retire here', whereShort:'Embassy or in Thailand', name:'Retirement visa', code:'Non-O (retirement)', lets:'Live here in retirement, renewable yearly', length:'1 year, renewable', where:'Thai embassy abroad, or in Thailand where allowed', price:'Fixed after a free check', glossary:'Non-O'},
    marriage:{short:'Live with your Thai spouse', whereShort:'Embassy or in Thailand', name:'Visa to live with your Thai spouse', code:'Non-O (marriage)', lets:'Live here with your Thai husband or wife', length:'1 year, renewable', where:'Thai embassy abroad, or in Thailand where allowed', price:'Fixed after a free check', glossary:'Non-O'},
    dependent:{short:'Join family who work or study here', whereShort:'Embassy or in Thailand', name:'Family visa to join a worker or student', code:'Non-O (dependent)', lets:'Live here with a family member who works or studies in Thailand', length:'Matches their visa', where:'Thai embassy abroad, or in Thailand where allowed', price:'Fixed after a free check', glossary:'Non-O'},
    ed:{short:'Study a registered course', whereShort:'Thai embassy abroad', name:'Study visa', code:'ED', lets:'Study at a school, university or registered course', length:'Matches your course', where:'Thai embassy abroad', price:'Fixed after a free check', glossary:'ED'},
    ltr:{short:'10-year stay for high earners', whereShort:'Online', name:'10-year visa for high earners', code:'LTR', lets:'Long-term stay for high earners, wealthy retirees and skilled professionals', length:'10 years', where:'Online application, then an embassy or in Thailand', price:'฿50,000', fee:50000, glossary:'LTR'}
  };

  /* ---------- Measurement: every event maps to a success metric (see README) ---------- */
  window.dataLayer = window.dataLayer || [];
  const track = (event, props) => { const e = Object.assign({event, ts: Date.now()}, props || {}); window.dataLayer.push(e); if (location.search.includes('debug')) console.log('[track]', e); };

  /* ---------- State ---------- */
  const blank = () => ({view:'home', text:'', facts:{passport:null, location:null, current:null, goals:[], money:null, help:null, age:null, currency:'USD', outOfScope:null}, lead:{name:'', email:'', src:''}, from:{}, knownVisa:null, step:0, service:'full', psearch:''});
  let S = blank();
  const app = document.getElementById('app');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pp = code => PASSPORTS.find(p => p[0] === code);

  /* ---------- Free-text understanding (prototype stand-in for the AI) ---------- */
  function understand(text) {
    const t = ' ' + text.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9\s,.']/g, ' ') + ' ';
    const f = {passport:null, location:null, current:null, goals:[], money:null, help:S.facts.help, age:null, currency:S.facts.currency, outOfScope:null};
    const from = {};
    for (const w in NATIONALITY_WORDS) if (t.includes(' ' + w)) { f.passport = NATIONALITY_WORDS[w]; from.passport = w; break; }
    if (!f.passport) for (const p of PASSPORTS) if (t.includes(' ' + p[2].toLowerCase() + ' ') && /passport|from|citizen/.test(t)) { f.passport = p[0]; from.passport = p[2]; break; }
    const TH = '(thailand|bangkok|chiang mai|phuket|pattaya)';
    if (new RegExp(`(^|[^a-z])(living|staying|based) in ${TH}|(^|[^a-z])i live in ${TH}|(currently|already|now) (living |staying |based )?in ${TH}|i'?m (currently )?(living |staying |based )?in ${TH}|i am (currently )?(living |staying |based )?in ${TH}|in ${TH} (now|on a|on an)`).test(t)) f.location = 'visa';
    else if (/thailand/.test(t) === false && OTHER_PLACES.some(p => t.includes(' ' + p))) f.location = null;
    else if (/(in|from) (mumbai|delhi|india|london|uk|us|usa|germany|berlin|my home country)|at home/.test(t)) f.location = 'outside';
    if (/visa.?free|exempt|visa exemption/.test(t)) f.location = 'exempt';
    /* Which visa they hold now: "on a family visa", "have an ED visa", "my husband has a work permit"… */
    const holds = /(on|have|hold|holding|with|got) (a |an |the |my )?([a-z.-]+ ){0,3}visa|on (a |an |the |my )?(dtv|non.?o|non.?b|setv|metv)\b/.test(t);
    const CURW = [[/(marriage|thai spouse|spouse of a thai) visa|non.?o (marriage|based on marriage)/, 'marriage'],
      [/(family|dependent|dependant|accompanying|spouse|trailing) visa|non.?o (dependent|dependant)|(husband|wife|spouse|partner|parent|dad|mum|mom)( \w+)? (has|holds|got) a work permit/, 'dependent'],
      [/\b(ed|education|student|study) visa/, 'ed'], [/retirement visa|\bo.?a visa/, 'retire'], [/\bdtv\b/, 'dtv'],
      [/\b(non.?b|work|business) visa/, 'nonb'], [/tourist visa|\bsetv\b|\bmetv\b/, 'tourist']];
    if (holds || /work permit/.test(t)) for (const [re, k] of CURW) if (re.test(t) && !(k === 'dtv' && !/on (a |the |my )?dtv/.test(t))) { f.current = k; f.location = 'visa'; from.current = k; break; }
    if (/thai (based )?(company|firm|business|employer|school|startup)|thailand based (company|firm)|work for a thai|job (in|here|with a thai|at a thai|in thailand|in bangkok)|(get|find|looking for|land|take) a (job|position)|job offer|teach(ing)? english|work (in|at) a (company|school|firm|hotel)|work here|be employed/.test(t)) f.goals.push('thaijob');
    if (/remote|freelanc|online business|clients (abroad|overseas)|digital nomad|work(ing)? online|from my laptop|self.?employed|my own (business|company)|content creat/.test(t) && !f.goals.includes('thaijob')) f.goals.push('remote');
    if (/retire|retirement|pension/.test(t)) f.goals.push('retire');
    if (/(thai|thailand) (wife|husband|partner|girlfriend|boyfriend|spouse|fianc)|married to a thai|married a thai|my (wife|husband|partner|spouse|girlfriend|boyfriend) is thai/.test(t)) f.goals.push('partner');
    if (/join (my )?(husband|wife|partner|spouse|parents?|family|dad|mum|mom)|accompany(ing)? my/.test(t) && !f.goals.includes('partner') && f.current !== 'dependent') f.goals.push('family');
    if ((/muay thai|study|studying|university|course|cooking class|learn thai|thai language|language school/.test(t) || (/school/.test(t) && !f.goals.includes('thaijob'))) && !/teach/.test(t)) f.goals.push('study');
    if (/holiday|vacation|travel|trip|visit|tourist|sightseeing|backpack|explore/.test(t) && !f.goals.length) f.goals.push('visit');
    const place = OTHER_PLACES.find(p => t.includes(' ' + p + ' ') || t.includes(' ' + p + ','));
    if (place && !/thailand|bangkok|chiang mai|phuket/.test(t)) f.outOfScope = place.replace(/\b\w/g, c => c.toUpperCase());
    const age = t.match(/\b(i am|i'm|im|aged?)\s*(\d{2})\b/); if (age) from.age = +age[2];
    if (/long term|long-term|a year|years|longer/.test(t)) from.long = true;
    from.any = !!(f.passport || f.location || f.current || f.goals.length || f.outOfScope || from.age);
    return {f, from};
  }

  /* ---------- Which questions are still needed ---------- */
  function pending() {
    const f = S.facts, q = [];
    if (f.outOfScope) return q;
    if (!f.passport) q.push('passport');
    if (!f.location) q.push('location');
    if (f.location === 'visa' && !f.current) q.push('current');
    if (!f.goals.length && !S.knownVisa) q.push('goals');
    const needsAge = S.knownVisa ? S.knownVisa === 'retire' : f.goals.includes('retire');
    if (needsAge && !f.age && !S.from.age) q.push('age');
    const needsMoney = S.knownVisa ? ['dtv','retire','marriage','ltr'].includes(S.knownVisa) : f.goals.some(g => ['remote','retire','partner','wealth'].includes(g));
    if (needsMoney && !f.money) q.push('money');
    if (!f.help) q.push('help');
    return q;
  }
  const moneyAtLeast = n => { const m = MONEY.find(x => x.k === S.facts.money); return m && m.thb ? m.thb[0] >= n : null; };

  /* ---------- Recommendation engine (simplified) ---------- */
  function recommend() {
    const f = S.facts, inTH = f.location === 'visa' || f.location === 'exempt';
    const cur = f.current && CURRENT[f.current];
    const out = {groups:[], notFit:[], headline:'', action:null};
    const where = v => (v === 'dtv' || v === 'tourist') && inTH ? ['gap', 'Must be filed from outside Thailand — you’re here now'] : null;
    const add = (outcome, key, extra) => { let g = out.groups.find(x => x.outcome === outcome); if (!g) { g = {outcome, cards:[]}; out.groups.push(g); } g.cards.push(Object.assign({key}, extra)); };

    if (f.outOfScope) {
      out.headline = 'We only help with Thailand visas';
      add('notyet', 'scope', {why:`You mentioned <b>${esc(f.outOfScope)}</b>. Issa Compass specialises in Thailand, so we can’t recommend a visa for ${esc(f.outOfScope)}.`, checks:[]});
      out.action = {label:'Start again for Thailand', go:'describe'};
      return out;
    }
    const g = new Set(f.goals);
    if (S.knownVisa) g.add({dtv:'remote', retire:'retire', marriage:'partner', nonb:'thaijob', ed:'study', tourist:'visit', dependent:'family', ltr:'remote'}[S.knownVisa] || 'visit');

    if (g.has('thaijob')) {
      if (f.current === 'marriage') {
        // Married to a Thai citizen: a work permit can be added to the marriage-based Non-O, no Non-B needed.
        add('add', 'workpermit', {fit:'Likely', why:'You’re married to a Thai citizen, so your Thai employer can add a <b>work permit</b> to your current visa. You don’t need a separate work visa.',
          checks:[['ok','Marriage-based visa (Non-O) in Thailand'],['ask','A Thai employer to apply for it'],['ask','A role open to foreigners']]});
        out.headline = 'You may not need a new visa';
        out.action = {label:'Talk to an advisor about your work permit', advisor:true};
      } else if (f.current === 'dependent') {
        // Issa guidance: dependants on a Non-O cannot work; a separate Non-B and work permit are required.
        add('switch', 'nonb', {fit:'Best fit', why:'Your family visa doesn’t allow work. To take a Thai job you need your own <b>work visa (Non-B)</b>, sponsored by your employer, and then a work permit.',
          checks:[['ask','A job offer from a Thai company'],['ask','Your employer sponsors the visa and work permit'],['ask','You may need to apply from outside Thailand']]});
        out.headline = 'You’ll need a work visa for a Thai job'; out.keepNote = 'stay on it while you job-hunt, but you can’t work on it';
        out.action = {label:'Talk to an advisor before you accept an offer', advisor:true};
        out.notFit.push(['A work permit on your family visa','Dependants on a Non-O visa can’t work in Thailand. A separate Non-B visa and work permit are needed.']);
      } else {
        add('new', 'nonb', {fit:'Best fit', why:'Your employer sponsors a work visa, then a work permit.', checks:[['ask','A job offer from a Thai company'],['ok','Valid passport'], where('nonb')].filter(Boolean)});
        out.headline = 'Your route to working for a Thai company';
        out.action = {label:'Talk to an advisor before you accept an offer', advisor:true};
      }
      out.notFit.push(['DTV (remote-work visa)','It’s for working for clients or employers outside Thailand. It doesn’t let you work for a Thai company.']);
      out.notFit.push(['Tourist visa','You can’t work on it' + (cur && cur.long ? ', and it’s shorter than the visa you already have.' : '.')]);
    }

    if (g.has('remote')) {
      const ok = moneyAtLeast(500000);
      const checks = [[ok === null ? 'ask' : ok ? 'ok' : 'gap', ok === false ? '500,000 THB saved for 3 months — not yet' : '500,000 THB saved for 3 months'], ['ask','Proof of remote work'], where('dtv')].filter(Boolean);
      if (ok === false) {
        add('notyet', 'dtv', {fit:'Not yet', why:'Right visa, one gap: save <b>500,000 THB</b> and hold it <b>3 months</b>.', checks});
        if (!(cur && cur.long)) add('new', f.location === 'outside' ? 'tourist' : 'exempt', {fit:'For now', why:'Visit while you save. No work allowed.', checks:[['ok','No savings requirement'], where('tourist')].filter(Boolean)});
        out.headline = out.headline || 'You’re close to the right visa';
        out.action = out.action || {label:'Get a plan to reach the DTV', advisor:true};
      } else {
        add(cur && cur.long ? 'switch' : 'new', 'dtv', {fit:'Best fit', why:'Made for remote workers who want a long stay.', checks});
        if (moneyAtLeast(3000000)) add('new', 'ltr', {fit:'Also consider', why:'With higher income or assets, the 10-year LTR visa may suit you better.', checks:[['ask','Income of about USD 80,000 a year, or qualifying assets']]});
        out.headline = out.headline || 'The DTV fits your plans';
        out.action = out.action || {label:'Start my DTV application', dtv:true};
      }
      out.notFit.push(['Tourist visa as your main plan','It’s for holidays — 60 days, extendable — not for living and working here.']);
    }

    if (g.has('retire')) {
      const ok = moneyAtLeast(800000), ag = AGES.find(a => a.k === f.age), age = S.from.age || (ag && ag.n);
      const young = age != null && age < 50;
      const checks = [[age ? (young ? 'no' : 'ok') : 'ask', age ? `Aged 50 or over — you said ${S.from.age || ag.label.toLowerCase()}` : 'Aged 50 or over'], [ok === null ? 'ask' : ok ? 'ok' : 'gap', '800,000 THB in a Thai bank, or monthly income']];
      add(young || ok === false ? 'notyet' : 'new', 'retire', {fit: young || ok === false ? 'Not yet' : 'Best fit', why: young ? 'You can apply from age 50. Until then, an advisor can suggest other long-stay visas.' : 'For people 50+ who want to live here.', checks});
      out.headline = out.headline || (young ? 'The retirement visa starts at 50' : ok === false ? 'You’re close to retiring here' : 'The retirement visa fits you');
      out.action = out.action || (young ? {label:'Talk to an advisor about other long stays', advisor:true} : {label:'Start my retirement visa', advisor:false});
    }

    if (g.has('partner')) {
      const ok = moneyAtLeast(400000);
      add(ok === false ? 'notyet' : 'new', 'marriage', {fit: ok === false ? 'Not yet' : 'Best fit', why:'For people married to a Thai citizen.', checks:[['ask','A registered marriage'], [ok === null ? 'ask' : ok ? 'ok' : 'gap','400,000 THB, or monthly income']]});
      out.notFit.push(['Family visa for a worker’s spouse','That’s for joining someone with a Thai work visa, not a Thai citizen.']);
      out.headline = out.headline || 'Your route to living with your partner';
      out.action = out.action || {label:'Start my marriage visa', advisor:false};
    }
    if (g.has('business')) {
      add('new', 'nonb', {fit:'Best fit', why:'To run your own Thai company you need a business visa (Non-B) and a work permit. Company rules apply, so an advisor checks your setup first.', checks:[['ask','A Thai-registered company, or one you’ll set up'],['ask','The company meets work-permit rules (capital and Thai staff)']]});
      out.notFit.push(['Remote-work visa (DTV)','Fine for a business registered abroad, but it doesn’t let you work for a Thai company.']);
      out.headline = out.headline || 'Running a Thai business needs a work visa';
      out.action = out.action || {label:'Talk to an advisor about your company', advisor:true};
    }
    if (g.has('wealth')) {
      add('new', 'ltr', {fit:'If you qualify', why:'The Long-Term Resident visa has a route for wealthy people: about US$1 million in assets, with US$500,000 invested in Thailand.', checks:[['ask','About US$1 million in assets'],['ask','US$500,000 invested in Thailand']]});
      if (!g.has('retire')) add('new', 'retire', {fit:'If you’re 50+', why:'If you’re 50 or over, the retirement visa needs much less: 800,000 THB in a Thai bank.', checks:[['ask','Aged 50 or over'],['ask','800,000 THB in a Thai bank, or monthly income']]});
      out.headline = out.headline || 'Two routes for living off your savings';
      out.action = out.action || {label:'Talk to an advisor about which fits', advisor:true};
    }
    if (g.has('family')) { add('new', 'dependent', {fit:'Best fit', why:'You can join a family member who holds a Thai work or study visa.', checks:[['ask','Their work permit or study documents'],['ask','Proof of relationship (marriage or birth certificate)']]}); out.headline = out.headline || 'Join your family in Thailand'; out.action = out.action || {label:'Start my family visa'}; }
    if (g.has('study')) { add('new', 'ed', {fit:'Best fit', why:'Studying at a registered school, university or course? The study visa covers you for its length.', checks:[['ask','An acceptance letter from the school']]}); if (!g.has('remote')) out.notFit.push(['DTV','Also covers activities like Muay Thai — worth asking if you’ll train for months and have 500,000 THB in savings.']); out.headline = out.headline || 'Your route to studying here'; out.action = out.action || {label:'Start my study visa'}; }
    if (g.has('visit') && !out.groups.length) { add('new', f.location === 'outside' ? 'exempt' : 'tourist', {fit:'Best fit', why:'For a holiday, many passports can enter visa-free. If you need longer or yours isn’t eligible, a tourist visa is next.', checks:[['ask','Check how long your passport gets visa-free']]}); out.headline = 'Enjoy your trip'; out.action = {label:'Check my passport’s visa-free days', advisor:true}; }

    if (cur && cur.long) out.groups.unshift({outcome:'keep', cards:[{key:'keep', note:out.keepNote, fit:'You have', why:`Your <b>${esc(cur.n)}</b> already lets you live here. Keep it while you sort out what’s next — don’t give it up for a shorter visa.`, checks:[]}]});
    if (f.passport === 'XX') { out.groups = [{outcome:'notyet', cards:[{key:'scope', fit:'Advisor', why:'Travel documents for refugees or stateless people follow different rules. An advisor will look at your situation personally — free.', checks:[]}]}]; out.headline = 'Let’s look at this together'; out.action = {label:'Talk to an advisor', advisor:true}; }
    if (!out.groups.length) { out.headline = 'Let’s find the right route together'; add('notyet','scope',{why:'Your situation doesn’t fit a standard route yet. An advisor can check unusual cases — it’s free and you won’t repeat yourself.', checks:[]}); out.action = {label:'Talk to an advisor', advisor:true}; }
    return out;
  }

  /* ---------- Views ---------- */
  function go(view) { if (view !== 'ask') S.qkey = null; S.view = view; render(); window.scrollTo(0, 0); app.focus({preventScroll:true}); }
  function render() {
    const v = {home, describe, understood, ask, result, explore, know, visa:visaPage}[S.view] || home;
    app.innerHTML = '<div class="fade">' + v() + '</div>';
    document.getElementById('crumb').textContent = {home:'Find my visa', describe:'Find my visa', understood:'Check what we understood', ask:'A few questions', result:'Your result', explore:'Explore visas', know:'I know my visa', visa:'Visa details'}[S.view];
  }

  function home() {
    return `<div class="wrap">
      ${stepper(0)}
      <div class="intro">
        <h1>Find the right Thailand visa</h1>
        <p class="lead">Tell us your situation. We\u2019ll show what fits — and why.</p>
      </div>
      <div class="split homesplit"><div class="col">
      <div class="prompt">
        <label class="label" for="tb">Describe your situation</label>
        <textarea id="tb" class="textbox" rows="3" maxlength="600" placeholder="e.g. I\u2019m Indian, living in Bangkok on a family visa, and want to work for a Thai company.">${esc(S.text)}</textarea>
        <div class="prompt-foot"><span class="hint1">${I.shield} Don’t include passport or ID numbers</span><button class="btn arrow" id="toUnderstood" ${S.text.trim() ? '' : 'disabled'}>Find my visa</button></div>
        <p class="field-err" id="tbErr" role="alert" hidden>Tell us a little more — a sentence about where you are and what you want to do is enough.</p>
        <p class="mobile-alt">Prefer not to type? <button class="link" data-go="explore">See what’s possible</button> · <button class="link" data-go="know">I know my visa</button></p>
        <div class="exwrap"><p class="label">Not sure what to write? Tap an example</p><div class="exgrid"><button class="excard" data-ex="I’m British, working remotely for a UK company, and want to live in Thailand for a year."><span class="ei" aria-hidden="true">${I.laptop}</span><span><b>Remote work.</b> I’m British, working remotely for a UK company, and want to live in Thailand for a year.</span></button><button class="excard" data-ex="I’m in Thailand on a dependent visa. My husband has a work permit. I want to work for a Thai company."><span class="ei" aria-hidden="true">${I.book}</span><span><b>Already on a visa.</b> I’m in Thailand on a dependent visa. My husband has a work permit. I want to work for a Thai company.</span></button><button class="excard" data-ex="I’m 58, American, retired, and want to spend most of the year in Chiang Mai."><span class="ei" aria-hidden="true">${I.sun}</span><span><b>Retirement.</b> I’m 58, American, retired, and want to spend most of the year in Chiang Mai.</span></button><button class="excard" data-ex="I run an online business registered outside Thailand and want to move to Bangkok."><span class="ei" aria-hidden="true">${I.store}</span><span><b>Own business.</b> I run an online business registered outside Thailand and want to move to Bangkok.</span></button></div></div>
      </div>
      </div>
      <aside class="side homeside"><p class="label">Or start another way</p>
      <div class="doors">
        <button class="door" data-go="explore"><span class="tile t-amber">${I.map}</span><span class="grow"><b>See what\u2019s possible</b><span class="muted small">Visas by goal, in plain words</span></span><span class="chev">›</span></button>
        <button class="door" data-go="know"><span class="tile t-sand">${I.check}</span><span class="grow"><b>I know my visa</b><span class="muted small">Check if I qualify</span></span><span class="chev">›</span></button>
      </div>
      <div class="trust"><span>${I.globe} Any passport</span><span>${I.id} No sign-up</span><span>${I.shield} Advisor-checked</span></div>
      </aside></div>
    </div>`;
  }

  function describe() { return home(); }

  function factRow(icon, k, v, cls, edit, tint) {
    return `<div class="fact ${cls || ''}"><span class="tile ${cls === 'missing' ? 't-amber' : cls === 'warn' ? 't-rose' : tint || 't-mint'}">${icon}</span><span><span class="k">${k}</span><span class="v">${v}</span></span>${edit ? `<button class="link small" data-edit="${edit}">${cls === 'missing' ? 'Add' : 'Edit'}</button>` : ''}</div>`;
  }
  function understood() {
    const f = S.facts, p = pp(f.passport);
    const rows = [];
    if (f.outOfScope) rows.push(factRow(I.alert, 'Destination', `${esc(f.outOfScope)} — we only cover Thailand`, 'warn'));
    rows.push(f.location ? factRow(I.pin, 'Where you are', LOCATIONS[f.location].label, '', 'location') : factRow(I.pin, 'Where you are', 'Not mentioned', 'missing', 'location'));
    if (f.location === 'visa') rows.push(f.current ? factRow(I.book, 'Current visa', CURRENT[f.current].label, '', 'current', 't-sand') : factRow(I.book, 'Current visa', 'Not mentioned', 'missing', 'current'));
    rows.push(p ? factRow(I.id, 'Passport', `${p[1]} ${p[2]}`, '', 'passport', 't-sand') : factRow(I.id, 'Passport', 'Not mentioned', 'missing', 'passport'));
    rows.push(f.goals.length ? factRow(I.target, 'Your plan', f.goals.map(g => GOALS[g].short).join(' · '), '', 'goals') : factRow(I.target, 'Your plan', 'Not clear yet', 'missing', 'goals'));
    const left = pending().length;
    return `<div class="wrap narrow stack">
      ${stepper(1)}
      <h1 class="t2">Here’s what we understood</h1>
      <p class="muted">${f.outOfScope ? 'One thing needs fixing.' : left ? `${left === 1 ? 'One detail' : left + ' details'} missing — we’ll ask next.` : 'Looks complete.'}</p>
      <div class="facts">${rows.join('')}</div>
      <div class="qnav sticky"><button class="link" data-go="describe">Edit my words</button>
      ${f.outOfScope ? '<button class="btn" data-fixscope>I meant Thailand</button>' : `<button class="btn arrow" data-next>${left ? 'Continue' : 'See my options'}</button>`}</div>
    </div>`;
  }
  function knownPanel() {
    const f = S.facts, p = pp(f.passport);
    const li = (k, v) => `<li><span class="k">${k}</span><span class="v ${v ? '' : 'todo'}">${v || 'To answer'}</span></li>`;
    return `<div class="panel"><h3>What we know so far</h3><ul class="known">
      ${li('Passport', p ? `${p[1]} ${p[2]}` : '')}
      ${li('Where you are', f.location ? LOCATIONS[f.location].label : '')}
      ${f.location === 'visa' ? li('Current visa', f.current ? CURRENT[f.current].label : '') : ''}
      ${S.knownVisa ? li('Visa to check', VISAS[S.knownVisa].name) : li('Goals', f.goals.map(g => GOALS[g].short).join(', '))}
      ${pending().includes('age') || f.age || S.from.age ? li('Age', S.from.age ? String(S.from.age) : f.age ? AGES.find(a => a.k === f.age).label : '') : ''}
      ${pending().includes('money') || f.money ? li('Savings', f.money ? (MONEY.find(m => m.k === f.money).label + (f.money === 'skip' ? '' : ' THB')) : '') : ''}
    </ul>${S.text ? `<p class="tiny" style="margin-top:14px">From your words: “${esc(S.text.slice(0, 90))}${S.text.length > 90 ? '…' : ''}”</p>` : ''}</div>`;
  }

  function ask() {
    const pend = pending();
    if (!pend.length && !S.qkey && !S.editing) { setTimeout(() => go('result')); return ''; }
    const key = S.editing || S.qkey || pend[0]; S.qkey = key;
    const q = [key].concat(pend.filter(k => k !== key));
    const total = S.asked ? Math.max(S.asked, q.length) : q.length; S.asked = total;
    const doneN = total - q.length;
    let body = '';
    const f = S.facts;
    if (key === 'passport') {
      const list = PASSPORTS.filter(p => !S.psearch || p[2].toLowerCase().includes(S.psearch.toLowerCase()));
      body = `<h1 class="t2">Which passport do you hold?</h1><p class="muted" style="margin-top:8px">Have two? Pick the one you’ll travel on.</p>
      <input class="search" id="psearch" placeholder="Search countries" value="${esc(S.psearch)}" aria-label="Search countries" style="margin-top:20px">
      <div class="plist" role="listbox" aria-label="Passports">${list.map(p => `<button class="pbtn" role="option" data-passport="${p[0]}" aria-pressed="${f.passport === p[0]}"><span class="flag" aria-hidden="true">${p[1]}</span>${esc(p[2])}</button>`).join('')}</div>
      <details class="why"><summary>Why we ask</summary>Your passport decides how long you can stay visa-free, which embassies can process your application, and sometimes which visas you can get.</details>`;
    } else if (key === 'location') {
      body = `<h1 class="t2">Where are you right now?</h1><div class="options">${Object.entries(LOCATIONS).map(([k, o]) => `<button class="opt" data-loc="${k}" aria-pressed="${f.location === k}"><span class="mark"></span><span><b>${o.label}</b><span class="d">${o.d}</span></span></button>`).join('')}</div>
      <details class="why"><summary>Why we ask</summary>Some visas can only be applied for from outside Thailand. If you’re already here, there may be ways to extend or change your visa without leaving.</details>`;
    } else if (key === 'current') {
      body = `<h1 class="t2">Which visa are you on now?</h1><p class="muted" style="margin-top:8px">Check the visa in your passport.</p><div class="options two">${Object.entries(CURRENT).map(([k, o]) => `<button class="opt" data-cur="${k}" aria-pressed="${f.current === k}"><span class="mark"></span><span><b>${o.label}</b><span class="d">${o.d}</span></span></button>`).join('')}</div>
      <details class="why"><summary>Why we ask</summary>If you already have a long-stay visa, you may only need to add something (like a work permit) rather than start over.</details>`;
    } else if (key === 'goals') {
      body = `<h1 class="t2">What brings you to Thailand?</h1><p class="muted" style="margin-top:8px">Choose all that apply.</p><div class="options two gcards">${Object.entries(GOALS).map(([k, o]) => `<button class="opt multi gcard" role="checkbox" data-goal="${k}" aria-checked="${f.goals.includes(k)}"><span class="gi" aria-hidden="true">${I[o.icon]}</span><span class="gt"><b>${o.label}</b><span class="d">${o.d}</span></span><span class="mark"></span></button>`).join('')}</div>`;
    } else if (key === 'age') {
      body = `<h1 class="t2">How old are you?</h1><p class="muted" style="margin-top:8px">Thailand’s retirement visa starts at 50.</p>
      <div class="options">${AGES.map(a => `<button class="opt" data-age="${a.k}" aria-pressed="${f.age === a.k}"><span class="mark"></span><span><b>${a.label}</b></span></button>`).join('')}</div>`;
    } else if (key === 'money') {
      const mc = PASS_CUR[f.passport] || f.currency; // the currency they think in, from their passport
      body = `<h1 class="t2">Roughly how much could you show in savings?</h1><p class="muted" style="margin-top:8px">A rough range is enough.</p>
      <div class="options">${MONEY.map(m => `<button class="opt" data-money="${m.k}" aria-pressed="${f.money === m.k}"><span class="mark"></span><span><b>${m.thb ? m.label + ' THB' : m.label}</b>${m.thb && mc !== 'THB' ? `<span class="d">${m.thb[1] ? 'Up to ' : 'From '}${approx(m.thb[1] || m.thb[0], mc).replace('≈ ', 'about ')}</span>` : ''}</span></button>`).join('')}</div>
      <p class="privacy">${I.shield} Only used to match you to visas. We never share it.</p>
      <details class="why"><summary>Why we ask</summary>Thailand\u2019s visas use savings limits — 400,000 THB for a marriage visa, 500,000 THB for the DTV and 800,000 THB for retirement. We only use this to match you; we never share it.</details>`;
    } else if (key === 'help') {
      const L = S.lead;
      body = `<h1 class="t2">How much help would you like?</h1><p class="muted" style="margin-top:8px">So we can show the right next step. You can change it later.</p>
      <div class="options">${HELP.map(h => `<button class="opt" data-help="${h.k}" aria-pressed="${f.help === h.k}"><span class="mark"></span><span><b>${h.label}</b><span class="d">${h.d}</span></span></button>`).join('')}</div>
      <div class="leadbox"><p class="label">Get a copy of your result <span class="opt-tag">Optional</span></p>
        <div class="lead-grid"><label><span>Name</span><input id="leadName" autocomplete="name" value="${esc(L.name)}"></label>
        <label><span>Email</span><input id="leadEmail" type="email" autocomplete="email" value="${esc(L.email)}" aria-describedby="leadErr"></label>
        <label class="wide"><span>How did you hear about us?</span><select id="leadSrc"><option value="">Choose one</option>${['Google search','Social media','Friend or colleague','Expat group or forum','YouTube','Other'].map(o => `<option ${L.src === o ? 'selected' : ''}>${o}</option>`).join('')}</select></label></div>
        <p class="field-err" id="leadErr" role="alert" hidden>That email doesn’t look right. Fix it, or leave it empty.</p>
        <p class="tiny">${I.shield} We’ll send your result and one follow-up. No spam, and we never share it.</p></div>`;
    }
    const pct = Math.round((doneN / (total + 1)) * 100) + 8;
    return `<div class="wrap">${stepper(2)}<div class="split"><div class="col">
      ${S.knownVisa ? '' : ''}<p class="cheer">${q.length === 1 ? 'Last one — then your options.' : doneN === 0 ? `Just ${q.length} quick questions.` : `Nice. ${q.length} to go.`}</p>
      ${body}
      <div class="qnav sticky"><button class="link" data-back>Back</button><button class="btn arrow" data-answer="${key}" ${answered(key) ? '' : 'disabled'}>${q.length === 1 && !S.editing ? 'See my options' : 'Continue'}</button></div>
    </div><aside class="side known-side">${knownPanel()}</aside></div></div>`;
  }
  function answered(k) { const f = S.facts; return k === 'goals' ? f.goals.length > 0 : !!f[{passport:'passport', location:'location', current:'current', money:'money', help:'help', age:'age'}[k]]; }

  function priceCard(o) {
    return `<div class="pcard">
      ${o.title ? `<p class="ptitle">${o.title}</p>${o.lead ? `<p class="plead">${o.lead}</p>` : ''}` : `<div class="pbig"><span class="pamt">${o.big}</span>${o.per ? `<span class="pper">/ ${o.per}</span>` : ''}</div>`}
      ${o.sub ? `<p class="psub">${o.sub}</p>` : ''}
      ${o.rows && o.rows.length ? `<ul class="prows">${o.rows.map(([ic, l, v]) => `<li><span class="pic">${I[ic]}</span><span class="pl">${l}</span><span class="pv">${v}</span></li>`).join('')}</ul>` : ''}
      ${o.box ? `<div class="pbox">${o.box}</div>` : ''}
      ${o.btn}
      <p class="pnote">${I.shield.replace('width="18" height="18"', 'width="15" height="15"')} Advisor-checked before you pay</p>
      ${o.extra || ''}
    </div>`;
  }
  // When the fee isn't fixed yet: today is free, the price is fixed before anyone pays.
  // No fixed fee yet: lead with what happens, never with "Free" in the price spot (it reads as a free visa).
  const checkCard = (btn, box) => priceCard({box, title:'Your price comes after a quick check', lead:'Visa and service fees depend on your situation, so an advisor confirms them first.',
    rows:[['check','Eligibility check','Free'], ['bank','Fees','Set after the check'], ['tag','You pay','Only if you go ahead']], btn});
  const STEPS = ['Describe', 'Check', 'Details', 'Your options'];
  /* The person's own journey to the visa (not Issa's service steps). Plain words, checked against Issa's guides. */
  const ROADMAP = {
    dtv:[['Gather your proof','A remote-work contract or client invoices, and 500,000 THB in savings'],['Apply online from outside Thailand','Through the Thai e-visa site for where you live'],['Enter and stay','Up to 180 days each time you enter']],
    ltr:[['Pick your category','Wealthy, pensioner, remote professional or highly skilled'],['Get approved by the BOI','Thailand’s Board of Investment checks you first'],['Get the visa','Valid for up to 10 years (5 + 5)']],
    retire:[['Prepare your finances','800,000 THB in a Thai bank, or 65,000 THB monthly income'],['Get the retirement visa','From an embassy, or by changing your visa in Thailand'],['Renew every year','At immigration, with updated bank proof']],
    marriage:[['Register your marriage','Translated and legalised documents'],['Show your finances','400,000 THB in a Thai bank, or 40,000 THB monthly income'],['Renew every year','At immigration, together with your spouse']],
    nonb:[['Find a job offer','With an employer who can sponsor foreign staff'],['Your employer applies','For your work visa (Non-B) and work permit'],['Start work','Only once the work permit is approved']],
    workpermit:[['Get a job offer','From a Thai employer'],['Your employer applies','For a work permit on your current visa'],['Start work','Once the permit is approved']],
    ed:[['Enrol','At a school approved to sponsor visas'],['Get the study visa','The school prepares your documents'],['Attend and renew','Keep your attendance up; renew with the school']],
    dependent:[['Gather family documents','Marriage or birth certificate, translated'],['Apply with their papers','Their work permit or study documents'],['Renew with them','Your visa follows theirs']],
    exempt:[['Check your passport','Many passports can enter visa-free for 30 days'],['Enter Thailand','Proof of onward travel and funds may be asked'],['Extend if needed','Once, at an immigration office']],
    tourist:[['Apply for a tourist visa','At an embassy or online'],['Enter Thailand','Stay up to 60 days'],['Extend if needed','Once, at an immigration office']]
  };
  function roadmap(k) {
    let r = ROADMAP[k]; if (!r) return '';
    if (k === 'nonb' && S.facts.current === 'dependent') r = [['Keep your family visa','Stay on it while you job-hunt, but don’t start work'], ...r];
    return `<section class="group"><p class="label">Your roadmap</p><ol class="roadmap">${r.map(([t, s], i) => `<li><span class="rn">${i + 1}</span><span><b>${t}</b><span class="muted small">${s}</span></span></li>`).join('')}</ol></section>`;
  }
  const PHOTO_VISAS = ['dtv','ltr','retire','marriage','tourist','ed','nonb','dependent'];
  function photoCheck() {
    track('photo_check_open');
    openSheet(`<p class="eyebrow">Get ready · Free · 30 seconds</p><h2 id="sheetTitle" style="margin:8px 0 10px">Check your passport-style photo</h2>
      <p class="muted">A wrong photo is one of the most common reasons an application is sent back. Check yours against the rules first.</p>
      <ul class="rules"><li>White or light plain background</li><li>Face fills about 70–80% of the photo</li><li>Look straight ahead, neutral expression</li><li>Both ears visible, shoulders covered</li><li>Only you, sharp, no filters</li></ul>
      <label class="drop"><input type="file" accept="image/jpeg,image/png" data-photo hidden>${I.camera}<b>Choose a photo</b><span class="muted small">JPG or PNG. Trial check only; nothing is submitted.</span></label>`);
  }
  const STEP_SUB = ['In your own words', 'What we understood', 'Only what’s missing', 'Visas that fit you'];
  // Title Case for short chip labels; small joining words stay lower case.
  const SMALL = new Set(['a','an','the','and','or','for','of','on','in','to','at','by','with']);
  const titleCase = s => String(s).split(' ').map((w, i) => (i > 0 && SMALL.has(w.toLowerCase())) ? w.toLowerCase() : w.replace(/^(\(?)(\p{Ll})/u, (m, p, c) => p + c.toUpperCase())).join(' ');
  function stepper(i) {
    // Four equal columns: a thin segment, then the step name and a one-line description.
    return `<nav class="stepper" aria-label="Progress"><ol>${STEPS.map((s, k) => `<li class="${k < i ? 'done' : k === i ? 'now' : ''}" ${k === i ? 'aria-current="step"' : ''}><span class="seg" aria-hidden="true"></span><span class="sl"><span class="sn" aria-hidden="true">${k < i ? '✓' : k + 1}</span>${s}<span class="visually-hidden">${k < i ? ', done' : ''}</span></span><span class="ss">${STEP_SUB[k]}</span></li>`).join('')}</ol><p class="stepcap" aria-hidden="true">Step ${i + 1} of 4 · ${STEPS[i]}</p></nav>`;
  }

  function factGrid(v) {
    return `<div class="fgrid">
      <div class="fi"><span class="tile t-mint">${I.check}</span><span><span class="k">Lets you</span><span class="v">${v.short || v.lets}</span></span></div>
      <div class="fi"><span class="tile t-sand">${I.cal}</span><span><span class="k">How long</span><span class="v">${v.length}</span></span></div>
      <div class="fi"><span class="tile t-amber">${I.pin}</span><span><span class="k">Apply from</span><span class="v">${v.whereShort || v.where}</span></span></div>
      <div class="fi"><span class="tile t-mint">${I.tag}</span><span><span class="k">Visa fee</span><span class="v">${v.fee != null ? money(v.fee) : v.price}</span></span></div>
    </div>`;
  }
  function visaCard(c) {
    if (c.key === 'scope') return `<article class="visa top"><div class="visa-h"><h3>${S.facts.outOfScope ? 'Outside what we cover' : 'An advisor will help'}</h3><span class="tag amber">${c.fit || 'Next step'}</span></div><p class="why-you">${c.why}</p></article>`;
    const v = VISAS[c.key];
    const tagCls = c.fit === 'Not yet' ? 'amber' : c.fit === 'Best fit' || c.fit === 'Likely' ? '' : 'grey';
    const icon = {ok:'✓', gap:'!', no:'✕', ask:'?'}, lab = {ok:'Met', gap:'Not met yet', no:'Not met', ask:'To confirm'};
    return `<article class="visa top">
      <div class="visa-h"><div><h3>${v.name}</h3><button class="code" data-vsheet="${c.key}" aria-label="What is ${esc(v.code)}?">${esc(v.code)}</button></div><span class="tag ${tagCls}">${c.fit}</span></div>
      ${factGrid(v)}
      <p class="why-you">${c.why}</p>
      <button class="link small more" data-visa="${c.key}">See full details: who can apply, money, documents →</button>
      ${c.checks.length ? `<p class="label">What you’ll need</p><ul class="checks">${c.checks.map(([s, t]) => `<li><span class="st ${s}" aria-label="${lab[s]}">${icon[s]}</span><span>${t}</span></li>`).join('')}</ul>` : ''}
    </article>`;
  }
  function altRow(c, outcome) {
    if (c.key === 'keep') { const cur = CURRENT[S.facts.current]; return `<div class="alt"><span class="tile t-sand">${I.book}</span><span class="grow"><b>Keep your current visa</b><span class="muted small">${esc(cur.label)} — ${c.note ? esc(c.note) : 'don’t trade it for a shorter one'}</span></span><span class="tag grey">You have this</span></div>`; }
    if (c.key === 'scope') return '';
    const v = VISAS[c.key];
    return `<button class="alt" data-visa="${c.key}"><span class="tile ${outcome === 'notyet' ? 't-amber' : 't-mint'}">${outcome === 'switch' ? I.swap : I.plane}</span><span class="grow"><b>${v.name}</b><span class="muted small">${v.length} · ${esc(v.code)}</span></span><span class="chev">›</span></button>`;
  }
  const OUTCOME = {keep:'Keep', add:'Add to your visa', switch:'Switch visa', new:'New visa', notyet:'Not yet'};

  function result() {
    const r = recommend(), f = S.facts, p = pp(f.passport);
    const all = []; r.groups.forEach(g => g.cards.forEach(c => all.push([g.outcome, c])));
    const mainIdx = all.findIndex(([o]) => o !== 'keep');
    const main = all[mainIdx < 0 ? 0 : mainIdx];
    const rest = all.filter((x, i) => i !== (mainIdx < 0 ? 0 : mainIdx));
    const pills = [p ? `${p[1]} ${p[2]}` : null, f.location ? LOCATIONS[f.location].label : null, f.current ? CURRENT[f.current].label : null, ...f.goals.map(g => GOALS[g].short), f.help ? HELP.find(h => h.k === f.help).label : null].filter(Boolean);
    const a = r.action || {}, dtv = a.dtv;
    const mv = main && VISAS[main[1].key];
    const fee = mv && mv.fee != null ? mv.fee : null, cur = S.facts.currency;
    const helpK = f.help || 'check', diy = helpK === 'diy';
    const btn = `<button class="btn" style="width:100%" ${a.go ? `data-go="${a.go}"` : a.advisor ? 'data-advisor' : 'data-start'}>${a.advisor ? 'Book a free call' : a.go ? 'Start again' : fee == null ? 'Check my eligibility' : diy ? 'Get my free checklist' : 'Start application'}</button>`;
    const feeSub = fee && cur !== 'THB' ? `Paid in Thai baht: ฿${fee.toLocaleString()}` : '';
    // The help level chosen before results, changeable right here.
    // Service type, Atlys-style: a one-line row (label left, value + chevron right) that opens a list of options with a short description each.
    const svc = `<div class="svcwrap"><div class="brow svcrow"><span>${I.people}</span><span class="pl" id="svc-l">Service type</span>
      <button type="button" class="svc-btn" id="svc-btn" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="svc-l svc-v" data-svc-toggle><span id="svc-v">${HELP.find(h => h.k === helpK).label}</span><span class="chev-d" aria-hidden="true"></span></button></div>
      <div class="svc-pop" role="listbox" aria-labelledby="svc-l" hidden>${HELP.map(h => `<button type="button" role="option" class="svc-opt" data-svc="${h.k}" aria-selected="${helpK === h.k}"><span class="radio" aria-hidden="true"></span><span><b>${h.label}</b><span class="d">${h.d}</span></span></button>`).join('')}</div></div>`;
    const card = a.advisor ? priceCard({title:'Start with a free 15-minute call', lead:'An advisor confirms the right visa and its fees for your situation.', rows:[['bank','Fees','Set after the call'],['tag','You pay','Only if you go ahead']], box: svc + `<div class="brow"><span>${I.check}</span><span class="pl">Your answers are attached</span></div>`, btn})
      : a.go ? priceCard({title:'Start a check for Thailand', btn})
      : fee != null ? priceCard({big:money(fee), per:'visa fee', sub:feeSub, rows:[['bank','Government fee', money(fee)], ['clock','Service fee', diy ? 'Free' : 'Shown before you pay']], box: svc + plainCurrency(), btn})
      : checkCard(btn, svc);
    const notyet = main && main[0] === 'notyet' && main[1].key !== 'scope';
    const steps = a.advisor ? [['Free 15-minute call','An advisor reviews what you told us'],['Clear answer','What you qualify for, in writing'],['You decide','A fixed price — no payment until you agree']]
      : fee == null ? [['Free eligibility check','Your answers are already filled in'],['Your fixed price','Visa and service fees, in writing'],['You decide','No payment until you go ahead']]
      : diy ? [['Free checklist','Documents and forms for this visa'],['You apply','At the embassy or immigration office'],['Help if you need it','Book an advisor any time']]
      : [['Start online','Your answers are already filled in'],['Advisor check','Eligibility confirmed before you pay'],['We file it','Track progress in your dashboard']];
    // Prototype: sample reviews, labelled as samples. On the live site these are real Google reviews for this visa only.
    const vcode = main && VISAS[main[1].key] ? VISAS[main[1].key].code.split(' (')[0] : '';
    const SAMPLE_REVIEWS = [
      ['Sample client', `Clear answer on day one. They told me exactly which documents my ${vcode} needed, and nothing more.`, '2 weeks ago'],
      ['Sample client', 'My advisor spotted a problem with my bank statements before I applied. That saved me a rejection.', '1 month ago']];
    const stars = `<span class="stars" aria-label="5 out of 5 stars">${'★'.repeat(5)}</span>`;
    const reviewSlot = main && main[0] !== 'notyet' && vcode ? `<section class="reviews" aria-label="Client reviews"><div class="rv-head"><p class="label">What clients say</p><span class="rv-tag">Sample reviews</span></div>
      ${SAMPLE_REVIEWS.map(([n, t, w]) => `<figure class="rv"><div class="rv-top">${stars}<span class="muted small">${w}</span></div><blockquote>“${esc(t)}”</blockquote><figcaption><span class="rv-av" aria-hidden="true">${n[0]}</span><span><b>${n}</b><span class="muted small">${esc(vcode)} client</span></span></figcaption></figure>`).join('')}
      <p class="muted small rv-note">Prototype samples. The live page shows real Google reviews from ${esc(vcode)} clients only.</p></section>` : '';
    const next = `<div class="next">${card}
      <button class="btn-ghost save" data-emailsheet${notyet ? '="remind"' : ''}>${I.book} ${notyet ? 'Remind me when I’m ready' : 'Save my result'}</button>
      ${reviewSlot}
      <div class="whatnext"><p class="label">What happens next</p><ol>${steps.map(([t, s]) => `<li><b>${t}</b><span class="muted small">${s}</span></li>`).join('')}</ol></div>
      ${main && main[0] !== 'notyet' && PHOTO_VISAS.includes(main[1].key) ? `<button class="getready" data-photocheck><span class="tile t-mint">${I.camera}</span><span><b>Get ready: check your photo</b><span class="muted small">Free · 30 seconds · before you apply</span></span><span class="chev">›</span></button>` : ''}
      ${a.advisor ? '' : `<button class="help" data-advisor><span><b>Have questions?</b><span class="muted small">Documents, process, price</span></span><span class="tile t-mint">${I.chat}</span></button>`}
    </div>`;
    track('result_view', {outcome: main && main[0], visa: main && main[1].key, passport: f.passport, location: f.location});
    return `<div class="wrap">${stepper(3)}<div class="split"><div class="col">
      <div class="answers resanswers"><span class="ans-k">Based on</span>${pills.map(x => `<span class="pill">${esc(titleCase(x))}</span>`).join('')}<span class="ans-acts"><button class="link small" data-go="understood">Edit</button><button class="link small" data-startover>Start over</button></span></div>
      <h1 class="t2" style="margin-top:20px">${r.headline}</h1>
      ${main ? `<section class="group"><p class="label">${main[0] === 'notyet' ? 'Your goal' : 'Best route'}</p>${visaCard(main[1])}</section>` : ''}
      ${notyet && main[1].key === 'dtv' ? `<section class="group"><p class="label">Your plan to get there</p><ol class="plan"><li><span class="dot">1</span><span><b>Reach ฿500,000 in savings</b><span class="muted small">${S.facts.currency !== 'THB' ? 'About ' + money(500000) + ' — ' : ''}in an account in your name</span></span></li><li><span class="dot">2</span><span><b>Keep it there for 3 months</b><span class="muted small">Embassies check your recent statements</span></span></li><li><span class="dot">3</span><span><b>Apply for the DTV</b><span class="muted small">We’ll remind you when you’re ready</span></span></li></ol></section>` : ''}
      ${main && main[0] !== 'notyet' ? roadmap(main[1].key) : ''}
      ${rest.length ? `<section class="group"><p class="label">Other routes</p><div class="alts">${rest.map(([o, c]) => altRow(c, o)).join('')}</div></section>` : ''}
      ${r.notFit.length ? `<details class="notfit"><summary>Why not other visas?</summary><ul>${r.notFit.map(([n, w]) => `<li><b>${n}:</b> ${w}</li>`).join('')}</ul></details>` : ''}
      <p class="tiny" style="margin-top:32px">Guidance, not legal advice. <button class="link tiny" data-gloss="all">Visa words explained</button></p>
    </div><aside class="side after">${next}</aside></div></div>
    <div class="mcta"><button class="btn arrow" ${a.go ? `data-go="${a.go}"` : a.advisor ? 'data-advisor' : 'data-start'}>${a.advisor ? 'Book a free call' : a.go ? 'Start again' : 'Start application'}</button></div>`;
  }

  function explore() {
    const sel = S.exploreGoal;
    const map = {remote:['dtv','ltr'], thaijob:['nonb','workpermit'], business:['nonb','ltr'], retire:['retire','ltr'], wealth:['ltr','retire'], partner:['marriage'], family:['dependent'], study:['ed','dtv'], visit:['exempt','tourist']};
    const tints = ['t-mint','t-amber','t-sand'];
    return `<div class="wrap">
      <p class="eyebrow">Explore visas</p><h1 class="t2">What do you want to do?</h1>
      <p class="muted" style="margin-top:6px">Pick one to see the visas that fit, in plain words.</p>
      <div class="goals xgoals">${Object.entries(GOALS).filter(([k]) => k !== 'notsure').map(([k, o]) => `<button class="xgoal" data-xgoal="${k}" aria-pressed="${sel === k}"><span class="xi" aria-hidden="true">${I[o.icon]}</span><span class="xt"><b>${o.label}</b><span class="d">${o.d}</span></span></button>`).join('')}</div>
      ${sel ? `<section class="group" id="xres"><p class="label">Visas for: ${GOALS[sel].short}</p>
        <div class="stack">${map[sel].map(k => { const v = VISAS[k]; return `<article class="visa"><div class="visa-h"><div><h3>${v.name}</h3><button class="code" data-vsheet="${k}">${esc(v.code)}</button></div><button class="btn-ghost sm" data-visa="${k}">Details</button></div>${factGrid(v)}</article>`; }).join('')}</div>
        <div class="qnav"><button class="link" data-gloss="all">Visa words explained</button><button class="btn arrow" data-checkgoal="${sel}">Check if I qualify</button></div></section>` : ''}
    </div>`;
  }
  function detailFor(k) {
    const v = VISAS[k], d = DETAILS[k];
    if (d) return d;
    return { intro: v.lets + '.', glance:[['cal','How long',v.length],['tag','Visa fee',v.fee != null ? money(v.fee) : v.price],['check','Lets you',v.short || v.lets],['pin','Apply',v.whereShort || v.where]],
      whoTitle:'Who can apply', who:[['target', v.short || v.name, 'An Issa advisor confirms whether your situation qualifies.']], money:'Depends on your situation — an advisor confirms.', need:['Passport valid 6+ months','Supporting documents for your case'], good:[], checked:'Simplified for this prototype' };
  }
  function visaPage() {
    const k = S.visaKey, v = VISAS[k], d = detailFor(k), c = S.facts.currency;
    const tints = ['t-mint','t-sand','t-amber','t-mint'];
    const glance = d.glance.map(([ic, lab, val, thb], i) => `<div class="fi"><span class="tile ${tints[i]}">${I[ic] || I.check}</span><span><span class="k">${lab}</span><span class="v">${val}</span>${thb && c !== 'THB' ? `<span class="k">${approx(thb, c)}</span>` : ''}</span></div>`).join('');
    const fee = d.glance.find(g => g[3]);
    return `<div class="wrap"><div class="split"><div class="col">
      <button class="link small" data-back-visa>← Back</button>
      <div class="vhead"><div><span class="code static">${esc(v.code)}</span><h1 class="vh1">${v.name}</h1><p class="lead">${d.intro}</p></div></div>
      <section class="group"><p class="label">At a glance</p><div class="fgrid card-pad">${glance}</div></section>
      <section class="group"><p class="label">${d.whoTitle}</p><div class="who ${d.who.length > 2 ? 'two' : ''}">${d.who.map(([ic, t, s], i) => `<div class="whoc"><span class="tile ${tints[i % 4]}">${I[ic] || I.check}</span><b>${t}</b><span class="muted small">${s}</span></div>`).join('')}</div></section>
      <section class="group"><p class="label">Money you’ll need</p><div class="moneyc"><span class="tile t-amber">${I.tag}</span><span><b>${d.money}</b>${d.moneyThb && c !== 'THB' ? `<span class="muted small">${approx(d.moneyThb, c)} (approx.)</span>` : ''}</span></div></section>
      <section class="group two-col"><div><p class="label">What you’ll need</p><ul class="checks">${d.need.map(n => `<li><span class="st ok">✓</span><span>${n}</span></li>`).join('')}</ul></div>
      ${d.good.length ? `<div><p class="label">Good to know</p><ul class="dots">${d.good.map(n => `<li>${n}</li>`).join('')}</ul></div>` : ''}</section>
      <p class="tiny" style="margin-top:36px">Last checked 2 Dec 2026 · ${d.checked}. Rules change — an advisor confirms before you pay.</p>
    </div><aside class="side after"><div class="next">
      ${v.fee != null ? priceCard({big: money(v.fee), per: v.fee ? 'visa fee' : '', sub: v.fee && c !== 'THB' ? `Paid in Thai baht: ฿${v.fee.toLocaleString()}` : '',
          rows:[['bank','Government fee', money(v.fee)], ['clock','Service fee','Shown before you pay']], box: plainCurrency(),
          btn:`<button class="btn" style="width:100%" data-checkvisa="${k}">Check if I qualify</button>`})
        : checkCard(`<button class="btn" style="width:100%" data-checkvisa="${k}">Check if I qualify</button>`)}
      <button class="help" data-advisor><span><b>Have questions?</b><span class="muted small">Talk to an advisor — free</span></span><span class="tile t-mint">${I.chat}</span></button>
    </div></aside></div></div>
    <div class="mcta"><button class="btn arrow" data-checkvisa="${k}">Check if I qualify</button></div>`;
  }

  function know() {
    const list = [['dtv','Remote work, long stay','laptop'],['ltr','10-year visa, high earners','target'],['retire','Retirement (50+)','sun'],['marriage','Thai spouse','heart'],['nonb','Work for a Thai company','brief'],['dependent','Join family here','people'],['ed','Study','cap'],['tourist','Tourist','plane']];
    const tints = ['t-mint','t-amber','t-sand'];
    return `<div class="wrap narrow">
      <p class="eyebrow">I know my visa</p><h1 class="t2">Which visa do you want to check?</h1>
      <p class="muted">We\u2019ll ask only what that visa needs.</p>
      <div class="vlist" role="radiogroup" aria-label="Visa">${list.map(([k, n, ic], i) => `<button class="vopt" role="radio" data-knownvisa="${k}" aria-checked="${S.knownVisa === k}"><span class="tile ${tints[i % 3]}">${I[ic]}</span><span class="grow"><b>${n}</b><span class="code-s">${esc(VISAS[k].code)}</span></span><span class="mark"></span></button>`).join('')}</div>
      <div class="qnav sticky"><button class="link" data-go="home">Back</button><button class="btn arrow" data-knowgo ${S.knownVisa ? '' : 'disabled'}>Check my eligibility</button></div>
    </div>`;
  }

  /* ---------- Sheets & toast ---------- */
  const sheet = document.getElementById('sheet'), backdrop = document.getElementById('sheetBackdrop');
  let lastFocus = null;
  function openSheet(html) { lastFocus = document.activeElement; sheet.innerHTML = '<button class="close" data-close aria-label="Close">×</button>' + html; sheet.hidden = false; backdrop.hidden = false; sheet.querySelector('.close').focus(); }
  function closeSheet() { sheet.hidden = true; backdrop.hidden = true; if (lastFocus) lastFocus.focus(); }
  function glossary(term) {
    const items = term === 'all' ? GLOSSARY : GLOSSARY.filter(g => g[0] === term).concat(GLOSSARY.filter(g => g[0] !== term));
    openSheet(`<p class="eyebrow">Visa words, explained</p><h2 id="sheetTitle" style="margin:8px 0 18px">${term === 'all' ? 'Plain-language glossary' : esc(term)}</h2><dl class="glossary">${items.map(([k, d], i) => `<dt ${i === 0 && term !== 'all' ? 'style="color:var(--green)"' : ''}>${k}</dt><dd>${d}</dd>`).join('')}</dl>`);
  }
  function visaSheet(k) {
    const v = VISAS[k], d = detailFor(k), tints = ['t-mint','t-sand','t-amber','t-mint'];
    openSheet(`<span class="code static">${esc(v.code)}</span><h2 id="sheetTitle" style="margin:12px 0 8px">${v.name}</h2><p class="muted">${d.intro}</p>
      <div class="sgrid">${d.glance.map(([ic, l, val], i) => `<div class="fi"><span class="tile ${tints[i]}">${I[ic] || I.check}</span><span><span class="k">${l}</span><span class="v">${val}</span></span></div>`).join('')}</div>
      <p class="label" style="margin-top:28px">${d.whoTitle}</p>
      <ul class="slist">${d.who.map(([ic, t, s]) => `<li><span class="tile t-mint sm">${I[ic] || I.check}</span><span><b>${t}</b><span class="muted small">${s}</span></span></li>`).join('')}</ul>
      <p class="label" style="margin-top:24px">Money you’ll need</p><p class="smoney">${d.money}</p>
      <button class="btn" style="width:100%;margin-top:24px" data-visa="${k}">See full details</button>
      <button class="link small" style="margin-top:14px" data-gloss="all">All visa words explained</button>`);
  }
  function advisor() {
    const pills = [pp(S.facts.passport)?.[2], S.facts.location && LOCATIONS[S.facts.location].label, S.facts.current && CURRENT[S.facts.current].label, ...S.facts.goals.map(g => GOALS[g].short)].filter(Boolean);
    openSheet(`<p class="eyebrow">Free call</p><h2 id="sheetTitle" style="margin:8px 0 10px">Talk to an Issa advisor</h2><p class="muted">A licensed advisor reviews your situation and confirms what you qualify for. Usually within one working day.</p>
      ${pills.length ? `<div class="card" style="margin-top:18px;box-shadow:none"><p class="small" style="font-weight:700">We’ll share what you told us</p><div class="answers">${pills.map(x => `<span class="pill">${esc(x)}</span>`).join('')}</div>${S.text ? `<p class="quote small" style="margin-top:12px">“${esc(S.text)}”</p>` : ''}</div>` : ''}
      <div class="options"><button class="opt" aria-pressed="true"><span class="mark"></span><span><b>Video call</b><span class="d">15 minutes</span></span></button><button class="opt" aria-pressed="false"><span class="mark"></span><span><b>Chat with your advisor</b><span class="d">Reply in your own time</span></span></button></div>
      <button class="btn" style="width:100%;margin-top:18px" data-booked>Choose a time</button>`);
  }
  let tt;
  function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 3200); }

  /* ---------- Events ---------- */
  function closePickers(except) { document.querySelectorAll('.cpick-pop:not([hidden])').forEach(p => { if (p !== except) { p.hidden = true; p.parentElement.querySelector('.cpick-btn').setAttribute('aria-expanded', 'false'); } }); }
  document.addEventListener('click', e => {
    const openSvc = document.querySelector('.svc-pop:not([hidden])');
    if (openSvc && !e.target.closest('.svcwrap')) { openSvc.hidden = true; document.getElementById('svc-btn')?.setAttribute('aria-expanded', 'false'); }
    if (!e.target.closest('.cpick')) closePickers();
    const b = e.target.closest('button, a'); if (!b) return;
    const d = b.dataset, f = S.facts;
    if (d.cpickToggle !== undefined) { const pop = b.parentElement.querySelector('.cpick-pop'); closePickers(pop); pop.hidden = !pop.hidden; b.setAttribute('aria-expanded', String(!pop.hidden)); if (!pop.hidden) { const q = pop.querySelector('input'); q.value = ''; pop.querySelector('.cpick-list').innerHTML = curList(''); q.focus(); } return; }
    if (d.curPick) { const id = b.closest('.cpick').id; S.facts.currency = d.curPick; S.curPicked = true; render(); document.querySelector('#' + id + ' .cpick-btn')?.focus(); return; }
    if (d.go) { e.preventDefault(); if (d.go === 'home') S.editing = null; go(d.go); return; }
    if (d.quick !== undefined) { S.text = ''; S.from = {}; S.knownVisa = null; S.facts = Object.assign(blank().facts, {currency:S.facts.currency}); S.asked = 0; S.qkey = null; go('ask'); return; }
    if (d.ex !== undefined) { track('example_used'); S.text = d.ex; render(); const tb = document.getElementById('tb'); tb.focus(); tb.setSelectionRange(tb.value.length, tb.value.length); return; }
    if (b.id === 'toUnderstood' && S.text.trim().length < 8) { const er = document.getElementById('tbErr'); er.hidden = false; document.getElementById('tb').setAttribute('aria-invalid', 'true'); document.getElementById('tb').focus(); return; }
    if (b.id === 'toUnderstood' && !understand(S.text).from.any) { const er = document.getElementById('tbErr'); er.innerHTML = 'We couldn’t pick out your situation from that. Try a sentence like the examples, or <button type="button" class="link" data-quick>answer a few quick questions instead</button>.'; er.hidden = false; document.getElementById('tb').setAttribute('aria-invalid', 'true'); track('describe_unclear'); return; }
    if (b.id === 'toUnderstood') { track('describe_submit', {chars: S.text.length}); const u = understand(S.text); S.facts = Object.assign(u.f, {currency:f.currency}); S.from = u.from; autoCur(); S.knownVisa = null; S.asked = 0; go('understood'); return; }
    if (d.fixscope !== undefined) { S.facts.outOfScope = null; S.asked = 0; go(pending().length ? 'ask' : 'result'); return; }
    if (d.next !== undefined) { S.editing = null; S.asked = 0; go(pending().length ? 'ask' : 'result'); return; }
    if (d.edit) { track('fact_edit', {field: d.edit}); S.editing = d.edit; go('ask'); return; }
    if (d.passport) { f.passport = d.passport; autoCur(); render(); return; }
    if (d.loc) { f.location = d.loc; if (d.loc !== 'visa') f.current = null; render(); return; }
    if (d.cur) { f.current = d.cur; render(); return; }
    if (d.goal) { const i = f.goals.indexOf(d.goal); i >= 0 ? f.goals.splice(i, 1) : f.goals.push(d.goal); render(); return; }
    if (d.age) { f.age = d.age; render(); return; }
    if (d.svcToggle !== undefined) { const pop = b.closest('.svcwrap').querySelector('.svc-pop'); const open = pop.hidden; pop.hidden = !open; b.setAttribute('aria-expanded', String(open)); if (open) (pop.querySelector('[aria-selected=true]') || pop.querySelector('.svc-opt')).focus(); return; }
    if (d.svc) { S.facts.help = d.svc; S.service = HELP.find(h => h.k === d.svc).service; track('help_change', {help: d.svc}); render(); document.getElementById('svc-btn')?.focus(); return; }
    if (d.startover !== undefined) { track('start_over', {from: S.view}); const cur = S.facts.currency; S = blank(); S.facts.currency = cur; history.replaceState(null, '', location.pathname); go('home'); return; }
    if (d.photocheck !== undefined) { photoCheck(); return; }
    if (d.help) { f.help = d.help; document.querySelectorAll('[data-help]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.help === d.help))); document.querySelector('[data-answer]').disabled = false; return; }
    if (d.money) { f.money = d.money; render(); return; }
    if (d.answer === 'help') { const em = (S.lead.email || '').trim(), er = document.getElementById('leadErr');
      if (em && !/^\S+@\S+\.\S+$/.test(em)) { er.hidden = false; document.getElementById('leadEmail').setAttribute('aria-invalid', 'true'); document.getElementById('leadEmail').focus(); return; }
      S.service = HELP.find(h => h.k === f.help).service; if (em) track('lead_captured', {help: f.help, source: S.lead.src || null}); else track('help_chosen', {help: f.help}); }
    if (d.answer === 'goals' && f.goals.length === 1 && f.goals[0] === 'notsure') { f.goals = []; track('goal_not_sure'); S.qkey = null; go('explore'); return; }
    if (d.answer) { track('question_answered', {q: d.answer}); S.qkey = null; if (S.editing) { S.editing = null; go(S.view === 'ask' && pending().length ? 'ask' : 'result'); } else go(pending().length ? 'ask' : 'result'); return; }
    if (d.back !== undefined) { S.editing = null; S.qkey = null; go(S.knownVisa ? 'know' : S.text ? 'understood' : 'explore'); return; }
    if (d.service) { S.service = d.service; render(); return; }
    if (d.vsheet) { track('visa_panel_open', {visa: d.vsheet}); visaSheet(d.vsheet); return; }
    if (d.gloss) { glossary(d.gloss); return; }
    if (d.close !== undefined) { closeSheet(); return; }
    if (d.advisor !== undefined) { track('cta_click', {type: 'advisor'}); advisor(); return; }
    if (d.booked !== undefined) { track('advisor_booked'); closeSheet(); toast('Prototype: here you’d pick a time in the advisor’s calendar.'); return; }
    if (d.start !== undefined) { track('cta_click', {type: 'start_application', service: S.service}); toast(`Prototype: this opens your ${S.service === 'diy' ? 'DIY checklist' : 'application'}, with your answers already filled in. You see the fixed price before you pay anything.`); return; }
    if (d.emailsheet !== undefined) { const rem = d.emailsheet === 'remind'; track('save_open', {type: rem ? 'remind' : 'save'}); openSheet(`<p class="eyebrow">${rem ? 'Stay on track' : 'Save your result'}</p><h2 id="sheetTitle" style="margin:8px 0 10px">${rem ? 'Remind me when I’m ready' : 'Email me this result'}</h2><p class="muted">${rem ? 'We’ll email your plan now, and check in in 3 months. No account needed.' : 'No account needed.'}</p><div class="mini"><input id="em" type="email" value="${esc(S.lead.email)}" placeholder="you@example.com" autocomplete="email" aria-label="Email"><button class="btn" data-email>Send</button></div>`); return; }
    if (d.email !== undefined) { if (/\S+@\S+\.\S+/.test(document.getElementById('em').value)) { track('email_saved'); closeSheet(); } const v = document.getElementById('em').value; toast(/\S+@\S+\.\S+/.test(v) ? 'Sent. Your result is in your inbox — no account created.' : 'Please enter an email address.'); return; }
    if (d.xgoal) { S.exploreGoal = d.xgoal; render(); document.getElementById('xres')?.scrollIntoView({behavior:'smooth', block:'start'}); return; }
    if (d.checkgoal) { S.text = ''; S.facts = Object.assign(blank().facts, {goals:[d.checkgoal], currency:f.currency}); S.knownVisa = null; S.asked = 0; go('ask'); return; }
    if (d.knownvisa) { S.knownVisa = d.knownvisa; render(); return; }
    if (d.knowgo !== undefined) { S.text = ''; S.facts = Object.assign(blank().facts, {currency:f.currency}); S.asked = 0; go('ask'); return; }
    if (d.visa) { track('visa_detail_view', {visa: d.visa}); if (!sheet.hidden) closeSheet(); S.prevView = S.view; S.visaKey = d.visa; go('visa'); return; }
    if (d.backVisa !== undefined) { go(S.prevView || 'explore'); return; }
    if (d.checkvisa) { S.knownVisa = d.checkvisa; S.text = ''; S.facts = Object.assign(blank().facts, {currency:f.currency}); S.asked = 0; go('ask'); return; }
    if (d.scenario) { runScenario(d.scenario); return; }
  });
  document.addEventListener('change', e => {
    if (e.target.matches('[data-photo]')) { track('photo_check_upload'); closeSheet(); toast('Prototype: your photo would be checked against the visa rules here.'); return; }
    if (e.target.matches('[data-helpsel]')) { S.facts.help = e.target.value; S.service = HELP.find(h => h.k === e.target.value).service; track('help_change', {help: e.target.value}); render(); document.getElementById('help-sel')?.focus(); return; }
    if (e.target.id === 'leadSrc') { S.lead.src = e.target.value; return; } if (e.target.matches('[data-cursel]')) { S.facts.currency = e.target.value; S.curPicked = true; const id = e.target.id; render(); document.getElementById(id)?.focus(); } });
  document.addEventListener('input', e => {
    if (e.target.id === 'leadName') { S.lead.name = e.target.value; return; }
    if (e.target.id === 'leadEmail') { S.lead.email = e.target.value; document.getElementById('leadErr').hidden = true; e.target.removeAttribute('aria-invalid'); return; }
    if (e.target.matches('[data-cpick-q]')) { e.target.closest('.cpick-pop').querySelector('.cpick-list').innerHTML = curList(e.target.value); return; }
    if (e.target.id === 'tb') { S.text = e.target.value; document.getElementById('toUnderstood').disabled = !S.text.trim(); (document.getElementById('count') || {}).textContent = S.text.length + ' / 600 characters'; if (S.text.trim().length >= 8) { document.getElementById('tbErr').hidden = true; e.target.removeAttribute('aria-invalid'); } }
    if (e.target.id === 'psearch') { S.psearch = e.target.value; const pos = e.target.selectionStart; render(); const s = document.getElementById('psearch'); s.focus(); s.setSelectionRange(pos, pos); }
  });
  backdrop.addEventListener('click', closeSheet);
  document.addEventListener('keydown', e => {
    const openSvc = document.querySelector('.svc-pop:not([hidden])');
    if (openSvc && e.key === 'Escape') { openSvc.hidden = true; const btn = document.getElementById('svc-btn'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); return; }
    if (openSvc && (e.key === 'ArrowDown' || e.key === 'ArrowUp') && e.target.closest('.svc-pop')) { e.preventDefault(); const opts = [...openSvc.querySelectorAll('.svc-opt')]; const k = opts.indexOf(e.target); opts[(k + (e.key === 'ArrowDown' ? 1 : opts.length - 1)) % opts.length].focus(); return; }
    const pop = e.target.closest && e.target.closest('.cpick-pop');
    if (pop) {
      const opts = [...pop.querySelectorAll('.copt')], i = opts.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (opts[i + 1] || opts[0])?.focus(); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); i <= 0 ? pop.querySelector('input').focus() : opts[i - 1].focus(); return; }
      if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); opts[0]?.click(); return; }
      if (e.key === 'Escape') { pop.hidden = true; const btn = pop.parentElement.querySelector('.cpick-btn'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); return; }
    }
    if (e.key === 'Escape' && !sheet.hidden) closeSheet();
  });

  /* ---------- Demo scenarios ---------- */
  const SC = {
    priya:'I am currently living in Thailand on a dependent visa. My husband has a work permit here. I work as a freelance product designer and I want to work for a Thailand based company.',
    remote:'I’m an Indian freelance developer in Mumbai with clients in the US. I want to live in Thailand for a year or longer.',
    paris:'I work remotely and want to live in Paris long term.',
    retire:'I’m 62, British, retired, and want to spend most of the year in Chiang Mai.'
  };
  const toggle = document.getElementById('demoToggle'), menu = document.getElementById('demoMenu');
  toggle.addEventListener('click', () => { menu.hidden = !menu.hidden; toggle.setAttribute('aria-expanded', String(!menu.hidden)); });
  function runScenario(k) { menu.hidden = true; toggle.setAttribute('aria-expanded', 'false'); const cur = S.facts.currency; S = blank(); S.facts.currency = cur; if (k === 'reset') { go('home'); return; } S.text = SC[k]; go('describe'); }

  /* Deep links for screenshots: #describe, #result?scenario=priya etc. */
  function fromHash() {
    const h = location.hash.slice(1); if (!h) return render();
    const [view, qs] = h.split('?'); const params = new URLSearchParams(qs || '');
    const sc = params.get('scenario');
    if (sc && SC[sc]) { S.text = SC[sc]; const u = understand(S.text); S.facts = Object.assign(u.f, {currency:'USD'}); S.from = u.from;
      if (params.get('fill')) { if (!S.facts.passport) S.facts.passport = sc === 'priya' ? 'IN' : 'GB'; if (!S.facts.location) S.facts.location = 'outside'; if (!S.facts.money && pending().includes('money')) S.facts.money = params.get('money') || '500'; if (!S.facts.help) S.facts.help = 'check'; } }
    if (params.get('goal')) S.exploreGoal = params.get('goal');
    if (params.get('visa')) { S.knownVisa = params.get('visa'); S.visaKey = params.get('visa'); }
    if (params.get('cur')) S.facts.currency = params.get('cur');
    if (params.get('clean')) document.getElementById('demo').hidden = true;
    S.view = view || 'home'; render();
  }
  fromHash();
})();
