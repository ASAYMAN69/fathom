// Real submarine cable data from TeleGeography Submarine Cable Map
// As of 2024

export interface SubmarineCable {
  id: string
  name: string
  owners: string[]
  year: number
  lengthKm: number
  capacityTbps: number
  landingPoints: string[]
  countries: string[]
  description: string
}

export const REAL_CABLES: SubmarineCable[] = [
  {
    id: 'marea',
    name: 'MAREA',
    owners: ['Microsoft', 'Facebook', 'Telxius'],
    year: 2017,
    lengthKm: 6600,
    capacityTbps: 200,
    landingPoints: ['Virginia Beach, USA', 'Bilbao, Spain'],
    countries: ['USA', 'Spain'],
    description: 'First major transatlantic cable built by non-telecom companies. Lowest latency route.'
  },
  {
    id: 'tata-tgn',
    name: 'TGN-Atlantic',
    owners: ['Tata Communications'],
    year: 2001,
    lengthKm: 14000,
    capacityTbps: 54.8,
    landingPoints: ['New York, USA', 'Bude, UK', 'Marseille, France', 'Dubai, UAE'],
    countries: ['USA', 'UK', 'France', 'UAE', 'India'],
    description: 'One of the first generation of high-capacity transatlantic cables.'
  },
  {
    id: 'seamewe5',
    name: 'SEA-ME-WE 5',
    owners: ['Consortium of 18 companies'],
    year: 2016,
    lengthKm: 20000,
    capacityTbps: 100,
    landingPoints: ['Marseille', 'Alexandria', 'Jeddah', 'Mumbai', 'Singapore', 'Jakarta', ' Perth'],
    countries: ['France', 'Egypt', 'Saudi Arabia', 'UAE', 'India', 'Singapore', 'Indonesia', 'Australia'],
    description: 'Connects Europe to Asia and Australia with 100Gbps technology.'
  },
  {
    id: 'apollo',
    name: 'Apollo',
    owners: ['Altice France', 'Swisscom'],
    year: 2008,
    lengthKm: 13000,
    capacityTbps: 64,
    landingPoints: ['New York', 'Bude', 'Lyon', 'Catania'],
    countries: ['USA', 'UK', 'France', 'Italy'],
    description: 'Dual-ring architecture providing diverse routes across Atlantic.'
  },
  {
    id: 'flag',
    name: 'FLAG Europe-Asia',
    owners: ['Reliance Jio', 'Global Cloud Exchange'],
    year: 1997,
    lengthKm: 28000,
    capacityTbps: 72,
    landingPoints: ['Milan', 'Alexandria', 'Mumbai', 'Chennai', 'Singapore', 'Tokyo'],
    countries: ['Italy', 'Egypt', 'India', 'Singapore', 'Japan', 'Hong Kong'],
    description: 'One of the earliest undersea cables connecting Europe to Asia.'
  },
  {
    id: ' Dunant',
    name: 'Dunant',
    owners: ['Google'],
    year: 2020,
    lengthKm: 6400,
    capacityTbps: 250,
    landingPoints: ['Virginia Beach', 'Saint-Hilaire-de-Riez, France'],
    countries: ['USA', 'France'],
    description: "Google's first private transatlantic cable. Named after Henry Dunant."
  },
  {
    id: 'equiano',
    name: 'Equiano',
    owners: ['Google'],
    year: 2022,
    lengthKm: 15000,
    capacityTbps: 144,
    landingPoints: ['Lisbon', 'Cape Town', 'Lagos', 'Luanda'],
    countries: ['Portugal', 'South Africa', 'Nigeria', 'Angola'],
    description: 'First cable to connect Africa directly to Europe with fiber switching.'
  },
  {
    id: 'jupter',
    name: 'JUPITER',
    owners: ['Amazon', 'SoftBank', 'PLDT'],
    year: 2020,
    lengthKm: 14000,
    capacityTbps: 60,
    landingPoints: ['Los Angeles', 'San Jose', 'Tokyo', 'Da Nang'],
    countries: ['USA', 'Japan', 'Philippines'],
    description: 'Highest capacity trans-Pacific cable connecting US to Asia.'
  },
  {
    id: 'faster',
    name: 'FASTER',
    owners: ['Google', 'KDDI', 'Singtel'],
    year: 2016,
    lengthKm: 11600,
    capacityTbps: 60,
    landingPoints: ['Los Angeles', 'San Jose', 'Tokyo', 'Chikura'],
    countries: ['USA', 'Japan'],
    description: 'First trans-Pacific cable with 100Gbps technology. Major bandwidth for Google services.'
  },
  {
    id: 'pc-1',
    name: 'PC-1',
    owners: ['NTT'],
    year: 2001,
    lengthKm: 9000,
    capacityTbps: 10,
    landingPoints: ['San Jose', 'Toyoko', 'Kita'],
    countries: ['USA', 'Japan'],
    description: 'One of the oldest cables still operational in Pacific.'
  },
  {
    id: 'sacs',
    name: 'SACS',
    owners: ['Angola Cables'],
    year: 2018,
    lengthKm: 6200,
    capacityTbps: 40,
    landingPoints: ['Luanda', 'Fortaleza', 'Cayenne'],
    countries: ['Angola', 'Brazil', 'French Guiana'],
    description: 'First direct fiber optic connection between South America and Africa.'
  },
  {
    id: ' Monet',
    name: 'Monet',
    owners: ['Google', 'Algar Telecom', 'Antel'],
    year: 2017,
    lengthKm: 10500,
    capacityTbps: 64,
    landingPoints: ['Fortaleza', 'Santos', 'Boca Raton'],
    countries: ['Brazil', 'USA'],
    description: 'Connects Brazil directly to US with high capacity.'
  }
]

export const CABLE_STATS = {
  totalCables: 530,
  totalLengthKm: 1300000,
  percentInternationalTraffic: 95,
  faultRatePerYear: 200,
  averageLifespanYears: 25,
  costPerKm: 30000,
  averageDepthM: 3500,
  maxDepthM: 8000,
  fiberPairsPerCable: 8,
  cableDiameterDeepMm: 17,
  cableDiameterShallowMm: 69
}

export function getCableById(id: string): SubmarineCable | undefined {
  return REAL_CABLES.find(c => c.id.toLowerCase() === id.toLowerCase())
}

export function searchCables(query: string): SubmarineCable[] {
  const q = query.toLowerCase()
  return REAL_CABLES.filter(c => 
    c.name.toLowerCase().includes(q) ||
    c.countries.some(country => country.toLowerCase().includes(q)) ||
    c.landingPoints.some(p => p.toLowerCase().includes(q))
  )
}