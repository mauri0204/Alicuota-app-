/* Alícuota · recetas básicas (inmodificables).
 Cada componente lleva "k": la clave con la que se compara contra fuentes_verificacion.json.
 Pasos con ref = paso tomado de la fuente; ref = null = paso general de la app. */
window.ALICUOTA_AREAS = [
  { id: "biomineria", nombre: "Biominería", color: "durazno" },
  { id: "biotec", nombre: "Biotecnología microbiana", color: "menta" },
  { id: "bacterio", nombre: "Bacteriología", color: "cielo" },
  { id: "mico", nombre: "Micología", color: "lavanda" },
  { id: "molecular", nombre: "Biología molecular y buffers", color: "rosa" },
  { id: "desinfeccion", nombre: "Desinfección", color: "arena" }
];

window.ALICUOTA_REFS = {
  silverman1959: "Silverman, M. P., & Lundgren, D. G. (1959). Studies on the chemoautotrophic iron bacterium Ferrobacillus ferrooxidans: I. An improved medium and a harvesting procedure for securing high cell yields. Journal of Bacteriology, 77(5), 642–647. https://doi.org/10.1128/jb.77.5.642-647.1959",
  ehrlich2004: "Ehrlich, H. L. (2004). Beginnings of rational bioleaching and highlights in the development of biohydrometallurgy: A brief history. The European Journal of Mineral Processing and Environmental Protection, 4(2), 102–112.",
  wang2014: "Wang, Y. J., Li, D. P., Liu, C., Zhan, G. Q., & He, X. H. (2014). A novel regeneration of iron citrate solution by biooxidation of iron-oxidizing bacteria. Journal of Industrial Microbiology and Biotechnology, 41(11), 1725–1729. https://doi.org/10.1007/s10295-014-1510-8",
  braddock1984: "Braddock, J. F., Luong, H. V., & Brown, E. J. (1984). Growth kinetics of Thiobacillus ferrooxidans isolated from arsenic mine drainage. Applied and Environmental Microbiology, 48(1), 48–55. https://doi.org/10.1128/aem.48.1.48-55.1984",
  tang2024: "Tang, D., Xi, Y., Song, W., Li, M., Liu, Y., Lin, Y., Zhang, R., & Mao, A. (2024). Design and synthesis of quorum-sensing agonist for improving biofilm formation and the application of Acidithiobacillus thiooxidans in bioleaching. Frontiers in Microbiology, 15, Article 1465633. https://doi.org/10.3389/fmicb.2024.1465633",
  ticona2025: "Ticona, A. R. P., Santos, K. C. R., Ramirez-Arua, H. E., Castellanos, R., Silva, J. P., Hamann, P. R. V., Noronha, E. F., & Lopes, F. A. C. (2025). Functional characterization, genome assembly, and annotation of Geobacillus sp. G4 isolated from a geothermal field in Tacna, Peru. Microorganisms, 13(6), Article 1374. https://doi.org/10.3390/microorganisms13061374",
  kojima2022: "Kojima, K., & Sudo, Y. (2022). Expression of microbial rhodopsins in Escherichia coli and their extraction and purification using styrene-maleic acid copolymers. STAR Protocols, 3(1), Article 101046. https://doi.org/10.1016/j.xpro.2021.101046",
  collins2013: "Collins, T., Azevedo-Silva, J., da Costa, A., Branca, F., Machado, R., & Casal, M. (2013). Batch production of a silk-elastin-like protein in E. coli BL21(DE3): Key parameters for optimisation. Microbial Cell Factories, 12, Article 21. https://doi.org/10.1186/1475-2859-12-21",
  green2013: "Green, R., & Rogers, E. J. (2013). Transformation of chemically competent E. coli. Methods in Enzymology, 529, 329–336. https://doi.org/10.1016/B978-0-12-418687-3.00028-8",
  wang2018: "Wang, B., LaMattina, J. W., Badding, E. D., Gadsby, L. K., Grove, T. L., & Booker, S. J. (2018). Using peptide mimics to study the biosynthesis of the side-ring system of nosiheptide. Methods in Enzymology, 606, 241–268. https://doi.org/10.1016/bs.mie.2018.06.005",
  ghuge2023: "Ghuge, A. A., Anderson, R. A., Gottfried, S., Daube, C., Koloamatangi, S. M. B. M. J., Schiemann, A. H., & Sattlegger, E. (2023). Rapid yeast-based screen for functionally relevant amino acids (RS-FRAA) in a protein. STAR Protocols, 4(1), Article 101545. https://doi.org/10.1016/j.xpro.2022.101545",
  siqueira2011: "Siqueira, V. M., Oliveira, H. M. B., Santos, C., Paterson, R. R. M., Gusmão, N. B., & Lima, N. (2011). Filamentous fungi in drinking water, particularly in relation to biofilm formation. International Journal of Environmental Research and Public Health, 8(2), 456–469. https://doi.org/10.3390/ijerph8020456",
  arjyal2020: "Arjyal, C., KC, J., & Neupane, S. (2020). Prevalence of methicillin-resistant Staphylococcus aureus in shrines. International Journal of Microbiology, 2020, Article 7981648. https://doi.org/10.1155/2020/7981648",
  liu2022: "Liu, Y., Chen, Q., Song, C., Xu, Z., Yang, S., & Li, X. (2022). Efficient isolation of mouse deletion mutant embryonic stem cells by CRISPR. STAR Protocols, 3(2), Article 101436. https://doi.org/10.1016/j.xpro.2022.101436",
  boehm2023: "Boehm, D., & Ott, M. (2023). A flow cytometry-based assay to investigate HIV-1 expression in SMYD5 shRNA containing primary CD4+ T cells. STAR Protocols, 4(4), Article 102694. https://doi.org/10.1016/j.xpro.2023.102694",
  xu2009: "Xu, X.-M., Yoo, M.-H., Carlson, B. A., Gladyshev, V. N., & Hatfield, D. L. (2009). Simultaneous knockdown of the expression of two genes using multiple shRNAs and subsequent knock-in of their expression. Nature Protocols, 4(9), 1338–1348. https://doi.org/10.1038/nprot.2009.145",
  gonzalez2010: "Gonzalez, B., Schwimmer, L. J., Fuller, R. P., Ye, Y., Asawapornmongkol, L., & Barbas, C. F., III. (2010). Modular system for the construction of zinc-finger libraries and proteins. Nature Protocols, 5(4), 791–810. https://doi.org/10.1038/nprot.2010.34",
  turner2023: "Turner, H. L., Jackson, A. M., Richey, S. T., Sewall, L. M., Antanasijevic, A., Hangartner, L., & Ward, A. B. (2023). Protocol for analyzing antibody responses to glycoprotein antigens using electron-microscopy-based polyclonal epitope mapping. STAR Protocols, 4(3), Article 102476. https://doi.org/10.1016/j.xpro.2023.102476",
  greenwood2025: "Greenwood, B., David, K., & Stuart, D. (2025). Integrated membrane yeast two-hybrid system for the analysis of membrane protein complexes. Bio-protocol, 15(16), Article e5418. https://doi.org/10.21769/BioProtoc.5418",
  cshTBE2006: "TBE buffer. (2006). Cold Spring Harbor Protocols, 2006(1), pdb.rec8458. https://doi.org/10.1101/pdb.rec8458",
  cshSDS2006: "SDS (10%) stock solution. (2006). Cold Spring Harbor Protocols, 2006(1), pdb.rec10480. https://doi.org/10.1101/pdb.rec10480",
  ccm80: "Czech Collection of Microorganisms. (s.f.). Medium 80 [Medio de cultivo para bacterias oxidantes de hierro]. Masaryk University. https://sci.muni.cz/ccm/bakterie/html_med/M80.HTM",
  bamM91: "U.S. Food and Drug Administration. (2001). BAM media M91: MacConkey agar. En Bacteriological Analytical Manual. https://www.fda.gov/food/laboratory-methods-food/bam-media-m91-macconkey-agar",
  bamM114: "U.S. Food and Drug Administration. (2001). BAM media M114: Nutrient broth. En Bacteriological Analytical Manual. https://www.fda.gov/food/laboratory-methods-food/bam-media-m114-nutrient-broth",
  bamM138: "U.S. Food and Drug Administration. (2001). BAM media M138: Simmons citrate agar. En Bacteriological Analytical Manual. https://www.fda.gov/food/laboratory-methods-food/bam-media-m138-simmons-citrate-agar",
  bamM152: "U.S. Food and Drug Administration. (2001). BAM media M152: Trypticase (tryptic) soy agar. En Bacteriological Analytical Manual. https://www.fda.gov/food/laboratory-methods-food/bam-media-m152-trypticase-tryptic-soy-agar",
  bamM192: "U.S. Food and Drug Administration. (2005). BAM media M192: Buffered peptone water (BPW). En Bacteriological Analytical Manual. https://www.fda.gov/food/laboratory-methods-food/bam-media-m192-buffered-peptone-water-bpw",
  cdc2008: "Rutala, W. A., Weber, D. J., & Healthcare Infection Control Practices Advisory Committee. (2008). Guideline for disinfection and sterilization in healthcare facilities, 2008: Chemical disinfectants. Centers for Disease Control and Prevention. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/chemical-disinfectants.html",
  gussow1989: "Güssow, D., & Clackson, T. (1989). Direct clone characterization from plaques and colonies by the polymerase chain reaction. Nucleic Acids Research, 17(10), 4000. https://doi.org/10.1093/nar/17.10.4000"
};

window.ALICUOTA_RECETAS = [
  /* ───────────── BIOMINERÍA ───────────── */
  {
    id: "9k", nombre: "Medio 9K", variante: "Silverman y Lundgren (1959)", area: "biomineria", tipo: "solucion", pasosPropios: true,
    base: 1000, volDefecto: 1000,
    partes: { A: { nombre: "Solución A (sales)", frac: 0.7 }, B: { nombre: "Solución B (hierro)", frac: 0.3 } },
    componentes: [
      { n: "(NH₄)₂SO₄", k: "(NH4)2SO4", c: 3.0, u: "g", parte: "A" },
      { n: "KCl", k: "KCl", c: 0.1, u: "g", parte: "A" },
      { n: "K₂HPO₄", k: "K2HPO4", c: 0.5, u: "g", parte: "A" },
      { n: "MgSO₄·7H₂O", k: "MgSO4·7H2O", c: 0.5, u: "g", parte: "A" },
      { n: "Ca(NO₃)₂", k: "Ca(NO3)2", c: 0.01, u: "g", parte: "A" },
      { n: "FeSO₄·7H₂O", k: "FeSO4·7H2O", c: 44.22, u: "g", parte: "B" }
    ],
    ph: "1.5–1.9 en ambas soluciones (criterio del revisor técnico; el original usa 3.5)",
    pasos: [
      { t: "Solución A: disolver las sales en agua destilada hasta el 70 % del volumen final.", ref: "ccm80", parte: "A" },
      { t: "Solución B: disolver el FeSO₄·7H₂O en agua destilada hasta el 30 % del volumen final.", ref: "ccm80", parte: "B" },
      { t: "Ajustar el pH de cada solución a 1.5–1.9 con H₂SO₄ diluido.", ref: null },
      { t: "Esterilizar las soluciones A y B por separado.", ref: "ccm80" },
      { t: "Mezclar A y B en condiciones estériles.", ref: "ccm80", post: true }
    ],
    esterilizacion: null,
    refs: ["silverman1959", "ehrlich2004", "wang2014", "ccm80"], citaTipo: "según",
    ubicacion: "Composición: Ehrlich (2004) a partir de Silverman y Lundgren (1959); sales corroboradas en Wang et al. (2014). Preparación en dos soluciones (70 % + 30 %): medio 80 de la colección CCM.",
    notas: [
      "El nombre «9K» se refiere a ~9 g/L de hierro: 44.22 g/L de FeSO₄·7H₂O aportan 8.88 g/L de Fe (cálculo de la app).",
      "pH 1.5–1.9: criterio del revisor técnico (M. Salas-Salinas, 21/11/2026). El original usa pH 3.5 (Ehrlich, 2004) y Wang et al. (2014) usan 1.7–1.9.",
      "La colección CCM divide el medio en 700 mL + 300 mL con otras cantidades (2 g/L de (NH₄)₂SO₄ y 40 g/L de FeSO₄·7H₂O). Aquí solo se toma de ella la preparación por partes."
    ]
  },
  {
    id: "9k-sales", nombre: "Sales basales del 9K (sin hierro)", variante: "Silverman y Lundgren (1959)", area: "biomineria", tipo: "solucion",
    base: 1000, volDefecto: 1000,
    componentes: [
      { n: "(NH₄)₂SO₄", k: "(NH4)2SO4", c: 3.0, u: "g" },
      { n: "KCl", k: "KCl", c: 0.1, u: "g" },
      { n: "K₂HPO₄", k: "K2HPO4", c: 0.5, u: "g" },
      { n: "MgSO₄·7H₂O", k: "MgSO4·7H2O", c: 0.5, u: "g" },
      { n: "Ca(NO₃)₂", k: "Ca(NO3)2", c: 0.01, u: "g" }
    ],
    ph: "1.5–1.9 (criterio del revisor técnico, igual que el 9K; Ehrlich, 2004, indica 3.5 para el medio completo)",
    pasos: [ { t: "Ajustar el pH a 1.5–1.9 con H₂SO₄ diluido.", ref: null } ], esterilizacion: null,
    refs: ["silverman1959", "ehrlich2004", "wang2014"], citaTipo: "según",
    ubicacion: "Mismas sales que el medio 9K, sin FeSO₄·7H₂O.",
    notas: [
      "Útil como base para medios con sustrato mineral u otra fuente de energía.",
      "Las cantidades son g por litro de medio final (Ehrlich, 2004). En el 9K completo esas sales se disuelven en el 70 % del volumen; aquí se llevan al 100 %. El control externo señaló que el original de 1959 no se pudo leer para confirmar el volumen de referencia.",
      "El PDF de Ehrlich (2004) imprime «(NH₄)SO₄»; la app usa (NH₄)₂SO₄, como en Wang et al. (2014)."
    ]
  },
  {
    id: "tk-mod", nombre: "Medio T&K modificado", variante: "Braddock et al. (1984)", area: "biomineria", tipo: "solucion",
    base: 1000, volDefecto: 1000,
    componentes: [
      { n: "MgSO₄·7H₂O", k: "MgSO4·7H2O", c: 0.4, u: "g" },
      { n: "(NH₄)₂SO₄", k: "(NH4)2SO4", c: 0.4, u: "g" },
      { n: "KH₂PO₄", k: "KH2PO4", c: 0.1, u: "g" },
      { n: "FeSO₄·7H₂O", k: "FeSO4·7H2O_rango", c: 5, u: "g", rango: [5, 30], nota: "La fuente usa entre 5 y 30 g/L según el experimento." }
    ],
    ph: "1.85–1.95, ajustado con H₂SO₄ 10 N",
    pasos: [
      { t: "Llevar el medio a pH 1.85–1.95 con H₂SO₄ 10 N.", ref: "braddock1984" }
    ],
    esterilizacion: null,
    refs: ["braddock1984"], citaTipo: "según",
    ubicacion: "Materials and methods, «Growth medium» (medio modificado de Tuovinen y Kelly).",
    notas: ["El T&K clásico (Tuovinen y Kelly, 1973) quedó pendiente: las fuentes secundarias no coinciden en el fosfato ni en el sulfato de amonio."]
  },
  {
    id: "starkey", nombre: "Medio Starkey (azufre)", variante: "Tang et al. (2024)", area: "biomineria", tipo: "solucion",
    base: 1000, volDefecto: 1000,
    componentes: [
      { n: "(NH₄)₂SO₄", k: "(NH4)2SO4", c: 0.2, u: "g" },
      { n: "K₂HPO₄", k: "K2HPO4", c: 3.0, u: "g" },
      { n: "CaCl₂·H₂O", k: "CaCl2·H2O", c: 0.35, u: "g" },
      { n: "MgSO₄·7H₂O", k: "MgSO4·7H2O", c: 0.5, u: "g" },
      { n: "FeSO₄·7H₂O", k: "FeSO4·7H2O", c: 0.01, u: "g" },
      { n: "Azufre elemental (S⁰) en polvo", k: "S0", c: 10, u: "g" }
    ],
    ph: "2.0",
    pasos: [
      { t: "Ajustar el pH a 2.0.", ref: "tang2024" },
      { t: "Condiciones de cultivo de la fuente: 30 °C y 150 rpm (A. thiooxidans BY-02).", ref: "tang2024" , post: true }
    ],
    esterilizacion: null,
    refs: ["tang2024"], citaTipo: "según",
    ubicacion: "Sección 2.1.1.",
    notas: [
      "Otros artículos llaman «Starkey» a fórmulas con 3.0 g/L de (NH₄)₂SO₄ y KH₂PO₄. Esta ficha corresponde solo a Tang et al. (2024).",
      "La fuente escribe CaCl₂·H₂O (monohidrato)."
    ]
  },

  /* ───────────── BIOTECNOLOGÍA MICROBIANA (incluye Lab. Poma Ticona) ───────────── */
  {
    id: "lb-ticona", nombre: "Caldo LB", variante: "Ticona et al. (2025)", area: "biotec", tipo: "solucion",
    base: 1000, volDefecto: 1000,
    componentes: [
      { n: "Peptona", k: "Peptona", c: 10, u: "g" },
      { n: "Extracto de levadura", k: "Extracto de levadura", c: 5, u: "g" },
      { n: "NaCl", k: "NaCl", c: 10, u: "g" }
    ],
    ph: "7",
    pasos: [
      { t: "Contexto de la fuente: Geobacillus sp. G4 se cultivó en LB a 60 °C por 48 h.", ref: "ticona2025" , post: true }
    ],
    esterilizacion: null,
    refs: ["ticona2025"], citaTipo: "según",
    ubicacion: "Sección 2.1 (enriquecimiento y cultivo de la cepa G4).",
    notas: ["La fuente usa peptona; otras fórmulas de LB usan triptona."]
  },
  {
    id: "cribado-enzimatico", nombre: "Placas de cribado enzimático", variante: "Ticona et al. (2025), adaptada", area: "biotec", tipo: "solucion",
    base: 1000, volDefecto: 500,
    componentes: [
      { n: "Peptona", k: "Peptona", c: 10, u: "g" },
      { n: "Extracto de levadura", k: "Extracto de levadura", c: 5, u: "g" },
      { n: "NaCl", k: "NaCl", c: 10, u: "g" },
      { n: "Agar", k: "Agar", c: 15, u: "g", nota: "Cantidad tomada de Kojima y Sudo (2022)." }
    ],
    opciones: {
      etiqueta: "Sustrato a evaluar",
      lista: [
        { n: "Almidón de papa (1 % p/v) · amilasas", k: "Almidón de papa", c: 10, u: "g" },
        { n: "Carboximetilcelulosa, CMC (1 % p/v) · celulasas", k: "Carboximetilcelulosa (CMC)", c: 10, u: "g" },
        { n: "Pectina (0.5 % p/v) · pectinasas", k: "Pectina", c: 5, u: "g" },
        { n: "Xilano de avena (1 % p/v) · xilanasas", k: "Xilano de avena", c: 10, u: "g" },
        { n: "Caseína (1 % p/v) · proteasas", k: "Caseína", c: 10, u: "g" },
        { n: "Tributirina (0.5 % v/v) · lipasas", k: "Tributirina_mL_L", c: 5, u: "mL" }
      ]
    },
    ph: null,
    pasos: [
      { t: "Incubar las placas a 60 °C por 24–48 h (condiciones de la fuente para la cepa G4).", ref: "ticona2025" , post: true },
      { t: "Leer: un halo claro alrededor de la colonia indica actividad enzimática.", ref: "ticona2025" , post: true }
    ],
    esterilizacion: null,
    refs: ["ticona2025", "kojima2022"], citaTipo: "adaptada de",
    ubicacion: "Ticona et al. (2025), sección 2.1; agar a 15 g/L según Kojima y Sudo (2022).",
    notas: ["Ticona et al. (2025) no indican la cantidad de agar; por eso la receta figura como adaptada."]
  },
  {
    id: "tris-hcl-100", nombre: "Tris-HCl 100 mM, pH 8.0", variante: "Ticona et al. (2025)", area: "biotec", tipo: "solucion",
    base: 1000, volDefecto: 100,
    componentes: [
      { n: "Tris base (121.14 g/mol)", k: "Tris_mM", c: 12.114, u: "g", calculado: "100 mmol/L × 121.14 g/mol = 12.114 g/L" }
    ],
    ph: "8.0, ajustado con HCl",
    pasos: [
      { t: "Ajustar el pH a 8.0 con HCl antes de completar el volumen.", ref: null }
    ],
    esterilizacion: null,
    refs: ["ticona2025"], citaTipo: "según",
    ubicacion: "Sección 2.1 (buffer Tris-HCl 100 mM, pH 8, para ensayos de pH).",
    notas: ["La masa de Tris la calcula la app con el peso molecular de C₄H₁₁NO₃ (pesos atómicos estándar)."]
  },
  {
    id: "lb-agar", nombre: "LB agar", variante: "Kojima y Sudo (2022)", area: "biotec", tipo: "solucion",
    base: 1000, volDefecto: 500,
    componentes: [
      { n: "Triptona", k: "Triptona", c: 10, u: "g" },
      { n: "Extracto de levadura", k: "Extracto de levadura", c: 5, u: "g" },
      { n: "NaCl", k: "NaCl", c: 10, u: "g" },
      { n: "Agar", k: "Agar", c: 15, u: "g" }
    ],
    ph: null,
    pasos: [
      { t: "Opcional: añadir ampicilina esterilizada por filtración (50 µg/mL final) antes de plaquear.", ref: "kojima2022" , post: true },
      { t: "Verter en placas de 10 cm y usar cuando el agar endurezca.", ref: "kojima2022" , post: true },
      { t: "Almacenar a 4 °C hasta por un mes.", ref: "kojima2022" , post: true }
    ],
    esterilizacion: null,
    refs: ["kojima2022"], citaTipo: "según", ubicacion: "Tabla «LB/agar plate».", notas: []
  },
  {
    id: "tb", nombre: "Terrific Broth (TB)", variante: "Collins et al. (2013)", area: "biotec", tipo: "solucion",
    base: 1000, volDefecto: 1000,
    componentes: [
      { n: "Triptona", k: "Triptona", c: 12, u: "g" },
      { n: "Extracto de levadura", k: "Extracto de levadura", c: 24, u: "g" },
      { n: "Glicerol", k: "Glicerol", c: 5, u: "g" },
      { n: "KH₂PO₄", k: "KH2PO4", c: 2.31, u: "g" },
      { n: "K₂HPO₄", k: "K2HPO4", c: 12.54, u: "g" }
    ],
    ph: null, pasos: [], esterilizacion: null,
    refs: ["collins2013"], citaTipo: "según", ubicacion: "Tabla 1.", notas: ["El glicerol figura en masa (5 g/L) en la fuente."]
  },
  {
    id: "soc", pasosPropios: true, nombre: "Medio SOC", variante: "Green y Rogers (2013)", area: "biotec", tipo: "solucion",
    base: 100, volDefecto: 100,
    componentes: [
      { n: "Extracto de levadura", k: "Extracto de levadura_g", c: 0.5, u: "g" },
      { n: "Triptona", k: "Triptona_g", c: 2.0, u: "g" },
      { n: "NaCl 3 M (10 mM final)", k: "NaCl 3 M_mL", c: 0.33, u: "mL" },
      { n: "KCl 1 M (2.5 mM final)", k: "KCl 1 M_mL", c: 0.25, u: "mL" },
      { n: "MgCl₂ 1 M (10 mM final)", k: "MgCl2 1 M_mL", c: 1, u: "mL" },
      { n: "MgSO₄ 1 M (10 mM final)", k: "MgSO4 1 M_mL", c: 1, u: "mL" },
      { n: "Glucosa 1.1 M (20 mM final)", k: "Glucosa 1.1 M_mL", c: 1.82, u: "mL" }
    ],
    ph: null,
    pasos: [
      { t: "Completar con agua hasta el volumen final, repartir en alícuotas de 5–10 mL y autoclavar.", ref: "green2013" }
    ],
    esterilizacion: "Autoclavar (la fuente no indica tiempo ni temperatura).",
    refs: ["green2013"], citaTipo: "según", ubicacion: "Tabla «SOC media» (cantidades por 100 mL).",
    notas: ["Esta fuente autoclava la glucosa junto con el resto; otras la agregan estéril después."]
  },
  {
    id: "m9", pasosPropios: true, nombre: "Medio mínimo M9", variante: "Wang et al. (2018)", area: "biotec", tipo: "solucion",
    base: 1000, volDefecto: 1000,
    componentes: [
      { n: "Sales M9 20× (ver nota)", k: "Sales 20×_mL", c: 50, u: "mL" },
      { n: "Glucosa 40 % p/v (estéril)", k: "Glucosa 40 % p/v_mL", c: 10, u: "mL" },
      { n: "CaCl₂ 1 M (estéril)", k: "CaCl2 1 M_mL", c: 0.1, u: "mL" },
      { n: "MgSO₄ 1 M (estéril)", k: "MgSO4 1 M_mL", c: 2, u: "mL" }
    ],
    ph: "7.4, ajustado con HCl y KOH",
    pasos: [
      { t: "Sales M9 20× (por litro de stock): 136 g Na₂HPO₄ anhidro, 60 g KH₂PO₄, 10 g NaCl, 20 g NH₄Cl.", ref: "wang2018" },
      { t: "Ajustar el pH a 7.4 con HCl y KOH.", ref: "wang2018" },
      { t: "Autoclavar el medio con las sales.", ref: "wang2018" },
      { t: "Esterilizar por filtración la glucosa, el CaCl₂ y el MgSO₄ y añadirlos justo antes de inocular.", ref: "wang2018" }
    ],
    esterilizacion: "Medio autoclavado; glucosa, CaCl₂ y MgSO₄ filtrados.",
    refs: ["wang2018"], citaTipo: "según", ubicacion: "Tabla 1 (cantidades escaladas por la app desde 4 L a 1 L).",
    notas: ["Concentración final: 0.4 % glucosa, 0.1 mM CaCl₂, 2 mM MgSO₄ (cálculo de la app)."]
  },
  {
    id: "ypd", pasosPropios: true, nombre: "YPD agar", variante: "Ghuge et al. (2023)", area: "biotec", tipo: "solucion",
    base: 1000, volDefecto: 500,
    componentes: [
      { n: "Extracto de levadura", k: "Extracto de levadura_g", c: 10, u: "g" },
      { n: "Peptona", k: "Peptona_g", c: 20, u: "g" },
      { n: "Agar", k: "Agar_g", c: 20, u: "g" },
      { n: "Glucosa 40 % estéril (2 % final)", k: "Glucosa 40 %_mL", c: 50, u: "mL" }
    ],
    ph: null,
    pasos: [
      { t: "Disolver extracto de levadura, peptona y agar en agua hasta 95 % del volumen final.", ref: "ghuge2023" },
      { t: "Autoclavar y dejar enfriar a 40–50 °C.", ref: "ghuge2023" },
      { t: "Añadir la glucosa 40 % estéril al final, después de autoclavar.", ref: "ghuge2023" },
      { t: "Plaquear, dejar 2 días a temperatura ambiente y luego guardar sellado a 4 °C.", ref: "ghuge2023" }
    ],
    esterilizacion: "Autoclavar sin la glucosa.",
    refs: ["ghuge2023"], citaTipo: "según", ubicacion: "Tabla «YPD solid medium».", notas: []
  },

  /* ───────────── MICOLOGÍA ───────────── */
  {
    id: "sda", nombre: "Agar Sabouraud dextrosa (SDA)", variante: "Siqueira et al. (2011)", area: "mico", tipo: "solucion",
    base: 1000, volDefecto: 500,
    componentes: [
      { n: "Peptona micológica", k: "Peptona micológica", c: 10, u: "g" },
      { n: "Glucosa", k: "Glucosa", c: 40, u: "g" },
      { n: "Agar", k: "Agar", c: 15, u: "g" }
    ],
    ph: "5.4–5.8", pasos: [], esterilizacion: null,
    refs: ["siqueira2011"], citaTipo: "según", ubicacion: "Tabla 2.", notas: []
  },
  {
    id: "pda", nombre: "Agar papa dextrosa (PDA)", variante: "Siqueira et al. (2011)", area: "mico", tipo: "solucion",
    base: 1000, volDefecto: 500,
    componentes: [
      { n: "Extracto de papa (deshidratado)", k: "Extracto de papa", c: 4, u: "g" },
      { n: "Glucosa", k: "Glucosa", c: 20, u: "g" },
      { n: "Agar", k: "Agar", c: 15, u: "g" }
    ],
    ph: "5.4–5.8", pasos: [], esterilizacion: null,
    refs: ["siqueira2011"], citaTipo: "según", ubicacion: "Tabla 2.",
    notas: ["La fuente usa extracto de papa deshidratado, no infusión de papa fresca."]
  },
  {
    id: "mea", nombre: "Agar extracto de malta (MEA)", variante: "Siqueira et al. (2011)", area: "mico", tipo: "solucion",
    base: 1000, volDefecto: 500,
    componentes: [
      { n: "Extracto de malta", k: "Extracto de malta", c: 20, u: "g" },
      { n: "Peptona", k: "Peptona", c: 1, u: "g" },
      { n: "Glucosa", k: "Glucosa", c: 20, u: "g" },
      { n: "Agar", k: "Agar", c: 20, u: "g" }
    ],
    ph: "5.0–5.5", pasos: [], esterilizacion: null,
    refs: ["siqueira2011"], citaTipo: "según", ubicacion: "Tabla 2.", notas: []
  },
  {
    id: "czapek", nombre: "Agar Czapek-Dox", variante: "Siqueira et al. (2011)", area: "mico", tipo: "solucion",
    base: 1000, volDefecto: 500,
    componentes: [
      { n: "Solución Czapek (ver nota)", k: "Solución Czapek_mL", c: 10, u: "mL" },
      { n: "K₂HPO₄", k: "K2HPO4", c: 1, u: "g" },
      { n: "Sacarosa", k: "Sacarosa", c: 30, u: "g" },
      { n: "Agar", k: "Agar", c: 15, u: "g" }
    ],
    ph: "6.0–6.4",
    pasos: [
      { t: "Solución Czapek (por 100 mL de stock): 30 g NaNO₃, 5 g KCl, 5 g MgSO₄·7H₂O, 0.1 g FeSO₄·7H₂O, 0.1 g ZnSO₄·7H₂O, 0.05 g CuSO₄·5H₂O.", ref: "siqueira2011" }
    ],
    esterilizacion: null,
    refs: ["siqueira2011"], citaTipo: "según", ubicacion: "Tabla 2.", notas: []
  },
  {
    id: "drbc", nombre: "Agar DRBC (rosa de bengala)", variante: "Siqueira et al. (2011)", area: "mico", tipo: "solucion",
    base: 1000, volDefecto: 500,
    componentes: [
      { n: "Peptona", k: "Peptona", c: 5, u: "g" },
      { n: "Glucosa", k: "Glucosa", c: 10, u: "g" },
      { n: "K₂HPO₄", k: "K2HPO4", c: 1, u: "g" },
      { n: "MgSO₄·7H₂O", k: "MgSO4·7H2O", c: 0.5, u: "g" },
      { n: "Dicloran", k: "Dicloran", c: 0.002, u: "g" },
      { n: "Rosa de bengala", k: "Rosa de bengala", c: 0.025, u: "g" },
      { n: "Cloranfenicol", k: "Cloranfenicol", c: 0.1, u: "g" },
      { n: "Agar", k: "Agar", c: 15, u: "g" }
    ],
    ph: "5.4–5.8", pasos: [], esterilizacion: null,
    refs: ["siqueira2011"], citaTipo: "según", ubicacion: "Tabla 2.",
    notas: ["Esta fuente indica K₂HPO₄; el manual BAM de la FDA (no es un paper) indica KH₂PO₄."],
    seguridad: "Contiene cloranfenicol y dicloran: revisa la hoja de seguridad de cada reactivo."
  },

  /* ───────────── BACTERIOLOGÍA ───────────── */
  {
    id: "agar-nutritivo", nombre: "Agar nutritivo", variante: "Arjyal et al. (2020)", area: "bacterio", tipo: "solucion",
    base: 1000, volDefecto: 500,
    componentes: [
      { n: "Peptona", k: "Peptona", c: 5.0, u: "g" },
      { n: "NaCl", k: "NaCl", c: 5.0, u: "g" },
      { n: "Extracto de carne", k: "Extracto de carne", c: 1.5, u: "g" },
      { n: "Extracto de levadura", k: "Extracto de levadura", c: 1.5, u: "g" },
      { n: "Agar", k: "Agar", c: 15.0, u: "g" }
    ],
    ph: "7.4 ± 0.2 (a 25 °C)",
    pasos: [
      { t: "Calentar para disolver el medio.", ref: "arjyal2020" },
      { t: "Autoclavar a 121 °C (15 lb) por 15 min.", ref: "arjyal2020" , post: true }
    ],
    esterilizacion: "121 °C, 15 lb, 15 min.",
    refs: ["arjyal2020"], citaTipo: "según", ubicacion: "Tabla 5.",
    notas: ["Variante con NaCl y extracto de levadura. La fórmula clásica usa 3 g/L de extracto de carne sin NaCl."]
  },

  /* ───────────── BIOLOGÍA MOLECULAR Y BUFFERS ───────────── */
  {
    id: "pcr-taq", nombre: "PCR con Taq", variante: "Liu et al. (2022)", area: "molecular", tipo: "reaccion",
    volRxn: 25,
    componentes: [
      { n: "Agua ddH₂O", k: "ddH2O", modo: "relleno" },
      { n: "Buffer PCR 5×", k: "Buffer 5×", modo: "vol", v: 5, stock: 5, su: "×" },
      { n: "dNTPs 10 mM", k: "dNTPs 10 mM", modo: "vol", v: 1, stock: 10, su: "mM" },
      { n: "Primer 1 (20 µM)", k: "Primer 1 (20 µM)", modo: "vol", v: 0.5, stock: 20, su: "µM" },
      { n: "Primer 2 (20 µM)", k: "Primer 2 (20 µM)", modo: "vol", v: 0.5, stock: 20, su: "µM" },
      { n: "Taq DNA polimerasa", k: "Taq", modo: "vol", v: 0.5 },
      { n: "ADN molde (1 µg de ADN genómico)", k: "ADN molde", modo: "tubo", v: 1 }
    ],
    pasos: [],
    refs: ["liu2022"], citaTipo: "según", ubicacion: "Tabla de reacción PCR (25 µL).",
    notas: ["La fuente no indica la concentración de la Taq (U/µL). Con 16.5 µL de agua, el ADN molde ocupa 1 µL.", "El programa del termociclador depende de tus primers; no se incluye."]
  },
  {
    id: "qpcr-sybr", nombre: "qPCR con SYBR Green", variante: "Boehm y Ott (2023)", area: "molecular", tipo: "reaccion",
    volRxn: 12,
    componentes: [
      { n: "Agua ddH₂O", k: "ddH2O", modo: "relleno" },
      { n: "Maxima SYBR Green qPCR Master Mix 2×", k: "Maxima SYBR Green 2×", modo: "vol", v: 6, stock: 2, su: "×" },
      { n: "Primer F (10 µM)", k: "Primer F (10 µM)", modo: "vol", v: 0.6, stock: 10, su: "µM" },
      { n: "Primer R (10 µM)", k: "Primer R (10 µM)", modo: "vol", v: 0.6, stock: 10, su: "µM" },
      { n: "cDNA diluido 1:5", k: "cDNA (1:5)", modo: "tubo", v: 4 }
    ],
    pasos: [
      { t: "Preparar la mezcla fresca a 20–25 °C y descartar el sobrante.", ref: "boehm2023" }
    ],
    refs: ["boehm2023"], citaTipo: "según", ubicacion: "Tabla 3.",
    notas: ["Inconsistencia de la fuente (detectada en el control externo): la Tabla 3 dice que el cDNA no debe superar el 10 % del volumen, pero usa 4 µL en 12 µL (33 %). La app reproduce los volúmenes de la tabla; valida la cantidad de cDNA en tu ensayo."]
  },
  {
    id: "digestion", nombre: "Digestión con enzima de restricción", variante: "Xu et al. (2009)", area: "molecular", tipo: "reaccion",
    volRxn: 50,
    componentes: [
      { n: "Agua ddH₂O", k: "ddH2O", modo: "relleno" },
      { n: "Buffer de reacción 10×", k: "Buffer 10×_uL", modo: "vol", v: 5, stock: 10, su: "×" },
      { n: "ADN plasmídico", k: "ADN_ug_rango", modo: "masa", ug: 1, rango: [1, 5], concDefecto: 500 },
      { n: "Enzima de restricción", k: "Enzima_U_por_ug_rango", modo: "unidades", uPorUg: 2, rangoU: [2, 5], stockU: 10, rangoStock: [10, 20] }
    ],
    pasos: [],
    refs: ["xu2009"], citaTipo: "según", ubicacion: "Tabla de digestión del vector.",
    notas: ["La fuente indica 1–5 µg de ADN, 2–5 U de enzima por µg y enzima de 10–20 U/µL. La app limita los valores a esos rangos."]
  },
  {
    id: "ligacion", nombre: "Ligación con T4 DNA ligasa", variante: "Gonzalez et al. (2010)", area: "molecular", tipo: "reaccion",
    volRxn: 20,
    componentes: [
      { n: "Agua libre de nucleasas", k: "ddH2O", modo: "relleno" },
      { n: "Buffer T4 DNA ligasa 5×", k: "Buffer T4 5×_uL", modo: "vol", v: 4, stock: 5, su: "×" },
      { n: "Vector (100 ng)", k: "Vector_ng", modo: "masa", ng: 100, concDefecto: 50 },
      { n: "Inserto (50 ng)", k: "Inserto_ng", modo: "masa", ng: 50, concDefecto: 25 },
      { n: "T4 DNA ligasa (1 U/µL)", k: "T4 ligasa 1 U/µL_uL", modo: "vol", v: 1 }
    ],
    pasos: [],
    refs: ["gonzalez2010"], citaTipo: "según", ubicacion: "Tabla de ligación de clon (20 µL).", notas: []
  },
  {
    id: "pbs", nombre: "PBS 1×", variante: "Turner et al. (2023)", area: "molecular", tipo: "solucion",
    base: 1000, volDefecto: 1000,
    componentes: [
      { n: "NaCl (137 mM)", k: "NaCl", c: 8, u: "g" },
      { n: "KCl (2.7 mM)", k: "KCl", c: 0.202, u: "g" },
      { n: "Na₂HPO₄ (10 mM)", k: "Na2HPO4", c: 1.42, u: "g" },
      { n: "KH₂PO₄ (1.8 mM)", k: "KH2PO4", c: 0.245, u: "g" }
    ],
    ph: "7.5", pasos: [], esterilizacion: null,
    refs: ["turner2023"], citaTipo: "según", ubicacion: "Tabla «1× PBS pH 7.5».",
    notas: ["Otros artículos usan 2 mM de KH₂PO₄ y pH 7.2–7.4."]
  },
  {
    id: "te", nombre: "Buffer TE (pH 8.0)", variante: "Liu et al. (2022)", area: "molecular", tipo: "solucion",
    base: 1000, volDefecto: 100,
    componentes: [
      { n: "Tris 1 M, pH 8 (10 mM final)", k: "Tris 1 M pH 8_mL", c: 10, u: "mL" },
      { n: "EDTA 0.5 M (1 mM final)", k: "EDTA 0.5 M_mL", c: 2, u: "mL" }
    ],
    ph: "8.0", pasos: [], esterilizacion: null,
    refs: ["liu2022"], citaTipo: "según", ubicacion: "Tabla «TE buffer (pH=8)».",
    notas: ["Cuidado: hay artículos que llaman «TE» a la mezcla 10× (100 mM Tris, 10 mM EDTA)."]
  },
  {
    id: "tae50", nombre: "TAE 50× (stock)", variante: "Greenwood et al. (2025)", area: "molecular", tipo: "solucion",
    base: 1000, volDefecto: 1000,
    componentes: [
      { n: "Tris base", k: "Tris base_g", c: 242, u: "g" },
      { n: "Ácido acético glacial", k: "Ácido acético glacial_mL", c: 57, u: "mL" },
      { n: "EDTA 0.5 M, pH 8.0", k: "EDTA 0.5 M pH 8_mL", c: 100, u: "mL" }
    ],
    ph: null,
    pasos: [
      { t: "Para usar: diluir 1:50 (20 mL de stock por litro) → 40 mM Tris, 20 mM acetato, 1 mM EDTA.", ref: null , post: true }
    ],
    esterilizacion: null,
    refs: ["greenwood2025"], citaTipo: "según", ubicacion: "Tabla de TAE 50×.",
    notas: ["Se descartó otra tabla publicada (PMC10371804) por errores de cálculo."],
    seguridad: "El ácido acético glacial es corrosivo: manipúlalo en campana."
  },
  {
    id: "tbe5", nombre: "TBE 5× (stock)", variante: "Cold Spring Harbor Protocols (2006)", area: "molecular", tipo: "solucion",
    base: 1000, volDefecto: 1000,
    componentes: [
      { n: "Tris base", k: "Tris base_g", c: 54, u: "g" },
      { n: "Ácido bórico", k: "Ácido bórico_g", c: 27.5, u: "g" },
      { n: "EDTA 0.5 M, pH 8.0", k: "EDTA 0.5 M pH 8_mL", c: 20, u: "mL" }
    ],
    ph: "~8.3 (stock concentrado)",
    pasos: [
      { t: "La solución de trabajo 0.5× es 45 mM Tris-borato / 1 mM EDTA.", ref: "cshTBE2006" , post: true },
      { t: "El stock 5× es más estable que el 10×; filtrar por 0.22 µm retrasa la precipitación.", ref: "cshTBE2006" , post: true }
    ],
    esterilizacion: null,
    refs: ["cshTBE2006"], citaTipo: "según", ubicacion: "Receta TBE 5×.", notas: []
  },
  /* ───────────── BACTERIOLOGÍA · Manual BAM de la FDA ───────────── */
  {
    id: "caldo-nutritivo", nombre: "Caldo nutritivo", variante: "FDA BAM M114", area: "bacterio", tipo: "solucion", manual: true,
    base: 1000, volDefecto: 500,
    componentes: [ { n: "Extracto de carne", k: "Extracto de carne", c: 3, u: "g" }, { n: "Peptona", k: "Peptona", c: 5, u: "g" } ],
    ph: "6.8 ± 0.2 (final)",
    pasos: [
      { t: "Calentar para disolver.", ref: "bamM114" },
      { t: "Repartir en tubos (10 mL) o en matraces de 500 mL (225 mL).", ref: "bamM114" },
      { t: "Autoclavar 15 min a 121 °C.", ref: "bamM114", post: true }
    ],
    esterilizacion: null, refs: ["bamM114"], citaTipo: "según", ubicacion: "Medio M114 del manual BAM.", notas: []
  },
  {
    id: "tsa", nombre: "Agar tripticasa soya (TSA)", variante: "FDA BAM M152", area: "bacterio", tipo: "solucion", manual: true,
    base: 1000, volDefecto: 500,
    componentes: [
      { n: "Peptona de tripticasa", k: "Peptona de tripticasa", c: 15, u: "g" },
      { n: "Peptona de soya (phytone)", k: "Peptona de soya (phytone)", c: 5, u: "g" },
      { n: "NaCl", k: "NaCl", c: 5, u: "g" },
      { n: "Agar", k: "Agar", c: 15, u: "g" }
    ],
    ph: "7.3 ± 0.2 (final)",
    pasos: [
      { t: "Calentar con agitación hasta disolver el agar y hervir 1 min.", ref: "bamM152" },
      { t: "Repartir en tubos o matraces.", ref: "bamM152" },
      { t: "Autoclavar 15 min a 121 °C.", ref: "bamM152", post: true }
    ],
    esterilizacion: null, refs: ["bamM152"], citaTipo: "según", ubicacion: "Medio M152 del manual BAM.",
    notas: ["Para Vibrio halófilos, el manual indica llevar el NaCl a 2–3 % final."]
  },
  {
    id: "macconkey", nombre: "Agar MacConkey", variante: "FDA BAM M91", area: "bacterio", tipo: "solucion", manual: true,
    base: 1000, volDefecto: 500,
    componentes: [
      { n: "Proteosa peptona o polipeptona", k: "Proteosa peptona", c: 3, u: "g" },
      { n: "Peptona o gelisato", k: "Peptona", c: 17, u: "g" },
      { n: "Lactosa", k: "Lactosa", c: 10, u: "g" },
      { n: "Sales biliares n.º 3 o mezcla", k: "Sales biliares", c: 1.5, u: "g" },
      { n: "NaCl", k: "NaCl", c: 5, u: "g" },
      { n: "Rojo neutro", k: "Rojo neutro", c: 0.03, u: "g" },
      { n: "Cristal violeta", k: "Cristal violeta", c: 0.001, u: "g" },
      { n: "Agar", k: "Agar", c: 13.5, u: "g" }
    ],
    ph: "7.1 ± 0.2 (final)",
    pasos: [
      { t: "Suspender los ingredientes, calentar con agitación hasta disolver y hervir 1–2 min.", ref: "bamM91" },
      { t: "Autoclavar 15 min a 121 °C y enfriar a 45–50 °C.", ref: "bamM91", post: true },
      { t: "Verter porciones de 20 mL en placas estériles de 15 × 100 mm.", ref: "bamM91", post: true },
      { t: "Secar a temperatura ambiente con las tapas cerradas. No usar placas húmedas.", ref: "bamM91", post: true }
    ],
    esterilizacion: null, refs: ["bamM91"], citaTipo: "según", ubicacion: "Medio M91 del manual BAM.", notas: [],
    seguridad: "Contiene cristal violeta: revisa su hoja de seguridad."
  },
  {
    id: "simmons", nombre: "Agar citrato de Simmons", variante: "FDA BAM M138", area: "bacterio", tipo: "solucion", manual: true,
    base: 1000, volDefecto: 250,
    componentes: [
      { n: "Citrato de sodio", k: "Citrato de sodio", c: 2, u: "g", nota: "El manual indica que el fabricante no especifica el grado de hidratación." },
      { n: "NaCl", k: "NaCl", c: 5, u: "g" },
      { n: "K₂HPO₄", k: "K2HPO4", c: 1, u: "g" },
      { n: "NH₄H₂PO₄", k: "NH4H2PO4", c: 1, u: "g" },
      { n: "MgSO₄", k: "MgSO4", c: 0.2, u: "g" },
      { n: "Azul de bromotimol", k: "Azul de bromotimol", c: 0.08, u: "g" },
      { n: "Agar", k: "Agar", c: 15, u: "g" }
    ],
    ph: "6.8 ± 0.2 (final)",
    pasos: [
      { t: "Calentar suavemente con agitación ocasional y hervir 1–2 min hasta disolver el agar.", ref: "bamM138" },
      { t: "Llenar tubos de tapa rosca hasta un tercio.", ref: "bamM138" },
      { t: "Autoclavar 15 min a 121 °C.", ref: "bamM138", post: true },
      { t: "Antes de que solidifique, inclinar los tubos para formar un pico de 4–5 cm y un fondo de 2–3 cm.", ref: "bamM138", post: true }
    ],
    esterilizacion: null, refs: ["bamM138"], citaTipo: "según", ubicacion: "Medio M138 del manual BAM.", notas: []
  },
  {
    id: "bpw", nombre: "Agua peptonada tamponada (BPW)", variante: "FDA BAM M192", area: "bacterio", tipo: "solucion", manual: true,
    base: 1000, volDefecto: 1000,
    componentes: [
      { n: "Peptona", k: "Peptona", c: 10, u: "g" },
      { n: "NaCl", k: "NaCl", c: 5, u: "g" },
      { n: "Fosfato disódico (Na₂HPO₄)", k: "Na2HPO4", c: 3.5, u: "g" },
      { n: "Fosfato monopotásico (KH₂PO₄)", k: "KH2PO4", c: 1.5, u: "g" }
    ],
    ph: "7.2 ± 0.2 (final)",
    pasos: [ { t: "Autoclavar 15 min a 121 °C.", ref: "bamM192", post: true } ],
    esterilizacion: null, refs: ["bamM192"], citaTipo: "según", ubicacion: "Medio M192 del manual BAM.",
    notas: ["Es la versión tamponada del agua peptonada, la que usa el manual BAM."]
  },

  /* ───────────── DESINFECCIÓN Y STOCKS · Guía CDC y CSH Protocols ───────────── */
  {
    id: "etanol70", nombre: "Etanol 70 % (v/v)", variante: "Guía CDC (2008)", area: "desinfeccion", tipo: "dilucion", manual: true,
    volDefecto: 500, final: 70, stockDefecto: 96, unidad: "% v/v", nStock: "Etanol del stock", k: "Etanol_final_pct",
    componentes: [],
    pasos: [ { t: "Medir el etanol y completar con agua destilada hasta el volumen final (los volúmenes no se suman exactamente al mezclar).", ref: null } ],
    refs: ["cdc2008"], citaTipo: "según", ubicacion: "Sección «Alcohol» de la guía.",
    notas: ["La guía indica que la concentración bactericida óptima del etanol es 60–90 % v/v en agua, y que la actividad cae bajo 50 %. 70 % está dentro de ese rango."],
    seguridad: "Inflamable: prepáralo lejos de mecheros y llamas."
  },
  {
    id: "hipoclorito", nombre: "Hipoclorito para desinfección", variante: "Guía CDC (2008)", area: "desinfeccion", tipo: "dilucion", manual: true,
    volDefecto: 1000, stockDefecto: 5.25, unidad: "% NaOCl", nStock: "Lejía o hipoclorito comercial",
    factores: [
      { n: "1:100 · superficies con gotas pequeñas de sangre (~525–615 ppm con lejía de 5.25–6.15 %)", f: 100, k: "1:100" },
      { n: "1:10 · derrames grandes, después de limpiar (~5250–6150 ppm)", f: 10, k: "1:10" }
    ],
    componentes: [],
    pasos: [
      { t: "Limpiar antes de desinfectar: la sangre y la materia orgánica inactivan el hipoclorito.", ref: "cdc2008" },
      { t: "Guardar en envase opaco y cerrado; diluido puede perder 40–50 % del cloro en un mes.", ref: "cdc2008", post: true }
    ],
    refs: ["cdc2008"], citaTipo: "según", ubicacion: "Sección «Chlorine and chlorine compounds» de la guía.",
    notas: ["La lejía doméstica de 5.25–6.15 % equivale a 52 500–61 500 ppm de cloro disponible, según la guía. Escribe la concentración de tu producto: la app calcula los ppm."],
    seguridad: "Nunca mezclar con amoníaco ni con ácidos: libera cloro gaseoso. Sobre 500 ppm corroe metales."
  },
  {
    id: "sds10", nombre: "SDS 10 % (stock)", variante: "Cold Spring Harbor Protocols (2006)", area: "molecular", tipo: "solucion", pasosPropios: true,
    base: 100, volDefecto: 100,
    componentes: [ { n: "SDS (dodecilsulfato de sodio)", k: "SDS_g", c: 10, u: "g" } ],
    ph: null,
    pasos: [
      { t: "Disolver el SDS en agua hasta el 80 % del volumen final.", ref: "cshSDS2006" },
      { t: "Completar con agua hasta el volumen final.", ref: "cshSDS2006" },
      { t: "Estable 6 meses a temperatura ambiente.", ref: "cshSDS2006", post: true }
    ],
    esterilizacion: "No requiere esterilización según la receta.", refs: ["cshSDS2006"], citaTipo: "según", ubicacion: "Receta «SDS (10%) stock solution».", notas: [],
    seguridad: "El SDS en polvo irrita las vías respiratorias: pésalo con mascarilla."
  },
  {
    id: "pcr-colonia", nombre: "PCR de colonia", variante: "Liu et al. (2022), adaptada", area: "molecular", tipo: "reaccion",
    volRxn: 25,
    componentes: [
      { n: "Agua ddH₂O", k: "ddH2O", modo: "relleno" },
      { n: "Buffer PCR 5×", k: "Buffer 5×", modo: "vol", v: 5, stock: 5, su: "×" },
      { n: "dNTPs 10 mM", k: "dNTPs 10 mM", modo: "vol", v: 1, stock: 10, su: "mM" },
      { n: "Primer 1 (20 µM)", k: "Primer 1 (20 µM)", modo: "vol", v: 0.5, stock: 20, su: "µM" },
      { n: "Primer 2 (20 µM)", k: "Primer 2 (20 µM)", modo: "vol", v: 0.5, stock: 20, su: "µM" },
      { n: "Taq DNA polimerasa", k: "Taq", modo: "vol", v: 0.5 }
    ],
    pasos: [ { t: "Molde: tocar una colonia aislada con una punta estéril y sumergirla en el tubo con la mezcla.", ref: "gussow1989", post: true } ],
    refs: ["liu2022", "gussow1989"], citaTipo: "adaptada de",
    ubicacion: "Mezcla: tabla de PCR de Liu et al. (2022). Uso de colonias como molde: Güssow y Clackson (1989).",
    notas: [
      "Adaptación: el 1 µL de ADN molde de Liu et al. (2022) se reemplaza por agua (17.5 µL) y la colonia aporta el molde.",
      "El texto de Güssow y Clackson (1989) es un escaneo que no se pudo leer; se cita solo como origen del método. El programa del termociclador depende de tus primers."
    ]
  }
];

window.ALICUOTA_PENDIENTES = [
  { n: "T&K clásico (Tuovinen y Kelly, 1973)", motivo: "Original de pago; las fuentes secundarias no coinciden en el fosfato ni en el sulfato de amonio. Falta que el revisor técnico defina los valores." }
];
