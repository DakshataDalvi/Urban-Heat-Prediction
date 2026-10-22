/**
 * recommendationLibrary.ts
 * Curated library of 20 distinct smart green-city planning recommendation examples:
 * - 10 for Mumbai
 * - 10 for Pune
 * 
 * Every item corresponds to real empirical indicator values from the Landsat 8/9
 * dataset, pairing realistic local context with distinct high-resolution imagery,
 * concrete municipal actions, and scientifically framed environmental benefits.
 */

export interface DistinctRecommendationItem {
  id: string;
  city: 'Mumbai' | 'Pune';
  title: string;
  category: 'Urban Greenery' | 'Cooler Built Environments' | 'Blue-Green Infrastructure' | 'Urban Planning & Conservation';
  localContext: string;
  lat: number;
  lng: number;
  predicted_lst: number;
  ndvi: number;
  ndbi: number;
  ndwi: number;
  heat_level: 'High' | 'Moderate' | 'Low';
  priority_score: number;
  priority: 'Very High' | 'High' | 'Medium' | 'Low';
  image: string;
  imageAlt: string;
  fallbackGradient: string;
  rationale: string;
  actions: string[];
  expectedBenefits: string[];
}

export const RECOMMENDATION_LIBRARY: DistinctRecommendationItem[] = [
  // ==========================================
  // MUMBAI — 10 DISTINCT RECOMMENDATIONS
  // ==========================================
  {
    id: 'mb-01',
    city: 'Mumbai',
    title: 'Native Roadside Tree Plantation',
    category: 'Urban Greenery',
    localContext: 'Sampled Arterial Corridor (Eastern Suburbs Sector)',
    lat: 19.1258,
    lng: 73.1091,
    predicted_lst: 53.26,
    ndvi: 0.1219,
    ndbi: 0.0637,
    ndwi: -0.2842,
    heat_level: 'High',
    priority_score: 76.6,
    priority: 'Very High',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Native street tree sapling plantation along urban sidewalk',
    fallbackGradient: 'from-emerald-700 to-green-900',
    rationale: 'Severe land surface temperature peak (>53°C) combined with a critical vegetation deficit (NDVI 0.12) calls for immediate canopy shade to disrupt roadside thermal buildup.',
    actions: [
      'Plant hardy indigenous shade trees (Neem, Karanj, Mahua) along pedestrian medians',
      'Incorporate deep root barriers to safeguard underground municipal utility lines',
      'Establish a 3-year municipal drip irrigation and survival monitoring program'
    ],
    expectedBenefits: [
      'Provides direct solar canopy interception over asphalt pavements',
      'Enhances localized microclimatic cooling through active transpiration',
      'Attenuates road-level airborne particulate matter (PM2.5 and PM10)'
    ]
  },
  {
    id: 'mb-02',
    city: 'Mumbai',
    title: 'Rooftop Gardens on Residential & Commercial Buildings',
    category: 'Urban Greenery',
    localContext: 'Sampled High-Density Residential Fabric',
    lat: 19.0253,
    lng: 73.0985,
    predicted_lst: 45.98,
    ndvi: 0.1639,
    ndbi: 0.1155,
    ndwi: -0.2884,
    heat_level: 'High',
    priority_score: 69.1,
    priority: 'High',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Intensive vegetative rooftop garden with planters on building roof',
    fallbackGradient: 'from-green-700 to-teal-900',
    rationale: 'Dense structural footprint (NDBI 0.115) with minimal ground-level planting space makes vegetated roofs an optimal method to cool thermal mass.',
    actions: [
      'Install modular extensive green roof trays with lightweight engineered growing media',
      'Plant drought-tolerant local succulents and perennial shrubs (Portulaca, Aloe, Agave)',
      'Provide municipal property tax rebates for buildings retrofitting green roofs'
    ],
    expectedBenefits: [
      'Reduces roof slab conductive heat gain and dampens indoor air temperatures',
      'Decreases building reliance on mechanical air conditioning during peak afternoon hours',
      'Slows rooftop stormwater discharge into municipal drainage networks'
    ]
  },
  {
    id: 'mb-03',
    city: 'Mumbai',
    title: 'Cool Roofs for Residential Buildings',
    category: 'Cooler Built Environments',
    localContext: 'Sampled Compact Residential Settlement',
    lat: 19.1171,
    lng: 73.1143,
    predicted_lst: 49.54,
    ndvi: 0.2373,
    ndbi: 0.1235,
    ndwi: -0.3836,
    heat_level: 'High',
    priority_score: 73.3,
    priority: 'High',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Reflective white elastomeric cool roof on residential building',
    fallbackGradient: 'from-amber-600 to-orange-800',
    rationale: 'High solar absorption across dense corrugated and concrete roof surfaces drives predicted surface temperatures toward 49.5°C.',
    actions: [
      'Apply high-reflectance elastomeric white coatings (Solar Reflectance Index SRI > 80)',
      'Distribute cool roof coating kits to informal and low-income residential settlements',
      'Mandate minimum solar reflectance thresholds in local building by-laws'
    ],
    expectedBenefits: [
      'Lowers rooftop surface skin temperatures by up to 10–18°C during peak sunlight',
      'Mitigates dangerous indoor thermal discomfort in non-air-conditioned homes',
      'Curbs nighttime thermal re-radiation into surrounding neighborhood alleys'
    ]
  },
  {
    id: 'mb-04',
    city: 'Mumbai',
    title: 'Reflective Roofs for Industrial Buildings',
    category: 'Cooler Built Environments',
    localContext: 'Sampled Industrial & Warehousing Estate',
    lat: 19.1171,
    lng: 73.1143,
    predicted_lst: 47.53,
    ndvi: 0.2613,
    ndbi: 0.1560,
    ndwi: -0.3748,
    heat_level: 'High',
    priority_score: 70.8,
    priority: 'High',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'High-albedo reflective metal industrial warehouse roofing',
    fallbackGradient: 'from-slate-700 to-zinc-900',
    rationale: 'Elevated built-up index (NDBI 0.156) across vast metallic roof expanses creates large-scale thermal hotspots affecting surrounding workers.',
    actions: [
      'Retrofit industrial metal deck roofs with cool thermal barrier reflective paint',
      'Integrate rooftop solar photovoltaic arrays to shade underlying industrial roofs',
      'Install ridge ventilators and passive solar exhaust cowls in warehouse ceilings'
    ],
    expectedBenefits: [
      'Substantially cuts industrial workplace thermal stress and heat exhaustion incidents',
      'Lowers industrial electricity demand for mechanical ventilation fans',
      'Reduces the total thermal footprint contributed by manufacturing clusters'
    ]
  },
  {
    id: 'mb-05',
    city: 'Mumbai',
    title: 'Shaded Pedestrian Pathways',
    category: 'Cooler Built Environments',
    localContext: 'Sampled Transit Hub & Pedestrian Concourse',
    lat: 19.0629,
    lng: 72.8795,
    predicted_lst: 40.25,
    ndvi: 0.1813,
    ndbi: 0.1115,
    ndwi: -0.2588,
    heat_level: 'Moderate',
    priority_score: 58.3,
    priority: 'Medium',
    image: 'https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Covered and tree-canopied pedestrian sidewalk along city avenue',
    fallbackGradient: 'from-emerald-800 to-teal-950',
    rationale: 'Moderate surface heat (40.25°C) combined with high pedestrian footfall makes continuous shade essential to protect transit commuters.',
    actions: [
      'Install tensile fabric shade sails and pergolas across busy rail-station pedestrian approaches',
      'Plant fast-growing vegetative climber trellises along sidewalk fences',
      'Replace unshaded concrete slabs with light-toned permeable walking pavers'
    ],
    expectedBenefits: [
      'Significantly lowers Mean Radiant Temperature (MRT) experienced by pedestrians',
      'Encourages active transit and last-mile walking during hot daytime hours',
      'Reduces heat vulnerability for children, elderly pedestrians, and street vendors'
    ]
  },
  {
    id: 'mb-06',
    city: 'Mumbai',
    title: 'Urban Wetlands and Waterbody Restoration',
    category: 'Blue-Green Infrastructure',
    localContext: 'Sampled Coastal Estuary & Creek Interface',
    lat: 19.1314,
    lng: 73.0627,
    predicted_lst: 40.21,
    ndvi: 0.3225,
    ndbi: -0.0180,
    ndwi: -0.3865,
    heat_level: 'Moderate',
    priority_score: 48.3,
    priority: 'Medium',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Restored urban wetland margin with natural aquatic vegetation',
    fallbackGradient: 'from-sky-700 to-cyan-900',
    rationale: 'Moisture deficit in degraded tidal wetlands impairs natural evaporative cooling; restoring tidal flushing re-establishes a localized cooling buffer.',
    actions: [
      'Remove debris and unblock natural tidal inlets connecting to urban creeks',
      'Replant indigenous mangrove species (Avicennia marina, Rhizophora) along fringes',
      'Demarcate statutory non-encroachment wetland ecological buffer boundaries'
    ],
    expectedBenefits: [
      'Restores regional moisture buffering and evaporative cooling across coastal wards',
      'Provides vital flood retention capacity during extreme monsoon high-tide storms',
      'Protects critical estuarine wildlife habitats and coastal fish nurseries'
    ]
  },
  {
    id: 'mb-07',
    city: 'Mumbai',
    title: 'Permeable Surfaces for Stormwater Infiltration',
    category: 'Blue-Green Infrastructure',
    localContext: 'Sampled Municipal Parking & Public Ground',
    lat: 18.9282,
    lng: 73.0094,
    predicted_lst: 40.67,
    ndvi: 0.1821,
    ndbi: 0.1046,
    ndwi: -0.2665,
    heat_level: 'Moderate',
    priority_score: 59.3,
    priority: 'Medium',
    image: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Permeable interlocking concrete pavement with grass infiltration joints',
    fallbackGradient: 'from-teal-700 to-emerald-950',
    rationale: 'Impervious paved surfaces store daytime heat and prevent subsurface infiltration; replacing them with permeable pavers reduces surface thermal mass.',
    actions: [
      'Replace monolithic asphalt surface parking lots with porous grass-concrete pavers',
      'Incorporate aggregate sub-base reservoirs designed to store storm runoff',
      'Integrate bioswale edges to capture surface overflow from adjoining streets'
    ],
    expectedBenefits: [
      'Lowers surface daytime heat capacity and accelerates nighttime radiative cooling',
      'Facilitates natural stormwater percolation into the coastal water table',
      'Decreases neighborhood puddle formation and standing surface water hazards'
    ]
  },
  {
    id: 'mb-08',
    city: 'Mumbai',
    title: 'Bioswales and Rain Gardens',
    category: 'Blue-Green Infrastructure',
    localContext: 'Sampled Roadway Drainage Verge',
    lat: 19.0669,
    lng: 73.0923,
    predicted_lst: 42.57,
    ndvi: 0.1574,
    ndbi: -0.0072,
    ndwi: -0.2294,
    heat_level: 'High',
    priority_score: 57.2,
    priority: 'Medium',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Vegetated urban bioswale filtering street stormwater runoff',
    fallbackGradient: 'from-blue-700 to-teal-900',
    rationale: 'High surface heat combined with low roadside vegetation calls for bioretention swales that simultaneously manage stormwater and cool road verges.',
    actions: [
      'Excavate roadside linear bioswales with engineered sandy soil-compost filter layers',
      'Plant native moisture-tolerant grasses and shrubs (Vetiver, Lemongrass, Canna)',
      'Install curb cutouts to direct street gutter runoff into vegetated swale cells'
    ],
    expectedBenefits: [
      'Recharges shallow groundwater reserves while maintaining localized soil humidity',
      'Traps sediment, heavy metals, and hydrocarbons before runoff enters coastal creeks',
      'Substitutes concrete gutters with living green linear microclimate buffers'
    ]
  },
  {
    id: 'mb-09',
    city: 'Mumbai',
    title: 'Targeted Vegetation Restoration in Low-Green-Cover Areas',
    category: 'Urban Planning & Conservation',
    localContext: 'Sampled Dense Settlement Margin',
    lat: 19.0699,
    lng: 73.1071,
    predicted_lst: 45.13,
    ndvi: 0.2019,
    ndbi: 0.0248,
    ndwi: -0.2912,
    heat_level: 'High',
    priority_score: 64.8,
    priority: 'High',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Targeted soil remediation and native tree planting on urban land',
    fallbackGradient: 'from-emerald-700 to-lime-900',
    rationale: 'Elevated temperature (45.13°C) and moderate vegetation cover indicate opportunities for densification of green canopy to suppress microclimate creep.',
    actions: [
      'Conduct neighborhood micro-tree inventory to identify unplanted verge patches',
      'Deploy Miyawaki micro-forest planting methods in vacant pocket plots',
      'Distribute free native saplings to residential societies and neighborhood welfare groups'
    ],
    expectedBenefits: [
      'Rapidly establishes dense multi-layered canopy within 2–3 years',
      'Creates localized cool microclimates in neighborhoods lacking large public parks',
      'Strengthens civic community stewardship of urban green infrastructure'
    ]
  },
  {
    id: 'mb-10',
    city: 'Mumbai',
    title: 'Protect Existing Tree Canopy and Natural Reserves',
    category: 'Urban Planning & Conservation',
    localContext: 'Sampled Ecological Buffer Zone (Sanjay Gandhi National Park Margin)',
    lat: 19.0835,
    lng: 72.8987,
    predicted_lst: 34.74,
    ndvi: 0.4468,
    ndbi: -0.1311,
    ndwi: -0.4444,
    heat_level: 'Low',
    priority_score: 28.7,
    priority: 'Low',
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Dense mature natural tree canopy and protected urban forest',
    fallbackGradient: 'from-green-800 to-emerald-950',
    rationale: 'Healthy baseline vegetation (NDVI 0.447) maintains low surface temperature (<35°C), acting as a vital metropolitan cooling shield that must be safeguarded.',
    actions: [
      'Enforce zero-tree-loss zoning ordinances on designated forest and mangrove buffer parcels',
      'Deploy multi-spectral satellite monitoring to detect unauthorized canopy encroachment',
      'Implement active forest fire prevention breaks and invasive weed eradication'
    ],
    expectedBenefits: [
      'Preserves the critical natural cooling buffer that mitigates heat across Mumbai',
      'Protects regional biodiversity, watershed stability, and natural carbon sinks',
      'Prevents conversion of low-temperature natural terrain into heat-absorbing built land'
    ]
  },

  // ==========================================
  // PUNE — 10 DISTINCT RECOMMENDATIONS
  // ==========================================
  {
    id: 'pn-01',
    city: 'Pune',
    title: 'Green Corridors Along Major Roads',
    category: 'Urban Greenery',
    localContext: 'Sampled Expressway & Ring Road Radial',
    lat: 18.7536,
    lng: 73.7871,
    predicted_lst: 52.23,
    ndvi: 0.0154,
    ndbi: 0.1233,
    ndwi: -0.0871,
    heat_level: 'High',
    priority_score: 79.9,
    priority: 'Very High',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Green tree-lined linear urban corridor along major highway',
    fallbackGradient: 'from-emerald-700 to-green-950',
    rationale: 'Extreme LST (52.23°C) combined with a nearly complete vegetation deficit (NDVI 0.015) demands continuous multi-row roadside forestry.',
    actions: [
      'Develop three-tier vegetative corridors (grass, flowering shrubs, canopy trees) on highway margins',
      'Select robust regional drought-tolerant species (Gulmohar, Tamarind, Shisham)',
      'Install drip irrigation sourced from treated secondary wastewater'
    ],
    expectedBenefits: [
      'Interrupts linear urban heat plumes along heavily trafficked vehicular corridors',
      'Provides solar shading over extensive multi-lane asphalt road surfaces',
      'Connects fragmented municipal wildlife and pollinator habitat patches'
    ]
  },
  {
    id: 'pn-02',
    city: 'Pune',
    title: 'Urban Park Development in Rapid Growth Sectors',
    category: 'Urban Greenery',
    localContext: 'Sampled Developing Suburban Sector',
    lat: 18.5919,
    lng: 73.7793,
    predicted_lst: 37.92,
    ndvi: 0.0724,
    ndbi: 0.0262,
    ndwi: -0.1312,
    heat_level: 'Moderate',
    priority_score: 49.5,
    priority: 'Medium',
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Spacious urban park with manicured lawns, walking trails, and canopy trees',
    fallbackGradient: 'from-green-700 to-emerald-900',
    rationale: 'Moderate surface heat (37.92°C) with very low vegetation (NDVI 0.072) highlights an ideal early-planning window before dense construction hardens the landscape.',
    actions: [
      'Acquire and preserve reserved civic amenity plots for municipal public botanical parks',
      'Incorporate water-saving xeriscape principles with native Deccan flora',
      'Design public walking circuits, outdoor fitness zones, and children play areas'
    ],
    expectedBenefits: [
      'Establishes an enduring localized urban cool island serving thousands of residents',
      'Fosters neighborhood community health and outdoor physical activity',
      'Prevents new suburban subdivisions from becoming unmitigated thermal hotspots'
    ]
  },
  {
    id: 'pn-03',
    city: 'Pune',
    title: 'High-Albedo, Permeable Pavements for Public Plazas',
    category: 'Cooler Built Environments',
    localContext: 'Sampled Commercial Plaza & Pedestrian Zone',
    lat: 18.5105,
    lng: 73.6424,
    predicted_lst: 50.77,
    ndvi: 0.2514,
    ndbi: 0.2140,
    ndwi: -0.3481,
    heat_level: 'High',
    priority_score: 78.1,
    priority: 'Very High',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Light-colored permeable concrete block pavement in public square',
    fallbackGradient: 'from-amber-600 to-stone-800',
    rationale: 'High built-up density (NDBI 0.214) and peak LST (>50°C) require replacing dark heat-trapping paving with light-toned reflective materials.',
    actions: [
      'Install light-colored concrete pavers with solar reflectance index (SRI) > 45',
      'Utilize permeable interlocking gravel joint designs for maximum rainwater infiltration',
      'Establish shade tree tree-wells every 8 meters within paved pedestrian plazas'
    ],
    expectedBenefits: [
      'Reduces pavement surface temperature by 8–14°C compared to dark asphalt',
      'Significantly lowers night-time heat reradiation in commercial and market areas',
      'Reduces stormwater runoff volume and recharges localized Deccan aquifers'
    ]
  },
  {
    id: 'pn-04',
    city: 'Pune',
    title: 'Vertical Greenery on Suitable Building Walls',
    category: 'Urban Greenery',
    localContext: 'Sampled Commercial & High-Density Mixed-Use Corridor',
    lat: 18.3666,
    lng: 73.6673,
    predicted_lst: 40.80,
    ndvi: 0.3236,
    ndbi: 0.1385,
    ndwi: -0.4316,
    heat_level: 'Moderate',
    priority_score: 58.7,
    priority: 'Medium',
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Modern building facade covered in vertical living green wall panels',
    fallbackGradient: 'from-emerald-800 to-teal-950',
    rationale: 'High built-up intensity (NDBI 0.139) with limited footprint for wide canopy trees makes vertical walls prime surfaces for thermal insulation.',
    actions: [
      'Install modular modular living green facade systems on windowless west-facing walls',
      'Integrate automated low-volume drip irrigation using harvested rainwater',
      'Plant hardy foliage varieties (Hedera, Philodendron, Ficus pumila)'
    ],
    expectedBenefits: [
      'Directly shades exterior walls, cutting wall surface temperatures by up to 12°C',
      'Dampens street-canyon reverberation and absorbs urban traffic noise',
      'Supplies vertical green aesthetic improvements in space-constrained urban settings'
    ]
  },
  {
    id: 'pn-05',
    city: 'Pune',
    title: 'Shaded Bus Stops and Public Transit Shelters',
    category: 'Cooler Built Environments',
    localContext: 'Sampled Public Transit Interchange',
    lat: 18.5290,
    lng: 74.0173,
    predicted_lst: 41.14,
    ndvi: 0.5639,
    ndbi: -0.2016,
    ndwi: -0.5518,
    heat_level: 'High',
    priority_score: 45.0,
    priority: 'Medium',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Modern public transit bus stop shelter with protective shaded roof canopy',
    fallbackGradient: 'from-blue-800 to-indigo-950',
    rationale: 'Thermal threshold (>41°C) along public transit routes causes intense heat stress for thousands of daily bus commuters during afternoon hours.',
    actions: [
      'Replace transparent polycarbonate bus-stop canopies with insulated reflective green roofs',
      'Install solar-powered mini-misting and evaporative cooling nozzles in key terminals',
      'Surround passenger waiting zones with shade-providing evergreen potted ficus trees'
    ],
    expectedBenefits: [
      'Creates protected thermal micro-refuges for vulnerable elderly and commuter populations',
      'Lowers effective commuter heat stress index by several degrees under shelter',
      'Promotes public transportation ridership even during peak summer months'
    ]
  },
  {
    id: 'pn-06',
    city: 'Pune',
    title: 'Rainwater Harvesting and Aquifer Recharge',
    category: 'Blue-Green Infrastructure',
    localContext: 'Sampled Residential Ward with Water Stress',
    lat: 18.5073,
    lng: 73.8585,
    predicted_lst: 40.54,
    ndvi: 0.1709,
    ndbi: 0.0575,
    ndwi: -0.2371,
    heat_level: 'Moderate',
    priority_score: 56.4,
    priority: 'Medium',
    image: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Rainwater harvesting collection cistern and recharge filtration structure',
    fallbackGradient: 'from-sky-700 to-blue-900',
    rationale: 'Seasonal moisture deficit on the Deccan Plateau requires harvesting monsoon precipitation to sustain urban greenery and soil humidity through summer.',
    actions: [
      'Enforce rooftop rainwater harvesting filters and recharge pits in housing societies',
      'Build localized percolation wells in municipal parks to capture overland runoff',
      'Use stored rainwater to irrigate neighborhood tree canopies and green corridors'
    ],
    expectedBenefits: [
      'Replenishes declining groundwater aquifers across central Pune districts',
      'Sustains urban soil moisture which supports ongoing natural evapotranspiration',
      'Relieves pressure on external municipal water supply pipelines during dry seasons'
    ]
  },
  {
    id: 'pn-07',
    city: 'Pune',
    title: 'Blue-Green Corridors Along River Margins',
    category: 'Blue-Green Infrastructure',
    localContext: 'Sampled Riparian Zone (Mula-Mutha River Margin)',
    lat: 18.6509,
    lng: 73.8187,
    predicted_lst: 40.35,
    ndvi: 0.2615,
    ndbi: -0.0063,
    ndwi: -0.2748,
    heat_level: 'Moderate',
    priority_score: 49.5,
    priority: 'Medium',
    image: 'https://images.unsplash.com/photo-1498084393753-b411b2d26b34?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Blue-green waterfront linear park along urban riverbank',
    fallbackGradient: 'from-cyan-800 to-emerald-950',
    rationale: 'Riverside corridors provide natural ventilation conduits; continuous vegetation along banks channels cool breezes into surrounding dense wards.',
    actions: [
      'Construct continuous riparian greenways with pedestrian walkways and cycling paths',
      'Plant indigenous riparian vegetation (Jamun, Bamboo, Arjun) to stabilize riverbanks',
      'Eliminate untreated wastewater discharges to restore aquatic ecological health'
    ],
    expectedBenefits: [
      'Amplifies cool river valley breeze penetration into adjoining urban neighborhoods',
      'Reduces erosion along riverbanks during monsoon peak discharge events',
      'Creates regional linear recreational greenways for thousands of city residents'
    ]
  },
  {
    id: 'pn-08',
    city: 'Pune',
    title: 'Increase Vegetation Around Schools and Hospitals',
    category: 'Urban Planning & Conservation',
    localContext: 'Sampled Institutional Campus Zone',
    lat: 18.5360,
    lng: 73.8320,
    predicted_lst: 39.80,
    ndvi: 0.2450,
    ndbi: 0.0410,
    ndwi: -0.2850,
    heat_level: 'Moderate',
    priority_score: 52.8,
    priority: 'Medium',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'School campus courtyard sheltered by shade trees and greenery',
    fallbackGradient: 'from-teal-700 to-green-900',
    rationale: 'Children and healthcare patients are acutely vulnerable to thermal distress; campus greening directly creates protective microclimates.',
    actions: [
      'Plant broad-canopy shade trees around school playgrounds and hospital courtyards',
      'Install green vegetative acoustic-thermal buffers along institutional road perimeters',
      'Replace paved schoolyards with soft vegetative lawn turf and woodchip surfaces'
    ],
    expectedBenefits: [
      'Lowers playground thermal stress, enabling safer outdoor children activity',
      'Provides peaceful, cooler healing environments for hospital recovery wards',
      'Improves campus air quality by trapping roadside dust and diesel emissions'
    ]
  },
  {
    id: 'pn-09',
    city: 'Pune',
    title: 'Green Buffers Around Industrial Areas',
    category: 'Urban Planning & Conservation',
    localContext: 'Sampled Industrial MIDC Manufacturing Cluster',
    lat: 18.6320,
    lng: 74.0192,
    predicted_lst: 41.60,
    ndvi: 0.1699,
    ndbi: 0.2325,
    ndwi: -0.2350,
    heat_level: 'High',
    priority_score: 67.4,
    priority: 'High',
    image: 'https://images.unsplash.com/photo-1516214104703-d870798883c5?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Dense green forest buffer strip bordering an industrial district',
    fallbackGradient: 'from-amber-800 to-emerald-950',
    rationale: 'Very high built-up index (NDBI 0.233) and industrial heat generation require a dense forest belt to shield adjacent residential communities.',
    actions: [
      'Mandate 30-meter dense vegetative buffer zones along industrial zone perimeters',
      'Plant pollution-tolerant indigenous trees (Cassia, Subabul, Conocarpus, Neem)',
      'Construct earth berms with integrated vegetation to block radiated thermal energy'
    ],
    expectedBenefits: [
      'Traps industrial waste heat and airborne dust before drifting into residential areas',
      'Creates a vital visual and acoustic barrier between heavy manufacturing and homes',
      'Dampens peak summer temperatures across transition zones between industrial and civic wards'
    ]
  },
  {
    id: 'pn-10',
    city: 'Pune',
    title: 'Reduce Excessive Paved Surfaces in Public Spaces',
    category: 'Urban Planning & Conservation',
    localContext: 'Sampled Municipal Civic Center & Open Ground',
    lat: 18.6463,
    lng: 73.9419,
    predicted_lst: 34.88,
    ndvi: 0.6465,
    ndbi: -0.4299,
    ndwi: -0.5155,
    heat_level: 'Low',
    priority_score: 28.9,
    priority: 'Low',
    image: 'https://images.unsplash.com/photo-1527525443983-6e60c75fff46?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'De-paved urban public plaza restored with grass and permeable surfaces',
    fallbackGradient: 'from-emerald-700 to-teal-900',
    rationale: 'Low surface temperature (<35°C) and robust greenery (NDVI 0.647) illustrate the protective benefit of unpaved land, justifying ongoing de-paving policies.',
    actions: [
      'Audit public plazas to un-pave and remove redundant concrete slabs',
      'Replace hard surfaces with permeable mulch, decomposed granite, and native groundcover',
      'Implement strict municipal limits on maximum impervious surface ratios for new developments'
    ],
    expectedBenefits: [
      'Protects existing low-temperature thermal sanctuaries from gradual encroachment',
      'Maximizes groundwater retention and moisture storage in urban soils',
      'Sets a sustainable precedent for pedestrian-friendly, ecologically restored public squares'
    ]
  }
];
