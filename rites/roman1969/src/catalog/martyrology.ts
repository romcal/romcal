import { CanonizationLevels, Title } from '@internal/generator';
import type { MartyrologyCatalog } from '@internal/generator';

export const Martyrology: { catalog: MartyrologyCatalog } = {
  catalog: {
    '205_blessed_martyrs_of_japan': {
      canonizationLevel: CanonizationLevels.Blessed,
      name: '205 Blessed Martyrs of Japan',
      count: 205,
    },
    aaron_of_caerleon_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Aaron',
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/bienheureux-achard-eveque-davranches
    // - https://en.wikipedia.org/wiki/Achard_of_Saint_Victor
    achard_of_saint_victor_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Achard',
      titles: [Title.Bishop],
      dateOfBirth: 1100,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '1171-03-29',
    },
    achilleus_of_terracina_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Achilleus',
      titles: [Title.Martyr],
    },
    adalbert_of_prague_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Adalbert',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 997,
    },
    adelaide_of_burgundy_empress: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Adelaide of Burgundy',
      titles: [Title.Empress],
      dateOfDeath: '999-12-16',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/novembre/
    adeltrude_of_aurillac: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Adeltrude of Aurillac',
      dateOfDeath: { century: 10 },
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/sainte-adeline-de-mortain-et-les-saints-de-savigny
    // - https://fr.wikipedia.org/wiki/Adeline#:~:text=Adeline%20(%E2%80%A0%201125)%2C%20s%C5%93ur,tout%20l'Ordre%20de%20Savigny
    adeline_de_mortain_abbess: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Adeline de Mortain',
      titles: [Title.Abbess],
      dateOfDeath: 1125,
      dateOfDeathIsApproximative: true,
    },
    adelphus_of_metz_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Adolph Kolping',
      titles: [Title.Bishop],
      dateOfDeath: {
        century: 5,
      },
    },
    adolph_kolping_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Adolph Kolping',
      titles: [Title.Priest],
    },
    aelred_of_rievaulx_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Aelred of Rievaulx',
      titles: [Title.Abbot],
    },
    aengus_of_tallaght_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Aengus',
      titles: [Title.Bishop, Title.Abbot],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/6685/Saint-Affrique.html
    // The proper calls him Africain and places him in the late fourth or fifth century. Later sources
    // use Affrique or Africus and assign different centuries, so no death date is encoded here.
    africain_of_comminges_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Africain of Comminges',
      titles: [Title.Bishop],
    },
    agatha_of_sicily_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Agatha',
      titles: [Title.Virgin, Title.Martyr],
      dateOfDeath: 251,
    },
    // src:
    // - mr_fr_2009_ed2_paris_creteil_nanterre_saint_denis
    // - https://catholiques-val-de-marne.cef.fr/diocese/grandes-figures-diocese/
    // - https://en.wikipedia.org/wiki/Agoard_and_Aglibert
    aglibert_of_creteil_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Aglibert',
      titles: [Title.Martyr],
    },
    agnes_cao_guiying_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Agnes Cao Guiying',
      titles: [Title.Martyr],
    },
    // src:
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/octobre/
    // - https://www.vatican.va/content/john-paul-ii/fr/speeches/1994/november/documents/hf_jp-ii_spe_19941121_pellegrini-beatificazioni.html
    agnes_of_jesus_galand_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Agnes of Jesus Galand',
      titles: [Title.Virgin],
      dateOfBirth: '1602-11-17',
      dateOfDeath: '1634-10-19',
      dateOfBeatification: '1994-11-20',
    },
    agnes_of_bohemia_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Agnes of Bohemia',
      titles: [Title.Virgin],
    },
    agnes_of_rome_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Agnes',
      titles: [Title.Virgin, Title.Martyr],
      dateOfDeath: 304,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_2009_ed2_paris_creteil_nanterre_saint_denis
    // - https://catholiques-val-de-marne.cef.fr/diocese/grandes-figures-diocese/
    // - https://en.wikipedia.org/wiki/Agoard_and_Aglibert
    agoard_of_creteil_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Agoard',
      titles: [Title.Martyr],
    },
    aidan_of_ferns_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Aidan',
      titles: [Title.Bishop],
    },
    aidan_of_lindisfarne_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Aidan of Lindisfarne',
      titles: [Title.Bishop, Title.Missionary],
    },
    ailbe_of_emly_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ailbe',
      titles: [Title.Bishop],
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - https://www.causesanti.va/it/santi-e-beati/alain-de-solminihac.html
    alain_de_solminihac_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Alain de Solminihac',
      titles: [Title.Bishop],
      dateOfBirth: 1593,
      dateOfDeath: 1659,
      dateOfBeatification: '1981-10-04',
    },
    // src:
    // - https://albi.catholique.fr/wp-content/uploads/sites/24/2026/04/calendrier-liturgique-propre-du-diocese-dalbi.pdf
    // - https://albi.catholique.fr/liturgie-art-et-culture/histoire-du-diocese/saints-du-diocese/
    alain_of_lavaur: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Alain of Lavaur',
    },
    alban_of_britain_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Alban',
      titles: [Title.Martyr],
    },
    alberic_crescitelli_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Alberic Crescitelli',
      titles: [Title.Priest, Title.Martyr],
    },
    albert_chmielowski_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Albert Chmielowski',
      titles: [Title.Religious],
    },
    albert_the_great_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Albert the Great',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 1280,
    },
    albertina_berkenbrock_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Albertina Berkenbrock',
      titles: [Title.Virgin, Title.Martyr],
    },
    alberto_hurtado_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Alberto Hurtado',
      titles: [Title.Priest],
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://en.wikipedia.org/wiki/Albinus_of_Angers
    albinus_of_angers_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Albinus',
      titles: [Title.Bishop],
      dateOfBirth: 468,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '550-03-01',
    },
    // src: mr_fr_2014_ed2_lyon
    alexander_of_lyon_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Alexander',
      dateOfDeath: 178,
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://fr.wikipedia.org/wiki/Liste_des_%C3%A9v%C3%AAques_de_Cahors
    alithe_of_cahors_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Alithe of Cahors',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://fr.wikipedia.org/wiki/Liste_des_%C3%A9v%C3%AAques_d%27Angers
    all_holy_bishops_of_the_diocese_of_angers: {
      canonizationLevel: CanonizationLevels.Saint,
      hideCanonizationLevel: true,
      name: 'All Holy Bishops of the Diocese of Angers',
      count: 'many',
      titles: [Title.Bishop],
      hideTitles: true,
    },
    // src:
    // - https://www.paroissesainthonoredesmoissons.fr/wp-content/uploads/ORDO-LITURGIQUE-DIOCESE-BEAUVAIS-2026.pdf
    // - https://oise.catholique.fr/poles-services/administratif/archives-historiques/4203-les-eveques/
    all_holy_bishops_of_the_diocese_of_beauvais_noyon_and_senlis: {
      canonizationLevel: CanonizationLevels.Saint,
      hideCanonizationLevel: true,
      name: 'All Holy Bishops of the Diocese of Beauvais, Noyon and Senlis',
      count: 'many',
      titles: [Title.Bishop],
      hideTitles: true,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://fr.wikipedia.org/wiki/Liste_des_%C3%A9v%C3%AAques_de_Cahors
    all_holy_bishops_of_the_diocese_of_cahors: {
      canonizationLevel: CanonizationLevels.Saint,
      hideCanonizationLevel: true,
      name: 'All Holy Bishops of the Diocese of Cahors',
      count: 'many',
      titles: [Title.Bishop],
      hideTitles: true,
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saints-eveques-de-coutances-et-davranches
    // - https://fr.wikipedia.org/wiki/Liste_des_%C3%A9v%C3%AAques_de_Coutances_et_Avranches
    all_holy_bishops_of_the_diocese_of_coutances: {
      canonizationLevel: CanonizationLevels.Saint,
      hideCanonizationLevel: true,
      name: 'The Holy Bishops of the diocese of Coutances and Avranches',
      count: 'many',
      titles: [Title.Bishop],
      hideTitles: true,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/LessaintsdudiocesedeMende.pdf
    all_holy_bishops_of_the_diocese_of_mende: {
      canonizationLevel: CanonizationLevels.Saint,
      hideCanonizationLevel: true,
      name: 'All Holy Bishops of the Diocese of Mende',
      count: 'many',
      titles: [Title.Bishop],
      hideTitles: true,
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saints-eveques-de-coutances-et-davranches
    all_holy_priest_of_the_diocese_of_coutances: {
      canonizationLevel: CanonizationLevels.Saint,
      hideCanonizationLevel: true,
      name: 'The Holy Priests of the diocese of Coutances and Avranches',
      count: 'many',
      titles: [Title.Priest],
      hideTitles: true,
    },
    all_saints: {
      name: 'All Saints',
    },
    all_saints_of_ireland: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'All Saints of Ireland',
      count: 'many',
    },
    // src: https://lille.catholique.fr/app/uploads/2026/01/1108-Saints-du-diocese.docx
    all_saints_of_the_archdiocese_of_lille: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'All Saints of the Archdiocese of Lille',
      count: 'many',
    },
    all_saints_of_the_archdiocese_of_paris: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'All Saints of the Archdiocese of Paris',
      count: 'many',
    },
    // src: https://www.paroissesainthonoredesmoissons.fr/wp-content/uploads/ORDO-LITURGIQUE-DIOCESE-BEAUVAIS-2026.pdf
    all_saints_of_the_diocese_of_beauvais_noyon_and_senlis: {
      canonizationLevel: CanonizationLevels.Saint,
      hideCanonizationLevel: true,
      name: 'All Saints of the Diocese of Beauvais, Noyon and Senlis',
      count: 'many',
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/tous-les-saints-de-coutances-et-avranches
    all_saints_of_the_diocese_of_coutances: {
      canonizationLevel: CanonizationLevels.Saint,
      hideCanonizationLevel: true,
      name: 'All Saints of the Diocese of Coutances and Avranches',
      count: 'many',
    },
    // src: mr_fr_2009_ed2_paris_creteil_nanterre_saint_denis
    all_saints_of_the_diocese_of_creteil: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'All Saints of the Diocese of Créteil',
      count: 'many',
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://www.diocesedegap.fr/diocese-de-gap-embrun/actualite/10144-faire-memoire-des-saints-du-diocese/
    // - https://nominis.cef.fr/contenus/saint/13014/Saints-du-dioc%C3%A8se-de-Gap-et-d-Embrun.html
    all_saints_of_the_diocese_of_gap_and_embrun: {
      canonizationLevel: CanonizationLevels.Saint,
      hideCanonizationLevel: true,
      name: 'All Saints of the Diocese of Gap and Embrun',
      count: 'many',
    },
    // src: mr_fr_2009_ed2_paris_creteil_nanterre_saint_denis
    all_saints_of_the_diocese_of_nanterre: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'All Saints of the Diocese of Nanterre',
      count: 'many',
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes-uzes-et-ales/
    all_saints_of_the_diocese_of_nimes: {
      canonizationLevel: CanonizationLevels.Saint,
      hideCanonizationLevel: true,
      name: 'All Saints of the Diocese of Nîmes',
      count: 'many',
    },
    all_saints_of_the_diocese_of_saint_denis: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'All Saints of the Diocese of Saint-Denis',
      count: 'many',
    },
    all_saints_of_wales: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'All Saints of Wales',
      count: 'many',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/12583/Saints-Alpinien-et-Austriclinien.html
    alpinien: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Alpinien',
    },
    // src: mr_fr_2021_ed3
    alypius_of_thagaste_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Alypius of Thagaste',
      titles: [Title.Bishop],
      dateOfDeath: 430,
      dateOfDeathIsApproximative: true,
    },
    aloysius_gonzaga_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Aloysius Gonzaga',
      titles: [Title.Religious],
      dateOfDeath: 1591,
    },
    aloysius_stepinac_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Aloysius Stepinac',
      titles: [Title.Bishop, Title.Martyr],
    },
    aloysius_versiglia_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Aloysius Versiglia',
      titles: [Title.Bishop, Title.Martyr],
    },
    // src:
    // - https://rcdow.org.uk/liturgy/
    // - https://saintalphege.org.uk/history/
    alphege_of_canterbury_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Alphege of Canterbury',
      titles: [Title.Bishop, Title.Martyr],
      dateOfBirth: { or: [953, 954] },
      dateOfDeath: '1012-04-19',
    },
    alphonsa_of_the_immaculate_conception_muttathupadathu_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Alphonsa of the Immaculate Conception Muttathupadathu',
      titles: [Title.Virgin],
    },
    alphonsus_mary_liguori_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Alphonsus Mary Liguori',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
    },
    alphonsus_rodriguez_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Alphonsus Rodríguez',
      titles: [Title.Priest, Title.Martyr],
    },
    // src: https://diocese64.org/site/wp-content/uploads/2025/02/I.-Les-saints-eveques-des-premiers-temps-des-dioceses-de-Bayonne-Lescar-et-Oloron.pdf
    amand_of_maastricht_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Amand',
      titles: [Title.Bishop],
      dateOfDeath: 676,
      dateOfDeathIsApproximative: true,
    },
    amandus_of_strasbourg_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Amandus of Strasbourg',
      titles: [Title.Bishop],
      dateOfDeath: 346,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/8834/Saint-Amans-de-Rodez.html
    amans_of_rodez_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Amans of Rodez',
      titles: [Title.Bishop],
      dateOfDeath: 440,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://albi.catholique.fr/liturgie-art-et-culture/histoire-du-diocese/saints-du-diocese/saint-amarand/
    amarand_of_albi_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Amarand of Albi',
      titles: [Title.Martyr],
    },
    amarin_of_alsace_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Amarin',
      titles: [Title.Abbot, Title.Martyr],
      dateOfDeath: {
        or: [674, 676],
      },
    },
    ambrose_francis_ferro_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ambrose Francis Ferro',
      titles: [Title.Priest, Title.Martyr],
    },
    ambrose_of_milan_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ambrose',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 397,
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/10532/Saint-Anastase.html
    anastasius_the_venetian_monk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Anastasius the Venetian',
      titles: [Title.Monk],
      dateOfDeath: 1085,
      dateOfDeathIsApproximative: true,
    },
    andre_bessette_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'André Bessette',
      titles: [Title.Religious],
      dateOfDeath: 1937,
    },
    andre_grasset_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'André Grasset',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: 1792,
    },
    // src:
    // - https://lille.catholique.fr/retour-sur-la-beatification-des-50-martyrs-de-lapostolat/
    // - https://dioceseparis.fr/andre-parsy.html
    andre_parsy_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'André Parsy',
      titles: [Title.Martyr],
      dateOfBirth: '1922-12-24',
      dateOfDeath: '1944-12-26',
    },
    andrew_apostle: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Andrew',
      titles: [Title.Apostle],
    },
    andrew_bauer_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Andrew Bauer',
      titles: [Title.Martyr],
      dateOfDeath: '1900-07-09',
    },
    andrew_bobola_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Andrew Bobola',
      titles: [Title.Priest, Title.Martyr],
    },
    andrew_de_soveral_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Andrew de Soveral',
      titles: [Title.Priest, Title.Martyr],
    },
    andrew_dung_lac_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Andrew Dũng-Lạc',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: {
        between: [1745, 1862],
      },
    },
    // src: https://diocese64.org/site/wp-content/uploads/2025/04/IV.-Saint-Andre-Hubert-Fournet.pdf
    andrew_hubert_fournet_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Andrew-Hubert Fournet',
      titles: [Title.Priest],
      dateOfBirth: '1752-12-06',
      dateOfDeath: '1834-05-13',
    },
    andrew_kim_tae_gon_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Andrew Kim Tae-gŏn',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: {
        between: [1745, 1862],
      },
    },
    andrew_zorard_of_nitra_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Andrew Zorard',
      titles: [Title.Hermit],
      dateOfDeath: 1009,
    },
    // src:
    // - https://oise.catholique.fr/diocese/les-800-ans-cathedrale-beauvais/10956-sainte-angadreme/
    // - https://nominis.cef.fr/contenus/saint/10528/Sainte-Angadr%C3%AAme.html
    angadrisma_of_beauvais_abbess: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Angadrisma of Beauvais',
      titles: [Title.Abbess, Title.Virgin],
      dateOfDeath: 695,
      dateOfDeathIsApproximative: true,
    },
    angela_merici_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Angela Merici',
      titles: [Title.Virgin],
      dateOfDeath: 1540,
    },
    angela_salawa_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Angela Salawa',
      titles: [Title.Virgin],
    },
    anne_line_virgin_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Anne Line',
      titles: [Title.Martyr],
    },
    anne_mother_of_mary: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Anne',
      titles: [Title.ParentsOfTheBlessedVirginMary],
      dateOfDeath: {
        century: 1,
      },
    },
    // src: mr_fr_2014_ed2_lyon
    annemund_of_lyon_bishop: {
      name: 'Annemund',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 658,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://cahors.catholique.fr/sanctuaires-et-pelerinages/saints-saintes-martyrs-papes/sainte-marie-annette-pelras/article/17-juillet-fete-de-la-sainte
    annette_pelras_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Annette Pelras',
      titles: [Title.Virgin, Title.Martyr],
      dateOfBirth: '1760-06-17',
      dateOfDeath: '1794-07-17',
      dateOfBeatification: '1906-05-27',
      dateOfCanonization: '2024-12-18',
    },
    anno_of_cologne_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Anno of Cologne',
      titles: [Title.Bishop],
    },
    annunciation_of_the_lord: {
      name: 'The Annunciation of the Lord',
    },
    anselm_of_canterbury_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Anselm',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 1109,
    },
    ansgar_of_hamburg_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ansgar',
      titles: [Title.Bishop],
      dateOfDeath: 865,
    },
    anthony_fantosati_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Anthony Fantosati',
      titles: [Title.Bishop, Title.Martyr],
    },
    anthony_julian_nowowiejski_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Anthony Julian Nowowiejski',
      titles: [Title.Bishop, Title.Martyr],
    },
    // src: mr_fr_2014_ed2_lyon
    anthony_mary_claret_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Anthony Mary Claret',
      titles: [Title.Bishop],
      dateOfBirth: '1807-12-23',
      dateOfDeath: '1870-10-24',
    },
    anthony_of_egypt_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Anthony',
      titles: [Title.Abbot],
      dateOfDeath: 356,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/8054/Saint-Antoine-de-Liaroles.html
    anthony_of_lialores_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Anthony of Lialores',
      titles: [Title.Hermit, Title.Martyr],
      dateOfDeath: 540,
    },
    anthony_of_padua_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Anthony of Padua',
      titles: [Title.Priest, Title.DoctorOfTheChurch],
      dateOfDeath: 1231,
    },
    anthony_of_saint_anne_galvao_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Anthony of Saint Anne Galvão',
      titles: [Title.Priest],
    },
    anthony_of_the_caves_monk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Anthony of the Caves',
      titles: [Title.Monk],
    },
    anthony_zaccaria_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Anthony Zaccaria',
      titles: [Title.Priest],
      dateOfDeath: 1539,
    },
    // src: mr_fr_2014_ed2_lyon
    anthony_chevrier_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Anthony Chevrier',
      titles: [Title.Priest],
      dateOfBirth: '1826-4-16',
      dateOfDeath: '1879-10-2',
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - https://cahors.catholique.fr/sanctuaires-et-pelerinages/saints-saintes-martyrs-papes/Antoine-Auriel-Constant/Bienheureux-Antoine-Auriel
    antoine_auriel_constant_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Antoine Auriel-Constant',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1764-04-19',
      dateOfDeath: '1794-06-16',
      dateOfBeatification: '1995-10-01',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/12381/Bienheureux-Antoine-du-Bouzet-et-Bertrand-de-Caupenne.html
    antoine_charles_du_bouzet_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Antoine-Charles du Bouzet',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1792-09-02',
      dateOfBeatification: '1926-10-17',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://ariege-catholique.fr/blog/2019/saint-antonin-ses-conseils-pour-aujourdhui/
    antonin_of_pamiers_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Antonin of Pamiers',
      titles: [Title.Martyr],
    },
    apollinaris_of_ravenna_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Apollinaris',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 81,
    },
    arbogast_of_strasbourg_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Arbogast',
      titles: [Title.Bishop],
      dateOfDeath: 678,
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/1067/Saint-Arey.html
    // - https://en.wikipedia.org/wiki/Aredius_of_Gap
    aredius_of_gap_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Aredius of Gap',
      titles: [Title.Bishop],
      dateOfBirth: 535,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 604,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/SaintsPamiers.pdf
    arnere_of_lezat_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Arnère of Lézat',
      titles: [Title.Abbot],
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/1879/Saint-Arnoul-de-Gap.html
    // - https://www.santopedia.com/en/saints/saint-arnulf-of-gap
    arnulf_of_gap_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Arnulf of Gap',
      titles: [Title.Bishop],
      dateOfDeath: 1078,
      dateOfDeathIsApproximative: true,
    },
    asaph_of_wales_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Asaph',
      titles: [Title.Bishop],
    },
    ascension_of_the_lord: {
      name: 'The Ascension of the Lord',
    },
    ash_wednesday: {
      name: 'Ash Wednesday',
    },
    asicus_of_elphin_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Asicus',
      titles: [Title.Bishop],
    },
    assumption_of_the_blessed_virgin_mary: {
      name: 'The Assumption of the Blessed Virgin Mary',
    },
    athanasius_of_alexandria_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Athanasius',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 373,
    },
    attala_of_alsace_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Attale',
      titles: [Title.Virgin],
      dateOfDeath: {
        century: 8,
      },
    },
    attracta_of_killaraght_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Attracta',
      titles: [Title.Virgin],
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-aubert-eveque-davranches
    // - https://en.wikipedia.org/wiki/Aubert_of_Avranches
    aubert_of_avranches_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Aubert',
      titles: [Title.Bishop],
      dateOfBirth: 660,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '725-06-18',
    },
    audoen_of_rouen_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Audoen',
      titles: [Title.Bishop],
      dateOfDeath: 684,
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-omer-eveque
    // - https://en.wikipedia.org/wiki/Audomar
    audomar_of_therouanne_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Audomar',
      titles: [Title.Bishop],
      dateOfBirthIsApproximative: true,
      dateOfBirth: 600,
      dateOfDeath: '670-11-01',
    },
    augurius_of_tarragona_deacon: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Augurius',
      titles: [Title.Deacon, Title.Martyr],
    },
    augustine_kazotic_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Augustine Kažotić',
      titles: [Title.Bishop, Title.Martyr],
    },
    augustine_of_canterbury_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Augustine of Canterbury',
      titles: [Title.Bishop],
      dateOfDeath: 604,
    },
    augustine_of_hippo_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Augustine',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 430,
    },
    augustine_zhao_rong_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Augustine Zhao Rong',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: {
        between: [1648, 1930],
      },
    },
    // src: http://catholic-dlc.org.hk/st/Jul/9/9.htm
    holy_martyrs_and_blesseds_of_china: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'The Holy Martyrs and Blesseds of China',
      count: 'many',
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/bienheureux-auguste-chapdelaine-pretre-et-martyr
    // - https://en.wikipedia.org/wiki/Auguste_Chapdelaine
    augustus_chapdelaine_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      dateOfCanonization: '2000-10-01',
      name: 'Auguste Chapdelaine',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1814-01-06',
      dateOfDeath: '1856-02-29',
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://fr.wikipedia.org/wiki/Aur%C3%A9lie_de_Rome
    aurelia_of_rome_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Aurelia of Rome',
      titles: [Title.Virgin, Title.Martyr],
      dateOfDeath: 260,
      dateOfDeathIsApproximative: true,
    },
    aurelia_of_strasbourg_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Aurelia',
      titles: [Title.Virgin],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/novembre/
    austremonius_of_clermont_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Austremonius of Clermont',
      titles: [Title.FirstBishop],
      dateOfDeath: { century: 4 },
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://bordeaux.catholique.fr/le-diocese/decouvrir-le-diocese/presentation/les-saints-du-diocese/saint-austinde/
    austinde_of_auch_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Austinde of Auch',
      titles: [Title.Bishop],
      dateOfDeath: 1068,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Aventin
    aventin_of_larboust_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Aventin',
      titles: [Title.Martyr],
      dateOfDeath: { century: 8 },
    },
    // src: mr_fr_2014_ed2_lyon
    baldomerus_of_lyon_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Saint Galmier',
      titles: [Title.Religious],
      dateOfDeath: '630-2-27',
      dateOfDeathIsApproximative: true,
    },
    baptism_of_the_lord: {
      name: 'The Baptism of the Lord',
    },
    // src: mr_fr_2021_ed3
    barbara_of_heliopolis_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Barbara',
      titles: [Title.Virgin, Title.Martyr],
    },
    barnabas_apostle: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Barnabas',
      titles: [Title.Apostle],
    },
    bartholomew_apostle: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bartholomew',
      titles: [Title.Apostle],
    },
    bartholomew_dias_laurel_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Bartholomew Días Laurel',
      titles: [Title.Religious, Title.Martyr],
    },
    bartholomew_of_the_martyrs_fernandes_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bartholomew of the Martyrs Fernandes',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes-uzes-et-ales/
    // - https://en.wikipedia.org/wiki/Baudilus
    baudilus_of_nimes_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Baudilus of Nîmes',
      titles: [Title.Martyr],
      dateOfDeath: { century: 3 },
    },
    basil_the_great_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Basil the Great',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 379,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://www.newadvent.org/cathen/08556b.htm
    basilissa_of_antioch_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Basilissa of Antioch',
      titles: [Title.Virgin],
    },
    beatrice_da_silva_meneses_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Beatrice da Silva Meneses',
      titles: [Title.Virgin],
    },
    bede_the_venerable_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bede the Venerable',
      titles: [Title.Priest, Title.DoctorOfTheChurch],
      dateOfDeath: 735,
    },
    benedict_of_aniane_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Benedict of Aniane',
      titles: [Title.Abbot],
      dateOfDeath: '820-2-11',
    },
    benedict_of_jesus_valdivielso_saez_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Benedict of Jesus Valdivielso Sáez',
      titles: [Title.Religious, Title.Martyr],
    },
    benedict_of_nursia_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Benedict',
      titles: [Title.Abbot],
      dateOfDeath: 547,
      dateOfDeathIsApproximative: true,
    },
    // src: https://www.cnbb.org.br/missal-romano-calendario-proprio-dos-santos-brasil/, https://en.wikipedia.org/wiki/Benedict_the_Moor
    benedict_the_moor_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Benedict the Moor',
      titles: [Title.Religious],
      dateOfBirth: '1524-03-31',
      dateOfDeath: '1589-04-04',
      dateOfCanonization: '1807-05-24',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/aout/
    // - https://www.causesanti.va/it/santi-e-beati/benildo-romancon.html
    benildus_romancon_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Benildus Romançon',
      titles: [Title.Religious],
      dateOfBirth: '1805-06-14',
      dateOfDeath: '1862-08-13',
      dateOfBeatification: '1948-04-04',
      dateOfCanonization: '1967-10-29',
    },
    benedict_of_skalka_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Benedict',
      titles: [Title.Hermit],
      dateOfDeath: 1012,
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes-uzes-et-ales/
    // - https://en.wikipedia.org/wiki/B%C3%A9n%C3%A9zet
    benezet_of_avignon: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bénézet of Avignon',
      dateOfDeath: 1184,
    },
    benno_of_meissen_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Benno of Meissen',
      titles: [Title.Bishop],
    },
    // src: mr_fr_2021_ed3
    berard_of_carbio_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Berard of Carbio',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1220-01-16',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/1221/Saint-Berenger.html
    berenger_of_saint_papoul_monk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bérenger of Saint-Papoul',
      titles: [Title.Monk],
      dateOfDeath: 1093,
    },
    bernadette_soubirous_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bernadette Soubirous',
      titles: [Title.Virgin],
      dateOfDeath: 1879,
    },
    bernard_of_clairvaux_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bernard',
      titles: [Title.Abbot, Title.DoctorOfTheChurch],
      dateOfDeath: 1153,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/7081/Saint-Gaubert.html
    bernard_of_rodez_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bernard of Rodez',
      titles: [Title.Abbot],
      dateOfDeath: 1110,
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saint/6570/Saint-Bernard-de-Thiron.html
    bernard_of_tiron_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bernard of Tiron',
      titles: [Title.Abbot, Title.Hermit],
      dateOfDeath: '1117-04-14',
    },
    bernardine_of_siena_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bernardine of Siena',
      titles: [Title.Priest],
      dateOfDeath: 1444,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/12381/Bienheureux-Antoine-du-Bouzet-et-Bertrand-de-Caupenne.html
    bertrand_antoine_de_caupenne_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Bertrand-Antoine de Caupenne',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1792-09-03',
      dateOfBeatification: '1926-10-17',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://www.paroissedemontcuq.fr/blog/chapelle-saint-genies-bienheureux-bertrand-aquilee/
    // - https://fr.wikipedia.org/wiki/Bertrand_de_Saint-Geni%C3%A8s
    bertrand_of_aquileia_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Bertrand of Aquileia',
      titles: [Title.Bishop],
      dateOfBirth: 1260,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '1350-06-06',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Bertrand_of_Comminges
    bertrand_of_comminges_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bertrand of Comminges',
      titles: [Title.Bishop],
      dateOfBirth: 1050,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 1126,
      dateOfBeatification: 1220,
      dateOfBeatificationIsApproximative: true,
      dateOfCanonization: 1309,
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes-uzes-et-ales/
    bertrand_of_garrigues_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Bertrand of Garrigues',
      titles: [Title.Priest, Title.Religious],
      dateOfDeath: 1230,
    },
    beuno_of_wales_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Beuno',
      titles: [Title.Abbot],
    },
    blaise_of_sebaste_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Blaise',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 316,
    },
    blandina_of_lyon_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Blandina',
      titles: [Title.Virgin, Title.Martyr],
      dateOfDeath: 177,
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://fr.wikipedia.org/wiki/Martyrs_d%27Angers
    blessed_martyrs_of_angers: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Martyrs of Angers',
      count: 'many',
      titles: [Title.Martyr],
      hideTitles: true,
    },
    // src:
    // - https://rcdow.org.uk/liturgy/
    // - https://rcdow.org.uk/bishop-john-sherrington/homily-for-the-mass-of-acolytate/
    blessed_martyrs_of_douai: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Martyrs of Douai',
      count: 'many',
      titles: [Title.Martyr],
      hideTitles: true,
    },
    blessed_martyrs_of_paris: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Martyrs of Paris',
      count: 'many',
      titles: [Title.Martyr],
      hideTitles: true,
    },
    // src:
    // - https://cdn.prod.website-files.com/5ed93a8802f9816a9341c2a2/690c6cb4519d8389bb813f7f_Ordo%202026.pdf
    // - https://universalis.com/20261003/today.htm
    blessed_martyrs_of_sussex: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Martyrs of Sussex',
      count: 10,
      titles: [Title.Martyr],
      hideTitles: true,
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/wp-content/uploads/2025/05/32-bienheureuses-martyres-dorange-livret-mai-2025.pdf
    // - https://www.canonisation-32-martyres-orange.fr/
    blessed_religious_martyrs_of_orange: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Religious Martyrs of Orange',
      titles: [Title.Religious, Title.Martyr],
      hideTitles: true,
      count: 32,
      dateOfDeath: 1794,
      dateOfBeatification: '1925-05-10',
    },
    bogumilus_of_dobrow_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Bogumilus',
      titles: [Title.Bishop],
    },
    boleslawa_mary_lament_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Boleslawa Mary Lament',
      titles: [Title.Virgin],
    },
    // src: mr_fr_2014_ed2_lyon
    bonaventure_of_bagnoregio_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bonaventure',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfBirth: 1221,
      dateOfDeath: 1274,
    },
    boniface_of_mainz_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Boniface',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 754,
    },
    boris_of_kiev_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Boris',
      titles: [Title.Martyr],
    },
    brendan_of_clonfert_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Brendan',
      titles: [Title.Abbot],
    },
    bridget_of_sweden_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bridget',
      titles: [Title.Religious],
      dateOfDeath: 1373,
    },
    brigid_of_kildare_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Brigid',
      titles: [Title.Abbess],
      dateOfDeath: 523,
    },
    bronislava_of_poland_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Bronislava',
      titles: [Title.Virgin],
    },
    bronislaw_markiewicz_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Bronisław Markiewicz',
      titles: [Title.Priest],
    },
    bruno_of_cologne_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bruno',
      titles: [Title.Priest],
      dateOfDeath: 1101,
    },
    bruno_of_querfurt_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Bruno of Querfurt',
      titles: [Title.Bishop, Title.Martyr],
    },
    caesarius_of_arles_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Caesarius of Arles',
      titles: [Title.Bishop],
      dateOfDeath: 542,
    },
    cajetan_of_thiene_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Cajetan',
      titles: [Title.Priest],
      dateOfDeath: 1547,
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saint/7431/Saint-Calais.html
    calais_of_anisole_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Calais of Anisole',
      titles: [Title.Abbot],
      dateOfDeath: 542,
      dateOfDeathIsApproximative: true,
    },
    callistus_caravario_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Callistus Caravario',
      titles: [Title.Priest, Title.Martyr],
    },
    callistus_i_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Callistus I',
      titles: [Title.Pope, Title.Martyr],
      dateOfDeath: 222,
    },
    camillus_de_lellis_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Camillus de Lellis',
      titles: [Title.Priest],
      dateOfDeath: 1614,
    },
    canice_of_kilkenny_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Canice',
      titles: [Title.Abbot],
    },
    canute_iv_of_denmark_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Canute',
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://albi.catholique.fr/saint-du-jour/07/09/sainte-carissime/
    carissima_of_albi_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Carissima of Albi',
      titles: [Title.Virgin],
    },
    carlos_manuel_rodriguez_santiago: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Carlos Manuel Rodríguez Santiago',
    },
    // The 2009 proper's biographical note and the former catalog date used July 21; the 2024 decree confirms July 17.
    // src:
    // - mr_fr_2009_ed2_paris_creteil_nanterre_saint_denis
    // - https://www.paroissesainthonoredesmoissons.fr/wp-content/uploads/ORDO-LITURGIQUE-DIOCESE-BEAUVAIS-2026.pdf
    // - https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2024/12/18/241218d.html
    carmelites_of_compiegne_virgins_and_martyrs: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Carmelites of Compiègne',
      titles: [Title.Virgin, Title.Martyr],
      count: 16,
      dateOfDeath: '1794-07-17',
    },
    caroline_kozka_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Caroline Kózka',
      titles: [Title.Virgin, Title.Martyr],
    },
    carthage_of_lismore_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Carthage',
      titles: [Title.Bishop],
    },
    // src:
    // - https://cdn.prod.website-files.com/5ed93a8802f9816a9341c2a2/690c6cb4519d8389bb813f7f_Ordo%202026.pdf
    // - https://en.wikipedia.org/wiki/Carthusian_Martyrs_of_London
    carthusian_martyrs: {
      name: 'Carthusian Martyrs',
      count: 18,
      titles: [Title.Martyr],
      hideTitles: true,
    },
    casimir_of_poland: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Casimir',
      dateOfDeath: 1484,
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes-uzes-et-ales/
    // - https://en.wikipedia.org/wiki/Castor_of_Apt
    castor_of_apt_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Castor of Apt',
      titles: [Title.Bishop],
      dateOfDeath: 420,
      dateOfDeathIsApproximative: true,
    },
    catherine_of_alexandria_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Catherine of Alexandria',
      titles: [Title.Virgin, Title.Martyr],
      dateOfDeath: 305,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/juillet/
    // - https://www.vatican.va/content/john-paul-ii/fr/speeches/1996/november/documents/hf_jp-ii_spe_19961125_beatificazioni.html
    catherine_jarrige_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Catherine Jarrige',
      titles: [Title.Virgin],
      dateOfBirth: 1754,
      dateOfDeath: '1836-07-04',
      dateOfBeatification: '1996-11-24',
    },
    catherine_of_siena_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Catherine of Siena',
      titles: [Title.Virgin, Title.DoctorOfTheChurch],
      dateOfDeath: 1380,
    },
    catherine_zoe_laboure_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Catherine Labouré',
      titles: [Title.Virgin],
      dateOfDeath: 1876,
    },
    ceallach_of_armagh_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ceallach',
      titles: [Title.Bishop],
    },
    cecilia_of_rome_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Cecilia',
      titles: [Title.Virgin, Title.Martyr],
      dateOfDeath: 230,
    },
    cedd_of_lastingham_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Cedd',
      titles: [Title.Bishop],
    },
    // src: mr_fr_2021_ed3
    celerina_of_carthage_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Celerina of Carthage',
      titles: [Title.Martyr],
      dateOfDeath: { between: [203, 212] },
    },
    ceferino_gimenez_malla_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Ceferino Giménez Malla',
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saint/10895/Saint-C%C3%A9ner%C3%A9.html
    cenere_of_saulges_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Céneré of Saulges',
      titles: [Title.Hermit],
      dateOfDeath: 680,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/1582/Saints-Nazaire-et-Celse.html
    celsus_of_milan_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Celsus of Milan',
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/12384/Saint-C%C3%A9rase.html
    cerase_of_simorre_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Cérase of Simorre',
      titles: [Title.Bishop],
      dateOfDeath: { century: 5 },
    },
    ceraunus_of_paris_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Céran of Paris',
      titles: [Title.Bishop],
      dateOfDeath: {
        century: 7,
      },
    },
    ceslaus_of_poland_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Ceslaus',
      titles: [Title.Priest],
    },
    chad_of_mercia_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Chad',
      titles: [Title.Bishop],
    },
    chair_of_saint_peter_the_apostle: {
      name: 'Chair of Saint Peter the Apostle',
    },
    charles_borromeo_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Charles Borromeo',
      titles: [Title.Bishop],
      dateOfDeath: 1584,
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - https://dioceseparis.fr/bienheureux-martyrs-de-septembre.html
    charles_carnus_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Charles Carnus',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1792-09-02',
      dateOfBeatification: '1926-10-17',
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saint/11779/Bienheureux-Charles-Ren%C3%A9-Collas-du-Bignon.html
    charles_collas_du_bignon_priest_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Charles-René Collas du Bignon',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1743-08-25',
      dateOfDeath: '1794-06-03',
      dateOfBeatification: '1995-10-01',
    },
    charles_i_of_austria: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Charles of Austria',
    },
    charles_lwanga_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Charles Lwanga',
      dateOfDeath: 618,
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saint/1935/Bienheureux-Charles-de-Blois.html
    charles_of_blois: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Charles of Blois',
      dateOfBirth: { or: [1319, 1320] },
      dateOfDeath: '1364-09-29',
    },
    charles_of_jesus_de_foucauld: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Charles de Foucauld',
      titles: [Title.Priest],
      dateOfDeath: '1916-12-01',
      // src: https://www.vatican.va/content/francesco/en/events/event.dir.html/content/vaticanevents/en/2022/5/15/canonizzazione.html
      dateOfCanonization: '2022-05-15',
    },
    charles_spinola_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Charles Spinola',
      titles: [Title.Priest, Title.Martyr],
    },
    christopher_magallanes_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Christopher Magallanes',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: 1927,
    },
    christopher_of_palestine_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Christopher',
      titles: [Title.Martyr],
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - https://societedesetudesdulot.org/wp-content/uploads/2023/08/Bulletin-de-la-SEL-T126-2005.pdf
    // - https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/christopher-romandiola-bl
    christopher_of_romandiola_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Christopher of Romandiola',
      titles: [Title.Priest, Title.Religious],
      dateOfBirth: 1172,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '1272-10-31',
      dateOfBeatification: 1905,
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/0207-Saint-Chrysole.docx
    // - https://fr.wikipedia.org/wiki/Saint_Chrysole
    chrysolius_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Chrysolius',
      titles: [Title.Martyr],
      dateOfDeath: { century: 3 },
    },
    ciaran_of_clonmacnoise_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ciaran',
      titles: [Title.Abbot],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/SaintsPamiers.pdf
    // The 1974 proper identifies the locally venerated Saint Cibar (or Ybars) as a monk of Lézat,
    // while noting that he may be Cybard of Angoulême.
    cibar_of_saint_ybars_monk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Cibar of Saint-Ybars',
      titles: [Title.Monk],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/12383/Saint-Clair.html
    clair_of_lectoure_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Clair of Lectoure',
      titles: [Title.Martyr],
      dateOfDeath: { century: 4 },
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-clair-pretre-et-martyr
    // - https://fr.wikipedia.org/wiki/Clair_de_Normandie
    clair_of_normandy_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Clair',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: 845,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 884,
      dateOfDeathIsApproximative: true,
    },
    clare_of_assisi_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Clare',
      titles: [Title.Virgin],
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - https://dioceseparis.fr/bienheureux-martyrs-de-septembre.html
    claude_caix_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Claude Caïx',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1792-09-02',
      dateOfBeatification: '1926-10-17',
    },
    // src: mr_fr_2014_ed2_lyon
    marie_of_saint_ignatius_claudine_thevenet_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Claudine Thévenet',
      dateOfDeath: 1837,
      titles: [Title.Religious],
    },
    clement_i_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Clement I',
      titles: [Title.Pope, Title.Martyr],
      dateOfDeath: 97,
    },
    clement_mary_hofbauer_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Clement Mary Hofbauer',
      titles: [Title.Priest],
    },
    clement_of_ohrid_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Clement of Ohrid',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_2009_ed2_paris_creteil_nanterre_saint_denis
    // - https://diocese92.fr/decouvrir-le-diocese-de-nanterre/les-saints-du-diocese-de-nanterre/
    // - https://stcdio.org/about/saint-cloud-saint/
    clodoald_of_nogent_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Clodoald',
      titles: [Title.Priest],
      dateOfBirth: 522,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 560,
      dateOfDeathIsApproximative: true,
    },
    clotilde_of_burgundy: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Clotilde',
      titles: [Title.Queen],
      dateOfDeath: 545,
    },
    colman_of_cloyne_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Colman of Cloyne',
      titles: [Title.Bishop],
    },
    colman_of_dromore_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Colman of Dromore',
      titles: [Title.Bishop],
    },
    colman_of_kilmacduagh_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Colman of Kilmacduagh',
      titles: [Title.Bishop],
    },
    columba_marmion_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Columba Marmion',
      titles: [Title.Priest],
    },
    columba_of_iona_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Columba',
      titles: [Title.Abbot],
      dateOfDeath: 615,
    },
    columban_of_luxeuil_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Columban',
      titles: [Title.Abbot],
    },
    comgall_of_bangor_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Comgall',
      titles: [Title.Abbot],
    },
    commemoration_of_all_the_faithful_departed: {
      name: 'The Commemoration of All the Faithful Departed',
    },
    companions_martyrs: {
      name: 'Companions',
      titles: [Title.Martyr],
      count: 'many',
    },
    conleth_of_kildare_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Conleth',
      titles: [Title.Bishop],
    },
    conrad_of_constance_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Conrad of Constance',
      titles: [Title.Bishop],
    },
    conrad_of_parzham_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Conrad of Parzham',
      titles: [Title.Religious],
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saint/5649/Saint-Constantien.html
    constantien_of_javron_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Constantien of Javron',
      titles: [Title.Abbot, Title.Hermit],
      dateOfDeath: 570,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/6529/Saint-Constantin.html
    constantine_of_gap_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Constantine of Gap',
      titles: [Title.Bishop],
      dateOfDeath: 456,
      dateOfDeathIsApproximative: true,
    },
    conversion_of_saint_paul_the_apostle: {
      name: 'Conversion of Saint Paul the Apostle',
    },
    corbinian_of_freising_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Corbinian',
      titles: [Title.Bishop],
    },
    cornelius_i_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Cornelius',
      titles: [Title.Pope, Title.Martyr],
      dateOfDeath: '253-06',
    },
    cosmas_of_cilicia_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Cosmas',
      titles: [Title.Martyr],
    },
    // src: mr_fr_2021_ed3
    crispina_of_thagora_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Crispina of Thagora',
      titles: [Title.Martyr],
      dateOfDeath: '304-12-05',
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://www.cathol.lu/fileadmin/user_upload/DOCUMENTS/ORDO/ORDO_2025-2026_WEB.pdf
    cunigunde_of_luxembourg: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Cunigunde',
      titles: [Title.Empress],
      dateOfDeath: 1033,
    },
    cuthbert_of_lindisfarne_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Cuthbert',
      titles: [Title.Bishop],
    },
    cyprian_of_carthage_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Cyprian of Carthage',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: '258-09-14',
    },
    cyril_constantine_the_philosopher_monk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Cyril',
      titles: [Title.Monk],
      dateOfDeath: '869-02-14',
    },
    cyril_of_alexandria_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Cyril of Alexandria',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 444,
    },
    cyril_of_jerusalem_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Cyril of Jerusalem',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 387,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/9062/Saint-Dalmas.html
    dalmas_of_rodez_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Dalmas of Rodez',
      titles: [Title.Bishop],
      dateOfDeath: 580,
      dateOfDeathIsApproximative: true,
    },
    damasus_i_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Damasus I',
      titles: [Title.Pope],
      dateOfDeath: 384,
    },
    damian_of_cilicia_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Damian',
      titles: [Title.Martyr],
    },
    damien_de_veuster_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Damien de Veuster',
      titles: [Title.Priest],
      dateOfDeath: 1889,
    },
    daniel_brottier_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Daniel Brottier',
      titles: [Title.Priest],
      dateOfDeath: '1936-02-28', // src: https://spiritans.org/brottier
    },
    david_lewis_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'David Lewis',
      titles: [Title.Priest, Title.Martyr],
    },
    david_of_wales_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'David',
      titles: [Title.Bishop],
    },
    davnet_of_sliabh_beagh_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Davnet',
      titles: [Title.Virgin],
    },
    declan_of_ardmore_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Declan',
      titles: [Title.Bishop],
    },
    // src: mr_fr_2021_ed3
    dedication_of_the_cathedral_of_algiers_algeria: {
      name: 'Dedication of the Cathedral of Algiers, Algeria',
    },
    // src: mr_fr_2021_ed3
    dedication_of_the_cathedral_of_oran_algeria: {
      name: 'Dedication of the Cathedral of Oran, Algeria',
    },
    // src: mr_fr_2021_ed3
    dedication_of_the_cathedral_of_tripoli_libya: {
      name: 'Dedication of the Cathedral of Tripoli, Libya',
    },
    // src: mr_fr_2021_ed3
    dedication_of_the_cathedral_of_tunis_tunisia: {
      name: 'Dedication of the Cathedral of Tunis, Tunisia',
    },
    // src:
    // - https://cdn.prod.website-files.com/5ed93a8802f9816a9341c2a2/690c6cb4519d8389bb813f7f_Ordo%202026.pdf
    // - https://www.abdiocese.org.uk/diocese/arundel-cathedral
    // - https://universalis.com/Europe.England.Arundel/20270701/today.htm
    // The diocesan anniversary remains on the date of the church's opening, 1 July 1873.
    dedication_of_arundel_cathedral_england: {
      dateOfDedication: '1952-05-14',
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://sip.gouvernement.lu/dam-assets/publications/bulletin/1963/BID_1963_17/BID_1963_17.pdf
    dedication_of_notre_dame_cathedral_luxembourg: {
      dateOfDedication: '1963-12-08',
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/13018/D%C3%A9dicace-de-la-cath%C3%A9drale-de-Gap.html
    dedication_of_the_cathedral_of_gap_france: {
      dateOfDedication: '1895-09-21',
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/dedicace-de-la-cathedrale-de-coutances
    // - https://en.wikipedia.org/wiki/Coutances_Cathedral
    dedication_of_the_cathedral_of_notre_dame_of_coutances_france: {
      dateOfDedication: '1057-12-03',
    },
    // The 2009 proper commemorated the former cathedral dedication, celebrated
    // on September 21, 2003, on September 22.
    // src:
    // - mr_fr_2009_ed2_paris_creteil_nanterre_saint_denis
    // - https://eglise.catholique.fr/actualites/404329-a-creteil-la-cathedrale-fait-signe-dans-la-ville/
    dedication_of_the_cathedral_of_notre_dame_of_creteil_france: {
      dateOfDedication: '2015-09-20',
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://saintedevote.diocese.mc/annuaire_diocesain_2026_v2.pdf
    dedication_of_the_cathedral_of_our_lady_immaculate_monaco: {
      dateOfDedication: '1911-06-11',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://www.diocese-mende.fr/jubile-des-401-ans-de-la-cathedrale/
    dedication_of_the_cathedral_of_our_lady_and_saint_privat_mende_france: {
      name: 'Dedication of the Cathedral of Our Lady and Saint Privat, Mende',
      dateOfDedication: '1620-10-10',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://www.diocese-montauban.fr/grand-montauban/paroisses/paroisse-montauban-ville-haute/eglises-et-paroisses/cathedrale-centre-ville/
    dedication_of_the_cathedral_of_our_lady_of_the_assumption_montauban_france: {
      dateOfDedication: '1739-11-01',
    },
    // src: mr_fr_1974_ed1_region_apostolique_du_midi
    dedication_of_the_cathedral_of_our_lady_of_the_assumption_rodez_france: {
      dateOfDedication: '1914-06-20',
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://catholique65.fr/les-saints-de-nos-vallees/
    // The proper states that the anniversary has been celebrated on 20 November from time immemorial,
    // but that the cathedral's exact dedication date is unknown.
    dedication_of_the_cathedral_of_our_lady_of_the_sede_tarbes_france: {
      name: 'Dedication of the Cathedral of Our Lady of the Sède, Tarbes',
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/dedicace-de-la-basilique-du-mont-saint-michel
    // - https://en.wikipedia.org/wiki/Mont-Saint-Michel_Abbey
    dedication_of_the_basilica_of_mont_saint_michel_france: {
      dateOfDedication: '709-10-16',
    },
    dedication_of_the_basilica_of_saint_mary_major: {
      name: 'Dedication of the Basilica of Saint Mary Major',
    },
    dedication_of_the_basilicas_of_saints_peter_and_paul_apostles: {
      name: 'Dedication of the Basilicas of Saints Peter and Paul',
      titles: [Title.Apostle],
      count: 2,
    },
    // src: https://diocese64.org/site/wp-content/uploads/2026/03/ANNUAIRE-DIOCESE-2025-2026-en-ligne-au-13-03-2026.pdf#page=341
    dedication_of_the_cathedral_of_saint_mary_of_bayonne_france: {
      name: 'Dedication of Saint Mary Cathedral, Bayonne',
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://www.ariegepyrenees.com/patrimoine-culturel/cathedrale-saint-antonin/
    dedication_of_the_cathedral_of_saint_antonin_pamiers_france: {
      dateOfDedication: '1689-01-09',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://web.archive.org/web/20220526104623id_/https://diocese32.org/wp-content/uploads/2011/11/EQV-13_janv2018.pdf
    dedication_of_the_cathedral_of_saint_mary_auch_france: {
      dateOfDedication: '1548-02-12',
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://en.wikipedia.org/wiki/Angers_Cathedral
    dedication_of_the_cathedral_of_saint_maurice_of_agaunum_angers_france: {
      dateOfDedication: 1096,
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes/
    // - https://en.wikipedia.org/wiki/N%C3%AEmes_Cathedral
    dedication_of_the_cathedral_of_our_lady_and_saint_castor_nimes_france: {
      // A former cathedral was consecrated by Urban II in 1096; the current anniversary commemorates
      // the solemn consecration after restoration on October 26, 1882.
      dateOfDedication: '1882-10-26',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/decembre/
    // - https://diocese15.fr/diocese/histoire-du-diocese/
    dedication_of_the_cathedral_of_saint_peter_saint_flour_france: {
      dateOfDedication: '1466-12-07',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Toulouse_Cathedral
    dedication_of_the_cathedral_of_saint_stephen_of_toulouse_france: {
      dateOfDedication: '1592-08-30',
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    dedication_of_the_cathedral_of_the_holy_trinity_laval_france: {
      dateOfDedication: '1921-11-22',
    },
    // src: http://catholic-dlc.org.hk/1209_Dedication_of_the_Cathedral-enA5.pdf
    dedication_of_the_cathedral_of_the_immaculate_conception_hong_kong: {
      name: 'Dedication of the Cathedral of the Immaculate Conception, Hong Kong',
    },
    dedication_of_the_lateran_basilica: {
      name: 'Dedication of the Lateran Basilica',
    },
    // src: https://westminstercathedral.org.uk/the-cathedral/history-of-the-cathedral/
    dedication_of_westminster_cathedral_england: {
      dateOfDedication: '1910-06-28',
    },
    // src: mr_fr_2021_ed3
    deogratias_of_carthage_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Deogratias of Carthage',
      titles: [Title.Bishop],
      dateOfDeath: 457,
    },
    deiniol_of_bangor_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Deiniol',
      titles: [Title.Bishop],
    },
    demetrius_of_thessaloniki_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Demetrius of Thessaloniki',
      titles: [Title.Martyr],
    },
    denis_of_paris_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Denis',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: {
        or: [250, 258, 270],
      },
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://saintedevote.diocese.mc/presentation
    devota_of_corsica_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Devota',
      titles: [Title.Virgin, Title.Martyr],
      dateOfDeath: 304,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://musees-occitanie.fr/oeuvre/sarcophage-de-saint-didier/
    // - https://en.wikipedia.org/wiki/Didier_of_Cahors
    didier_of_cahors_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Didier of Cahors',
      titles: [Title.Bishop],
      dateOfBirth: 580,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 655,
    },
    dina_belanger_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Dina Bélanger',
      titles: [Title.Virgin],
      dateOfDeath: 1929,
    },
    // src: https://www.cnbb.org.br/missal-romano-calendario-proprio-dos-santos-brasil/
    dulce_lopes_pontes_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Dulce Lopes Pontes', // src: https://en.wikipedia.org/wiki/Irm%C3%A3_Dulce
      titles: [Title.Virgin],
      dateOfBirth: '1914-05-26', // listed on wikipedia
      dateOfDeath: '1992-03-13', // src: https://www.vaticannews.va/en/church/news/2019-10/biography-dulce-lopes-pontes-nobel-nominee.html
      dateOfCanonization: '2019-10-13', // src: https://www.vaticannews.va/en/church/news/2019-10/biography-dulce-lopes-pontes-nobel-nominee.html
      dateOfBeatification: '2011-05-22', // src: https://www.vaticannews.va/en/church/news/2019-10/biography-dulce-lopes-pontes-nobel-nominee.html
    },
    dionysius_the_areopagite_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Dionysius the Areopagite',
      titles: [Title.Bishop, Title.Martyr],
    },
    // src: mr_fr_2014_ed2_lyon
    dismas_the_good_thief: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Dismas the Good Thief',
    },
    divine_mercy_sunday: {
      name: 'Sunday of Divine Mercy',
    },
    dominic_de_guzman_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Dominic',
      titles: [Title.Priest],
      dateOfDeath: 1221,
    },
    dominic_of_the_mother_of_god_barberi_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Dominic of the Mother of God Barberi',
      titles: [Title.Priest],
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/5704/Saint-Domnin.html
    domninus_of_digne_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Domninus of Digne',
      titles: [Title.Bishop],
      dateOfDeath: 379,
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/1694/Saint-Donat.html
    donatus_of_sisteron_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Donatus of Sisteron',
      titles: [Title.Priest, Title.Hermit],
      dateOfDeath: 522,
      dateOfDeathIsApproximative: true,
    },
    droctoveus_of_autun_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Droctoveus',
      titles: [Title.Abbot],
      dateOfDeath: 558,
    },
    dunstan_of_canterbury_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Dunstan',
      titles: [Title.Bishop],
    },
    dyfrig_of_wales_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Dyfrig',
      titles: [Title.Bishop],
    },
    easter_sunday: {
      name: 'Easter Sunday of the Resurrection of the Lord',
    },
    edmund_bojanowski: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Edmund Bojanowski',
    },
    edmund_campion_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Edmund Campion',
      titles: [Title.Priest, Title.Martyr],
    },
    edmund_ignatius_rice_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Edmund Rice',
      titles: [Title.Religious],
    },
    edmund_of_abingdon_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Edmund of Abingdon',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://www.vatican.va/content/john-paul-ii/la/apost_letters/1999/documents/hf_jp-ii_apl_19991003_qui-manet.html
    edward_poppe_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Edward Poppe',
      titles: [Title.Priest],
      dateOfBirth: '1890-12-18',
      dateOfDeath: '1924-06-10',
      dateOfBeatification: '1999-10-03',
    },
    edward_the_confessor: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Edward the Confessor',
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/6103/Saint-Eldrade.html
    eldrad_of_novalesa_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eldrad of Novalesa',
      titles: [Title.Abbot],
      dateOfBirth: { century: 8 },
      dateOfDeath: 875,
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/0220-Saint-Eleuthere.docx
    // - https://fr.wikipedia.org/wiki/%C3%89leuth%C3%A8re_de_Tournai
    eleutherius_of_tournai_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eleutherius of Tournai',
      titles: [Title.Bishop],
      dateOfDeath: 536,
      dateOfDeathIsApproximative: true,
    },
    // src: https://nominis.cef.fr/contenus/saint/205/Saint-Eloi.html
    eligius_of_noyon_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eligius',
      titles: [Title.Bishop],
      dateOfDeath: 660,
    },
    elijah_prophet: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Elijah',
      titles: [Title.Prophet],
    },
    elizabeth_ann_seton_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Elizabeth Ann Seton',
      titles: [Title.Religious],
    },
    // src:
    // - https://diocese64.org/site/wp-content/uploads/2025/02/V.-Sainte-Jeanne-Elisabeth-Bichier-des-Ages.pdf
    // - https://www.vatican.va/content/pius-xii/fr/speeches/1947/documents/hf_p-xii_spe_19470707_beati-garicoits-bichier-des-ages.html
    elizabeth_bichier_des_ages_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Elizabeth Bichier des Ages',
      titles: [Title.Virgin],
      dateOfBirth: '1773-07-05',
      dateOfDeath: '1838-08-26',
    },
    elizabeth_hesselblad_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Elizabeth Hesselblad',
      titles: [Title.Religious],
    },
    elizabeth_of_hungary_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Elizabeth of Hungary',
      titles: [Title.Religious],
      dateOfDeath: 1231,
    },
    elizabeth_of_portugal: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Elizabeth of Portugal',
      titles: [Title.Queen],
      dateOfDeath: 1336,
    },
    emeric_of_hungary: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Emeric',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://www.vatican.va/content/pius-xii/la/homilies/documents/hf_p-xii_hom_19500423_santa-maria-de-rodat.html
    // - https://nominis.cef.fr/contenus/saint/1880/Sainte-Marie-Emilie-de-Rodat.html
    emilie_de_rodat_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Émilie de Rodat',
      titles: [Title.Virgin],
      dateOfDeath: '1852-09-19',
      dateOfBeatification: '1940-06-09',
      dateOfCanonization: '1950-04-23',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://www.vatican.va/spirit/documents/spirit_20010227_emilie-de-vialar_en.html
    emilie_de_vialar_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Émilie de Vialar',
      titles: [Title.Virgin],
      dateOfBirth: 1797,
      dateOfDeath: 1856,
      dateOfCanonization: 1951,
    },
    emilie_tavernier_gamelin_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Émilie Tavernier-Gamelin',
      titles: [Title.Religious],
      dateOfDeath: 1851,
    },
    enda_of_aran_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Enda',
      titles: [Title.Abbot],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/LessaintsdudiocesedeMende.pdf
    enimie_of_gevaudan_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Énimie of Gévaudan',
      titles: [Title.Virgin],
    },
    english_martyrs: {
      name: 'English Martyrs',
      titles: [Title.Martyr],
      hideTitles: true,
      count: 'many',
    },
    eoghan_of_ardstraw_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eoghan',
      titles: [Title.Bishop],
    },
    ephrem_the_syrian_deacon: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ephrem',
      titles: [Title.Deacon, Title.DoctorOfTheChurch],
      dateOfDeath: 373,
    },
    epiphany_of_the_lord: {
      name: 'The Epiphany of the Lord',
    },
    // src: mr_fr_2014_ed2_lyon
    epipodius_of_lyon_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Epipodius',
      dateOfDeath: 178,
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Erembert_of_Toulouse
    erembert_of_toulouse_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Erembert',
      titles: [Title.Bishop],
      dateOfBirth: 615,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 672,
      dateOfDeathIsApproximative: true,
    },
    eric_ix_of_sweden_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eric IX of Sweden',
      titles: [Title.Martyr],
    },
    // src:
    // - https://rcdow.org.uk/liturgy/
    // - https://cdn.prod.website-files.com/5ed93a8802f9816a9341c2a2/690c6cb4519d8389bb813f7f_Ordo%202026.pdf
    // - https://en.wikipedia.org/wiki/Earconwald
    erkenwald_of_london_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Erkenwald of London',
      titles: [Title.Bishop],
      dateOfDeath: 693,
    },
    etheldreda_of_ely_abbess: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Etheldreda',
      titles: [Title.Abbess],
    },
    // src: mr_fr_2014_ed2_lyon
    eucherius_of_lyon_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eucharius',
      titles: [Title.Bishop],
      dateOfBirth: 380,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 449,
      dateOfDeathIsApproximative: true,
    },
    eucharius_of_trier_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eucharius',
      titles: [Title.Bishop],
      dateOfDeath: {
        century: 3,
      },
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/1191/Saint-Eug%C3%A8ne-de-Mazenod.html
    // - https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_19951203_de-mazenod_en.html
    eugene_de_mazenod_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eugène de Mazenod',
      titles: [Title.Bishop],
      dateOfBirth: '1782-08-01',
      dateOfDeath: '1861-05-21',
      dateOfBeatification: '1975-10-19',
      dateOfCanonization: '1995-12-03',
    },
    eugenia_of_alsace_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eugenie of Alsace',
      titles: [Title.Virgin],
      dateOfDeath: {
        century: 8,
      },
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://albi.catholique.fr/liturgie-art-et-culture/histoire-du-diocese/saints-du-diocese/saint-eugene/
    // - https://en.wikipedia.org/wiki/Eugenius_of_Carthage
    eugenius_of_carthage_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eugenius of Carthage',
      titles: [Title.Bishop],
      dateOfDeath: 505,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/242/Sainte-Eulalie.html
    eulalia_of_merida_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eulalia of Merida',
      titles: [Title.Virgin, Title.Martyr],
      dateOfDeath: 304,
    },
    eulogius_of_cordoba_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eulogius of Córdoba',
      titles: [Title.Bishop],
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/1216-Saint-Evrard.docx
    // - https://fr.wikipedia.org/wiki/%C3%89vrard_de_Frioul
    everard_of_friuli: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Everard of Friuli',
      dateOfDeath: 869,
      dateOfDeathIsApproximative: true,
    },
    eulogius_of_tarragona_deacon: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eulogius',
      titles: [Title.Deacon, Title.Martyr],
    },
    // src: National Proper for Ireland (Prot. N. 816/07/L, 10 July 2007), https://www.catholicbishops.ie/wp-content/uploads/2024/09/National-Proper-for-Ireland-web.pdf#page=38
    eunan_of_iona_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eunan',
      titles: [Title.Abbot],
    },
    eusebius_of_esztergom_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Eusebius of Esztergom',
      titles: [Title.Priest],
    },
    eusebius_of_vercelli_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eusebius of Vercelli',
      titles: [Title.Bishop],
      dateOfDeath: 371,
    },
    // src: https://nominis.cef.fr/contenus/saint/7723/Saint-Evrou.html
    evroult_of_saint_lucien_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Evroult of Saint-Lucien',
      titles: [Title.Abbot],
      dateOfDeath: 600,
      dateOfDeathIsApproximative: true,
    },
    exaltation_of_the_holy_cross: {
      name: 'The Exaltation of the Holy Cross',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Exuperius
    exuperius_of_toulouse_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Exuperius',
      titles: [Title.Bishop],
      dateOfDeath: 410,
      dateOfDeathIsApproximative: true,
    },
    eysteinn_of_nidaros_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Eysteinn of Nidaros',
      titles: [Title.Bishop],
    },
    ezequiel_moreno_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ezequiel Moreno',
      titles: [Title.Bishop],
    },
    fabian_i_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fabian',
      titles: [Title.Pope, Title.Martyr],
      dateOfDeath: 250,
    },
    fachanan_of_kilfenora_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fachanan',
      titles: [Title.Bishop],
    },
    fachtna_of_rosscarbery_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fachtna',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://abbaye-conques.org/histoire-sainte-foy
    // - https://en.wikipedia.org/wiki/Saint_Faith
    faith_of_agen_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Faith of Agen',
      titles: [Title.Virgin, Title.Martyr],
      dateOfDeath: { century: 3 },
    },
    faustina_kowalska_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Faustina Kowalska',
      titles: [Title.Virgin],
      dateOfDeath: 1938,
    },
    felicity_of_carthage_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Felicity',
      titles: [Title.Martyr],
      dateOfDeath: 203,
    },
    // src: National Proper for Ireland (Prot. N. 816/07/L, 10 July 2007), https://www.catholicbishops.ie/wp-content/uploads/2024/09/National-Proper-for-Ireland-web.pdf#page=34
    felim_of_kilmore_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Felim',
      titles: [Title.Bishop],
    },
    ferdinand_iii_of_castile: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ferdinand III of Castile',
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes-uzes-et-ales/
    // - https://en.wikipedia.org/wiki/Ferr%C3%A9ol_of_Uz%C3%A8s
    ferreolus_of_uzes_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ferreolus of Uzès',
      titles: [Title.Bishop],
      dateOfDeath: '581-01-04',
    },
    fiacre_of_breuil_monk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fiacre',
      titles: [Title.Monk],
    },
    fidelis_of_sigmaringen_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fidelis of Sigmaringen',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: 1622,
    },
    finbarr_of_cork_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Finbarr',
      titles: [Title.Bishop],
    },
    finding_of_the_holy_cross: {
      name: 'Finding of the Holy Cross',
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes/
    firminus_of_uzes_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Firminus of Uzès',
      titles: [Title.Bishop],
      dateOfDeath: 553,
    },
    finnian_of_clonard_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Finian',
      titles: [Title.Bishop],
    },
    fintan_of_clonenagh_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fintan',
      titles: [Title.Abbot],
    },
    // src: https://nominis.cef.fr/contenus/saint/1914/Saint-Firmin.html
    firmin_of_amiens_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Firmin of Amiens',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: { century: 4 },
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/LessaintsdudiocesedeMende.pdf
    firmin_of_mende_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Firmin of Mende',
      titles: [Title.Bishop],
      dateOfDeath: 402,
      dateOfDeathIsApproximative: true,
    },
    first_martyrs_of_the_holy_roman_church: {
      name: 'First Martyrs of the Holy Roman Church',
      titles: [Title.Martyr],
      hideTitles: true,
      count: 'many',
      dateOfDeath: 64,
    },
    first_polish_martyrs: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Saints Benedict, John, Matthew, Isaac and Christian, the First Polish Martyrs',
      titles: [Title.Martyr],
      hideTitles: true,
      count: 5,
    },
    five_wounds_of_the_lord: {
      name: 'Five Wounds of the Lord',
    },
    flannan_of_killaloe_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Flannan',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/diocese/histoire-du-diocese/les-grandes-figures-du-diocese/saint-florus/
    // The identification of Saint Flour as the first bishop of Lodève and his association with the fifth
    // century belong to a medieval tradition; the diocesan source says that little is historically certain.
    flour_of_saint_flour: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Florus',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/1963/Sainte-Fleur.html
    // - https://www.persee.fr/doc/cafan_0575-061x_2006_act_41_1_1893
    fleur_of_issendolus_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fleur of Issendolus',
      titles: [Title.Virgin, Title.Religious],
      dateOfBirth: 1300,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 1347,
    },
    // src:
    // - https://albi.catholique.fr/saint-du-jour/05/09/bienheureux-florent-de-cardaillac/
    // - https://www.causesanti.va/it/santi-e-beati/jean-baptiste-souzy-e-63-compagni.html
    florent_dumontet_de_cardaillac_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Florent Dumontet de Cardaillac',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1749-02-08',
      dateOfDeath: '1794-09-05',
      dateOfBeatification: '1995-10-01',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://fr.wikipedia.org/wiki/Liste_des_%C3%A9v%C3%AAques_de_Cahors
    florent_of_cahors_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Florent of Cahors',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://fr.wikipedia.org/wiki/Florent_d%27Anjou
    florentius_of_anjou_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Florentius',
      titles: [Title.Abbot],
      dateOfDeath: { century: 5 },
    },
    florentius_of_strasbourg_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Florentius of Strasbourg',
      titles: [Title.Bishop],
      dateOfDeath: {
        century: 7,
      },
    },
    florian_of_lorch_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Florian',
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-floscel-martyr
    // - https://nrm.m.wikipedia.org/wiki/Saint_Flosc%C3%A9%27
    floscellus_of_normandy_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Floscellus',
      titles: [Title.Martyr],
      dateOfBirth: 280,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '296-09-17',
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/1215-Saint-Folquin.docx
    // - https://fr.wikipedia.org/wiki/Folquin_de_Th%C3%A9rouanne
    folquin_of_therouanne_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Folquin of Thérouanne',
      titles: [Title.Bishop],
      dateOfDeath: '856-12-14',
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saint/9962/Saint-Fraimbault.html
    fraimbault_of_lassay_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fraimbault of Lassay',
      titles: [Title.Hermit],
      dateOfBirth: 500,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 550,
    },
    frances_of_rome_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Frances of Rome',
      titles: [Title.Religious],
      dateOfDeath: 1440,
    },
    frances_xavier_cabrini_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Frances Xavier Cabrini',
      titles: [Title.Virgin],
    },
    francis_borgia_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Francis Borgia',
      titles: [Title.Priest],
    },
    francis_de_sales_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Francis de Sales',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 1622,
    },
    francis_diaz_del_rincon_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Francis Díaz del Rincon',
      titles: [Title.Priest, Title.Martyr],
    },
    francis_ferdinand_de_capillas_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Francis Ferdinand de Capillas',
      titles: [Title.Priest, Title.Martyr],
    },
    francis_fogolla_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Francis Fogolla',
      titles: [Title.Bishop, Title.Martyr],
    },
    francis_of_assisi: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Francis of Assisi',
      dateOfDeath: 1226,
    },
    francis_of_paola_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Francis of Paola',
      titles: [Title.Hermit],
      dateOfDeath: 1507,
    },
    francis_solanus_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Francis Solanus',
      titles: [Title.Priest],
    },
    francis_xavier_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Francis Xavier',
      titles: [Title.Priest],
      dateOfDeath: 1552,
    },
    francis_xavier_seelos_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Francis Xavier Seelos',
      titles: [Title.Priest],
    },
    francisco_marto: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Francisco Marto',
    },
    // src: https://diocese64.org/site/wp-content/uploads/2025/02/III.-Le-bienheureux-Francois-Dardan.pdf
    francois_dardan_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'François Dardan',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1733-06-03',
      dateOfDeath: '1792-09-02',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/septembre/
    francois_louis_meallet_de_fargues_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'François-Louis Méallet de Fargues',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: 1764,
      dateOfDeath: '1792-09-02',
      dateOfBeatification: '1926-10-17',
    },
    francois_de_montmorency_laval_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'François de Laval',
      titles: [Title.Bishop],
      dateOfDeath: 1708,
    },
    // src:
    // - https://oise.catholique.fr/poles-services/administratif/archives-historiques/4203-les-eveques/
    // - https://fr.wikipedia.org/wiki/Fran%C3%A7ois-Joseph_de_La_Rochefoucauld-Bayers
    francois_joseph_de_la_rochefoucauld_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'François-Joseph de La Rochefoucauld',
      titles: [Title.Bishop, Title.Martyr],
      dateOfBirth: '1736-02-28',
      dateOfDeath: '1792-09-02',
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/1784/Bienheureux-Martyrs-des-Carmes.html
    francois_urbain_salins_de_niart_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'François-Urbain Salins de Niart',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1760-05-23',
      dateOfDeath: '1792-09-02',
      dateOfBeatification: '1926-10-17',
    },
    frederic_janssoone_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Frédéric Janssoone',
      titles: [Title.Priest],
      dateOfDeath: 1916,
    },
    // src: mr_fr_2014_ed2_lyon
    frederic_ozanam_founder: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Frédéric Ozanam',
      dateOfBirth: '1813-4-23',
      dateOfDeath: '1853-9-8',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/LessaintsdudiocesedeMende.pdf
    frezal_of_mende_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Frézal of Mende',
      titles: [Title.Bishop],
      dateOfDeath: '826-09-04',
    },
    friday_of_the_passion_of_the_lord: {
      name: 'Friday of the Passion of the Lord',
    },
    fridolin_of_sackingen_monk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fridolin of Säckingen',
      titles: [Title.Monk, Title.Missionary],
      dateOfDeath: '540-3-6',
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://fr.wikipedia.org/wiki/Fris_de_Bassoues
    fris_of_bassoues_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fris of Bassoues',
      titles: [Title.Martyr],
      dateOfDeath: 732,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-fromond-eveque-de-coutances
    // - https://fr.wikipedia.org/wiki/Fromond_de_Coutances
    fromundus_of_coutances_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fromundus',
      titles: [Title.Bishop],
      dateOfDeath: 691,
      dateOfDeathIsApproximative: true,
    },
    fructuosus_of_braga_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fructuosus of Braga',
      titles: [Title.Bishop],
    },
    fructuosus_of_tarragona_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fructuosus',
      titles: [Title.Bishop, Title.Martyr],
    },
    // src: mr_fr_2021_ed3
    fulgentius_of_ruspe_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fulgentius of Ruspe',
      titles: [Title.Bishop],
      dateOfBirth: 462,
      dateOfDeath: '527-01-01',
    },
    fursa_of_peronne_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Fursa',
      titles: [Title.Abbot, Title.Missionary],
    },
    gabriel_archangel: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gabriel',
      titles: [Title.Archangel],
    },
    gabriel_taurin_dufresse_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gabriel-Taurin Dufresse',
      titles: [Title.Bishop, Title.Martyr],
    },
    // src: http://catholic-dlc.org.hk/viewer.htm?doc=0130_Blessed_Gabriele_Maria_Allegra.docx
    gabriele_maria_allegra_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Gabriele Maria Allegra',
      titles: [Title.Priest],
    },
    // src:
    // - https://diocese64.org/les-saints-du-diocese/
    // - https://diocese64.org/site/wp-content/uploads/2025/02/I.-Les-saints-eveques-des-premiers-temps-des-dioceses-de-Bayonne-Lescar-et-Oloron.pdf
    // - https://fr.wikipedia.org/wiki/Galactoire_de_Lescar
    galactorius_of_lescar_bishop_and_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Galactorius of Lescar',
      titles: [Title.Bishop, Title.Martyr],
    },
    gall_of_switzerland_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gall',
      titles: [Title.Abbot, Title.Missionary],
      dateOfDeath: {
        or: [641, 646],
      },
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/8567/Saint-Gaud%C3%A9ric.html
    gauderic_of_vieville: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gauderic of Viéville',
      dateOfDeath: 900,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/octobre/
    // - https://nominis.cef.fr/contenus/saint/7081/Saint-Gaubert.html
    // - https://francais.magnificat.net/magnificat_content/saint-gausbert-de-montsalvy/
    // The sources disagree on his death year: Magnificat gives around 1079, while the note from the
    // Saint-Flour proper reproduced by Nominis gives around 1109.
    gausbert_of_montsalvy_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gausbert of Montsalvy',
      titles: [Title.Abbot],
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-gaud-eveque
    // - https://en.wikipedia.org/wiki/Gaud_d%27%C3%89vreux
    gaud_of_evreux_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gaud',
      titles: [Title.Bishop],
      dateOfDeath: 491,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/0812-Saint-Gery.docx
    // - https://fr.wikipedia.org/wiki/G%C3%A9ry_de_Cambrai
    gaugericus_of_cambrai_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gaugericus of Cambrai',
      titles: [Title.Bishop],
      dateOfDeath: 625,
      dateOfDeathIsApproximative: true,
    },
    gebhard_of_constance_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gebhard of Constance',
      titles: [Title.Bishop],
    },
    // src: mr_fr_2021_ed3
    gelasius_i_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gelasius I',
      titles: [Title.Pope],
      dateOfDeath: 496,
    },
    genevieve_of_paris_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Genevieve',
      titles: [Title.Virgin],
      dateOfDeath: 500,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/12382/Saint-G%C3%A9ny.html
    geny_of_lectoure_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Geny of Lectoure',
      titles: [Title.Hermit],
      dateOfDeath: { century: 4 },
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/sainte-adeline-de-mortain-et-les-saints-de-savigny
    // - https://fr.wikipedia.org/wiki/Adeline#:~:text=Adeline%20(%E2%80%A0%201125)%2C%20s%C5%93ur,tout%20l'Ordre%20de%20Savigny
    geoffrey_of_savigny_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Geoffrey of Savigny',
      titles: [Title.Abbot],
    },
    george_matulaitis_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'George Matulaitis',
      titles: [Title.Bishop],
    },
    george_of_lydda_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'George',
      titles: [Title.Martyr],
      dateOfDeath: 303,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/11462/Saint-Georges.html
    george_of_vabres_monk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'George of Vabres',
      titles: [Title.Monk],
      dateOfDeath: 877,
      dateOfDeathIsApproximative: true,
    },
    george_preca_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'George Preca',
      titles: [Title.Priest],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://www.persee.fr/doc/cafan_0575-061x_2013_act_48_1_2165
    gerald_of_braga_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gerald of Braga',
      titles: [Title.Bishop],
      dateOfDeath: 1108,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/diocese/histoire-du-diocese/les-grandes-figures-du-diocese/saint-geraud-daurillac/
    gerald_of_aurillac: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gerald of Aurillac',
      dateOfBirth: 856,
      dateOfDeath: 909,
    },
    gerard_of_csanad_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gerard of Csanád',
      titles: [Title.Bishop, Title.Martyr],
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes-uzes-et-ales/
    gerard_of_lunel_hermit: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Gerard of Lunel',
      titles: [Title.Hermit],
    },
    germain_of_paris_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Germain of Paris',
      titles: [Title.Bishop],
      dateOfDeath: 576,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Germaine_Cousin
    germaine_cousin_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Germaine Cousin',
      titles: [Title.Virgin],
      dateOfBirth: 1579,
      dateOfDeath: 1601,
      dateOfBeatification: '1854-05-07',
      dateOfCanonization: '1867-06-29',
    },
    // src:
    // - mr_fr_2009_ed2_paris_creteil_nanterre_saint_denis
    // - https://diocese92.fr/decouvrir-le-diocese-de-nanterre/les-saints-du-diocese-de-nanterre/
    // - https://en.wikipedia.org/wiki/Germanus_of_Auxerre
    germanus_of_auxerre_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Germanus of Auxerre',
      titles: [Title.Bishop],
      dateOfDeath: 448,
    },
    // src: https://nominis.cef.fr/contenus/saint/8323/Saint-Germer.html
    germer_of_fly_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Germer of Fly',
      titles: [Title.Abbot],
      dateOfDeath: 658,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-germain-de-la-mer-eveque-et-martyr
    // - https://en.wikipedia.org/wiki/Germanus_of_Normandy
    germanus_of_normandy_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Germanus of Normandy',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 480,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - https://fr.wikipedia.org/wiki/Germier_de_Toulouse
    germier_of_toulouse_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Germier of Toulouse',
      titles: [Title.Bishop],
      dateOfDeath: { century: 7 },
    },
    gertrude_of_nivelles_abbess: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gertrude of Nivelles',
      titles: [Title.Abbess],
      dateOfDeath: 659,
    },
    gertrude_the_great_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gertrude',
      titles: [Title.Virgin],
      dateOfDeath: 1301,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://www.aude.catholique.fr/vivre-sa-foi/les-figures-de-la-misericorde-dans-laude/saint-gimer/
    gimer_of_carcassonne_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gimer of Carcassonne',
      titles: [Title.Bishop],
      dateOfDeath: 932,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/6796/Saint-Girons.html
    girons_of_hagetmau_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Girons of Hagetmau',
      titles: [Title.Monk, Title.Martyr],
      dateOfDeath: { century: 5 },
    },
    gisela_of_hungary: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Gisela',
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes-uzes-et-ales/
    giles_of_saint_gilles_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Giles of Saint-Gilles',
      titles: [Title.Abbot, Title.Hermit],
      dateOfDeath: { century: 8 },
    },
    gleb_of_kiev_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gleb',
      titles: [Title.Martyr],
    },
    gobnait_of_ballyvourney_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gobnait',
      titles: [Title.Virgin],
    },
    // src: https://nominis.cef.fr/contenus/saint/6524/Sainte-Godeberte.html
    godeberta_of_noyon_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Godeberta of Noyon',
      titles: [Title.Virgin],
      dateOfDeath: 690,
      dateOfDeathIsApproximative: true,
    },
    gorazd_of_moravia: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gorazd',
    },
    gorazd_of_moravia_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gorazd',
      titles: [Title.Bishop],
    },
    gotthard_of_hildesheim_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gotthard',
      titles: [Title.Bishop],
    },
    // src:
    // - https://diocese64.org/les-saints-du-diocese/
    // - https://diocese64.org/site/wp-content/uploads/2025/02/I.-Les-saints-eveques-des-premiers-temps-des-dioceses-de-Bayonne-Lescar-et-Oloron.pdf
    grat_of_oloron_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Grat of Oloron',
      titles: [Title.Bishop],
    },
    gratia_of_cattaro_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Gratia of Cattaro',
      titles: [Title.Religious],
    },
    gregory_grassi_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gregory Grassi',
      titles: [Title.Bishop, Title.Martyr],
    },
    gregory_i_the_great_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gregory the Great',
      titles: [Title.Pope, Title.DoctorOfTheChurch],
      dateOfDeath: 604,
    },
    gregory_nazianzen_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gregory Nazianzen',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 390,
    },
    gregory_of_narek_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gregory of Narek',
      titles: [Title.Abbot, Title.DoctorOfTheChurch],
    },
    gregory_vii_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gregory VII',
      titles: [Title.Pope],
      dateOfDeath: 1085,
    },
    // src: mr_fr_2014_ed2_lyon
    gregory_x_pope: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Gregory X',
      titles: [Title.Pope],
      dateOfDeath: '1276-1-10',
    },
    guardian_angel_of_portugal: {
      name: 'Guardian Angel of Portugal',
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/sainte-adeline-de-mortain-et-les-saints-de-savigny
    // - https://fr.wikipedia.org/wiki/Adeline#:~:text=Adeline%20(%E2%80%A0%201125)%2C%20s%C5%93ur,tout%20l'Ordre%20de%20Savigny
    guillaume_niobe_of_savigny_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Guillaume Niobe of Savigny',
      titles: [Title.Religious],
    },
    gundisalvus_garcia_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Gundisalvus Garcia',
      titles: [Title.Martyr],
    },
    gundisalvus_of_amarante_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Gundisalvus of Amarante',
      titles: [Title.Priest],
    },
    gundisalvus_of_lagos_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Gundisalvus of Lagos',
      titles: [Title.Priest],
    },
    hedwig_of_poland: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hedwig of Poland',
    },
    hedwig_of_silesia_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hedwig',
      titles: [Title.Religious],
      dateOfDeath: 1243,
    },
    helena_of_constantinople: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Helena',
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-helier-martyr
    // - https://en.wikipedia.org/wiki/Helier
    helier_of_jersey_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Helier',
      titles: [Title.Martyr],
      dateOfDeath: 552,
      dateOfDeathIsApproximative: true,
    },
    hemma_of_gurk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hemma of Gurk',
    },
    hemming_of_turku_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Hemming of Turku',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://www.cathol.lu/fileadmin/user_upload/DOCUMENTS/ORDO/ORDO_2025-2026_WEB.pdf
    henry_ii_emperor: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Henry',
      titles: [Title.Emperor],
      dateOfDeath: 1024,
    },
    henry_of_finland_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Henry',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 1156,
    },
    henry_suso_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Henry Suso',
      titles: [Title.Priest],
    },
    hermann_joseph_of_steinfeld_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hermann Joseph',
      titles: [Title.Priest],
    },
    hermenegild_the_visigoths_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hermenegild',
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Roman_Catholic_Archdiocese_of_Toulouse
    hilarius_of_toulouse_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hilarius',
      titles: [Title.Bishop],
      dateOfDeath: 360,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://saint-hilaire-aude.fr/abbaye/1000-ans-dhistoire
    hilary_of_carcassonne_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hilary of Carcassonne',
      titles: [Title.Bishop],
      dateOfDeath: { century: 6 },
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/LessaintsdudiocesedeMende.pdf
    hilary_of_mende_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hilary of Mende',
      titles: [Title.Bishop],
      dateOfDeath: { century: 6 },
    },
    hilary_of_poitiers_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hilary',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 367,
    },
    hilda_of_whitby_abbess: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hilda',
      titles: [Title.Abbess],
    },
    hildegard_of_bingen_abbess: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hildegard of Bingen',
      titles: [Title.Abbess, Title.DoctorOfTheChurch],
    },
    hippolytus_of_rome_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hippolytus',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: 235,
    },
    // src: https://www.paroissesainthonoredesmoissons.fr/wp-content/uploads/ORDO-LITURGIQUE-DIOCESE-BEAUVAIS-2026.pdf
    holy_abbots_of_fly: {
      canonizationLevel: CanonizationLevels.Saint,
      hideCanonizationLevel: true,
      name: 'Holy Abbots of Fly',
      count: 'many',
      titles: [Title.Abbot],
      hideTitles: true,
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    holy_bishops_of_le_mans: {
      canonizationLevel: CanonizationLevels.Saint,
      hideCanonizationLevel: true,
      name: 'Holy Bishops of Le Mans',
      count: 'many',
      titles: [Title.Bishop],
      hideTitles: true,
    },
    holy_child_of_cebu: {
      name: 'Holy Child of Cebú',
    },
    holy_family_of_jesus_mary_and_joseph: {
      name: 'The Holy Family of Jesus, Mary and Joseph',
    },
    holy_guardian_angels: {
      name: 'The Holy Guardian Angels',
      count: 'many',
    },
    // src: mr_fr_2022_ed3_angers
    holy_hermits_and_evangelists: {
      titles: [Title.Hermit, Title.Evangelist],
      count: 'many',
    },
    holy_innocents_martyrs: {
      name: 'Holy Innocents',
      titles: [Title.Martyr],
      count: 'many',
      dateOfDeath: 2,
      dateOfDeathIsApproximative: true,
    },
    holy_saturday: {
      name: 'Holy Saturday/Easter Vigil',
    },
    holy_thursday: {
      name: 'Holy Thursday',
    },
    honorat_kozminski_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Honorat Koźmiński',
      titles: [Title.Priest],
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://nominis.cef.fr/contenus/saint/444/Saint-Honorat.html
    honoratus_of_arles_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Honoratus of Arles',
      titles: [Title.Bishop],
      dateOfDeath: 430,
    },
    hosanna_of_cattaro_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Hosanna of Cattaro',
      titles: [Title.Virgin],
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://nominis.cef.fr/contenus/saint/1193/Saint-Hospice.html
    hospitius_of_nice_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hospitius of Nice',
      titles: [Title.Hermit],
      dateOfDeath: 581,
    },
    hroznata_of_bohemia_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Hroznata',
      titles: [Title.Martyr],
    },
    hubert_of_liege_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hubert',
      titles: [Title.Bishop],
      dateOfDeath: 727,
    },
    hugh_of_lincoln_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hugh of Lincoln',
      titles: [Title.Bishop],
    },
    hungarian_saints_and_blesseds: {
      name: 'Hungarian Saints and Blesseds',
      count: 'many',
    },
    hyacinth_of_poland_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Hyacinth',
      titles: [Title.Priest],
    },
    ignatius_de_azevedo_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Ignatius de Azevedo',
      titles: [Title.Priest, Title.Martyr],
    },
    ignatius_falzon: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Ignatius Falzon',
    },
    ignatius_of_antioch_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ignatius of Antioch',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 115,
    },
    ignatius_of_loyola_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ignatius of Loyola',
      titles: [Title.Priest],
      dateOfDeath: 1556,
    },
    ildephonsus_of_toledo_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ildephonsus of Toledo',
      titles: [Title.Bishop],
    },
    illtud_the_knight_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Illtud',
      titles: [Title.Abbot],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/LessaintsdudiocesedeMende.pdf
    ilpide_of_mende_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ilpide of Mende',
      titles: [Title.Martyr],
      dateOfDeath: { century: 3 },
    },
    immaculate_conception_of_the_blessed_virgin_mary: {
      name: 'The Immaculate Conception of the Blessed Virgin Mary',
    },
    immaculate_heart_of_mary: {
      name: 'The Immaculate Heart of the Blessed Virgin Mary',
    },
    // src: mr_fr_2014_ed2_lyon
    innocent_v_pope: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Innocent V',
      titles: [Title.Pope],
      dateOfBirth: 1224,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '1276-6-22',
    },
    innocent_xi_pope: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Innocent XI',
      titles: [Title.Pope],
    },
    // src: mr_fr_2014_ed2_lyon
    irenaeus_of_lyon_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Irenaeus',
      titles: [Title.Bishop, Title.Martyr, Title.DoctorOfTheChurch],
      dateOfBirth: 130,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 201,
      dateOfDeathIsApproximative: true,
    },
    irene_of_macedonia: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Irene',
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://www.vaticanstate.va/fr/etat-et-gouvernorat/notes-generales/saint-du-jour/3352-24-decembre-sainte-irmine-abbesse.html
    irmina_of_oeren_abbess: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Irmina of Oeren',
      titles: [Title.Abbess],
      dateOfDeath: 710,
      dateOfDeathIsApproximative: true,
    },
    irish_martyrs: {
      name: 'Irish Martyrs',
      count: 'many',
    },
    isaac_jogues_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Isaac Jogues',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1646-10-18',
    },
    isabelle_of_france_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Isabelle of France',
      titles: [Title.Virgin],
      // src: https://diocese92.fr/decouvrir-le-diocese-de-nanterre/les-saints-du-diocese-de-nanterre/
      dateOfDeath: 1270,
    },
    isidore_of_seville_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Isidore',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 636,
    },
    isidore_the_farmer: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Isidore',
    },
    istvan_sandor_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'István Sándor',
      titles: [Title.Religious, Title.Martyr],
    },
    ita_of_killeedy_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ita',
      titles: [Title.Virgin],
    },
    ivan_merz: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Ivan Merz',
    },
    // src: https://nominis.cef.fr/contenus/saint/9279/Saint-Yves-de-Chartres.html
    ivo_of_chartres_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ivo of Chartres',
      titles: [Title.Bishop],
      dateOfDeath: 1116,
    },
    ivo_of_kermartin_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ivo',
      titles: [Title.Priest],
      dateOfDeath: 1303,
    },
    jacinta_marto: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Jacinta Marto',
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/bienheureux-francois-lefranc-et-les-martyrs-de-la-revolution
    // - https://en.wikipedia.org/wiki/Jacques-Fran%C3%A7ois_Lefranc
    jacques_francois_lefranc_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jacques François Lefranc',
      titles: [Title.Martyr],
      dateOfBirth: '1739-03-30',
      dateOfDeath: '1792-09-02',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/juin/
    // - https://www.vatican.va/content/benedict-xvi/fr/homilies/2012/documents/hf_ben-xvi_hom_20121021_canonizzazioni.html
    jacques_berthieu_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Jacques Berthieu',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1838-11-27',
      dateOfDeath: '1896-06-08',
      dateOfBeatification: '1965-10-17',
      dateOfCanonization: '2012-10-21',
    },
    // src: mr_fr_2014_ed2_lyon
    jacques_jules_bonnaud_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jacques Jules Bonnaud',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: 1740,
      dateOfDeath: '1792-09-02',
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saint/11329/Bienheureux-Fran%C3%A7ois-Peltier--Jacques-Ledoyen--Pierre-Tessier.html
    jacques_ledoyen_priest_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jacques Ledoyen',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1760-04-03',
      dateOfDeath: '1794-01-05',
      dateOfBeatification: '1984-02-19',
    },
    james_apostle: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'James',
      titles: [Title.Apostle],
      dateOfDeath: 44,
    },
    // src: mr_fr_2021_ed3
    james_of_lambaesis_deacon: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'James of Lambaesis',
      titles: [Title.Deacon, Title.Martyr],
      dateOfDeath: '259-05-06',
    },
    james_strzemie_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'James Strzemię',
      titles: [Title.Bishop],
    },
    jane_frances_de_chantal_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Jane Frances de Chantal',
      titles: [Title.Religious],
      dateOfDeath: 1641,
    },
    januarius_i_of_benevento_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Januarius',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 305,
    },
    jarlath_of_tuam_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Jarlath',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saints/13017/Bienheureux-Jean-Antoine-Savine.html
    jean_antoine_savine_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jean-Antoine Savine',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1760-06-26',
      dateOfDeath: '1792-09-02',
      dateOfBeatification: '1926-10-17',
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - https://dioceseparis.fr/bienheureux-martyrs-de-septembre.html
    jean_antoine_segonds_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jean-Antoine Segonds',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1792-09-02',
      dateOfBeatification: '1926-10-17',
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saint/5293/Bienheureux-Jean-Baptiste-Turpin-du-Cormier.html
    jean_baptiste_turpin_du_cormier_priest_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jean-Baptiste Turpin du Cormier',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1794-01-21',
      dateOfBeatification: '1955-06-19',
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://en.wikipedia.org/wiki/19_martyrs_of_Algeria
    jean_chevillard_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jean Chevillard',
      titles: [Title.Religious, Title.Martyr],
      dateOfBirth: '1925-08-27',
      dateOfDeath: '1994-12-27',
    },
    // src:
    // - https://diocese64.org/les-saints-du-diocese/
    // - https://diocese64.org/site/wp-content/uploads/2025/06/II.-Le-bienheureux-Jean-de-Mayorga-et-ses-compagnons.pdf
    // - https://www.jesuits.global/fr/saint-blessed/le-bienheureux-juan-de-mayorga/
    jean_de_mayorga_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jean de Mayorga',
      titles: [Title.Religious, Title.Martyr],
      dateOfBirth: 1533,
      dateOfDeath: '1570-07-15',
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/1784/Bienheureux-Martyrs-des-Carmes.html
    jean_francois_bonnel_de_pradal_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jean-François Bonnel de Pradal',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1738-09-05',
      dateOfDeath: '1792-09-03',
      dateOfBeatification: '1926-10-17',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/12392/Bienheureux-Jean-Fran%C3%A7ois-Bousquet.html
    jean_francois_bousquet_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jean-François Bousquet',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1792-09-02',
      dateOfBeatification: '1926-10-17',
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - https://dioceseparis.fr/bienheureux-martyrs-de-septembre.html
    jean_lacan_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jean Lacan',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1792-09-02',
      dateOfBeatification: '1926-10-17',
    },
    // src: mr_fr_2014_ed2_lyon
    jean_louis_bonnard_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Jean-Louis Bonnard',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1852-5-01',
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/1784/Bienheureux-Martyrs-des-Carmes.html
    jean_marie_du_lau_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jean-Marie du Lau',
      titles: [Title.Bishop, Title.Martyr],
      dateOfBirth: '1738-10-30',
      dateOfDeath: '1792-09-02',
      dateOfBeatification: '1926-10-17',
    },
    // src: mr_fr_2014_ed2_lyon
    jean_pierre_neel_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Jean-Pierre Néel',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1862-2-18',
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://en.wikipedia.org/wiki/Holy_September_Martyrs
    jean_robert_queneau_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jean-Robert Queneau',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1758-04-09',
      dateOfDeath: '1792-09-02',
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://en.wikipedia.org/wiki/Th%C3%A9ophane_V%C3%A9nard
    jean_theophane_venard_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Jean Théophane Venard',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1829-11-21',
      dateOfDeath: '1861-02-02',
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://en.wikipedia.org/wiki/Jeanne_Delanoue
    jeanne_delanoue_of_the_cross_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Jeanne Delanoue',
      titles: [Title.Religious],
      dateOfBirth: '1666-06-18',
      dateOfDeath: '1736-08-17',
    },
    // src:
    // - https://albi.catholique.fr/liturgie-art-et-culture/histoire-du-diocese/saints-du-diocese/sainte-emilie-de-villeneuve/
    // - https://www.vatican.va/content/francesco/fr/events/event.dir.html/content/vaticanevents/fr/2015/5/17/canonizzazioni.html
    jeanne_emilie_de_villeneuve_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Jeanne-Émilie de Villeneuve',
      titles: [Title.Virgin],
      dateOfBirth: 1811,
      dateOfDeath: 1854,
      dateOfCanonization: '2015-05-17',
    },
    // The 1998 proper named her Blessed; she was canonized on 11 October 2009.
    // src:
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saint/1756/Sainte-Jeanne-Jugan.html
    jeanne_jugan_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Jeanne Jugan',
      titles: [Title.Virgin],
      dateOfBirth: '1792-10-25',
      dateOfDeath: '1879-08-29',
      dateOfBeatification: '1982-10-03',
      dateOfCanonization: '2009-10-11',
    },
    jerome_de_angelis_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jerome de Angelis',
      titles: [Title.Priest, Title.Martyr],
    },
    jerome_emiliani: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Jerome Emiliani',
      dateOfDeath: 1537,
    },
    jerome_of_stridon_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Jerome',
      titles: [Title.Priest, Title.DoctorOfTheChurch],
      dateOfDeath: 420,
    },
    joachim_father_of_mary: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joachim',
      titles: [Title.ParentsOfTheBlessedVirginMary],
      dateOfDeath: {
        century: 1,
      },
    },
    joachim_he_kaizhi_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joachim He Kaizhi',
      titles: [Title.Martyr],
    },
    joan_of_arc_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joan of Arc',
      titles: [Title.Virgin],
      dateOfDeath: 1431,
    },
    // src:
    // - mr_fr_2009_ed2_paris_creteil_nanterre_saint_denis
    // - https://www.annonciade.info/2013/07/1473/
    // - https://www.vaticanstate.va/en/state-and-government/general-informations/saint-of-the-day/3627-february-4-saint-joan-of-valois.html
    joan_of_france_foundress: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joan of France',
      titles: [Title.Queen],
      dateOfBirth: '1464-04-23',
      dateOfDeath: '1505-02-04',
      dateOfCanonization: '1950-05-28',
    },
    joan_of_portugal_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Joan of Portugal',
      titles: [Title.Virgin],
    },
    joaquina_of_saint_francis_of_assisi_de_vedruna_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joaquina of Saint Francis of Assisi de Vedruna',
      titles: [Title.Religious],
    },
    john_apostle: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John',
      titles: [Title.Apostle, Title.Evangelist],
    },
    john_baptist_de_la_salle_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Baptist de la Salle',
      titles: [Title.Priest],
      dateOfDeath: 1719,
    },
    john_berchmans_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Berchmans',
      titles: [Title.Religious],
      dateOfDeath: 1621,
    },
    john_beyzym_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'John Beyzym',
      titles: [Title.Priest],
    },
    john_bosco_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Bosco',
      titles: [Title.Priest],
      dateOfDeath: 1888,
    },
    john_brenner_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'John Brenner',
      titles: [Title.Priest, Title.Martyr],
    },
    john_cassian_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Cassian',
      titles: [Title.Priest],
    },
    john_chrysostom_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Chrysostom',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 407,
    },
    john_damascene_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Damascene',
      titles: [Title.Priest, Title.DoctorOfTheChurch],
      dateOfDeath: 749,
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-jean-de-brebeuf-et-ses-compagnons-martyrs
    // - https://en.wikipedia.org/wiki/Jean_de_Br%C3%A9beuf
    john_de_brebeuf_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John de Brébeuf',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1593-03-25',
      dateOfDeath: '1649-03-16',
    },
    john_de_britto_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John de Brito',
      titles: [Title.Priest, Title.Martyr],
    },
    john_del_castillo_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Roch González',
      titles: [Title.Priest, Title.Martyr],
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-jean-eudes-pretre
    // - https://en.wikipedia.org/wiki/John_Eudes
    john_eudes_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Eudes',
      titles: [Title.Priest],
      dateOfBirth: '1601-11-14',
      dateOfDeath: '1680-08-19',
    },
    john_fisher_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Fisher',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: '1535-06-22',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - mr_fr_2014_ed2_lyon
    // - https://en.wikipedia.org/wiki/John_Francis_Regis
    john_francis_regis_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Francis Regis',
      titles: [Title.Priest, Title.Missionary],
      dateOfBirth: '1597-01-31',
      dateOfDeath: '1640-12-31',
      dateOfBeatification: '1716-05-18',
      dateOfCanonization: '1737-04-05',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://www.causesanti.va/it/santi-e-beati/jean-gabriel-perboyre.html
    john_gabriel_perboyre_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Gabriel Perboyre',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1802-01-06',
      dateOfDeath: '1840-09-11',
      dateOfBeatification: '1889-11-10',
      dateOfCanonization: '1996-06-02',
    },
    // src: https://www.vatican.va/content/leo-xiv/en/letters/2025/documents/20251101-chirografo-newman-patrono.html
    john_henry_newman_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Henry Newman',
      titles: [Title.Priest, Title.DoctorOfTheChurch],
      dateOfBirth: '1801-02-21',
      dateOfDeath: '1890-08-11',
      dateOfCanonization: '2019-10-13',
    },
    john_i_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John I',
      titles: [Title.Pope, Title.Martyr],
      dateOfDeath: 526,
    },
    john_jones_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Jones',
      titles: [Title.Priest, Title.Martyr],
    },
    john_leonardi_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Leonardi',
      titles: [Title.Priest],
      dateOfDeath: 1609,
    },
    john_lloyd_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Lloyd',
      titles: [Title.Priest, Title.Martyr],
    },
    john_macias_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Macías',
      titles: [Title.Religious],
    },
    john_martin_moye_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'John Martin Moye',
      titles: [Title.Priest],
    },
    // src: mr_fr_2014_ed2_lyon
    john_mary_vianney_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Vianney',
      titles: [Title.Priest],
      dateOfBirth: 1786,
      dateOfDeath: 1859,
    },
    john_nepomucene_neumann_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Neumann',
      titles: [Title.Bishop],
    },
    // src: https://www.liturgie.ch/images/liturgie/praxis/dokumente/pdf/DBK_577.pdf
    john_nepomucene_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Nepomucene',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: 1393,
    },
    john_of_avila_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John of Ávila',
      titles: [Title.Priest, Title.DoctorOfTheChurch],
    },
    john_of_capistrano_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John of Capistrano',
      titles: [Title.Priest],
      dateOfDeath: 1456,
    },
    john_of_dukla_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John of Dukla',
      titles: [Title.Priest],
    },
    john_of_god_duarte_cidade_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John of God',
      titles: [Title.Religious],
      dateOfDeath: 1550,
    },
    john_of_kanty_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John of Kanty',
      titles: [Title.Priest],
      dateOfDeath: 1473,
    },
    john_of_the_cross_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John of the Cross',
      titles: [Title.Priest, Title.DoctorOfTheChurch],
      dateOfDeath: 1591,
    },
    john_of_triora_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John of Triora',
      titles: [Title.Priest, Title.Martyr],
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/0127-Bx-Jean-de-Warneton.docx
    // - https://fr.wikipedia.org/wiki/Jean_Ier_de_Warneton
    john_of_warneton_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'John of Warneton',
      titles: [Title.Bishop],
      dateOfBirth: 1065,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '1130-01-27',
    },
    john_ogilvie_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Ogilvie',
      titles: [Title.Priest, Title.Martyr],
    },
    john_paul_ii_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Paul II',
      titles: [Title.Pope],
      dateOfDeath: 2005,
    },
    john_roberts_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Roberts',
      titles: [Title.Priest, Title.Martyr],
    },
    john_sarkander_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Sarkander',
      titles: [Title.Priest, Title.Martyr],
    },
    john_scheffler_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'John Scheffler',
      titles: [Title.Bishop, Title.Martyr],
    },
    // src:
    // - https://rcdow.org.uk/liturgy/
    // - https://rcdow.org.uk/news/st-john-southworth/
    john_southworth_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John Southworth',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: 1592,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '1654-06-28',
      dateOfBeatification: 1929,
      dateOfCanonization: 1970,
    },
    john_xxiii_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'John XXIII',
      titles: [Title.Pope],
      dateOfDeath: 1963,
    },
    josaphat_kuntsevych_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Josaphat',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 1623,
    },
    jose_maria_de_yermo_y_parres_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'José Maria de Yermo y Parres',
      titles: [Title.Priest],
    },
    josemaria_escriva_de_balaguer_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Josemaría Escrivá de Balaguer',
      titles: [Title.Priest],
    },
    joseph_bilczewski_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joseph Bilczewski',
      titles: [Title.Bishop],
    },
    joseph_de_anchieta_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joseph de Anchieta',
      titles: [Title.Priest],
    },
    joseph_freinademetz_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joseph Freinademetz',
      titles: [Title.Priest],
    },
    // src:
    // - https://albi.catholique.fr/liturgie-art-et-culture/histoire-du-diocese/saints-du-diocese/357291-bienheureux-j-h-chamayou-et-j-l-marcou-la-saintete-du-martyre/
    // - https://www.lasalle.org/en/lasallian-holiness/blessed-brothers-martyrs-of-barcelona/
    joseph_henri_chamayou_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Joseph-Henri Chamayou',
      titles: [Title.Religious, Title.Martyr],
      dateOfBirth: 1884,
      dateOfDeath: '1936-08-18',
      dateOfBeatification: '2007-10-28',
    },
    // src:
    // - https://albi.catholique.fr/liturgie-art-et-culture/histoire-du-diocese/saints-du-diocese/357291-bienheureux-j-h-chamayou-et-j-l-marcou-la-saintete-du-martyre/
    // - https://www.lasalle.org/en/lasallian-holiness/blessed-brothers-martyrs-of-barcelona/
    joseph_louis_marcou_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Joseph-Louis Marcou',
      titles: [Title.Religious, Title.Martyr],
      dateOfBirth: 1881,
      dateOfDeath: '1936-07-22',
      dateOfBeatification: '2007-10-28',
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20041003_cassant_fr.html
    // - https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20041003_cassant_en.html
    joseph_marie_cassant_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Joseph-Marie Cassant',
      titles: [Title.Priest],
      dateOfBirth: '1878-03-06',
      dateOfDeath: '1903-06-17',
      dateOfBeatification: '2004-10-03',
    },
    joseph_of_calasanz_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joseph of Calasanz',
      titles: [Title.Priest],
      dateOfDeath: 1648,
    },
    joseph_sebastian_pelczar_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joseph Sebastian Pelczar',
      titles: [Title.Bishop],
    },
    joseph_spouse_of_mary: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joseph',
      titles: [Title.SpouseOfTheBlessedVirginMary],
    },
    joseph_the_worker: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joseph the Worker',
    },
    joseph_vaz_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joseph Vaz',
      titles: [Title.Priest],
    },
    joseph_yuan_gengyin_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joseph Yuan Gengyin',
      titles: [Title.Priest, Title.Martyr],
    },
    joseph_zhang_dapeng_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Joseph Zhang Dapeng',
      titles: [Title.Martyr],
    },
    josephine_bakhita_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Josephine Bakhita',
      titles: [Title.Virgin],
      dateOfDeath: 1947,
    },
    juan_diego_cuauhtlatoatzin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Juan Diego Cuauhtlatoatzin',
      dateOfDeath: 1548,
    },
    jude_apostle: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Jude',
      titles: [Title.Apostle],
    },
    // src: https://nominis.cef.fr/contenus/saint/392/Saint-Lucien-de-Beauvais.html
    julian_of_beauvais_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Julian of Beauvais',
      titles: [Title.Martyr],
      dateOfDeath: 290,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/242/Sainte-Eulalie.html
    julia_of_merida_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Julia of Merida',
      titles: [Title.Virgin, Title.Martyr],
      dateOfDeath: 304,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://www.newadvent.org/cathen/08556b.htm
    julian_of_antioch_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Julian of Antioch',
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saints/516/Saint-Julien-du-Mans.html
    julian_of_le_mans_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Julian of Le Mans',
      titles: [Title.Bishop],
      dateOfDeath: { century: 4 },
    },
    // src:
    // - https://diocese64.org/les-saints-du-diocese/
    // - https://diocese64.org/site/wp-content/uploads/2025/02/I.-Les-saints-eveques-des-premiers-temps-des-dioceses-de-Bayonne-Lescar-et-Oloron.pdf
    // - https://fr.wikipedia.org/wiki/Julien_de_Lescar
    julian_of_lescar_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Julian of Lescar',
      titles: [Title.Bishop],
    },
    juliana_of_liege_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Juliana of Liège',
      titles: [Title.Virgin],
      dateOfDeath: 1258,
    },
    // src: https://oise.catholique.fr/poles-services/administratif/archives-historiques/4210-temoins-dhier-ayant-marque-notre-diocese/
    julie_billiart_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Julie Billiart',
      titles: [Title.Virgin],
      dateOfDeath: 1816,
    },
    julius_of_caerleon_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Julius',
      titles: [Title.Martyr],
    },
    junipero_serra_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Junípero Serra',
      titles: [Title.Priest],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://catholique65.fr/les-saints-de-nos-vallees/
    justin_of_bigorre_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Justin of Bigorre',
      titles: [Title.Priest],
      dateOfDeath: { century: 4 },
    },
    justin_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Justin',
      titles: [Title.Martyr],
      dateOfDeath: 165,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Justus_and_Pastor
    justus_of_alcala_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Justus of Alcalá',
      titles: [Title.Martyr],
      dateOfDeath: 304,
      dateOfDeathIsApproximative: true,
    },
    // src: mr_fr_2014_ed2_lyon
    justus_of_lyon_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Justus of Lyon',
      titles: [Title.Bishop],
      dateOfBirth: { century: 4 },
      dateOfDeath: 389,
      dateOfDeathIsApproximative: true,
    },
    kateri_tekakwitha_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Kateri Tekakwitha',
      titles: [Title.Virgin],
      dateOfDeath: 1680,
    },
    katharine_drexel_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Katharine Drexel',
      titles: [Title.Virgin],
    },
    kentigern_of_scotland_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Kentigern',
      titles: [Title.Bishop],
    },
    kevin_of_glendalough_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Kevin',
      titles: [Title.Abbot],
    },
    kieran_of_saigir_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Kieran',
      titles: [Title.Bishop],
    },
    kilian_of_wurzburg_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Kilian',
      titles: [Title.Bishop, Title.Martyr],
    },
    kinga_of_poland_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Kinga',
      titles: [Title.Virgin],
    },
    kuriakose_elias_of_the_holy_family_chavara_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Kuriakose Elias of the Holy Family Chavara',
      titles: [Title.Priest],
    },
    ladislas_of_gielniow_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Ladislas of Gielniow',
      titles: [Title.Priest],
    },
    ladislaus_batthyany_strattmann: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Ladislaus Batthyány-Strattmann',
    },
    ladislaus_i_of_hungary: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ladislaus',
    },
    lambert_of_maastricht_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Lambert of Maastricht',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 705,
    },
    landry_of_paris_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Landry of Paris',
      titles: [Title.Bishop],
      dateOfDeath: {
        century: 7,
      },
    },
    laserian_of_leighlin_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Laserian',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-lo-eveque-de-coutances-patron-du-diocese
    // - https://en.wikipedia.org/wiki/Laud_of_Coutances
    laud_of_coutances_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Laud',
      titles: [Title.Bishop],
      dateOfDeath: 566,
    },
    laura_vicuna_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Laura Vicuña',
      titles: [Title.Virgin],
    },
    // src:
    // - https://rcdow.org.uk/liturgy/
    // - https://en.wikipedia.org/wiki/Laurence_of_Canterbury
    laurence_of_canterbury_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Laurence of Canterbury',
      titles: [Title.Bishop],
      dateOfDeath: '619-02-02',
    },
    laurence_otoole_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Laurence O’Toole',
      titles: [Title.Bishop],
    },
    laurence_wang_bing_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Laurence Wang Bing',
      titles: [Title.Martyr],
    },
    lawrence_bai_xiaoman_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Lawrence Bai Xiaoman',
      titles: [Title.Martyr],
    },
    lawrence_of_brindisi_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Lawrence of Brindisi',
      titles: [Title.Priest, Title.DoctorOfTheChurch],
      dateOfDeath: 1619,
    },
    lawrence_of_rome_deacon: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Lawrence',
      titles: [Title.Deacon, Title.Martyr],
      dateOfDeath: 258,
    },
    lawrence_ruiz_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Lawrence Ruiz',
      titles: [Title.Martyr],
      dateOfDeath: 1635,
      dateOfDeathIsApproximative: true,
    },
    lazarus_of_bethany: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Lazarus',
      dateOfDeath: {
        century: 1,
      },
    },
    leander_of_seville_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Leander of Seville',
      titles: [Title.Bishop],
    },
    lelia_of_killeely_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Lelia',
      titles: [Title.Virgin],
    },
    leo_i_the_great_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Leo the Great',
      titles: [Title.Pope, Title.DoctorOfTheChurch],
    },
    leo_ignatius_mangin_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Leo Ignatius Mangin',
      titles: [Title.Priest, Title.Martyr],
    },
    leo_ix_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Leo IX',
      titles: [Title.Pope],
      dateOfDeath: '1054-4-19',
    },
    leoba_of_tauberbischofsheim_abbess: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Leoba',
      titles: [Title.Abbess],
    },
    leodegar_of_autun_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Leodegar',
      titles: [Title.Abbot, Title.Martyr],
      dateOfDeath: {
        or: [679, 680],
      },
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-leon-de-carentan-eveque-et-martyr
    // - https://fr.wikipedia.org/wiki/L%C3%A9on_de_Carentan
    leon_de_carentan_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Leo of Carentan',
      titles: [Title.Bishop, Title.Martyr],
      dateOfBirth: 856,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 890,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - https://diocese64.org/les-saints-du-diocese/
    // - https://diocese64.org/site/wp-content/uploads/2025/02/I.-Les-saints-eveques-des-premiers-temps-des-dioceses-de-Bayonne-Lescar-et-Oloron.pdf
    leon_of_bayonne_bishop_and_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Leo of Bayonne',
      titles: [Title.Bishop, Title.Martyr],
    },
    leonard_of_noblac_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Leonard of Noblac',
      titles: [Title.Hermit],
    },
    leonid_feodorov_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Leonid Feodorov',
      titles: [Title.Priest, Title.Martyr],
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes/
    // - https://en.wikipedia.org/wiki/Leontius_of_Fr%C3%A9jus
    leontius_of_frejus_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Leontius of Fréjus',
      titles: [Title.Bishop],
      dateOfDeath: 443,
      dateOfDeathIsApproximative: true,
    },
    leopold_iii_of_babenberg: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Leopold III of Babenberg',
    },
    leopold_mandic_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Leopold Mandić',
      titles: [Title.Priest],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://web.archive.org/web/20240222103704id_/https://diocese32.org/wp-content/uploads/2023/12/Annuaire-2024.pdf
    leothade_of_auch_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Leothade of Auch',
      titles: [Title.Bishop],
      dateOfDeath: 718,
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://en.wikipedia.org/wiki/Licinius_of_Angers
    licinius_of_angers_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Licinius',
      titles: [Title.Bishop],
      dateOfBirth: 540,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 610,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/7832/Saint-Lizier.html
    lizier_of_couserans_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Lizier of Couserans',
      titles: [Title.Bishop],
      dateOfDeath: { century: 6 },
    },
    // src: mr_fr_2021_ed3
    longinus_of_pomaria_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Longinus of Pomaria',
      titles: [Title.Bishop],
    },
    // src:
    // - https://www.aude.catholique.fr/vivre-sa-foi/les-figures-de-la-misericorde-dans-laude/louis-antoine-ormieres/
    // - https://www.causesanti.va/it/santi-e-beati/luis-antonio-rosa-ormieres.html
    louis_antoine_ormieres_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Louis-Antoine Ormières',
      titles: [Title.Priest],
      dateOfBirth: '1809-07-14',
      dateOfDeath: '1890-01-16',
      dateOfBeatification: '2017-04-22',
    },
    louis_bertrand_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Louis Bertrand',
      titles: [Title.Priest],
    },
    // src:
    // - https://lille.catholique.fr/retour-sur-la-beatification-des-50-martyrs-de-lapostolat/
    // - https://dioceseparis.fr/louis-didion.html
    louis_didion_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Louis Didion',
      titles: [Title.Martyr],
      dateOfBirth: '1917-05-02',
      dateOfDeath: '1945-02-16',
    },
    // src:
    // - https://diocese64.org/site/wp-content/uploads/2025/02/VII.-Le-Bienheureux-Louis-Edouard-Cestac.pdf
    // - https://www.vatican.va/content/francesco/fr/angelus/2015/documents/papa-francesco_angelus_20150531.html
    louis_edouard_cestac_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Louis-Édouard Cestac',
      titles: [Title.Priest],
      dateOfBirth: '1801-01-06',
      dateOfDeath: '1868-03-27',
    },
    louis_flores_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Louis Flores',
      titles: [Title.Priest, Title.Martyr],
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://en.wikipedia.org/wiki/Louis_de_Montfort
    louis_grignion_de_montfort_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Louis Grignion de Montfort',
      titles: [Title.Priest],
      dateOfBirth: '1673-01-31',
      dateOfDeath: '1716-04-28',
    },
    louis_ix_of_france: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Louis',
      titles: [Title.King],
      dateOfDeath: 1270,
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://www.martyrsde1792.com/la-liste-des-victimes.php
    louis_mathieu_lanier_priest_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Louis-Mathieu Lanier',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1753-09-24',
      dateOfDeath: '1792-09-03',
      dateOfBeatification: 1926,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Louis_of_Toulouse
    louis_of_toulouse_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Louis of Toulouse',
      titles: [Title.Bishop],
      dateOfBirth: '1274-02-09',
      dateOfDeath: '1297-08-19',
      dateOfCanonization: '1317-04-07',
    },
    louis_zephirin_moreau_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Louis-Zéphirin Moreau',
      titles: [Title.Bishop],
      dateOfDeath: 1901,
    },
    louise_de_marillac_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Louise de Marillac',
      titles: [Title.Religious],
      dateOfDeath: 1660,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/LessaintsdudiocesedeMende.pdf
    louvent_of_saint_privat_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Louvent of Saint-Privat',
      titles: [Title.Abbot, Title.Martyr],
      dateOfDeath: 584,
    },
    // src: https://nominis.cef.fr/contenus/saint/392/Saint-Lucien-de-Beauvais.html
    lucian_of_beauvais_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Lucian of Beauvais',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 290,
      dateOfDeathIsApproximative: true,
    },
    lucius_of_chur_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Lucius of Chur',
      titles: [Title.Bishop, Title.Martyr],
    },
    lucy_of_syracuse_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Lucy',
      titles: [Title.Virgin, Title.Martyr],
      dateOfDeath: 305,
      dateOfDeathIsApproximative: true,
    },
    lucy_yi_zhenmei_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Lucy Yi Zhenmei',
      titles: [Title.Virgin, Title.Martyr],
    },
    ludan_of_scotland_pilgrim: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ludan',
      titles: [Title.Pilgrim],
      dateOfDeath: '1202-02-12',
    },
    ludger_of_munster_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ludger of Münster',
      titles: [Title.Bishop],
    },
    ludmila_of_bohemia_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ludmila',
      titles: [Title.Martyr],
    },
    luigi_orione_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Luigi Orione',
      titles: [Title.Priest],
    },
    luke_evangelist: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Luke',
      titles: [Title.Evangelist],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Saint-Luperc_d%27Eauze
    luperc_of_eauze_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Luperc of Eauze',
      titles: [Title.Martyr],
      dateOfDeath: 250,
      dateOfDeathIsApproximative: true,
    },
    lydia_of_philippi: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Lydia of Philippi',
    },
    mac_nissi_of_connor_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mac Nissi',
      titles: [Title.Bishop],
    },
    macartan_of_clogher_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Macartan',
      titles: [Title.Bishop],
    },
    madeleine_sophie_barat_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Madeleine Sophie Barat',
      titles: [Title.Virgin],
      dateOfDeath: 1865,
    },
    maelruain_of_tallaght_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Maelruain',
      titles: [Title.Bishop, Title.Abbot],
    },
    mafalda_of_portugal_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Mafalda',
      titles: [Title.Virgin],
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-magloire-moine-a-lile-de-sercq
    // - https://en.wikipedia.org/wiki/Magloire
    maglorius_of_dol_monk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Maglorius',
      titles: [Title.Monk],
      dateOfBirth: 535,
      dateOfBirthIsApproximative: true,
      dateOfDeath: {
        between: [586, 617],
      },
    },
    magnus_erlendsson_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Magnus',
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/12385/Saint-Majan.html
    majan_of_lombez: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Majan of Lombez',
      dateOfDeath: 610,
      dateOfDeathIsApproximative: true,
    },
    malachy_of_armagh_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Malachy',
      titles: [Title.Bishop],
    },
    marcel_callo_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Marcel Callo',
      titles: [Title.Martyr],
    },
    marcelina_darowska_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Marcelina Darowska',
      titles: [Title.Religious],
    },
    // src: mr_fr_2014_ed2_lyon
    marcellin_champagnat_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marcellin Champagnat',
      titles: [Title.Priest],
      dateOfBirth: 1789,
      dateOfDeath: '1840-6-6',
    },
    // src: mr_fr_2021_ed3
    marcellinus_of_carthage_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marcellinus of Carthage',
      titles: [Title.Martyr],
      dateOfDeath: '413-09-13',
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/1009/Saint-Marcellin-d-Embrun.html
    // - https://en.wikipedia.org/wiki/Marcellinus_of_Gaul
    marcellinus_of_embrun_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marcellinus of Embrun',
      titles: [Title.FirstBishop],
      dateOfDeath: 374,
      dateOfDeathIsApproximative: true,
    },
    marcellinus_of_rome_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marcellinus',
      titles: [Title.Martyr],
      dateOfDeath: 304,
    },
    marcellus_of_paris_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marcellus of Paris',
      titles: [Title.Bishop],
      dateOfDeath: {
        century: 5,
      },
    },
    // src: mr_fr_2021_ed3
    marcellus_of_tangier_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marcellus of Tangier',
      titles: [Title.Martyr],
      dateOfDeath: 298,
    },
    // src: mr_fr_2021_ed3
    marciana_of_mauretania_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marciana of Mauretania',
      titles: [Title.Virgin, Title.Martyr],
      dateOfDeath: { century: 4 },
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-marcouf-abbe
    // - https://en.wikipedia.org/wiki/Marculf
    marculf_of_normandy_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marculf',
      titles: [Title.Abbot],
      dateOfBirth: 490,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 558,
      dateOfDeathIsApproximative: true,
    },
    margaret_clitherow_virgin_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Margaret Clitherow',
      titles: [Title.Martyr],
    },
    margaret_mary_alacoque_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Margaret Mary Alacoque',
      titles: [Title.Virgin],
      dateOfDeath: 1690,
    },
    margaret_of_antioch_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Margaret of Antioch',
      titles: [Title.Virgin, Title.Martyr],
    },
    margaret_of_hungary_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Margaret of Hungary',
      titles: [Title.Religious],
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saint/35/Bienheureuse-Marguerite-de-Lorraine.html
    margaret_of_lorraine_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Margaret of Lorraine',
      titles: [Title.Religious],
      dateOfBirth: 1463,
      dateOfDeath: '1521-11-02',
    },
    margaret_of_scotland: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Margaret of Scotland',
      dateOfDeath: 1093,
    },
    margaret_ward_virgin_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Margaret Ward',
      titles: [Title.Martyr],
    },
    marguerite_bourgeoys_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marguerite Bourgeoys',
      titles: [Title.Virgin],
      dateOfDeath: 1700,
    },
    marguerite_dyouville_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marguerite d’Youville',
      titles: [Title.Religious],
      dateOfDeath: 1771,
    },
    maria_goretti_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Maria Goretti',
      titles: [Title.Virgin, Title.Martyr],
      dateOfDeath: 1902,
    },
    maria_guadalupe_garcia_zavala_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'María Guadalupe García Zavala',
      titles: [Title.Virgin],
    },
    maria_micaela_of_the_blessed_sacrament_desmaisieres_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'María Micaela of the Blessed Sacrament Desmaisières',
      titles: [Title.Virgin],
    },
    // src: mr_fr_2021_ed3
    marian_of_lambaesis_lector: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marian of Lambaesis',
      titles: [Title.Lector, Title.Martyr],
      dateOfDeath: '259-05-06',
    },
    mariana_of_jesus_de_paredes_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mariana of Jesus de Paredes',
      titles: [Title.Virgin],
    },
    marianne_cope_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marianne Cope',
      titles: [Title.Virgin],
    },
    marie_anne_blondin_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Marie-Anne Blondin',
      titles: [Title.Virgin],
      dateOfDeath: 1890,
    },
    marie_eugenie_of_jesus_milleret_de_brou_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marie-Eugénie of Jesus Milleret de Brou',
      titles: [Title.Virgin],
      dateOfDeath: 1898,
    },
    // src: https://www.vatican.va/content/francesco/fr/events/event.dir.html/content/vaticanevents/fr/2024/10/20/messa-canonizzazione.html
    marie_leonie_paradis_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marie-Léonie Paradis',
      titles: [Title.Virgin],
      dateOfDeath: 1912,
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/sainte-marie-madeleine-postel-vierge
    // - https://en.wikipedia.org/wiki/Marie-Madeleine_Postel
    marie_madeleine_julie_francoise_catherine_postel_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marie Madeleine Postel',
      titles: [Title.Virgin],
      dateOfBirth: '1756-11-28',
      dateOfDeath: '1846-07-16',
    },
    marie_rose_durocher_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Marie Rose Durocher',
      titles: [Title.Virgin],
      dateOfDeath: 1849,
    },
    mark_evangelist: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mark',
      titles: [Title.Evangelist],
    },
    marko_krizin_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Marko Krizin',
      titles: [Title.Priest, Title.Martyr],
    },
    maron_of_syria_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Maroun',
      titles: [Title.Hermit],
    },
    martha_of_bethany: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Martha',
      dateOfDeath: {
        century: 1,
      },
    },
    // src:
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/bienheureuse-marthe-le-bouteiller-vierge
    // - https://en.wikipedia.org/wiki/Aim%C3%A9e-Ad%C3%A8le_Le_Bouteiller
    marthe_aimee_adele_le_bouteiller_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      dateOfBeatification: '1990-11-04',
      name: 'Martha Aimée-Adèle le Bouteiller',
      titles: [Title.Virgin],
      dateOfBirth: '1816-12-02',
      dateOfDeath: '1883-03-18',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://albi.catholique.fr/liturgie-art-et-culture/histoire-du-diocese/saints-du-diocese/sainte-martiane/
    martiana_of_albi_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Martiana of Albi',
      titles: [Title.Virgin],
    },
    martin_de_porres_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Martin de Porres',
      titles: [Title.Religious],
      dateOfDeath: 1639,
    },
    martin_i_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Martin I',
      titles: [Title.Pope, Title.Martyr],
      dateOfDeath: 656,
    },
    martin_of_braga_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Martin of Braga',
      titles: [Title.Bishop],
    },
    martin_of_tours_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Martin of Tours',
      titles: [Title.Bishop],
      dateOfDeath: 397,
    },
    martin_wu_xuesheng_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Martin Wu Xuesheng',
      titles: [Title.Martyr],
    },
    martyrs_of_the_french_revolution: {
      name: 'Martyrs of the French Revolution',
      titles: [Title.Martyr],
      dateOfDeath: {
        between: ['1792-09-02', '1792-09-03'],
      },
      count: 'many',
    },
    mary_adeodata_pisani_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Mary Adeodata Pisani',
      titles: [Title.Virgin],
    },
    mary_angela_truszkowska_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Mary Angela Truszkowska',
      titles: [Title.Virgin],
    },
    mary_assunta_pallotta_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Mary Assunta Pallotta',
      titles: [Title.Virgin],
    },
    // src:
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/bienheureuse-marie-catherine-de-saint-augustin-vierge
    // - https://en.wikipedia.org/wiki/Catherine_of_St._Augustine
    mary_catherine_of_saint_augustine_catherine_de_simon_de_longpre_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      dateOfBeatification: '1989-04-23',
      name: 'Catherine of Saint Augustine',
      titles: [Title.Virgin],
      dateOfBirth: '1632-05-03',
      dateOfDeath: '1668-05-08',
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://en.wikipedia.org/wiki/Mary_Euphrasia_Pelletier
    mary_euphrasia_pelletier_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mary Euphrasia Pelletier',
      titles: [Title.Religious],
      dateOfBirth: '1796-07-31',
      dateOfDeath: '1868-04-24',
    },
    mary_magdalene: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mary Magdalene',
      dateOfDeath: {
        century: 1,
      },
    },
    mary_magdalene_de_pazzi_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mary Magdalene de’ Pazzi',
      titles: [Title.Virgin],
      dateOfDeath: 1607,
    },
    mary_mother_of_god: {
      name: 'Mary, the Holy Mother of God',
    },
    mary_mother_of_the_church: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Virgin Mary, Mother of the Church',
    },
    mary_of_bethany: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mary',
      dateOfDeath: {
        century: 1,
      },
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes/
    mary_of_clopas_disciple: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mary of Clopas',
    },
    // src:
    // - https://diocese64.org/site/wp-content/uploads/2025/02/VIII.-Sainte-Mariam-de-Jesus-Crucifie.pdf
    // - https://www.vatican.va/content/francesco/fr/events/event.dir.html/content/vaticanevents/fr/2015/5/17/canonizzazioni.html
    mary_of_jesus_crucified_baouardy_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mary of Jesus Crucified Baouardy',
      titles: [Title.Virgin],
      dateOfBirth: '1846-01-05',
      dateOfDeath: '1878-08-26',
    },
    mary_of_jesus_crucified_petkovic_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Mary of Jesus Crucified Petković',
      titles: [Title.Virgin],
    },
    mary_of_jesus_in_the_blessed_sacrament_venegas_de_la_torre_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mary of Jesus in the Blessed Sacrament Venegas de la Torre',
      titles: [Title.Virgin],
    },
    mary_of_jesus_the_good_shepherd_siedliska_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Mary of Jesus the Good Shepherd Siedliska',
      titles: [Title.Virgin],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/juin/
    mary_of_montjournal_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mary of Montjournal',
      titles: [Title.Hermit],
    },
    mary_of_the_cross_mackillop_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mary of the Cross MacKillop',
      titles: [Title.Virgin],
    },
    mary_of_the_incarnation_barbara_acarie_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Mary of the Incarnation Barbara Acarie',
      titles: [Title.Religious],
      dateOfDeath: 1618,
    },
    mary_of_the_incarnation_marie_guyart_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mary of the Incarnation Marie Guyart',
      titles: [Title.Religious],
      dateOfDeath: 1672,
    },
    mary_of_the_providence_eugenie_smet_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Mary of the Providence Eugénie Smet',
      titles: [Title.Virgin],
      dateOfDeath: 1871,
    },
    mary_of_the_sacred_heart_sophie_therese_de_soubiran_la_louviere_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Mary Thérèse de Soubiran La Louvière',
      titles: [Title.Virgin],
      dateOfDeath: 1889,
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes/
    // - https://www.vatican.va/news_services/liturgy/2022/documents/ns_lit_doc_20220515_notificazione_it.html
    mary_rivier_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mary Rivier',
      titles: [Title.Virgin],
      dateOfBirth: '1768-12-19',
      dateOfDeath: '1838-02-03',
      dateOfBeatification: '1982-05-23',
      dateOfCanonization: '2022-05-15',
    },
    mary_soledad_torres_acosta_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mary Soledad Torres y Acosta',
      titles: [Title.Virgin],
    },
    mary_stella_of_the_blessed_sacrament_mardosewicz_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Mary Stella of the Blessed Sacrament Mardosewicz',
      titles: [Title.Virgin, Title.Martyr],
    },
    mary_theresa_chiramel_mankidiyan_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mary Theresa Chiramel Mankidiyan',
      titles: [Title.Virgin],
    },
    mary_theresa_ledochowska_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Mary Theresa Ledóchowska',
      titles: [Title.Virgin],
    },
    mary_ursula_of_jesus_ledochowska_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mary Ursula of Jesus Ledóchowska',
      titles: [Title.Virgin],
    },
    marydolores_rodriguez_sopena_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Mary Dolores Rodríguez Sopeña',
      titles: [Title.Virgin],
    },
    maternus_of_cologne_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Maternus',
      titles: [Title.Bishop],
      dateOfDeath: {
        century: 4,
      },
    },
    matilda_of_ringelheim: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Matilda',
    },
    matthew_apostle: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Matthew',
      titles: [Title.Apostle, Title.Evangelist],
    },
    matthias_apostle: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Matthias',
      titles: [Title.Apostle],
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - mr_fr_2014_ed2_lyon
    // - https://en.wikipedia.org/wiki/Saint_Maurice
    maurice_of_agaunum_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Maurice',
      titles: [Title.Martyr],
      dateOfBirth: { century: 3 },
      dateOfBirthIsApproximative: true,
      dateOfDeath: 287,
      dateOfDeathIsApproximative: true,
    },
    maurice_tornay_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Maurice Tornay',
      titles: [Title.Priest, Title.Martyr],
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://en.wikipedia.org/wiki/Maurilius_of_Angers
    maurilius_of_angers_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Maurilius',
      titles: [Title.Bishop],
      dateOfBirth: 363,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '453-09-13',
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/0505-Saint-Mauront.docx
    // - https://outlook.office365.com/owa/calendar/1f2e166da9174b55a65c9cda84c3c320@lille.catholique.fr/24a55cb359634519af9f314246d73f5314084572960167166925/calendar.ics
    mauront_of_breuil_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mauront of Breuil',
      titles: [Title.Abbot],
      dateOfDeath: { or: [701, 708] },
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://en.wikipedia.org/wiki/Saint_Maurus
    maurus_of_glanfeuil_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Maurus',
      titles: [Title.Abbot],
      dateOfBirth: '512-01-01',
      dateOfDeath: '584-01-15',
    },
    maurus_of_pecs_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Maurus',
      titles: [Title.Bishop],
    },
    // src: https://nominis.cef.fr/contenus/saint/392/Saint-Lucien-de-Beauvais.html
    maximian_of_beauvais_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Maximian of Beauvais',
      titles: [Title.Martyr],
      dateOfDeath: 290,
      dateOfDeathIsApproximative: true,
    },
    maximilian_mary_raymund_kolbe_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Maximilian Mary Kolbe',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: 1941,
    },
    // src: mr_fr_2021_ed3
    maximilian_of_tebessa_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Maximilian of Tebessa',
      titles: [Title.Martyr],
      dateOfDeath: '295-03-12',
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/1694/Saint-Donat.html
    may_of_bodon_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'May of Bodon',
      titles: [Title.Abbot],
      dateOfDeath: 550,
      dateOfDeathIsApproximative: true,
    },
    // src: https://nominis.cef.fr/contenus/saint/1293/Saint-M%C3%A9dard-de-Noyon.html
    medard_of_noyon_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Medard of Noyon',
      titles: [Title.Bishop],
      dateOfDeath: 560,
    },
    mederic_of_autun_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mederic',
      titles: [Title.Bishop],
      dateOfDeath: {
        century: 7,
      },
    },
    meinrad_of_einsiedeln_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Meinrad of Einsiedeln',
      titles: [Title.Martyr],
    },
    mel_of_ardagh_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mel',
      titles: [Title.Bishop],
    },
    melchior_grodziecki_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Melchior Grodziecki',
      titles: [Title.Priest, Title.Martyr],
    },
    // src:
    // - https://rcdow.org.uk/liturgy/
    // - https://www.newadvent.org/cathen/10168b.htm
    mellitus_of_canterbury_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mellitus of Canterbury',
      titles: [Title.Bishop],
      dateOfDeath: '624-04-24',
    },
    methodius_michael_of_thessaloniki_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Methodius',
      titles: [Title.Bishop],
      dateOfDeath: '885-04-06',
    },
    michael_archangel: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Michael',
      titles: [Title.Archangel],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese64.org/site/wp-content/uploads/2025/02/VI.-Saint-Michel-Garicoits.pdf
    // - https://www.causesanti.va/it/santi-e-beati/michele-garicoits.html
    michael_garicoits_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Michael Garicoïts',
      titles: [Title.Priest],
      dateOfBirth: '1797-04-15',
      dateOfDeath: '1863-05-14',
    },
    michael_kozal_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Michael Kozal',
      titles: [Title.Bishop, Title.Martyr],
    },
    miguel_agustin_pro_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Miguel Agustin Pro',
      titles: [Title.Priest, Title.Martyr],
    },
    miguel_febres_cordero_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Miguel Febres Cordero',
      titles: [Title.Religious],
    },
    // src: mr_fr_2021_ed3
    miltiades_i_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Miltiades',
      titles: [Title.Pope],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://catholique65.fr/les-saints-de-nos-vallees/
    misselin_of_tarbes_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Misselin of Tarbes',
      titles: [Title.Priest],
      dateOfDeath: { century: 5 },
    },
    modestus_andlauer_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Modestus Andlauer',
      titles: [Title.Martyr],
      dateOfDeath: '1900-6-19',
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/1016-Saint-Momelin.docx
    // - https://fr.wikipedia.org/wiki/Mommelin_de_Noyon
    momelin_of_noyon_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Momelin of Noyon',
      titles: [Title.Bishop],
      dateOfDeath: 686,
      dateOfDeathIsApproximative: true,
    },
    monica_of_hippo: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Monica',
      dateOfDeath: 387,
    },
    moninne_of_killeavy_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Moninne',
      titles: [Title.Virgin],
    },
    morand_of_cluny_monk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Morand',
      titles: [Title.Monk],
      dateOfDeath: '1115-6-3',
      dateOfDeathIsApproximative: true,
    },
    most_holy_body_and_blood_of_christ: {
      name: 'The Most Holy Body and Blood of Christ',
    },
    most_holy_name_of_jesus: {
      name: 'Most Holy Name of Jesus',
    },
    most_holy_name_of_mary: {
      name: 'Most Holy Name of Mary',
    },
    most_holy_trinity: {
      name: 'The Most Holy Trinity',
    },
    most_sacred_heart_of_jesus: {
      name: 'The Most Sacred Heart of Jesus',
    },
    munchin_of_limerick_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Munchin',
      titles: [Title.Bishop],
    },
    muredach_of_killala_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Muredach',
      titles: [Title.Bishop],
    },
    mutien_marie_wiaux_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Mutien-Marie Wiaux',
      titles: [Title.Religious],
      dateOfDeath: 1917,
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - https://nominis.cef.fr/contenus/saint/9168/Saint-Namphase.html
    namphaise_of_cahors_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Namphaise of Cahors',
      titles: [Title.Hermit],
      dateOfDeath: 800,
      dateOfDeathIsApproximative: true,
    },
    // src: National Proper for Ireland (Prot. N. 816/07/L, 10 July 2007), https://www.catholicbishops.ie/wp-content/uploads/2024/09/National-Proper-for-Ireland-web.pdf#page=34
    nathy_of_achonry_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Nathy',
      titles: [Title.Bishop],
    },
    nativity_of_john_the_baptist: {
      name: 'The Nativity of Saint John the Baptist',
    },
    nativity_of_the_blessed_virgin_mary: {
      name: 'The Nativity of the Blessed Virgin Mary',
    },
    nativity_of_the_lord: {
      name: 'The Nativity of the Lord',
    },
    nazaria_ignacia_of_saint_teresa_of_jesus_march_mesa_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Nazaria Ignacia of Saint Teresa of Jesus March Mesa',
      titles: [Title.Virgin],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/1582/Saints-Nazaire-et-Celse.html
    nazarius_of_milan_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Nazarius of Milan',
      titles: [Title.Martyr],
    },
    // src: mr_fr_2021_ed3
    nemesianus_of_thubunae_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Nemesianus of Thubunae',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: { between: [258, 259] },
    },
    nereus_of_terracina_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Nereus',
      titles: [Title.Martyr],
      dateOfDeath: 304,
      dateOfDeathIsApproximative: true,
    },
    nicholas_barre_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Nicholas Barré',
      titles: [Title.Priest],
      dateOfDeath: '1686-5-31',
    },
    // src: mr_fr_2021_ed3
    nicholas_of_flue_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Nicholas of Flüe',
      titles: [Title.Hermit],
      dateOfBirth: 1417,
      dateOfDeath: 1487,
    },
    nicholas_of_myra_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Nicholas',
      titles: [Title.Bishop],
      dateOfDeath: 350,
      dateOfDeathIsApproximative: true,
    },
    nicholas_steno_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Nicholas Steno',
      titles: [Title.Bishop],
    },
    nicholas_tavelic_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Nicholas Tavelić',
      titles: [Title.Priest, Title.Martyr],
    },
    ninian_of_whithorn_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ninian',
      titles: [Title.Bishop],
    },
    // src: mr_fr_2014_ed2_lyon
    nicetius_of_lyon_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Nicetius',
      titles: [Title.Bishop],
      dateOfDeath: '573-4-2',
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://en.wikipedia.org/wiki/No%C3%ABl_Pinot
    noel_pinot_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Noël Pinot',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1747-12-19',
      dateOfDeath: '1794-02-21',
    },
    norbert_of_xanten_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Norbert',
      titles: [Title.Bishop],
      dateOfDeath: 1134,
    },
    nuno_of_saint_mary_pereira_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Nuno of Saint Mary Pereira',
      titles: [Title.Religious],
    },
    nykyta_budka_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Nykyta Budka',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 1949,
    },
    odile_of_alsace_abbess: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Odile of Alsace',
      titles: [Title.Abbess],
      dateOfDeath: 720,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/janvier/
    odilo_of_cluny_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Odilo of Cluny',
      titles: [Title.Abbot],
      dateOfBirth: 962,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '1049-01-01',
    },
    odoric_of_pordenone_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Odoric of Pordenone',
      titles: [Title.Priest],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/novembre/
    odo_of_cluny_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Odo of Cluny',
      titles: [Title.Abbot],
      dateOfBirth: 880,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '942-11-18',
    },
    olaf_ii_of_norway_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Olaf II',
      titles: [Title.Martyr],
    },
    oleksiy_zarytskyi_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Oleksiy Zarytskyi',
      titles: [Title.Priest, Title.Martyr],
    },
    olga_of_kiev: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Olga',
    },
    // src:
    // - National Proper for Ireland (Prot. N. 816/07/L, 10 July 2007), p. 31, https://www.catholicbishops.ie/wp-content/uploads/2024/09/National-Proper-for-Ireland-web.pdf#page=32
    // - Canonization homily of Paul VI, 12 October 1975, https://www.vatican.va/content/paul-vi/en/homilies/1975/documents/hf_p-vi_hom_19751012.html
    oliver_plunket_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Oliver Plunkett',
      titles: [Title.Bishop, Title.Martyr],
    },
    // src: mr_fr_2021_ed3
    optatus_of_milevis_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Optatus of Milevis',
      titles: [Title.Bishop],
      dateOfDeath: { century: 4 },
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://catholique65.fr/les-saints-de-nos-vallees/
    orens_of_auch_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Orens of Auch',
      titles: [Title.Bishop],
      dateOfBirth: { century: 4 },
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-ortaire-abbe
    // - https://fr.wikipedia.org/wiki/Ortaire_de_Landelles
    ortaire_of_landelles_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ortaire',
      titles: [Title.Abbot],
      dateOfBirth: 482,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '580-04-15',
    },
    otteran_of_iona_monk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Otteran',
      titles: [Title.Monk],
    },
    otto_of_bamberg_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Otto of Bamberg',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocesedetours.catholique.fr/diocese/son-histoire/saint-ours/
    ours_of_cahors_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ours of Cahors',
      titles: [Title.Abbot],
      dateOfDeath: { between: [484, 510] },
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://web.cathol.lu/1/paroisses/par-letzebuerg-notre-dame/cathedrale/la-consolatrice-des-affliges-die-trosterin-der-betrubten/our-lady-comforter-of-the-afflicted
    our_lady_comforter_of_the_afflicted: {
      name: 'Our Lady, Comforter of the Afflicted',
    },
    our_lady_help_of_christians: {
      name: 'Our Lady, Help of Christians',
    },
    our_lady_mediatrix_of_all_grace: {
      name: 'Our Lady, Mediatrix of All Grace',
    },
    our_lady_mother_of_christian_unity: {
      name: 'Our Lady, Mother of Christian Unity',
    },
    our_lady_mother_of_divine_providence: {
      name: 'Our Lady, Mother of Divine Providence',
    },
    our_lady_of_angels: {
      name: 'Our Lady of Angels',
    },
    // src: mr_fr_2021_ed3
    our_lady_of_africa: {
      name: 'Our Lady of Africa',
    },
    our_lady_of_aparecida: {
      name: 'Our Lady of Aparecida',
    },
    our_lady_of_bethlehem: {
      name: 'Our Lady of Bethlehem',
    },
    // src:
    // - mr_fr_2009_ed2_paris_creteil_nanterre_saint_denis
    // - https://enpelerinage.diocese92.fr/notre-dame-de-boulogne/
    our_lady_of_boulogne: {
      name: 'Our Lady of Boulogne',
    },
    // src: mr_fr_2021_ed3
    our_lady_of_carthage: {
      name: 'Our Lady of Carthage',
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://rodez.catholique.fr/blog-du-synode/150-ans-du-couronnement-de-la-statue-de-ceignac-et-fete-des-vierges-couronnees-de
    our_lady_of_ceignac: {
      name: 'Our Lady of Ceignac',
    },
    our_lady_of_china: {
      name: 'Our Lady of China',
    },
    our_lady_of_czestochowa: {
      name: 'Our Lady of Częstochowa',
    },
    our_lady_of_fatima: {
      name: 'Our Lady of Fatima',
    },
    // src: mr_fr_2014_ed2_lyon
    our_lady_of_fourviere: {
      name: 'Our Lady of Fourvière',
    },
    our_lady_of_good_counsel: {
      name: 'Our Lady of Good Counsel',
    },
    // src:
    // - mr_fr_2009_ed2_paris_creteil_nanterre_saint_denis
    // - https://enpelerinage.diocese92.fr/notre-dame-de-bonne-delivrance/
    our_lady_of_good_deliverance: {
      name: 'Our Lady of Good Deliverance',
    },
    our_lady_of_guadalupe: {
      name: 'Our Lady of Guadalupe',
    },
    our_lady_of_hungary: {
      name: 'Our Lady of Hungary',
    },
    our_lady_of_itati: {
      name: 'Our Lady of Itatí',
    },
    our_lady_of_knock: {
      name: 'Our Lady of Knock',
    },
    our_lady_of_lanka: {
      name: 'Our Lady of Lanka',
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/13015/Notre-Dame-du-Laus.html
    our_lady_of_laus: {
      name: 'Our Lady of Laus',
    },
    our_lady_of_lebanon: {
      name: 'Our Lady of Lebanon',
    },
    our_lady_of_loreto: {
      name: 'Our Lady of Loreto',
    },
    our_lady_of_lourdes: {
      name: 'Our Lady of Lourdes',
    },
    our_lady_of_lujan: {
      name: 'Our Lady of Luján',
    },
    our_lady_of_madhu: {
      name: 'Our Lady of Madhu',
    },
    our_lady_of_marija_bistrica: {
      name: 'Our Lady of Marija Bistrica',
    },
    our_lady_of_mercy: {
      name: 'Our Lady of Mercy',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/mai/
    our_lady_of_miracles_of_mauriac: {
      name: 'Our Lady of Miracles of Mauriac',
    },
    our_lady_of_mount_carmel: {
      name: 'Our Lady of Mount Carmel',
    },
    our_lady_of_perpetual_help: {
      name: 'Our Lady of Perpetual Help',
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/notre-dame-de-pontmain/
    // - https://en.wikipedia.org/wiki/Our_Lady_of_Pontmain
    our_lady_of_pontmain: {
      name: 'Our Lady of Pontmain',
    },
    our_lady_of_sorrows: {
      name: 'Our Lady of Sorrows',
    },
    our_lady_of_the_discovery_of_the_hidden_christians: {
      name: 'Our Lady of the Discovery of the Hidden Christians',
    },
    // src: https://lille.catholique.fr/app/uploads/2026/01/0908-ND-des-Dunes.docx
    our_lady_of_the_dunes: {
      name: 'Our Lady of the Dunes',
    },
    our_lady_of_the_gate_of_dawn: {
      name: 'Our Lady of the Gate of Dawn',
    },
    our_lady_of_the_miraculous_medal: {
      name: 'Our Lady of the Miraculous Medal',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/aout/
    our_lady_of_the_olives: {
      name: 'Our Lady of the Olives',
    },
    our_lady_of_the_pillar: {
      name: 'Our Lady of the Pillar',
    },
    our_lady_of_the_rosary: {
      name: 'Our Lady of the Rosary',
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/1000-ND-de-la-Treille.docx
    // - https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Notre-Dame-de-la-Treille
    our_lady_of_the_treille: {
      name: 'Our Lady of the Treille',
    },
    our_lady_of_the_valley: {
      name: 'Our Lady of the Valley',
    },
    our_lady_of_vladimir: {
      name: 'Our Lady of Vladimir',
    },
    our_lady_of_walsingham: {
      name: 'Our Lady of Walsingham',
    },
    our_lady_queen_of_peace: {
      name: 'Our Lady of Peace',
    },
    our_lady_queen_of_poland: {
      name: 'Our Lady',
      titles: [Title.QueenOfPoland],
    },
    our_lady_refuge_of_sinners: {
      name: 'Our Lady, Refuge of Sinners',
    },
    our_lord_jesus_christ_king_of_the_universe: {
      name: 'Our Lord Jesus Christ, King of the Universe',
      titles: [],
    },
    our_lord_jesus_christ_senor_jesus_nazareno: {
      name: 'Our Lord Jesus Christ, Señor Jesus Nazareno',
    },
    our_lord_jesus_christ_the_eternal_high_priest: {
      name: 'Our Lord Jesus Christ, the Eternal High Priest',
    },
    our_lord_of_miracles: {
      name: 'Our Lord of Miracles',
    },
    palm_sunday_of_the_passion_of_the_lord: {
      name: 'Palm Sunday of the Passion of the Lord',
    },
    pancras_of_rome_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Pancras',
      titles: [Title.Martyr],
      dateOfDeath: 304,
      dateOfDeathIsApproximative: true,
    },
    pantaleon_of_nicomedia_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Pantaleon of Nicomedia',
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/181/Saint-Papoul.html
    papoul_of_lauragais_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Papoul of Lauragais',
      titles: [Title.Priest, Title.Martyr],
    },
    paschal_baylon_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paschal Baylón',
      titles: [Title.Religious],
    },
    passion_of_saint_john_the_baptist: {
      name: 'Passion of Saint John the Baptist',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Justus_and_Pastor
    pastor_of_alcala_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Pastor of Alcalá',
      titles: [Title.Martyr],
      dateOfDeath: 304,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-pair-eveque-davranches-et-saint-scubillion-abbe
    // - https://fr.wikipedia.org/wiki/Paterne_d%27Avranches
    paternus_of_avranches_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paternus',
      titles: [Title.Bishop],
      dateOfBirth: 480,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 565,
      dateOfDeathIsApproximative: true,
    },
    patrick_of_ireland_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Patrick',
      titles: [Title.Bishop],
      dateOfDeath: 461,
    },
    paul_apostle: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paul',
      titles: [Title.Apostle],
    },
    paul_chen_changpin_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paul Chen Changpin',
      titles: [Title.Martyr],
    },
    paul_chong_ha_sang_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paul Chŏng Ha-sang',
      titles: [Title.Martyr],
      dateOfDeath: {
        between: [1745, 1862],
      },
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/0720-Bx-Paul-Denn-et-Remy-Isore.docx
    // - https://www.jesuits.global/fr/saint-blessed/saint-paul-denn/
    paul_denn_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paul Denn',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1847-04-01',
      dateOfDeath: '1900-07-20',
    },
    paul_liu_hanzuo_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paul Liu Hanzuo',
      titles: [Title.Priest, Title.Martyr],
    },
    paul_miki_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paul Miki',
      titles: [Title.Martyr],
      dateOfDeath: 1597,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Paul_of_Narbonne
    paul_of_narbonne_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paul of Narbonne',
      titles: [Title.Bishop],
      dateOfDeath: { century: 3 },
    },
    paul_of_the_cross_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paul of the Cross',
      titles: [Title.Priest],
      dateOfDeath: 1776,
    },
    paul_of_thebes_hermit: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Paul of Thebes',
      titles: [Title.Hermit],
    },
    paul_vi_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paul VI',
      titles: [Title.Pope],
    },
    paulina_of_the_agonizing_heart_of_jesus_visintainer_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paulina of the Agonizing Heart of Jesus Visintainer',
      titles: [Title.Virgin],
    },
    paulinus_of_nola_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paulinus of Nola',
      titles: [Title.Bishop],
      dateOfDeath: 431,
    },
    paulinus_of_trier_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paulinus of Trier',
      titles: [Title.Bishop],
    },
    paulinus_of_york_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Paulinus of York',
      titles: [Title.Bishop],
    },
    pavel_peter_gojdic_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Pavel Peter Gojdič',
      titles: [Title.Bishop, Title.Martyr],
    },
    pedro_calungsod_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Pedro Calungsod',
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/10672/Saint-Pelade.html
    peladius_of_embrun_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peladius of Embrun',
      titles: [Title.Bishop],
      dateOfDeath: 538,
      dateOfDeathIsApproximative: true,
    },
    pelagius_of_cordoba_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Pelagius of Córdoba',
      titles: [Title.Martyr],
    },
    pentecost_sunday: {
      name: 'Pentecost Sunday',
    },
    perpetua_of_carthage_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Perpetua',
      titles: [Title.Martyr],
      dateOfDeath: 203,
    },
    // src:
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/bienheureux-pierre-adrien-toulorge-martyr
    // - https://en.wikipedia.org/wiki/Pierre-Adrien_Toulorge
    peter_adrian_toulorge_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      dateOfBeatification: '2012-04-29',
      name: 'Pierre-Adrien Toulorge',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1757-05-04',
      dateOfDeath: '1793-10-13',
    },
    peter_apostle: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter',
      titles: [Title.Apostle],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes-uzes-et-ales/
    // - https://www.nimes-catholique.fr/wp-content/uploads/2026/01/2026.01.feuille.paroissiale.pdf
    // - https://nominis.cef.fr/contenus/saint/5200/Bienheureux-Pierre-de-Castelnau.html
    peter_of_castelnau_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Peter of Castelnau',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1208-01-15',
    },
    peter_baptist_blasquez_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter Baptist Blásquez',
      titles: [Title.Martyr],
    },
    peter_canisius_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter Canisius',
      titles: [Title.Priest, Title.DoctorOfTheChurch],
      dateOfDeath: '1597-12-21',
    },
    peter_chanel_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter Chanel',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: 1841,
    },
    peter_chrysologus_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter Chrysologus',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 451,
    },
    peter_claver_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter Claver',
      titles: [Title.Priest],
      dateOfDeath: 1654,
    },
    peter_damian_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter Damian',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 1072,
    },
    peter_de_zuniga_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Peter de Zúñiga',
      titles: [Title.Priest, Title.Martyr],
    },
    // src:
    // - mr_fr_2021_ed3
    // - mr_fr_2022_ed3_angers
    // - mr_fr_2014_ed2_lyon
    // - https://en.wikipedia.org/wiki/Peter_Julian_Eymard
    peter_julian_eymard_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter Julian Eymard',
      titles: [Title.Priest],
      dateOfBirth: '1811-02-04',
      dateOfDeath: '1868-08-01',
    },
    peter_kibe_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Peter Kibe',
      titles: [Title.Priest, Title.Martyr],
    },
    peter_liu_wenyuan_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter Liu Wenyuan',
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Peter_Nolasco
    peter_nolasco_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter Nolasco',
      titles: [Title.Religious],
      dateOfBirth: 1189,
      dateOfDeath: '1256-05-06',
      dateOfCanonization: '1628-09-30',
    },
    peter_of_alcantara_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter of Alcántara',
      titles: [Title.Priest],
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes-uzes-et-ales/
    // - https://en.wikipedia.org/wiki/Peter_of_Luxembourg
    peter_of_luxembourg_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Peter of Luxembourg',
      titles: [Title.Bishop],
      dateOfBirth: '1369-07-19',
      dateOfDeath: '1387-07-02',
    },
    peter_sanz_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter Sanz',
      titles: [Title.Bishop, Title.Martyr],
    },
    peter_the_exorcist_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter',
      titles: [Title.Martyr],
      dateOfDeath: 304,
    },
    peter_to_rot_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Peter To Rot',
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/407/Saint-Pierre-Orseolo.html
    // - https://www.newadvent.org/cathen/11776a.htm
    peter_urseolus_monk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter Urseolus',
      titles: [Title.Monk],
      dateOfDeath: 987,
    },
    peter_wu_guosheng_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Peter Wu Guosheng',
      titles: [Title.Martyr],
    },
    philip_apostle: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Philip',
      titles: [Title.Apostle],
    },
    philip_evans_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Philip Evans',
      titles: [Title.Priest, Title.Martyr],
    },
    // src:
    // - https://www.abdiocese.org.uk/diocese/arundel-cathedral
    // - https://en.wikipedia.org/wiki/Philip_Howard,_13th_Earl_of_Arundel
    philip_howard_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Philip Howard',
      titles: [Title.Martyr],
      dateOfBirth: '1557-06-28',
      dateOfDeath: '1595-10-19',
      dateOfBeatification: '1929-12-15',
      dateOfCanonization: '1970-10-25',
    },
    philip_neri_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Philip Neri',
      titles: [Title.Priest],
      dateOfDeath: 1595,
    },
    philip_of_jesus_de_las_casas_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Philip of Jesus de las Casas',
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese47.fr/Saint-Phebade5/
    phoebadius_of_agen_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Phoebadius of Agen',
      titles: [Title.Bishop],
    },
    // src: mr_fr_2021_ed3
    pierre_claverie_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Pierre Claverie',
      titles: [Title.Bishop, Title.Martyr],
      dateOfBirth: '1938-05-08',
      dateOfDeath: 1996,
    },
    // src:
    // - https://albi.catholique.fr/liturgie-art-et-culture/histoire-du-diocese/saints-du-diocese/bienheureux-pierre-francois-jamet/
    // - https://www.vatican.va/content/john-paul-ii/fr/homilies/1987/documents/hf_jp-ii_hom_19870510_rito-beatificazione.html
    pierre_francois_jamet_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Pierre-François Jamet',
      titles: [Title.Priest],
      dateOfBirth: 1762,
      dateOfDeath: '1845-01-12',
      dateOfBeatification: '1987-05-10',
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - https://dioceseparis.fr/bienheureux-martyrs-de-septembre.html
    pierre_jean_garrigues_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Pierre-Jean Garrigues',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1792-09-02',
      dateOfBeatification: '1926-10-17',
    },
    pirmin_of_hornbach_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Pirmin',
      titles: [Title.Abbot],
      dateOfDeath: '753-11-3',
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/1003-Saint-Piat.docx
    // - https://fr.wikipedia.org/wiki/Piat_de_Seclin
    piatus_of_seclin_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Piatus of Seclin',
      titles: [Title.Missionary, Title.Martyr],
      dateOfDeath: { century: 3 },
    },
    pius_francesco_forgione_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Pius of Pietrelcina',
      titles: [Title.Priest],
      dateOfDeath: 1968,
    },
    pius_ix_pope: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Pius IX',
      titles: [Title.Pope],
    },
    pius_v_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Pius V',
      titles: [Title.Pope],
      dateOfDeath: 1572,
    },
    pius_x_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Pius X',
      titles: [Title.Pope],
      dateOfDeath: 1914,
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/bienheureuse-placide-viel-vierge
    // - https://en.wikipedia.org/wiki/Placide_Viel
    placide_eulalie_victoire_jacqueline_viel_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Placide Viel',
      titles: [Title.Virgin],
      dateOfBirth: '1815-09-26',
      dateOfDeath: '1877-03-04',
    },
    polycarp_of_smyrna_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Polycarp',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 167,
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://nominis.cef.fr/contenus/saint/6956/Saint-Ponce-%28Pons--Pontius%29.html
    pontius_of_cimiez_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Pontius of Cimiez',
      titles: [Title.Martyr],
      dateOfDeath: 257,
    },
    pontian_i_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Pontian',
      titles: [Title.Pope, Title.Martyr],
      dateOfDeath: 235,
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes-uzes-et-ales/
    pons_of_villeneuve_les_avignon_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Pons of Villeneuve-lès-Avignon',
      titles: [Title.Abbot],
      dateOfDeath: 1087,
    },
    pothinus_of_lyon_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Pothinus',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 177,
    },
    // src: mr_fr_2021_ed3
    possidius_of_calama_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Possidius of Calama',
      titles: [Title.Bishop],
    },
    presentation_of_the_blessed_virgin_mary: {
      name: 'The Presentation of the Blessed Virgin Mary',
    },
    presentation_of_the_lord: {
      name: 'The Presentation of the Lord',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/LessaintsdudiocesedeMende.pdf
    privat_of_mende_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Privatus of Mende',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 258,
      dateOfDeathIsApproximative: true,
    },
    procopius_of_sazava_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Procopius of Sázava',
      titles: [Title.Abbot],
    },
    publius_of_malta_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Publius',
      titles: [Title.Bishop],
    },
    queenship_of_the_blessed_virgin_mary: {
      name: 'The Queenship of the Blessed Virgin Mary',
    },
    // src: mr_fr_2021_ed3
    quodvultdeus_of_carthage_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Quodvultdeus of Carthage',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/9132/Saint-Quintien.html
    quintien_of_rodez_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Quintien of Rodez',
      titles: [Title.Bishop],
      dateOfDeath: { or: [525, 526] },
    },
    quirinus_of_sescia_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Quirinus of Sescia',
      titles: [Title.Bishop, Title.Martyr],
    },
    rabanus_maurus_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Rabanus Maurus',
      titles: [Title.Bishop],
    },
    radim_of_gniezno_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Radim',
      titles: [Title.Bishop],
    },
    rafqa_pietra_choboq_ar_rayes_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Rafqa Pietra Choboq Ar-Rayès',
      titles: [Title.Virgin],
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saint/12153/Bienheureux-Raoul-de-la-Futaie.html
    raoul_de_la_futaie_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Raoul de la Futaie',
      titles: [Title.Priest, Title.Hermit],
      dateOfDeath: '1129-08-16',
    },
    raphael_archangel: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Raphael',
      titles: [Title.Archangel],
    },
    raphael_chylinski_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Raphael Chyliński',
      titles: [Title.Priest],
    },
    raphael_guizar_y_valencia_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Raphael Guízar y Valencia',
      titles: [Title.Bishop],
    },
    raphael_of_saint_joseph_kalinowski_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Raphael of Saint Joseph Kalinowski',
      titles: [Title.Priest],
    },
    // src:
    // - https://albi.catholique.fr/notre-diocese/contacts/chancellerie-officialite/381784-decret-du-17-avril-2026-decret-episcopal-liturgie-raymond-cayre/
    // - https://dioceseparis.fr/pere-raymond-cayre
    // - https://www.vatican.va/content/leo-xiv/fr/angelus/2025/documents/20251214-angelus.html
    raymond_cayre_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Raymond Cayré',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1915-12-23',
      dateOfDeath: { between: ['1944-10-22', '1944-10-24'] },
      dateOfBeatification: '2025-12-13',
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/7138/Bienheureux-Raymond-Scriptor.html
    // Raymond Scriptor, Raymond de Costiran and Raymond Costeran are historical variants of the name.
    raymond_costeran_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Raymond Escrivan',
      titles: [Title.Martyr],
      dateOfDeath: '1242-05-29',
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://ariege-catholique.fr/event/fete-de-saint-raymond-de-durban/
    raymond_of_barbastro_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Raymond of Barbastro',
      titles: [Title.Bishop],
      dateOfBirth: 1065,
      dateOfDeath: '1126-06-21',
      dateOfCanonization: 1136,
    },
    raymond_of_penyafort_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Raymond of Penyafort',
      titles: [Title.Priest],
      dateOfDeath: 1275,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Raymond_of_Toulouse_(saint)
    raymond_gayrard_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Raymond Gayrard',
      titles: [Title.Religious],
      dateOfDeath: '1118-07-03',
    },
    // src: https://nominis.cef.fr/contenus/saint/6376/Saint-Rieul.html
    regulus_of_senlis_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Regulus of Senlis',
      titles: [Title.Bishop],
      dateOfDeath: { century: 4 },
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes-uzes-et-ales/
    // - https://en.wikipedia.org/wiki/Reginald_of_Orleans
    reginald_of_orleans_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Reginald of Orléans',
      titles: [Title.Priest, Title.Religious],
      dateOfDeath: 1220,
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/559/Saints-Tigris-et-Rem%C3%A8ze.html
    remigius_of_gap_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Remigius of Gap',
      titles: [Title.Bishop],
    },
    remigius_of_reims_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Remigius',
      titles: [Title.Bishop],
      dateOfDeath: 530,
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/0720-Bx-Paul-Denn-et-Remy-Isore.docx
    // - https://fr.wikipedia.org/wiki/R%C3%A9my_Isor%C3%A9
    remy_isore_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Rémy Isoré',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1852-01-22',
      dateOfDeath: '1900-06-19',
    },
    // src:
    // - mr_fr_2022_ed3_angers
    // - https://en.wikipedia.org/wiki/Ren%C3%A9_Goupil
    rene_goupil_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'René Goupil',
      titles: [Title.Religious, Title.Martyr],
      dateOfBirth: '1608-05-15',
      dateOfDeath: '1642-09-29',
    },
    richard_gwyn_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Richard Gwyn',
      titles: [Title.Martyr],
    },
    richard_of_chichester_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Richard of Chichester',
      titles: [Title.Bishop],
    },
    richardis_of_swabia_empress: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Richardis',
      titles: [Title.Empress],
      dateOfDeath: {
        or: [894, 896],
      },
    },
    rita_of_cascia_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Rita of Cascia',
      titles: [Title.Religious],
      dateOfDeath: 1456,
    },
    robert_bellarmine_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Robert Bellarmine',
      titles: [Title.Bishop, Title.DoctorOfTheChurch],
      dateOfDeath: 1621,
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saint/699/Bienheureux-Robert-d-Arbrissel.html
    robert_of_arbrissel_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Robert of Arbrissel',
      titles: [Title.Priest, Title.Hermit],
      dateOfDeath: 1116,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/avril/
    robert_of_turlande_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Robert of Turlande',
      titles: [Title.Abbot],
      dateOfDeath: '1067-04-17',
    },
    // src:
    // - https://www.jesuits.global/saint-blessed/saint-robert-southwell/
    // - https://en.wikipedia.org/wiki/Robert_Southwell_(priest)
    robert_southwell_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Robert Southwell',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: 1561,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '1595-02-21',
      dateOfBeatification: '1929-12-15',
      dateOfCanonization: '1970-10-25',
    },
    roch_gonzalez_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Roch González',
      titles: [Title.Priest, Title.Martyr],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - mr_fr_1984_ed1_nimes
    // - mr_fr_2021_ed3
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes/
    // - https://nominis.cef.fr/contenus/saint/1678/Saint-Roch.html
    roch_of_montpellier: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Roch',
      titles: [Title.Pilgrim],
      dateOfDeath: 1379,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://www.mairie.mc/la-saint-roman
    romanus_ostiarius_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Romanus Ostiarius',
      titles: [Title.Martyr],
      dateOfDeath: 258,
    },
    romuald_of_ravenna_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Romuald',
      titles: [Title.Abbot],
      dateOfDeath: 1027,
    },
    rosalie_jeanne_marie_rendu_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Rosalie Rendu',
      titles: [Title.Virgin],
      dateOfDeath: '1856-2-7',
    },
    rose_of_lima_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Rose of Lima',
      titles: [Title.Virgin],
      dateOfDeath: 1617,
    },
    rose_philippine_duchesne_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Rose Philippine Duchesne',
      titles: [Title.Virgin],
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/447/Sainte-Roseline-de-Villeneuve.html
    roseline_of_villeneuve_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Roseline of Villeneuve',
      titles: [Title.Virgin],
      dateOfBirth: 1263,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '1329-01-17',
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-romphaire-eveque-de-coutances
    // - https://fr.wikipedia.org/wiki/Romphaire_de_Coutances
    rumpharius_of_coutances_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Rumpharius',
      titles: [Title.Bishop],
      dateOfDeath: { century: 6 },
    },
    rupert_of_salzburg_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Rupert Salzburg',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://www.aude.catholique.fr/vivre-sa-foi/les-figures-de-la-misericorde-dans-laude/saint-rustique/
    rusticus_of_narbonne_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Rusticus of Narbonne',
      titles: [Title.Bishop],
      dateOfDeath: 461,
    },
    saints_of_lindisfarne: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'The Saints of Lindisfarne',
      count: 'many',
    },
    // src:
    // - mr_fr_1984_ed1_nimes
    // - https://www.nimes-catholique.fr/saints-du-diocese-de-nimes/
    salome_disciple: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Salome',
    },
    salomea_of_poland_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Salomea of Poland',
      titles: [Title.Religious],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://albi.catholique.fr/liturgie-art-et-culture/histoire-du-diocese/saints-du-diocese/saint-salvi/
    // - https://en.wikipedia.org/wiki/Salvius_of_Albi
    salvius_of_albi_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Salvius of Albi',
      titles: [Title.Bishop],
      dateOfDeath: 584,
    },
    sancha_of_portugal_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Sancha',
      titles: [Title.Virgin],
    },
    sara_salkahazi_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Sára Salkaházi',
      titles: [Title.Virgin, Title.Martyr],
    },
    // src: mr_la_2008_ed3
    saturday_memorial_of_the_blessed_virgin_mary: {
      name: 'The Blessed Virgin Mary on Saturday',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Saturnin
    saturnin_of_toulouse_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Saturnin',
      titles: [Title.Bishop, Title.Martyr],
      dateOfBirth: { century: 3 },
      dateOfDeath: 257,
      dateOfDeathIsApproximative: true,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://catholique65.fr/les-saints-de-nos-vallees/
    savin_of_lavedan_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Savin of Lavedan',
      titles: [Title.Hermit],
      dateOfDeath: { century: 5 },
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://nominis.cef.fr/contenus/saint/11054/Bienheureux-Sch%C3%A9celin.html
    // - https://gfn.lu/seliger-schetzel-der-einsiedler-im-grunewald/?lang=fr
    schetzel_of_grunewald_hermit: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Schetzel of Grünewald',
      titles: [Title.Hermit],
      dateOfDeath: { or: [1138, 1139] },
    },
    scholastica_of_nursia_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Scholastica',
      titles: [Title.Virgin],
      dateOfDeath: 543,
    },
    // src: https://maryourhelp.org/saints/saint-paternus-bishop-of-avranches.html
    scubilion_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Scubilion',
      titles: [Title.Abbot],
      dateOfDeath: 565,
      dateOfDeathIsApproximative: true,
    },
    sebastian_de_aparicio_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Sebastian de Aparicio',
      titles: [Title.Religious],
    },
    sebastian_of_milan_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Sebastian',
      titles: [Title.Martyr],
      dateOfDeath: 284,
      dateOfDeathIsApproximative: true,
    },
    senan_of_inis_cathaigh_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Senan',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-senier-eveque-davranches
    // - https://fr.wikipedia.org/wiki/Liste_des_%C3%A9v%C3%AAques_d%27Avranches
    senerius_of_normandy_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Senerius',
      titles: [Title.Bishop],
      dateOfDeath: 574,
      dateOfDeathIsApproximative: true,
    },
    seven_holy_founders_of_the_servite_order: {
      name: 'Seven Holy Founders of the Servite Order',
      count: 7,
      dateOfDeath: 1310,
    },
    seven_martyred_nuns_from_the_franciscan_missionaries_of_mary: {
      name: 'Seven Martyred Nuns from the Franciscan Missionaries of Mary',
      count: 7,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://catholique65.fr/les-saints-de-nos-vallees/
    sever_of_rustan_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Sever of Rustan',
      titles: [Title.Priest],
      dateOfDeath: { century: 6 },
    },
    severinus_of_noricum_monk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Severinus of Noricum',
      titles: [Title.Monk],
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-sever-eveque-davranches
    // - https://en.wikipedia.org/wiki/Severus_of_Avranches
    severus_of_avranches_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Severus',
      titles: [Title.Bishop],
      dateOfDeath: 578,
      dateOfDeathIsApproximative: true,
    },
    sharbel_makhluf_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Sharbel Makhlūf',
      titles: [Title.Priest],
      dateOfDeath: 1898,
    },
    shipwreck_of_saint_paul_apostle: {
      name: 'Shipwreck of Saint Paul',
      titles: [Title.Apostle],
    },
    sigismund_of_burgundy_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Sigismund',
      titles: [Title.Martyr],
    },
    sigmund_felix_felinski_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Sigmund Felix Feliński',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://albi.catholique.fr/liturgie-art-et-culture/histoire-du-diocese/saints-du-diocese/sainte-sigolene/
    // - https://en.wikipedia.org/wiki/Sigolena_of_Albi
    sigolena_of_albi_abbess: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Sigolena of Albi',
      titles: [Title.Abbess],
    },
    simon_apostle: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Simon',
      titles: [Title.Apostle],
    },
    simon_of_lipnica_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Simon of Lipnica',
      titles: [Title.Priest],
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saints/5953/Saint-Siviard.html
    siviard_of_anisole_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Siviard of Anisole',
      titles: [Title.Abbot],
      dateOfDeath: '687-04-01',
    },
    six_welsh_martyrs: {
      name: 'Six Welsh Martyrs',
      hideTitles: true,
      count: 6,
    },
    sixtus_ii_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Sixtus II',
      titles: [Title.Pope, Title.Martyr],
      dateOfDeath: 258,
    },
    // src: mr_fr_2021_ed3
    speratus_of_scillium_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Speratus of Scillium',
      titles: [Title.Martyr],
      dateOfDeath: '180-07-17',
    },
    spyridon_of_trimythous_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Spyridon',
      titles: [Title.Bishop],
    },
    stanislaus_kazimierczyk_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Stanislaus Kazimierczyk',
      titles: [Title.Priest],
    },
    stanislaus_kostka_religious: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Stanislaus Kostka',
      titles: [Title.Religious],
    },
    stanislaus_of_szczepanow_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Stanislaus',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 1079,
    },
    stephen_i_of_hungary: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Stephen of Hungary',
      titles: [Title.King],
      dateOfDeath: 1038,
    },
    stephen_pongracz_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Stephen Pongrácz',
      titles: [Title.Priest, Title.Martyr],
    },
    // src: https://en.wikipedia.org/wiki/Stephen_of_Toulouse
    stephen_the_first_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Stephen',
      titles: [Title.TheFirstMartyr],
      dateOfDeath: 35,
    },
    sunday_of_the_word_of_god: {
      name: 'Sunday of the Word of God',
    },
    sunniva_of_norway_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Sunniva',
      titles: [Title.Virgin, Title.Martyr],
    },
    swithun_of_winchester_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Swithun',
      titles: [Title.Bishop],
    },
    sylvester_i_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Sylvester I',
      titles: [Title.Pope],
      dateOfDeath: 335,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Sylvius_of_Toulouse
    sylvius_of_toulouse_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Sylvius',
      titles: [Title.Bishop],
      dateOfDeath: 400,
      dateOfDeathIsApproximative: true,
    },
    szilard_bogdanffy_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Szilárd Bogdánffy',
      titles: [Title.Bishop, Title.Martyr],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/5219/Sainte-Tarcice.html
    tarcisse_of_rodez_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Tarcisse of Rodez',
      titles: [Title.Virgin],
      dateOfDeath: { century: 6 },
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/8123/Saint-Taurin.html
    taurin_of_eauze_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Taurin of Eauze',
      titles: [Title.Martyr],
    },
    teilo_of_llandaff_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Teilo',
      titles: [Title.Bishop],
    },
    teresa_benedicta_of_the_cross_stein_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Teresa Benedicta of the Cross Stein',
      titles: [Title.Virgin, Title.Martyr],
      dateOfDeath: 1942,
    },
    // Decree on the inscription of Saint Teresa of Calcutta, virgin, in the General Roman Calendar
    // src: https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2025/02/11/250211b.html
    teresa_of_calcutta_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Teresa of Calcutta',
      titles: [Title.Virgin],
    },
    teresa_of_jesus_jornet_ibars_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Teresa of Jesus Jornet Ibars',
      titles: [Title.Virgin],
    },
    teresa_of_jesus_of_avila_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Teresa of Jesus of Ávila',
      titles: [Title.Virgin, Title.DoctorOfTheChurch],
      dateOfDeath: 1582,
    },
    teresa_of_jesus_of_los_andes_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Teresa of Jesus of Los Andes',
      titles: [Title.Virgin],
    },
    teresa_of_portugal_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Teresa of Portugal',
      titles: [Title.Religious],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://www.diocese-montauban.fr/le-diocese/histoire-et-patrimoine/saint-theodard/
    theodard_of_narbonne_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Theodard of Narbonne',
      titles: [Title.Bishop],
      dateOfBirth: 840,
      dateOfDeath: '893-05-01',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/accueil/vivre-sa-foi/vie-spirituelle/les-grandes-fetes-du-diocese/juin/
    theodechilde_of_sens_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Theodechilde of Sens',
      titles: [Title.Virgin],
      dateOfDeath: 568,
      dateOfDeathIsApproximative: true,
    },
    theodore_of_canterbury_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Theodore of Canterbury',
      titles: [Title.Bishop],
    },
    theodore_romzha_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Theodore Romzha',
      titles: [Title.Bishop, Title.Martyr],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://albi.catholique.fr/liturgie-art-et-culture/histoire-du-diocese/saints-du-diocese/saint-theodoric-balat/
    theodoric_balat_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Théodoric Balat',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1858-10-23',
      dateOfDeath: '1900-07-09',
      dateOfCanonization: '2000-10-01',
    },
    theodosius_of_the_caves_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Theodosius of the Caves',
      titles: [Title.Abbot],
    },
    theotonius_of_coimbra_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Theotonius of Coimbra',
      titles: [Title.Priest],
    },
    // src: mr_fr_2014_ed2_lyon
    therese_marie_victoire_couderc_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Thérèse Couderc',
      titles: [Title.Virgin],
      dateOfBirth: '1805-2-1',
      dateOfDeath: '1885-9-26',
    },
    therese_of_the_child_jesus_and_the_holy_face_of_lisieux_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Thérèse of the Child Jesus and the Holy Face of Lisieux',
      titles: [Title.Virgin, Title.DoctorOfTheChurch],
      dateOfDeath: 1897,
    },
    thomas_apostle: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Thomas',
      titles: [Title.Apostle],
    },
    // src:
    // - mr_fr_2021_ed3
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Thomas_Aquinas
    thomas_aquinas_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Thomas Aquinas',
      titles: [Title.Priest, Title.DoctorOfTheChurch],
      dateOfBirth: 1225,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '1274-03-07',
      dateOfCanonization: '1323-07-19',
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-thomas-becket-eveque-et-martyr
    // - https://en.wikipedia.org/wiki/Thomas_Becket
    thomas_becket_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Thomas Becket',
      titles: [Title.Bishop, Title.Martyr],
      dateOfBirth: {
        or: ['1118-12-21', '1120-12-21'],
      },
      dateOfDeath: '1170-12-29',
    },
    // src:
    // - https://www.jesuits.global/saint-blessed/saint-thomas-garnet/
    // - https://en.wikipedia.org/wiki/Thomas_Garnet
    thomas_garnet_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Thomas Garnet',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: 1575,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '1608-06-23',
      dateOfBeatification: '1929-12-15',
      dateOfCanonization: '1970-10-25',
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/bienheureux-thomas-helye-pretre
    // - https://fr.wikipedia.org/wiki/Thomas_H%C3%A9lye
    thomas_helye_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Thomas Hélye',
      titles: [Title.Priest],
      dateOfBirth: {
        between: [1180, 1187],
      },
      dateOfDeath: '1257-10-19',
    },
    thomas_hioji_rokuzayemon_nishi_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Thomas Hioji Rokuzayemon Nishi',
      titles: [Title.Priest, Title.Martyr],
    },
    thomas_jean_georges_rehm_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Jean-Georges Rehm',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: '1794-8',
    },
    thomas_more_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Thomas More',
      titles: [Title.Martyr],
      dateOfDeath: '1537-07-6',
    },
    thomas_of_villanova_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Thomas of Villanova',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://diocesedelaval.fr/bienheureux-thomas-dubuisson-et-louis-lanier-deux-martyrs-de-la-revolution-fils-de-notre-terre-mayennaise/
    thomas_rene_dubuisson_priest_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Thomas-René Dubuisson',
      titles: [Title.Priest, Title.Martyr],
      dateOfBirth: '1737-07-06',
      dateOfDeath: '1792-09-02',
      dateOfBeatification: 1926,
    },
    thorfinn_of_hamar_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Thorfinn',
      titles: [Title.Bishop],
    },
    thorlac_of_iceland_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Thorlac',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_2016_ed1_gap_embrun
    // - https://nominis.cef.fr/contenus/saint/559/Saints-Tigris-et-Rem%C3%A8ze.html
    tigidius_of_gap_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Tigidius of Gap',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://diocese15.fr/janvier/
    till_of_solignac_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Till of Solignac',
      titles: [Title.Abbot],
      dateOfDeath: '700-01-07',
    },
    timothy_of_ephesus_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Timothy',
      titles: [Title.Bishop],
      dateOfDeath: {
        century: 1,
      },
    },
    titus_of_crete_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Titus',
      titles: [Title.Bishop],
      dateOfDeath: {
        century: 1,
      },
    },
    transfiguration_of_the_lord: {
      name: 'The Transfiguration of the Lord',
    },
    translation_of_the_relics_of_saint_stephen_of_hungary: {
      name: 'Translation of the Relics of Saint Stephen of Hungary',
    },
    // src:
    // - mr_fr_1998_ed1_laval
    // - https://diocesedelaval.fr/le-propre-du-diocese-de-laval/
    // - https://nominis.cef.fr/contenus/saint/148/Saint-Tugdual.html
    tugdual_of_treguier_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Tugdual of Tréguier',
      titles: [Title.Bishop, Title.Abbot],
      dateOfDeath: 558,
    },
    turibius_of_mogrovejo_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Turibius of Mogrovejo',
      titles: [Title.Bishop],
      dateOfDeath: 1606,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/12350/Saint-Udault.html
    udault_of_ax_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Udault of Ax',
      titles: [Title.Priest, Title.Martyr],
      dateOfDeath: 452,
    },
    ulrich_of_augsburg_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ulrich of Augsburg',
      titles: [Title.Bishop],
      dateOfDeath: '973-7-4',
    },
    urban_i_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Urban I',
      titles: [Title.Pope, Title.Martyr],
      dateOfDeath: {
        century: 3,
      },
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Pope_Urban_II
    urban_ii_pope: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Urban II',
      titles: [Title.Pope],
      dateOfBirth: 1035,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '1099-07-29',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Pope_Urban_V
    // - https://nominis.cef.fr/contenus/LessaintsdudiocesedeMende.pdf
    urban_v_pope: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Urban V',
      titles: [Title.Pope],
      dateOfBirth: 1310,
      dateOfDeath: '1370-12-19',
      dateOfBeatification: '1870-03-10',
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://fr.wikipedia.org/wiki/Liste_des_%C3%A9v%C3%AAques_de_Cahors
    urcisse_of_cahors_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Urcisse of Cahors',
      titles: [Title.Bishop],
    },
    ursula_of_cologne_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ursula',
      titles: [Title.Virgin, Title.Martyr],
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/0206-Saint-Vaast.docx
    // - https://fr.wikipedia.org/wiki/Vaast_d%27Arras
    vaast_of_arras_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Vaast of Arras',
      titles: [Title.Bishop],
      dateOfDeath: 540,
    },
    valentine_of_raetia_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Valentine of Raetia',
      titles: [Title.Bishop],
    },
    valerius_of_trier_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Valerius of Trier',
      titles: [Title.Bishop],
      dateOfDeath: 320,
    },
    // src: ordo_fr_2025_province_ecclesiastique_de_toulouse, mr_fr_1974_ed1_region_apostolique_du_midi
    valier_of_couserans_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Valier of Couserans',
      titles: [Title.Bishop],
      dateOfDeath: { century: 4 },
    },
    vasyl_velychkovsky_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Vasyl Velychkovsky',
      titles: [Title.Bishop, Title.Martyr],
      dateOfDeath: 1973,
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/LessaintsdudiocesedeMende.pdf
    veran_of_cavaillon_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Veranus of Cavaillon',
      titles: [Title.Bishop],
      dateOfDeath: 590,
      dateOfDeathIsApproximative: true,
    },
    // src: mr_fr_2014_ed2_lyon
    viator_of_lyon: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Viator of Lyons',
      dateOfBirth: 370,
      dateOfBirthIsApproximative: true,
      dateOfDeath: 389,
      dateOfDeathIsApproximative: true,
    },
    // src: mr_fr_2021_ed3
    victor_i_pope: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Victor I',
      titles: [Title.Pope],
      dateOfDeath: 199,
    },
    vincent_de_paul_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Vincent de Paul',
      titles: [Title.Priest],
      dateOfDeath: 1660,
    },
    vincent_ferrer_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Vincent Ferrer',
      titles: [Title.Priest],
      dateOfDeath: 1419,
    },
    vincent_kadlubek_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Vincent Kadłubek',
      titles: [Title.Bishop],
    },
    vincent_lewoniuk_martyr: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Vincent Lewoniuk',
      titles: [Title.Martyr],
    },
    // src:
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/6660/Saint-Vincent-de-Collioure.html
    // - https://fr.wikipedia.org/wiki/Vincent_de_Collioure
    vincent_of_collioure_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Vincent of Collioure',
      titles: [Title.Martyr],
      dateOfDeath: 303,
      dateOfDeathIsApproximative: true,
    },
    vincent_of_saragossa_deacon: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Vincent',
      titles: [Title.Deacon, Title.Martyr],
      dateOfDeath: 304,
    },
    // src: mr_fr_2021_ed3
    vindemialis_of_capsa_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Vindemialis of Capsa',
      titles: [Title.Bishop],
    },
    vincent_pallotti_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Vincent Pallotti',
      titles: [Title.Priest],
    },
    virgilius_of_salzburg_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Virgilius of Salzburg',
      titles: [Title.Bishop],
    },
    visitation_of_mary: {
      name: 'Visitation of the Blessed Virgin Mary',
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-vital-abbe-de-savigny
    // - https://en.wikipedia.org/wiki/Vitalis_of_Savigny
    vitalis_of_savigny_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Vitalis of Savigny',
      titles: [Title.Abbot],
      dateOfBirth: 1050,
      dateOfBirthIsApproximative: true,
      dateOfDeath: '1122-09-16',
    },
    vitus_of_lucania_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Vitus',
      titles: [Title.Martyr],
    },
    vladimir_ghika_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Vladimir Ghika',
      titles: [Title.Priest, Title.Martyr],
    },
    vladimir_i_the_great_of_kiev: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Vladimir the Great',
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://en.wikipedia.org/wiki/Volusian_of_Tours
    volusian_of_tours_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Volusian of Tours',
      titles: [Title.Bishop],
      dateOfDeath: { century: 5 },
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/0720-Saint-Vulmar.docx
    // - https://www.ville-samer.fr/abbaye_saint_wulmer.html
    vulmar_of_samer_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Vulmar of Samer',
      titles: [Title.Priest, Title.Hermit, Title.Abbot],
      dateOfDeath: 700,
      dateOfDeathIsApproximative: true,
    },
    waitangi_day: {
      name: 'Waitangi Day',
    },
    walpurga_of_heidenheim_abbess: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Walpurga of Heidenheim',
      titles: [Title.Abbess],
    },
    wenceslaus_i_of_bohemia_martyr: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Wenceslaus',
      titles: [Title.Martyr],
      dateOfDeath: 929,
    },
    wendelin_of_trier_hermit: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Wendelin of Trier',
      titles: [Title.Hermit, Title.Abbot],
      dateOfDeath: 617,
    },
    wilfrid_of_york_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Wilfrid',
      titles: [Title.Bishop],
    },
    william_apor_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'William Apor',
      titles: [Title.Bishop, Title.Martyr],
    },
    // src:
    // - mr_fr_1982_ed2_coutances
    // - https://www.diocese50.fr/les-paroisses-et-les-doyennes/notre-dame-coutances/les-saints-du-diocese/saint-guillaume-firmat-abbe
    // - https://en.wikipedia.org/wiki/William_Firmatus
    william_firmatus_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'William Firmatus',
      titles: [Title.Abbot],
      dateOfBirth: 1026,
      dateOfDeath: '1103-04-24',
    },
    willibald_of_eichstatt_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Willibald',
      titles: [Title.Bishop],
    },
    // src:
    // - mr_fr_2021_ed3
    // - https://cathol.lu/fr/news-fr-1/du-7-au-16-novembre-2025-octave-de-saint-willibrord
    willibrord_of_utrecht_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Willibrord',
      titles: [Title.Bishop, Title.Missionary],
      dateOfDeath: 739,
    },
    winefride_of_flintshire_virgin: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Winefride',
      titles: [Title.Virgin],
    },
    // src:
    // - https://lille.catholique.fr/app/uploads/2026/01/1106-Saint-Winnoc.docx
    // - https://fr.wikipedia.org/wiki/Abbaye_Saint-Winoc_de_Bergues
    winnoc_of_wormhout_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Winnoc of Wormhout',
      titles: [Title.Abbot],
      dateOfDeath: 717,
      dateOfDeathIsApproximative: true,
    },
    wladyslaw_bladzinski_priest: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Wladyslaw Błądziński',
      titles: [Title.Priest, Title.Martyr],
    },
    wolfgang_of_regensburg_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Wolfgang of Regensburg',
      titles: [Title.Bishop],
    },
    wulstan_of_worcester_bishop: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Wulstan',
      titles: [Title.Bishop],
    },
    yolanda_of_poland_religious: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Yolanda',
      titles: [Title.Religious],
    },
    // src:
    // - ordo_fr_2025_province_ecclesiastique_de_toulouse
    // - mr_fr_1974_ed1_region_apostolique_du_midi
    // - https://nominis.cef.fr/contenus/saint/1911/Saint-Ysarn.html
    ysarn_of_saint_victor_abbot: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Ysarn of Saint-Victor',
      titles: [Title.Abbot],
      dateOfDeath: '1043-09-24',
    },
    zdenka_cecilia_schelingova_virgin: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Zdenka Cecilia Schelingová',
      titles: [Title.Virgin, Title.Martyr],
    },
    zdislava_of_lemberk: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Zdislava',
    },
    zepherin_namuncura: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Zepherin Namuncurá',
    },
    zoltan_lajos_meszlenyi_bishop: {
      canonizationLevel: CanonizationLevels.Blessed,
      name: 'Zoltán Lajos Meszlényi',
      titles: [Title.Bishop, Title.Martyr],
    },
    zygmunt_gorazdowski_priest: {
      canonizationLevel: CanonizationLevels.Saint,
      name: 'Zygmunt Gorazdowski',
      titles: [Title.Priest],
    },
  },
};
