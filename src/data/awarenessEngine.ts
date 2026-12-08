import { GhatInfo, Language, LocalizedText, QuizQuestion, SimulationScenario } from '../types/narmada';

export interface QuickChipQuestion extends LocalizedText {
  id: string;
}

export const ONE_TAP_QUESTIONS: QuickChipQuestion[] = [
  {
    id: 'gwarighat_safety',
    en: 'Is Gwarighat water safe for bathing today?',
    hi: 'क्या आज ग्वारीघाट का पानी स्नान के लिए सुरक्षित है?',
    mr: 'आज ग्वारीघाटचे पाणी स्नानासाठी सुरक्षित आहे का?',
    gu: 'શું આજે ગ્વારીઘાટનું પાણી સ્નાન માટે સુરક્ષિત છે?',
  },
  {
    id: 'untreated_drains',
    en: 'Why are untreated drains harmful to Narmada?',
    hi: 'बिना शोधित नाले नर्मदा के लिए हानिकारक क्यों हैं?',
    mr: 'प्रक्रिया न केलेले नाले नर्मदेसाठी हानिकारक का आहेत?',
    gu: 'પ્રક્રિયા વગરના નાળાં નર્મદા માટે નુકસાનકારક કેમ છે?',
  },
  {
    id: 'students_help',
    en: 'How can students help reduce river pollution?',
    hi: 'छात्र नदी प्रदूषण कम करने में कैसे मदद कर सकते हैं?',
    mr: 'विद्यार्थी नदी प्रदूषण कमी करण्यात कशी मदत करू शकतात?',
    gu: 'વિદ્યાર્થીઓ નદીનું પ્રદૂષણ ઘટાડવામાં કેવી રીતે મદદ કરી શકે?',
  },
  {
    id: 'ngt_report',
    en: 'What did the NGT report say about Jabalpur drains?',
    hi: 'एनजीटी (NGT) की रिपोर्ट ने जबलपुर के नालों के बारे में क्या कहा?',
    mr: 'एनजीटी (NGT) अहवालाने जबलपूरच्या नाल्यांबाबत काय सांगितले?',
    gu: 'એનજીટી (NGT) રિપોર્ટે જબલપુરના નાળાં વિશે શું કહ્યું?',
  },
  {
    id: 'pooja_waste',
    en: 'How to dispose of pooja flowers/idols eco-friendly?',
    hi: 'पूजा के फूल और मूर्तियों का पर्यावरण-अनुकूल विसर्जन कैसे करें?',
    mr: 'पूजेची फुले व मूर्तींचे पर्यावरणपूरक विसर्जन कसे करावे?',
    gu: 'પૂજાના ફૂલો અને મૂર્તિઓનું પર્યાવરણને અનુકૂળ વિસર્જન કેવી રીતે કરવું?',
  },
  {
    id: 'do_and_ph',
    en: 'What do Dissolved Oxygen and pH mean?',
    hi: 'घुलित ऑक्सीजन (DO) और pH का क्या मतलब है?',
    mr: 'विरघळलेला ऑक्सिजन (DO) आणि pH म्हणजे काय?',
    gu: 'ઓગળેલો ઓક્સિજન (DO) અને pH નો અર્થ શું છે?',
  },
];

export interface AssistantReply {
  text: string;
  highlights: string[];
  recommendedAction: string;
}

export const SAATHI_WELCOME: LocalizedText = {
  en: 'Namaste! I am Narmada Saathi. Ask me anything about Gwarighat bathing safety, NGT Jabalpur drains, Dissolved Oxygen, or eco-friendly pooja practices—100% offline in English, Hindi, Marathi, and Gujarati.',
  hi: 'नमस्ते! मैं नर्मदा साथी हूँ। आप मुझसे ग्वारीघाट जल सुरक्षा, एनजीटी नालों और नदी संरक्षण के प्रश्न 100% ऑफ़लाइन पूछ सकते हैं।',
  mr: 'नमस्कार! मी नर्मदा साथी आहे. ग्वारीघाट सुरक्षितता, एनजीटी नाले व नदी संवर्धनाविषयी १००% ऑफलाइन प्रश्न विचारा.',
  gu: 'નમસ્તે! હું નર્મદા સાથી છું. ગ્વારીઘાટ સુરક્ષા, એનજીટી નાળાં અને નદી સંરક્ષણ વિશે ૧૦૦% ઓફલાઇન પ્રશ્નો પૂછો.',
};

export function generateSaathiResponse(
  rawQuery: string,
  lang: Language,
  ghats: GhatInfo[],
  scenario: SimulationScenario
): AssistantReply {
  const q = rawQuery.toLowerCase().trim();
  const gwarighat = ghats.find((g) => g.id === 'gwarighat')!;
  const gwMetrics = gwarighat.scenarios[scenario];

  const isGwarighat =
    q.includes('gwarighat') ||
    q.includes('bathing') ||
    q.includes('snan') ||
    q.includes('safe') ||
    q.includes('ग्वारीघाट') ||
    q.includes('स्नान') ||
    q.includes('सुरक्षित') ||
    q.includes('ગ્વારીઘાટ') ||
    q.includes('સ્નાન') ||
    q.includes('સુરક્ષિત');

  const isNgt =
    q.includes('ngt') ||
    q.includes('tribunal') ||
    q.includes('omti') ||
    q.includes('khandari') ||
    q.includes('stp') ||
    q.includes('एनजीटी') ||
    q.includes('ओमती') ||
    q.includes('खंदारी') ||
    q.includes('એનજીટી');

  const isDrainsHarmful =
    (q.includes('untreated') ||
      q.includes('drain') ||
      q.includes('nallah') ||
      q.includes('sewage') ||
      q.includes('नाले') ||
      q.includes('नाला') ||
      q.includes('सीवेज') ||
      q.includes('नाल्या') ||
      q.includes('સાंडपाणी') ||
      q.includes('નાળાં') ||
      q.includes('ગટર')) &&
    !isNgt;

  const isStudents =
    q.includes('student') ||
    q.includes('school') ||
    q.includes('kid') ||
    q.includes('help') ||
    q.includes('youth') ||
    q.includes('छात्र') ||
    q.includes('विद्यार्थी') ||
    q.includes('મદદ') ||
    q.includes('વિદ્યાર્થીઓ');

  const isPooja =
    q.includes('pooja') ||
    q.includes('puja') ||
    q.includes('flower') ||
    q.includes('idol') ||
    q.includes('visarjan') ||
    q.includes('aarti') ||
    q.includes('पूजा') ||
    q.includes('फूल') ||
    q.includes('मूर्ति') ||
    q.includes('विसर्जन') ||
    q.includes('निर्माल्य') ||
    q.includes('પૂજા') ||
    q.includes('ફૂલો') ||
    q.includes('વિસર્જન');

  const isDoPh =
    q.includes('oxygen') ||
    q.includes('dissolved') ||
    q.includes('ph') ||
    q.includes('turbidity') ||
    q.includes('coliform') ||
    q.includes('ऑक्सीजन') ||
    q.includes('ऑक्सिजन') ||
    q.includes('पीएच') ||
    q.includes('ઘुलित') ||
    q.includes('ઓક્સિજન');

  if (isGwarighat) {
    const replies: Record<Language, AssistantReply> = {
      en: {
        text:
          scenario === 'diversion'
            ? `With simulated STP Drain Diversion active, Gwarighat scores ${gwMetrics.wqi}/100 and is Safe for Snan / Bathing (DO ${gwMetrics.doMgL} mg/L, Fecal Coliform ${gwMetrics.fecalColiformMpn} MPN/100ml).`
            : `Under the current simulated baseline, Gwarighat scores ${gwMetrics.wqi}/100 (${gwMetrics.bathingVerdict.en}). Morning walkers and bathers should avoid areas directly adjacent to local drain outlets.`,
        highlights: [
          `Gwarighat WQI: ${gwMetrics.wqi}/100`,
          `Dissolved Oxygen: ${gwMetrics.doMgL} mg/L`,
          `Fecal Coliform: ${gwMetrics.fecalColiformMpn} MPN/100ml`,
        ],
        recommendedAction: 'Toggle "Simulate STP Drain Diversion" above to watch Gwarighat recover to Safe.',
      },
      hi: {
        text:
          scenario === 'diversion'
            ? `सिमुलेटेड STP डायवर्जन मोड में आज ग्वारीघाट का स्कोर ${gwMetrics.wqi}/100 है और यह स्नान के लिए सुरक्षित है।`
            : `सिमुलेटेड बेसलाइन डेटा के अनुसार ग्वारीघाट का स्कोर ${gwMetrics.wqi}/100 है (${gwMetrics.bathingVerdict.hi})। नालों के मुहाने से दूर स्नान करें।`,
        highlights: [
          `ग्वारीघाट WQI: ${gwMetrics.wqi}/100`,
          `घुलित ऑक्सीजन (DO): ${gwMetrics.doMgL} mg/L`,
          `सीवेज भार: ${gwMetrics.fecalColiformMpn} MPN/100ml`,
        ],
        recommendedAction: 'ऊपर "नाला डायवर्जन (STP) सिमुलेट करें" दबाकर जल सुधार देखें।',
      },
      mr: {
        text:
          scenario === 'diversion'
            ? `सिम्युलेटेड STP डायव्हर्जन सक्रिय असताना ग्वारीघाटचा स्कोर ${gwMetrics.wqi}/100 असून स्नानासाठी सुरक्षित आहे.`
            : `सध्याच्या बेसलाइन डेटानुसार ग्वारीघाटचा स्कोर ${gwMetrics.wqi}/100 आहे (${gwMetrics.bathingVerdict.mr}). नाल्यांच्या मुखाजवळ स्नान टाळा.`,
        highlights: [
          `ग्वारीघाट WQI: ${gwMetrics.wqi}/100`,
          `विरघळलेला ऑक्सिजन (DO): ${gwMetrics.doMgL} mg/L`,
          `सांडपाणी भार: ${gwMetrics.fecalColiformMpn} MPN/100ml`,
        ],
        recommendedAction: 'वरील "नाला डायव्हर्जन (STP) सिम्युलेट करा" बटण दाबून बदल पहा.',
      },
      gu: {
        text:
          scenario === 'diversion'
            ? `સિમ્યુલેટેડ STP ડાયવર્ઝન ચાલુ હોય ત્યારે ગ્વારીઘાટનો સ્કોર ${gwMetrics.wqi}/100 છે અને સ્નાન માટે સુરક્ષિત છે.`
            : `વર્તમાન બેઝલાઇન ડેટા મુજબ ગ્વારીઘાટનો સ્કોર ${gwMetrics.wqi}/100 છે (${gwMetrics.bathingVerdict.gu}). નાળાં પાસે સ્નાન કરવાનું ટાળો.`,
        highlights: [
          `ગ્વારીઘાટ WQI: ${gwMetrics.wqi}/100`,
          `ઓગળેલો ઓક્સિજન (DO): ${gwMetrics.doMgL} mg/L`,
          `ગટર ભાર: ${gwMetrics.fecalColiformMpn} MPN/100ml`,
        ],
        recommendedAction: 'ઉપર "નાળા ડાયવર્ઝન (STP) સિમ્યુલેટ કરો" બટન દબાવીને સુધારો જુઓ.',
      },
    };
    return replies[lang];
  }

  if (isNgt) {
    const replies: Record<Language, AssistantReply> = {
      en: {
        text: 'National Green Tribunal (NGT) reviews flagged gaps in intercepting Jabalpur’s urban nallahs—including Omti Nallah, Khandari Nallah, and local ghat drains—into Kathonda and Lalpur STPs.',
        highlights: [
          'Omti Nallah (42.5 MLD) & Khandari Nallah (24.0 MLD) are priority drains.',
          'Connecting drains to STPs stops raw sewage before it reaches the Narmada.',
        ],
        recommendedAction: 'Scroll up to the NGT Drain Diversion Tracker to inspect every nallah.',
      },
      hi: {
        text: 'एनजीटी (NGT) समीक्षाओं में जबलपुर के प्रमुख शहरी नालों (ओमती, खंदारी और ग्वारीघाट) को कठौंदा व लालपुर STP से जोड़ने की अधूरी प्रक्रिया पर जोर दिया गया है।',
        highlights: [
          'ओमती नाला (42.5 MLD) और खंदारी नाला (24.0 MLD) प्रमुख बिंदु हैं।',
          'STP से पूर्ण जुड़ाव होने पर जमतारा और ग्वारीघाट की गुणवत्ता सुधरती है।',
        ],
        recommendedAction: 'ऊपर "एनजीटी नाला डायवर्जन ट्रैकर" देखें।',
      },
      mr: {
        text: 'राष्ट्रीय हरित लवादाच्या (NGT) अहवालात जबलपूरमधील ओमती, खंदारी आणि ग्वारीघाट नाल्यांना कठौंदा व लालपूर एसटीपीशी जोडण्यातील तूट अधोरेखित केली आहे.',
        highlights: [
          'ओमती नाला (४२.५ MLD) व खंदारी नाला (२४.० MLD) प्राधान्य बिंदू आहेत.',
          'सर्व नाले एसटीपीशी जोडल्यास नर्मदेचे पाणी वेगाने सुधारते.',
        ],
        recommendedAction: 'वरील एनजीटी नाला डायव्हर्जन ट्रॅकर पहा.',
      },
      gu: {
        text: 'નેશનલ ગ્રીન ટ્રિબ્યુનલ (NGT) ના અહેવાલમાં જબલપુરના ઓમતી, ખંદારી અને ગ્વારીઘાટ નાળાંને કઠૌંદા અને લાલપુર એસટીપી સાથે જોડવાની જરૂરિયાત દર્શાવાઈ છે.',
        highlights: [
          'ઓમતી નાળું (42.5 MLD) અને ખંદારી નાળું (24.0 MLD) મુખ્ય બિંદુઓ છે.',
          'સંપૂર્ણ એસટીપી જોડાણથી નર્મદાનું પાણી ઝડપથી શુદ્ધ થાય છે.',
        ],
        recommendedAction: 'ઉપર એનજીટી નાળા ડાયવર્ઝન ટ્રેકર જુઓ.',
      },
    };
    return replies[lang];
  }

  if (isDrainsHarmful) {
    const replies: Record<Language, AssistantReply> = {
      en: {
        text: 'Untreated drains carry household wastewater, detergents, and bacteria into the river. Decomposing waste consumes Dissolved Oxygen—choking fish—and raises Fecal Coliform levels.',
        highlights: [
          'Drops Dissolved Oxygen below 6.0 mg/L.',
          'Raises Fecal Coliform beyond bathing safety limits.',
        ],
        recommendedAction: 'Use the 3-Tap Report Event panel to report overflowing drains.',
      },
      hi: {
        text: 'बिना शोधित नालों का गंदा पानी नदी की घुलित ऑक्सीजन कम कर देता है, जिससे मछलियों का दम घुटता है और स्नान करने वालों को संक्रमण का खतरा बढ़ता है।',
        highlights: [
          'ऑक्सीजन 6.0 mg/L से नीचे गिर सकती है।',
          'फीकल कोलीफॉर्म जीवाणु बढ़ जाते हैं।',
        ],
        recommendedAction: 'प्रदूषण दिखने पर दाईं ओर 3-टैप रिपोर्टर से सूचना दें।',
      },
      mr: {
        text: 'प्रक्रिया न केलेले सांडपाणी नदीतील विरघळलेला ऑक्सिजन कमी करते, ज्यामुळे माशांना धोका निर्माण होतो व आजार पसरणारे जंतू वाढतात.',
        highlights: [
          'ऑक्सिजन ६.० mg/L च्या खाली घसरतो.',
          'स्नानासाठी पाणी असुरक्षित होते.',
        ],
        recommendedAction: 'नाला गळती दिसल्यास उजवीकडील ३-टॅप पॅनेलमध्ये नोंदवा.',
      },
      gu: {
        text: 'પ્રક્રિયા વગરનું ગંદું નાળું નદીમાં ઓગળેલો ઓક્સિજન ઘટાડે છે, જેનાથી માછલીઓને નુકસાન થાય છે અને બેક્ટેરિયા વધે છે.',
        highlights: [
          'ઓક્સિજન 6.0 mg/L થી નીચે જઈ શકે છે.',
          'સ્નાન માટે પાણી અસુરક્ષિત બને છે.',
        ],
        recommendedAction: 'ગંદુ નાળું દેખાય તો જમણી બાજુના ૩-ટેપ પેનલમાં નોંધાવો.',
      },
    };
    return replies[lang];
  }

  if (isStudents) {
    const replies: Record<Language, AssistantReply> = {
      en: {
        text: 'Students can refuse single-use plastics near ghats, guide families to use Arpan Kund flower bins, join eco-club cleanups, and report pollution in 3 taps.',
        highlights: [
          'Carry reusable water bottles to ghats.',
          'Earn your Narmada Guardian Certificate via civic reporting.',
        ],
        recommendedAction: 'Play the 2-Minute Eco-Quiz next to this chat!',
      },
      hi: {
        text: 'छात्र घाटों पर सिंगल-यूज़ प्लास्टिक बंद कर सकते हैं, परिवार को अर्पण कुंड का उपयोग सिखा सकते हैं और 3-टैप रिपोर्टर से प्रदूषण की सूचना दे सकते हैं।',
        highlights: [
          'पॉलीथीन के बिना फूल अर्पित करें।',
          'प्रदूषण रिपोर्ट कर नर्मदा रक्षक प्रमाणपत्र पाएं।',
        ],
        recommendedAction: 'बगल में दिया गया 2-मिनट इको-क्विज़ खेलें!',
      },
      mr: {
        text: 'विद्यार्थी घाटांवर सिंगल-युज प्लास्टिक टाळू शकतात, निर्माल्य कलशाचा वापर करू शकतात आणि ३-टॅप रिपोर्टरद्वारे तक्रार नोंदवू शकतात.',
        highlights: [
          'प्लास्टिक पिशव्या नदीत टाकू नका.',
          'नागरिक अहवालाद्वारे नर्मदा रक्षक प्रमाणपत्र मिळवा.',
        ],
        recommendedAction: 'शेजारील २-मिनिटांची इको-क्विझ खेळा!',
      },
      gu: {
        text: 'વિદ્યાર્થીઓ ઘાટ પર સિંગલ-યુઝ પ્લાસ્ટિક બંધ કરી શકે છે, પરિવારને અર્પણ કુંડનો ઉપયોગ શીખવી શકે છે અને ૩-ટેપમાં પ્રદૂષણ નોંધાવી શકે છે.',
        highlights: [
          'ઘાટ પર પ્લાસ્ટિકની થેલીઓ ન નાખો.',
          'પ્રદૂષણ નોંધાવી નર્મદા રક્ષક પ્રમાણપત્ર મેળવો.',
        ],
        recommendedAction: 'બાજુમાં આપેલ ૨-મિનિટની ઇકો-ક્વિઝ રમો!',
      },
    };
    return replies[lang];
  }

  if (isPooja) {
    const replies: Record<Language, AssistantReply> = {
      en: {
        text: 'Always remove plastic wrappers, place flowers in ghat Arpan Kund compost bins, and use unbaked natural clay idols with organic colors instead of Plaster of Paris.',
        highlights: [
          'PoP idols release heavy metals and block riverbeds.',
          'Composted flowers become organic manure & incense.',
        ],
        recommendedAction: 'Report plastic dumping using the right-hand Event Reporter.',
      },
      hi: {
        text: 'फूल और मालाएं बिना प्लास्टिक थैली के घाटों पर बने "अर्पण कुंड" में डालें तथा POP की जगह प्राकृतिक मिट्टी की मूर्तियों का उपयोग करें।',
        highlights: [
          'अर्पण कुंड के फूलों से जैविक खाद बनती है।',
          'कच्ची मिट्टी की मूर्तियाँ पानी को प्रदूषित नहीं करतीं।',
        ],
        recommendedAction: 'घाट पर प्लास्टिक दिखे तो तुरंत रिपोर्ट करें।',
      },
      mr: {
        text: 'फुले व हार प्लास्टिकशिवाय घाटावरील "निर्माल्य कलश / अर्पण कुंडात" टाका आणि पीओपीऐवजी शाडू मातीच्या मूर्ती वापरा.',
        highlights: [
          'निर्माल्यापासून सेंद्रिय खत तयार होते.',
          'शाडू मातीच्या मूर्ती पाण्यात सहज विरघळतात.',
        ],
        recommendedAction: 'घाटावर प्लास्टिक कचरा दिसल्यास लगेच नोंदवा.',
      },
      gu: {
        text: 'ફૂલો અને હાર પ્લાસ્ટિક વગર ઘાટ પરના "અર્પણ કુંડ"માં મૂકો અને POP ને બદલે કુદરતી માટીની મૂર્તિઓનો ઉપયોગ કરો.',
        highlights: [
          'અર્પણ કુંડના ફૂલોમાંથી જૈવિક ખાતર બને છે.',
          'માટીની મૂર્તિઓ પાણીને પ્રદૂષિત કરતી નથી.',
        ],
        recommendedAction: 'ઘાટ પર પ્લાસ્ટિક કચરો દેખાય તો તરત નોંધાવો.',
      },
    };
    return replies[lang];
  }

  if (isDoPh) {
    const replies: Record<Language, AssistantReply> = {
      en: {
        text: 'Dissolved Oxygen (DO) is the oxygen gas mixed in water that fish breathe (>= 6.0 mg/L is healthy). pH measures acidity vs. alkalinity (6.5–8.5 is balanced for bathing and fish).',
        highlights: [
          'DO >= 6.0 mg/L supports native fish like Mahseer.',
          'pH 6.5–8.5 keeps river water gentle on skin.',
        ],
        recommendedAction: 'Compare Bhedaghat vs Jamtara in the dashboard above!',
      },
      hi: {
        text: 'घुलित ऑक्सीजन (DO) पानी में घुली हवा है जिससे मछलियाँ सांस लेती हैं (>= 6.0 mg/L उत्तम)। pH पानी के अम्लीय या क्षारीय संतुलन को दर्शाता है (6.5–8.5 सुरक्षित)।',
        highlights: [
          'DO >= 6.0 mg/L: मछलियों के लिए स्वस्थ।',
          'pH 6.5–8.5: त्वचा और जलचरों के लिए संतुलित।',
        ],
        recommendedAction: 'ऊपर भेड़ाघाट और जमतारा के आंकड़ों की तुलना करें।',
      },
      mr: {
        text: 'विरघळलेला ऑक्सिजन (DO) म्हणजे पाण्यातील ऑक्सिजन ज्यामुळे मासे श्वास घेतात (>= ६.० mg/L उत्तम). pH पाण्याचा समतोल दाखवतो (६.५–८.५ सुरक्षित).',
        highlights: [
          'DO >= ६.० mg/L: माशांसाठी आरोग्यदायी.',
          'pH ६.५–८.५: स्नान व जलचरांसाठी सुरक्षित.',
        ],
        recommendedAction: 'वरील डॅशबोर्डवर भेडाघाट आणि जमताराची तुलना पहा.',
      },
      gu: {
        text: 'ઓગળેલો ઓક્સિજન (DO) એ પાણીમાં રહેલો ઓક્સિજન છે જેનાથી માછલીઓ શ્વાસ લે છે (>= 6.0 mg/L સ્વસ્થ). pH પાણીનું સંતુલન દર્શાવે છે (6.5–8.5 સુરક્ષિત).',
        highlights: [
          'DO >= 6.0 mg/L: માછલીઓ માટે ઉત્તમ.',
          'pH 6.5–8.5: ત્વચા અને જળચરો માટે સંતુલિત.',
        ],
        recommendedAction: 'ઉપર ભેડાઘાટ અને જમતારાના આંકડાઓની સરખામણી કરો.',
      },
    };
    return replies[lang];
  }

  const fallback: Record<Language, AssistantReply> = {
    en: {
      text: 'I am Narmada Saathi (100% offline). Ask me about Gwarighat bathing safety, NGT Jabalpur drains, Dissolved Oxygen, pH, or eco-friendly pooja disposal.',
      highlights: [
        'Tap any of the 6 quick-question buttons above.',
        'Switch between English, Hindi, Marathi, and Gujarati anytime.',
      ],
      recommendedAction: 'Try: "Is Gwarighat water safe for bathing today?"',
    },
    hi: {
      text: 'मैं नर्मदा साथी हूँ (100% ऑफ़लाइन)। आप मुझसे ग्वारीघाट स्नान सुरक्षा, एनजीटी नालों, DO, pH या पूजा सामग्री विसर्जन के बारे में पूछ सकते हैं।',
      highlights: [
        'ऊपर दिए 6 एक-टैप प्रश्नों में से कोई भी चुनें।',
        'किसी भी समय अंग्रेजी, हिंदी, मराठी या गुजराती बदलें।',
      ],
      recommendedAction: 'कोशिश करें: "क्या आज ग्वारीघाट का पानी स्नान के लिए सुरक्षित है?"',
    },
    mr: {
      text: 'मी नर्मदा साथी आहे (१००% ऑफलाइन). ग्वारीघाट सुरक्षितता, एनजीटी नाले, DO, pH किंवा निर्माल्य विसर्जनाबद्दल विचारा.',
      highlights: [
        'वरील ६ त्वरित प्रश्नांपैकी कोणताही एक निवडा.',
        'कधीही इंग्रजी, हिंदी, मराठी किंवा गुजराती भाषा निवडा.',
      ],
      recommendedAction: 'प्रयत्न करा: "आज ग्वारीघाटचे पाणी स्नानासाठी सुरक्षित आहे का?"',
    },
    gu: {
      text: 'હું નર્મદા સાથી છું (૧૦૦% ઓફલાઇન). ગ્વારીઘાટ સુરક્ષા, એનજીટી નાળાં, DO, pH અથવા પૂજા સામગ્રી વિશે પૂછો.',
      highlights: [
        'ઉપર આપેલા ૬ ત્વરિત પ્રશ્નોમાંથી કોઈપણ પસંદ કરો.',
        'ગમે ત્યારે અંગ્રેજી, હિન્દી, મરાઠી અથવા ગુજરાતી પસંદ કરો.',
      ],
      recommendedAction: 'પ્રયાસ કરો: "શું આજે ગ્વારીઘાટનું પાણી સ્નાન માટે સુરક્ષિત છે?"',
    },
  };
  return fallback[lang];
}

export const ECO_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: {
      en: 'Which Jabalpur site is famous for its Marble Rocks gorge along the Narmada River?',
      hi: 'जबलपुर का कौन-सा स्थान नर्मदा नदी की संगमरमर की चट्टानों के लिए प्रसिद्ध है?',
      mr: 'जबलपूरमधील कोणते ठिकाण नर्मदेच्या संगमरवरी खडकांसाठी प्रसिद्ध आहे?',
      gu: 'જબલપુરનું કયું સ્થળ નર્મદા નદીના સંગેમરમર ખડકો માટે પ્રખ્યાત છે?',
    },
    options: [
      { en: 'Bhedaghat', hi: 'भेड़ाघाट', mr: 'भेडाघाट', gu: 'ભેડાઘાટ' },
      { en: 'Jamtara', hi: 'जमतारा', mr: 'जमतारा', gu: 'જમતારા' },
      { en: 'Omti Chowk', hi: 'ओमती चौक', mr: 'ओमती चौक', gu: 'ઓમતી ચોક' },
      { en: 'Khandari Hill', hi: 'खंदारी पहाड़ी', mr: 'खंदारी टेकडी', gu: 'ખંદારી ટેકરી' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Bhedaghat is renowned worldwide for its towering Marble Rocks and Dhuandhar Falls, forming a key upstream conservation zone.',
      hi: 'भेड़ाघाट अपनी ऊँची संगमरमर की चट्टानों और धुआंधार जलप्रपात के लिए विश्व प्रसिद्ध है।',
      mr: 'भेडाघाट त्याच्या उंच संगमरवरी खडकांसाठी आणि धुआंधार धबधब्यासाठी जगप्रसिद्ध आहे.',
      gu: 'ભેડાઘાટ તેના ઊંચા સંગેમરમર ખડકો અને ધુઆંધાર ધોધ માટે વિશ્વપ્રસિદ્ધ છે.',
    },
  },
  {
    id: 'q2',
    question: {
      en: 'Why do river fish need healthy Dissolved Oxygen (DO >= 6.0 mg/L)?',
      hi: 'नदी की मछलियों को स्वस्थ घुलित ऑक्सीजन (DO >= 6.0 mg/L) की आवश्यकता क्यों होती है?',
      mr: 'नदीतील माशांना विरघळलेला ऑक्सिजन (DO >= ६.० mg/L) का आवश्यक असतो?',
      gu: 'નદીની માછલીઓને સ્વસ્થ ઓગળેલા ઓક્સિજન (DO >= 6.0 mg/L) ની જરૂર કેમ હોય છે?',
    },
    options: [
      {
        en: 'It makes water taste salty',
        hi: 'इससे पानी नमकीन बनता है',
        mr: 'यामुळे पाणी खारट होते',
        gu: 'તેનાથી પાણી ખારું બને છે',
      },
      {
        en: 'Fish breathe oxygen dissolved in water through their gills',
        hi: 'मछलियाँ अपने गलफड़ों से पानी में घुली ऑक्सीजन से सांस लेती हैं',
        mr: 'मासे कल्ल्यांद्वारे पाण्यात विरघळलेला ऑक्सिजन श्वास घेतात',
        gu: 'માછલીઓ પોતાના ચૂઈ (ગિલ્સ) વડે પાણીમાં ઓગળેલો ઓક્સિજન શ્વાસમાં લે છે',
      },
      {
        en: 'It turns river water bright green',
        hi: 'इससे पानी गहरा हरा हो जाता है',
        mr: 'यामुळे पाणी गडद हिरवे होते',
        gu: 'તેનાથી પાણી ઘેરા લીલા રંગનું થાય છે',
      },
      {
        en: 'It melts plastic bags faster',
        hi: 'इससे प्लास्टिक जल्दी गलता है',
        mr: 'यामुळे प्लास्टिक लवकर विरघळते',
        gu: 'તેનાથી પ્લાસ્ટિક ઝડપથી ઓગળે છે',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Just like humans breathe air, fish and aquatic life rely on oxygen dissolved in clean flowing water.',
      hi: 'जैसे मनुष्य हवा में सांस लेते हैं, वैसे ही मछलियाँ पानी में घुली ऑक्सीजन से जीवित रहती हैं।',
      mr: 'ज्याप्रमाणे आपण हवेत श्वास घेतो, तसेच मासे पाण्यात विरघळलेल्या ऑक्सिजनवर जगतात.',
      gu: 'જેમ માણસો હવામાં શ્વાસ લે છે, તેમ માછલીઓ પાણીમાં ઓગળેલા ઓક્સિજનથી જીવે છે.',
    },
  },
  {
    id: 'q3',
    question: {
      en: 'What is the main solution emphasized in NGT reviews to stop sewage entering the Narmada?',
      hi: 'नर्मदा में सीवेज रोकने के लिए एनजीटी (NGT) समीक्षाओं में मुख्य समाधान क्या बताया गया है?',
      mr: 'नर्मदेत सांडपाणी जाणे थांबवण्यासाठी एनजीटीने मुख्य उपाय कोणता सांगितला आहे?',
      gu: 'નર્મદામાં ગટરનું પાણી જતું અટકાવવા NGT એ મુખ્ય ઉપાય શું દર્શાવ્યો છે?',
    },
    options: [
      {
        en: 'Covering ghats with plastic sheets',
        hi: 'घाटों को प्लास्टिक से ढकना',
        mr: 'घाट प्लास्टिकने झाकणे',
        gu: 'ઘાટોને પ્લાસ્ટિકથી ઢાંકવા',
      },
      {
        en: 'Intercepting & diverting untreated nallahs to Sewage Treatment Plants (STPs)',
        hi: 'बिना शोधित नालों को रोककर एसटीपी (STP) से जोड़ना',
        mr: 'प्रक्रिया नसलेले नाले अडवून एसटीपीकडे (STP) वळवणे',
        gu: 'પ્રક્રિયા વગરના નાળાં અટકાવીને એસટીપી (STP) તરફ વાળવા',
      },
      {
        en: 'Stopping all morning walkers',
        hi: 'सुबह की सैर बंद करना',
        mr: 'सकाळचे फिरणे बंद करणे',
        gu: 'સવારની સહેલ બંધ કરવી',
      },
      {
        en: 'Adding soap to the drains',
        hi: 'नालों में साबुन मिलाना',
        mr: 'नाल्यांत साबण मिसळणे',
        gu: 'નાળાંમાં સાબુ ભેળવવો',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Tapping and diverting drains like Omti and Khandari Nallahs to STPs cleans wastewater before it reaches the river.',
      hi: 'ओमती और खंदारी जैसे नालों को एसटीपी से जोड़कर पानी साफ करने के बाद ही छोड़ना मुख्य समाधान है।',
      mr: 'ओमती व खंदारी सारखे नाले एसटीपीकडे वळवून सांडपाणी स्वच्छ करणे हा मुख्य उपाय आहे.',
      gu: 'ઓમતી અને ખંદારી જેવા નાળાં એસટીપી સાથે જોડીને પાણી શુદ્ધ કરવું એ મુખ્ય ઉપાય છે.',
    },
  },
  {
    id: 'q4',
    question: {
      en: 'What is the eco-friendly way to handle pooja flowers and garlands at Gwarighat?',
      hi: 'ग्वारीघाट पर पूजा के फूल और मालाओं का पर्यावरण-अनुकूल निपटान क्या है?',
      mr: 'ग्वारीघाटवर पूजेची फुले व हारांचे पर्यावरणपूरक व्यवस्थापन कसे करावे?',
      gu: 'ગ્વારીઘાટ પર પૂજાના ફૂલો અને હારનો પર્યાવરણને અનુકૂળ નિકાલ કયો છે?',
    },
    options: [
      {
        en: 'Toss them inside sealed plastic bags into the current',
        hi: 'प्लास्टिक की थैली में बांधकर पानी में फेंकना',
        mr: 'प्लास्टिक पिशवीत बांधून पाण्यात टाकणे',
        gu: 'પ્લાસ્ટિકની થેલીમાં બાંધીને પાણીમાં ફેંકવા',
      },
      {
        en: 'Place them in designated Arpan Kund / compost bins without plastic',
        hi: 'बिना प्लास्टिक के घाट पर बने अर्पण कुंड / खाद पात्र में डालना',
        mr: 'प्लास्टिकशिवाय घाटावरील निर्माल्य कलश / अर्पण कुंडात टाकणे',
        gu: 'પ્લાસ્ટિક વગર ઘાટ પરના અર્પણ કુંડ / ખાતર પાત્રમાં મૂકવા',
      },
      {
        en: 'Burn them on the stone steps',
        hi: 'घाट की सीढ़ियों पर जलाना',
        mr: 'पायऱ्यांवर जाळणे',
        gu: 'ઘાટના પગથિયાં પર બાળવા',
      },
      {
        en: 'Leave them inside drains',
        hi: 'नालों के पास छोड़ देना',
        mr: 'नाल्यांजवळ टाकून देणे',
        gu: 'નાળાં પાસે છોડી દેવા',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Separating flowers from polythene and placing them in Arpan Kunds turns floral offerings into useful organic compost.',
      hi: 'प्लास्टिक हटाकर फूलों को अर्पण कुंड में डालने से उनसे उपयोगी जैविक खाद बनाई जाती है।',
      mr: 'प्लास्टिक वेगळे करून फुले निर्माल्य कलशात टाकल्यास त्यापासून सेंद्रिय खत बनते.',
      gu: 'પ્લાસ્ટિક અલગ કરીને ફૂલો અર્પણ કુંડમાં મૂકવાથી તેમાંથી જૈવિક ખાતર બને છે.',
    },
  },
  {
    id: 'q5',
    question: {
      en: 'Which Indian states does the Narmada River flow through?',
      hi: 'नर्मदा नदी भारत के किन प्रमुख राज्यों से होकर बहती है?',
      mr: 'नर्मदा नदी भारतातील कोणत्या राज्यांमधून वाहते?',
      gu: 'નર્મદા નદી ભારતના કયા રાજ્યોમાંથી વહે છે?',
    },
    options: [
      {
        en: 'Madhya Pradesh, Maharashtra & Gujarat',
        hi: 'मध्य प्रदेश, महाराष्ट्र और गुजरात',
        mr: 'मध्य प्रदेश, महाराष्ट्र आणि गुजरात',
        gu: 'મધ્ય પ્રદેશ, મહારાષ્ટ્ર અને ગુજરાત',
      },
      {
        en: 'Punjab, Haryana & Rajasthan',
        hi: 'पंजाब, हरियाणा और राजस्थान',
        mr: 'पंजाब, हरियाणा आणि राजस्थान',
        gu: 'પંજાબ, હરિયાણા અને રાજસ્થાન',
      },
      {
        en: 'Kerala & Tamil Nadu',
        hi: 'केरल और तमिलनाडु',
        mr: 'केरळ आणि तमिळनाडू',
        gu: 'કેરળ અને તમિલનાડુ',
      },
      {
        en: 'Assam & Meghalaya',
        hi: 'असम और मेघालय',
        mr: 'आसाम आणि मेघालय',
        gu: 'આસામ અને મેઘાલય',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The Narmada originates at Amarkantak in Madhya Pradesh, flows along Maharashtra, and enters the Arabian Sea in Gujarat—which is why NarmadaMitra supports Hindi, Marathi, Gujarati, and English!',
      hi: 'नर्मदा अमरकंटक (मध्य प्रदेश) से निकलकर महाराष्ट्र की सीमा से होते हुए गुजरात में अरब सागर में मिलती है—इसीलिए नर्मदा मित्र हिंदी, मराठी, गुजराती और अंग्रेजी में उपलब्ध है!',
      mr: 'नर्मदा अमरकंटक (म.प्र.) येथून उगम पावून महाराष्ट्र सीमेवरून गुजरातमध्ये अरबी समुद्राला मिळते—म्हणूनच नर्मदा मित्र हिंदी, मराठी, गुजराती आणि इंग्रजीत आहे!',
      gu: 'નર્મદા અમરકંટક (મ.પ્ર.) થી નીકળી મહારાષ્ટ્ર થઈ ગુજરાતમાં અરબી સમુદ્રને મળે છે—એટલે જ નર્મદા મિત્ર હિન્દી, મરાઠી, ગુજરાતી અને અંગ્રેજીમાં ઉપલબ્ધ છે!',
    },
  },
];
