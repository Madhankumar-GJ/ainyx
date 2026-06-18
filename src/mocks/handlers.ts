import { http, HttpResponse } from 'msw';

const mockApps = [
  { id: 'app-1', name: 'Ainyx Core Gateway' },
  { id: 'app-2', name: 'Ainyx Auth & Payment Worker' },
];

const mockGraphs: Record<string, { nodes: any[]; edges: any[] }> = {
  'app-1': {
    nodes: [
      { 
        id: 'n1', 
        type: 'cloudNode', // Crucial: targets our custom component template
        position: { x: -200, y: 80 }, 
        data: { 
          name: 'PostgreSQL DB', 
          icon: 'database',
          cpu: 45, 
          memory: 62, 
          disk: 28, 
          region: 'us-east-1', 
          price: '0.03',
          value: 45 
        } 
      },
      { 
        id: 'n2', 
        type: 'cloudNode', 
        position: { x: 350, y: 150 }, 
        data: { 
          name: 'Redis Cache', 
          icon: 'redis',
          cpu: 12, 
          memory: 85, 
          disk: 5, 
          region: 'us-west-2', 
          price: '0.01',
          value: 12 
        } 
      },
      { 
        id: 'n3', 
        type: 'cloudNode', 
        position: { x: -100, y: 420 }, 
        data: { 
          name: 'MongoDB Cluster', 
          icon: 'mongodb',
          cpu: 78, 
          memory: 55, 
          disk: 64, 
          region: 'ap-south-1', 
          price: '0.05',
          value: 78 
        } 
      },
      
    ],
    edges: [
      { id: 'e1-2', source: 'n1', target: 'n2', animated: true },
      { id: 'e1-3', source: 'n1', target: 'n3', animated: true },
    ],
  },
  'app-2': {
    nodes: [
      { 
        id: 'n4', 
        type: 'cloudNode', 
        position: { x: 200, y: 150 }, 
        data: { 
          name: 'GitHub Webhook Sync', 
          icon: 'github',
          cpu: 5, 
          memory: 14, 
          disk: 0, 
          region: 'eu-west-1', 
          price: '0.00',
          value: 5 
        } 
      },
    ],
    edges: [],
  }
};

export const handlers = [
  http.get('/api/apps', () => HttpResponse.json(mockApps)),
  http.get('/api/apps/:appId/graph', ({ params }) => {
    const { appId } = params;
    return HttpResponse.json(mockGraphs[appId as string] || { nodes: [], edges: [] });
  }),
];