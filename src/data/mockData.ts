import { faker } from '@faker-js/faker';
import { ArgoFloat, ArgoProfile, ChatMessage } from '../types/argo';

// Generate mock ARGO floats
export const generateMockFloats = (count: number = 50): ArgoFloat[] => {
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    wmo: faker.number.int({ min: 1900000, max: 7999999 }).toString(),
    latitude: faker.number.float({ min: -80, max: 80, fractionDigits: 4 }),
    longitude: faker.number.float({ min: -180, max: 180, fractionDigits: 4 }),
    status: faker.helpers.arrayElement(['active', 'inactive', 'maintenance']),
    lastUpdate: faker.date.recent({ days: 30 }),
    cycleNumber: faker.number.int({ min: 1, max: 300 }),
    platform: faker.helpers.arrayElement(['APEX', 'NOVA', 'SOLO', 'NAVIS']),
    institution: faker.helpers.arrayElement(['CSIRO', 'NOAA', 'IFREMER', 'JMA', 'INCOIS']),
    hasBGC: faker.datatype.boolean({ probability: 0.3 })
  }));
};

// Generate mock profile data
export const generateMockProfile = (floatId: string): ArgoProfile => {
  const depths = Array.from({ length: 50 }, (_, i) => i * 40); // 0-2000m
  
  return {
    id: faker.string.uuid(),
    floatId,
    cycle: faker.number.int({ min: 1, max: 300 }),
    date: faker.date.recent({ days: 30 }),
    latitude: faker.number.float({ min: -80, max: 80, fractionDigits: 4 }),
    longitude: faker.number.float({ min: -180, max: 180, fractionDigits: 4 }),
    pressures: depths,
    temperatures: depths.map(d => 25 - (d / 100) + faker.number.float({ min: -2, max: 2, fractionDigits: 2 })),
    salinities: depths.map(d => 35 + (d / 1000) + faker.number.float({ min: -0.5, max: 0.5, fractionDigits: 3 })),
    oxygens: depths.map(d => 250 - (d / 10) + faker.number.float({ min: -20, max: 20, fractionDigits: 1 })),
    chlorophylls: depths.slice(0, 20).map(d => Math.max(0, 2 - (d / 50) + faker.number.float({ min: -0.5, max: 0.5, fractionDigits: 2 }))),
    qcFlags: depths.map(() => faker.helpers.arrayElement([1, 1, 1, 1, 2, 3])) // Most good quality
  };
};

export const mockFloats = generateMockFloats();

export const sampleQueries = [
  "Show me all ARGO floats in the Indian Ocean that recorded data in 2023",
  "What's the average temperature profile at 200m depth near Madagascar?",
  "Compare salinity trends between Arabian Sea and Bay of Bengal",
  "Find floats with BGC sensors that detected chlorophyll anomalies",
  "Show me the trajectory of the nearest float to coordinates 15°N, 68°E"
];

export const mockChatHistory: ChatMessage[] = [
  {
    id: '1',
    type: 'assistant',
    content: 'Hello! I\'m your AI assistant for exploring ARGO ocean data. This is a demo version using simulated data. You can ask me about temperature profiles, salinity measurements, BGC data, or any oceanographic questions. Try asking: "Show me floats near the equator" or "What\'s the temperature at 1000m depth?"',
    timestamp: new Date(Date.now() - 300000)
  }
];
