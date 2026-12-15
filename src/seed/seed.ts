/**
 * Contenido inicial de la propuesta de diseño v2 (ES/EN).
 *
 * ATENCIÓN: `seed()` borra y vuelve a crear medios, desarrollos, hallazgos,
 * publicaciones y equipo. Se usa desde `npm run seed` (desarrollo) y, en producción,
 * solo cuando la base está vacía (ver `seedIfEmpty`, activado con SEED_ON_EMPTY=true).
 */
import path from 'path'
import type { Payload } from 'payload'

// Ruta relativa al directorio de trabajo: la raíz del proyecto en local y /app en el contenedor.
const imgDir = path.resolve(process.cwd(), 'content/seed/img')
const ctx = { disableRevalidate: true }

type Loc<T> = { es: T; en: T }

export async function seed(payload: Payload): Promise<void> {

  for (const collection of ['findings', 'developments', 'publications', 'team', 'media'] as const) {
    await payload.delete({ collection, where: { id: { exists: true } }, context: ctx })
  }

  // ---------- Medios ----------
  const media = async (file: string, alt: Loc<string>, credits = 'Bismuto Nanomedicamentos', consent = false) => {
    const doc = await payload.create({
      collection: 'media',
      data: { alt: alt.es, credits, imageConsent: consent },
      filePath: path.join(imgDir, file),
      locale: 'es',
      context: ctx,
    })
    await payload.update({ collection: 'media', id: doc.id, data: { alt: alt.en }, locale: 'en', context: ctx })
    return doc.id
  }

  const img = {
    hero: await media('hero-hidrogel.jpg', {
      es: 'Hidrogel azul con nanopartículas de bismuto saliendo de una jeringa',
      en: 'Blue hydrogel with bismuth nanoparticles coming out of a syringe',
    }),
    hidrogel2: await media('hidrogel-2.jpg', {
      es: 'Jeringa con hidrogel azul de nanopartículas de bismuto',
      en: 'Syringe with blue bismuth nanoparticle hydrogel',
    }),
    gota: await media('hidrogel-gota.jpg', { es: 'Gota de hidrogel azul', en: 'Drop of blue hydrogel' }),
    nano: await media('nanoparticulas.jpg', {
      es: 'Nanopartículas de bismuto vistas al microscopio',
      en: 'Bismuth nanoparticles under the microscope',
    }),
    campana: await media('lab-campana.jpg', {
      es: 'Investigador trabajando en una campana de flujo laminar',
      en: 'Researcher working in a laminar flow hood',
    }),
    fluor: await media('celulas-fluorescencia.jpg', {
      es: 'Células tumorales vistas con microscopía de fluorescencia',
      en: 'Tumor cells seen with fluorescence microscopy',
    }),
    pulmon: await media('celulas-pulmon.jpg', {
      es: 'Células tumorales de pulmón en microscopía de fluorescencia',
      en: 'Lung tumor cells in fluorescence microscopy',
    }),
    petri: await media('petri.jpg', { es: 'Cajas de Petri con cultivos bacterianos', en: 'Petri dishes with bacterial cultures' }),
    fibro: await media('fibroblastos.jpg', { es: 'Cultivo de fibroblastos sanos', en: 'Culture of healthy fibroblasts' }),
    matraz: await media('equipo-matraz.jpg', {
      es: 'Dos investigadores revisan un matraz de cultivo en el laboratorio',
      en: 'Two researchers check a culture flask in the laboratory',
    }),
    investigador: await media('lab-investigador.jpg', {
      es: 'Investigador observando por un microscopio',
      en: 'Researcher looking through a microscope',
    }),
    grupo: await media('equipo-grupo.jpg', {
      es: 'Equipo de investigación con batas blancas',
      en: 'Research team in white lab coats',
    }),
  }

  // ---------- Publicaciones ----------
  const publication = async (data: Record<string, unknown>, summary?: Loc<string>) => {
    const doc = await payload.create({
      collection: 'publications',
      data: { ...data, summary: summary?.es, _status: 'published' } as never,
      locale: 'es',
      context: ctx,
    })
    if (summary) {
      await payload.update({ collection: 'publications', id: doc.id, data: { summary: summary.en }, locale: 'en', context: ctx })
    }
    return doc.id
  }

  const pubBreast = await publication({
    title:
      'In vitro evaluation of the antitumor effect of bismuth lipophilic nanoparticles (BisBAL NPs) on breast cancer cells',
    authors: 'Hernández-Delgadillo R., et al.',
    journal: 'Int J Nanomedicine 13: 6089-6097',
    year: 2018,
    area: 'oncology',
    cancerType: 'Mama',
    pubmedId: '30323596',
  })
  const pubHydrogel = await publication({
    title: 'Antitumor activity of a hydrogel loaded with lipophilic bismuth nanoparticles',
    authors: 'Cabral-Romero C., et al.',
    journal: 'Próstata · Hidrogel',
    year: 2020,
    area: 'oncology',
    cancerType: 'Próstata',
    canHostPdf: false,
    license: 'Por confirmar',
  })
  await publication({
    title: 'Antimicrobial potential of bismuth lipophilic nanoparticles embedded into chitosan-based membrane',
    authors: 'Por confirmar',
    journal: 'Antimicrobiana · Membrana de quitosano',
    year: 2019,
    area: 'antimicrobial',
  })

  // ---------- Hallazgos ----------
  type FindingSeed = {
    title: Loc<string>
    model: 'in-vitro' | 'murine'
    year: number
    cellLine: Loc<string>
    value: Loc<string>
    valueSuffix?: Loc<string>
    description: Loc<string>
    citation: Loc<string>
    publication?: number
  }
  const findings: FindingSeed[] = [
    {
      title: { es: 'Cáncer de mama', en: 'Breast cancer' },
      model: 'in-vitro',
      year: 2018,
      cellLine: { es: 'Células MCF-7', en: 'MCF-7 cells' },
      value: { es: '81 %', en: '81%' },
      valueSuffix: { es: 'a 25 µM', en: 'at 25 µM' },
      description: {
        es: 'Inhibición del crecimiento, con menor afectación de las células control MCF-10A.',
        en: 'Growth inhibition, with less effect on MCF-10A control cells.',
      },
      citation: { es: 'Int J Nanomedicine, 2018', en: 'Int J Nanomedicine, 2018' },
      publication: pubBreast,
    },
    {
      title: { es: 'Cáncer oral', en: 'Oral cancer' },
      model: 'in-vitro',
      year: 2019,
      cellLine: { es: 'Células CAL-27', en: 'CAL-27 cells' },
      value: { es: '91 %', en: '91%' },
      valueSuffix: { es: 'a 25 µM', en: 'at 25 µM' },
      description: {
        es: 'Inhibición del crecimiento de carcinoma de células escamosas.',
        en: 'Growth inhibition of squamous cell carcinoma.',
      },
      citation: { es: 'Ver publicación, 2019', en: 'View publication, 2019' },
    },
    {
      title: { es: 'Glioblastoma', en: 'Glioblastoma' },
      model: 'in-vitro',
      year: 2025,
      cellLine: { es: 'Células U-87 MG', en: 'U-87 MG cells' },
      value: { es: '12.7', en: '12.7' },
      valueSuffix: { es: 'µM IC50', en: 'µM IC50' },
      description: { es: 'Actividad antitumoral en células de cáncer cerebral.', en: 'Antitumor activity in brain cancer cells.' },
      citation: { es: 'Ver publicación, 2025', en: 'View publication, 2025' },
    },
    {
      title: { es: 'Melanoma', en: 'Melanoma' },
      model: 'murine',
      year: 2022,
      cellLine: { es: 'Modelo experimental en ratón', en: 'Experimental mouse model' },
      value: { es: 'Menor volumen tumoral', en: 'Smaller tumor volume' },
      description: {
        es: 'Reducción del volumen tumoral respecto al grupo control.',
        en: 'Reduced tumor volume compared with the control group.',
      },
      citation: { es: 'Ver publicación, 2022', en: 'View publication, 2022' },
    },
    {
      title: { es: 'Cáncer de próstata', en: 'Prostate cancer' },
      model: 'in-vitro',
      year: 2020,
      cellLine: { es: 'Células DU145 · hidrogel con BisBAL NPs', en: 'DU145 cells · hydrogel with BisBAL NPs' },
      value: { es: 'Inhibición del crecimiento', en: 'Growth inhibition' },
      description: {
        es: 'Hidrogel cargado con nanopartículas evaluado en células tumorales.',
        en: 'Nanoparticle-loaded hydrogel tested on tumor cells.',
      },
      citation: { es: 'Cabral-Romero et al., 2020', en: 'Cabral-Romero et al., 2020' },
      publication: pubHydrogel,
    },
    {
      title: { es: 'Cáncer cervicouterino', en: 'Cervical cancer' },
      model: 'in-vitro',
      year: 2020,
      cellLine: { es: 'Células HeLa · hidrogel', en: 'HeLa cells · hydrogel' },
      value: { es: 'Inhibición del crecimiento', en: 'Growth inhibition' },
      description: {
        es: 'Hidrogel cargado con nanopartículas de bismuto.',
        en: 'Hydrogel loaded with bismuth nanoparticles.',
      },
      citation: { es: 'Ver publicación, 2020', en: 'View publication, 2020' },
    },
  ]
  const findingIds: number[] = []
  for (const [i, f] of findings.entries()) {
    const doc = await payload.create({
      collection: 'findings',
      locale: 'es',
      context: ctx,
      data: {
        title: f.title.es,
        area: 'oncology',
        model: f.model,
        year: f.year,
        cellLine: f.cellLine.es,
        value: f.value.es,
        valueSuffix: f.valueSuffix?.es,
        description: f.description.es,
        citationLabel: f.citation.es,
        publication: f.publication,
        featured: true,
        order: i,
        _status: 'published',
      },
    })
    await payload.update({
      collection: 'findings',
      id: doc.id,
      locale: 'en',
      context: ctx,
      data: {
        title: f.title.en,
        cellLine: f.cellLine.en,
        value: f.value.en,
        valueSuffix: f.valueSuffix?.en,
        description: f.description.en,
        citationLabel: f.citation.en,
      },
    })
    findingIds.push(doc.id)
  }

  // ---------- Desarrollos ----------
  type DevSeed = {
    slug: string
    form: 'hydrogel' | 'ovule' | 'membrane' | 'nebulizer' | 'ointment' | 'rinse'
    name: Loc<string>
    indication: Loc<string>
    tagline: Loc<string>
    summary: Loc<string>
    description?: Loc<string>
    specs?: { label: Loc<string>; value: Loc<string> }[]
    images?: number[]
    publications?: number[]
    findings?: number[]
  }
  const developments: DevSeed[] = [
    {
      slug: 'hidrogel-cancer-de-prostata',
      form: 'hydrogel',
      name: { es: 'Hidrogel biodegradable con BisBAL NPs', en: 'Biodegradable hydrogel with BisBAL NPs' },
      indication: { es: 'Cáncer de próstata', en: 'Prostate cancer' },
      tagline: {
        es: 'Desarrollo para el tratamiento tópico del cáncer de próstata',
        en: 'Development for the topical treatment of prostate cancer',
      },
      summary: {
        es: 'Gel de aplicación tópica, pH 7.2, estable a temperatura ambiente.',
        en: 'Topical gel, pH 7.2, stable at room temperature.',
      },
      description: {
        es: 'Hidrogel cargado con nanopartículas lipofílicas de bismuto, pensado para la administración localizada. En estudios in vitro mostró un efecto dosis-dependiente contra distintas líneas celulares de cáncer de próstata.',
        en: 'Hydrogel loaded with lipophilic bismuth nanoparticles, designed for localized administration. In vitro studies showed a dose-dependent effect against several prostate cancer cell lines.',
      },
      specs: [
        { label: { es: 'Apariencia', en: 'Appearance' }, value: { es: 'Azul, consistencia fluida', en: 'Blue, fluid consistency' } },
        { label: { es: 'pH', en: 'pH' }, value: { es: '7.2', en: '7.2' } },
        { label: { es: 'Estabilidad', en: 'Stability' }, value: { es: 'Temperatura ambiente', en: 'Room temperature' } },
        { label: { es: 'Líneas evaluadas', en: 'Cell lines tested' }, value: { es: 'DU145 · PC-3', en: 'DU145 · PC-3' } },
      ],
      images: [img.hidrogel2, img.gota, img.hero, img.nano],
      publications: [pubHydrogel],
      findings: [findingIds[4]],
    },
    {
      slug: 'ovulos-cancer-cervicouterino',
      form: 'ovule',
      name: { es: 'Óvulos vaginales', en: 'Vaginal ovules' },
      indication: { es: 'Cáncer cervicouterino', en: 'Cervical cancer' },
      tagline: { es: 'Formulación para administración tópica local', en: 'Formulation for local topical administration' },
      summary: { es: 'Formulación para administración tópica local.', en: 'Formulation for local topical administration.' },
      images: [img.fluor],
      findings: [findingIds[5]],
    },
    {
      slug: 'membrana-cancer-de-mama',
      form: 'membrane',
      name: { es: 'Membrana Tecoflex-BisBAL', en: 'Tecoflex-BisBAL membrane' },
      indication: { es: 'Cáncer de mama', en: 'Breast cancer' },
      tagline: { es: 'Membrana para uso tópico postquirúrgico', en: 'Membrane for post-surgical topical use' },
      summary: { es: 'Membrana para uso tópico postquirúrgico.', en: 'Membrane for post-surgical topical use.' },
      images: [img.campana],
      publications: [pubBreast],
      findings: [findingIds[0]],
    },
    {
      slug: 'solucion-nebulizante-cancer-de-pulmon',
      form: 'nebulizer',
      name: { es: 'Solución nebulizante', en: 'Nebulizer solution' },
      indication: { es: 'Cáncer de pulmón', en: 'Lung cancer' },
      tagline: { es: 'Administración por vía inhalada', en: 'Inhaled administration' },
      summary: { es: 'Administración por vía inhalada.', en: 'Inhaled administration.' },
      images: [img.pulmon],
    },
    {
      slug: 'unguento-melanoma',
      form: 'ointment',
      name: { es: 'Ungüento', en: 'Ointment' },
      indication: { es: 'Melanoma', en: 'Melanoma' },
      tagline: { es: 'Aplicación tópica sobre la lesión', en: 'Topical application on the lesion' },
      summary: { es: 'Aplicación tópica sobre la lesión.', en: 'Topical application on the lesion.' },
      images: [img.investigador],
      findings: [findingIds[3]],
    },
    {
      slug: 'enjuague-bucal-nanodent',
      form: 'rinse',
      name: { es: 'Enjuague bucal NanoDent', en: 'NanoDent mouthwash' },
      indication: { es: 'Cáncer oral · antimicrobiano', en: 'Oral cancer · antimicrobial' },
      tagline: {
        es: 'Enjuague con actividad antitumoral y antimicrobiana en estudio',
        en: 'Mouthwash with antitumor and antimicrobial activity under study',
      },
      summary: {
        es: 'Enjuague con actividad antitumoral y antimicrobiana en estudio.',
        en: 'Mouthwash with antitumor and antimicrobial activity under study.',
      },
      images: [img.petri],
      findings: [findingIds[1]],
    },
  ]
  for (const [i, d] of developments.entries()) {
    const doc = await payload.create({
      collection: 'developments',
      locale: 'es',
      context: ctx,
      data: {
        slug: d.slug,
        order: i,
        form: d.form,
        stage: 'registration',
        regulatoryStatus: 'Registro sanitario en trámite',
        name: d.name.es,
        indication: d.indication.es,
        tagline: d.tagline.es,
        summary: d.summary.es,
        description: d.description?.es,
        specs: d.specs?.map((s) => ({ label: s.label.es, value: s.value.es })),
        images: d.images,
        publications: d.publications,
        findings: d.findings,
        _status: 'published',
      },
    })
    // Los arreglos localizados conservan sus ids de fila al traducir.
    const specRows = (doc.specs ?? []).map((row, idx) => ({
      id: row.id,
      label: d.specs![idx].label.en,
      value: d.specs![idx].value.en,
    }))
    await payload.update({
      collection: 'developments',
      id: doc.id,
      locale: 'en',
      context: ctx,
      data: {
        regulatoryStatus: 'Health registration in process',
        name: d.name.en,
        indication: d.indication.en,
        tagline: d.tagline.en,
        summary: d.summary.en,
        description: d.description?.en,
        ...(specRows.length ? { specs: specRows } : {}),
      },
    })
  }

  // ---------- Equipo ----------
  const team = [
    { name: 'Dr. Claudio Cabral Romero', position: { es: 'Investigador líder · Biología Molecular', en: 'Lead researcher · Molecular Biology' }, pending: false },
    { name: 'Nombre del investigador', position: { es: 'Cargo · especialidad', en: 'Position · specialty' }, pending: true },
    { name: 'Nombre del investigador', position: { es: 'Cargo · especialidad', en: 'Position · specialty' }, pending: true },
  ]
  for (const [i, m] of team.entries()) {
    const doc = await payload.create({
      collection: 'team',
      locale: 'es',
      context: ctx,
      data: { name: m.name, position: m.position.es, order: i, pending: m.pending },
    })
    await payload.update({ collection: 'team', id: doc.id, locale: 'en', context: ctx, data: { position: m.position.en } })
  }

  await seedGlobals(payload, img)
  payload.logger.info('Seed completo.')
}

/** Carga el contenido inicial solo si la base no tiene desarrollos ni medios. */
export async function seedIfEmpty(payload: Payload): Promise<void> {
  const [devs, media] = await Promise.all([
    payload.count({ collection: 'developments' }),
    payload.count({ collection: 'media' }),
  ])
  if (devs.totalDocs > 0 || media.totalDocs > 0) return
  payload.logger.info('Base vacía: cargando contenido inicial…')
  await seed(payload)
}

async function seedGlobals(payload: Payload, img: Record<string, number>) {
  await payload.updateGlobal({
    slug: 'site-settings',
    locale: 'es',
    context: ctx,
    data: {
      email: 'contacto@bismutonanomedicamentos.com',
      responseTime: 'Respuesta en 2 días hábiles',
      phone: '',
      whatsapp: '',
      address: '',
      sanitaryNotice:
        'Los desarrollos presentados se encuentran en etapa de investigación y con registro sanitario en trámite. No están disponibles para su venta ni uso clínico. La información de este sitio tiene fines científicos y divulgativos.',
      researchDisclaimer:
        'Información con fines científicos y divulgativos. Resultados obtenidos en modelos celulares y animales. Los desarrollos de Bismuto Nanomedicamentos no cuentan aún con registro sanitario y no están disponibles para su venta ni uso clínico.',
      developmentDisclaimer:
        'Producto en desarrollo de Bismuto Nanomedicamentos, sin registro sanitario vigente. No está disponible para su venta ni uso clínico.',
    },
  })
  await payload.updateGlobal({
    slug: 'site-settings',
    locale: 'en',
    context: ctx,
    data: {
      responseTime: 'Reply within 2 business days',
      sanitaryNotice:
        'The developments shown are at the research stage, with health registration in process. They are not available for sale or clinical use. The information on this site is for scientific and informational purposes.',
      researchDisclaimer:
        'Information for scientific and informational purposes. Results obtained in cell and animal models. Bismuto Nanomedicamentos developments do not yet have health registration and are not available for sale or clinical use.',
      developmentDisclaimer:
        'Product under development by Bismuto Nanomedicamentos, without a current health registration. Not available for sale or clinical use.',
    },
  })

  const home = await payload.updateGlobal({
    slug: 'home',
    locale: 'es',
    context: ctx,
    data: {
      heroBadge: 'Nanotecnología · Nanomedicina · Investigación oncológica',
      heroTitle: 'Nanomedicamentos de bismuto:',
      heroHighlight: 'ciencia mexicana',
      heroTitleEnd: 'al servicio de la salud',
      heroLead:
        'En Bismuto Nanomedicamentos desarrollamos nanopartículas lipofílicas de bismuto (BisBAL NPs), una plataforma respaldada por más de una década de investigación biomédica para crear tratamientos efectivos y accesibles.',
      heroImage: img.hero,
      stats: [
        { value: '+10', suffix: 'años', label: 'de investigación biomédica' },
        { value: '8', label: 'tipos de cáncer estudiados' },
        { value: '6', label: 'desarrollos en curso' },
        { value: '5', label: 'microorganismos evaluados' },
      ],
      nanoEyebrow: '¿Qué es la nanomedicina?',
      nanoTitle: 'Fármacos inteligentes a escala de 100 nanómetros',
      nanoLead:
        'La nanomedicina desarrolla fármacos específicos de blanco y de liberación controlada. Busca atacar el tejido enfermo preservando el sano, a diferencia de la quimioterapia tradicional.',
      nanoImage: img.campana,
      nanoBubble: img.fluor,
      nanoPoints: [
        { icon: 'target', title: 'Específicos de blanco', text: 'Diseñados para actuar sobre el tejido tumoral.' },
        { icon: 'drop', title: 'Liberación localizada', text: 'El principio activo llega directamente al sitio de la lesión.' },
        {
          icon: 'atom',
          title: 'Bismuto como plataforma',
          text: 'Junto con plata, oro y selenio, una de las nanoestructuras metálicas más estudiadas.',
        },
      ],
      areasTitle: 'Una plataforma, tres frentes de evidencia',
      areas: [
        {
          badge: 'Oncología',
          title: 'Actividad antitumoral',
          text: 'Mama, próstata, melanoma, glioblastoma, cervicouterino, oral, pulmón y páncreas.',
          image: img.pulmon,
        },
        {
          badge: 'Microbiología',
          title: 'Antimicrobiana y antibiofilm',
          text: 'E. faecalis, E. coli, C. albicans, S. aureus y K. pneumoniae.',
          image: img.petri,
        },
        {
          badge: 'Seguridad',
          title: 'Biocompatibilidad',
          text: 'Estudio de 30 días en modelo murino sin cambios histopatológicos en los órganos analizados.',
          image: img.fibro,
        },
      ],
      timelineTitle: 'Más de una década construyendo evidencia',
      timeline: [
        { year: '2017', text: 'MTA + BisBAL NPs: inhibición bacteriana y desprendimiento de biofilm de E. faecalis' },
        { year: '2018', text: '81 % de inhibición en células de cáncer de mama MCF-7' },
        { year: '2019', text: 'Membrana de quitosano y estudio en cáncer oral CAL-27' },
        { year: '2020', text: 'Hidrogel con BisBAL NPs en células de próstata y HeLa' },
        { year: '2022', text: 'AH Plus: actividad antimicrobiana 4.9 veces superior · melanoma en ratón' },
        { year: '2024', text: 'Membrana de poliuretano bactericida frente a S. aureus resistente' },
        { year: '2025', text: 'Actividad antitumoral en glioblastoma U-87 MG' },
      ],
      teamTitle: 'Una empresa emergente mexicana de base científica',
      teamLead:
        'Bismuto Nanomedicamentos nace para responder a la demanda de medicamentos efectivos y accesibles para la población mexicana, desde enfermedades infecciosas hasta el cáncer.',
      teamImages: [img.matraz, img.investigador, img.grupo],
      ctaTitle: '¿Quieres saber más sobre nuestros desarrollos?',
      ctaText:
        'Médicos, instituciones, distribuidores, inversionistas y público en general: escríbenos y el equipo científico de Bismuto Nanomedicamentos te responderá.',
    },
  })

  // Traducción al inglés conservando los ids de las filas de cada arreglo.
  const rows = <T extends { id?: string | null }>(arr: T[] | null | undefined, en: Record<string, unknown>[]) =>
    (arr ?? []).map((row, i) => ({ ...row, ...en[i] }))

  await payload.updateGlobal({
    slug: 'home',
    locale: 'en',
    context: ctx,
    data: {
      heroBadge: 'Nanotechnology · Nanomedicine · Oncology research',
      heroTitle: 'Bismuth nanomedicines:',
      heroHighlight: 'Mexican science',
      heroTitleEnd: 'serving health',
      heroLead:
        'At Bismuto Nanomedicamentos we develop lipophilic bismuth nanoparticles (BisBAL NPs), a platform backed by more than a decade of biomedical research to create effective and accessible treatments.',
      stats: rows(home.stats, [
        { suffix: 'years', label: 'of biomedical research' },
        { label: 'types of cancer studied' },
        { label: 'developments in progress' },
        { label: 'microorganisms tested' },
      ]),
      nanoEyebrow: 'What is nanomedicine?',
      nanoTitle: 'Smart drugs at a 100-nanometer scale',
      nanoLead:
        'Nanomedicine develops targeted, controlled-release drugs. It aims to attack diseased tissue while preserving healthy tissue, unlike traditional chemotherapy.',
      nanoPoints: rows(home.nanoPoints, [
        { title: 'Targeted', text: 'Designed to act on tumor tissue.' },
        { title: 'Localized release', text: 'The active ingredient reaches the lesion site directly.' },
        { title: 'Bismuth as a platform', text: 'Along with silver, gold and selenium, one of the most studied metallic nanostructures.' },
      ]),
      areasTitle: 'One platform, three lines of evidence',
      areas: rows(home.areas, [
        { badge: 'Oncology', title: 'Antitumor activity', text: 'Breast, prostate, melanoma, glioblastoma, cervical, oral, lung and pancreatic cancer.' },
        { badge: 'Microbiology', title: 'Antimicrobial and antibiofilm', text: 'E. faecalis, E. coli, C. albicans, S. aureus and K. pneumoniae.' },
        { badge: 'Safety', title: 'Biocompatibility', text: '30-day murine study with no histopathological changes in the organs analyzed.' },
      ]),
      timelineTitle: 'More than a decade building evidence',
      timeline: rows(home.timeline, [
        { text: 'MTA + BisBAL NPs: bacterial inhibition and E. faecalis biofilm detachment' },
        { text: '81% inhibition in MCF-7 breast cancer cells' },
        { text: 'Chitosan membrane and CAL-27 oral cancer study' },
        { text: 'Hydrogel with BisBAL NPs in prostate and HeLa cells' },
        { text: 'AH Plus: 4.9 times higher antimicrobial activity · melanoma in mice' },
        { text: 'Bactericidal polyurethane membrane against resistant S. aureus' },
        { text: 'Antitumor activity in U-87 MG glioblastoma' },
      ]),
      teamTitle: 'A Mexican science-based startup',
      teamLead:
        'Bismuto Nanomedicamentos was founded to meet the demand for effective and accessible medicines for the Mexican population, from infectious diseases to cancer.',
      ctaTitle: 'Want to know more about our developments?',
      ctaText:
        'Physicians, institutions, distributors, investors and the general public: write to us and the Bismuto Nanomedicamentos scientific team will get back to you.',
    },
  })

  await payload.updateGlobal({
    slug: 'legal',
    locale: 'es',
    context: ctx,
    data: {
      sanitaryPage:
        'Bismuto Nanomedicamentos presenta en este sitio desarrollos que se encuentran en etapa de investigación. Ninguno cuenta con registro sanitario vigente ni está disponible para su venta o uso clínico.\n\nLos resultados descritos se obtuvieron en modelos celulares (in vitro) y animales, y no deben interpretarse como eficacia demostrada en personas.\n\nEste texto es provisional y debe ser revisado por un asesor regulatorio antes del lanzamiento.',
    },
  })
  await payload.updateGlobal({
    slug: 'legal',
    locale: 'en',
    context: ctx,
    data: {
      sanitaryPage:
        'Bismuto Nanomedicamentos presents developments on this site that are at the research stage. None has a current health registration or is available for sale or clinical use.\n\nThe results described were obtained in cell (in vitro) and animal models and should not be interpreted as proven efficacy in humans.\n\nThis text is provisional and must be reviewed by a regulatory advisor before launch.',
    },
  })
}
