import type { CalendarDef } from '@internal/rite-roman1969/calendar-def';

import { Algeria_Algiers, Algeria_Constantine, Algeria_Laghouat, Algeria_Oran } from './countries/algeria';
import { Argentina } from './countries/argentina';
import { Australia } from './countries/australia';
import { Austria } from './countries/austria';
import { Belgium } from './countries/belgium';
import { Bolivia } from './countries/bolivia';
import { BosniaHerzegovina } from './countries/bosnia-herzegovina';
import { Brazil } from './countries/brazil';
import { Canada, Canada_Quebec } from './countries/canada';
import { Chile } from './countries/chile';
import { China } from './countries/china';
import { CostaRica } from './countries/costa-rica';
import { Croatia } from './countries/croatia';
import { CzechRepublic } from './countries/czech-republic';
import { Denmark } from './countries/denmark';
import { England, England_ArundelBrighton, England_Westminster } from './countries/england';
import { Finland } from './countries/finland';
import {
  France,
  France_Albi,
  France_Angers,
  France_Auch,
  France_BayonneLescarOloron,
  France_Beauvais,
  France_Cahors,
  France_CarcassonneNarbonne,
  France_Coutances,
  France_Creteil,
  France_GapEmbrun,
  France_Laval,
  France_Lille,
  France_Lyon,
  France_LourdesSanctuary,
  France_Mende,
  France_Montauban,
  France_Nanterre,
  France_Nimes,
  France_Pamiers,
  France_Paris,
  France_PerpignanElne,
  France_Rodez,
  France_SaintDenis,
  France_SaintFlour,
  France_Strasbourg,
  France_TarbesLourdes,
  France_Toulouse,
} from './countries/france';
import { Germany } from './countries/germany';
import { Greece } from './countries/greece';
import { Guatemala } from './countries/guatemala';
import { HongKong } from './countries/hong-kong';
import { Hungary } from './countries/hungary';
import { India } from './countries/india';
import { Ireland } from './countries/ireland';
import { Italy } from './countries/italy';
import { Japan } from './countries/japan';
import { Lebanon } from './countries/lebanon';
import { Libya_Benghazi, Libya_Derna, Libya_Misurata, Libya_Tripoli } from './countries/libya';
import { Lithuania } from './countries/lithuania';
import { Luxembourg } from './countries/luxembourg';
import { Malta } from './countries/malta';
import { Mexico } from './countries/mexico';
import { Monaco } from './countries/monaco';
import { Morocco_Rabat, Morocco_Tangier } from './countries/morocco';
import { Netherlands } from './countries/netherlands';
import { NewZealand } from './countries/new-zealand';
import { Norway } from './countries/norway';
import { Panama } from './countries/panama';
import { Paraguay } from './countries/paraguay';
import { Peru } from './countries/peru';
import { Philippines } from './countries/philippines';
import { Poland } from './countries/poland';
import { Portugal } from './countries/portugal';
import { PuertoRico } from './countries/puerto-rico';
import { Romania } from './countries/romania';
import { AsianRussia, EuropeanRussia, Russia } from './countries/russia';
import { Scotland } from './countries/scotland';
import { Slovakia } from './countries/slovakia';
import { Slovenia } from './countries/slovenia';
import { Spain } from './countries/spain';
import { SriLanka } from './countries/sri-lanka';
import { Sweden } from './countries/sweden';
import { Switzerland } from './countries/switzerland';
import { Tunisia_Tunis } from './countries/tunisia';
import { Ukraine } from './countries/ukraine';
import { UnitedStates } from './countries/united-states';
import { Uruguay } from './countries/uruguay';
import { Venezuela } from './countries/venezuela';
import { Vietnam } from './countries/vietnam';
import { Wales } from './countries/wales';
import { WesternSahara_ApostolicPrefecture } from './countries/western-sahara';
import { GeneralRoman } from './general-roman';
import { Africa } from './regions/africa';
import { Americas } from './regions/americas';
import { Asia } from './regions/asia';
import { Europe } from './regions/europe';
import { NorthAfrica } from './regions/north-africa';

export const calendarDefinitions: Record<string, typeof CalendarDef> = {
  Africa,
  Algeria_Algiers,
  Algeria_Constantine,
  Algeria_Laghouat,
  Algeria_Oran,
  Americas,
  Asia,
  Argentina,
  Australia,
  Austria,
  Belgium,
  Bolivia,
  BosniaHerzegovina,
  Brazil,
  Canada,
  Canada_Quebec,
  Chile,
  China,
  CostaRica,
  Croatia,
  CzechRepublic,
  Denmark,
  England,
  England_ArundelBrighton,
  England_Westminster,
  Europe,
  Finland,
  France,
  France_Albi,
  France_Angers,
  France_Auch,
  France_BayonneLescarOloron,
  France_Beauvais,
  France_Cahors,
  France_CarcassonneNarbonne,
  France_Coutances,
  France_Creteil,
  France_GapEmbrun,
  France_Laval,
  France_Lille,
  France_Lyon,
  France_LourdesSanctuary,
  France_Mende,
  France_Montauban,
  France_Nanterre,
  France_Nimes,
  France_Pamiers,
  France_Paris,
  France_PerpignanElne,
  France_Rodez,
  France_SaintDenis,
  France_SaintFlour,
  France_Strasbourg,
  France_TarbesLourdes,
  France_Toulouse,
  GeneralRoman,
  Germany,
  Greece,
  Guatemala,
  HongKong,
  Hungary,
  India,
  Ireland,
  Italy,
  Japan,
  Lebanon,
  Libya_Benghazi,
  Libya_Derna,
  Libya_Misurata,
  Libya_Tripoli,
  Lithuania,
  Luxembourg,
  Malta,
  Mexico,
  Monaco,
  Morocco_Rabat,
  Morocco_Tangier,
  Netherlands,
  NewZealand,
  Norway,
  NorthAfrica,
  Panama,
  Paraguay,
  Peru,
  Philippines,
  Poland,
  Portugal,
  PuertoRico,
  Romania,
  Russia,
  AsianRussia,
  EuropeanRussia,
  Scotland,
  Slovakia,
  Slovenia,
  Spain,
  SriLanka,
  Sweden,
  Switzerland,
  Tunisia_Tunis,
  Ukraine,
  UnitedStates,
  Uruguay,
  Venezuela,
  Vietnam,
  Wales,
  WesternSahara_ApostolicPrefecture,
};
