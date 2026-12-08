import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, MapPin, Mountain, Navigation, Waves } from 'lucide-react';
import { Language, LocalizedText } from '../types/narmada';
import { t } from '../data/translations';

interface NarmadaRouteMapProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

interface RouteMilestone {
  id: string;
  kmFromOrigin: number;
  elevationM: number;
  coords: string;
  svgX: number;
  svgY: number;
  stateLang: Language;
  name: LocalizedText;
  stateName: LocalizedText;
  role: LocalizedText;
  description: LocalizedText;
}

const ROUTE_MILESTONES: RouteMilestone[] = [
  {
    id: 'bharuch',
    kmFromOrigin: 1312,
    elevationM: 0,
    coords: '21.6948° N, 72.9805° E',
    svgX: 82,
    svgY: 206,
    stateLang: 'gu',
    name: {
      en: 'Bharuch · Gulf of Khambhat (Ending)',
      hi: 'भरूच · खंभात की खाड़ी (संगम/अंत)',
      mr: 'भरुच · खंभातचे आखात (शेवट)',
      gu: 'ભરૂચ · ખંભાતનો અખાત (અંત)',
    },
    stateName: {
      en: 'Gujarat · 161 km stretch',
      hi: 'गुजरात · 161 किमी प्रवाह',
      mr: 'गुजरात · १६१ किमी प्रवाह',
      gu: 'ગુજરાત · ૧૬૧ કિમી પ્રવાહ',
    },
    role: {
      en: 'Estuary & Arabian Sea Delta',
      hi: 'अरब सागर में विलय (मुहाना)',
      mr: 'अरबी समुद्रात विलीन (मुख)',
      gu: 'અરબી સમુદ્રમાં વિલય (મુખ)',
    },
    description: {
      en: 'After flowing 1,312 km westward across central and western India, the Narmada meets the Gulf of Khambhat in the Arabian Sea near Bharuch.',
      hi: '1,312 किमी पश्चिम की ओर बहने के बाद नर्मदा गुजरात के भरूच के पास खंभात की खाड़ी (अरब सागर) में मिलती है।',
      mr: '१,३१२ किमी पश्चिमेकडे वाहिल्यानंतर नर्मदा गुजरातमधील भरुचजवळ खंभातच्या आखातात (अरबी समुद्र) मिळते.',
      gu: '૧,૩૧૨ કિમી પશ્ચિમ તરફ વહ્યા બાદ નર્મદા ગુજરાતના ભરૂચ પાસે ખંભાતના અખાત (અરબી સમુદ્ર) માં ભળે છે.',
    },
  },
  {
    id: 'kevadia',
    kmFromOrigin: 1085,
    elevationM: 110,
    coords: '21.8380° N, 73.7191° E',
    svgX: 192,
    svgY: 192,
    stateLang: 'gu',
    name: {
      en: 'Kevadia · Sardar Sarovar',
      hi: 'केवड़िया · सरदार सरोवर',
      mr: 'केवडिया · सरदार सरोवर',
      gu: 'કેવડિયા · સરદાર સરોવર',
    },
    stateName: {
      en: 'Gujarat',
      hi: 'गुजरात',
      mr: 'गुजरात',
      gu: 'ગુજરાત',
    },
    role: {
      en: 'Major Basin Reservoir & Canal Head',
      hi: 'प्रमुख जल संग्रहण और नहर केंद्र',
      mr: 'प्रमुख जलाशय व कालवा केंद्र',
      gu: 'મુખ્ય જળાશય અને નહેર કેન્દ્ર',
    },
    description: {
      en: 'Supplies drinking water and irrigation across Gujarat and western Madhya Pradesh as the river exits the Satpura–Vindhya gorge.',
      hi: 'सतपुड़ा-विंध्य घाटी से निकलने के बाद गुजरात और पश्चिमी मध्य प्रदेश के लिए प्रमुख पेयजल एवं सिंचाई स्रोत।',
      mr: 'सातपुडा-विंध्य दरीतून बाहेर पडल्यावर गुजरात व पश्चिम मध्य प्रदेशसाठी प्रमुख जलस्रोत.',
      gu: 'સાતપુડા-વિંધ્ય ખીણમાંથી બહાર આવ્યા બાદ ગુજરાત અને પશ્ચિમ મધ્યપ્રદેશ માટે મુખ્ય જળસ્રોત.',
    },
  },
  {
    id: 'nandurbar',
    kmFromOrigin: 990,
    elevationM: 145,
    coords: '21.7460° N, 74.1290° E',
    svgX: 292,
    svgY: 196,
    stateLang: 'mr',
    name: {
      en: 'Nandurbar · Satpura Border',
      hi: 'नंदुरबार · सतपुड़ा सीमा क्षेत्र',
      mr: 'नंदुरबार · सातपुडा सीमा क्षेत्र',
      gu: 'નંદુરબાર · સાતપુડા સરહદ વિસ્તાર',
    },
    stateName: {
      en: 'Maharashtra · 74 km stretch',
      hi: 'महाराष्ट्र · 74 किमी प्रवाह',
      mr: 'महाराष्ट्र · ७४ किमी प्रवाह',
      gu: 'મહારાષ્ટ્ર · ૭૪ કિમી પ્રવાહ',
    },
    role: {
      en: 'Maharashtra Riparian Corridor',
      hi: 'महाराष्ट्र सीमावर्ती प्रवाह क्षेत्र',
      mr: 'महाराष्ट्रातील नर्मदा काठ (मराठी प्रदेश)',
      gu: 'મહારાષ્ટ્ર સરહદી પ્રવાહ વિસ્તાર',
    },
    description: {
      en: 'Flanked by rugged Satpura hills along Akkalkuwa and Akrani talukas in northern Maharashtra before entering Gujarat.',
      hi: 'गुजरात में प्रवेश करने से पहले नर्मदा उत्तरी महाराष्ट्र के नंदुरबार (अक्कलकुवा) की पहाड़ियों के किनारे बहती है।',
      mr: 'गुजरातमध्ये प्रवेश करण्यापूर्वी नर्मदा उत्तर महाराष्ट्रातील नंदुरबार (अक्कलकुवा-धडगाव) सातपुडा रांगांमधून वाहते.',
      gu: 'ગુજરાતમાં પ્રવેશતા પહેલાં નર્મદા ઉત્તર મહારાષ્ટ્રના નંદુરબારની સાતપુડા ટેકરીઓ પાસેથી વહે છે.',
    },
  },
  {
    id: 'maheshwar',
    kmFromOrigin: 810,
    elevationM: 175,
    coords: '22.1772° N, 75.5880° E',
    svgX: 428,
    svgY: 162,
    stateLang: 'hi',
    name: {
      en: 'Omkareshwar & Maheshwar',
      hi: 'ओंकारेश्वर एवं महेश्वर',
      mr: 'ओंकारेश्वर व महेश्वर',
      gu: 'ઓમકારેશ્વર અને મહેશ્વર',
    },
    stateName: {
      en: 'Madhya Pradesh',
      hi: 'मध्य प्रदेश',
      mr: 'मध्य प्रदेश',
      gu: 'મધ્ય પ્રદેશ',
    },
    role: {
      en: 'Heritage Ghats & Malwa Plain',
      hi: 'ऐतिहासिक घाट एवं मालवा क्षेत्र',
      mr: 'ऐतिहासिक घाट व माळवा प्रदेश',
      gu: 'ઐતિહાસિક ઘાટ અને માળવા વિસ્તાર',
    },
    description: {
      en: 'Sacred Mandhata island at Omkareshwar followed by Ahilya Fort stone ghats at Maheshwar in western Madhya Pradesh.',
      hi: 'ओंकारेश्वर का पवित्र मांधाता द्वीप और महेश्वर के ऐतिहासिक पत्थर के घाट।',
      mr: 'ओंकारेश्वरचे पवित्र मांधाता बेट आणि महेश्वरचे ऐतिहासिक दगडी घाट.',
      gu: 'ઓમકારેશ્વરનો પવિત્ર માંધાતા દ્વીપ અને મહેશ્વરના ઐતિહાસિક પથ્થરના ઘાટ.',
    },
  },
  {
    id: 'narmadapuram',
    kmFromOrigin: 590,
    elevationM: 278,
    coords: '22.7520° N, 77.7270° E',
    svgX: 565,
    svgY: 130,
    stateLang: 'hi',
    name: {
      en: 'Narmadapuram (Sethani Ghat)',
      hi: 'नर्मदापुरम (सेठानी घाट)',
      mr: 'नर्मदापुरम (सेठानी घाट)',
      gu: 'નર્મદાપુરમ (સેઠાની ઘાટ)',
    },
    stateName: {
      en: 'Madhya Pradesh',
      hi: 'मध्य प्रदेश',
      mr: 'मध्य प्रदेश',
      gu: 'મધ્ય પ્રદેશ',
    },
    role: {
      en: 'Central Narmada Valley & Tawa Confluence',
      hi: 'मध्य नर्मदा घाटी एवं तवा संगम',
      mr: 'मध्य नर्मदा खोरे व तवा संगम',
      gu: 'મધ્ય નર્મદા ખીણ અને તવા સંગમ',
    },
    description: {
      en: 'Wide alluvial valley where major tributaries like the Tawa River replenish the main channel.',
      hi: 'विशाल नर्मदा घाटी जहाँ तवा जैसी प्रमुख सहायक नदियाँ मुख्य धारा को समृद्ध करती हैं।',
      mr: 'विस्तृत खोरे जिथे तवा नदीसारख्या उपनद्या मुख्य प्रवाहात येऊन मिळतात.',
      gu: 'વિશાળ ખીણ જ્યાં તવા જેવી મુખ્ય સહાયક નદીઓ મુખ્ય પ્રવાહને સમૃદ્ધ બનાવે છે.',
    },
  },
  {
    id: 'jabalpur',
    kmFromOrigin: 330,
    elevationM: 390,
    coords: '23.1128° N, 79.9324° E',
    svgX: 702,
    svgY: 98,
    stateLang: 'hi',
    name: {
      en: 'Jabalpur (Gwarighat & Bhedaghat)',
      hi: 'जबलपुर (ग्वारीघाट एवं भेड़ाघाट)',
      mr: 'जबलपूर (ग्वारीघाट व भेडाघाट)',
      gu: 'જબલપુર (ગ્વારીઘાટ અને ભેડાઘાટ)',
    },
    stateName: {
      en: 'Madhya Pradesh · Active Monitor',
      hi: 'मध्य प्रदेश · सक्रिय निगरानी क्षेत्र',
      mr: 'मध्य प्रदेश · सक्रिय निरीक्षण क्षेत्र',
      gu: 'મધ્ય પ્રદેશ · સક્રિય નિરીક્ષણ વિસ્તાર',
    },
    role: {
      en: 'Marble Rocks Gorge & NGT Drain Watch',
      hi: 'संगमरमर घाटी एवं एनजीटी नाला निगरानी',
      mr: 'संगमरवरी दरी व एनजीटी नाला निरीक्षण',
      gu: 'સંગેમરમર ખીણ અને એનજીટી નાળા નિરીક્ષણ',
    },
    description: {
      en: 'Our active prototype hub: covers Bhedaghat, Lamhetaghat, Tilwaraghat, Gwarighat, and Jamtara along with 8 NGT-tracked drains.',
      hi: 'हमारा मुख्य प्रोटोटाइप केंद्र: भेड़ाघाट, लम्हेटाघाट, तिलवाराघाट, ग्वारीघाट और जमतारा तथा 8 एनजीटी नालों की निगरानी।',
      mr: 'आमचे मुख्य प्रोटोटाइप केंद्र: भेडाघाट, लम्हेटाघाट, तिलवाराघाट, ग्वारीघाट व जमतारा आणि ८ एनजीटी नाल्यांचे निरीक्षण.',
      gu: 'અમારું મુખ્ય પ્રોટોટાઇપ કેન્દ્ર: ભેડાઘાટ, લમ્હેટાઘાટ, તિલવારાઘાટ, ગ્વારીઘાટ અને જમતારા તથા ૮ એનજીટી નાળાંનું નિરીક્ષણ.',
    },
  },
  {
    id: 'amarkantak',
    kmFromOrigin: 0,
    elevationM: 1048,
    coords: '22.6749° N, 81.7585° E',
    svgX: 838,
    svgY: 122,
    stateLang: 'hi',
    name: {
      en: 'Amarkantak · Narmada Kund (Origin)',
      hi: 'अमरकंटक · नर्मदा कुंड (उद्गम)',
      mr: 'अमरकंटक · नर्मदा कुंड (उगम)',
      gu: 'અમરકંટક · નર્મદા કુંડ (ઉદગમ)',
    },
    stateName: {
      en: 'Madhya Pradesh · 1,077 km stretch',
      hi: 'मध्य प्रदेश · 1,077 किमी प्रवाह',
      mr: 'मध्य प्रदेश · १,०७७ किमी प्रवाह',
      gu: 'મધ્ય પ્રદેશ · ૧,૦૭૭ કિમી પ્રવાહ',
    },
    role: {
      en: 'Sacred Origin in Maikal Hills',
      hi: 'मैकल पर्वत श्रृंखला से उद्गम',
      mr: 'मैकल पर्वतरांगांमधील उगमस्थान',
      gu: 'મૈકલ પર્વતમાળામાંથી ઉદગમસ્થાન',
    },
    description: {
      en: 'The Narmada rises at Narmada Kund on the Amarkantak Plateau (1,048 m above sea level) in Anuppur district, Madhya Pradesh, flowing westward in a rift valley.',
      hi: 'नर्मदा मध्य प्रदेश के अनूपपुर जिले में अमरकंटक पठार (1,048 मीटर ऊँचाई) के नर्मदा कुंड से निकलकर पश्चिम दिशा की ओर बहती है।',
      mr: 'नर्मदा मध्य प्रदेशातील अनूपपूर जिल्ह्यातील अमरकंटक पठारावर (१,०४८ मी उंची) उगम पावून पश्चिमेकडे वाहते.',
      gu: 'નર્મદા મધ્ય પ્રદેશના અનૂપપુર જિલ્લામાં અમરકંટક ઉચ્ચપ્રદેશ (૧,૦૪૮ મી ઊંચાઈ) થી નીકળી પશ્ચિમ તરફ વહે છે.',
    },
  },
];

const COPY = {
  title: {
    en: 'Narmada River Route Map: Origin to Estuary (1,312 km)',
    hi: 'नर्मदा नदी मार्ग मानचित्र: उद्गम से संगम तक (1,312 किमी)',
    mr: 'नर्मदा नदी मार्ग नकाशा: उगमापासून समुद्रापर्यंत (१,३१२ किमी)',
    gu: 'નર્મદા નદી માર્ગ નકશો: ઉદગમથી સમુદ્ર સુધી (૧,૩૧૨ કિમી)',
  },
  subtitle: {
    en: 'Explore the 1,312 km westward rift-valley journey from Amarkantak (MP) through Maharashtra to the Gulf of Khambhat (Gujarat). Tap any milestone pin.',
    hi: 'अमरकंटक (म.प्र.) से महाराष्ट्र होते हुए खंभात की खाड़ी (गुजरात) तक 1,312 किमी की पश्चिममुखी यात्रा देखें। किसी भी बिंदु पर टैप करें।',
    mr: 'अमरकंटक (म.प्र.) ते महाराष्ट्रमार्गे खंभातच्या आखातापर्यंत (गुजरात) १,३१२ किमी प्रवास पहा. कोणत्याही बिंदूवर टॅप करा.',
    gu: 'અમરકંટક (મ.પ્ર.) થી મહારાષ્ટ્ર થઈ ખંભાતના અખાત (ગુજરાત) સુધીની ૧,૩૧૨ કિમી પશ્ચિમી યાત્રા જુઓ. કોઈપણ બિંદુ પર ટેપ કરો.',
  },
  westLabel: {
    en: 'WEST · ARABIAN SEA (ENDING)',
    hi: 'पश्चिम · अरब सागर (अंत)',
    mr: 'पश्चिम · अरबी समुद्र (शेवट)',
    gu: 'પશ્ચિમ · અરબી સમુદ્ર (અંત)',
  },
  eastLabel: {
    en: 'EAST · MAIKAL HILLS (ORIGIN)',
    hi: 'पूर्व · मैकल पर्वत (उद्गम)',
    mr: 'पूर्व · मैकल पर्वत (उगम)',
    gu: 'પૂર્વ · મૈકલ પર્વત (ઉદગમ)',
  },
  distanceLabel: {
    en: 'Distance From Origin',
    hi: 'उद्गम से दूरी',
    mr: 'उगमापासून अंतर',
    gu: 'ઉદગમથી અંતર',
  },
  elevationLabel: {
    en: 'Elevation',
    hi: 'ऊँचाई',
    mr: 'उंची',
    gu: 'ઊંચાઈ',
  },
  switchLangBtn: {
    en: 'Switch UI to State Language',
    hi: 'इस राज्य की भाषा चुनें',
    mr: 'या राज्याची भाषा निवडा',
    gu: 'આ રાજ્યની ભાષા પસંદ કરો',
  },
};

export const NarmadaRouteMap: React.FC<NarmadaRouteMapProps> = ({ lang, setLang }) => {
  // Default select Jabalpur or Origin so user immediately sees rich info; clicking any pin updates it
  const [selectedId, setSelectedId] = useState<string>('amarkantak');
  const active =
    ROUTE_MILESTONES.find((m) => m.id === selectedId) || ROUTE_MILESTONES[ROUTE_MILESTONES.length - 1];

  // Display milestones in chronological flow order: Origin (0 km) -> Ending (1,312 km) for the selector chips
  const originToEndOrder = [...ROUTE_MILESTONES].reverse();

  const langLabelMap: Record<Language, string> = {
    en: 'English',
    hi: 'हिंदी (MP)',
    mr: 'मराठी (MH)',
    gu: 'ગુજરાતી (GJ)',
  };

  return (
    <section id="route-map" className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#F2F2F2]">
            {t(COPY.title, lang)}
          </h2>
          <p className="text-sm text-[#F2F2F2]/65">{t(COPY.subtitle, lang)}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono-tabular text-[11px] text-[#50E3C2]">
          <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>MP 1,077 km · MH 74 km · GJ 161 km</span>
        </div>
      </div>

      <div className="bg-white/[0.03] border border-white/10 rounded-lg p-4 sm:p-5 space-y-5">
        {/* Interactive East -> West Geographic SVG Course Map */}
        <div className="rounded-md bg-[#111113] border border-white/10 p-3 sm:p-4 overflow-x-auto">
          <div className="min-w-[680px]">
            <div className="flex items-center justify-between text-[10px] font-mono-tabular uppercase tracking-[0.14em] text-[#F2F2F2]/55 mb-2 px-1">
              <span>← {t(COPY.westLabel, lang)}</span>
              <span>{t(COPY.eastLabel, lang)}</span>
            </div>

            <svg
              viewBox="0 0 920 265"
              className="w-full h-auto"
              role="img"
              aria-label="Interactive Narmada River route map from Amarkantak origin to Bharuch Gulf of Khambhat ending"
            >
              <defs>
                <linearGradient id="narmadaGlow" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#50E3C2" />
                  <stop offset="55%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#50E3C2" />
                </linearGradient>
              </defs>

              {/* State Basin Regions (Schematic East-to-West Bands) */}
              <rect
                x="18"
                y="18"
                width="206"
                height="228"
                rx="8"
                fill="rgba(80, 227, 194, 0.04)"
                stroke="rgba(242, 242, 242, 0.08)"
                strokeDasharray="4 4"
              />
              <text
                x="32"
                y="38"
                fill="rgba(242, 242, 242, 0.55)"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                GUJARAT (161 km)
              </text>

              <rect
                x="232"
                y="18"
                width="124"
                height="228"
                rx="8"
                fill="rgba(251, 191, 36, 0.04)"
                stroke="rgba(242, 242, 242, 0.08)"
                strokeDasharray="4 4"
              />
              <text
                x="244"
                y="38"
                fill="rgba(242, 242, 242, 0.55)"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                MH (74 km)
              </text>

              <rect
                x="364"
                y="18"
                width="538"
                height="228"
                rx="8"
                fill="rgba(56, 189, 248, 0.04)"
                stroke="rgba(242, 242, 242, 0.08)"
                strokeDasharray="4 4"
              />
              <text
                x="380"
                y="38"
                fill="rgba(242, 242, 242, 0.55)"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                MADHYA PRADESH (1,077 km)
              </text>

              {/* Gulf of Khambhat / Arabian Sea Estuary Shading */}
              <path
                d="M18,165 Q65,180 86,206 Q65,232 18,242 Z"
                fill="rgba(56, 189, 248, 0.18)"
              />

              {/* Main Narmada River Path (East Amarkantak -> West Bharuch) */}
              <path
                d="M838,122 C790,115 752,92 702,98 C645,104 612,126 565,130 C505,135 475,155 428,162 C372,170 335,196 292,196 C248,196 226,188 192,192 C145,197 115,202 82,206"
                fill="none"
                stroke="rgba(80, 227, 194, 0.25)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M838,122 C790,115 752,92 702,98 C645,104 612,126 565,130 C505,135 475,155 428,162 C372,170 335,196 292,196 C248,196 226,188 192,192 C145,197 115,202 82,206"
                fill="none"
                stroke="url(#narmadaGlow)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Animated Downstream Current Flow */}
              <path
                d="M838,122 C790,115 752,92 702,98 C645,104 612,126 565,130 C505,135 475,155 428,162 C372,170 335,196 292,196 C248,196 226,188 192,192 C145,197 115,202 82,206"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.65"
                strokeWidth="2"
                strokeLinecap="round"
                className="animate-river-dash"
              />

              {/* Clickable Milestone Nodes */}
              {ROUTE_MILESTONES.map((node) => {
                const isSelected = node.id === active.id;
                const isOriginOrEnd = node.id === 'amarkantak' || node.id === 'bharuch';
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedId(node.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={t(node.name, lang)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle
                        cx={node.svgX}
                        cy={node.svgY}
                        r="16"
                        fill="rgba(80, 227, 194, 0.22)"
                        stroke="#50E3C2"
                        strokeWidth="1.5"
                      />
                    )}
                    <circle
                      cx={node.svgX}
                      cy={node.svgY}
                      r={isSelected ? 8 : isOriginOrEnd ? 7 : 6}
                      fill={isSelected ? '#50E3C2' : '#111113'}
                      stroke={isSelected ? '#FFFFFF' : '#50E3C2'}
                      strokeWidth="2.5"
                    />
                    <text
                      x={node.svgX}
                      y={node.svgY - 14}
                      textAnchor="middle"
                      fill={isSelected ? '#50E3C2' : '#F2F2F2'}
                      fontSize="11"
                      fontWeight={isSelected ? '700' : '600'}
                      fontFamily="Plus Jakarta Sans, Noto Sans Devanagari, Noto Sans Gujarati, sans-serif"
                    >
                      {t(node.name, lang).split('·')[0].trim()}
                    </text>
                    <text
                      x={node.svgX}
                      y={node.svgY + 23}
                      textAnchor="middle"
                      fill="rgba(242, 242, 242, 0.55)"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.kmFromOrigin} km
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Origin-to-Ending Milestone Selector Strip */}
        <div className="flex flex-wrap gap-1.5">
          {originToEndOrder.map((m, idx) => {
            const isSelected = m.id === active.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                className={`px-3 py-1.5 rounded text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#50E3C2] text-[#111113] border-[#50E3C2]'
                    : 'bg-white/[0.03] text-[#F2F2F2]/80 border-white/10 hover:border-[#50E3C2]/50'
                }`}
              >
                <span className="font-mono-tabular mr-1.5 opacity-75">0{idx + 1}.</span>
                {t(m.name, lang).split('·')[0].trim()}
              </button>
            );
          })}
        </div>

        {/* Selected Milestone Detail Card */}
        <motion.div
          key={active.id}
          initial={{ opacity: 0.45, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-lg bg-[#111113] border border-white/15 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
        >
          <div className="md:col-span-8 space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#50E3C2]">
                {t(active.stateName, lang)}
              </span>
              <span className="text-[#F2F2F2]/40">·</span>
              <span className="font-mono-tabular text-xs text-[#F2F2F2]/70">{active.coords}</span>
            </div>

            <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#F2F2F2]">
              {t(active.name, lang)}
            </h3>

            <p className="text-xs font-semibold text-[#50E3C2] flex items-center gap-1.5">
              <Waves className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t(active.role, lang)}</span>
            </p>

            <p className="text-sm text-[#F2F2F2]/75 leading-relaxed">
              {t(active.description, lang)}
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2.5 md:border-l md:border-white/10 md:pl-5">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded bg-white/[0.04] border border-white/10 p-2.5">
                <p className="font-mono-tabular text-[10px] uppercase text-[#F2F2F2]/55 flex items-center gap-1">
                  <Navigation className="w-3 h-3 text-[#50E3C2]" aria-hidden="true" />
                  <span>{t(COPY.distanceLabel, lang)}</span>
                </p>
                <p className="mt-1 font-mono-tabular text-lg font-bold text-[#F2F2F2]">
                  {active.kmFromOrigin} <span className="text-xs font-normal">km</span>
                </p>
              </div>
              <div className="rounded bg-white/[0.04] border border-white/10 p-2.5">
                <p className="font-mono-tabular text-[10px] uppercase text-[#F2F2F2]/55 flex items-center gap-1">
                  <Mountain className="w-3 h-3 text-[#50E3C2]" aria-hidden="true" />
                  <span>{t(COPY.elevationLabel, lang)}</span>
                </p>
                <p className="mt-1 font-mono-tabular text-lg font-bold text-[#F2F2F2]">
                  {active.elevationM} <span className="text-xs font-normal">m</span>
                </p>
              </div>
            </div>

            {active.stateLang !== lang && (
              <button
                type="button"
                onClick={() => setLang(active.stateLang)}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-[#111113] bg-[#50E3C2] rounded hover:bg-[#6eead0] transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {t(COPY.switchLangBtn, lang)}: {langLabelMap[active.stateLang]}
                </span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
