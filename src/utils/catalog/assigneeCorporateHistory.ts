/**
 * Curated corporate history for assignee names found in patent records.
 *
 * Patent assignee strings use a canonical English name for the recorded legal
 * entity. Translation variants, renames, acquisitions, and reorganizations can
 * otherwise split one business lineage across several names. This registry
 * records only sourced relationships; the generator supplies empty arrays for
 * assignees without a documented entry.
 *
 * Dates use the precision supported by the linked source. A corporate-family
 * date marks the beginning of the documented lineage or the named entity's
 * membership, not necessarily the first patent filed under that exact English
 * rendering.
 */

import type { AssigneeCorporateRelationships } from "../../types/catalog.js";

type AuthoredCorporateRelationships = Partial<AssigneeCorporateRelationships>;

const SOURCES = {
  agfaHistory: "https://www.historisches-lexikon-bayerns.de/Lexikon/Agfa_AG",
  canonHistory: "https://global.canon/en/c-museum/history/story04.html",
  cwSonderopticOwnership: "https://www.fdtimes.com/pdfs/articles/leica/Leica_Report_10-10HighRezPrint.pdf",
  cosinaHistory: "https://www.cosina.co.jp/company/",
  dallmeyerHistory: "https://www.gracesguide.co.uk/J._H._Dallmeyer",
  fujifilmHistory: "https://global.fujifilm.com/en/about/corporate/history",
  fujifilmOverview: "https://global.fujifilm.com/en/about/corporate/overview",
  fujinonMerger: "https://av.watch.impress.co.jp/docs/news/357173.html",
  fujinonRename: "https://www.itmedia.co.jp/news/article/0407/01/1040701077/",
  goerzHistory: "https://de.wikipedia.org/wiki/Optische_Anstalt_C._P._Goerz",
  goerzMuseumRecord: "https://collection.sciencemuseumgroup.org.uk/people/cp1132/c-p-goerz",
  hoyaHistory: "https://www.hoya.com/en/company/history/",
  hoyaPentaxMerger: "https://www.hoya.com/en/news/20111001/",
  iscoHistory: "https://de.wikipedia.org/wiki/ISCO_G%C3%B6ttingen",
  iscoMerger:
    "https://www.pressebox.com/pressrelease/jos-schneider-optische-werke-gmbh/ISK-Optics-merges-with-parent-company-Jos-Schneider-Optische-Werke/boxid/698220",
  jenoptikHistory: "https://de.wikipedia.org/wiki/Jenoptik",
  kmzHistory: "https://bigenc.ru/c/krasnogorskii-zavod-imeni-s-a-zvereva-dfb513",
  kenkoTokinaHistory: "https://kenkoglobal.com/company/history/",
  konicaMinoltaAnnual2013:
    "https://www.konicaminolta.com/global-en/investors/ir_library/ar/ar2013/Konica_Minolta_AR2013_E.pdf",
  konicaMinoltaHistory: "https://www.konicaminolta.com/global-en/corporate/history-timeline04.html",
  konicaMinoltaOrigins: "https://www.konicaminolta.com/global-en/corporate/history-timeline01.html",
  konicaMinoltaRenames: "https://www.konicaminolta.com/global-en/corporate/history-timeline03.html",
  konicaMinoltaIntegration: "https://www.konicaminolta.com/about/releases/minolta/2003/0805_01_01.html",
  leica1988: "https://timeline.leica-camera.com/en/years/1988",
  leica1996: "https://timeline.leica-camera.com/en/years/1996",
  leicaOwnership: "https://en.wikipedia.org/wiki/Leica_Camera",
  leicaHistory: "https://leica-camera.com/en-US/press/four-generations-leitz-company-management-1869-1986",
  leitzCanadaHistory: "https://gmpphoto.blogspot.com/2019/05/a-very-important-part-of-leica-history.html",
  leitzCanadaSale: "https://phsc.ca/camera/once-upon-a-time-in-canada/",
  leitzCineRename: "https://theasc.com/articles/leica-unveils-ernst-leitz-wetzlar-gmbh",
  mamiyaHistory: "https://www.mamiya-op.co.jp/en/company/history/",
  meoptaHistory: "https://meopta.com/en/historical-milestones",
  nikonHistory: "https://www.nikon.com/company/corporate/history/",
  nittohHistory: "https://www.nittohkogaku.co.jp/en/company/history.html",
  northropHistory: "https://northropgrumman.com/who-we-are/northrop-grumman-heritage",
  olympusFounding: "https://www.olympus-global.com/company/milestones/founding.html?page=company",
  olympusImagingTransfer: "https://www.olympus-global.com/news/2021/nr02010.html",
  olympusImaging: "https://www.olympus-global.com/company/milestones/history/05.html?page=company",
  olympusAnnual2016: "https://www.olympus-global.com/ir/data/integratedreport/pdf/ar2016e_A3.pdf",
  paillardHistory: "https://hls-dhs-dss.ch/fr/articles/025456/2018-02-21/",
  pentaconHistory: "https://de.wikipedia.org/wiki/Pentacon",
  panasonicHistory: "https://holdings.panasonic/global/corporate/about/history/chronicle/2008.html",
  panasonicIp: "https://www.panasonic.com/jp/company/pipm/company.html",
  panasonicXiamen: "https://panasonic.cn/about/panasonic-china/pavcx/",
  pentaxHistory: "https://www.ricoh-imaging.co.jp/english/pentax/pentaxhistory/",
  ricohHistory: "https://www.ricoh.com/about/history",
  ricohHistory2010s: "https://www.ricoh.com/about/history/2010_",
  ricohImagingRename: "https://www.ricoh-imaging.co.jp/japan/news/2013/20130702.html",
  samsungElectroMechanicsHistory: "https://www.samsungsem.com/global/newsroom/news/view.do?id=613",
  samsungMerger: "https://www.samsung.com/global/ir/reports-disclosures/public-disclosure-view.70398/",
  schneiderHistory: "https://schneiderkreuznach.com/en/company/about-us/history",
  sigmaHistory: "https://www.sigma-global.com/en/history/",
  sonyReorganization: "https://www.sony.com/en/SonyInfo/News/Press/202005/20-039E/",
  sonyStructure: "https://www.sony.com/en/SonyInfo/News/Press/202011/20-093E/",
  tokinaHistory: "https://tokinalens.com/reviews/the_history_of_tokina_1950_2020/",
  tamronHistory: "https://www.tamron.com/global/company/tamron_history.html",
  taylorHobsonHistory: "https://collection.sciencemuseumgroup.org.uk/people/cp104737/taylor-hobson-limited",
  taylorHobsonIncorporation: "https://www.gracesguide.co.uk/Taylor,_Taylor_and_Hobson",
  viltroxRename: "https://patents.google.com/patent/CN218630458U/zh",
  viltroxRegistration: "https://m.shuidi.cn/company-67c4590220744b2c488f83aa38029142.html",
  vivitarHistory: "https://japb.net/business/company-profiles/vivitar/",
  vivitarNameChange: "https://uprp.gov.pl/sites/default/files/wup/1979/06/wup06_1979.pdf",
  voigtlanderRename: "https://patents.google.com/patent/US2662446A/en",
  voigtlanderHistory: "https://www.cosina.co.jp/voigtlander/",
  wollensakHistory: "https://www.graflex.org/articles/kingslake/",
  wollensakOwnership: "https://museumofmagneticsoundrecording.org/ManufacturersWollensak.html",
  yashicaHistory: "https://en.wikipedia.org/wiki/Yashica",
  zeissHistory: "https://www.zeiss.com/corporate/en/about-zeiss/past/history.html",
  zeissLocations: "https://www.zeiss.com/corporate/en/about-zeiss/past/history/locations.html",
  zeissSubsidiaries: "https://www.zeiss.com/corporate/en/about-zeiss/past/history/history-of-zeiss-subsidiaries.html",
  zeissFoundation: "https://www.carl-zeiss-stiftung.de/en/foundation/structure",
  zeissIkon: "https://collection.sciencemuseumgroup.org.uk/people/cp102447/zeiss-ikon-ag",
  zeissCameras: "https://lenspire.zeiss.com/photo/en/article/a-compendium-of-the-history-of-zeiss-cameras.",
} as const;

/**
 * Keys are exact catalog assignee names. Relationship targets may be catalog
 * names or external organizations that explain the historical transition.
 */
export const ASSIGNEE_CORPORATE_HISTORY: Partial<Record<string, AuthoredCorporateRelationships>> = {
  "ACM Projektentwicklung GmbH": {
    corporateFamily: [
      {
        family: "Leitz–Leica lineage",
        effectiveFrom: "2006-09",
        sourceUrl: SOURCES.leicaOwnership,
        note: "Andreas Kaufmann's Salzburg holding company, majority shareholder of Leica Camera AG after buying the Hermès stake in September 2006; it is the applicant of record for the Summilux-C cine patents.",
      },
    ],
  },
  "Agfa Camera-Werk AG": {
    acquiredBy: [
      {
        organization: "Agfa AG",
        effectiveDate: "1957-04-01",
        sourceUrl: SOURCES.agfaHistory,
        note: "The Munich Camerawerk merged into Agfa Aktiengesellschaft für Photofabrikation, Leverkusen; patents published under this name after the merger are delayed publications.",
      },
    ],
    corporateFamily: [
      {
        family: "Agfa",
        effectiveFrom: "1953-03-20",
        effectiveTo: "1957-04-01",
        sourceUrl: SOURCES.agfaHistory,
        note: "Registered as Agfa Camera-Werk Aktiengesellschaft on this date after the I.G. Farben break-up; the Munich works had carried the Agfa name since 1921.",
      },
    ],
  },
  "Asahi Kogaku Kogyo Co., Ltd.": {
    corporateFamily: [
      {
        family: "Pentax lineage",
        effectiveFrom: "1919-11-27",
        effectiveTo: "2002-10-01",
        sourceUrl: SOURCES.pentaxHistory,
        note: "The source traces PENTAX to Asahi Optical Joint Stock Co.; this is the patent rendering of that lineage.",
      },
    ],
  },
  "C. P. Goerz": {
    corporateFamily: [
      {
        family: "Goerz",
        effectiveFrom: "1886",
        effectiveTo: "1903",
        sourceUrl: SOURCES.goerzHistory,
        note: "Carl Paul Goerz's Berlin firm, founded in 1886 and converted into a stock company in 1903; DE 74437 (1894) names the patentee as C. P. Goerz in Schöneberg bei Berlin.",
      },
    ],
  },
  "C. P. Goerz American Optical Company": {
    acquiredBy: [
      {
        organization: "Schneider Optics",
        effectiveDate: "1972",
        sourceUrl: SOURCES.goerzHistory,
        note: "Taken over by Schneider Optics, the American subsidiary of Jos. Schneider Optische Werke.",
      },
    ],
    corporateFamily: [
      {
        family: "Goerz",
        effectiveFrom: "1895",
        effectiveTo: "1972",
        sourceUrl: SOURCES.goerzHistory,
        note: "Lineage only: the source traces the company to the Berlin firm's New York branch of 1895, which existed as C. P. Goerz American Optical Company until 1972. This does not attribute its later patents to the Berlin company or to Zeiss Ikon.",
      },
    ],
  },
  "Canon Camera Co., Inc.": {
    corporateFamily: [
      {
        family: "Canon",
        effectiveFrom: "1947",
        effectiveTo: "1969-03-01",
        sourceUrl: SOURCES.canonHistory,
        note: "The official history uses Canon Camera Co., Ltd.; patents can render the corporate suffix differently.",
      },
    ],
  },
  "Canon Inc.": {
    successorOf: [
      {
        organization: "Canon Camera Co., Inc.",
        effectiveDate: "1969-03-01",
        sourceUrl: SOURCES.canonHistory,
        note: "Corporate name change; the official history renders the predecessor as Canon Camera Co., Ltd.",
      },
    ],
    corporateFamily: [{ family: "Canon", effectiveFrom: "1969-03-01", sourceUrl: SOURCES.canonHistory }],
  },
  "Carl Zeiss AG": {
    subsidiaryOf: [
      {
        organization: "Carl-Zeiss-Stiftung",
        effectiveFrom: "2004-07-01",
        sourceUrl: SOURCES.zeissFoundation,
        note: "The foundation is the sole shareholder of Carl Zeiss AG.",
      },
    ],
    corporateFamily: [{ family: "ZEISS", effectiveFrom: "2004-07-01", sourceUrl: SOURCES.zeissHistory }],
  },
  "Carl-Zeiss-Stiftung": {
    corporateFamily: [{ family: "ZEISS", effectiveFrom: "1889", sourceUrl: SOURCES.zeissHistory }],
  },
  "Cosina Co., Ltd.": {
    corporateFamily: [
      {
        family: "Voigtländer",
        effectiveFrom: "1999",
        sourceUrl: SOURCES.cosinaHistory,
        note: "Brand lineage only. Cosina's company history records the start of Voigtländer-brand product sales in 1999 under license from the trademark holder; this does not make Cosina a legal successor of Voigtländer AG.",
      },
    ],
  },
  "Ernemann-Werke AG": {
    acquiredBy: [
      {
        organization: "Zeiss Ikon AG",
        effectiveDate: "1926",
        sourceUrl: SOURCES.zeissIkon,
        note: "The museum record names Ernemann among the four German camera companies, with Ica, Contessa Nettel and Goerz, that Carl Zeiss Jena combined to form Zeiss Ikon.",
      },
    ],
  },
  "Ernst Leitz Canada Limited": {
    subsidiaryOf: [
      {
        organization: "Ernst Leitz GmbH",
        effectiveFrom: "1952",
        effectiveTo: "1990",
        sourceUrl: SOURCES.leitzCanadaHistory,
        note: "Established by Leitz Wetzlar at Midland, Ontario in 1952 and sold to Hughes Aircraft in 1990, after which it operated as Hughes Leitz Optical Technologies and later ELCAN Optical Technologies.",
      },
    ],
    corporateFamily: [
      {
        family: "Leitz–Leica lineage",
        effectiveFrom: "1952",
        effectiveTo: "1990",
        sourceUrl: SOURCES.leitzCanadaSale,
      },
    ],
  },
  "Ernst Leitz GmbH": {
    acquiredBy: [
      {
        organization: "Wild Heerbrugg AG",
        effectiveDate: "1985",
        sourceUrl: SOURCES.leicaHistory,
        note: "Wild Heerbrugg acquired the Leitz family's remaining shares.",
      },
    ],
    corporateFamily: [
      {
        family: "Leitz–Leica lineage",
        effectiveFrom: "1869",
        effectiveTo: "1986",
        sourceUrl: SOURCES.leicaHistory,
      },
    ],
  },
  "Ernst Leitz Wetzlar GmbH": {
    successorOf: [
      {
        organization: "CW Sonderoptic GmbH",
        effectiveDate: "2018-06",
        sourceUrl: SOURCES.leitzCineRename,
        note: "The Wetzlar cinema-lens company founded in 2008 as CW Sonderoptic GmbH was renamed Ernst Leitz Wetzlar GmbH, trading as Leitz Cine Wetzlar, in June 2018; it is the proprietor of record of the Summilux-C patent EP 2 321 688 B1, whose US counterpart names ACM Projektentwicklung GmbH.",
      },
    ],
    subsidiaryOf: [
      {
        organization: "ACM Projektentwicklung GmbH",
        effectiveFrom: "2010",
        sourceUrl: SOURCES.cwSonderopticOwnership,
        note: "Reported in October 2010, under its earlier name CW Sonderoptic, as a wholly owned subsidiary of ACM Projektentwicklung GmbH, the holding company that is also the majority shareholder of Leica Camera AG.",
      },
    ],
    corporateFamily: [
      {
        family: "Leitz–Leica lineage",
        effectiveFrom: "2018-06",
        sourceUrl: SOURCES.leitzCineRename,
        note: "Sister company of Leica Camera AG, owned by Andreas Kaufmann.",
      },
    ],
  },
  "Fuji Photo Film Co., Ltd.": {
    corporateFamily: [
      {
        family: "Fujifilm–Fujinon",
        effectiveFrom: "1934-01",
        effectiveTo: "2006-10-01",
        sourceUrl: SOURCES.fujifilmHistory,
        note: "The original Fuji Photo Film company anchors this corporate lineage until the 2006 holding-company reorganization; historical patents retain their source-era assignee name.",
      },
    ],
  },
  "Fuji Photo Optical Co., Ltd.": {
    corporateFamily: [
      {
        family: "Fujifilm–Fujinon",
        effectiveFrom: "1944-03",
        effectiveTo: "2004-10-01",
        sourceUrl: SOURCES.fujifilmHistory,
      },
    ],
  },
  "Fujifilm Corporation": {
    successorOf: [
      {
        organization: "Fuji Photo Film Co., Ltd.",
        effectiveDate: "2006-10-01",
        sourceUrl: SOURCES.fujifilmHistory,
        note: "The renamed legal entity is FUJIFILM Holdings Corporation; the operating business, including the imaging patents, passed to the newly formed FUJIFILM Corporation under the holding-company structure.",
      },
      {
        organization: "Fujinon Corporation",
        effectiveDate: "2010-07-01",
        sourceUrl: SOURCES.fujinonMerger,
        note: "Fujinon was merged into FUJIFILM Corporation on this date.",
      },
    ],
    corporateFamily: [{ family: "Fujifilm–Fujinon", effectiveFrom: "2006-10-01", sourceUrl: SOURCES.fujifilmOverview }],
  },
  "Fujinon Corporation": {
    successorOf: [
      {
        organization: "Fuji Photo Optical Co., Ltd.",
        effectiveDate: "2004-10-01",
        sourceUrl: SOURCES.fujinonRename,
        note: "Fuji Photo Optical changed its corporate name to FUJINON CORPORATION.",
      },
    ],
    acquiredBy: [
      {
        organization: "Fujifilm Corporation",
        effectiveDate: "2010-07-01",
        sourceUrl: SOURCES.fujinonMerger,
        note: "Recorded as an absorption-type merger into FUJIFILM Corporation.",
      },
    ],
    corporateFamily: [
      {
        family: "Fujifilm–Fujinon",
        effectiveFrom: "2004-10-01",
        effectiveTo: "2010-07-01",
        sourceUrl: SOURCES.fujinonRename,
      },
    ],
  },
  "Hoya Corporation": {
    corporateFamily: [
      {
        family: "HOYA",
        effectiveFrom: "1941-11",
        sourceUrl: SOURCES.hoyaHistory,
        note: "Founded as an optical glass maker in Hoya, Tokyo.",
      },
      {
        family: "Pentax lineage",
        effectiveFrom: "2008-03-31",
        effectiveTo: "2011-10-01",
        sourceUrl: SOURCES.hoyaHistory,
        note: "Covers the PENTAX imaging business while HOYA owned it after the March 2008 merger; patents from this window name HOYA as assignee.",
      },
    ],
  },
  "Isco Optische Werke GmbH": {
    subsidiaryOf: [
      {
        organization: "Jos. Schneider & Co., Optische Werke",
        effectiveFrom: "1936",
        effectiveTo: "1982",
        sourceUrl: SOURCES.iscoHistory,
        note: "Schneider Kreuznach's Göttingen works, founded in 1936 (some references give 1939). US 2,972,285 prints Isco Optische Werke G.m.b.H., Göttingen-Weende. After the Schneider parent's 1982 bankruptcy, Kurt Lindstedt and two partners took ISCO over as Isco-Optik.",
      },
      {
        organization: "Jos. Schneider Optische Werke GmbH",
        effectiveFrom: "2009",
        effectiveTo: "2014",
        sourceUrl: SOURCES.iscoMerger,
        note: "The Göttingen business returned to the Schneider group as Schneider Kreuznach ISCO Division (sources give 2008 or 2009), was renamed ISK Optics GmbH in 2011 and merged into its parent in 2014.",
      },
    ],
    corporateFamily: [
      { family: "Schneider-Kreuznach", effectiveFrom: "1936", effectiveTo: "1982", sourceUrl: SOURCES.iscoHistory },
      { family: "Schneider-Kreuznach", effectiveFrom: "2009", effectiveTo: "2014", sourceUrl: SOURCES.iscoMerger },
    ],
  },
  "J. H. Dallmeyer, Limited": {
    corporateFamily: [
      {
        family: "Dallmeyer",
        effectiveFrom: "1892-04-11",
        sourceUrl: SOURCES.dallmeyerHistory,
        note: "Registered on this date to acquire the London optical business of John Henry Dallmeyer.",
      },
    ],
  },
  "Jenoptik Jena GmbH": {
    corporateFamily: [
      {
        family: "ZEISS",
        effectiveFrom: "1963",
        effectiveTo: "1991",
        sourceUrl: SOURCES.jenoptikHistory,
        note: "East German branch of the divided ZEISS lineage. Carl Zeiss Jena registered the Jenoptik mark in the mid-1950s, and the Jena combine filed West German patents such as DE 1 157 000 under Jenoptik Jena GmbH with VEB Carl Zeiss Jena designers as inventors. The window starts at the earliest catalog patent under this name; the source does not document the GmbH's exact corporate form.",
      },
    ],
  },
  "Jos. Schneider & Co., Optotechnische Gesellschaft": {
    corporateFamily: [
      {
        family: "Schneider-Kreuznach",
        effectiveFrom: "1913",
        sourceUrl: "https://schneiderkreuznach.com/en/industrial-optics/knowledge-hub/patents",
        note: "Schneider-Kreuznach lists DE 753329 among its own patents. Its title sheet names this historical Berlin legal style, which is retained separately from Optische Werke. The date marks the company's documented lineage, not the first use of this exact name.",
      },
    ],
  },
  "Jos. Schneider & Co., Optische Werke": {
    corporateFamily: [
      {
        family: "Schneider-Kreuznach",
        effectiveFrom: "1913",
        sourceUrl: SOURCES.schneiderHistory,
        note: "The date marks the documented company lineage, not the first use of this exact patent rendering.",
      },
    ],
  },
  "Jos. Schneider Optische Werke GmbH": {
    corporateFamily: [
      {
        family: "Schneider-Kreuznach",
        effectiveFrom: "1913",
        sourceUrl: SOURCES.schneiderHistory,
        note: "The date marks the documented company lineage, not the first use of this exact legal style.",
      },
    ],
  },
  "Jos. Schneider Optische Werke Kreuznach GmbH & Co. KG": {
    corporateFamily: [
      {
        family: "Schneider-Kreuznach",
        effectiveFrom: "1913",
        sourceUrl: SOURCES.schneiderHistory,
        note: "The date marks the documented company lineage, not the first use of this exact legal style.",
      },
    ],
  },
  "Kenko Tokina Co., Ltd.": {
    successorOf: [
      {
        organization: "Tokina Optical Co., Ltd.",
        effectiveDate: "2011",
        sourceUrl: SOURCES.kenkoTokinaHistory,
        note: "Tokina merged with Kenko Co., Ltd. in 2011 and the merged company was named Kenko Tokina Co., Ltd.; the lens maker's patents of the 1970s name it Tokina Optical Co., Ltd.",
      },
      {
        organization: "Kenko Co., Ltd.",
        effectiveDate: "2011",
        sourceUrl: SOURCES.kenkoTokinaHistory,
        note: "Kenko Co., Ltd., founded in 1957, merged with Tokina in 2011 and the company name was changed to Kenko Tokina Co., Ltd.",
      },
    ],
    corporateFamily: [{ family: "Kenko Tokina", effectiveFrom: "2011", sourceUrl: SOURCES.kenkoTokinaHistory }],
  },
  "Konishiroku Photo Industry Co., Ltd.": {
    corporateFamily: [
      {
        family: "Konica lineage",
        effectiveFrom: "1936",
        effectiveTo: "1987",
        sourceUrl: SOURCES.konicaMinoltaOrigins,
        note: "The date marks the incorporated Konishiroku lineage, not the first use of this exact English name.",
      },
    ],
  },
  "Konica Corporation": {
    successorOf: [
      {
        organization: "Konishiroku Photo Industry Co., Ltd.",
        effectiveDate: "1987",
        sourceUrl: SOURCES.konicaMinoltaRenames,
        note: "Corporate name change; historical patent attributions retain the earlier legal name.",
      },
    ],
    corporateFamily: [
      {
        family: "Konica lineage",
        effectiveFrom: "1987",
        effectiveTo: "2003-08-05",
        sourceUrl: SOURCES.konicaMinoltaRenames,
      },
    ],
  },
  "Konica Minolta Advanced Layers, Inc.": {
    successorOf: [
      {
        organization: "Konica Minolta Opto, Inc.",
        effectiveDate: "2012-04-01",
        sourceUrl: SOURCES.konicaMinoltaAnnual2013,
      },
    ],
    acquiredBy: [
      {
        organization: "Konica Minolta, Inc.",
        effectiveDate: "2013-04-01",
        sourceUrl: SOURCES.konicaMinoltaAnnual2013,
        note: "The wholly owned subsidiary was absorbed into the reorganized operating company.",
      },
    ],
    subsidiaryOf: [
      {
        organization: "Konica Minolta Holdings, Inc.",
        effectiveFrom: "2012-04-01",
        effectiveTo: "2013-04-01",
        sourceUrl: SOURCES.konicaMinoltaAnnual2013,
      },
    ],
    corporateFamily: [
      {
        family: "Konica Minolta",
        effectiveFrom: "2012-04-01",
        effectiveTo: "2013-04-01",
        sourceUrl: SOURCES.konicaMinoltaAnnual2013,
      },
    ],
  },
  "Konica Minolta, Inc.": {
    successorOf: [
      {
        organization: "Konica Corporation",
        effectiveDate: "2003-08-05",
        sourceUrl: SOURCES.konicaMinoltaIntegration,
        note: "Konica became Konica Minolta Holdings in the integration; the current operating-company name dates from 2013.",
      },
      {
        organization: "Minolta Co., Ltd.",
        effectiveDate: "2003-10-01",
        sourceUrl: SOURCES.konicaMinoltaIntegration,
        note: "Minolta's functions passed into the integrated Konica Minolta group; the current operating-company name dates from 2013.",
      },
      {
        organization: "Konica Minolta Advanced Layers, Inc.",
        effectiveDate: "2013-04-01",
        sourceUrl: SOURCES.konicaMinoltaAnnual2013,
        note: "The subsidiary was absorbed during the operating-company reorganization.",
      },
    ],
    corporateFamily: [
      { family: "Konica Minolta", effectiveFrom: "2003-08-05", sourceUrl: SOURCES.konicaMinoltaHistory },
    ],
  },
  "Kyocera Corporation": {
    corporateFamily: [
      {
        family: "Yashica–Kyocera",
        effectiveFrom: "1983-10",
        sourceUrl: SOURCES.yashicaHistory,
        note: "The window starts with Kyocera's acquisition of Yashica Co., Ltd.; Kyocera's own Yashica-branded lens patents follow from it.",
      },
    ],
  },
  "Leica Camera GmbH": {
    successorOf: [
      {
        organization: "Ernst Leitz GmbH",
        effectiveDate: "1986",
        sourceUrl: SOURCES.leica1988,
        note: "The photography division became Leica GmbH in 1986; the 1992 patent retains the Leica Camera GmbH assignee name.",
      },
    ],
    corporateFamily: [
      {
        family: "Leitz–Leica lineage",
        effectiveFrom: "1986",
        sourceUrl: SOURCES.leica1988,
      },
    ],
  },
  "Leica Camera AG": {
    successorOf: [
      {
        organization: "Leica Camera GmbH",
        effectiveDate: "1996",
        sourceUrl: SOURCES.leica1996,
        note: "The camera business became Leica Camera AG for its 1996 stock-market listing; earlier patent-era GmbH attributions remain separate.",
      },
    ],
    subsidiaryOf: [
      {
        organization: "ACM Projektentwicklung GmbH",
        effectiveFrom: "2006-09",
        sourceUrl: SOURCES.leicaOwnership,
        note: "Majority-owned by Andreas Kaufmann's ACM Projektentwicklung GmbH, with The Blackstone Group as minority shareholder.",
      },
    ],
    corporateFamily: [
      {
        family: "Leitz–Leica lineage",
        effectiveFrom: "1996",
        sourceUrl: SOURCES.leica1996,
      },
    ],
  },
  "Mamiya Koki Co., Ltd.": {
    acquiredBy: [
      {
        organization: "Olympic Co., Ltd.",
        effectiveDate: "1992-10",
        sourceUrl: SOURCES.mamiyaHistory,
        note: "Mamiya Koki was absorbed into Olympic Co., Ltd., which later became Mamiya-OP.",
      },
    ],
    corporateFamily: [
      {
        family: "Mamiya camera lineage",
        effectiveFrom: "1950-12",
        effectiveTo: "1992-10",
        sourceUrl: SOURCES.mamiyaHistory,
        note: "Canonical English name for patent renderings of マミヤ光機株式会社, including Mamiya Camera and Mamiya Optical.",
      },
    ],
  },
  "Mamiya-OP Co., Ltd.": {
    successorOf: [
      {
        organization: "Mamiya Koki Co., Ltd.",
        effectiveDate: "1993-04",
        sourceUrl: SOURCES.mamiyaHistory,
        note: "Mamiya Koki was absorbed into Olympic in October 1992; Olympic adopted the Mamiya-OP name in April 1993.",
      },
    ],
    corporateFamily: [{ family: "Mamiya camera lineage", effectiveFrom: "1993-04", sourceUrl: SOURCES.mamiyaHistory }],
  },
  "Meopta, spojene zavody pro jemnou mechaniku a optiku, narodni podnik": {
    successorOf: [
      {
        organization: "Optikotechna",
        effectiveDate: "1946",
        sourceUrl: SOURCES.meoptaHistory,
        note: "Optikotechna, founded in Přerov in 1933, was nationalised after the war and renamed Meopta national enterprise.",
      },
    ],
    corporateFamily: [
      {
        family: "Meopta",
        effectiveFrom: "1946",
        effectiveTo: "1990",
        sourceUrl: SOURCES.meoptaHistory,
        note: "The national-enterprise period; the source records Meopta's division into joint-stock companies in 1990 and full privatisation in 1992.",
      },
    ],
  },
  "Minolta Camera Co., Ltd.": {
    corporateFamily: [
      {
        family: "Minolta lineage",
        effectiveFrom: "1928",
        effectiveTo: "1994",
        sourceUrl: SOURCES.konicaMinoltaOrigins,
        note: "The date marks the business lineage, not the first use of the Minolta Camera name. Original patent front pages use Minolta Camera Kabushiki Kaisha.",
      },
    ],
  },
  "Minolta Co., Ltd.": {
    successorOf: [
      {
        organization: "Minolta Camera Co., Ltd.",
        effectiveDate: "1994",
        sourceUrl: SOURCES.konicaMinoltaRenames,
        note: "Corporate name change; normalized patent-search assignee fields can incorrectly apply the later name to earlier publications.",
      },
    ],
    acquiredBy: [
      {
        organization: "Konica Minolta Holdings, Inc.",
        effectiveDate: "2003-10-01",
        sourceUrl: SOURCES.konicaMinoltaIntegration,
        note: "Minolta's functions were merged into the successor company after the Konica–Minolta integration.",
      },
    ],
    corporateFamily: [
      {
        family: "Minolta lineage",
        effectiveFrom: "1994",
        effectiveTo: "2003-10-01",
        sourceUrl: SOURCES.konicaMinoltaRenames,
      },
      {
        family: "Konica Minolta",
        effectiveFrom: "2003-08-05",
        effectiveTo: "2003-10-01",
        sourceUrl: SOURCES.konicaMinoltaHistory,
      },
    ],
  },
  "Nikon Corporation": {
    successorOf: [
      {
        organization: "Nippon Kogaku K.K.",
        effectiveDate: "1988-04-01",
        sourceUrl: SOURCES.nikonHistory,
        note: "Corporate name change; the official English history renders the predecessor as Nippon Kogaku K.K.",
      },
    ],
    corporateFamily: [{ family: "Nikon", effectiveFrom: "1988-04-01", sourceUrl: SOURCES.nikonHistory }],
  },
  "Nittoh Inc.": {
    successorOf: [
      {
        organization: "Nittoh Kogaku K.K.",
        effectiveDate: "2017",
        sourceUrl: SOURCES.nittohHistory,
        note: "The official history records the 2017 company-name change from Nittoh Kogaku K.K. to Nittoh Inc.",
      },
    ],
  },
  "Nippon Kogaku K.K.": {
    corporateFamily: [
      {
        family: "Nikon",
        effectiveFrom: "1917-07-25",
        effectiveTo: "1988-04-01",
        sourceUrl: SOURCES.nikonHistory,
      },
    ],
  },
  "Northrop Aircraft, Inc.": {
    corporateFamily: [
      {
        family: "Northrop Grumman",
        effectiveFrom: "1939",
        sourceUrl: SOURCES.northropHistory,
        note: "Founded in 1939 as Northrop Aircraft Incorporated; the heritage page records the 1994 merger with Grumman that formed Northrop Grumman.",
      },
    ],
  },
  "OM Digital Solutions Corporation": {
    successorOf: [
      {
        organization: "Olympus Corporation",
        effectiveDate: "2021-01-01",
        sourceUrl: SOURCES.olympusImagingTransfer,
        note: "Took over Olympus's imaging business. Most of its shares passed to a Japan Industrial Partners holding company, so it is not an Olympus subsidiary.",
      },
    ],
    corporateFamily: [
      {
        family: "Olympus",
        effectiveFrom: "2021-01-01",
        sourceUrl: SOURCES.olympusImagingTransfer,
        note: "Continues the Olympus imaging business (OM SYSTEM cameras and M.Zuiko lenses) as a separate company.",
      },
    ],
  },
  "Olympus Corporation": {
    successorOf: [
      {
        organization: "Olympus Optical Co., Ltd.",
        effectiveDate: "2003-10-01",
        sourceUrl: SOURCES.olympusFounding,
        note: "Corporate name change from Olympus Optical Co., Ltd.",
      },
      {
        organization: "Olympus Imaging Corporation",
        effectiveDate: "2015-04-01",
        sourceUrl: SOURCES.olympusAnnual2016,
        note: "Olympus Imaging was absorbed into Olympus Corporation.",
      },
    ],
    corporateFamily: [{ family: "Olympus", effectiveFrom: "2003-10-01", sourceUrl: SOURCES.olympusFounding }],
  },
  "Olympus Imaging Corporation": {
    acquiredBy: [
      {
        organization: "Olympus Corporation",
        effectiveDate: "2015-04-01",
        sourceUrl: SOURCES.olympusAnnual2016,
        note: "The wholly owned imaging subsidiary was absorbed into its parent.",
      },
    ],
    subsidiaryOf: [
      {
        organization: "Olympus Corporation",
        effectiveFrom: "2004-10",
        effectiveTo: "2015-04-01",
        sourceUrl: SOURCES.olympusImaging,
      },
    ],
    corporateFamily: [
      {
        family: "Olympus",
        effectiveFrom: "2004-10",
        effectiveTo: "2015-04-01",
        sourceUrl: SOURCES.olympusImaging,
      },
    ],
  },
  "Olympus Optical Co., Ltd.": {
    corporateFamily: [
      {
        family: "Olympus",
        effectiveFrom: "1949-01-01",
        effectiveTo: "2003-10-01",
        sourceUrl: SOURCES.olympusFounding,
      },
    ],
  },
  "Optische Anstalt C. P. Goerz Aktiengesellschaft": {
    successorOf: [
      {
        organization: "C. P. Goerz",
        effectiveDate: "1890",
        sourceUrl: SOURCES.goerzMuseumRecord,
        note: "The museum record dates the firm from Carl Paul Goerz's 1886 founding and records its renaming as Optische Anstalt C P Goerz in 1890; patents of the 1890s can still print the older name.",
      },
    ],
    acquiredBy: [
      {
        organization: "Zeiss Ikon AG",
        effectiveDate: "1926",
        sourceUrl: SOURCES.zeissIkon,
        note: "The museum record names Goerz among the four German camera companies, with Ica, Contessa Nettel and Ernemann, that Carl Zeiss Jena combined to form Zeiss Ikon.",
      },
    ],
    corporateFamily: [
      {
        family: "Goerz",
        effectiveFrom: "1903",
        effectiveTo: "1926",
        sourceUrl: SOURCES.goerzHistory,
        note: "From the 1903 conversion of Carl Paul Goerz's firm into a stock company to the 1926 merger that formed Zeiss Ikon AG.",
      },
    ],
  },
  "Paillard S.A.": {
    acquiredBy: [
      {
        organization: "Olivetti",
        effectiveDate: "1981",
        sourceUrl: SOURCES.paillardHistory,
        note: "The Historical Dictionary of Switzerland records Olivetti's takeover of control in 1981 and the firm's disappearance in 1989.",
      },
    ],
    corporateFamily: [
      {
        family: "Paillard",
        effectiveFrom: "1920",
        sourceUrl: SOURCES.paillardHistory,
        note: "E. Paillard & Cie, a Sainte-Croix business dating from 1814, became Paillard SA in 1920; it entered cine equipment under the Bolex brand in 1930 and ceded Bolex to Eumig in 1969 and 1974.",
      },
    ],
  },
  "Panasonic AVC Networks Xiamen Co., Ltd.": {
    subsidiaryOf: [
      {
        organization: "Panasonic Corporation",
        effectiveFrom: "1993-09-20",
        sourceUrl: SOURCES.panasonicXiamen,
        note: "The source describes the Xiamen company as wholly Japanese-owned within Panasonic's lineage.",
      },
    ],
    corporateFamily: [{ family: "Panasonic", effectiveFrom: "1993-09-20", sourceUrl: SOURCES.panasonicXiamen }],
  },
  "Panasonic Corporation": {
    successorOf: [
      {
        organization: "Matsushita Electric Industrial Co., Ltd.",
        effectiveDate: "2008-10-01",
        sourceUrl: SOURCES.panasonicHistory,
        note: "Corporate name change to Panasonic Corporation.",
      },
    ],
    corporateFamily: [{ family: "Panasonic", effectiveFrom: "2008-10-01", sourceUrl: SOURCES.panasonicHistory }],
  },
  "Panasonic Intellectual Property Management Co., Ltd.": {
    subsidiaryOf: [
      {
        organization: "Panasonic Corporation",
        effectiveFrom: "2014-09-01",
        sourceUrl: SOURCES.panasonicIp,
        note: "The source identifies Panasonic Corporation as the parent at establishment; later group reorganizations may change the immediate parent.",
      },
    ],
    corporateFamily: [{ family: "Panasonic", effectiveFrom: "2014-09-01", sourceUrl: SOURCES.panasonicIp }],
  },
  "Pentax Corporation": {
    successorOf: [
      {
        organization: "Asahi Kogaku Kogyo Co., Ltd.",
        effectiveDate: "2002-10-01",
        sourceUrl: SOURCES.pentaxHistory,
        note: "Corporate name change; the official history uses Asahi Optical Co., Ltd.",
      },
    ],
    acquiredBy: [
      {
        organization: "Hoya Corporation",
        effectiveDate: "2008-03-31",
        sourceUrl: SOURCES.hoyaPentaxMerger,
        note: "PENTAX merged into HOYA; its imaging business was later transferred to Ricoh.",
      },
      {
        organization: "Ricoh Co., Ltd.",
        effectiveDate: "2011-10-01",
        sourceUrl: SOURCES.hoyaPentaxMerger,
        note: "Ricoh acquired the PENTAX imaging business from HOYA, rather than the already-merged legal entity wholesale.",
      },
    ],
    corporateFamily: [
      {
        family: "Pentax lineage",
        effectiveFrom: "2002-10-01",
        effectiveTo: "2008-03-31",
        sourceUrl: SOURCES.pentaxHistory,
      },
      {
        family: "HOYA",
        effectiveFrom: "2008-03-31",
        effectiveTo: "2011-10-01",
        sourceUrl: SOURCES.hoyaPentaxMerger,
        note: "Covers the PENTAX imaging business while it was held by HOYA.",
      },
    ],
  },
  "Pentax Ricoh Imaging Company, Ltd.": {
    successorOf: [
      {
        organization: "Pentax Corporation",
        effectiveDate: "2011-10-01",
        sourceUrl: SOURCES.ricohHistory2010s,
        note: "The new Ricoh subsidiary inherited the acquired PENTAX imaging business.",
      },
    ],
    subsidiaryOf: [
      {
        organization: "Ricoh Co., Ltd.",
        effectiveFrom: "2011-10-01",
        effectiveTo: "2013-08-01",
        sourceUrl: SOURCES.ricohHistory2010s,
      },
    ],
    corporateFamily: [
      {
        family: "Ricoh",
        effectiveFrom: "2011-10-01",
        effectiveTo: "2013-08-01",
        sourceUrl: SOURCES.ricohHistory2010s,
      },
      {
        family: "Pentax lineage",
        effectiveFrom: "2011-10-01",
        effectiveTo: "2013-08-01",
        sourceUrl: SOURCES.ricohHistory2010s,
        note: "Carries the PENTAX imaging business acquired from HOYA; PENTAX-brand patents from this window name this company as assignee.",
      },
    ],
  },
  "PJSC Krasnogorsky Zavod named after S. A. Zverev": {
    corporateFamily: [
      {
        family: "KMZ",
        effectiveFrom: "1942",
        sourceUrl: SOURCES.kmzHistory,
        note: "State optical plant No. 393, organized in Krasnogorsk in 1942 and later the Krasnogorsk Mechanical Plant (KMZ); this is the patent rendering of its present joint-stock company.",
      },
    ],
  },
  "Ponder & Best, Inc.": {
    corporateFamily: [
      {
        family: "Ponder & Best–Vivitar",
        effectiveFrom: "1938",
        effectiveTo: "1979-02-28",
        sourceUrl: SOURCES.vivitarHistory,
        note: "The exact end date is corroborated by the government gazette cited on Vivitar Corporation's successor record.",
      },
    ],
  },
  "Ricoh Co., Ltd.": {
    corporateFamily: [
      {
        family: "Ricoh",
        effectiveFrom: "1936-02-06",
        sourceUrl: SOURCES.ricohHistory,
        note: "Founded as Riken Kankoshi Co., Ltd.; renamed Riken Optical Co., Ltd. in 1938 and Ricoh Company, Ltd. in April 1963.",
      },
    ],
  },
  "Ricoh Imaging Company, Ltd.": {
    successorOf: [
      {
        organization: "Pentax Ricoh Imaging Company, Ltd.",
        effectiveDate: "2013-08-01",
        sourceUrl: SOURCES.ricohImagingRename,
        note: "Corporate name change.",
      },
    ],
    subsidiaryOf: [
      { organization: "Ricoh Co., Ltd.", effectiveFrom: "2013-08-01", sourceUrl: SOURCES.ricohImagingRename },
    ],
    corporateFamily: [
      { family: "Ricoh", effectiveFrom: "2013-08-01", sourceUrl: SOURCES.ricohHistory },
      {
        family: "Pentax lineage",
        effectiveFrom: "2013-08-01",
        sourceUrl: SOURCES.ricohImagingRename,
        note: "Continues the PENTAX imaging business under the renamed Ricoh subsidiary.",
      },
    ],
  },
  "Samsung Digital Imaging Co., Ltd.": {
    acquiredBy: [
      {
        organization: "Samsung Electronics Co., Ltd.",
        effectiveDate: "2010-04-01",
        sourceUrl: SOURCES.samsungMerger,
        note: "Samsung Electronics completed the merger with Samsung Digital Imaging.",
      },
    ],
    corporateFamily: [
      {
        family: "Samsung",
        effectiveFrom: "2009",
        effectiveTo: "2010-04-01",
        sourceUrl: SOURCES.samsungMerger,
      },
    ],
  },
  "Samsung Electro-Mechanics Co., Ltd.": {
    corporateFamily: [
      {
        family: "Samsung",
        effectiveFrom: "1973-08",
        sourceUrl: SOURCES.samsungElectroMechanicsHistory,
        note: "Founded as Samsung Sanyo Parts through a joint investment including Samsung Electronics; renamed Samsung Electro-Mechanics in 1987. This family link preserves the distinct patent assignee and does not assert a merger or subsidiary relationship.",
      },
    ],
  },
  "Samsung Electronics Co., Ltd.": {
    successorOf: [
      {
        organization: "Samsung Digital Imaging Co., Ltd.",
        effectiveDate: "2010-04-01",
        sourceUrl: SOURCES.samsungMerger,
        note: "Samsung Digital Imaging was merged into Samsung Electronics.",
      },
    ],
    corporateFamily: [{ family: "Samsung", effectiveFrom: "2010-04-01", sourceUrl: SOURCES.samsungMerger }],
  },
  "Shenzhen Leiying Photoelectric Technology Co., Ltd.": {
    corporateFamily: [
      {
        family: "Viltrox",
        effectiveFrom: "2016-03-10",
        sourceUrl: SOURCES.viltroxRegistration,
        note: "Former registered name of Shenzhen Viltrox Technology; unified social credit code 91440300MA5D88WC5L. Historical patent attributions retain their publication-era name.",
      },
    ],
  },
  "Shenzhen Viltrox Technology Co., Ltd.": {
    successorOf: [
      {
        organization: "Shenzhen Leiying Photoelectric Technology Co., Ltd.",
        effectiveDate: "2025-04-18",
        sourceUrl: SOURCES.viltroxRename,
        note: "CP03 records the patentee name/address change on this date; this is the patent-register event date, not an asserted corporate registration date. 唯卓仕 is rendered Viltrox here and Weizhuoshi in the translated legal event.",
      },
    ],
    corporateFamily: [{ family: "Viltrox", effectiveFrom: "2025-04-18", sourceUrl: SOURCES.viltroxRename }],
  },
  "Sigma Corporation": {
    successorOf: [
      {
        organization: "Sigma Research Institute Co., Ltd.",
        effectiveDate: "1970-11",
        sourceUrl: SOURCES.sigmaHistory,
        note: "The official history records the November 1970 company-name change to Sigma Corporation.",
      },
    ],
    corporateFamily: [{ family: "Sigma", effectiveFrom: "1961-09", sourceUrl: SOURCES.sigmaHistory }],
  },
  "Sony Corporation": {
    subsidiaryOf: [
      {
        organization: "Sony Group Corporation",
        effectiveFrom: "2021-04-01",
        sourceUrl: SOURCES.sonyStructure,
        note: "This describes the post-2021 electronics operating company. Older patents under the same exact name refer to the former parent company.",
      },
    ],
    corporateFamily: [
      {
        family: "Sony",
        effectiveFrom: "1946",
        sourceUrl: SOURCES.sonyReorganization,
        note: "The same exact name was used by the pre-2021 parent and the post-2021 electronics subsidiary.",
      },
    ],
  },
  "Sony Group Corporation": {
    successorOf: [
      {
        organization: "Sony Corporation",
        effectiveDate: "2021-04-01",
        sourceUrl: SOURCES.sonyReorganization,
        note: "The former parent Sony Corporation changed its name to Sony Group Corporation; a different operating subsidiary inherited the Sony Corporation name.",
      },
    ],
    corporateFamily: [{ family: "Sony", effectiveFrom: "2021-04-01", sourceUrl: SOURCES.sonyReorganization }],
  },
  "Tamron Co., Ltd.": {
    successorOf: [
      {
        organization: "Taisei Optical Equipment Manufacturing Inc.",
        effectiveDate: "1970-04",
        sourceUrl: SOURCES.tamronHistory,
        note: "The official history records the April 1970 company-name change to Tamron Co., Ltd.",
      },
    ],
    corporateFamily: [{ family: "Tamron", effectiveFrom: "1970-04", sourceUrl: SOURCES.tamronHistory }],
  },
  "Tamron Optical Foshan Co., Ltd.": {
    corporateFamily: [
      {
        family: "Tamron",
        effectiveFrom: "1997-07",
        sourceUrl: SOURCES.tamronHistory,
        note: "Established as Tamron's Foshan manufacturing company; retained as a distinct patent assignee, not an alias of the Japanese company.",
      },
    ],
  },
  "Taylor, Taylor & Hobson Limited": {
    acquiredBy: [
      {
        organization: "Rank Organisation",
        effectiveDate: "1946",
        sourceUrl: SOURCES.taylorHobsonHistory,
        note: "The museum record dates the sale to Rank to 1946; Grace's Guide places the firm in the J. Arthur Rank Organisation from 1947 and records its 1948 acquisition by Rank's British Optical and Precision Engineers.",
      },
    ],
    subsidiaryOf: [
      {
        organization: "Bell & Howell",
        effectiveFrom: "1930",
        effectiveTo: "1946",
        sourceUrl: SOURCES.taylorHobsonHistory,
        note: "The museum record says Bell & Howell took control of the company in 1930 and that it was sold to Rank in 1946.",
      },
    ],
    corporateFamily: [
      {
        family: "Taylor Hobson",
        effectiveFrom: "1901",
        sourceUrl: SOURCES.taylorHobsonIncorporation,
        note: "Incorporated as a limited company in 1901; the Leicester lens business dates from 1886.",
      },
    ],
  },
  "VEB Feinoptisches Werk Görlitz": {
    corporateFamily: [
      {
        family: "Meyer Optik Görlitz",
        effectiveFrom: "1957",
        sourceUrl: "https://www.meyer-optik-goerlitz.com/en/history/",
        note: "The manufacturer's history identifies VEB Feinoptisches Werk Görlitz as its postwar name, before integration into Pentacon. This window begins with the earliest catalog patent under this name, not the establishment of the enterprise. Later Pentacon legal entities remain separate.",
      },
    ],
  },
  "VEB Pentacon Dresden Kamera- und Kinowerke": {
    subsidiaryOf: [
      {
        organization: "VEB Carl Zeiss Jena",
        effectiveFrom: "1985",
        sourceUrl: SOURCES.pentaconHistory,
        note: "Kombinat VEB Pentacon Dresden, which absorbed the former Meyer-Optik Görlitz works in 1968, was attached to Kombinat VEB Carl Zeiss Jena in 1985 while keeping its name.",
      },
    ],
    corporateFamily: [
      {
        family: "ZEISS",
        effectiveFrom: "1985",
        effectiveTo: "1991",
        sourceUrl: SOURCES.pentaconHistory,
        note: "Part of the East German Carl Zeiss Jena combine only from 1985; earlier Pentacon patents predate that membership.",
      },
    ],
  },
  "VEB Carl Zeiss Jena": {
    acquiredBy: [
      {
        organization: "Carl-Zeiss-Stiftung",
        effectiveDate: "1991",
        sourceUrl: SOURCES.zeissSubsidiaries,
        note: "Carl Zeiss in Oberkochen, recorded under its owner Carl-Zeiss-Stiftung in this catalog, acquired selected parts of the former VEB after German reunification, not the entire historical combine unchanged.",
      },
    ],
    corporateFamily: [
      {
        family: "ZEISS",
        effectiveFrom: "1948",
        effectiveTo: "1991",
        sourceUrl: SOURCES.zeissLocations,
        note: "East German branch of the divided ZEISS lineage.",
      },
    ],
  },
  "Tokina Optical Co., Ltd.": {
    corporateFamily: [
      {
        family: "Kenko Tokina",
        effectiveFrom: "1950-05-31",
        sourceUrl: SOURCES.tokinaHistory,
        note: "The date marks the business lineage: founded as Tokyo Koki Seisakusho in 1950, the company took the Tokina Optical name in 1971 and merged with Kenko in 2011.",
      },
    ],
  },
  "Tomioka Optical Co., Ltd.": {
    subsidiaryOf: [
      {
        organization: "Yashica Co., Ltd.",
        effectiveFrom: "1968-08",
        sourceUrl: SOURCES.yashicaHistory,
        note: "Yashica acquired its lens maker, Tomioka Optical, in August 1968; Tomioka passed with Yashica to Kyocera in 1983.",
      },
    ],
    corporateFamily: [
      {
        family: "Yashica–Kyocera",
        effectiveFrom: "1968-08",
        sourceUrl: SOURCES.yashicaHistory,
      },
    ],
  },
  "Vivitar Corporation": {
    successorOf: [
      {
        organization: "Ponder & Best, Inc.",
        effectiveDate: "1979-02-28",
        sourceUrl: SOURCES.vivitarNameChange,
        note: "A government trademark gazette records the change from Ponder & Best, Inc. to Vivitar Corporation.",
      },
    ],
    corporateFamily: [
      {
        family: "Ponder & Best–Vivitar",
        effectiveFrom: "1979-02-28",
        sourceUrl: SOURCES.vivitarHistory,
      },
    ],
  },
  "Voigtländer & Sohn": {
    corporateFamily: [
      {
        family: "Voigtländer",
        effectiveFrom: "1756",
        sourceUrl: SOURCES.voigtlanderHistory,
        note: "The style printed on DE 90482 C (1895), before the firm was a stock company; the start date marks the documented brand lineage, as for Voigtländer & Sohn AG.",
      },
    ],
  },
  "Voigtländer & Sohn AG": {
    corporateFamily: [
      {
        family: "Voigtländer",
        effectiveFrom: "1756",
        effectiveTo: "1953",
        sourceUrl: SOURCES.voigtlanderHistory,
        note: "The start date marks the documented brand lineage, not the first use of this exact corporate style; the window closes with the last US grants printed under the & Sohn style in 1953.",
      },
    ],
  },
  "Voigtländer AG": {
    successorOf: [
      {
        organization: "Voigtländer & Sohn AG",
        effectiveDate: "1953",
        sourceUrl: SOURCES.voigtlanderRename,
        note: "US 2,646,721, granted 28 July 1953, still names Voigtländer & Sohn Aktiengesellschaft, while US 2,662,446, granted 15 December 1953, names Voigtländer A.G.; no official source documents the exact rename date.",
      },
    ],
    subsidiaryOf: [
      {
        organization: "Carl-Zeiss-Stiftung",
        effectiveFrom: "1956",
        effectiveTo: "1971",
        sourceUrl: SOURCES.zeissCameras,
        note: "ZEISS documents full Foundation ownership over this period. This does not attribute later Cosina patents to the historical company.",
      },
    ],
    corporateFamily: [
      {
        family: "Voigtländer",
        effectiveFrom: "1953",
        sourceUrl: SOURCES.voigtlanderHistory,
        note: "The window starts with the first US grant printed under the shortened style; the brand lineage itself dates from 1756.",
      },
    ],
  },
  "Wollensak Optical Company": {
    acquiredBy: [
      {
        organization: "Minnesota Mining and Manufacturing Company (3M)",
        effectiveDate: "1960",
        sourceUrl: SOURCES.wollensakOwnership,
        note: "The museum page records 3M's acquisition of Revere and Wollensak in 1960; it names Revere Camera Company as an owner during the 1950s without giving a year, so no Revere period is recorded.",
      },
    ],
    corporateFamily: [
      {
        family: "Wollensak",
        effectiveFrom: "1899",
        sourceUrl: SOURCES.wollensakHistory,
        note: "Kingslake dates the founding to 1899 as Rauber and Wollensak, renamed Wollensak Optical Company after Rauber's death in 1901.",
      },
    ],
  },
  "Yashica Co., Ltd.": {
    acquiredBy: [
      {
        organization: "Kyocera Corporation",
        effectiveDate: "1983-10",
        sourceUrl: SOURCES.yashicaHistory,
        note: "Kyocera (then Kyoto Ceramic) acquired Yashica Co., Ltd. in October 1983.",
      },
    ],
    corporateFamily: [
      {
        family: "Yashica–Kyocera",
        effectiveFrom: "1968-08",
        sourceUrl: SOURCES.yashicaHistory,
        note: "The family date marks Yashica's acquisition of Tomioka Optical, not Yashica's founding.",
      },
    ],
  },
  "Zeiss Ikon AG": {
    successorOf: [
      {
        organization: "C. P. Goerz",
        effectiveDate: "1926",
        sourceUrl: SOURCES.zeissIkon,
        note: "The museum record lists Goerz among the four German camera companies combined to form Zeiss Ikon in 1926.",
      },
    ],
    subsidiaryOf: [
      {
        organization: "Carl-Zeiss-Stiftung",
        effectiveFrom: "1926",
        sourceUrl: SOURCES.zeissIkon,
        note: "The museum record describes Zeiss Ikon as formed by Carl Zeiss Jena from four camera makers; the Foundation-owned Carl Zeiss firm is recorded under its owner, Carl-Zeiss-Stiftung, throughout this catalog.",
      },
    ],
    corporateFamily: [{ family: "ZEISS", effectiveFrom: "1926", sourceUrl: SOURCES.zeissIkon }],
  },
};

/** Return a complete, independent set of relationship arrays for generation. */
export function corporateRelationshipsForAssignee(name: string): AssigneeCorporateRelationships {
  const relationships: AuthoredCorporateRelationships | undefined = ASSIGNEE_CORPORATE_HISTORY[name];
  return {
    successorOf: [...(relationships?.successorOf ?? [])],
    acquiredBy: [...(relationships?.acquiredBy ?? [])],
    subsidiaryOf: [...(relationships?.subsidiaryOf ?? [])],
    corporateFamily: [...(relationships?.corporateFamily ?? [])],
  };
}
