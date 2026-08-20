export const demoUser = {
  id: 'u1',
  name: 'Alex Walker',
  email: 'alex@example.com',
  type: 'Device Owner',
  stats: {
    activeCases: 1,
    devicesRepaired: 2,
    componentsRecovered: 4,
    estimatedValueRecovered: 5300,
  }
};

export const demoCases = [
  {
    id: 'E2B-DEV-837291',
    device: {
      brand: 'Dell',
      model: 'Latitude 5490',
      type: 'Laptop',
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=400',
    },
    symptoms: ["Laptop doesn't turn on", "No charging light visible"],
    status: 'AI Assessment', // AI Assessment -> Technician Testing -> Repair Decision -> Recovered
    lastUpdate: '2 hours ago',
    progress: 25,
    aiAssessment: [
      { cause: 'Power / Charging System', probability: 72, color: 'bg-amber-500' },
      { cause: 'Battery', probability: 18, color: 'bg-emerald-500' },
      { cause: 'Motherboard', probability: 8, color: 'bg-critical' },
      { cause: 'Other', probability: 2, color: 'bg-slate-400' },
    ],
    nextBestTest: {
      id: 'test-1',
      name: 'Check charger output',
      explanation: 'This test provides the most useful information for narrowing down the possible fault.',
    },
    repair: {
      cost: 1200,
      refurbishedValue: 5000,
      recommendation: 'Repair recommended'
    },
    components: [
      { id: 'E2B-CMP-001', name: '8GB DDR4 RAM', health: 96, value: 900, condition: 'Passed' },
      { id: 'E2B-CMP-002', name: '256GB NVMe SSD', health: 91, value: 1200, condition: 'Passed' },
      { id: 'E2B-CMP-003', name: '14" FHD Display', health: 100, value: 1800, condition: 'Working' },
      { id: 'E2B-CMP-004', name: 'Keyboard Assembly', health: 90, value: 300, condition: 'Working' },
      { id: 'E2B-CMP-005', name: 'Battery (42Wh)', health: 30, value: 0, condition: 'Poor condition - Not recommended for reuse' },
    ]
  }
];
