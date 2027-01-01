/**
 * Maker history and details — structured metadata for index pages.
 *
 * Keyed by maker slug (matching MAKER_PREFIXES in lensMetadata.ts).
 *
 * Revision history:
 *   2026-03-25  Initial version (commit 6278635)
 *   2026-03-25  Audit corrections: Voigtländer HQ, Ricoh founding narrative,
 *               Carl Zeiss Ernemann/reunification, Nikon rangefinder date,
 *               Ricoh GR IV update.
 *   2026-03-26  Added Canon maker entry.
 *   2026-03-27  Added Fujifilm maker entry.
 *   2026-04-07  Added Vivitar maker entry.
 *   2026-04-09  Added Leica maker entry.
 *   2026-04-24  Added Olympus maker entry.
 *   2026-04-26  Added Konica, Minolta, Pentax, Schneider Kreuznach, Sigma, and
 *               Sony maker entries in advance of dedicated lens additions.
 *   2026-04-26  Split carl-zeiss into carl-zeiss-jena (pre-1945 Zeiss optics
 *               plus the East German VEB Carl Zeiss Jena lineage) and
 *               carl-zeiss-oberkochen (the West German postwar successor and
 *               its modern Otus/Loxia/Batis/Milvus lines).
 *   2026-05-03  Added Panasonic maker entry in advance of dedicated lens additions.
 *   2026-05-07  Added Hasselblad maker entry.
 *   2026-05-14  Added Laowa maker entry.
 *   2026-06-16  Added Rodenstock maker entry in advance of dedicated lens additions.
 *   2026-06-22  Added Agfa, Enna München, Kodak, Meyer Optik Görlitz,
 *               Samyang, Samsung, Tokina, and Yashica maker entries.
 *   2026-07-16  Added Tamron maker entry.
 *   2026-08-06  Added P. Angénieux maker entry.
 *   2026-08-07  Added Mamiya maker entry.
 *   2026-11-15  Added AEG maker entry.
 *   2026-11-16  Expanded the Kinoptik, Meike, Schacht, Thypoch, Viltrox, and Yongnuo entries to the
 *               full multi-paragraph form of the established makers; renamed the P. Angénieux slug
 *               to angenieux.
 *   2026-11-16  Added the SongRaw maker entry in the same multi-paragraph form.
 *   2026-11-16  Added the ISCO entry in the same form.
 *   2026-11-17  Added Bausch & Lomb maker entry.
 *   2026-11-18  Added Busch, Dallmeyer, Goerz, Ross, and Steinheil maker entries for the historical
 *               literature reconstructions and patent lenses.
 *   2026-12-22  Added the Polaroid maker entry.
 *   2026-04-26  Detail and accuracy pass on Leica (designer attributions,
 *               Solms→Leitz-Park facility history), Fujifilm (X100, GFX,
 *               2006 holding-company rebrand), Canon (Kwanon-vs-Hansa Canon,
 *               RF-mount throat clarification, USM/IS/DO/BR optical history),
 *               Nikon (NK founders, AF mount generations, Z-mount geometry),
 *               and Ricoh (GR Digital and GXR eras).
 *   2026-11-17  Added the Projection Optics maker entry and Karl Martin's Omnar to the Busch entry.
 *   2026-12-22  Added the Petri maker entry.
 *   2026-12-23  Added the Irix maker entry.
 *   2026-12-23  Added the Kiron maker entry.
 */

export interface MakerDetails {
  /** Omitted for design families without a documented corporate founding. */
  founded?: number;
  headquarters: string;
  summary: string;
  history: string;
  notableDesigns?: string;
}

export const MAKER_DETAILS: Record<string, MakerDetails> = {
  // Company origins and Bolex chronology: https://www.letelepherique.org/expositions-rep%C3%A8res-chronologiques-pr%C3%A9cision-868-45-5-0.html
  // Factory history: https://bolex.com/company/
  // Projection lens and manufacturer: https://www.cinematheque.fr/fr/catalogues/appareils/collection/projecteur-de-film-8-mmap-00-2191-1-2.html
  paillard: {
    founded: 1814,
    headquarters: "Sainte-Croix, Switzerland",
    summary:
      "Swiss precision manufacturer behind Bolex motion-picture cameras and projectors, with origins in watchmaking and music boxes and a lens range supplied by specialist optical makers.",
    history:
      "Paillard traces its origins to the watch-assembly business opened by Moïse Paillard in Sainte-Croix in 1814. The firm developed music-box production and opened its first factory in the town in 1875. E. Paillard & Cie. became a joint-stock company in 1920, and its Hermes typewriter business began in 1923.\n\nPaillard acquired the Geneva company Bolex in 1930 and introduced the Bolex model H camera in 1935. Cinematographic equipment became a major part of its production alongside the precision mechanisms from which the company had developed.\n\nThe Bolex optical range included lenses from specialist suppliers. The Cinémathèque française records a Paillard Bolex M8 projector made in Sainte-Croix with a Kern-Paillard 20mm f/1.6 lens.\n\nPaillard S.A. was the assignee of Arnold Werfeli's US 2,744,445 (1956), a four-element Petzval-type f/1.4 objective for photography and projection; no production Bolex lens is documented as using that prescription.",
    notableDesigns: "Bolex H cameras and Bolex projectors, Hermes typewriters, music-box movements",
  },
  // Company origins and development: https://www.meopta.com/en/brief-history/
  // Founders: https://www.meopta.com/en/persons
  // Dated milestones: https://www.meopta.com/en/historical-milestones/
  // Headquarters: https://www.meopta.com/en/contact/
  // Historical products: https://www.meopta.com/en/products/
  meopta: {
    founded: 1933,
    headquarters: "Přerov, Czech Republic",
    summary:
      "Czech optical manufacturer rooted in Optikotechna, known for photographic lenses, cameras, enlargers, cinema projectors and optical instruments.",
    history:
      "Meopta traces its origins to Optikotechna, established in Přerov in 1933 by Alois Beneš, with optical development by Alois Mazurek. Its early work included lenses and condensers, followed by darkroom equipment, enlargers, photographic cameras and other optical instruments. During the Second World War, production was redirected to military equipment for the German army.\n\nAfter the war the business was nationalized and renamed Meopta; the company's milestone chronology dates the change to 1946. Photographic and cinema equipment became major parts of its output. František Kupka's US 2,543,856, granted in 1951 and assigned to Meopta, describes a five-element objective especially suited to cinematography, without identifying a production lens.\n\nThe range included Flexaret and Mikroma cameras, Opemus enlargers and Meopton cinema projectors. In 1958 the Flexaret and Mikroma cameras received awards at the Brussels exhibition, while the Meopton 4 projector received a Grand Prix gold medal. Military production expanded again in the 1970s.\n\nA joint-stock company was established in 1991 during the transition from state ownership. Privatization followed, and the business developed further as a supplier of optical components and assemblies. The company's history spans complete photographic and projection equipment as well as the manufacture of precision optics.",
    notableDesigns: "Flexaret and Mikroma cameras; Opemus enlargers; Meopton cinema projectors",
  },
  // Company history: https://www.hkyongnuo.com/gsjj
  // Shenzhen assignee: https://patents.google.com/patent/CN110146970B/en
  // First lenses: https://petapixel.com/2014/09/25/yongnuo-50mm-f1-4-looks-like-near-perfect-clone-canon-50mm-f1-4/
  // https://old.imaging-resource.com/news/2014/12/18/yongnuo-clones-canons-nifty-fifty-down-to-every-last-detail-at-half-the-pri
  // https://www.imaging-resource.com/news/2015/04/24/yongnuo-unveils-its-35mm-f-2-canon-clone
  // Micro Four Thirds membership: https://www.olympus-global.com/news/2020/nr01561.html
  // https://petapixel.com/2020/02/20/yongnuo-and-venus-optics-officially-join-the-micro-four-thirds-standard/
  // Mirrorless lenses: https://photorumors.com/2019/10/23/yongnuo-42-5mm-f-1-7-mft-lens-officially-announced-currently-in-stock-price-73/
  // https://petapixel.com/2020/04/14/yongnuo-unveils-nifty-fifty-lens-for-sony-aps-c-cameras/
  // https://www.cined.com/yongnuo-yn-85mm-f-1-8z-df-dsm-lens-for-nikon-z-cameras-announced/
  // https://petapixel.com/2023/07/27/yongnuo-has-a-new-50mm-f-1-8-autofocus-lens-for-fujifilm-x-mount/
  // https://www.diyphotography.net/the-yongnuo-yn-35mm-f-2-is-another-attempt-at-releasing-a-3rd-party-af-lens-for-the-rf-mount/
  yongnuo: {
    founded: 2006,
    headquarters: "Shenzhen, China",
    summary:
      "Chinese photographic-equipment manufacturer that began with flashes and radio triggers, entered lens making in 2014 with low-cost Canon EF autofocus primes, and now builds autofocus primes for mirrorless mounts.",
    history:
      "Yongnuo was established in Shenzhen in November 2006 by Zhuang Jiannan, with production in the city's Pingshan district and a Hong Kong branch for export sales. The company first sold lighting accessories. Its company history records its first flash in 2009, a new generation of TTL flashes in 2012 and an RT radio trigger in 2016, and the photographic press of the period described it as a maker of low-cost speedlights and radio triggers.\n\nLenses followed in 2014, the year the company gives for its first autofocus lens. In September 2014 it announced a 50mm f/1.4 for Canon EF with a DC focus motor, and by December a 50mm f/1.8 that closely followed Canon's EF 50mm f/1.8 II was on sale. A 35mm f/2 for Canon EF arrived in April 2015, and a 50mm f/1.8 for Nikon F was shown in Shanghai that July.\n\nYongnuo moved into mirrorless systems from 2019. The 42.5mm f/1.7 for Micro Four Thirds was announced in October 2019, and in February 2020 Olympus and Panasonic announced that Yongnuo had joined the Micro Four Thirds System standard group. The YN450, an Android camera with a Micro Four Thirds sensor and a Canon EF mount, was followed in 2021 by the YN455, which takes Micro Four Thirds lenses.\n\nStepping-motor DSM primes extended the lens range to Sony E in 2020, Nikon Z in 2022 and Fujifilm X in 2023, and a 35mm f/2 for Canon RF was on sale in early 2024. The company's lens patents, among them CN 110146970 B and CN 220171327 U, are the sources of the Yongnuo entries in this catalog.",
    notableDesigns:
      "YN50mm F1.4, YN50mm F1.8, YN35mm F2, YN42.5mm F1.7M, YN50mm F1.8S DA DSM, YN85mm F1.8Z DF DSM, YN50mm F1.8X DA DSM Pro",
  },
  // Corporate and camera history: company announcements, archived specifications and museum records.
  // https://www.apple.com/sg/newsroom/2026/03/apple-to-celebrate-50-years-of-thinking-different/
  // https://computerhistory.org/apple-timeline/
  // https://www.apple.com/newsroom/2001/10/23Apple-Presents-iPod/
  // https://www.apple.com/newsroom/2010/01/27Apple-Launches-iPad/
  // https://www.apple.com/newsroom/2020/06/apple-announces-mac-transition-to-apple-silicon/
  // https://collection.sciencemuseumgroup.org.uk/objects/co8094250/apple-mac-quick-take-100-digital-camera
  // https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/
  // https://www.apple.com/eg/iphone-4s/specs/
  // https://www.apple.com/newsroom/2016/09/apple-introduces-iphone-7-iphone-7-plus/
  // https://www.apple.com/newsroom/2019/09/iphone-11-pro-and-iphone-11-pro-max-the-most-powerful-and-advanced-smartphones/
  // https://support.apple.com/en-us/111876 and https://support.apple.com/en-asia/111874
  // https://www.apple.com/newsroom/2023/09/apple-unveils-iphone-15-pro-and-iphone-15-pro-max/
  apple: {
    founded: 1976,
    headquarters: "Cupertino, California, United States",
    summary:
      "American technology company known for Macintosh computers, iPhone and iPad, with a photographic history spanning QuickTake digital cameras and integrated iPhone camera systems.",
    history:
      "Apple was founded in California on April 1, 1976, by Steve Jobs, Steve Wozniak and Ronald Wayne. Wozniak's Apple I provided the starting point for the business, while the Apple II, introduced in 1977, established its position in personal computing. The Macintosh followed in 1984 with a graphical interface and mouse. Based in Cupertino, Apple grew around the design of complete computing products, combining hardware, operating systems and application software.\n\nThe iPod in 2001 extended that approach to portable music, followed by the iPhone in 2007 and iPad in 2010. Apple subsequently developed its own processors for mobile devices and announced the Mac's transition to Apple silicon in 2020. Its product range expanded to watches, audio devices and digital services alongside computers and mobile devices.\n\nApple's photographic history began before the iPhone, with the QuickTake 100 digital camera in 1994. The original iPhone included a two-megapixel camera, placing photography alongside communication, music and web browsing in a single device. Successive generations developed the camera as a coordinated system of compact optics, sensors and image processing. The iPhone 4S in 2011 combined an eight-megapixel sensor with a five-element lens, autofocus and a hybrid infrared filter.\n\nLater iPhones expanded both the optical hardware and computational photography. The iPhone 7 in 2016 brought a six-element lens and optical stabilization to its Wide camera, while the 7 Plus paired Wide and Telephoto cameras for different fields of view and depth effects. The iPhone 11 Pro in 2019 added a three-camera system and Night mode. In 2020, the iPhone 12 adopted a seven-element Main-camera lens, and the 12 Pro Max introduced sensor-shift stabilization. The iPhone 15 Pro Max in 2023 extended the Telephoto camera to a 5× view with a folded tetraprism path and a combined autofocus and sensor-shift stabilization module.",
    notableDesigns:
      "QuickTake 100; iPhone 4S five-element camera; iPhone 7 Wide and 7 Plus dual-camera system; iPhone 11 Pro triple-camera system; iPhone 12 seven-element Main camera; iPhone 15 Pro Max tetraprism Telephoto",
  },
  // Company history and production specifications; patent association qualified in the lens analysis.
  // https://7artisans.store/pages/about-us
  // https://7artisans.store/products/af-135mm-f1-8-full-frame-lens-for-e-z-l
  "7artisans": {
    founded: 2016,
    headquarters: "Shenzhen, Guangdong, China",
    summary:
      "Chinese optical manufacturer Shenzhen 7Artisans Photoelectric Technology Co., Ltd., producing manual-focus, autofocus and cinema lenses under the 7Artisans name.",
    history:
      "7Artisans was established in Shenzhen in 2016 by a group of photography enthusiasts. The company's account traces the project to a gathering in 2015 that brought together optical-design, manufacturing and camera-collecting interests. In September 2016, the group completed 100 engineering samples of a 50mm f/1.1 lens, with seven participants remaining to give the brand its name. The M 50mm f/1.1 entered commercial sale in 2017, followed by lenses for additional mounts and focal lengths. The Vision cinema series appeared in 2021 as the company expanded beyond still-photography lenses. Its later autofocus range includes the full-frame AF 135mm f/1.8 MAX, specified with sixteen elements in thirteen groups and versions for Sony E, Nikon Z and L mount.",
    notableDesigns:
      "M 50mm f/1.1, 35mm f/1.2, M 28mm f/1.4, Vision cinema lenses, AF 50mm f/1.8, AF 27mm f/2.8, AF 85mm f/1.8, AF 135mm f/1.8 MAX",
  },
  // https://www.zenitcamera.com/archive/history/marks.html
  // https://www.zenitcamera.com/archive/history/production-reliability-longevity.html
  // https://www.zenitcamera.com/archive/history/feday-about-lenses.html
  // https://www.zenitcamera.com/archive/lenses/industar-50.html
  // https://www.zenitcamera.com/archive/lenses/helios-44.html
  // https://www.zenitcamera.com/archive/lenses/zenitar-2-8-16.html
  // https://www.rostec.ru/media/news/fototekhnika-iz-krasnogorska-ot-gorizonta-do-zenita/
  // https://www.rostec.ru/media/news/v-obektive-zemlya-o-kosmicheskoy-fototekhnike-kmz/
  kmz: {
    founded: 1942,
    headquarters: "Krasnogorsk, Moscow Oblast, Russia",
    summary:
      "Russian optical manufacturer known for Zorki and Zenit cameras, Industar and Helios lenses, and cine, panoramic and aerospace imaging systems.",
    history:
      "The Krasnogorsk Mechanical Plant (KMZ) was established in 1942 in Krasnogorsk, near Moscow, for wartime optical production. After the war it became a major Soviet camera and lens manufacturer. Zorki 35 mm rangefinder production began in 1948, followed by the first Zenit SLRs in 1952. Its camera range also included the Moskva folding cameras, Krasnogorsk cine cameras and Horizon panoramic cameras.\n\nKMZ developed and manufactured interchangeable lenses alongside its cameras. The four-element Tessar-type Industar-50, calculated by M. D. Maltsev at KMZ and completed in 1953, succeeded the Industar-22. The six-element Helios-44 58mm f/2 was derived from the Carl Zeiss Jena Biotar and became a standard lens for Zenit SLRs, evolving through changes to mounts, diaphragms and coatings. The plant's lens range also included the Helios-40 85mm f/1.5 portrait lens and the Zenitar 16mm f/2.8 fisheye.\n\nSpecialized camera systems were another substantial part of KMZ's work. The Horizon panoramic camera entered production in 1967, while the Krasnogorsk cine family served motion-picture photography. Beyond consumer cameras, the plant developed photographic equipment for the Zenit reconnaissance-satellite programs and later Earth-observation systems, including hyperspectral imaging equipment. This work joined lens design with precision mechanisms and complete optical instruments.",
    notableDesigns:
      "Industar-22; Industar-50 and Industar-50-2; Helios-44 58mm f/2; Helios-40 85mm f/1.5; Zenitar 16mm f/2.8 fisheye; Zorki, Zenit, Krasnogorsk and Horizon cameras",
  },
  // French Ministry of Culture inventory: https://pop.culture.gouv.fr/notice/palissy/IM25001882
  // Science Museum Group record: https://collection.sciencemuseumgroup.org.uk/people/cp122543
  // Apochromat design dates and 2015 PL rehousing: https://www.fdtimes.com/2015/11/11/vantage-vintage-kinoptik/
  // Lens range: https://cinelenswiki.com/mfg:kinoptic and the catalogue tables at https://fr.wikipedia.org/wiki/Kinoptik
  // Alpa supply: https://en.wikipedia.org/wiki/Alpa
  // 2003 closure: https://www.vantagefilm.com/file/edee/downloads/rentals/vintage-kinoptik-paris.pdf
  // Tegea designs: US 3,037,426 and Kinoptik product literature cited in the lens analyses.
  kinoptik: {
    founded: 1932,
    headquarters: "Paris, France (historical optical works)",
    summary:
      "French optical manufacturer founded in Paris in 1932, known for Apochromat cine primes, the Tegea wide-angle and Super-Tegea fisheye families, and aerial, industrial and defence optics.",
    history:
      "Georges Grosset and Georges Perthuis founded Kinoptik in Paris in 1932. Its early output covered lenses, condensers, viewfinders and other special optics, and in 1939 it produced its first objective designed for aerial photography. From 1944 the company concentrated on lenses and viewfinders for 35 mm cine cameras. Patents of the period name the firm as Les Appareils de Precision Kinoptik.\n\nThe Apochromat cine primes were designed from 1947, beginning with the 100 mm and 150 mm, followed by the 28 mm and 50 mm in 1949 and the 25 mm and 75 mm in 1955. The family eventually ran from 25 mm to 150 mm, mostly at f/2, and was supplied in mounts including Caméflex, Arri and C. Apochromats of 100 mm and 150 mm were also offered for Alpa 35 mm still cameras, and the Fulgior 50mm f/1.3 was made in Rectaflex mount.\n\nThe Tegea wide-angles and the Super-Tegea fisheye extended the cine range to very short focal lengths: the 9.8 mm covered 35 mm film and the 5.7 mm covered 16 mm. Edgard Hugues's large-angular-field patent, filed with a 1957 French priority and assigned to Les Appareils de Precision Kinoptik, describes the three-system designs represented by the Tegea and Super-Tegea models in this catalog. Their production associations remain qualified in the individual lens analyses.\n\nFrom 1953, when it acquired Optique instrumentale Decarris, Kinoptik diversified into microfilm, medical radiology, industrial periscopes and defence optics. SFIM bought the company in 1981, and it went on to add Clavé in 1985, the coating firm MTO in 1988 and the endoscopy maker Bodson in 1993. Kinoptik S.A. closed in 2003. In 2015 Vantage Film acquired the last new Apochromat sets and rehoused them in PL mount.",
    notableDesigns:
      "Apochromat 50mm f/2, Apochromat 100mm f/2, Apochromat 150mm f/2.5, Tegea 5.7mm f/1.8, Tegea 9.8mm f/1.8, Super-Tegea 1.9mm f/1.9, Fulgior 50mm f/1.3",
  },
  // Brand origin and year: https://store.irixlens.com/en/brand/1-irix
  // TH Swiss AG as manufacturer, Baar address: https://store.irixlens.com/id/content/17-gpsr
  // The 11mm and 15mm lenses and the 150mm macro: https://irixlens.com/2018/09/24/the-irix-150mm-f-2-8-macro-11-2/
  irix: {
    founded: 2016,
    headquarters: "Baar, Switzerland (TH Swiss AG, the manufacturer named by Irix)",
    summary:
      "Lens brand started in 2016 by European photographers and designers working with Korean engineers; its manufacturer is the Swiss company TH Swiss AG.",
    history:
      "Irix dates its founding to 2016 and describes the brand as the joint work of Korean engineers and of photographers and designers from Europe. Its product-safety notice names TH Swiss AG of Baar, Switzerland, as the manufacturer and Next77 of Kraków, Poland, as the responsible company in the European Union.\n\nBy 2018 Irix was known for two wide-angle lenses, the 15mm f/2.4 and the 11mm f/4. In September of that year it announced the 150mm f/2.8 Macro 1:1, a telephoto macro with internal focusing for the Canon EF, Nikon F and Pentax K mounts.",
    notableDesigns: "15mm f/2.4, 11mm f/4, 150mm f/2.8 Macro 1:1",
  },
  // Company, founding, Nerima headquarters, US subsidiary, trademark, Vivitar work and 1989 merger:
  // https://en.wikipedia.org/wiki/Kiron_Corporation
  // Vivitar serial numbers beginning with 22: https://www.cameraquest.com/VivLensManuf.htm
  // 105mm macro specifications: Kiron's instruction manual,
  // https://allphotolenses.com/public/files/pdfs/aca0d147718b70e44a68009ddcc0711a.pdf
  kiron: {
    founded: 1959,
    headquarters: "Nerima, Tokyo, Japan (Kino Precision Industries, the parent company)",
    summary:
      "Lens brand of the Japanese manufacturer Kino Precision Industries, which made Vivitar lenses before selling its own manual-focus SLR lenses, among them the 105mm f/2.8 1:1 macro, in the 1980s.",
    history:
      "Kiron was the own brand of Kino Precision Industries, Ltd. (キノ精密工業), founded in 1959 by Tatsuo Kataoka to make lenses for 8 mm movie cameras. From the early 1970s the company made lenses under contract for the American distributor Vivitar, including the Series 1 70-210mm f/3.5; collectors attribute Vivitar lenses with serial numbers beginning with 22 to it.\n\nThe Kiron name was first used in September 1979, and Kiron Corporation, a subsidiary in Carson, California, was set up in 1980 to sell the lenses in the United States. They were made in Japan and offered in the mounts of the main 35 mm manual-focus SLR systems. The line included a 28mm f/2, a 105mm f/2.8 macro that focuses to life size without an extension tube, and several zooms. The macro was also sold under the Vivitar name.\n\nDemand for manual-focus lenses shrank after autofocus SLRs arrived in 1985, and Kiron Corporation had closed by 1988. In 1989 Kino Precision merged with Melles Griot Japan to form Kino-Melles Griot.",
    notableDesigns: "28mm f/2, 105mm f/2.8 Macro 1:1, 28-85mm f/2.8-3.8 varifocal, 28-210mm varifocal zoom",
  },
  // Founding, wartime work, postwar products and later company history: https://de.wikipedia.org/wiki/ISCO_G%C3%B6ttingen
  // 30 March 1936 founding and Tronnier: https://cinelenswiki.com/mfg:isco
  // https://www.filmkorn.org/super8data/database/manufacturers_list/i_/isco.htm (gives 1939)
  // Camera-lens dates, Reich Air Ministry commission and Iscorama for SLRs: https://photobutmore.de/exakta/isco/
  // Lens customers and the name restriction until 1953: https://camera-wiki.org/wiki/Isco
  // Iscorama models: https://en.wikipedia.org/wiki/Iscorama
  // 1980s restructuring and return to Schneider: https://www.eoshd.com/news/whats-the-story-behind-schneider-kreuznachs-return-of-the-iscorama
  // https://www.pressebox.com/pressrelease/jos-schneider-optische-werke-gmbh/ISK-Optics-merges-with-parent-company-Jos-Schneider-Optische-Werke/boxid/698220
  // https://schneiderkreuznach.com/application/files/5116/8552/3858/Press_Release_Schneider-Kreuznach_introduces_ISCO_Family.pdf
  isco: {
    founded: 1936,
    headquarters: "Göttingen, Germany",
    summary:
      "Göttingen optical works founded by Schneider Kreuznach in 1936, known for wartime aerial lenses, Westron, Westanar and Tele-Iscaron camera lenses, cinema projection optics, and Iscorama anamorphic attachments.",
    history:
      "ISCO was founded in Göttingen on 30 March 1936 as Jos. Schneider & Co., Optische Werke, Göttingen, a limited partnership of the Bad Kreuznach lens maker, set up as a second production site under a Reich Air Ministry commission; some references date it to 1939. Albrecht Wilhelm Tronnier, Schneider's chief designer, built up lens production, which began the same year. A new plant opened on Reichsstraße in 1941, and during the Second World War the works was the Luftwaffe's main supplier of aerial-reconnaissance lenses, making about 45,000 of them, partly with forced labour.\n\nAfter the war the Allies dismantled much of the plant. The company made its first cinema-projection lenses in 1946 and spectacle lenses from 1947, and until 1953 it traded as Optische Werke Göttingen because it could not use the ISCO name. Its first anamorphic attachments for widescreen projection followed in 1953, and Kiptar and Super-Kiptar lenses became the core of its projection range.\n\nCamera lenses began in 1951 with fitted lenses such as the Isconar and Westanar for other makers' cameras, among them Balda, Bilora, Franka and Wirgin. Interchangeable lenses for Exakta, Edixa and M42 cameras followed from 1952: the Westar and Westanar standard lenses, the Westagon 50mm f/2, the Westron wide-angles, the Westrogon 24mm f/4 of 1958 and, from 1957, the Tele-Iscaron line. In the 1960s ISCO had about 600 employees, concentrated on lenses and was among the first major makers to use plastic lens mounts. The Iscorama anamorphic attachment for Exakta and M42 cameras appeared in 1967–68 and was followed by the Iscorama 36 and Iscorama 54 and, in 1982, the Iscorama 42.\n\nWhen the Schneider parent company went bankrupt in 1982, ISCO was restructured: Kurt Lindstedt and two partners took it over and renamed it Isco-Optik. The company moved to the Anna-Vandenhoeck-Ring in Göttingen in the late 1980s, began making lenses for digital projectors in 1990 and worked with Texas Instruments on digital cinema from 1995. After a second insolvency in 2003, a Swiss investor took over the business in 2004. It returned to the Schneider group as Schneider Kreuznach ISCO Division (sources give 2008 or 2009), was renamed ISK Optics GmbH in 2011 and merged into Jos. Schneider Optische Werke GmbH in 2014. Schneider revived the ISCO name in 2022 with ISCO4all, which pairs a new ISCORAMA 54 CU-1.5x anamorphic adapter with ISCOspherical cine primes. US 2,972,285, by Rudolf Solisch for Isco Optische Werke, is the source of the Tele-Iscaron entry in this catalog.",
    notableDesigns:
      "Westanar 50mm f/2.8, Westagon 50mm f/2, Westrogon 24mm f/4, Westron 35mm f/2.8, Tele-Iscaron 135mm f/2.8, Kiptar projection lenses, Iscorama anamorphic attachments",
  },
  unattributed: {
    headquarters: "Not known",
    summary: "Lenses whose maker is not known.",
    history:
      "Unattributed is not a company. It is where this catalog keeps lenses whose maker is not known. A patent names the person who designed a lens and often the company that owned the design, but not always the company that built it. Each lens here keeps the name and designer given in its source, and its notes explain what is known about who made it.",
  },
  // Patent and surviving example: DE 620,538 C; https://www.leitz-auction.com/en/AEG-Weitwinkelobjektiv-Camera/AI-21-13699
  aeg: {
    founded: 1883,
    headquarters: "Berlin, Germany",
    summary:
      "German electrical-engineering company whose research institute designed one of the first fisheye objectives in the early 1930s.",
    history:
      "AEG was founded in Berlin in 1883 as Deutsche Edison-Gesellschaft and took the name Allgemeine Elektricitäts-Gesellschaft in 1887. It was an electrical manufacturer, not a camera maker, and its place in lens history comes from its research institute.\n\nIn 1932 the company applied for German patent DE 620,538, a five-element wide-angle objective covering about 180°, with two diverging menisci ahead of the stop. The design is credited in the literature to Hans Schulz. It was built around 1935 as a 17 mm f/6.3 objective for a cloud-recording camera, and a surviving example has been sold at auction together with a copy of the patent.",
    notableDesigns: "Weitwinkelobjektiv 17mm f/6.3 (DE 620,538)",
  },
  agfa: {
    founded: 1867,
    headquarters: "Mortsel, Belgium; historical camera works in Munich, Germany",
    summary:
      "European imaging company whose Agfa and later Agfa-Gevaert brands spanned photographic chemicals, film, cameras, projectors, and medical and graphic imaging systems, with a consumer-camera legacy centered on compact 35 mm cameras and Agfa-branded taking lenses.",
    history:
      "Agfa began in Berlin in 1867 as Aktiengesellschaft für Anilinfabrikation, a dye and chemistry company founded by Paul Mendelssohn Bartholdy and Carl Alexander von Martius. Its photographic business grew from dry plates, film, paper, and chemistry rather than cameras at first; Rodinal developer and the Agfa trademark made the name familiar to darkrooms well before Agfa became a mass-market camera marque. The Belgian half of the later Agfa-Gevaert group began separately in 1894, when Lieven Gevaert founded a photographic-paper business near Antwerp. The two companies merged in 1964 as Agfa-Gevaert.\n\nAgfa's camera and lens identity came through the Munich camera works that descended from Alexander Rietzschel's optical firm. Bayer acquired control of Rietzschel in the early 1920s, and the factory became part of Agfa's photographic operation. Interwar and postwar Agfa cameras ranged from simple box and folding cameras to the Karat, Silette, Ambi Silette, Optima, and compact 35 mm families. Their lenses carried names such as Agnar, Apotar, Solinar, and Color-Solinar, often designed for practical consumer photography rather than prestige interchangeable-lens systems.\n\nAgfa was also central to European color photography. Agfacolor Neu, introduced in the 1930s, established a chromogenic color-film process distinct from Kodak's Kodachrome approach and influenced later color-negative and color-print materials. After World War II, Agfa's eastern Wolfen plant became ORWO, while the western Agfa business continued through Bayer and then Agfa-Gevaert. The consumer imaging division was sold in 2004 and the AgfaPhoto name became a licensing business, while Agfa-Gevaert today focuses on medical imaging, digital printing, chemicals, and industrial imaging.",
    notableDesigns:
      "Agfa Karat, Agfa Silette, Agfa Ambi Silette, Agfa Optima, Color-Agnar, Apotar, Solinar, Color-Solinar, Agfacolor",
  },
  // Founding, lenses from 1883, shutters from 1888, Volute, 1892 Zeiss licence, 1903 output (Kingslake, 1974):
  // https://www.graflex.org/articles/kingslake/
  // Bausch's shop, Lomb's loan and William Bausch's optical glass (company centennial booklet):
  // https://www.mcnygenealogy.com/book/bausch-lomb-century.pdf
  // Microscopes, CinemaScope optics and contact lenses:
  // https://en.wikipedia.org/wiki/Bausch_%26_Lomb
  // Kodak lenses, Unicum shutter, B&L-made Protar and Tessar:
  // https://camera-wiki.org/wiki/Bausch_%26_Lomb
  // Zeiss Anastigmat renamed Protar:
  // https://phsc.ca/camera/zeiss-anastigmat-series-v-lens/
  // Zeiss shareholding, 1907–1915:
  // https://company-histories.com/Bausch-Lomb-Inc-Company-History.html
  // Raytar launch (Cinematographic Annual, 1931):
  // https://lantern.mediahist.org/catalog/cinematographi02unse_0019
  // Super Baltar date:
  // https://cinelenswiki.com/mfg:bausch_lomb
  // Metrogon:
  // https://en.wikipedia.org/wiki/Metrogon
  // Wilbur B. Rayton:
  // https://optica.org/history/biographies/bios/wilbur-bramley-rayton
  // https://en.wikipedia.org/wiki/Wilbur_B._Rayton
  // Rayton patents:
  // https://patents.google.com/patent/US2124356A/en
  // https://patents.google.com/patent/US2325275A/en
  "bausch-lomb": {
    founded: 1853,
    headquarters: "Rochester, New York, United States (historical optical works)",
    summary:
      "American optical manufacturer founded in Rochester in 1853 that made photographic lenses and shutters from the 1880s, built Zeiss designs under licence, and later produced the Raytar and Baltar cine lenses and the Metrogon aerial mapping lens.",
    history:
      "John Jacob Bausch, an optician who had emigrated from Germany, opened a small optical shop in Rochester, New York, in 1853 with sixty dollars borrowed from his friend Henry Lomb, a cabinet maker who joined the business and became his partner. Its first success was a spectacle frame of hard rubber, and the firm grew into a manufacturer of spectacles and, from 1876, microscopes.\n\nBausch & Lomb added photographic lenses to its line in 1883 and began making shutters in 1888, among them the Unicum and the Volute, which its shutter designer Theodor Brueck designed in 1902. From 1888 it supplied lenses for Kodak cameras. In 1892 it became the only American company licensed to make the Zeiss Anastigmats, Paul Rudolph's designs that Zeiss later sold as the Protar, and it went on to make the Tessar in Rochester as well. By 1903 it had made some 500,000 photographic lenses and 550,000 shutters. Zeiss bought a fifth of the company in 1907, giving it free use of Zeiss patents in the United States, and sold the holding back in 1915.\n\nWilliam Bausch's experiments in glassmaking made Bausch & Lomb the principal American source of optical glass during the First World War. Its motion-picture camera lenses began with the Raytar, offered to cinematographers in 1931 after two years of testing, and continued with the Baltar and, from 1966, the Super Baltar. The Metrogon, a licensed version of Robert Richter's Zeiss Topogon, was usually made as a 6 in f/6.3 lens; in the three-camera tri-Metrogon arrangement it was used to chart some 3,000,000 square miles in a single year by 1944. The company also developed optics for CinemaScope.\n\nWilbur B. Rayton spent his career as an optical designer on the Bausch & Lomb staff, was president of the Optical Society of America in 1933–34, and in 1937 designed an f/0.59 objective for astronomical spectrographs that Milton Humason used to observe star clusters beyond the Milky Way. His US 2,124,356, filed in 1937 and granted in 1938, describes a seven-element f/1.5 objective of 100 mm focal length and is the source of the Bausch & Lomb entry in this catalog; his US 2,325,275 of 1943 is a five-element f/6.3 wide-angle objective with a 90° field for low-distortion map photography. In 1965 the company acquired the patent for hydrogel contact lenses, which it launched as Soflens in 1971, and it now operates as an eye-health company.",
    notableDesigns:
      "Protar and Tessar (Zeiss licence), Unicum shutter, Volute shutter, Raytar, Baltar, Super Baltar, Metrogon, CinemaScope lenses",
  },
  "enna-munchen": {
    founded: 1920,
    headquarters: "Munich and Wegscheid, Germany",
    summary:
      "German optical works founded in Munich by Alfred Neumann, best known for Ennalyt, Lithagon, and Tele-Ennalyt lenses, third-party SLR optics, projectors, and later precision plastic and assembly work.",
    history:
      "Enna Werk was founded in Munich in 1920 by engineer Alfred Neumann as an optical workshop producing lenses and optical components. Before selling lenses under its own name, Enna supplied optics to other brands, including Kodak and Liesegang. After wartime damage forced relocation and rebuilding, the company resumed in Munich under the Appelt family and began marketing Enna-branded lenses in 1950.\n\nThe 1950s and early 1960s were Enna's main photographic-lens period. The company built rangefinder lenses, then developed a broad SLR line from 24 mm to 600 mm with preset, click-stop, and automatic diaphragm variants for mounts such as Exakta, Edixa, Praktica/M42, and other third-party systems. Enna names included Lithagon wide-angles, Ennalyt normals and telephotos, and Tele-Ennalyt longer lenses. In 1964 the four-millionth Enna lens, a tele-zoom, was presented to the Munich Stadtmuseum.\n\nEnna gradually shifted away from camera-lens supply as Japanese SLR systems and first-party lens lines tightened the market. The company expanded projector production, technical optics, toolmaking, and plastic injection molding, with a Wegscheid branch opening in 1968 and administration moving there in 1990. Enna sold its optical business in 1991 and continued as a manufacturing and plastics specialist, leaving the photographic legacy in its compact third-party lenses and the Ennalyt and Lithagon names.",
    notableDesigns:
      "Lithagon 35mm lenses, Super-Lithagon 35mm f/1.9, Ennalyt 50mm lenses, Tele-Ennalyt 400mm f/4.5, Enna 85-250mm tele-zoom",
  },
  // Company history and Ernostar development: museum records; patent qualification in the lens analysis.
  // https://collection.sciencemuseumgroup.org.uk/people/cp100571/ernemann-werke
  // https://www.cameramuseum.ch/en/discover/permanent-exhibition/the-plate-era/the-ermanox-plays-with-the-shadows/
  ernemann: {
    founded: 1889,
    headquarters: "Dresden, Saxony, Germany (historical works)",
    summary:
      "German camera, lens and cinema-projector manufacturer whose Ernostar lenses equipped the Ermanox cameras for photography in low light.",
    history:
      "Heinrich Ernemann and his partner Matthias founded the Dresdner Photographische Apparate-Fabrik Ernemann & Matthias in Dresden in 1889. The business became a joint-stock company in 1899 and produced photographic cameras and cinema projectors. Ludwig Bertele developed the Ernostar lens for the company, first at f/2 and then at f/1.8. The Ermanox camera appeared in 1924 and used these large-aperture lenses for photography in available light. In 1926 Ernemann merged with other manufacturers to form Zeiss Ikon AG, while the Ernemann brand continued in use. The catalog's Ernostar 10.5cm f/1.8 follows Example II of Ernemann's DE 436,260.",
    notableDesigns: "Ernostar 10.5cm f/1.8, Ernostar 10cm f/2, Ermanox camera",
  },
  kodak: {
    founded: 1892,
    headquarters: "Rochester, New York, United States",
    summary:
      "American imaging company that turned photography into a mass consumer medium through roll film, simple cameras, photofinishing, motion-picture film, and the Ektar and Kodak Anastigmat lens families.",
    history:
      "Kodak grew from George Eastman's dry-plate business in Rochester. Eastman and Henry Strong formed the Eastman Dry Plate Company in 1881, the Kodak camera appeared in 1888 with the promise that the user only had to press the button, and Eastman Kodak Company was incorporated in 1892. Kodak's business model joined cameras, film, processing, printing, and distribution into a complete consumer system, making snapshot photography affordable and familiar at a global scale.\n\nKodak's cameras covered nearly every consumer category: the Brownie box cameras, folding roll-film cameras, Retina and Retinette 35 mm cameras from Kodak AG in Germany, Instamatic cartridge cameras, professional aerial and motion-picture equipment, and later compact digital cameras. Kodak lenses appeared under names including Kodak Anastigmat, Ektar, Anaston, Anastar, and Ektanon; some were Kodak-designed and Kodak-made, while many camera lines used optics from partners such as Schneider Kreuznach, Rodenstock, and other specialist manufacturers.\n\nThe Ektar name became Kodak's prestige photographic-lens label, covering high-quality taking lenses for Ektra, Medalist, large-format, aerial, and process applications. Kodak's motion-picture film business also shaped cinema optics indirectly by setting capture and projection standards. The company filed for Chapter 11 bankruptcy protection in 2012, emerged smaller, and now operates mainly in printing, advanced materials, chemicals, motion-picture film, and licensed consumer products, but its camera and lens history remains foundational to twentieth-century photography.",
    notableDesigns:
      "Kodak Brownie, Kodak Retina, Kodak Ektra, Kodak Medalist, Ektar lenses, Kodak Anastigmat, Aero-Ektar, Cine Ektar, Instamatic",
  },
  // Company history: https://en.wikipedia.org/wiki/Polaroid_Corporation
  // 1937 reincorporation: https://library.harvard.edu/collections/polaroid-corporation-collection
  // 1947 demonstration and 1948 Model 95 sale:
  // https://www.library.hbs.edu/special-collections-and-archives/exhibits/polaroid-from-concept-to-product/a-polaroid-timeline-1932-1977
  // SX-70 introduction: https://spectrum.ieee.org/polaroid-sx-70
  // Plummer, Land and Baker: https://optica.org/history/biographies/bios/william_t_plummer
  // SX-70 four-element taking lens: https://www.wtpoptics.com/BRdocB.html
  polaroid: {
    founded: 1937,
    headquarters: "Cambridge, Massachusetts, United States (original company)",
    summary:
      "American company founded on Edwin Land's polarizing sheet that created instant photography, and whose 1972 SX-70 folding SLR carried a four-element taking lens.",
    history:
      "Polaroid Corporation was formed in Cambridge, Massachusetts, in 1937, when Land-Wheelwright Laboratories, the earlier company of Edwin H. Land and George W. Wheelwright III, was reincorporated. Land demonstrated instant photography in February 1947, and the first Land Camera, the Model 95, went on sale in Boston in November 1948.\n\nThe SX-70, introduced in 1972, was a folding single-lens reflex that ejected a self-developing integral print automatically. William T. Plummer, who joined Polaroid in 1969, worked on the camera with Land and the lens designer James G. Baker. Baker's US 3,695,750, assigned to Polaroid and granted in 1972, describes the four-element lens with a movable front element that is the source of the SX-70 entry in this catalog.\n\nKodak entered instant photography in 1976. Polaroid sued for patent infringement, and the court ordered Kodak to stop its instant business and awarded Polaroid $909.5 million.\n\nThe original corporation filed for bankruptcy in October 2001, and most of its business, including the name, was sold. A successor company filed again in December 2008. The brand later passed to the owners of the Impossible Project's instant-film business, which used the name Polaroid Originals before becoming simply Polaroid in March 2020.",
    notableDesigns: "Land Camera Model 95, SX-70 folding SLR and its 116mm f/8 lens",
  },
  "meyer-optik-goerlitz": {
    founded: 1896,
    headquarters: "Görlitz, Germany; modern revival associated with OPC Optics in Bad Kreuznach and Hamburg",
    summary:
      "Historic German optical maker from Görlitz whose Trioplan, Primoplan, Orestor, Orestegor, and Domiplan lenses became cult manual-focus optics, with a modern brand revival built around updated classic formulas.",
    history:
      "Meyer Optik Görlitz began on April 1, 1896, when optician Hugo Meyer and businessman Heinrich Schätze founded the Optisch-Mechanische Industrie-Anstalt Hugo Meyer & Co. in Görlitz. Early success came from Aristostigmat and Euryplan-related optics, and the firm expanded into photographic and projection lenses before World War I. In 1920 Meyer began working with former Zeiss designer Paul Rudolph, gaining access to the Plasmat patent family and strengthening its position in high-speed and anastigmatic lens design.\n\nBy the 1930s the company, renamed Optische und Feinmechanische Werke Hugo Meyer & Co., was a major lens producer. Postwar East German nationalization turned it into VEB Feinoptisches Werk Görlitz, and the Meyer name remained visible on many M42, Exakta, Praktica, and medium-format lenses through the 1950s and 1960s. The Trioplan triplets became famous for bright-edged out-of-focus highlights, while Primoplan, Orestor, Orestegor, Lydith, and Domiplan lenses made Meyer a practical alternative to Carl Zeiss Jena in the East German camera ecosystem.\n\nIndustrial consolidation absorbed Meyer into VEB Pentacon in 1968 and later into the Carl Zeiss Jena combine. The Meyer-Optik name disappeared from new lenses after the early 1970s, and the briefly independent post-reunification Feinoptisches Werk Görlitz GmbH closed in 1991. The brand was revived in 2014 by net SE/Globell through crowdfunded reinterpretations, collapsed again during the 2018 insolvency, and was subsequently acquired by OPC Optical Precision Components Europe. The modern Meyer Optik Görlitz line focuses on German-assembled character lenses inspired by the Trioplan, Primoplan, and other historic formulas.",
    notableDesigns:
      "Trioplan 100mm f/2.8, Trioplan 50mm f/2.9, Primoplan 58mm f/1.9, Orestor 135mm f/2.8, Orestegor 200mm f/4, Lydith 30mm f/3.5, Domiplan 50mm f/2.8",
  },
  // Founders, Crown Optical, Pro-Jex, Super-Lite series, Repp's 1938 exit, John R. Miles, Hilux, London, Beseler:
  // https://deltalenses.com/the-projection-optics-story/
  // 1918 founding by Repp, State Street and Lyell Avenue addresses, Beseler ownership (Kingslake, 1974):
  // https://www.graflex.org/articles/kingslake/
  // Repp's patents:
  // https://patents.google.com/patent/US1415002A/en
  // https://patents.google.com/patent/US1479251A/en
  "projection-optics": {
    founded: 1918,
    headquarters: "Rochester, New York, United States (historical optical works)",
    summary:
      "American maker of motion-picture projection lenses, founded in Rochester, New York, in 1918 and known for the Super-Lite series and the later Hilux and Super-Hilux lenses.",
    history:
      "Projection Optics Company was founded in Rochester in 1918 by the lens designer William H. Repp with William Fouquet and a partner named Kirchgesser, who had worked together at the Crown Optical Company. The firm started at 203 State Street, Crown Optical's address from 1917, and moved to 330 Lyell Avenue in 1930. Its main products were projection lenses for professional motion-picture projectors.\n\nRepp designed the early lenses. His US 1,415,002, filed in 1920 and granted in 1922 with the company as assignee, describes a four-element f/2.2 projection objective arranged so that other focal lengths needed only two new curves; lenses sold as Pro-Jex were advertised from 1920. His second patent, US 1,479,251, filed in 1922 and granted to him in 1924, is an f/2.2 lens of two cemented doublets for motion-picture projectors and the design of the Super-Lite, a name first used in a 1922 advertisement for a series launched in 1923. The two patents are the sources of the Projection Optics entries in this catalog.\n\nThe Super-Lite was made in several diameters, from Series I to Series IV, and the Bi-Focal Super-Lite, a varifocal projection lens, followed at f/2.5 in 1929 and was later made at f/2. Repp sold his shares in 1938, and later designs came from the outside firm of John R. Miles. The uncemented f/1.8 Hilux succeeded the Super-Lite in the early 1950s, followed by the Super-Hilux in 1955 and an f/1.4 Super-Hilux announced at the end of 1957. The company also made anamorphic projection lenses, 8 mm and 16 mm projection lenses, slide-projector lenses and overhead projectors.\n\nProjection Optics opened a London subsidiary in 1955. It was later bought by Beseler and continued under its new owner as a largely autonomous business making projection lenses.",
    notableDesigns:
      "Pro-Jex, Super-Lite Series I–IV, Bi-Focal Super-Lite, Super-Lite III C, Hilux, Super-Hilux, Super-Hilux f/1.4",
  },
  samyang: {
    founded: 1972,
    headquarters: "Changwon and Gwacheon, South Korea",
    summary:
      "South Korean third-party lens manufacturer, now LK Samyang, known for affordable manual-focus primes, Rokinon-branded export lenses, XEEN cinema optics, and an expanding autofocus mirrorless lineup.",
    history:
      "Samyang's optical business was incorporated in 1972 as Korea WAKO Co., Ltd. and became Samyang Optical Co., Ltd. in 1979. The company built its early reputation as a supplier of manual-focus lenses, CCTV optics, and private-label lenses sold under regional names including Rokinon, Bower, Pro-Optic, Vivitar, Opteka, and others. The company name changed to Samyang Optics in 2002, and the current corporate name LK Samyang was adopted in 2024.\n\nFor photographers outside Korea, Samyang became especially visible in the late DSLR era with inexpensive but optically ambitious manual-focus primes: the 8 mm fisheye, 14 mm f/2.8 ultra-wide, 24 mm f/1.4, 35 mm f/1.4, 85 mm f/1.4, 100 mm macro, 135 mm f/2, and 24 mm tilt-shift. These lenses often traded autofocus and electronic integration for strong optical performance at low prices, making them popular with landscape, astro, video, and adapted-lens users.\n\nSamyang expanded into cinema lenses with VDSLR and XEEN lines, then into native autofocus mirrorless lenses beginning with Sony E-mount full-frame designs in the mid-2010s. The company joined the L-Mount Alliance in 2023 and now ships autofocus lenses across Sony E, Nikon Z, Fujifilm X, Canon RF/RF-S, and L-mount families, while still maintaining manual-focus and cine product lines.",
    notableDesigns:
      "14mm f/2.8 ED AS IF UMC, 85mm f/1.4, 135mm f/2 ED UMC, 24mm f/3.5 Tilt-Shift, XP 14mm f/2.4, AF 35mm f/2.8 FE, AF 35-150mm f/2-2.8, XEEN cinema primes",
  },
  // Company chronology: https://japb.net/business/company-profiles/schacht/
  // Career dates, Edixa supply and badge names: https://camera-wiki.org/wiki/Schacht
  // Bertele's work for Schacht (citing Thiele 2007): https://en.wikipedia.org/wiki/Ludwig_Bertele
  // Period brochures and manuals: https://allphotolenses.com/pdf/c_123.html
  schacht: {
    founded: 1948,
    headquarters: "Ulm, Germany; originally Munich",
    summary:
      "German maker of interchangeable photographic lenses, founded by Albert Schacht in Munich in 1948 and based in Ulm from 1954, known for the Travenar, Travegon and Travelon families.",
    history:
      "Albert Schacht spent the years from 1919 to 1946 in management at German optical firms, including Carl Zeiss and Zeiss Ikon, and by one account was technical director at Steinheil in Munich from 1939 to 1946. He founded his own company, A. Schacht, in Munich in 1948. The firm moved to Ulm in 1954, and the engraving on its lenses changed from 'A. Schacht München' to 'A. Schacht Ulm', so its lenses carry the branding of both locations.\n\nSchacht made interchangeable lenses for 35 mm cameras rather than cameras of its own, supplying Exakta, Leica thread, M42 and Praktina mounts. Several lenses were standard equipment for the Edixa Reflex and carry Edixa-prefixed names, and a version of the Travegon was sold for Alpa as the Alpagon. The firm also made enlarger lenses.\n\nThe lens families took the names Travenar, Travegon, Travelon, Travegar and Travenon, sometimes combined with the name of the camera system they were built for. They ranged from the Travegon 35mm f/3.5 wide-angle through the Travenar 50mm f/2.8, the fast S-Travelon 50mm f/1.8 and the close-focusing M-Travenar 50mm f/2.8 to the Travenar 90mm and 135mm short telephotos and the Tele-Travelon 200mm. Ludwig Bertele, by then working as an independent designer in Switzerland, developed objectives for Schacht.\n\nThe company was acquired by another industrial group in 1967. In 1969 its optics division was sold on to Will of Wetzlar, and the Schacht machinery was dispersed among Will's facilities. Manufacture of Schacht lenses ended in 1970.",
    notableDesigns:
      "Travegon 35mm f/3.5, Travenar 50mm f/2.8, S-Travelon 50mm f/1.8, M-Travenar 50mm f/2.8, Travenar 90mm f/2.8, Travenar 135mm f/3.5, S-Travenar 135mm f/2.8",
  },
  // Emil Busch and the Duncker founding (NDB 3, 1957): https://www.deutsche-biographie.de/sfz11230.html
  // Company chronology: https://collection.sciencemuseumgroup.org.uk/people/cp105648/emil-busch-ag
  // 1872 company name and Pantoskop: https://stereoscopyhistory.net/compendium/emil-busch
  // Karl Martin, Omnar and Bis-Telar (1911 Encyclopædia Britannica, "Photography"):
  // https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Photography
  // Martin's patent and its assignee: https://patents.google.com/patent/US759537A/en
  busch: {
    founded: 1800,
    headquarters: "Rathenow, Germany",
    summary:
      "German optical works in Rathenow, led from 1845 by Emil Busch, which made spectacle lenses, opera glasses, binoculars, cameras and photographic lenses, among them the Pantoskop wide-angle objective of 1865.",
    history:
      "The firm descends from the Königlich Privilegierte Rathenowische Optische Industrie-Anstalt, which the Rathenow pastor Johann Heinrich August Duncker founded in 1800. His son Eduard Duncker led it after him, and in 1845 Eduard handed the management to his nephew Emil Busch (1820–1888), who had joined the firm in 1840. Busch turned the workshop into an industrial operation, introducing steam power in 1846 and building new machines for grinding spectacle and optical lenses. Its opera glasses gave the firm an international reputation.\n\nBusch began making photographic cameras in 1852. Production of the Pantoskop (also spelled Pantoscop), a wide-angle objective he developed, began in 1865, and the lens became widely praised. In 1872 Busch converted the company into a joint-stock company, the Rathenower Optische Industrie-Anstalt vormals Emil Busch AG. He also supported the founding of the Schott optical glassworks in Jena, and he died in Rathenow in 1888.\n\nKarl Martin of the Busch works showed in 1902 that separated lenses of the older optical glasses could give an objective corrected spherically, chromatically and for astigmatism, and the firm issued the Omnar anastigmat on that principle the same year, first at f/7.7 and later at f/5.5 and f/4.5. Martin's US 759,537, filed in 1901 and granted in 1904 with the firm as assignee, is the source of the Emil Busch 210mm f/11 entry in this catalog. The Bis-Telar telephoto followed at f/9 in 1905 and at f/7 in 1908.\n\nThe company was renamed Emil Busch AG Optische Industrie in 1908. Carl Zeiss acquired a majority of its shares in the late 1920s, after which Busch stopped making photographic lenses but continued to make cameras. In 1946 the business became the state-owned Rathenower Optische Werke GmbH, and from 1948 VEB Rathenower Optische Werke, which later became part of VEB Carl Zeiss Jena.",
    notableDesigns:
      "Pantoskop wide-angle objective, Omnar anastigmat, Bis-Telar telephoto, opera glasses, Galilean and prism binoculars",
  },
  // J. H. and T. R. Dallmeyer (1911 Britannica): https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Dallmeyer,_John_Henry
  // Lens dates (1911 Britannica, Photography): https://en.wikisource.org/wiki/Page:EB1911_-_Volume_21.djvu/533
  // https://en.wikisource.org/wiki/Page:EB1911_-_Volume_21.djvu/534
  // https://en.wikisource.org/wiki/Page:EB1911_-_Volume_21.djvu/535
  // https://en.wikisource.org/wiki/Page:EB1911_-_Volume_21.djvu/536
  // Founding after Ross's death: https://en.wikipedia.org/wiki/Ross_(optics)
  // Company registration, works and 1974 sale: https://www.gracesguide.co.uk/J._H._Dallmeyer
  // Later owners: https://collection.sciencemuseumgroup.org.uk/people/cp35932/j-h-dallmeyer-ltd
  // Bergheim lens: https://en.wikipedia.org/wiki/Thomas_Rudolphus_Dallmeyer
  dallmeyer: {
    founded: 1860,
    headquarters: "London, England",
    summary:
      "London optical firm founded by John Henry Dallmeyer, son-in-law of Andrew Ross, known for portrait, landscape and rectilinear photographic lenses, photoheliographs, and the telephoto lens his son Thomas Rudolphus Dallmeyer patented in 1891.",
    history:
      "John Henry Dallmeyer was born in Loxten, Westphalia, in 1830 and apprenticed to an optician in Osnabrück. He came to London in 1851, worked for the optician W. Hewitt and then for Andrew Ross, who engaged him as scientific adviser to test and finish high-grade instruments, and he married Ross's second daughter, Hannah. When Ross died in 1859, Dallmeyer inherited a third of his fortune and the telescope-making part of the business, and in 1860 he set up his own optical firm in London.\n\nDallmeyer moved from astronomical work to photographic lenses. His Quick Acting portrait lenses date from 1860, the Triple Achromatic from 1861, the Wide Angle Landscape lens from 1865, and the Patent Portrait Lens and the Wide Angle Rectilinear from 1866. Within a year of Steinheil's Aplanat of 1866 came the Rapid Rectilinear, an f/8 symmetrical doublet built on the same principle. Dallmeyer also built photoheliographs for the Wilna observatory in 1863, Harvard College Observatory in 1864 and the British government in 1873. Ill health led him to give up supervising the workshops around 1880, and he died at sea off New Zealand on 30 December 1883.\n\nHis son Thomas Rudolphus Dallmeyer (1859–1906) took over the business. He patented the first practical telephoto lens in 1891, wrote the standard text Telephotography in 1899, and was president of the Royal Photographic Society from 1900 to 1903. The firm was registered as J. H. Dallmeyer Ltd in 1892, and from 1896 it issued H. L. Aldis's Stigmatic anastigmats in series.\n\nBy 1922 the company had a factory at Church End Works in Willesden, north-west London, and in both World Wars it made gun sights and other military equipment. Lens manufacture continued into the 1970s. Watshams bought J. H. Dallmeyer Ltd in 1974, and the business later passed through other optical groups into Thales.",
    notableDesigns:
      "Triple Achromatic, Wide Angle Landscape, Patent Portrait Lens, Wide Angle Rectilinear, Rapid Rectilinear, Rapid Landscape, telephoto lens, Stigmatic, Dallmeyer-Bergheim soft-focus portrait lens",
  },
  // Carl Paul Goerz (NDB 6, 1964): https://www.deutsche-biographie.de/sfz21445.html
  // Emil von Höegh (NDB): https://www.deutsche-biographie.de/sfz32800.html
  // Company chronology: https://collection.sciencemuseumgroup.org.uk/people/cp1132/c-p-goerz
  // https://collection.sciencemuseumgroup.org.uk/people/cp133159
  // Schöneberg start, Friedenau works, 1893 licences: https://de.wikipedia.org/wiki/Optische_Anstalt_C._P._Goerz
  // American company: https://en.wikipedia.org/wiki/Goerz_(company)
  // Doppel-Anastigmat dates (1911 Britannica): https://en.wikisource.org/wiki/Page:EB1911_-_Volume_21.djvu/535
  // Dagor name after 1904: https://collection.sciencemuseumgroup.org.uk/objects/co8939872/a-double-anastigmat-series-iii-dagor-lens
  // Hypergon patent: https://collection.sciencemuseumgroup.org.uk/objects/co8210853/hypergon-dopel-anastigmat-wide-angle-lens-serie-x-no-1
  // Celor: https://en.wikipedia.org/wiki/Emil_von_H%C3%B6egh
  // Dogmar: https://patents.google.com/patent/US1108307A/en; attribution follows the qualified source discussion in the lens analysis.
  goerz: {
    founded: 1886,
    headquarters: "Berlin-Friedenau, Germany",
    summary:
      "Berlin optical company founded by Carl Paul Goerz in 1886, maker of Emil von Höegh's Doppel-Anastigmat (Dagor) and Hypergon lenses, Anschütz focal-plane cameras and military optics, which merged into Zeiss Ikon in 1926.",
    history:
      "Carl Paul Goerz (1854–1923) trained at Emil Busch's optical works in Rathenow from 1870 to 1873 and then travelled as a salesman for optical and precision-mechanics firms. In 1886 he started a mail-order business in Berlin for mathematical instruments and drawing equipment, and he added cameras to its range in 1887. In 1888 he took over F. A. Hintze's workshop in Schöneberg and began making cameras himself, and in 1889 he acquired the rights to Ottomar Anschütz's focal-plane shutter. From 1890 the firm traded as Optische Anstalt C. P. Goerz.\n\nIn 1892 Emil von Höegh (1865–1915) came to Goerz with the design for a new anastigmat, and the firm hired him at once. Goerz secured the patent in 1892 and issued the Doppel-Anastigmat in 1893, the first symmetrical anastigmat to combine a flat, astigmatism-free field with wide coverage; after 1904 it was sold as the Dagor. Licences went to Ross in London and Karl Fritsch in Vienna in 1893, and the firm completed its 100,000th lens in 1901. Von Höegh also designed the Hypergon, a 135-degree wide-angle patented in 1900, and the Celor, before leaving Goerz in 1902.\n\nThe company became a joint-stock company in 1903, with its works on Rheinstraße in Berlin-Friedenau, and set up a military department the same year. By then it had sales branches or factories in Paris (from 1893), London (from 1899) and New York, with St Petersburg and others to follow. A film factory in Berlin-Zehlendorf was added in 1908, and the workforce grew to about 2,500 by 1911 and roughly 10,000 by 1917, much of it making military optics.\n\nThe loss of military work after the First World War left the company in financial difficulty. In 1926 it merged with Ica, Contessa-Nettel and Ernemann to form Zeiss Ikon, and Goerz lens production largely ended. The New York company, the C. P. Goerz American Optical Company, was independent of the merger and continued to make lenses until Schneider Optics took it over in 1972.",
    notableDesigns:
      "Doppel-Anastigmat (Dagor), Hypergon wide-angle, Celor, Dogmar, Goerz-Anschütz focal-plane camera, Tenax cameras",
  },
  // Company chronology and works: Rudolf Kingslake, The Rochester Camera and Lens Companies (1974).
  // https://www.graflex.net/articles/kingslake/
  // Founding, lens manufacture and closure: https://collection.sciencemuseumgroup.org.uk/people/cp101684/wollensak
  // Cine lens families and Bolex distribution: https://bolexcollector.org/original/lenses/40wollensak
  // Velostigmat line: https://alphaxbetax.com/Wollensak%20Lens%20and%20Shutter%20Compendium/
  wollensak: {
    founded: 1899,
    headquarters: "Rochester, New York, United States",
    summary:
      "American optical company founded in Rochester in 1899, maker of photographic shutters, still-camera lenses and the Cine Velostigmat and Cine Raptar motion-picture lens families.",
    history:
      "Andrew Wollensak worked as a machinist and foreman at Bausch & Lomb before founding Rauber and Wollensak in 1899 with his brother John and financial backing from Stephen Rauber. The Rochester firm initially made photographic shutters. After Rauber died in 1901 it became the Wollensak Optical Company, and in 1902 it added lens manufacture.\n\nThe purchase of the Rochester Lens Company in 1905 brought the Royal anastigmat line. Andrew Wollensak designed the Optimo shutter in 1909, and it remained on sale until 1930. The business moved to Clinton Avenue North in 1913, to Hudson Avenue in 1924 and into larger premises nearby in 1938.\n\nWollensak made lenses for still photography and introduced the Cine Velostigmat and Cine Raptar families for motion-picture cameras. After the Second World War the American Bolex Company offered Wollensak alongside Kern lenses. The cine range included lenses for both 8 mm and 16 mm cameras.\n\nThe company supplied military optical equipment during the Second World War and employed more than 1,200 people at its 1958 peak. Later ownership included Revere Camera Company and 3M. Wollensak ceased operations in 1972.",
    notableDesigns: "Optimo shutters, Royal anastigmats, Velostigmat, Cine Velostigmat and Cine Raptar lenses",
  },
  // Andrew and Thomas Ross (Darwin Correspondence Project): https://epsilon.ac.uk/view/dcp-data/nameregs/nameregs_4081
  // https://epsilon.ac.uk/view/dcp-data/nameregs/nameregs_4085
  // Apprenticeship and early addresses: https://www.gracesguide.co.uk/Andrew_Ross
  // Thomas Ross's death: https://www.gracesguide.co.uk/Thomas_Ross_(1818-1870)
  // Company names and dates: https://collection.sciencemuseumgroup.org.uk/people/cp29165/ross-and-company
  // https://collection.sciencemuseumgroup.org.uk/people/cp35931/ross-limited
  // https://www.gracesguide.co.uk/Ross
  // Clapham works, wartime and 1975 sale: https://claphamsociety.com/article/25-from-ross-to-experian/
  // Licences, Mill Hill and Avimo: https://en.wikipedia.org/wiki/Ross_(optics)
  // Lens dates (1911 Britannica, Photography): https://en.wikisource.org/wiki/Page:EB1911_-_Volume_21.djvu/534
  // https://en.wikisource.org/wiki/Page:EB1911_-_Volume_21.djvu/535
  // Xpres: https://collection.sciencemuseumgroup.org.uk/objects/co8092587/xpres-lens-6-inch
  ross: {
    founded: 1830,
    headquarters: "London, England; works at Clapham Common from the 1890s",
    summary:
      "London optical firm founded by Andrew Ross in 1830, maker of microscopes, telescopes and some of the earliest English photographic lenses, which later built Zeiss and Goerz anastigmats under licence and became Ross Ltd and then Ross Ensign.",
    history:
      "Andrew Ross (1798–1859) was apprenticed to the London optician John Corless from 1813 and set up his own business in Clerkenwell in 1830. Around 1837 to 1841 he made microscope objectives to Joseph Jackson Lister's new design, and he was a founder member of the Microscopical Society of London in 1841. From about 1840 he also made camera lenses of two achromatic groups; the lens he made for H. Collen was the first corrected so that its visual and chemical foci coincided.\n\nWhen Andrew Ross died in 1859 his son Thomas took over the business, which became Ross & Co., while his son-in-law John Henry Dallmeyer inherited the telescope side and set up his own firm. Thomas Ross issued the Actinic Triplets in 1861 and the Actinic Doublets in 1864; the doublets, modelled on the Collen lens, were unsymmetrical and faster than Harrison's Globe lens. Thomas Ross died in 1870. In 1888 H. L. H. Schroeder designed the Concentric lens for the firm, a flat-field, astigmatism-free symmetrical doublet issued in 1892.\n\nIn the 1890s Ross made Zeiss and Goerz lenses under licence for Britain and its empire, taking the English licence for Zeiss's anastigmats in 1890 and for the Goerz Doppel-Anastigmat in 1893. The company bought premises on Clapham Common North Side in 1891 and was floated as Ross Ltd in 1897. During the First World War the government took its entire output and placed it in charge of the Zeiss factory at Mill Hill, and in 1915–16 Ross put up a new factory building at Clapham. Its later camera lenses included the Xpres series.\n\nRoss merged with Barnet Ensign in 1948 to form Barnet Ensign Ross, renamed Ross Ensign in 1954, and stopped making cameras in 1961 while continuing binoculars and other optics. The company was sold in 1975, when manufacturing at Clapham ended, and the business passed to Avimo, later part of Thales.",
    notableDesigns:
      "Actinic Triplet, Actinic Doublet, Rapid Symmetrical, Portable Symmetrical, Concentric lens, Xpres, Goerz Double Anastigmat under licence",
  },
  // Firm history (Deutsches Museum archive finding aid FA 005, 2023):
  // https://www.deutsches-museum.de/assets/Forschung/Archiv/Download/Findbuecher_PDF/FA_005_Steinheil.pdf
  // Hugo Adolph Steinheil (NDB 25, 2013): https://www.deutsche-biographie.de/117657867.html
  // Periskop, Aplanat and Orthostigmat (1911 Britannica, Photography):
  // https://en.wikisource.org/wiki/Page:EB1911_-_Volume_21.djvu/534
  // https://en.wikisource.org/wiki/Page:EB1911_-_Volume_21.djvu/536
  // Company record: https://collection.sciencemuseumgroup.org.uk/people/cp116351
  steinheil: {
    founded: 1855,
    headquarters: "Munich, Germany; Ismaning from 1969",
    summary:
      "Munich optical and astronomical works founded by Carl August von Steinheil in 1855, whose Periskop, Aplanat, Antiplanet and Orthostigmat lenses shaped nineteenth-century photographic optics, and which later made Cassar, Quinar and Culminar lenses alongside telescopes, spectrographs and military optics.",
    history:
      "Carl August von Steinheil (1801–1870), astronomer, physicist and telegraph pioneer, registered the Optische und astronomische Werkstätte C. A. Steinheil in Schwabing, near Munich, in March 1855. His son Hugo Adolph Steinheil (1832–1893) did most of the optical calculation, and his elder son Eduard joined in 1860 to run the technical and commercial side. The workshop moved into Munich in 1862. In 1865 Carl August withdrew and Adolph bought the business, sharing it with Eduard, and from 1 January 1868 it traded as C. A. Steinheil Söhne.\n\nApplying Philipp Ludwig von Seidel's methods of ray calculation, the firm brought out the Periskop in 1865, a nearly distortion-free wide-angle of two simple crown menisci around a central stop, and in 1866 Adolph Steinheil's Aplanat, which applied the same symmetrical principle with achromatized components. The Aplanat won a gold medal at the 1867 Paris exhibition, and wide-angle, reproduction and portrait forms followed until 1896. Adolph introduced the Antiplanet in 1881. In March 1893 the firm completed the six-element Orthostigmat anastigmat, but C. P. Goerz had filed a similar design three months earlier and the German patent was delayed, so the lens was first produced at a Paris branch, C. A. Steinheil fils, opened in 1895.\n\nAdolph died in November 1893, and his son Rudolf Steinheil (1865–1930), co-owner since 1890, led the firm. The Orthostigmat Type II entered production in 1896, followed by the Triplar portrait lens, the four-element Unofocal, the Cassar triplet from 1919 and the Quinar of 1925, alongside large observatory objectives and spectrographs. After Rudolf's death the firm passed to his five daughters and became Optische Werke C. A. Steinheil Söhne GmbH in 1937; its postwar range included binoculars, spectrographs, the Casca 35 mm camera and Culminar lenses.\n\nThe American Elgeet Optical Company bought a controlling share in 1962 and sold it to Lear Siegler in 1963. The business was reorganized as Steinheil-Lear Siegler AG from 1968, moved to Ismaning by the end of 1969 and concentrated on military, surveying and industrial optics. British Aerospace bought it in 1987 as Steinheil Optronik and closed it in 1995.",
    notableDesigns: "Periskop, Aplanat, Antiplanet, Orthostigmat, Triplar, Unofocal, Cassar, Quinar, Culminar",
  },
  samsung: {
    founded: 1938,
    headquarters: "Suwon and Seoul, South Korea",
    summary:
      "South Korean electronics group whose Samsung Electronics imaging division built compact cameras, Pentax-partnered DSLRs, and the ambitious NX mirrorless system with native APS-C and NX Mini lenses.",
    history:
      "Samsung began as a trading company in 1938, while Samsung Electronics, the business behind the NX camera system, was founded in 1969. Samsung entered consumer imaging through compact film and digital cameras, then worked with Pentax on GX-series DSLRs before developing its own mirrorless platform. The result was the NX system, launched publicly with the NX10 in 2010: an APS-C mirrorless camera line using a short-flange Samsung NX mount and electronically coupled native lenses.\n\nSamsung's NX lens program was unusually broad for a short-lived system. Early lenses included the 30 mm f/2 pancake, 18-55 mm OIS, and 50-200 mm OIS; later designs added compact pancakes, macros, portrait primes, and premium S-series zooms. The i-Function control concept put camera settings behind a lens-mounted button and focus-ring interface, an attempt to make lens handling part of the camera's main control language.\n\nThe NX1 and NX500 generation showed how much sensor, processor, video, and autofocus technology Samsung could bring to cameras, and lenses such as the 16-50 mm f/2-2.8 S and 50-150 mm f/2.8 S made the system credible beyond entry-level mirrorless. Samsung withdrew from dedicated camera markets in the mid-2010s and the NX system became dormant, but the optical work remains a compact example of a major electronics company briefly building a complete interchangeable-lens ecosystem from scratch.",
    notableDesigns:
      "NX 30mm f/2 pancake, NX 16mm f/2.4, NX 45mm f/1.8, NX 85mm f/1.4 ED SSA, NX 60mm f/2.8 Macro OIS, NX 16-50mm f/2-2.8 S, NX 50-150mm f/2.8 S, NX Mini lenses",
  },
  tamron: {
    founded: 1950,
    headquarters: "Saitama City, Saitama, Japan",
    summary:
      "Japanese optical manufacturer known for interchangeable third-party camera lenses, the adaptable T-mount and Adaptall systems, SP performance optics, long-running 90 mm macro lenses, and compact high-ratio zooms.",
    history:
      "Tamron began in November 1950 in Urawa, now part of Saitama City, as Taisei Optical Equipment Manufacturing, founded by Fujio Watanabe and Takeyuki Arai to make camera and binocular lenses. The business was incorporated in 1952, when optical designer Uhyoue Tamura joined and helped establish its design department. His surname inspired the Tamron trademark registered in 1958; Taisei Optical adopted Tamron Co., Ltd. as its corporate name in 1970.\n\nThe company built its early interchangeable-lens identity around mount flexibility and practical zoom design. It developed the T-mount system in 1957, began mass-producing its affordable 95-205 mm f/6.3 telephoto zoom in 1959, introduced Adapt-A-Matic in the 1960s, and followed with Adaptall in 1976. The SP, or Super Performance, series arrived in 1979, the same era that produced the first SP 90 mm f/2.5 macro. That 90 mm line became a Tamron signature, evolving through autofocus, 1:1 reproduction, internal focusing, VC stabilization, and mirrorless versions.\n\nTamron expanded beyond interchangeable still-camera lenses into broadcast, surveillance, automotive, medical, and industrial optics. It acquired Bronica in 1995 and merged that medium-format camera company into Tamron in 1998. In photography, the company helped popularize compact all-in-one zooms, then broadened its premium SP primes and zooms and built extensive native mirrorless ranges. Modern lenses such as the 28-75 mm f/2.8, 35-150 mm f/2-2.8, and 150-600 mm continue its role as a major independent alternative to camera-system manufacturers.",
    notableDesigns:
      "T-mount, Adapt-A-Matic, Adaptall and Adaptall-2, SP 90mm Macro series, SP AF 60mm f/2 Di II Macro, SP AF 180mm f/3.5 Di Macro, 28-200mm all-in-one zoom, 28-75mm f/2.8, 35-150mm f/2-2.8, SP 150-600mm",
  },
  /* Applicant, address, inventor and filing dates: CN 119148346 A (filed 2024-11-12), CN 119667909 A (filed 2025-01-23),
   * CN 224176794 U.
   * Launch and founders: https://petapixel.com/2025/04/07/new-company-songraw-unveils-first-lens-full-frame-af-50mm-f-1-2-moonlit/
   * https://www.cined.com/songraw-af-50mm-f-1-2-moonlit-full-frame-prime-lens-for-sony-e-nikon-z-and-l-mount-released/
   * Apochromatic claim: https://phillipreeve.net/blog/review-songraw-50mm-1-2-moonlit/
   * 85mm and company profile: https://www.cined.com/songraw-moonlit-85mm-f-1-2-lens-announced-challenging-the-85mm-classics/
   * https://petapixel.com/2025/09/16/songraw-expands-its-moonlit-lens-series-with-the-85mm-f-1-2/
   * CP+ 2026 finishes and launch prices: https://phototrend.fr/2026/03/cp-plus-2026-songraw-af-85-mm-f-12-et-50-mm-f-12-v2/
   * Simplified editions: https://www.imaging-resource.com/news/songraw-moonlit-simplified-lenses-cut-price-of-f-1-2-primes/
   * MS review: https://dustinabbott.net/2026/09/songraw-af-85mm-f1-2-ms-review/
   */
  songraw: {
    headquarters: "Shenzhen, China",
    summary:
      "Chinese lens maker that launched in 2025 with the Moonlit series of full-frame f/1.2 autofocus primes for Sony E and Nikon Z mounts, later joined by lighter, lower-priced silver editions of the same designs.",
    history:
      "SongRaw is the brand of Shenzhen Songruo Photography Equipment Co., Ltd., based in the Bantian area of Shenzhen's Longgang district, which files its optical patents. Press coverage describes the founders as former engineers and lens designers with backgrounds in the camera-equipment industry; the company makes only lenses and runs its own factory. Its application for a 50mm f/1.2 design was filed in November 2024 and one for an 85mm f/1.2 design in January 2025, both naming Chang Yuwen as inventor.\n\nThe brand's first lens, the AF 50mm f/1.2 Moonlit, was announced in April 2025, and SongRaw described it as the first Chinese full-frame 50mm f/1.2 autofocus lens for mirrorless cameras. It has 15 elements in 10 groups with two aspherical elements, a 13-blade diaphragm, an aperture ring that can be declicked and a stepping-motor (STM) autofocus drive, and SongRaw's marketing describes its colour correction as apochromatic. The Sony E version came first, with Nikon Z and L-mount versions announced alongside it.\n\nThe AF 85mm f/1.2 Moonlit followed at IBC in September 2025 at US$1,299. It uses 18 elements in 10 groups, among them one aspherical, five ED and eleven high-index elements. At CP+ in 2026 SongRaw showed silver versions of both lenses alongside the black Moonlit finish: lighter aluminium bodies without an aperture ring. At NAB in April 2026 these were presented as simplified editions with the same optical designs, priced at about half the originals; the silver 85mm is sold as the AF 85mm f/1.2 MS.\n\nSongRaw's patents CN 224176794 U and CN 119667909 A are the sources of the AF 50mm f/1.2 Moonlit and AF 85mm f/1.2 MS entries in this catalog.",
    notableDesigns: "AF 50mm f/1.2 Moonlit, AF 85mm f/1.2 Moonlit, AF 85mm f/1.2 MS",
  },
  /* Thypoch product pages; patent applicant per CN 118244463 A and CN 118534627 A.
   * https://thypoch.com/en/simera/50mm
   * https://thypoch.com/en/ksana/21mm
   * Parent group and brand dates: https://www.dzoptics.com/en/
   * Thypoch newsroom releases, read 2026-11-16 (https://thypoch.com/en/newsroom/<n>): 8 brand debut, 6 first Simera
   * lenses, 24 mirrorless mounts, 25 Eureka 50mm, 31 Simera 50mm, 34 Simera-C, 112 Simera 21mm, 115 Ksana 21mm,
   * 117 Eureka 28mm, 118 Voyager 24-50mm, 119 Ksana 35mm, 126 Simera-C 100mm.
   * Simera 75mm: https://www.digitalcameraworld.com/cameras/lenses/thypoch-unveils-the-simera-75mm-f-1-4-a-classic-medium-telephoto-for-leica-m-mount
   */
  thypoch: {
    founded: 2023,
    headquarters: "Shenzhen, China",
    summary:
      "Chinese lens brand launched in 2023 by Shenzhen Dongzheng Optical Technology, known for compact manual-focus rangefinder-style primes, chiefly for Leica M mount, sold in the Simera, Eureka, and Ksana lines.",
    history:
      "Thypoch is the consumer-optics brand of Shenzhen Dongzheng Optical Technology Co., Ltd. (DZO Group), which files its optical patents. The group was established in Shenzhen in 2013 and also sells machine-vision lenses as DZOPTICS and cinema lenses as DZOFILM; it dates the Thypoch brand to 2023. The name combines 'thy' and 'epoch'.\n\nThe brand debuted at Photopia Hamburg in 2023 with two manual-focus rangefinder lenses for Leica M, the Simera 28mm f/1.4 and Simera 35mm f/1.4, which went on sale that November. Both use floating elements for close focus. In May 2024 they were extended to Nikon Z, Fujifilm X, Sony E and Canon RF mounts, and a second series began with the collapsible Eureka 50mm f/2, a six-element double-Gauss design.\n\nThe Simera line grew with a 50mm f/1.4 in August 2024, a 75mm f/1.4 in February 2025 and a 21mm f/1.4 in July 2025. The Simera-C T1.5 cine primes, released at IBC 2024 in collaboration with DZOFILM, reuse the Simera optical formulas; 16mm and 100mm T1.9 lenses completed a seven-lens set in 2026.\n\nA third series, Ksana, opened in January 2026 with the compact Ksana 21mm f/3.5 and added a 35mm f/2 that May, and the Eureka 28mm f/2.8 was released in April 2026. In May 2026 Thypoch announced its first autofocus lens, the Voyager 24-50mm f/2.8 zoom for Sony E.",
    notableDesigns:
      "Simera 21mm f/1.4, Simera 28mm f/1.4, Simera 35mm f/1.4, Simera 50mm f/1.4, Simera 75mm f/1.4, Eureka 50mm f/2, Ksana 21mm f/3.5, Voyager 24-50mm f/2.8",
  },
  tokina: {
    founded: 1950,
    headquarters: "Tokyo, Japan",
    summary:
      "Japanese third-party lens maker, now part of Kenko Tokina, known for robust AT-X wide-angle zooms, macro lenses, and practical alternatives for Canon, Nikon, Sony, Fujifilm, and other camera systems.",
    history:
      "Tokina traces its origins to 1950 in Tokyo, with the Tokina lens brand emerging as a specialist third-party alternative for SLR photographers. The company built its reputation around solid mechanical construction and independent optical designs for the major 35 mm SLR mounts rather than around a proprietary camera system. That position made Tokina one of the classic third-party lens makers alongside Sigma, Tamron, Vivitar, and later Cosina-branded lines.\n\nThe AT-X series became Tokina's best-known photographic identity. Tokina often emphasized wide-angle and ultra-wide zooms, where lenses such as the AT-X 11-16 mm f/2.8, 12-24 mm f/4, 16-28 mm f/2.8, and 17 mm and 20 mm primes filled gaps in first-party lineups or offered more accessible alternatives. The 90 mm f/2.5 macro, nicknamed the Bokina by enthusiasts, became one of the company's cult lenses for its sharpness and rendering.\n\nKenko took over Tokina's sales operation in 1994, and Kenko and Tokina merged as Kenko Tokina Co., Ltd. in 2011. The modern Tokina line spans DSLR lenses, cinema lenses, surveillance and industrial optics, and mirrorless-native atx-m and FiRIN designs for Sony E, Fujifilm X, and other systems.",
    notableDesigns:
      "AT-X 90mm f/2.5 Macro, AT-X Pro 11-16mm f/2.8, AT-X 12-24mm f/4, AT-X 16-28mm f/2.8, FiRIN 20mm f/2 FE, atx-m mirrorless primes",
  },
  yashica: {
    founded: 1949,
    headquarters: "Nagano, Japan; later Kyocera and Hong Kong brand ownership",
    summary:
      "Japanese camera maker whose Yashikor, Yashinon, and Tomioka-linked optics supported popular TLRs, Electro rangefinders, M42 SLRs, and the Contax/Yashica SLR ecosystem before Kyocera exited cameras.",
    history:
      "Yashica began in December 1949 in Nagano as Yashima Seiki, a small company making components for electric clocks before moving into camera parts. Its first complete camera, the Yashimaflex twin-lens reflex, appeared in 1953, and the company soon became Yashima Optical Industry and then Yashica. The Yashica Mat TLRs, especially the Mat-124 and Mat-124G, made the brand a major affordable alternative in 6x6 roll-film photography.\n\nYashica's lenses were closely tied to Tomioka Optical Works. Early TLR and rangefinder lenses used Yashikor and Yashinon names, and in 1968 Yashica acquired Tomioka outright. The company moved into 35 mm rangefinders and SLRs, including M42 screw-mount cameras and the electronically controlled Electro 35 rangefinder, one of the most successful aperture-priority consumer cameras of the 1960s and 1970s.\n\nThe most important system-era shift came from Yashica's collaboration with Carl Zeiss in the 1970s. The Contax RTS launched in 1975 with the shared Contax/Yashica bayonet, pairing Zeiss-designed Contax lenses with Yashica bodies and Yashica ML lenses in a common mount. Kyocera acquired Yashica in 1983 and continued both Yashica and Contax lines, but exited camera production in 2005. The Yashica trademark later passed to Hong Kong-based owners, while the historical photographic legacy remains with the TLRs, Electro rangefinders, Tomioka-made Yashinon lenses, and C/Y SLR system.",
    notableDesigns:
      "Yashica Mat-124G, Yashica Electro 35, Yashinon DX and ML lenses, Yashica FX-3, Contax/Yashica C/Y mount, Tomioka-linked fast normal lenses",
  },
  leica: {
    founded: 1914,
    headquarters: "Wetzlar, Germany",
    summary:
      "German precision optical manufacturer renowned for the M-series rangefinder cameras and Summicron, Summilux, and APO-Summicron lens families, blending meticulous handcraft with advanced optical science at small production volumes.",
    history:
      "Leica's optical origins reach back to 1849, when mathematician and instrument maker Carl Kellner founded an Optisches Institut in Wetzlar; the workshop was acquired in 1869 by Ernst Leitz I, whose name it carried as Optische Werke Ernst Leitz for the next century. The company built microscopes and binoculars before engineer Oskar Barnack, working at Leitz, developed a compact 35 mm camera prototype (the Ur-Leica) in 1913–1914 to test motion-picture film outside the cine camera. The production Leica I, introduced at the Leipzig Spring Fair in 1925, established 35 mm photography as a serious medium and defined a new class of small, fast cameras for photojournalism, street photography, and scientific documentation.\n\nLeica's optical design heritage is inseparable from a succession of landmark lens computers. Max Berek created the original Leitz Elmar (1925), a Tessar-derivative four-element design, followed by the Hektor (1930) and Summar (1933) faster standards and the original Summicron 50 mm f/2 (1953) — the latter a collaboration with the recently-hired Walter Mandler. Mandler joined Ernst Leitz GmbH in 1946 and was transferred to Ernst Leitz Canada (ELCAN) in Midland, Ontario in 1952; from there he led the design of the Summicron-M 50 mm f/2 (1969 and 1979 revisions), the Summicron-M 90 mm f/2 (1980), the Summilux-M 35 mm f/1.4 (1961, pre-ASPH), and the Noctilux-M 50 mm f/1.0 (1976). The earlier aspherical Noctilux 50 mm f/1.2 (1966), the first production photographic lens with hand-ground aspherical surfaces, was designed in Wetzlar by Helmut Marx and Paul Sindel rather than at ELCAN.\n\nThe M-mount, introduced with the Leica M3 in 1954, established the bayonet standard still used on every Leica rangefinder produced today. The compact 27.80 mm flange focal distance enables a class of wide-angle and standard lenses with minimal retrofocus complexity — an advantage that has shaped every Leica lens designed for rangefinder bodies since. The M system continued evolving through the M2, M4, M6, M7, MP, and M-A film bodies and the digital M8, M9, Monochrom, M10, and M11 generations.\n\nLeica relocated from its century-old Wetzlar campus to a smaller plant in Solms, 10 km south, in 1986–1988 as a cost-saving measure during the period of Japanese SLR dominance, then in 2014 returned to a purpose-built campus — Leitz-Park — on the outskirts of Wetzlar, consolidating R&D, lens production, and the Leitz-Park-hosted museum and Ernst Leitz Wetzlar archives in a single site. Peter Karbe, head of optical design at Leica Camera AG from the late 1990s, extended the design tradition with aspherical and apochromatic constructions optimized for digital sensors. His APO-Summicron-M 50 mm f/2 ASPH (2012) is widely considered one of the finest photographic lenses ever made, with essentially perfect aberration correction across the full field, and the APO-Summicron-M 35 mm f/2 ASPH (2015) extended the line with fluorophosphate glass and KZFS-type flints for three-wavelength chromatic correction. Karbe also designed the fixed-lens Leica Q series — the Q (2015), Q2 (2019), and Q3 (2023) — around a Summilux 28 mm f/1.7 ASPH, and the SL system (introduced with the SL Typ 601 in 2015) opened the L-mount alliance with Panasonic and Sigma.\n\nLeica produces lenses in deliberately small volumes at the Leitz-Park Wetzlar facility — and, for some lines, at Ernst Leitz Canada's successor in Midland, Ontario and at Leica Aparelhos Ópticos de Precisão in Vila Nova de Famalicão, Portugal — with assembly, cementing, and final adjustment performed largely by hand. This manufacturing philosophy results in lenses that command substantial premiums but are widely regarded as benchmarks for the craft.",
    notableDesigns:
      "Elmar 50mm f/3.5, Summicron-M 50mm f/2, Summilux-M 35mm f/1.4 ASPH, Noctilux-M 50mm f/0.95 ASPH, APO-Summicron-M 50mm f/2 ASPH, APO-Summicron-M 35mm f/2 ASPH, Summilux 28mm f/1.7 ASPH",
  },
  fujifilm: {
    founded: 1934,
    headquarters: "Tokyo, Japan",
    summary:
      "Japanese imaging company whose FUJINON lens division produces the X-mount mirrorless system and professional cinema and broadcast optics, known for applying advanced optical glass and aspherical technology to compact, high-performance designs.",
    history:
      "Fuji Photo Film Co., Ltd. was founded in January 1934 in Ashigara, Kanagawa, as a spin-off of the Dai Nippon Celluloid Company, with the explicit goal of producing photographic film domestically rather than importing it from Kodak and Agfa. The company expanded rapidly into photographic paper, X-ray film, motion-picture film, and magnetic-recording media, and during World War II its optical research division — which would become the FUJINON brand — produced precision lenses for aerial reconnaissance cameras. Postwar, FUJINON continued as a major supplier of broadcast television lenses, large-format and 8×10 process lenses, and industrial and medical optics.\n\nFujifilm entered the consumer camera market with the Fujica brand in 1948 and supplied a long line of 35 mm rangefinders and SLRs through the M42, ST801 / ST901, and X-mount Fujica AX bodies of the 1970s and early 1980s. The company largely withdrew from the SLR market in the late 1980s but remained a major presence in compact and medium-format film cameras (the GW690 / GSW690 6×9 rangefinders and the GA645 6×4.5 autofocus rangefinders). In October 2006, the parent corporation reorganized as Fujifilm Holdings Corporation and consolidated its imaging and life-sciences businesses under the Fujifilm name.\n\nFujifilm's modern photographic identity took shape with the X100 (2010) — a fixed-lens APS-C rangefinder-style compact whose hybrid optical/electronic viewfinder, retro control layout, and 23 mm f/2 Fujinon lens defined the company's enthusiast direction — and the X-Pro1 (2012), which introduced the interchangeable-lens X-mount mirrorless system. Rather than competing directly in the full-frame market, Fujifilm committed fully to APS-C and built an extensive native lens ecosystem (the XF and XC series) optimized specifically for the crop-sensor format, with image circles, element sizes, and aberration corrections tuned to the smaller sensor rather than adapted from full-frame designs.\n\nThe XF lens lineup spans ultra-wide to super-telephoto focal lengths, with particular strength in fast primes (XF 35 mm f/1.4 R, XF 56 mm f/1.2 R, XF 50 mm f/1.0 R WR) and macro optics (XF 80 mm f/2.8 R LM OIS WR Macro). Construction features advanced glass — including Super ED elements with calcium-fluoride-equivalent anomalous partial dispersion — combined with floating focus systems, internal linear-motor autofocus, and sealed weather-resistant barrels. In 2017 Fujifilm launched the GFX medium-format mirrorless system, paired with a 43.8 × 32.9 mm sensor and the dedicated GF lens line — the GFX 50S / 50R, GFX 100 / 100S / 100 II, and the 100-megapixel-class bodies that followed brought studio-grade medium-format imaging to a price point and form factor previously occupied by full-frame DSLRs.\n\nBeyond stills, FUJINON cinema zooms (the MK and Premista series) and broadcast lenses are used in major film and television productions worldwide. Fujifilm also produces optical components for medical imaging (the company's healthcare division is now larger than its imaging division by revenue), surveillance, and semiconductor manufacturing — a diversification that has allowed the company to remain profitable even as the consumer film and camera markets contracted.",
    notableDesigns:
      "XF 35mm f/1.4 R, XF 56mm f/1.2 R APD, XF 80mm f/2.8 R LM OIS WR Macro, XF 50mm f/1.0 R WR, XF 8-16mm f/2.8 R LM WR",
  },
  canon: {
    founded: 1937,
    headquarters: "Tokyo, Japan",
    summary:
      "Japan's largest camera and lens manufacturer, whose EF and RF mount systems redefined autofocus and optical engineering across four decades of professional and consumer photography.",
    history:
      "Canon's origins trace to 1933, when Goro Yoshida and his brother-in-law Saburo Uchida built the Kwanon — a 35 mm focal-plane shutter camera prototype, named after the Buddhist goddess of mercy — at the Precision Optical Instruments Laboratory in Roppongi, Tokyo. The Kwanon never went into commercial production; the first camera actually sold under the new brand was the Hansa Canon (1936), a coupled-rangefinder 35 mm body distributed by Omiya Shashin-yōhin under the 'Hansa' trade name and fitted with a Nikkor 50 mm f/3.5 lens supplied by Nippon Kogaku — Canon did not yet produce its own lenses. Precision Optical Industry Co., Ltd. was formally incorporated in August 1937 to scale up production, and the company renamed itself Canon Camera Co., Ltd. in 1947 (and Canon Inc. in 1969).\n\nCanon began manufacturing its own optics in 1939 with the Serenar lens series for the Hansa Canon line. Through the 1950s and early 1960s the Canon-mount (Leica thread mount-derivative) rangefinders matured into the Canon VI and Canon 7, and the Canonflex (1959) and FT QL (1966) brought Canon into the SLR market. The R, FL, and FD lens-mount series of the 1960s and early 1970s established Canon's SLR optical line, and the AE-1 (1976) — with CPU-controlled shutter-priority exposure made possible by Canon's early investment in microelectronics — sold an unprecedented five million units worldwide and became the best-selling SLR of the decade. The Canon F-1 (1971) and New F-1 (1981) served professional photojournalists and studio photographers during the same period.\n\nThe EOS system (1987) was a deliberate architectural break: Canon abandoned the FD mount mid-product-cycle and introduced the EF mount with a fully electronic lens-body interface and a 54 mm throat at a 44 mm flange focal distance. Every EF lens drives its own autofocus motor internally — Canon's USM (Ultrasonic Motor), introduced on the EF 300 mm f/2.8L USM in 1987, was the first such system in any 35 mm autofocus lens and removed the body-to-lens mechanical coupling that limited earlier AF designs. The EOS-1 (1989) and the long telephoto L-series that followed — together with optical innovations like in-lens Image Stabilization (introduced on the EF 75-300 mm f/4-5.6 IS USM in 1995, the first stabilized 35 mm autofocus lens), Diffractive Optics (DO) elements (EF 400 mm f/4 DO IS USM, 2001), and Blue-spectrum Refractive (BR) elements (EF 35 mm f/1.4L II USM, 2015) — made Canon the dominant force in professional sport and press photography through the 1990s and 2000s.\n\nCanon's transition to digital began with the EOS D30 (2000) and EOS-1D (2001), and the EOS-1Ds (2002) was the first integrated full-frame DSLR. The RF mount system, launched with the EOS R (2018), kept the EF mount's 54 mm throat but shortened the flange focal distance from 44 mm to 20 mm, enabling much shorter back-focus designs and a denser 12-pin lens-body data link. The RF 50 mm f/1.2L USM and RF 85 mm f/1.2L USM demonstrated what this design freedom enabled at wide apertures, while the RF 100 mm f/2.8L Macro IS USM introduced an SA (spherical aberration) control ring — an adjustable element group that allows photographers to dial in or out foreground and background bokeh character at any focus distance.",
    notableDesigns:
      "EF 50mm f/1.0L USM, EF 85mm f/1.2L II USM, EF 200mm f/2L IS USM, RF 50mm f/1.2L USM, RF 100mm f/2.8L Macro IS USM",
  },
  // Manufacturing lineage and later company formation: Science Museum Group; lens families: Cooke archives.
  // https://collection.sciencemuseumgroup.org.uk/people/cp104737/taylor-hobson-limited
  // https://cookeoptics.com/compendium/
  // https://cookeoptics.com/news-and-events/the-history-of-panchro-part-1/
  // https://cookeoptics.com/news-and-events/classic-cookes-25mm-t2-2-cooke-speed-panchro-series-ii-s2-serial-592911-in-production-from-1953-u-s-patent-2502509/
  cooke: {
    founded: 1886,
    headquarters: "Leicester, England, United Kingdom",
    summary:
      "British lens brand of Taylor, Taylor & Hobson, known for photographic anastigmats, telephotos and the Speed Panchro cinema lenses, later continued by Cooke Optics.",
    history:
      "Cooke's manufacturing lineage began in Leicester in 1886 with the business later known as Taylor, Taylor & Hobson. The firm produced Cooke lenses based on H. Dennis Taylor's triplet design, patented in 1893. Arthur Warmisham's Aviar and Horace William Lee's Series VIII telephoto, Series XI triplet and Series XV Triple Convertible extended its photographic lens range. Lee's Speed Panchro designs were followed by Gordon Cook's Series II cinema lenses in the 1950s. Cooke Optics became a separate company in 1998 following a buyout of Taylor Hobson's optical division. Each Cooke model in the catalog follows a numerical example from one of these patents.",
    notableDesigns:
      "Aviar (Series II), Series VIII telephoto, Series XI triplet, Series XV Triple Convertible, Speed Panchro, Speed Panchro Series II (S2), Cooke Triplet",
  },
  hasselblad: {
    founded: 1941,
    headquarters: "Gothenburg, Sweden",
    summary:
      "Swedish medium-format camera maker best known for modular 6x6 V-System cameras, Carl Zeiss leaf-shutter lenses, NASA lunar missions, and the modern XCD mirrorless medium-format lens line.",
    history:
      "Hasselblad's photographic lineage reaches back to F.W. Hasselblad & Co., the Gothenburg trading company founded in 1841 by Fritz Viktor Hasselblad. The family business became Sweden's distributor for Eastman Kodak products in the late nineteenth century, and photography eventually spun out into Hasselblad Fotografiska AB. Victor Hasselblad, raised around that photographic trade and already known as a bird photographer and camera enthusiast, founded his own Victor Foto shop in 1937 before the Swedish Air Force asked him to build aerial reconnaissance cameras during World War II. In 1941 the Gothenburg workshop began serial production of the HK-7 military camera, establishing Victor Hasselblad AB as a camera manufacturer rather than only a photographic retailer.\n\nAfter the war, Victor turned the workshop toward a civilian modular medium-format system. The 1600F, introduced in 1948, used interchangeable lenses, backs, and finders around a 6x6 cm negative, but its focal-plane shutter was mechanically demanding. The decisive design arrived with the 500C in 1957: Hasselblad moved the shutter into the lens, paired the body with high-quality Carl Zeiss optics, and created the V System architecture that would define professional square-format photography for decades. Zeiss Planar, Distagon, Sonnar, Makro-Planar, and Tele-Apotessar lenses gave the system its optical identity, while interchangeable film magazines and waist-level or prism finders made the cameras central to studio, fashion, portrait, landscape, and editorial work.\n\nHasselblad's place in photographic culture became inseparable from NASA. Astronaut Walter Schirra carried a modified 500C on Mercury-Atlas 8 in 1962, and later NASA-modified Hasselblad cameras documented Gemini and Apollo missions, including the Apollo 11 lunar surface photographs in 1969. The association made the 500-series body and Zeiss lens modules icons of twentieth-century engineering as well as photography.\n\nThe company expanded beyond the classic V System with the Fujifilm-built XPan panoramic 35 mm rangefinder in 1998 and the autofocus H System in 2002, whose HC and HCD lenses carried electronic leaf shutters into a 645-format film and digital platform. Digital backs from Imacon and later integrated Hasselblad digital bodies moved the marque into high-resolution studio capture. In 2016 Hasselblad introduced the X1D-50c and the XCD mount, bringing a compact mirrorless architecture to medium format; the X1D II, 907X/CFV backs, and X2D 100C extended that system while preserving the brand's emphasis on leaf-shutter lenses, calibrated color, and carefully machined Scandinavian industrial design.",
    notableDesigns:
      "500C, 500CM, SWC/M Biogon 38mm f/4.5, Planar C 80mm f/2.8, Sonnar 250mm f/5.6 Superachromat, XPan 45mm f/4, XCD 38V, XCD 90V",
  },
  "carl-zeiss-jena": {
    founded: 1846,
    headquarters: "Jena, Germany",
    summary:
      "The original Carl Zeiss optical works founded in Jena in 1846 — birthplace of the Tessar, Planar, and Sonnar formulas — and, after 1945, the East German VEB Carl Zeiss Jena combinate that continued producing lenses for Praktica, Pentacon, and Exakta SLRs throughout the Cold War.",
    history:
      "Carl Zeiss founded his workshop in Jena, Thuringia in November 1846, initially producing simple microscopes. The partnership with physicist Ernst Abbe in 1866 transformed the company into a science-driven enterprise, applying Abbe's wave-optics theory and sine condition to lens computation rather than relying on the trial-and-error grinding of the previous era. The 1884 founding of the Schott glassworks next door — Otto Schott's collaboration with Abbe and Zeiss — gave the workshop access to a rapidly expanding catalog of barium-crown and other new optical glasses that no competitor could match.\n\nThis materials-and-theory foundation produced the most influential lens formulas in photographic history. Paul Rudolph computed the Anastigmat (1890), the symmetrical Planar (1896), and the four-element Tessar (1902) at Zeiss Jena; the Tessar's name (from Greek tessares, 'four') became synonymous with sharp, well-corrected medium-aperture optics for the next century. Ludwig Bertele — working at Ernemann in Dresden and then at Zeiss Ikon Dresden after the 1926 merger that consolidated Ernemann, Goerz, Ica, and Contessa-Nettel under Zeiss capital — designed the Ernostar and then the Sonnar (1932), a fast triplet-derived telephoto whose minimal air-glass count made it the highest-contrast fast lens of the pre-coating era.\n\nWorld War II split Zeiss in two. In April 1945, U.S. forces evacuated 126 Zeiss managers and senior optical scientists from Jena to Heidenheim — the seed of the Oberkochen operation in the West. The Jena works fell into the Soviet occupation zone and continued under East German administration as VEB Carl Zeiss Jena, supplying lenses for Praktica, Pentacon, and Exakta SLRs and for Pentacon Six and Praktisix medium-format cameras. The Jena lineup — the Pancolar 50 mm f/1.8 / f/2 normal, the Flektogon 35 mm f/2.4 and 20 mm f/2.8 retrofocus wides, the Sonnar 135 mm f/3.5 short telephoto, and the Biometar 80 mm f/2.8 for the Pentacon Six — earned a reputation for excellent optical quality at modest prices in the West and remained popular long after the Wall fell.\n\nThe Cold War split ended with German reunification: the East German Carl Zeiss Jena combinate was reorganized in 1991 and merged back into the Carl Zeiss Foundation. Photographic lens production at Jena largely wound down, with most consumer-photographic activity consolidated at Oberkochen, although Carl Zeiss Jena GmbH continues today as a Zeiss-group subsidiary specializing in industrial and astronomical optics from the original Jena site.",
    notableDesigns:
      "Tessar 50mm f/2.8, Planar 50mm f/1.7, Sonnar 50mm f/1.5, Sonnar 135mm f/3.5, Pancolar 50mm f/1.8, Flektogon 35mm f/2.4, Flektogon 20mm f/2.8, Biometar 80mm f/2.8",
  },
  "carl-zeiss-oberkochen": {
    founded: 1946,
    headquarters: "Oberkochen, Baden-Württemberg, Germany",
    summary:
      "The West German continuation of the Carl Zeiss optical tradition, founded in 1946 by Zeiss scientists evacuated from Jena and operating today as the headquarters of the Carl Zeiss Foundation — designer of the Contarex, Contax/Yashica, and modern Otus, Milvus, Loxia, Batis, and ZX1 lens lines.",
    history:
      "In April 1945, U.S. forces evacuated 126 Zeiss managers and senior optical scientists — together with the company's research files, optical-design notebooks, and key glass-melting expertise — from Jena to Heidenheim in southern Germany. The new operation was incorporated as Opton Optische Werke Oberkochen GmbH in October 1946, and renamed Carl Zeiss in 1947 once the Oberkochen group reasserted the Zeiss trademark in the Western markets. By the early 1950s a parallel optical-design organization, including Ludwig Bertele, was producing fresh designs at Oberkochen that the East German Jena works could not legally call 'Zeiss' outside the Eastern Bloc.\n\nBertele's Oberkochen-era output was prolific: the Biogon 21 mm f/4.5 (US 2,721,499, 1955) — a near-symmetric ultra-wide for the Contax rangefinder — and successive Sonnar revisions established the company's optical credentials in the West. The Contarex SLR (1958–1971) was Oberkochen's flagship body, paired with the Distagon (retrofocus wides), Planar (high-aperture standards), Sonnar (short telephotos), and Tele-Tessar lines. Erhard Glatzel and Günter Lange worked at Oberkochen on the Hologon 15 mm f/8 (DE 1,241,637, late 1960s) ultra-wide and the Distagon 15 mm f/3.5 — designs that defined the technical limits of retrofocus and symmetrical wide-angle photography for the next two decades.\n\nFrom 1974 Zeiss Oberkochen partnered with Yashica (later Kyocera) for the Contax SLR system, designing the Planar T*, Distagon T*, Sonnar T*, and Vario-Sonnar lenses while Yashica handled body manufacture and most lens production in Japan. The T* multilayer coating, introduced in 1972 and applied across the entire catalog, became Zeiss's signature anti-reflection treatment. Subsequent partnerships took the Zeiss name onto Hasselblad medium-format bodies (the Carl Zeiss Distagon, Planar, Sonnar, and Tele-Apotessar series for V-system Hasselblads) and onto Sony cameras (the ZA-branded Carl Zeiss Vario-Sonnar and Sonnar T* lenses for α-mount and E-mount).\n\nReunification with the Jena works was completed in 1991, with Oberkochen retaining headquarters status for the consolidated Carl Zeiss Foundation. The 2010s saw a renewed wave of in-house Zeiss-designed photographic lenses for the high-end market: the Otus line (Otus 55 mm f/1.4 in 2013, 85 mm f/1.4, 28 mm f/1.4) of no-compromise apochromatic primes for Canon EF and Nikon F; the Milvus all-purpose primes; the Loxia compact rangefinder-style primes for Sony E; the Batis autofocus primes for Sony E; and the integrated ZX1 fixed-lens full-frame compact (2018). Zeiss Oberkochen also continues to produce Compact Prime, Compact Zoom, and Supreme Prime cinema lenses widely used in feature production.",
    notableDesigns:
      "Biogon 21mm f/4.5, Distagon 35mm f/1.4, Planar T* 50mm f/1.4, Hologon 15mm f/8, Otus 55mm f/1.4, Loxia 50mm f/2 Planar T*, Batis 25mm f/2, Milvus 35mm f/1.4",
  },
  nikon: {
    founded: 1917,
    headquarters: "Tokyo, Japan",
    summary:
      "Japan's preeminent optical manufacturer, known for the Nikkor lens line spanning seven decades of innovation from rangefinder-era designs through modern computational optics.",
    history:
      "Nippon Kogaku Kōgyō K.K. — later renamed Nikon Corporation — was established in July 1917 in Tokyo through the merger of the optical division of Tokyo Keiki Seisaku-sho, the Iwaki Glass Manufacturing Co., and the optical-instrument arm of Fujii Lens Manufacturing, with the explicit goal of producing military-grade optics domestically. German optical engineers including Heinrich Acht and Hermann Dillmann were retained as consultants in the 1920s, and the company's early output focused on binoculars, periscopes, microscopes, and aerial-photography lenses. The 'Nikkor' brand first appeared in 1933 on the Aero-Nikkor 18 cm f/4.5 aerial-survey lens.\n\nPostwar, Nikon pivoted decisively to civilian cameras and lenses. The Nikon I rangefinder (1948) and the improved Nikon S (1951) earned international recognition when David Douglas Duncan, Horace Bristol, and other photojournalists covering the Korean War carried the Nippon Kogaku-built Nikkor 50 mm f/1.5 and 85 mm f/2 — recognized in Western press as optically superior to contemporary Zeiss and Leitz glass — and praised them in print. The Nikon F SLR system (1959) established the F-mount, a lens interface that would remain mechanically compatible across more than sixty years of manual-focus, autofocus, and digital-SLR cameras.\n\nNikon's lens line evolved through several distinct generations of mount and metering compatibility. The original non-AI lenses (1959–1977) used external 'rabbit-ears' aperture coupling; the AI (Automatic maximum-Indexing) revision of 1977 added a bayonet-coupled aperture ring readable by the camera, and AI-S (1981) tightened the linear-aperture-control specification for shutter-priority and program AE. Autofocus arrived with the F3AF (1983, a first attempt with two specialized AF lenses), then matured with the F-501 / N2020 (1986). Through the 1990s and early 2000s the AF, AF-D (Distance-encoded), AF-I (in-lens motor), AF-S (Silent Wave Motor), and G (no aperture ring) revisions extended the F-mount feature set. The Nikon D1 (1999) and the full-frame Nikon D3 (2007) brought the system into the digital era while preserving back-compatibility with virtually every F-mount lens ever made.\n\nNikon's optical design philosophy evolved from adapted double-Gauss and Sonnar derivatives in the manual-focus era — including the Noct-Nikkor 58 mm f/1.2 (1977), made for night photography, whose hand-ground aspherical front element suppresses sagittal coma flare at full aperture — to increasingly complex aspherical and ED-glass designs in the AF and digital periods. The transition to the Z-mount mirrorless system (2018, with the Z 6 and Z 7) shortened the flange focal distance from 46.5 mm (F-mount) to 16 mm and widened the throat from 44 mm to 55 mm — the largest mount throat of any current 35 mm-format mirrorless system. The new design envelope is visible in flagship S-line lenses like the Z 50 mm f/1.2 S, the Z 58 mm f/0.95 S Noct (manual-focus, no AF gearing required at the f/0.95 aperture), the Z 14-24 mm f/2.8 S, and the Z 135 mm f/1.8 S Plena — the latter named for its uniformly bright, undimmed image plane edge-to-edge, a defining characteristic of the wide-throat mount.",
    notableDesigns:
      "Noct-Nikkor 58mm f/1.2, Nikkor 13mm f/5.6, AI Nikkor 105mm f/2.5, AF-S 14-24mm f/2.8G, Nikkor Z 58mm f/0.95 S Noct",
  },
  olympus: {
    founded: 1919,
    headquarters: "Tokyo, Japan",
    summary:
      "Japanese precision optical company whose Zuiko lens family defined compact, high-performance OM-system photography in the 1970s and 1980s, later co-founding the Four Thirds and Micro Four Thirds mirrorless standards that reshaped interchangeable-lens camera design.",
    history:
      "Takachiho Seisakusho — the company that would become Olympus — was founded in 1919 in Tokyo to manufacture microscopes, making it one of Japan's oldest precision optical firms. The company renamed itself Olympus Optical Co., Ltd. in 1949, drawing the name from the Greek mythological mountain of the gods. The Zuiko brand name, applied to all Olympus photographic lenses, derives from the Japanese \"zuikō\" (瑞光) meaning auspicious or sacred light — a poetic description of the image-forming beam.\n\nOlympus entered 35mm photography with the Pen series (1959), a line of half-frame compact cameras designed by Yoshihisa Maitani, whose miniaturization philosophy shaped the company's photographic identity for decades. The Pen F (1963) extended the concept into a half-frame SLR with a distinctive rotary metal shutter — the first half-frame SLR with a focal-plane shutter — and an interchangeable F.Zuiko lens system that demonstrated Olympus's ability to produce optically excellent glass in an unconventionally small package.\n\nMaitani's most consequential contribution was the OM system, introduced with the OM-1 in 1972. Smaller and lighter than any professional SLR then available, the OM-1 matched or exceeded the handling and optical performance of German and Japanese competitors while setting a new standard for compact SLR ergonomics. The OM body diameter was defined by the minimum housing the shutter and mirror required, not by convention — an engineering-first approach that produced a camera noticeably smaller than the Nikon F or Canon F-1 of the same era.\n\nThe Zuiko Auto-S and Auto-T prime lens lineup for the OM system covered focal lengths from 8mm fisheye to 1000mm supertele, with particular strength in fast standard lenses. Olympus produced several 50mm designs at maximum apertures of f/1.2 and f/1.4, using modified double-Gauss optical formulas with high-index lanthanum glass to control aberrations at wide apertures without resorting to aspherical surfaces. The G.Zuiko Auto-S 55mm f/1.2 (c. 1971) predates the OM system and belongs to the earlier OM-style half-thread-mount generation, representing Olympus's large-aperture capability before the OM body was finalised. The 90mm f/2 Macro and 180mm f/2 telephoto are among the most technically ambitious Zuiko designs.\n\nIn the digital era, Olympus co-developed the Four Thirds System standard (2003) with Kodak — an open-specification digital SLR format using a 17.3 × 13 mm sensor and a new short-flange-distance mount designed from the outset for digital rather than adapted from film. Four Thirds allowed smaller bodies and lenses than APS-C SLR designs, at the cost of smaller sensors. The follow-on Micro Four Thirds standard (2008), co-developed with Panasonic, removed the mirror box entirely, shortening the flange to 19.25 mm and enabling a new generation of compact mirrorless cameras and M.Zuiko Digital lenses.\n\nIn 2021 Olympus Corporation divested its camera and imaging business, which was transferred to OM Digital Solutions Corporation (OMDS). OMDS continues developing and selling cameras under the OM System brand and produces the M.Zuiko Digital lens lineup for Micro Four Thirds — maintaining continuity with the Zuiko optical heritage while operating as an independent imaging company.",
    notableDesigns:
      "G.Zuiko Auto-S 55mm f/1.2, Zuiko Auto-S 50mm f/1.2, G.Zuiko Auto-S 50mm f/1.4, Zuiko Auto-Macro 90mm f/2, Zuiko Auto-T 180mm f/2, M.Zuiko Digital ED 75mm f/1.8",
  },
  panasonic: {
    founded: 1918,
    headquarters: "Kadoma, Osaka, Japan",
    summary:
      "Japanese electronics conglomerate whose Lumix camera division co-founded the Micro Four Thirds mirrorless standard with Olympus and the L-mount Alliance with Leica and Sigma, producing LUMIX G and LUMIX S lens lines that blend Panasonic optical engineering with Leica-certified quality standards.",
    history:
      "Panasonic Corporation traces its origins to 1918, when Kōnosuke Matsushita — then a 23-year-old inspector at the Osaka Electric Light Company — founded the Matsushita Electric Housewares Manufacturing Works in Osaka to produce an improved two-socket electrical attachment plug. The company grew into one of Japan's largest electronics conglomerates across consumer electronics, appliances, automotive components, and precision optical systems. Matsushita Electric was renamed Panasonic Corporation in October 2008 to align the corporate identity with its best-known brand.\n\nPanasonic's involvement in precision optics developed through its broadcast and industrial divisions, which produced Panasonic-branded video cameras and ENG/EFP zoom lenses for professional broadcast use — including the AG-DVX100 (2002), the first 24p mini-DV camcorder. The consumer camera brand Lumix was launched in 2001 with the DMC-F1, a compact that introduced a Leica-certified wide-zoom lens. A formal technical collaboration agreement with Leica Camera AG — established in 2000 and covering optical design, production quality, and performance certification — defined the Lumix product identity through the compact era. Panasonic-designed lenses meeting Leica's certification standards were labeled with Leica DC Vario-Elmarit and Elmar names on compact bodies and with the Leica DG (Digital GRADE) Summilux and Summicron designations on interchangeable-lens systems.\n\nThe compact collaboration gave way in 2008 to a more consequential architectural partnership: Panasonic and Olympus jointly announced the Micro Four Thirds System standard, which removed the mirror box from the existing Four Thirds SLR specification and shortened the flange focal distance to 19.25 mm — enabling a generation of compact mirrorless cameras and purpose-designed lenses. The first Micro Four Thirds bodies were the Panasonic DMC-G1 (2008) and the Olympus E-P1 (2009). Panasonic's LUMIX G lens line expanded into a comprehensive Micro Four Thirds ecosystem of primes and zooms, including the co-branded Leica DG Summilux 25 mm f/1.4 ASPH, the Leica DG Summilux 12 mm f/1.4 ASPH, and the LUMIX G Vario 7–14 mm f/4 ASPH ultra-wide.\n\nIn September 2018, Panasonic announced the LUMIX S1 and S1R full-frame mirrorless cameras and joined the L-mount Alliance — a three-way interoperability agreement with Leica Camera AG and Sigma Corporation that specified a 51.6 mm mount diameter, 20 mm flange focal distance, and ten-contact electronic interface. The L-mount Alliance opens full lens cross-compatibility among Leica SL, Panasonic LUMIX S, and Sigma fp bodies and lenses. Panasonic's LUMIX S series for the L-mount spans the S PRO 50 mm f/1.4, S PRO 70–200 mm f/2.8 O.I.S., S PRO 16–35 mm f/4, S 85 mm f/1.8, and S 18 mm f/1.8, among others; the compact LUMIX S9 (2024) extended the S system to a smaller prosumer body.",
    notableDesigns:
      "LEICA DG SUMMILUX 25mm f/1.4 ASPH, LEICA DG SUMMILUX 12mm f/1.4 ASPH, LUMIX G VARIO 7-14mm f/4 ASPH, LUMIX S PRO 50mm f/1.4, LUMIX S PRO 70-200mm f/2.8 O.I.S., LUMIX S 85mm f/1.8",
  },
  angenieux: {
    founded: 1935,
    headquarters: "Saint-Héand, Loire, France",
    summary:
      "French optical maker founded by Pierre Angénieux, renowned for inventing the modern retrofocus wide-angle, pioneering high-ratio cinema and television zooms, supplying space-program optics, and building today's Optimo cinema-lens family.",
    history:
      "Pierre Angénieux founded Établissements Pierre Angénieux in Paris in 1935 after studying at the École Supérieure d'Optique and working in cinema. The company moved its headquarters to Saint-Héand in 1940 and built a new factory there in 1946, establishing the Loire site that remains the center of Angénieux design and production.\n\nThe company's defining still-photography breakthrough was the 1950 Retrofocus, whose strong negative front section created the long rear clearance required by single-lens-reflex mirrors. The first production example was the Type R1 35 mm f/2.5, followed by wider and faster designs including the 28 mm f/3.5 Type R11. Angénieux also produced fast primes, telephotos, and early zooms for still cameras, while its cinema work grew into the company's enduring specialty.\n\nAngénieux introduced a 4× 17–68 mm cinema zoom in 1957 and a 10× 12–120 mm zoom in 1961, followed by the 25–250 mm 10× zoom for 35 mm cinema in 1962. Its space-program optics included the 25 mm f/0.95 lens used by Ranger 7 and 6×25 zooms carried on Apollo 11 and Apollo-Soyuz. The company received multiple Academy scientific and technical awards for zoom-lens engineering.\n\nThomson-CSF acquired Établissements Angénieux in 1993; Thomson-CSF became Thales in 2000. Photography-lens production ended in 1994 as the Saint-Héand operation concentrated on professional cinema, broadcast, and specialized optics. Modern Angénieux cinema lines—including Optimo, Optimo Ultra, EZ, and Optimo Prime—continue the company's emphasis on high-ratio zooms, mechanical precision, and consistent color and rendering across lens families.",
    notableDesigns:
      "Retrofocus Type R1 35mm f/2.5, Retrofocus Type R11 28mm f/3.5, 25mm f/0.95, DEM 180mm f/2.3 APO, 12-120mm 10× zoom, 25-250mm 10× zoom, Optimo 24-290, Optimo Ultra 12×",
  },
  ricoh: {
    founded: 1936,
    headquarters: "Tokyo, Japan",
    summary:
      "Creator of the GR series — compact cameras with premium wide-angle lenses designed for street photography, known for exceptional sharpness and minimal distortion in a pocketable form.",
    history:
      "Ricoh's origins trace to February 1936, when Riken Kankoshi Co., Ltd. was spun off from the Institute of Physical and Chemical Research (Rikagaku Kenkyūsho — abbreviated RIKEN, which gave Ricoh its name) to manufacture sensitized paper for blueprints and engineering drawings. Camera-related work began the following year, and after renaming to Riken Optical Co., Ltd. in 1938 the company started developing its own cameras and lenses. Through the mid-twentieth century, Ricoh produced a long line of affordable consumer cameras — most notably the Ricohflex III TLR (1950), whose mass-market price helped spark Japan's postwar camera boom and was for several years Japan's best-selling camera. The K-mount Ricoh XR-7 and XR-P SLRs of the 1980s used the Pentax K bayonet under license and shipped with Rikenon-branded lenses (the XR Rikenon 50 mm f/2 'Pancake' is a small cult classic for its sharpness-to-cost ratio).\n\nRicoh's photographic-optical identity transformed with the GR series. The original Ricoh GR1 (1996) paired a high-performance 28 mm f/2.8 lens (a seven-element retrofocus design) with a compact titanium body, targeting serious photographers who wanted optical quality without bulk. The GR lens formula — a wide-angle design optimized for edge-to-edge sharpness, low distortion, and close-focus performance — became the defining characteristic of the line. The film-era GR1 was followed by the GR1s (1998), the wider-angle GR21 (1998, with a 21 mm f/3.5 super-wide), and the final film GR1v (2001).\n\nThe digital GR Digital (2005), with an 8.1-megapixel 1/1.8″ CCD behind a 5.9 mm f/2.4 GR lens (28 mm equivalent), translated the GR philosophy into the small-sensor digital era; subsequent GR Digital II / III / IV (2007–2011) refined the small-sensor design. Ricoh also experimented with the unusual GXR system (2009), in which the sensor and lens were packaged together in a single interchangeable cartridge that slid into a shared body — a one-off architecture that did not survive into a successor product.\n\nRicoh acquired Pentax from Hoya in October 2011, consolidating its imaging division as Ricoh Imaging Company, Ltd. The APS-C GR (2013) — a 16.2-megapixel APS-C CMOS sensor behind an 18.3 mm f/2.8 GR lens (28 mm equivalent) — was a clean reset of the line at the larger sensor format, and the subsequent GR II (2015), GR III (2018), GR IIIx (2021, with a 26.1 mm f/2.8 / 40 mm-equivalent variant), and GR IV (2025) continued the formula. The GR IV carries a redesigned 18.3 mm f/2.8 lens and a new 25.74-megapixel sensor, delivering resolving power that rivals many interchangeable lenses.",
    notableDesigns: "GR 28mm f/2.8, GR III 18.3mm f/2.8, GR IIIx 26.1mm f/2.8, GR IV 18.3mm f/2.8",
  },
  rodenstock: {
    founded: 1877,
    headquarters: "Munich, Germany",
    summary:
      "German optical manufacturer founded by Josef Rodenstock, historically important for large-format view-camera lenses, enlarging lenses, process optics, and modern high-resolution digital-back lenses under the Sironar, Apo-Ronar, Grandagon, Rodagon, and Digaron names.",
    history:
      "Rodenstock traces its origins to 1877, when Josef Rodenstock founded Optisches Institut G. Rodenstock in Würzburg as a precision-mechanics and optics workshop producing barometers, ophthalmic lenses and frames, scales, and measuring instruments. The company moved to Munich in the 1880s and built its reputation first in ophthalmic optics, where Rodenstock's early patented spectacle-lens work and vertically integrated grinding and frame production made it one of Germany's major optical houses.\n\nPhotographic optics became a significant Rodenstock line by the early twentieth century. Early G. Rodenstock camera lenses included Eurynar double-anastigmats and wide-angle Pantogonal lenses for plate and large-format cameras. In 1928 Rodenstock introduced the Tiefenbildner-Imagon, a licensed soft-focus design associated with Heinrich Kühn and Franz Staeble, and the Imagon remained a long-running specialty optic for portrait and pictorialist work. By the interwar and postwar periods, Rodenstock supplied camera lenses to other manufacturers as well as lenses under its own name.\n\nAfter World War II, Rodenstock became one of the notable suppliers for Kodak Retina and related German leaf-shutter 35 mm systems, alongside Schneider Kreuznach and Kodak. The company offered Ysarex Tessar-type normals, Heligon high-speed normals, Eurygon and Heligaron wide-angles, and Rotelar telephotos, while its large-format and process lines expanded around Grandagon wide-angles, Sironar plasmats, Apo-Ronar process lenses, and Rodagon enlarging lenses. These lenses made Rodenstock one of the core names in view-camera, reproduction, and darkroom optics, especially for photographers needing large image circles, precise field correction, and dependable mechanical shutters.\n\nThe photographic and ophthalmic businesses separated structurally in the late twentieth century. Rodenstock Präzisionsoptik, covering view-camera, enlarging, and high-resolution digital camera-back lenses, was spun off in 1996 and later passed through LINOS Photonics and Qioptiq before becoming part of Excelitas Technologies in 2013. The Rodenstock photographic line continued into digital technical-camera work with the Apo-Sironar digital and Digaron families, including HR Digaron lenses designed for demanding digital backs and aerial or industrial imaging. Rodenstock GmbH continues separately as a Munich-based ophthalmic lens and eyewear company, while Rodenstock Photo Optics is now positioned inside Excelitas's precision imaging portfolio.",
    notableDesigns:
      "Tiefenbildner-Imagon, Heligon, Ysarex, Grandagon-N, Apo-Grandagon, Sironar-N, Apo-Sironar-S, Apo-Ronar, Rodagon, HR Digaron-W, HR Digaron-S",
  },
  /* Viltrox company profile and manufacturer press release, accessed 2026-09-10:
   * https://viltrox.com/pages/about-us
   * https://prtimes.jp/main/html/rd/p/000000001.000157861.html
   */
  /* History, read 2026-11-16:
   * First lenses: https://www.digitalcameraworld.com/news/viltrox-85mm-f18-arrives-for-sony-full-frame-e-mount-cameras
   * f/1.4 trio: https://www.digitalcameraworld.com/news/vitrox-adds-trio-of-fast-af-primes-for-fuji-x-eos-m-and-sony-a6000-shooters
   * 75mm f/1.2 Pro: https://cined.com/?p=267614
   * 16mm f/1.8: https://www.newsshooter.com/2023/05/30/viltrox-af-16mm-f-1-8-lens-for-sony-e-mount-full-frame-mirrorless-cameras/
   * 135mm f/1.8 LAB: https://www.newsshooter.com/2024/11/07/viltrox-af-135mm-f1-8-lab-fe/
   * 28mm f/4.5: https://digitalcameraworld.com/news/an-unbelievably-small-lens-is-coming-for-sony-e-and-nikon-z-cameras
   * L-Mount Alliance and cine lines: https://leica-camera.com/en-BE/press/viltrox-joins-l-mount-alliance
   * Air primes for L-Mount: https://www.newsshooter.com/2026/09/22/viltrox-brings-its-air-series-to-l-mount-with-four-compact-autofocus-primes/
   */
  /* Representative designs: fast APS-C ultra-wide, full-frame ultra-wide with LCD,
   * autofocus pancake, fast LAB wide-angle, first PRO prime, and HyperVCM LAB telephoto.
   * https://viltrox.com/products/13mm-f14-af-lens-for-fujifilm-x-mount-camera-models
   * https://viltrox.com/blogs/lens-insights/what-makes-the-viltrox-af-16mm-f1-8-fe-z-stand-out
   * https://viltrox.com/blogs/new-in/chip-series-new-release-28mm-f4-5-xf-mount-for-fujifilm
   * https://viltrox.com/products/af-35mm-f1-2-fe
   * https://viltrox.com/products/75mm-f12-xf-lens
   * https://viltrox.com/products/af-135mm-f1-8-lab-fe
   */
  viltrox: {
    founded: 2009,
    headquarters: "Shenzhen, China",
    summary:
      "Chinese maker of photographic and cinema lenses, lens adapters, monitors, and lighting equipment, which began building lenses in 2018 and now offers autofocus primes in Air, Pro and LAB tiers for APS-C and full-frame mirrorless cameras.",
    history:
      "Viltrox is the imaging-equipment brand of Shenzhen Jueying Technology Co., Ltd., established in Shenzhen in September 2009. The company began as a maker of photographic accessories, including lens adapters, LED lighting, extension tubes and monitors, and it still sells adapters, monitors and lights alongside its lenses.\n\nIt moved into lens manufacture in October 2018 with three primes: manual-focus 20mm f/1.8 and 85mm f/1.8 lenses for Sony E and an autofocus 85mm f/1.8 for Fujifilm X. An autofocus 85mm f/1.8 STM for Sony full-frame cameras followed in May 2019. A trio of APS-C autofocus primes, the 23mm, 33mm and 56mm f/1.4, was shown at IBC 2019, reached Fujifilm X first, and was released for Canon EF-M and Sony E in December 2020.\n\nThe AF 75mm f/1.2 for Fujifilm X, announced in December 2022, opened the Pro series, which also includes the APS-C 27mm f/1.2. The full-frame AF 16mm f/1.8 for Sony E followed in May 2023. Late 2024 brought the AF 135mm f/1.8 LAB, the first full-frame large-aperture autofocus telephoto prime in the LAB series, built around a HyperVCM focus motor, and the fixed-aperture AF 28mm f/4.5 pancake.\n\nViltrox expanded into cinema lenses in 2022 with the EPIC anamorphic primes and LUNA zooms. On September 1, 2025 it became the tenth company to join the L-Mount Alliance, and its Air primes reached L-Mount in September 2026. Its lenses are grouped into LAB, Pro, EVO, Air, Raze and EPIC series and are offered for Sony E, Nikon Z, Fujifilm X, L-Mount, Canon EF-M and DJI DL.",
    notableDesigns:
      "AF 13mm f/1.4, AF 16mm f/1.8, AF 28mm f/4.5 Chip, AF 35mm f/1.2 LAB, AF 75mm f/1.2 PRO, AF 135mm f/1.8 LAB",
  },
  vivitar: {
    founded: 1938,
    headquarters: "Santa Monica, California, USA (marketing brand; lenses manufactured in Japan)",
    summary:
      "American photographic brand best known for the Series 1 line of high-performance lenses developed in the 1970s and early 1980s, designed by prominent optical engineers including Ellis Betensky and produced by Japanese manufacturers under contract.",
    history:
      "Vivitar Corporation traces its origins to Ponder & Best, Inc., a photographic equipment importer founded in 1938 in Los Angeles. The company sold imported Japanese photographic accessories under the Vivitar brand starting in 1959, eventually adopting Vivitar Corporation as its corporate name in 1971.\n\nVivitar's commercial model was unusual: the company designed and marketed lenses but contracted their manufacture to Japanese optical firms — primarily Komine, Tokina, Cosina, Kiron, and Mamiya, among others. The brand became known primarily for affordable third-party lenses for the SLR market, but its premium tier, the Series 1, earned a distinct reputation for optical quality that rivaled — and in some cases surpassed — first-party alternatives.\n\nThe Series 1 designation was introduced in 1973 to mark lenses whose designs were developed or supervised by independent optical engineers rather than being straightforward copies of existing formulas. The most prominent contributor was Ellis I. Betensky, an American optical designer and patent holder who collaborated with Ponder & Best on several Series 1 designs. Betensky's patents — including US 3,942,876 covering the 200mm f/3.0 VMC — introduced design innovations such as fixed rear corrector elements that remained stationary during focusing, reducing focus breathing and improving off-axis performance at close distances. Other Series 1 contributors included David Betensky and William Peck.\n\nProduction quality varied by manufacturer: Series 1 lenses made by Komine are generally regarded as the highest-quality examples, with Kiron-made units also well-regarded. The VMC (Variable Multi-Coating) designation, introduced in the mid-1970s, indicated multi-layer anti-reflection coatings applied to all air-glass surfaces — a feature that markedly improved contrast and flare resistance relative to single-coated alternatives.\n\nVivitar was acquired by Hanson Photo in 1992. The brand has since changed hands multiple times and today is largely a consumer electronics label with no connection to the optical engineering tradition of the Series 1 era.",
    notableDesigns: "Series 1 200mm f/3.0 VMC, Series 1 90mm f/2.5 Macro, Series 1 28-90mm f/2.8-3.5",
  },
  // Museum corporate history and a documented Wrayflex with its Unilite lens.
  // https://collection.sciencemuseumgroup.org.uk/people/cp110299
  // https://collection.sciencemuseumgroup.org.uk/objects/co8205017/wrayflex-camera
  // https://patents.google.com/patent/US2499264A/en
  // The lens analysis qualifies the Unilite family association and Table A reconstruction.
  wray: {
    founded: 1850,
    headquarters: "Bromley, Kent, England, United Kingdom (historical optical works)",
    summary:
      "British manufacturer Wray (Optical Works) Ltd, producing astronomical, photographic and military optics and the Wrayflex camera with Unilite lenses.",
    history:
      "William Wray, a solicitor and amateur astronomer, established the optical business in 1850 after making telescopes himself. A merger with the prism-binocular manufacturer Aitcheson in 1908 added binocular production to the firm's lens business. During the First World War it supplied binoculars and photographic lenses for the Royal Flying Corps, and during the Second World War it produced prism binoculars and reflector gunsights for the Royal Air Force. Its postwar civilian products included the Wrayflex 35 mm single-lens reflex camera, documented in a 1951 Science Museum Group example fitted with a 50mm f/2 Unilite. The Bromley works closed in June 1971, with operations transferred to Kershaw's in Leeds.",
    notableDesigns: "Unilite 50mm f/2, Wrayflex 35 mm SLR",
  },
  voigtlander: {
    founded: 1756,
    headquarters: "Nakano, Japan (manufactured by Cosina)",
    summary:
      "The oldest name in optics, now producing high-performance manual-focus lenses under Cosina that combine classic optical formulas with modern glass technology and extreme apertures.",
    history:
      "Voigtländer's origins trace to 1756 in Vienna, making it the oldest optical company name in continuous existence. Johann Christoph Voigtländer began producing mathematical instruments, and his grandson Peter Wilhelm Friedrich von Voigtländer created the first mathematically computed photographic lens — the Petzval Portrait lens (1840), designed by Joseph Petzval, which was 16 times faster than the Daguerreotype's original optic.\n\nThroughout the 19th and 20th centuries, Voigtländer produced landmark designs including the Heliar (1900), a five-element lens noted for its smooth rendering and correction of spherical aberration, and the Color-Skopar and Ultron series. The company relocated from Vienna to Braunschweig, Germany in 1849 and changed hands several times — acquired by Schering AG in the 1920s, sold to the Carl Zeiss Foundation in 1956, merged into Zeiss Ikon in 1965, and eventually passing through Rollei and Plusfoto before the brand was licensed to Cosina.\n\nSince 1999, the Voigtländer brand has been manufactured by Cosina Co. Ltd. of Japan, which produces a line of manual-focus lenses for Leica M, Sony E, Nikon Z, and other mounts. Cosina's Voigtländer lenses are known for pushing aperture boundaries (the Nokton 50mm f/1.0) and for applying modern multi-coating and aspherical technology to refined versions of classic formulas like the Heliar and APO-Lanthar.",
    notableDesigns: "Heliar, Nokton, APO-Lanthar, Color-Skopar, Ultron",
  },
  konica: {
    founded: 1873,
    headquarters: "Tokyo, Japan",
    summary:
      "Japanese imaging pioneer founded in 1873 as a photographic-materials shop, later producing the Hexar and Hexanon lens families and the Konica AR SLR system before merging with Minolta in 2003 and transferring its camera division to Sony in 2006.",
    history:
      "Konica's origins reach back to 1873, when Sugiura Rokusaburō opened a photographic and lithographic-materials shop in Tokyo's Kojimachi district under the name Konishi-ya. Renamed Konishi Honten in 1876 and reorganized as Konishiroku Photo Industry Co., Ltd. in 1921, the company spent the early twentieth century building Japan's first major domestic supply of photographic film, paper, and chemistry — categories Japan had previously imported entirely from Europe.\n\nThe Konica camera brand debuted in 1948 with the Konica I, a coupled-rangefinder 35 mm camera fitted with a Hexar 50 mm f/3.5 and later the larger-aperture Hexanon. The Hexanon name became Konica's standard photographic-lens marque, expanding from the original six-element double-Gauss heritage of the Hexar into retrofocus wides, fast standards, and short telephoto portraits. The Konica F (1960) was Japan's first 35 mm SLR with a 1/2000 s focal-plane shutter, and the Autoreflex T (1968) introduced through-the-lens metering combined with shutter-priority automatic exposure — a control philosophy Konica championed for the next two decades.\n\nThe Konica AR-mount SLR system, introduced with the Autoreflex T, ran through the FT-1 Motor (1983) and earned a reputation for compact, well-corrected primes — particularly the Hexanon AR 57 mm f/1.2, the 40 mm f/1.8 'pancake', and the 50 mm f/1.7. Konica left the SLR market in the late 1980s but returned to enthusiast photography with the Hexar AF (1992) — a fixed-lens 35 mm f/2 compact whose mechanical and optical refinement earned it cult status — and the Hexar RF (1999), an electronically-controlled Leica M-mount rangefinder body sold with M-Hexanon lenses.\n\nKonica merged with Minolta in 2003 to form Konica Minolta Holdings, Inc., consolidating the two companies' imaging, optics, and office-equipment businesses. The combined entity exited the camera and photo business in March 2006, transferring its DSLR and lens assets to Sony — which adopted them as the foundation for the Sony α (Alpha) A-mount system. The Konica name today survives in Konica Minolta's office-imaging, medical-imaging, and industrial-inspection businesses.",
    notableDesigns:
      "Hexanon AR 57mm f/1.2, Hexanon AR 40mm f/1.8, Hexar AF 35mm f/2, M-Hexanon 50mm f/2, M-Hexanon 90mm f/2.8",
  },
  laowa: {
    founded: 2013,
    headquarters: "Hefei, Anhui, China",
    summary:
      "Chinese optical manufacturer behind the Laowa lens brand, known for unusual macro, ultra-wide, shift, probe, f/0.95, and cine optics aimed at independent still and motion-image shooters.",
    history:
      "Anhui Changgeng Optics Technology Co., Ltd., internationally branded as Venus Optics, was founded in Hefei on July 29, 2013 by a team of optical designers and photographers. Its consumer-facing lens brand is Laowa, a name derived from founder Li Dayong's online nickname; the company positions the line around distinctive, practical, and affordable optics rather than direct copies of first-party camera-system lenses. Headquarters and manufacturing are in Hefei, with sales and marketing presence in Hong Kong and distribution abroad.\n\nEarly Laowa releases set the tone: the 60mm f/2.8 2X Ultra-Macro (2014) gave 2:1 magnification while still focusing to infinity, followed by the 15mm f/4 Wide Angle Macro, the 105mm f/2 STF Bokeh Dreamer, and the 12mm f/2.8 Zero-D. The 12mm Zero-D Kickstarter in 2016 brought wider international attention to the brand and cemented the Zero-D label for ultra-wide designs that aim to keep rectilinear distortion low.\n\nFrom 2017 onward Laowa expanded across mirrorless mounts and specialty categories: compact Micro Four Thirds and APS-C ultra-wides, full-frame 15mm f/2 and 9mm f/5.6 lenses, 2X APO macros, tilt-shift and shift lenses, and the 24mm f/14 2X Macro Probe / PeriProbe family. The company's cine division followed with the 12mm T2.9 Zero-D Cine, OOOM 25-100mm T2.9, Nanomorph anamorphic lenses, Proteus 2X anamorphics, Ranger compact zooms, and other video-oriented versions of its stills designs. By the mid-2020s Laowa had also begun adding autofocus lenses while keeping its core identity in unusual manual-focus optical tools.",
    notableDesigns:
      "60mm f/2.8 2X Ultra-Macro, 15mm f/4 Wide Angle Macro, 12mm f/2.8 Zero-D, 24mm f/14 2X Macro Probe, 9mm f/5.6 FF RL, 100mm f/2.8 2X Ultra Macro APO, 10mm f/2.8 Zero-D AF, Nanomorph anamorphic cine lenses",
  },
  // Sources: manufacturer's Sensorex manual, pp. 4 and 44–46 (early lens designs),
  // Auto Sensorex EE manual (E lenses / exposure), and dx-3 manual (origins / EC series).
  // https://www.pacificrimcamera.com/rl/02328/02328.pdf
  // https://butkus.org/chinon/miranda/miranda_ee/miranda_auto_sensorex_ee.pdf
  // https://www.cameramanuals.org/miranda_pdf/miranda_dx-3.pdf
  // Company chronology and later branding; founding dates differ (1946 in Miranda's
  // own account, 1947 in later histories), so the text identifies the source of 1946.
  // https://mirandageek.eu/about-miranda
  // https://japb.net/business/company-profiles/miranda/
  miranda: {
    founded: 1946,
    headquarters: "Tokyo, Japan",
    summary:
      "Japanese camera company known for its adaptable 35 mm SLR systems, interchangeable viewfinders, and Auto Miranda and Auto EC lens ranges.",
    history:
      "Miranda grew out of Orion Seiki, a postwar Tokyo camera workshop founded by Akira Ogihara and Shintarō Ōtsuka, both trained in aeronautical engineering. Miranda's own company history dates its beginnings to 1946. Repairs, lens adapters, the Mirax reflex housing, and Focabell bellows preceded the company's move into complete cameras. The Miranda T, introduced in 1955, was among the earliest Japanese 35 mm SLRs with an eye-level pentaprism; its removable finder established a defining feature of the system. Orion adopted the Miranda company name in the 1950s.\n\nMiranda built its reputation around adaptable SLRs: interchangeable finders, a lens mount combining an external bayonet with an internal 44 mm screw thread, and accessories for close-up and scientific photography. The Sensorex brought through-the-lens metering into this modular system, while the Auto Sensorex EE added shutter-priority automatic exposure with Auto Miranda E lenses. Allied Impex, the American distributor behind the Soligor brand, became Miranda's owner during the 1960s. Soligor-branded lenses formed part of the early system alongside the later Auto Miranda ranges.\n\nThe lenses deserve attention in their own right. The early Auto Miranda 50mm f/1.4 supplied for the Sensorex used an eight-element, six-group Gauss-type design, distinct from later lenses carrying the same focal length and aperture. The Auto Miranda 25mm f/2.8 covered an 82° angle of view with eight elements in seven groups and focused down to 0.25 m; the 105mm f/2.8 provided a compact portrait option. In the 1970s, the Auto EC series emphasized smaller, lighter lenses for bodies such as the dx-3, spanning fast 50mm standards, wide-angles, and telephotos including the 35mm f/2.8, 135mm f/2.8, and 200mm f/3.5.\n\nThe compact dx-3 exchanged the traditional removable finder for a fixed prism and an electronically controlled shutter. It could not reverse the company's decline: Miranda entered bankruptcy and ended camera production in 1976. Dixons later revived the name on cameras, lenses, and accessories sourced from other manufacturers. Those later Miranda-branded products belong to a separate chapter from the original Japanese SLR system.",
    notableDesigns:
      "Auto Miranda 50mm f/1.4 (eight-element), Auto Miranda 25mm f/2.8, Auto Miranda 105mm f/2.8, Auto EC 35mm f/2.8, Auto EC 135mm f/2.8, Auto EC 200mm f/3.5",
  },
  // Company names, dates and factory: https://camera-wiki.org/wiki/Petri
  // First SLR, 1962 renaming, October 1977 bankruptcy and successor: https://ja.wikipedia.org/wiki/%E3%83%9A%E3%83%88%E3%83%AA%E3%82%AB%E3%83%A1%E3%83%A9
  // Lens mounts and the 1974 FTX: https://en.wikipedia.org/wiki/Petri_Camera
  // 55mm lenses and their designers: https://spiral-m42.blogspot.com/2017/04/petri-camera-petri-55mm-f18.html
  // https://spiral-m42.blogspot.com/2017/06/petri-camera-co-high-speed-petri-part-5.html
  petri: {
    founded: 1907,
    headquarters: "Tokyo, Japan",
    summary:
      "Japanese camera company, known as Kuribayashi until 1962, that sold inexpensive 35 mm SLRs with their own breech-lock mount and lenses.",
    history:
      "Petri began in 1907 as Kuribayashi Seisakusho, a Tokyo workshop founded by Yōji Kuribayashi that made tripods and dark boxes before it made cameras. The company used several versions of the Kuribayashi name, had its head office in Chiyoda by 1949 and its factory in Adachi. It took the name Petri Camera in 1962.\n\nIts first 35 mm SLR, the Petri Penta of 1959, had an M42 screw mount. Most of the SLRs that followed used Petri's own breech-lock mount, among them the V6 and, from 1967, the FT. Petri returned to the M42 screw with the FTX in 1974.\n\nThe 55mm f/1.8 of the early SLRs was replaced by a new six-element design by Kunio Shimada, who also designed the seven-element 55mm f/1.4 released in 1967.\n\nPetri went bankrupt in October 1977. Its union carried the business on as Petri Kōgyō, which made cameras into the 1980s and then moved to telescopes and binoculars.",
    notableDesigns: "Petri Penta, Petri V6 and Petri FT SLRs; C.C. Auto 55mm f/1.8 and 55mm f/1.4",
  },
  minolta: {
    founded: 1928,
    headquarters: "Osaka, Japan",
    summary:
      "Japanese camera and lens manufacturer whose Rokkor optics, SR / MC / MD SLR mounts, and pioneering A-mount autofocus system shaped late twentieth-century photography before the camera division was absorbed into Sony in 2006.",
    history:
      "Minolta was founded in 1928 in Osaka by Kazuo Tashima as Nichi-Doku Shashinki Shōten ('Japan-Germany Camera Company'), with German engineers Billy Neumann and Willy Heilemann assisting in early production. The company was renamed Molta Goshi-Kaisha in 1931 and Chiyoda Kogaku Seiko K.K. in 1937; the trade name 'Minolta' (an acronym for 'Mechanism, Instruments, Optics and Lenses by Tashima') was applied to its cameras from 1933 onward and became the corporate name in 1962.\n\nMinolta's photographic-lens identity centered on the Rokkor brand, named after Mount Rokkō overlooking Kobe. The SR-2 (1958) introduced the SR bayonet that — through the MC and MD revisions — supported nearly thirty years of Minolta SLR production. The company built a reputation for innovative metering and exposure automation: the SR-T 101 (1966) used CLC dual-cell averaging metering, and the XD-7 / XD-11 (1977) was the world's first multi-mode (program, aperture-priority, shutter-priority, manual) 35 mm SLR. Minolta cameras flew on the Mercury and Gemini space programs, and a Hi-Matic 7 was carried aboard John Glenn's Mercury-Atlas 6 mission in 1962.\n\nMinolta's most consequential product was the Maxxum 7000 / α-7000 / Dynax 7000 (1985) — the first 35 mm SLR with a fully integrated body autofocus system, motor-driven film transport, and an electronically coupled lens mount (the A-mount). Commercial success was enormous, but Honeywell sued Minolta for infringing patents on phase-detection autofocus and a 1991 verdict awarded Honeywell roughly $127 million in damages — at the time the largest patent settlement in U.S. history. Minolta absorbed the loss and continued with the Dynax / Maxxum 9 (1998) and Maxxum 7 (2000) bodies and an expanding line of AF Apo, Apo Tele, G-series, and Limited lenses.\n\nKonica and Minolta merged in 2003 to form Konica Minolta Holdings, Inc., and the combined company exited the camera business in March 2006. Sony — already collaborating with Konica Minolta on a DSLR project — acquired the DSLR and lens IP, which became the basis of the Sony α DSLR and SLT cameras. The A-mount lens roadmap continued under Sony as Sony A-mount with G-branded native lenses and Carl Zeiss ZA-branded co-developed optics, extending the original Minolta optical heritage well into the 2010s.",
    notableDesigns:
      "MC Rokkor-PG 58mm f/1.2, MD Rokkor 50mm f/1.4, AF 50mm f/1.4, AF 85mm f/1.4 G, AF 200mm f/2.8 APO G, AF 28-70mm f/2.8 G",
  },
  mamiya: {
    founded: 1940,
    headquarters: "Tokyo, Japan (historical); Copenhagen, Denmark (Phase One successor)",
    summary:
      "Japanese camera and optical maker best known for modular medium-format systems, leaf-shutter lenses, large-negative rangefinders, and the RB67, RZ67, M645, Mamiya 6, and Mamiya 7 lens families.",
    history:
      "Mamiya Camera was founded in Tokyo in 1940 by camera designer Seiichi Mamiya and financial backer Tsunejiro Sugawara. Its first product, the Mamiya Six folding camera, used a distinctive coupled-back focusing mechanism and established the company's preference for mechanically inventive medium-format equipment. Postwar lines expanded through the Mamiyaflex and C-series twin-lens reflex cameras, Mamiya Press and Universal rangefinders, and 35 mm SLR systems carrying Mamiya-Sekor lenses.\n\nThe RB67, introduced in 1970, became Mamiya's defining professional system: a fully mechanical 6x7 SLR with bellows focusing, rotating backs, and leaf shutters in the lenses. The smaller M645 followed in 1975, while the electronically controlled RZ67 extended the studio platform in 1982. Mamiya later developed two unusually compact interchangeable-lens rangefinder systems, the 6x6 Mamiya 6 and 6x7 Mamiya 7, whose short back-focus freedom supported highly corrected wide-angle and standard lenses.\n\nThe company name changed through Mamiya-OP and Mamiya Digital Imaging as the business moved from film into autofocus 645 cameras and digital backs. Phase One acquired the medium-format camera assets and continued Mamiya-derived 645 bodies and lenses before consolidating the system under the Phase One brand. The historical Mamiya catalog remains unusually broad, spanning compact 35 mm optics, bellows-focused studio lenses, macro and soft-focus specialties, and portable medium-format rangefinder designs.",
    notableDesigns:
      "Mamiya-Sekor lenses, Mamiya C-series TLR, Mamiya Press, RB67, RZ67, M645, Mamiya 6, Mamiya 7, Sekor AF 150mm f/2.8 IF D",
  },
  // Company history: Meike corporate site, https://mkgrip.com/aboutus.html?tid=10004 (read 2026-11-16)
  // Patentee: https://patents.google.com/patent/CN217606166U/en
  // 2016 manual lenses: https://old.imaging-resource.com/news/2016/05/29/meike-launches-lens-line-with-four-manual-mirrorless-lenses-ranging-from-25
  // Cine lenses: https://www.fujirumors.com/tag/meike-25mm-t2-2/, https://nofilmschool.com/meikes-new-35mm-cine-lens,
  // https://www.newsshooter.com/2021/02/23/meike-s35-50mm-t2-1/
  // Autofocus lenses: https://petapixel.com/2018/04/21/meike-unveils-a-85mm-f-1-8its-first-autofocus-lens/
  // https://petapixel.com/2020/08/11/meike-unveils-cheap-85mm-f-1-8-for-canon-and-nikon-its-first-af-lens/
  // https://petapixel.com/2022/06/23/meike-launches-200-85mm-f-1-8-af-lens-for-sony-full-frame-cameras/
  // https://www.newsshooter.com/2023/11/27/meike-85mm-f1-4-full-frame-auto-focus-portrait-lens/
  // https://www.diyphotography.net/meike-announced-their-first-af-aps-c-lens-meike-55mm-f-1-4/
  // https://photorumors.com/2024/11/12/meike-85mm-f-1-8-pro-lens-announced-in-china-e-z-l/
  meike: {
    founded: 2005,
    headquarters: "Shenzhen and Chengdu, China; brand company registered in Hong Kong",
    summary:
      "Chinese maker of autofocus and manual-focus photographic lenses, cine lenses, flashes and camera accessories, whose Meike brand was started in 2005 by a Shenzhen mould maker and is now built in Chengdu.",
    history:
      "Meike traces its company to Shenzhen Hengxin Precision, a mould maker founded in July 1997. In December 2005 it became Huitian Mould (Shenzhen) and registered Hong Kong Meike Digital Technology to sell photographic equipment under the Meike name. In 2009 it bought land in the Xindu industrial park in Chengdu and built a factory there, setting up Chengdu Weizheng Digital Technology that December.\n\nIn 2016 the photographic press still described Meike as a camera accessory manufacturer. That May it launched a line of manual-focus lenses for mirrorless cameras: a 25mm f/0.95, 28mm f/2.8, 35mm f/1.7 and 50mm f/2.0. A cine 25mm T2.2 was announced in February 2018, and by 2021 the cine range had grown to T2.2 mini primes, Super 35 primes and full-frame T2.1 primes. In July 2019 the Shenzhen company took the name Shenzhen Huitian Film and Television Equipment Co., Ltd. as that work expanded.\n\nMeike's first autofocus lens, an 85mm f/1.8 for Canon EF, was announced in April 2018 and went on sale in August 2020 for Canon EF and Nikon F. An 85mm f/1.8 STM for Sony E followed in June 2022 and an 85mm f/1.4 for Sony E and Nikon Z in November 2023, with an L-mount version in July 2024. A 55mm f/1.4 for APS-C cameras arrived in March 2024 and an 85mm f/1.8 Pro that November.\n\nIn April 2021 the tooling and moulding departments moved from Shenzhen to Chengdu, which became the production base, while research and sales stayed in Shenzhen. The Shenzhen company holds CN 217606166 U, the source of the 85mm f/1.8 entry in this catalog.",
    notableDesigns:
      "25mm f/0.95, 35mm f/1.7, 50mm f/1.2, Mini Prime 25mm T2.2, FF Prime 35mm T2.1, AF 85mm f/1.8 STM, AF 85mm f/1.4 STM, AF 55mm f/1.4",
  },
  pentax: {
    founded: 1919,
    headquarters: "Tokyo, Japan (Ricoh Imaging Company since 2011)",
    summary:
      "Japanese SLR pioneer whose Asahi Optical Co. produced Japan's first 35 mm SLR, popularized through-the-lens metering, designed the open K-mount, and continues today under Ricoh Imaging as a deliberately independent DSLR and medium-format brand.",
    history:
      "Asahi Optical Joint Stock Co. was founded in November 1919 in the Toshima district of Tokyo, originally to produce spectacle lenses. By 1923 the company had begun supplying camera lenses to other Japanese manufacturers (including Konishiroku and the early Olympus), establishing itself as one of Japan's first specialist optical-glass workshops. The Asahiflex (1952) was Japan's first 35 mm single-lens reflex camera, and its successor — the Asahiflex IIB (1954) — introduced the instant-return mirror, a feature that would soon become standard across the SLR industry.\n\nThe Asahi Pentax (1957) gave the brand its enduring name, derived from 'PENTAprism' (the eye-level prism finder it inherited from Contax/East German tradition) and the bayonet-derived 'contAX' suffix. Pentax adopted the M42 'Praktica' screw mount and built up a wide lens line under the Takumar and later Super-Takumar / SMC Takumar names. The Spotmatic (1964) popularized through-the-lens (TTL) stop-down metering at consumer prices, and the SMC (Super Multi Coating) treatment introduced in 1971 set a multi-layer anti-reflection benchmark that influenced every coating program that followed.\n\nIn 1975, Pentax replaced the M42 screw mount with the K-mount bayonet — explicitly licensed as an open standard, with Ricoh, Chinon, Cosina, and others adopting it. The K-mount has remained mechanically and optically compatible across more than four decades, from the K1000 manual SLR (1976) through modern Pentax K-1 II full-frame DSLRs. The LX (1980) was Pentax's modular professional SLR, and the company was equally serious about medium format: the 6×7 (1969, modernized as the 67 II in 1998) and the autofocus 645 / 645N / 645D / 645Z (1984–2014) carried the Pentax name into the studio and landscape markets.\n\nAsahi Optical Co. renamed itself Pentax Corporation in 2002. Hoya acquired Pentax in 2007, primarily for its medical-endoscope business, and in 2011 sold the imaging division to Ricoh — forming Ricoh Imaging Company, Ltd., while Hoya retained the medical-optics operations. Under Ricoh, Pentax has continued as a deliberately independent DSLR and medium-format brand: the K-3 III APS-C and K-1 II full-frame DSLRs, the Pentax 645Z medium-format DSLR, and the renowned DA Limited compact prime series (DA 21 mm, 40 mm, and 70 mm Limited) recognized for their all-metal barrels and distinct rendering character.",
    notableDesigns:
      "Super-Takumar 50mm f/1.4, SMC Takumar 35mm f/2, SMC Pentax-A* 85mm f/1.4, SMC Pentax-FA 31mm f/1.8 AL Limited, smc Pentax-DA 21mm f/3.2 AL Limited, HD Pentax-D FA* 50mm f/1.4 SDM AW",
  },
  "schneider-kreuznach": {
    founded: 1913,
    headquarters: "Bad Kreuznach, Germany",
    summary:
      "German optical manufacturer renowned for large-format view-camera lenses (Symmar, Super-Angulon, Apo-Symmar), enlarging optics (Componon), and modern cinema and industrial lenses produced from its Bad Kreuznach factory.",
    history:
      "Schneider was founded on January 18, 1913 in Bad Kreuznach by Joseph Schneider as Optische Anstalt Jos. Schneider & Co. The company began producing photographic lenses for plate cameras in 1919 — the symmetrical Symmar standard lens and the Tessar-derivative Xenar were among its earliest catalog entries. Through the interwar period Schneider built a reputation for view-camera optics: the Symmar (1920) and its modern descendants the Symmar-S, Apo-Symmar, and Apo-Symmar L; the Angulon (1930) and Super-Angulon (1956) wide-angles; the Tele-Xenar telephotos; and the Componon and Componar enlarging lenses that dominated darkroom workflows for decades.\n\nFor 35 mm photography Schneider partnered with Kodak from the 1930s onward, producing Retina-Xenon, Retina-Xenar, and Retina-Curtagon lenses for the Kodak Retina folding and Reflex S SLR cameras. Independent SLR-mount lenses for Edixa, Exakta, M42, and (later) Leica R were sold under the Curtagon (retrofocus wide), Xenon (fast standard), Tele-Xenar, and Variogon (zoom) names. The Xenotar — a five-element high-speed normal lens — appeared on Rollei TLR cameras and a number of medium-format bodies. The PC-Super-Angulon 28 mm and 35 mm shift lenses for Leica R and Canon EF set early benchmarks for perspective-control optics on small-format cameras.\n\nToday Schneider Kreuznach designs and manufactures large-format Super-Symmar and Apo-Symmar view-camera lenses, the Cine-Xenar III and Xenon FF cinema prime series, and a broad range of industrial, machine-vision, aerial-reconnaissance, and broadcast optics. Schneider acquired the German-American Isco-Optic group in 2002, gaining the Iscorama anamorphic-attachment line, and in 2011 acquired Linhof, the Munich-based large-format camera maker — complementing its view-camera optics with a body line.",
    notableDesigns:
      "Super-Angulon 90mm f/8, Symmar-S 150mm f/5.6, Apo-Symmar L 240mm f/5.6, Cine-Xenar III 35mm T2.1, PC-Super-Angulon 28mm f/2.8, Componon-S 50mm f/2.8",
  },
  sigma: {
    founded: 1961,
    headquarters: "Setagaya, Tokyo, Japan (manufactured in Aizu, Fukushima)",
    summary:
      "Japanese third-party lens maker whose Global Vision Art / Contemporary / Sport line repositioned the brand as a premium optical designer, complemented by the Foveon X3-sensor SD and dp camera lines and the L-mount fp full-frame mirrorless body.",
    history:
      "Sigma Corporation was founded in 1961 by Michihiro Yamaki in Setagaya, Tokyo, initially producing tele-converters and replacement lenses for the Japanese SLR market. The company expanded steadily through the 1960s and 1970s, building one of the first independent third-party zoom lenses (the High-Speed Zoom 39–80 mm, 1973) and entering the full-time autofocus market in 1985 alongside Minolta's α-7000. By the 1990s Sigma was Japan's largest independent lens manufacturer, supplying Canon EF, Nikon F, Pentax KAF, Sony A, and its own Sigma SA mounts in volume.\n\nSigma's manufacturing is unusual among its peers: every step from glass molding through final assembly takes place at a single factory complex in Aizu, Fukushima Prefecture. The company also runs an unusually deep R&D investment for its size, and acquired the Foveon Inc. CMOS-sensor business in 2008. The Foveon X3 sensor — a stacked three-layer design that captures full color at every pixel rather than interpolating from a Bayer mosaic — powered the Sigma SD9 (2002), SD14, SD1, and the dp Quattro fixed-lens compacts (2014), all of which earned dedicated followings for their distinctive rendering.\n\nThe defining shift came in 2012 with Sigma's Global Vision lineup, which restructured the entire catalog into three product families — Art (premium primes and fast zooms targeting maximum optical quality), Contemporary (compact, all-purpose lenses), and Sport (long-focal-length telephotos and supertelephotos). The Art-series 35 mm f/1.4 DG HSM (2012), 50 mm f/1.4 DG HSM (2014), and 85 mm f/1.4 DG HSM (2016) collectively repositioned Sigma as a serious premium optical designer rather than a budget alternative, with measured optical performance frequently equaling or exceeding first-party L, S, GM, and ZEISS competitors.\n\nIn 2018 Sigma joined the L-mount Alliance with Leica and Panasonic, and in 2019 launched the fp — a then-record-smallest full-frame mirrorless camera — followed by the fp L (2021). The mirrorless-native DG DN Art and DC DN Contemporary lens lines, designed from scratch for the short-flange L, Sony E, Fujifilm X, Canon RF, and Nikon Z mounts, now span fast wide-angles to portrait teles. Sigma remains a family-owned company, led since 2012 by Kazuto Yamaki — the founder's son — following Michihiro Yamaki's death.",
    notableDesigns:
      "35mm f/1.4 DG HSM Art, 50mm f/1.4 DG HSM Art, 85mm f/1.4 DG HSM Art, 14mm f/1.8 DG HSM Art, 105mm f/1.4 DG HSM Art, 28mm f/1.4 DG HSM Art, 50mm f/1.2 DG DN Art",
  },
  sony: {
    founded: 1946,
    headquarters: "Minato, Tokyo, Japan",
    summary:
      "Japanese electronics conglomerate whose camera division — built on Konica Minolta's DSLR business and Sony's own CMOS-sensor expertise — established the E-mount full-frame mirrorless system and the G Master and ZA Carl Zeiss premium lens lines.",
    history:
      "Sony was founded on May 7, 1946 in Tokyo as Tokyo Tsushin Kogyo K.K. by Masaru Ibuka and Akio Morita, and renamed Sony Corporation in 1958. Although best known for consumer electronics, Sony has a long history in imaging: the Mavica prototype (1981) was an early electronic still camera, and Sony's CMOS image-sensor business has grown to become the largest in the world, supplying sensors used by Nikon, Fujifilm, Pentax, OM Digital Solutions, and many others.\n\nSony's modern interchangeable-lens camera business began in 2006 with the acquisition of Konica Minolta's DSLR division. The first product, the Sony α100 (2006), was an evolution of Konica Minolta's Maxxum / Dynax line and used the existing A-mount lens system. Sony continued to develop A-mount DSLR and SLT (Single-Lens Translucent) bodies — culminating in the α99 II (2016) — while extending the lens roadmap with G-series Sony-branded primes and zooms and Carl Zeiss ZA-branded lenses produced in collaboration with Zeiss Oberkochen.\n\nThe more consequential pivot came in 2010 with the launch of the NEX-3 and NEX-5 — the first cameras using Sony's new short-flange E-mount, paired with APS-C sensors. In October 2013, Sony released the α7 and α7R — the world's first full-frame mirrorless interchangeable-lens cameras, also on the E-mount. The α7-series rapidly defined a new market: by 2017 the α9, the first stacked-sensor mirrorless camera, offered blackout-free 20 fps continuous shooting and effectively ended Canon and Nikon's lock on professional sports photography. Subsequent generations — the α7R IV (61 MP), the α1 (2021, 50 MP at 30 fps), the α7 IV, and the α9 III (the first full-frame global-shutter mirrorless body, 2024) — extended Sony's mirrorless lead.\n\nThe E-mount lens roadmap is now one of the broadest in the industry, with first-party G Master (premium), G (mid-tier), Sony native, and ongoing ZEISS-branded lenses, plus extensive third-party support from Sigma, Tamron, Tokina, Samyang, Voigtländer (Cosina), and others. Sony also produces premium fixed-lens compacts under the RX series — the RX1 / RX1R II (full-frame compacts with a 35 mm Zeiss Sonnar), the RX10 IV (1-inch superzoom), and the pocket-sized RX100 series — extending the company's optical design footprint beyond the interchangeable-lens system.",
    notableDesigns:
      "FE 35mm f/1.4 GM, FE 24mm f/1.4 GM, FE 50mm f/1.2 GM, FE 85mm f/1.4 GM, FE 135mm f/1.8 GM, FE 70-200mm f/2.8 GM OSS II, FE 24-70mm f/2.8 GM II",
  },
};

/** Look up maker details by slug; returns null if unknown. */
export function getMakerDetails(slug: string): MakerDetails | null {
  return MAKER_DETAILS[slug] ?? null;
}
