/* Alícuota · English translation of the basic recipes.
   Only text changes: quantities, units and references come from datos.js and are never duplicated here.
   NOMBRES: component names (exact match). RECETAS: per-recipe text keyed by recipe id. */
window.ALICUOTA_EN = {
  AREAS: {
    biomineria: "Biomining", biotec: "Microbial biotechnology", bacterio: "Bacteriology",
    mico: "Mycology", molecular: "Molecular biology & buffers", desinfeccion: "Disinfection"
  },
  NOMBRES: {
    "Azufre elemental (S⁰) en polvo": "Elemental sulfur (S⁰), powder",
    "Peptona": "Peptone",
    "Extracto de levadura": "Yeast extract",
    "Agar": "Agar",
    "Almidón de papa (1 % p/v) · amilasas": "Potato starch (1 % w/v) · amylases",
    "Carboximetilcelulosa, CMC (1 % p/v) · celulasas": "Carboxymethylcellulose, CMC (1 % w/v) · cellulases",
    "Pectina (0.5 % p/v) · pectinasas": "Pectin (0.5 % w/v) · pectinases",
    "Xilano de avena (1 % p/v) · xilanasas": "Oat xylan (1 % w/v) · xylanases",
    "Caseína (1 % p/v) · proteasas": "Casein (1 % w/v) · proteases",
    "Tributirina (0.5 % v/v) · lipasas": "Tributyrin (0.5 % v/v) · lipases",
    "Tris base (121.14 g/mol)": "Tris base (121.14 g/mol)",
    "Triptona": "Tryptone",
    "Glicerol": "Glycerol",
    "Glucosa 1.1 M (20 mM final)": "Glucose 1.1 M (20 mM final)",
    "Sales M9 20× (ver nota)": "M9 salts 20× (see note)",
    "Glucosa 40 % p/v (estéril)": "Glucose 40 % w/v (sterile)",
    "CaCl₂ 1 M (estéril)": "CaCl₂ 1 M (sterile)",
    "MgSO₄ 1 M (estéril)": "MgSO₄ 1 M (sterile)",
    "Glucosa 40 % estéril (2 % final)": "Sterile glucose 40 % (2 % final)",
    "Peptona micológica": "Mycological peptone",
    "Glucosa": "Glucose",
    "Extracto de papa (deshidratado)": "Potato extract (dehydrated)",
    "Extracto de malta": "Malt extract",
    "Solución Czapek (ver nota)": "Czapek solution (see note)",
    "Sacarosa": "Sucrose",
    "Dicloran": "Dichloran",
    "Rosa de bengala": "Rose bengal",
    "Cloranfenicol": "Chloramphenicol",
    "Extracto de carne": "Beef extract",
    "Agua ddH₂O": "ddH₂O water",
    "Buffer PCR 5×": "5× PCR buffer",
    "Taq DNA polimerasa": "Taq DNA polymerase",
    "ADN molde (1 µg de ADN genómico)": "Template DNA (1 µg genomic DNA)",
    "cDNA diluido 1:5": "cDNA diluted 1:5",
    "Buffer de reacción 10×": "10× reaction buffer",
    "ADN plasmídico": "Plasmid DNA",
    "Enzima de restricción": "Restriction enzyme",
    "Agua libre de nucleasas": "Nuclease-free water",
    "Buffer T4 DNA ligasa 5×": "5× T4 DNA ligase buffer",
    "Vector (100 ng)": "Vector (100 ng)",
    "Inserto (50 ng)": "Insert (50 ng)",
    "T4 DNA ligasa (1 U/µL)": "T4 DNA ligase (1 U/µL)",
    "Tris 1 M, pH 8 (10 mM final)": "Tris 1 M, pH 8 (10 mM final)",
    "EDTA 0.5 M (1 mM final)": "EDTA 0.5 M (1 mM final)",
    "Ácido acético glacial": "Glacial acetic acid",
    "EDTA 0.5 M, pH 8.0": "EDTA 0.5 M, pH 8.0",
    "Ácido bórico": "Boric acid",
    "Peptona de tripticasa": "Trypticase peptone",
    "Peptona de soya (phytone)": "Soy peptone (phytone)",
    "Proteosa peptona o polipeptona": "Proteose peptone or polypeptone",
    "Peptona o gelisato": "Peptone or gelysate",
    "Lactosa": "Lactose",
    "Sales biliares n.º 3 o mezcla": "Bile salts no. 3 or mixture",
    "Rojo neutro": "Neutral red",
    "Cristal violeta": "Crystal violet",
    "Citrato de sodio": "Sodium citrate",
    "Azul de bromotimol": "Bromothymol blue",
    "Fosfato disódico (Na₂HPO₄)": "Disodium phosphate (Na₂HPO₄)",
    "Fosfato monopotásico (KH₂PO₄)": "Monopotassium phosphate (KH₂PO₄)",
    "SDS (dodecilsulfato de sodio)": "SDS (sodium dodecyl sulfate)"
  },
  NOTAS_COMP: {
    "La fuente usa entre 5 y 30 g/L según el experimento.": "The source uses 5–30 g/L depending on the experiment.",
    "Cantidad tomada de Kojima y Sudo (2022).": "Amount taken from Kojima and Sudo (2022).",
    "El manual indica que el fabricante no especifica el grado de hidratación.": "The manual notes that the manufacturer does not specify the hydration state."
  },
  RECETAS: {
    "9k": {
      nombre: "9K medium", variante: "Silverman and Lundgren (1959)",
      partes: { A: "Solution A (salts)", B: "Solution B (iron)" },
      ph: "1.5–1.9 in both solutions (technical reviewer's criterion; the original uses 3.5)",
      pasos: ["Solution A: dissolve the salts in distilled water up to 70 % of the final volume.", "Solution B: dissolve the FeSO₄·7H₂O in distilled water up to 30 % of the final volume.", "Adjust the pH of each solution to 1.5–1.9 with dilute H₂SO₄.", "Sterilize solutions A and B separately.", "Mix A and B under sterile conditions."],
      ubicacion: "Composition: Ehrlich (2004) from Silverman and Lundgren (1959); salts corroborated in Wang et al. (2014). Two-solution preparation (70 % + 30 %): CCM collection medium 80.",
      notas: ["The name “9K” refers to ~9 g/L of iron: 44.22 g/L FeSO₄·7H₂O provide 8.88 g/L Fe (app calculation).", "pH 1.5–1.9: technical reviewer's criterion (M. Salas-Salinas, 21/11/2026). The original uses pH 3.5 (Ehrlich, 2004) and Wang et al. (2014) use 1.7–1.9.", "The CCM collection splits the medium into 700 mL + 300 mL with other amounts (2 g/L (NH₄)₂SO₄ and 40 g/L FeSO₄·7H₂O). Only the split preparation is taken from it."]
    },
    "9k-sales": {
      nombre: "9K basal salts (iron-free)", variante: "Silverman and Lundgren (1959)",
      ph: "1.5–1.9 (technical reviewer's criterion, as in 9K; Ehrlich, 2004, gives 3.5 for the complete medium)",
      pasos: ["Adjust the pH to 1.5–1.9 with dilute H₂SO₄."],
      ubicacion: "Same salts as 9K medium, without FeSO₄·7H₂O.",
      notas: ["Useful as a base for media with a mineral substrate or another energy source.", "Amounts are g per litre of final medium (Ehrlich, 2004). In complete 9K these salts are dissolved in 70 % of the volume; here they are brought to 100 %. The external check noted that the 1959 original could not be read to confirm the reference volume.", "The Ehrlich (2004) PDF prints “(NH₄)SO₄”; the app uses (NH₄)₂SO₄, as in Wang et al. (2014)."]
    },
    "tk-mod": {
      nombre: "Modified T&K medium", variante: "Braddock et al. (1984)",
      ph: "1.85–1.95, adjusted with 10 N H₂SO₄",
      pasos: ["Bring the medium to pH 1.85–1.95 with 10 N H₂SO₄."],
      ubicacion: "Materials and methods, “Growth medium” (modified from Tuovinen and Kelly).",
      notas: ["Classic T&K (Tuovinen and Kelly, 1973) is pending: secondary sources disagree on phosphate and ammonium sulfate."]
    },
    "starkey": {
      nombre: "Starkey medium (sulfur)", variante: "Tang et al. (2024)",
      ph: "2.0",
      pasos: ["Adjust the pH to 2.0.", "Source culture conditions: 30 °C and 150 rpm (A. thiooxidans BY-02)."],
      ubicacion: "Section 2.1.1.",
      notas: ["Other papers call “Starkey” formulas with 3.0 g/L (NH₄)₂SO₄ and KH₂PO₄. This entry corresponds only to Tang et al. (2024).", "The source writes CaCl₂·H₂O (monohydrate)."]
    },
    "lb-ticona": {
      nombre: "LB broth", variante: "Ticona et al. (2025)", ph: "7",
      pasos: ["Source context: Geobacillus sp. G4 was grown in LB at 60 °C for 48 h."],
      ubicacion: "Section 2.1 (enrichment and culture of strain G4).",
      notas: ["The source uses peptone; other LB formulas use tryptone."]
    },
    "cribado-enzimatico": {
      nombre: "Enzyme screening plates", variante: "Ticona et al. (2025), adapted",
      opcionesEtiqueta: "Substrate to test",
      pasos: ["Incubate the plates at 60 °C for 24–48 h (source conditions for strain G4).", "Read: a clear halo around the colony indicates enzyme activity."],
      ubicacion: "Ticona et al. (2025), section 2.1; agar at 15 g/L according to Kojima and Sudo (2022).",
      notas: ["Ticona et al. (2025) do not state the amount of agar; therefore the recipe is listed as adapted."]
    },
    "tris-hcl-100": {
      nombre: "Tris-HCl 100 mM, pH 8.0", variante: "Ticona et al. (2025)", ph: "8.0, adjusted with HCl",
      calculado: "100 mmol/L × 121.14 g/mol = 12.114 g/L",
      pasos: ["Adjust the pH to 8.0 with HCl before bringing to volume."],
      ubicacion: "Section 2.1 (Tris-HCl buffer 100 mM, pH 8, for pH assays).",
      notas: ["The Tris mass is calculated by the app from the molecular weight of C₄H₁₁NO₃ (standard atomic weights)."]
    },
    "lb-agar": {
      nombre: "LB agar", variante: "Kojima and Sudo (2022)",
      pasos: ["Optional: add filter-sterilized ampicillin (50 µg/mL final) before plating.", "Pour into 10 cm plates and use once the agar has set.", "Store at 4 °C for up to one month."],
      ubicacion: "Table “LB/agar plate”."
    },
    "tb": { nombre: "Terrific Broth (TB)", variante: "Collins et al. (2013)", ubicacion: "Table 1.", notas: ["Glycerol is given by mass (5 g/L) in the source."] },
    "soc": {
      nombre: "SOC medium", variante: "Green and Rogers (2013)",
      pasos: ["Bring to final volume with water, dispense into 5–10 mL aliquots and autoclave."],
      esterilizacion: "Autoclave (the source does not give time or temperature).",
      ubicacion: "Table “SOC media” (amounts per 100 mL).",
      notas: ["This source autoclaves the glucose with the rest; others add it sterile afterwards."]
    },
    "m9": {
      nombre: "M9 minimal medium", variante: "Wang et al. (2018)", ph: "7.4, adjusted with HCl and KOH",
      pasos: ["M9 salts 20× (per litre of stock): 136 g anhydrous Na₂HPO₄, 60 g KH₂PO₄, 10 g NaCl, 20 g NH₄Cl.", "Adjust the pH to 7.4 with HCl and KOH.", "Autoclave the medium with the salts.", "Filter-sterilize glucose, CaCl₂ and MgSO₄ and add them just before inoculation."],
      esterilizacion: "Medium autoclaved; glucose, CaCl₂ and MgSO₄ filtered.",
      ubicacion: "Table 1 (amounts scaled by the app from 4 L to 1 L).",
      notas: ["Final concentration: 0.4 % glucose, 0.1 mM CaCl₂, 2 mM MgSO₄ (app calculation)."]
    },
    "ypd": {
      nombre: "YPD agar", variante: "Ghuge et al. (2023)",
      pasos: ["Dissolve yeast extract, peptone and agar in water up to 95 % of the final volume.", "Autoclave and let cool to 40–50 °C.", "Add the sterile 40 % glucose at the end, after autoclaving.", "Pour plates, leave 2 days at room temperature, then store sealed at 4 °C."],
      esterilizacion: "Autoclave without the glucose.",
      ubicacion: "Table “YPD solid medium”."
    },
    "sda": { nombre: "Sabouraud dextrose agar (SDA)", variante: "Siqueira et al. (2011)", ph: "5.4–5.8", ubicacion: "Table 2." },
    "pda": { nombre: "Potato dextrose agar (PDA)", variante: "Siqueira et al. (2011)", ph: "5.4–5.8", ubicacion: "Table 2.", notas: ["The source uses dehydrated potato extract, not fresh potato infusion."] },
    "mea": { nombre: "Malt extract agar (MEA)", variante: "Siqueira et al. (2011)", ph: "5.0–5.5", ubicacion: "Table 2." },
    "czapek": {
      nombre: "Czapek-Dox agar", variante: "Siqueira et al. (2011)", ph: "6.0–6.4",
      pasos: ["Czapek solution (per 100 mL of stock): 30 g NaNO₃, 5 g KCl, 5 g MgSO₄·7H₂O, 0.1 g FeSO₄·7H₂O, 0.1 g ZnSO₄·7H₂O, 0.05 g CuSO₄·5H₂O."],
      ubicacion: "Table 2."
    },
    "drbc": {
      nombre: "DRBC agar (dichloran rose bengal)", variante: "Siqueira et al. (2011)", ph: "5.4–5.8", ubicacion: "Table 2.",
      notas: ["This source gives K₂HPO₄; the FDA BAM manual (not a paper) gives KH₂PO₄."],
      seguridad: "Contains chloramphenicol and dichloran: check the safety data sheet of each reagent."
    },
    "agar-nutritivo": {
      nombre: "Nutrient agar", variante: "Arjyal et al. (2020)", ph: "7.4 ± 0.2 (at 25 °C)",
      pasos: ["Heat to dissolve the medium.", "Autoclave at 121 °C (15 lb) for 15 min."],
      esterilizacion: "121 °C, 15 lb, 15 min.", ubicacion: "Table 5.",
      notas: ["Variant with NaCl and yeast extract. The classic formula uses 3 g/L beef extract without NaCl."]
    },
    "pcr-taq": {
      nombre: "PCR with Taq", variante: "Liu et al. (2022)",
      ubicacion: "PCR reaction table (25 µL).",
      notas: ["The source does not state the Taq concentration (U/µL). With 16.5 µL of water, the template DNA takes 1 µL.", "The thermocycler program depends on your primers; it is not included."]
    },
    "qpcr-sybr": {
      nombre: "qPCR with SYBR Green", variante: "Boehm and Ott (2023)",
      pasos: ["Prepare the mix fresh at 20–25 °C and discard the leftover."],
      ubicacion: "Table 3.",
      notas: ["Source inconsistency (found in the external check): Table 3 says cDNA should not exceed 10 % of the volume, but uses 4 µL in 12 µL (33 %). The app reproduces the table volumes; validate the cDNA amount in your assay."]
    },
    "digestion": {
      nombre: "Restriction enzyme digestion", variante: "Xu et al. (2009)",
      ubicacion: "Vector digestion table.",
      notas: ["The source gives 1–5 µg DNA, 2–5 U enzyme per µg and enzyme at 10–20 U/µL. The app limits values to those ranges."]
    },
    "ligacion": { nombre: "Ligation with T4 DNA ligase", variante: "Gonzalez et al. (2010)", ubicacion: "Clone ligation table (20 µL)." },
    "pbs": { nombre: "PBS 1×", variante: "Turner et al. (2023)", ph: "7.5", ubicacion: "Table “1× PBS pH 7.5”.", notas: ["Other papers use 2 mM KH₂PO₄ and pH 7.2–7.4."] },
    "te": { nombre: "TE buffer (pH 8.0)", variante: "Liu et al. (2022)", ph: "8.0", ubicacion: "Table “TE buffer (pH=8)”.", notas: ["Careful: some papers call the 10× mix (100 mM Tris, 10 mM EDTA) “TE”."] },
    "tae50": {
      nombre: "TAE 50× (stock)", variante: "Greenwood et al. (2025)",
      pasos: ["To use: dilute 1:50 (20 mL of stock per litre) → 40 mM Tris, 20 mM acetate, 1 mM EDTA."],
      ubicacion: "TAE 50× table.",
      notas: ["Another published table (PMC10371804) was discarded because of calculation errors."],
      seguridad: "Glacial acetic acid is corrosive: handle it in a fume hood."
    },
    "tbe5": {
      nombre: "TBE 5× (stock)", variante: "Cold Spring Harbor Protocols (2006)", ph: "~8.3 (concentrated stock)",
      pasos: ["The 0.5× working solution is 45 mM Tris-borate / 1 mM EDTA.", "The 5× stock is more stable than 10×; filtering through 0.22 µm delays precipitation."],
      ubicacion: "TBE 5× recipe."
    },
    "caldo-nutritivo": {
      nombre: "Nutrient broth", variante: "FDA BAM M114", ph: "6.8 ± 0.2 (final)",
      pasos: ["Heat to dissolve.", "Dispense into tubes (10 mL) or 500 mL flasks (225 mL).", "Autoclave 15 min at 121 °C."],
      ubicacion: "BAM manual medium M114."
    },
    "tsa": {
      nombre: "Trypticase soy agar (TSA)", variante: "FDA BAM M152", ph: "7.3 ± 0.2 (final)",
      pasos: ["Heat with stirring until the agar dissolves and boil for 1 min.", "Dispense into tubes or flasks.", "Autoclave 15 min at 121 °C."],
      ubicacion: "BAM manual medium M152.",
      notas: ["For halophilic Vibrio, the manual brings NaCl to 2–3 % final."]
    },
    "macconkey": {
      nombre: "MacConkey agar", variante: "FDA BAM M91", ph: "7.1 ± 0.2 (final)",
      pasos: ["Suspend the ingredients, heat with stirring until dissolved and boil 1–2 min.", "Autoclave 15 min at 121 °C and cool to 45–50 °C.", "Pour 20 mL portions into sterile 15 × 100 mm plates.", "Dry at room temperature with lids closed. Do not use wet plates."],
      ubicacion: "BAM manual medium M91.",
      seguridad: "Contains crystal violet: check its safety data sheet."
    },
    "simmons": {
      nombre: "Simmons citrate agar", variante: "FDA BAM M138", ph: "6.8 ± 0.2 (final)",
      pasos: ["Heat gently with occasional stirring and boil 1–2 min until the agar dissolves.", "Fill screw-cap tubes to one third.", "Autoclave 15 min at 121 °C.", "Before it sets, slant the tubes to form a 4–5 cm slant and a 2–3 cm butt."],
      ubicacion: "BAM manual medium M138."
    },
    "bpw": {
      nombre: "Buffered peptone water (BPW)", variante: "FDA BAM M192", ph: "7.2 ± 0.2 (final)",
      pasos: ["Autoclave 15 min at 121 °C."],
      ubicacion: "BAM manual medium M192.",
      notas: ["This is the buffered version of peptone water, the one used by the BAM manual."]
    },
    "etanol70": {
      nombre: "Ethanol 70 % (v/v)", variante: "CDC guideline (2008)", nStock: "Stock ethanol",
      pasos: ["Measure the ethanol and bring to final volume with distilled water (volumes do not add up exactly when mixing)."],
      ubicacion: "“Alcohol” section of the guideline.",
      notas: ["The guideline states that the optimal bactericidal concentration of ethanol is 60–90 % v/v in water, and that activity drops below 50 %. 70 % is within that range."],
      seguridad: "Flammable: prepare it away from burners and flames."
    },
    "hipoclorito": {
      nombre: "Hypochlorite for disinfection", variante: "CDC guideline (2008)", nStock: "Household bleach or commercial hypochlorite",
      factores: ["1:100 · surfaces with small blood drops (~525–615 ppm with 5.25–6.15 % bleach)", "1:10 · large spills, after cleaning (~5250–6150 ppm)"],
      pasos: ["Clean before disinfecting: blood and organic matter inactivate hypochlorite.", "Store in an opaque, closed container; diluted, it can lose 40–50 % of its chlorine in a month."],
      ubicacion: "“Chlorine and chlorine compounds” section of the guideline.",
      notas: ["Household bleach at 5.25–6.15 % equals 52,500–61,500 ppm available chlorine, according to the guideline. Enter your product's concentration: the app calculates the ppm."],
      seguridad: "Never mix with ammonia or acids: it releases chlorine gas. Above 500 ppm it corrodes metals."
    },
    "sds10": {
      nombre: "SDS 10 % (stock)", variante: "Cold Spring Harbor Protocols (2006)",
      pasos: ["Dissolve the SDS in water up to 80 % of the final volume.", "Bring to final volume with water.", "Stable for 6 months at room temperature."],
      esterilizacion: "No sterilization required according to the recipe.",
      ubicacion: "Recipe “SDS (10%) stock solution”.",
      seguridad: "SDS powder irritates the airways: weigh it wearing a mask."
    },
    "pcr-colonia": {
      nombre: "Colony PCR", variante: "Liu et al. (2022), adapted",
      pasos: ["Template: touch an isolated colony with a sterile tip and dip it into the tube with the mix."],
      ubicacion: "Mix: PCR table from Liu et al. (2022). Use of colonies as template: Güssow and Clackson (1989).",
      notas: ["Adaptation: the 1 µL of template DNA in Liu et al. (2022) is replaced by water (17.5 µL) and the colony provides the template.", "The Güssow and Clackson (1989) text is a scan that could not be read; it is cited only as the origin of the method. The thermocycler program depends on your primers."]
    }
  },
  PENDIENTES: [
    { n: "Classic T&K (Tuovinen and Kelly, 1973)", motivo: "Paywalled original; secondary sources disagree on phosphate and ammonium sulfate. The technical reviewer still has to define the values." }
  ]
};
