import type { TranslationOf } from "../../types.js";
import type { mtfNotes as source } from "../en/mtfNotes.js";

export const mtfNotes = {
  "mtfNotes.spectrum.reference": "Die MTF bei der Referenzwellenlänge",
  "mtfNotes.spectrum.single": "Die MTF bei einer einzelnen Wellenlänge",
  "mtfNotes.spectrum.cdf": "Die C/d/F-MTF",
  "mtfNotes.spectrum.photopic": "Die photopische MTF",
  "mtfNotes.gap.partialDispersion":
    "für ein Glas mit niedriger Dispersion (ν{line} {vd}) keine Daten zur Teildispersion vorliegen",
  "mtfNotes.gap.eLine": "für ein auf die e-Linie bezogenes Glas keine Dispersionsdaten aus einem Katalog vorliegen",
  "mtfNotes.gap.abbe": "für ein Glas keine Abbe-Zahl vorliegt",
  "mtfNotes.gap.span": "für ein Glas kein auswertbarer gemessener Dispersionsbereich vorliegt",
  "mtfNotes.spectrumUnavailable":
    "{spectrum} ist nicht verfügbar, weil {gap}. Die MTF bei der Referenzwellenlänge bleibt verfügbar.",
  "mtfNotes.spectrumFallback": "{spectrum} ist nicht verfügbar, weil {gap}; gezeigt wird die Referenzwellenlänge.",
  "mtfNotes.reference": "n{line} und ν{line}",
  "mtfNotes.dispersion.reference": {
    one: "Die Dispersion von {count} Glas ist aus {references} geschätzt.",
    other: "Die Dispersion von {count} Gläsern ist aus {references} geschätzt.",
  },
  "mtfNotes.dispersion.partial": {
    one: "Die Dispersion von {count} Glas ist geschätzt, und zwar aus gemessenen Brechzahlen für Rot und Blau mit geschätzter g-Brechzahl.",
    other:
      "Die Dispersion von {count} Gläsern ist geschätzt, und zwar aus gemessenen Brechzahlen für Rot und Blau mit geschätzter g-Brechzahl.",
  },
  "mtfNotes.dispersion.both":
    "Die Dispersion von {total} ist geschätzt: bei {some} aus {references}, bei {rest} aus gemessenen Brechzahlen für Rot und Blau mit geschätzter g-Brechzahl.",
  "mtfNotes.dispersion.glasses": { one: "{count} Glas", other: "{count} Gläsern" },
  "mtfNotes.glasses.reference": {
    one: "Für {count} Glas liegen nur {references} vor; seine Dispersion ist über die Teildispersionen der Normalgeraden geschätzt.",
    other:
      "Für {count} Gläser liegen nur {references} vor; ihre Dispersion ist über die Teildispersionen der Normalgeraden geschätzt.",
  },
  "mtfNotes.glasses.partial": {
    one: "{count} Glas hat gemessene Brechzahlen für Rot und Blau, die g-Brechzahl ist geschätzt.",
    other: "{count} Gläser haben gemessene Brechzahlen für Rot und Blau, die g-Brechzahl ist geschätzt.",
  },
  "mtfNotes.glasses.effect": "Der primäre Farbfehler bleibt exakt, das sekundäre Spektrum ist eine Näherung.",
  "mtfNotes.fisheye":
    "Für Fischaugenprojektionen ist keine MTF verfügbar; die Feldachse erfordert eine Zuordnung über die Projektion statt der Bildhöhe entlang eines Meridians.",
  "mtfNotes.folded": "Die geometrische MTF auf einem verallgemeinerten Strahlengang erfordert koaxiale Flächen.",
  "mtfNotes.annular":
    "Für ringförmige Öffnungen ist keine MTF verfügbar; die Beugung erfordert optische Wegdifferenzen über die zentrale Abschattung hinweg.",
  "mtfNotes.diffractive":
    "Für diffraktive Flächen ist keine MTF verfügbar; spektrale Ergebnisse erfordern ein Modell der wellenlängenabhängigen Beugungsordnung.",
  "mtfNotes.blocking":
    "Für abschattende Flächen ist keine MTF verfügbar; das Pupillenmodell setzt einen sequenziellen, brechenden Strahlengang voraus.",
  "mtfNotes.tiltedPlane":
    "Die MTF erfordert eine Bildebene senkrecht zur optischen Achse; Richtungskosinus für geneigte Ebenen sind nicht modelliert.",
  "mtfNotes.backwardPlane":
    "Die MTF erfordert eine nach vorn gerichtete Bildebene; das Modell der bildseitigen Richtungskosinus setzt eine in Achsenrichtung positive Normale voraus.",
  "mtfNotes.physicalFrame":
    "Für MTF-Feldkarten und Messungen mit Shift sind ein bekanntes Bildformat, ein flacher Sensor senkrecht zur optischen Achse und ein rotationssymmetrisches refraktives Objektiv erforderlich.",
  "mtfNotes.movement": "Für MTF muss die Objektivposition bekannt und der Tilt auf 0° eingestellt sein.",
  "mtfNotes.foldedDiffraction":
    "Die MTF mit Beugung ist hier nicht verfügbar. Das Schätzverfahren mit gescherten Strahlen liest die Phase aus den Auftreffpunkten entlang der Scherung ab, was über eine zentrale Abschattung hinweg eine falsche Phase ergibt. Das Verfahren muss außerdem noch für gefaltete Strahlengänge validiert werden und die optische Weglänge über Reflexionen hinweg erfassen.",
  "mtfNotes.obstructedDiffraction":
    "Die MTF mit Beugung ist nicht verfügbar, weil das Schätzverfahren mit gescherten Strahlen über eine zentrale Abschattung hinweg eine falsche Phase ergibt.",
  "mtfNotes.bothGeometric":
    "Dieser Vergleich verwendet für beide Objektive die geometrische MTF, weil für eines oder beide keine Beugungsschätzung vorliegt.",
  "mtfNotes.foldedDistance":
    "Auf diesem Strahlengang ist die MTF nur bei Fokus auf unendlich verfügbar: Der Strahlstart aus endlichem Abstand ist noch nicht modelliert.",
  "mtfNotes.finiteStation": "Die MTF erfordert eine durch die Quelle belegte Fokusstellung im Endlichen.",
  "mtfNotes.documentedStation":
    "Die MTF im Endlichen erfordert eine ausdrücklich dokumentierte Fokus- und Zoomstellung mit festgelegtem Bezug des Objektabstands. Unendlich oder eine dokumentierte Stellung verwenden; interpolierte Fokusstellungen sind nicht verfügbar.",
  "mtfNotes.wavelength":
    "Die MTF bei einer einzelnen Wellenlänge erfordert eine endliche Wellenlänge von {min} bis {max}\u00a0nm.",
  "mtfNotes.request": "Die MTF erfordert endliche physikalische Blenden, Feldpunkte und bildseitige Frequenzen.",
  "mtfNotes.focusMode": "Die MTF erfordert einen ausdrücklich festgelegten Fokusmodus der Bildebene.",
  "mtfNotes.method": "Als MTF-Verfahren sind nur „geometrisch“ und „mit Beugung“ zulässig.",
  "mtfNotes.unverifiedScale":
    "Der Maßstab der Konstruktionsdaten muss geprüft werden, bevor lp/mm angegeben werden können.",
  "mtfNotes.mixedReferences": "Gemischte d/D/e-Brechzahlen erfordern physikalische Wellenlängendaten für jedes Glas.",
  "mtfNotes.simulation": "Simulation der hinterlegten Konstruktionsdaten, kein gemessenes Serienobjektiv.",
  "mtfNotes.circularIris": "Kreisrunde Irisblende; hinterlegte freie Durchmesser und Glaswerte können Näherungen sein.",
  "mtfNotes.excluded":
    "Nicht berücksichtigt sind Vergütung, Fertigungsfehler, nicht erfasste Filterschichten vor dem Sensor, Polarisation und die Signalverarbeitung des Sensors.",
  "mtfNotes.convergenceScope":
    "Numerische Konvergenz belegt nicht die Genauigkeit der Konstruktionsdaten aus der Quelle.",
  "mtfNotes.cylindricalImage":
    "Zylindrische Bildfläche (R = {radius}\u00a0mm): Bildhöhen und Frequenzen werden auf dem abgerollten Film gemessen, entlang der betrachteten Richtung des Bildformats.",
  "mtfNotes.curvedImage":
    "Gekrümmte Bildfläche (R = {radius}\u00a0mm): Bildhöhen sind seitliche Höhen, Frequenzen werden in der x/y-Projektion des Bildes gemessen.",
  "mtfNotes.isotropicPoint":
    "Die Quelle im Endlichen ist ein isotroper Punkt; Feldwinkel werden vom Scheitel der ersten Fläche aus gemessen.",
  "mtfNotes.scale":
    "Die Brennweite der Konstruktionsdaten ({design}\u00a0mm) weicht um {percent}\u00a0% von den {marketed}\u00a0mm laut Hersteller ab; lp/mm gelten im Maßstab der Konstruktionsdaten.",
  "mtfNotes.referencesConverted":
    "Gemischte d/D/e-Bezüge werden mit passender Katalogdispersion auf die d-Linie umgerechnet, verankert an der jeweils hinterlegten Brechzahl.",
  "mtfNotes.cdfEstimate":
    "Schätzung aus den drei Linien C/d/F mit gleicher Gewichtung der einfallenden Intensität, einer gemeinsamen Bildebene und erhaltenem Farbquerfehler; keine breitbandige Kameraempfindlichkeit.",
  "mtfNotes.singleEstimate":
    "Schätzung für die einzelne Wellenlänge {wavelength}\u00a0nm; Strahlstart der Feldpunkte und Fokus auf der Achse verwenden nur diese Linie.",
  "mtfNotes.photopicEstimate":
    "Photopische Gauß-Legendre-Quadratur mit neun Stützstellen (470–650\u00a0nm, V(λ) nach CIE 1924 bei energiegleicher Quelle), einer gemeinsamen Bildebene und erhaltenem Farbquerfehler; nicht die spektrale Empfindlichkeit einer bestimmten Kamera.",
  "mtfNotes.catalogProxies":
    "Passende Kataloggläser liefern spektrale Ersatzwerte, verankert an den hinterlegten Brechzahlen; sie belegen weder die Glassorten der Serie noch die Genauigkeit der MTF.",
  "mtfNotes.shiftSign":
    "Positive Fokusverschiebungen folgen der Normalen der hinterlegten Bildebene (+z). Bei einem rücklaufenden Bündel verkürzt eine positive Verschiebung den letzten Strahlabschnitt.",
  "mtfNotes.geometric":
    "Die geometrische MTF enthält keine Beugung und kann den Kontrast gut korrigierter Objektive nahe der Beugungsgrenze überschätzen.",
  "mtfNotes.diffraction":
    "Die MTF mit Beugung wird aus den durchgerechneten Strahlen berechnet: Die Pupille wird gegen sich selbst geschert, und jede Überlappung erhält ihre Phase aus den Auftreffpunkten der Strahlen. Die Beugung an der tatsächlichen Öffnung des Objektivs ist enthalten; es handelt sich um eine skalare Schätzung ohne Polarisations- und Vergütungseffekte.",
  "mtfNotes.waiting": "Durchrechnung steht noch aus.",
  "mtfNotes.converged": "Abtastung innerhalb von {tolerance} MTF konvergiert.",
  "mtfNotes.unconverged": "Abtastung nicht innerhalb von {tolerance} MTF konvergiert.",
  "mtfNotes.noBand": "Keine angeforderte positive Frequenz liegt im Konvergenzbereich (bis {band}\u00a0lp/mm).",
  "mtfNotes.phaseUnresolved": "Die Pupillenabtastung hat den angeforderten Phasenverlauf nicht aufgelöst.",
  "mtfNotes.secondComparison":
    "Bei wenigen Frequenzen erfordert die Konvergenz einen zweiten Rastervergleich in Folge.",
  "mtfNotes.noChief": "Kein gültiger Hauptstrahl erreicht die Bildebene.",
  "mtfNotes.noReference": "Auf dem vorgesehenen Strahlengang erreicht keine vollständige Feldreferenz die Bildebene.",
  "mtfNotes.noChiefAtHeight": "Kein gültiger Hauptstrahl erreicht diese Bildhöhe.",
  "mtfNotes.noRays": "Durch die freien Durchmesser des Modells erreichen keine Strahlen diese Bildhöhe.",
  "mtfNotes.littlePupil": "Die verbleibende Pupille ist zu klein, um die MTF zu schätzen.",
  "mtfNotes.launchPlane":
    "Die Strahlen dieses Feldpunkts starten auf der Hüllkugel, die das Blendenraster nicht abdeckt: Die Pupille wird in gleich großen Zellen der Startebene abgetastet, nicht gleichmäßig auf der Blende.",
  "mtfNotes.clippedChief":
    "Ein freier Durchmesser hält den Hauptstrahl bei dieser Bildhöhe auf; die Kurve stammt vom noch durchgelassenen Teil des Bündels.",
  "mtfNotes.openBorder":
    "Durchgelassene Strahlen reichen bis an den Rand des abgetasteten Pupillenbereichs; ein Teil des Lichtstroms kann fehlen.",
  "mtfNotes.aimFailed":
    "Kein Abtastpunkt des Blendenrasters mit {cells} Zellen ließ sich bei {wavelength}\u00a0nm anzielen ({reasons}).",
  "mtfNotes.aimCount": "{reason}: {count}",
  "mtfNotes.aimChief": "Auch der Hauptstrahl durch die Blendenmitte ließ sich nicht anzielen ({reason}).",
  "mtfNotes.outsideModel":
    "Außerhalb des modellierten Bildfelds: Jenseits von {height}\u00a0mm lassen die freien Durchmesser des Modells kein Licht durch, oder es fehlt ein Hauptstrahl, der die Bildhöhe festlegt.",
  "mtfNotes.outsideAnnulus":
    "Außerhalb des modellierten Bildfelds: Die vollständige Feldreferenz reicht bis {height}\u00a0mm.",
  "mtfNotes.unresolved": {
    one: "{count} Abtastpunkt der Pupille ließ sich nicht anzielen oder durchrechnen: {details}",
    other: "{count} Abtastpunkte der Pupille ließen sich nicht anzielen oder durchrechnen: {details}",
  },
  "mtfNotes.unresolvedBound": {
    one: "{count} grenzt an das durchgelassene Bündel, trägt {share}\u00a0% des Lichtstroms und ist ausgelassen; MTF-Fehler ≤ {bound}.",
    other:
      "{count} grenzen an das durchgelassene Bündel, tragen {share}\u00a0% des Lichtstroms und sind ausgelassen; MTF-Fehler ≤ {bound}.",
  },
  "mtfNotes.unresolvedFoldedBound": {
    one: "{count} grenzt an das durchgelassene Bündel, trägt {share}\u00a0% des Lichtstroms und ist ausgelassen; MTF-Fehler durch ausgelassenen Lichtstrom ≤ {bound}.",
    other:
      "{count} grenzen an das durchgelassene Bündel, tragen {share}\u00a0% des Lichtstroms und sind ausgelassen; MTF-Fehler durch ausgelassenen Lichtstrom ≤ {bound}.",
  },
  "mtfNotes.unresolvedDiffraction": {
    one: "{count} grenzt an das durchgelassene Bündel, trägt {share}\u00a0% des Lichtstroms und ist ausgelassen; die Beugungsschätzung berücksichtigt diesen Lichtstrom nicht.",
    other:
      "{count} grenzen an das durchgelassene Bündel, tragen {share}\u00a0% des Lichtstroms und sind ausgelassen; die Beugungsschätzung berücksichtigt diesen Lichtstrom nicht.",
  },
  "mtfNotes.unresolvedAway": {
    one: "{count} berührt keine Zelle des durchgelassenen Bündels und wird nicht mitgezählt.",
    other: "{count} berühren keine Zelle des durchgelassenen Bündels und werden nicht mitgezählt.",
  },
  "mtfNotes.tooMuchUnresolved": {
    one: "{count} Abtastpunkt der Pupille, der an das durchgelassene Bündel grenzt, ließ sich nicht anzielen oder durchrechnen und trägt {share}\u00a0% des Lichtstroms dieses Bündels, zu viel für eine MTF-Schätzung.",
    other:
      "{count} Abtastpunkte der Pupille, die an das durchgelassene Bündel grenzen, ließen sich nicht anzielen oder durchrechnen und tragen {share}\u00a0% des Lichtstroms dieses Bündels, zu viel für eine MTF-Schätzung.",
  },
  "mtfNotes.moreAway": {
    one: "{count} weiterer berührt keine Zelle des durchgelassenen Bündels.",
    other: "{count} weitere berühren keine Zelle des durchgelassenen Bündels.",
  },
  "mtfNotes.offPath": {
    one: "{count} Abtastpunkt der Pupille abseits des vorgesehenen Strahlengangs ist aus dem durchgelassenen Bündel ausgeschlossen.",
    other:
      "{count} Abtastpunkte der Pupille abseits des vorgesehenen Strahlengangs sind aus dem durchgelassenen Bündel ausgeschlossen.",
  },
  "mtfNotes.straddling":
    "{share}\u00a0% der gescherten Strahlenpaare liegen beiderseits einer Lücke im durchgelassenen Bündel; ihre Phase wird in der Beugungsschätzung angenähert.",
  "mtfNotes.undersampled":
    "Ab {frequency}\u00a0lp/mm ändert sich die abgewickelte Phase zwischen benachbarten beleuchteten Pupillenzellen um mehr als eine Viertelperiode.",
  "mtfNotes.unconfirmed":
    "Das vorhergehende Raster hat die Phase ab {frequency}\u00a0lp/mm unterabgetastet und kann die Konvergenz dort daher nicht bestätigen.",
  "mtfNotes.noFiner": "Kein feineres Raster als {size} Zellen ergab eine Kurve; bei {failed} Zellen: {failure}",
  "mtfNotes.error.heldNotFinite": "Die Verschiebung der beibehaltenen MTF-Bildebene muss endlich sein.",
  "mtfNotes.error.heldOutside":
    "Die beibehaltene MTF-Bildebene liegt außerhalb der letzten physikalischen Strahlabschnitte.",
  "mtfNotes.error.heldBefore": "Die beibehaltene MTF-Bildebene liegt vor der letzten Fläche.",
  "mtfNotes.error.worker":
    "Die MTF-Berechnung im Hintergrund ist fehlgeschlagen. Erneut versuchen oder die Abtastung verringern.",
} satisfies TranslationOf<typeof source>;
