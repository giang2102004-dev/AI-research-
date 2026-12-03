export interface Source {
  id: string;
  cite: string;
  title: string;
  url: string;
  group: 'Grid and carbon' | 'Indonesia: capacity, water and cases' | 'Law and power market' | 'Metrics and benchmarks' | 'Scoring methods';
  note?: string;
}

export const SOURCES: Source[] = [
  // Grid and carbon
  { id: 'iea-2026', group: 'Grid and carbon', cite: 'IEA (2026)', title: 'Key Questions on Energy and AI (data-centre electricity ≈485 TWh in 2025, ≈950 TWh by 2030)', url: 'https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary' },
  { id: 'ember-id', group: 'Grid and carbon', cite: 'Ember (2026)', title: 'Indonesia: electricity data (fossil 82% of generation in 2024)', url: 'https://ember-energy.org/countries-and-regions/indonesia/' },
  { id: 'ember-captive', group: 'Grid and carbon', cite: 'Ember (2026)', title: 'Indonesia’s captive coal giant: ≈134 TWh in 2025, outside the PLN grid', url: 'https://ember-energy.org/latest-insights/indonesias-captive-coal-giant-better-data-to-shape-industrial-competitiveness' },
  { id: 'ca-power', group: 'Grid and carbon', cite: 'Climate Analytics', title: '1.5°C national pathways, Indonesia power sector (≈760 g/kWh in 2019; 110–160 g/kWh benchmark for 2030)', url: 'https://1p5ndc-pathways.climateanalytics.org/countries/indonesia/sectors/power' },
  { id: 'crea-ruptl', group: 'Grid and carbon', cite: 'CREA (2025)', title: 'Indonesia’s RUPTL 2025–2034: fossils first, renewables later', url: 'https://energyandcleanair.org/publication/indonesias-ruptl-2025-2034-fossils-first-renewables-later/' },
  { id: 'batam-ef', group: 'Grid and carbon', cite: 'Jurnal Matriks Teknik Sipil (UNS)', title: 'Batam grid factor 0.975 t/MWh, 2014 data, citing ESDM letter 157/29/DJL.4/2016', url: 'https://jurnal.uns.ac.id/matriks/article/download/51089/pdf', note: 'Dated upper bound only' },
  { id: 'esdm-batam', group: 'Grid and carbon', cite: 'ESDM (2023)', title: 'RUPTL PT PLN Batam 2023–2032 approved (all-fossil 2023 capacity; RE targets 24% by 2026, 35% by 2032)', url: 'https://esdm.go.id/id/media-center/arsip-berita/sahkan-ruptl-pt-pln-batam-2023-2032-pemerintah-dukung-pt-pln-batam-tingkatkan-keandalan-sistem' },
  { id: 'geo-esmap', group: 'Grid and carbon', cite: 'Fridriksson et al. (2016), ESMAP', title: 'Greenhouse gas emissions from geothermal power: 85 plants, weighted average 122 g/kWh', url: 'https://openknowledge.worldbank.org/bitstreams/7bff3044-c092-5546-9e6d-4c023782f278/download' },
  { id: 'geo-ulubelu', group: 'Grid and carbon', cite: 'Muchtar (2019), JPSL 9(2)', title: 'Emissions from Ulubelu geothermal Unit 1 (≈126 g/kWh)', url: 'https://journal.ipb.ac.id/index.php/jpsl/article/view/20786' },
  { id: 'ghgp-s2', group: 'Grid and carbon', cite: 'GHG Protocol (2015)', title: 'Scope 2 Guidance: dual location- and market-based reporting', url: 'https://ghgprotocol.org/scope-2-guidance' },
  { id: 'ghgp-2026', group: 'Grid and carbon', cite: 'GHG Protocol (2026)', title: 'Scope 2 public consultation: summary of feedback (revision not yet adopted)', url: 'https://ghgprotocol.org/sites/default/files/2026-07/S2-ExecutiveSummary-PublicConsultation%20ummaryofFeedback-2026.07.29.pdf' },
  { id: 'bjorn', group: 'Grid and carbon', cite: 'Bjørn et al. (2022), Nature Climate Change', title: 'Renewable energy certificates threaten the integrity of corporate science-based targets (31% reported cut, ≈10% without ineffective RECs)', url: 'https://www.eurekalert.org/news-releases/955996' },
  { id: 'google-2026', group: 'Grid and carbon', cite: 'Google (2026)', title: 'Environmental Report 2026 (Scope 2: 15,148,700 t location vs 2,815,000 t market; hourly CFE 13% in APAC)', url: 'https://sustainability.google/files/google-2026-environmental-report.pdf' },
  { id: 'msft-2026', group: 'Grid and carbon', cite: 'Microsoft (2026)', title: 'Environmental Data Fact Sheet FY25 (Scope 2: 12,030,556 t location vs 2,707,428 t market)', url: 'https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/2026-Microsoft-Environmental-Data-Fact-Sheet-PDF.pdf' },
  { id: 'un-cfe', group: 'Grid and carbon', cite: 'United Nations (2021)', title: '24/7 Carbon-Free Energy principles', url: 'https://www.un.org/sites/un2.un.org/files/2021/09/principles_-_updated.pdf' },

  // Indonesia
  { id: 'tenggara', group: 'Indonesia: capacity, water and cases', cite: 'Tenggara Strategics (2026)', title: 'Advancing Green Data Centers in Indonesia (1,631 MW 2030 and 4,280 MW 2035 IT load)', url: 'https://asset.tenggara.id/assets/source/file-research/2026-gdc/Research%20Report%20-%20Advancing%20Green%20Data%20Center%20in%20Indonesia.pdf', note: 'Funded by the Climate Imperative Foundation' },
  { id: 'sp-pln', group: 'Indonesia: capacity, water and cases', cite: 'S&P Global (2026)', title: 'Indonesia maps grid strategy for hyperscale data-center boom (159 customers, ≈1,990 MVA, 99% in JAMALI)', url: 'https://www.spglobal.com/energy/en/news-research/latest-news/energy-transition/092226-indonesia-maps-grid-strategy-for-hyperscale-data-center-boom' },
  { id: 'antara-batam', group: 'Indonesia: capacity, water and cases', cite: 'ANTARA (2026)', title: 'BP Batam on energy reliability for data centres (peak 841 MW in 2026; 2,540 MW forecast for 2035)', url: 'https://www.antaranews.com/berita/5758891/bp-batam-pastikan-keandalan-energi-dukung-147-gw-data-center' },
  { id: 'katadata-batam', group: 'Indonesia: capacity, water and cases', cite: 'Katadata', title: 'A Digital Boom in a Thirsty City (Nongsa 285 MW IT ≈29 million L/day by 2032)', url: 'https://katadata.co.id/data-center-batam/en' },
  { id: 'katadata-swro', group: 'Indonesia: capacity, water and cases', cite: 'Katadata (2026)', title: 'BP Batam requires data-centre developers to build their own water plants', url: 'https://katadata.co.id/digital/teknologi/6ad5ea584115d/bp-batam-wajibkan-pengembang-data-center-bangun-instalasi-air-sendiri' },
  { id: 'jp-protest', group: 'Indonesia: capacity, water and cases', cite: 'The Jakarta Post (2026)', title: 'Batam residents protest data centers amid water crisis', url: 'https://www.thejakartapost.com/indonesia/2026/09/24/batam-residents-protest-data-centers-amid-water-crisis' },
  { id: 'star-batam', group: 'Indonesia: capacity, water and cases', cite: 'The Star / AFP (2026)', title: '“Can’t cook or shower”: Indonesians take aim at data centres', url: 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/08/can039t-cook-or-shower-indonesians-take-aim-at-data-centres' },
  { id: 'techrepublic-bdx', group: 'Indonesia: capacity, water and cases', cite: 'TechRepublic (2026)', title: 'BDx AI data center: 640 MW IT campus, 845 MVA, near Jatiluhur Dam', url: 'https://www.techrepublic.com/article/news-indonesia-bdx-ai-data-center-permits-apac/' },
  { id: 'jp-bdx', group: 'Indonesia: capacity, water and cases', cite: 'The Jakarta Post (2026)', title: 'Govt suspends BDx data center project in West Java amid environmental concern', url: 'http://www.thejakartapost.com/business/2026/09/30/govt-suspends-bdx-data-center-project-in-west-java-amid-environmental-concern' },
  { id: 'bisnis-bdx', group: 'Indonesia: capacity, water and cases', cite: 'Bisnis.com (2026)', title: 'AMDAL dan PBG belum tuntas, proyek pusat data AI Jatiluhur disetop sementara', url: 'https://bandung.bisnis.com/read/20260930/549/2008415/amdal-dan-pbg-belum-tuntas-proyek-pusat-data-ai-jatiluhur-disetop-sementara' },
  { id: 'walhi', group: 'Indonesia: capacity, water and cases', cite: 'WALHI via Indoleft (2026)', title: 'Data centre expansion threatens water sources, moratorium needed (up to 384 L/s, civil-society estimate)', url: 'https://www.indoleft.org/statements/2026-10-01/data-centre-expansion-threatens-water-sources-moratorium-needed.html' },

  // Law and power market
  { id: 'pp22', group: 'Law and power market', cite: 'PP 22/2021', title: 'Environmental protection and management (AMDAL, UKL-UPL, SPPL → Persetujuan Lingkungan)', url: 'https://leap.unep.org/en/akn/id/act/regulations/2021/22/ind%402021-02-02' },
  { id: 'pp28', group: 'Law and power market', cite: 'PP 28/2025', title: 'Risk-based business licensing (OSS), replacing PP 5/2021', url: 'https://peraturan.bpk.go.id/Details/319773/pp-no-28-tahun-2025' },
  { id: 'permen4', group: 'Law and power market', cite: 'Permen LHK 4/2021', title: 'List of activities requiring AMDAL, UKL-UPL or SPPL (no data-centre line)', url: 'https://peraturan.bpk.go.id/Details/210998/permen-lhk-no-4-tahun-2021' },
  { id: 'wheeling', group: 'Law and power market', cite: 'Katadata (2026)', title: 'RUU EBET: ESDM confirms power wheeling is not in the bill (9 Nov 2026)', url: 'https://katadata.co.id/berita/energi/6af1e5b6b4b63/ruu-ebet-masuk-prolegnas-dpr-esdm-pastikan-power-wheeling-tak-masuk-pembahasan' },
  { id: 'pln-rec', group: 'Law and power market', cite: 'JawaPos (2026)', title: 'PLN REC sales reach 6.43 TWh in 2025', url: 'https://www.jawapos.com/energi/017111468/penjualan-rec-pln-tembus-643-twh-pada-2025-tumbuh-hampir-20-persen' },
  { id: 'komdigi', group: 'Law and power market', cite: 'Komdigi (2026)', title: 'Voluntary sustainable data-centre standard in preparation', url: 'https://www.postel.go.id/berita-komdigi-fokus-selesaikan-standar-pusat-data-berkelanjutan-indonesia-27-6541' },

  // Metrics
  { id: 'mytton', group: 'Metrics and benchmarks', cite: 'Mytton (2021), npj Clean Water', title: 'Data centre water consumption (25.55 million L per MW: one traditional-cooling example, ≈2.9 L/kWh)', url: 'https://doi.org/10.1038/s41545-021-00101-w' },
  { id: 'lbnl', group: 'Metrics and benchmarks', cite: 'LBNL (2024)', title: 'United States Data Center Energy Usage Report (average PUE 1.4; site WUE 0.36–0.48 L/kWh)', url: 'https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf' },
  { id: 'uptime', group: 'Metrics and benchmarks', cite: 'Uptime Institute (2025)', title: 'Annual survey, regional view (average PUE 1.54 global, 1.52 APAC ex-China)', url: 'https://intelligence.uptimeinstitute.com/sites/default/files/2025-08/UI%20Field%20report%20183_Annual%20survey%20-%20regional%20view%202025.pdf' },
  { id: 'xiao', group: 'Metrics and benchmarks', cite: 'Xiao et al. (2025), Nature Sustainability', title: 'Environmental impact and net-zero pathways for sustainable AI servers in the USA', url: 'https://doi.org/10.1038/s41893-025-01681-y', note: '“Up to” 12% energy / 32% water for all US efficiency measures combined' },
  { id: 'sg', group: 'Metrics and benchmarks', cite: 'IMDA Singapore (2024)', title: 'Green Data Centre Roadmap (PUE ≤1.3 target), summarised by Mayer Brown', url: 'https://www.mayerbrown.com/en/insights/publications/2024/08/singapores-green-data-centre-roadmap-representing-a-necessary-intersection-between-digital-infrastructure-and-sustainability' },
  { id: 'miti', group: 'Metrics and benchmarks', cite: 'MITI Malaysia', title: 'Guidelines for Sustainable Data Centres (hyperscale design PUE 1.4; CUE = EF × PUE)', url: 'https://www.miti.gov.my/miti/resources/Media%20Release/Final_Guidelines_for_Sustainable_Data_Centre.pdf' },
  { id: 'cndcp', group: 'Metrics and benchmarks', cite: 'Climate Neutral Data Centre Pact (2025)', title: 'Self-regulatory initiative (PUE 1.4 warm climates; WUE 0.4 L/kWh in stressed areas)', url: 'https://www.climateneutraldatacentre.net/wp-content/uploads/2025/06/CNDCP-Initiative-2025.pdf' },
  { id: 'enefg', group: 'Metrics and benchmarks', cite: 'Germany EnEfG §11', title: 'Energy Efficiency Act: data-centre PUE caps', url: 'https://www.gesetze-im-internet.de/enefg/__11.html' },

  // Scoring methods
  { id: 'jrc', group: 'Scoring methods', cite: 'JRC/OECD (2008)', title: 'Handbook on Constructing Composite Indicators', url: 'https://knowledge4policy.ec.europa.eu/sites/default/files/jrc47008_handbook_final.pdf' },
  { id: 'saisana', group: 'Scoring methods', cite: 'Saisana, Saltelli & Tarantola (2005), JRSS A 168(2)', title: 'Uncertainty and sensitivity analysis techniques for composite indicators', url: 'https://academic.oup.com/jrsssa/article-abstract/168/2/307/7084307' },
  { id: 're100', group: 'Scoring methods', cite: 'RE100 (Climate Group)', title: 'Updated technical criteria (15-year plant age, same-market rule)', url: 'https://www.theclimategroup.org/our-work/news/re100/re100-updates-its-technical-criteria-accelerate-corporate-impact' },
  { id: 'deng', group: 'Scoring methods', cite: 'Deng et al. (2025), Processes 13(9)', title: 'AHP weighting of China’s green data-centre indicators (19 experts)', url: 'https://www.mdpi.com/2227-9717/13/9/3007' },
];

export const sourceById = (id: string) => SOURCES.find((s) => s.id === id);
