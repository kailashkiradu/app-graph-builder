import type { App, GraphData, CustomNodeData, GraphNode } from '../types/graph';

// Simulated delay helper
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Flag to simulate API errors globally
let errorSimulated = false;

export const toggleErrorSimulation = (simulate: boolean) => {
  errorSimulated = simulate;
};

export const isErrorSimulated = () => errorSimulated;

// In-memory mock database of apps
const mockApps: App[] = [
  {
    id: 'supertokens-golang',
    name: 'supertokens-golang',
    description: 'Go-based authentication service container',
    category: 'Backend Services',
  },
  {
    id: 'supertokens-java',
    name: 'supertokens-java',
    description: 'Java enterprise OAuth provider',
    category: 'Auth Services',
  },
  {
    id: 'supertokens-python',
    name: 'supertokens-python',
    description: 'Python FastAPI integration controller',
    category: 'API Gateways',
  },
  {
    id: 'supertokens-ruby',
    name: 'supertokens-ruby',
    description: 'Ruby on Rails authentication server',
    category: 'Legacy Services',
  },
  {
    id: 'supertokens-go',
    name: 'supertokens-go',
    description: 'Microservice auth endpoint',
    category: 'Core Microservices',
  },
];

// In-memory mock database of graphs
const mockGraphs: Record<string, GraphData> = {
  'supertokens-golang': {
    nodes: [
      {
        id: 'auth-api',
        type: 'serviceNode',
        position: { x: 50, y: 150 },
        data: {
          label: 'Auth API',
          status: 'Healthy',
          cpu: 45,
          memory: 0.5,
          disk: 15.0,
          region: 'us-east-1',
          cost: '$0.05/HR',
          provider: 'aws',
          activeResourceTab: 'CPU',
          description: 'Main Go authentication API gateway routing traffic to databases.',
        },
      },
      {
        id: 'postgres',
        type: 'dbNode',
        position: { x: 380, y: 50 },
        data: {
          label: 'Postgres',
          status: 'Success',
          cpu: 2,
          memory: 0.05,
          disk: 10.0,
          region: 'us-east-1',
          cost: '$0.03/HR',
          provider: 'aws',
          activeResourceTab: 'CPU',
          description: 'Primary relational database storing user login credentials.',
        },
      },
      {
        id: 'redis',
        type: 'dbNode',
        position: { x: 380, y: 220 },
        data: {
          label: 'Redis',
          status: 'Error',
          cpu: 2,
          memory: 0.05,
          disk: 10.0,
          region: 'us-east-1',
          cost: '$0.03/HR',
          provider: 'aws',
          activeResourceTab: 'CPU',
          description: 'Redis in-memory store caching active sessions.',
        },
      },
      {
        id: 'mongodb',
        type: 'dbNode',
        position: { x: 380, y: 390 },
        data: {
          label: 'Mongodb',
          status: 'Error',
          cpu: 2,
          memory: 0.05,
          disk: 10.0,
          region: 'us-east-1',
          cost: '$0.03/HR',
          provider: 'aws',
          activeResourceTab: 'CPU',
          description: 'Document database storing session histories and audit logs.',
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'auth-api', target: 'postgres' },
      { id: 'e1-3', source: 'auth-api', target: 'redis' },
      { id: 'e1-4', source: 'auth-api', target: 'mongodb' },
    ],
  },
  'supertokens-java': {
    nodes: [
      {
        id: 'java-gateway',
        type: 'serviceNode',
        position: { x: 80, y: 200 },
        data: {
          label: 'Java Gateway',
          status: 'Healthy',
          cpu: 60,
          memory: 2.0,
          disk: 40.0,
          region: 'us-west-2',
          cost: '$0.12/HR',
          provider: 'gcp',
          activeResourceTab: 'CPU',
          description: 'Spring Boot gateway processing token claims.',
        },
      },
      {
        id: 'oracle-db',
        type: 'dbNode',
        position: { x: 420, y: 100 },
        data: {
          label: 'Oracle DB',
          status: 'Healthy',
          cpu: 15,
          memory: 8.0,
          disk: 500.0,
          region: 'us-west-2',
          cost: '$0.45/HR',
          provider: 'gcp',
          activeResourceTab: 'CPU',
          description: 'Enterprise relational store for credentials.',
        },
      },
      {
        id: 'memcached',
        type: 'dbNode',
        position: { x: 420, y: 300 },
        data: {
          label: 'Memcached',
          status: 'Degraded',
          cpu: 22,
          memory: 4.0,
          disk: 20.0,
          region: 'us-west-2',
          cost: '$0.08/HR',
          provider: 'gcp',
          activeResourceTab: 'CPU',
          description: 'Cache cluster for token storage.',
        },
      },
    ],
    edges: [
      { id: 'java-e1', source: 'java-gateway', target: 'oracle-db' },
      { id: 'java-e2', source: 'java-gateway', target: 'memcached' },
    ],
  },
  'supertokens-python': {
    nodes: [
      {
        id: 'fastapi',
        type: 'serviceNode',
        position: { x: 100, y: 150 },
        data: {
          label: 'FastAPI Portal',
          status: 'Healthy',
          cpu: 30,
          memory: 0.25,
          disk: 10.0,
          region: 'eu-west-1',
          cost: '$0.02/HR',
          provider: 'aws',
          activeResourceTab: 'CPU',
          description: 'Python FastAPI server handling auth routes.',
        },
      },
      {
        id: 'dynamodb',
        type: 'dbNode',
        position: { x: 400, y: 150 },
        data: {
          label: 'DynamoDB',
          status: 'Healthy',
          cpu: 8,
          memory: 0.5,
          disk: 100.0,
          region: 'eu-west-1',
          cost: '$0.05/HR',
          provider: 'aws',
          activeResourceTab: 'CPU',
          description: 'NoSQL key-value data table storing transient sessions.',
        },
      },
    ],
    edges: [{ id: 'py-e1', source: 'fastapi', target: 'dynamodb' }],
  },
  'supertokens-ruby': {
    nodes: [
      {
        id: 'rails-monolith',
        type: 'serviceNode',
        position: { x: 80, y: 180 },
        data: {
          label: 'Rails Server',
          status: 'Healthy',
          cpu: 75,
          memory: 1.5,
          disk: 30.0,
          region: 'us-east-1',
          cost: '$0.09/HR',
          provider: 'aws',
          activeResourceTab: 'CPU',
          description: 'Ruby on Rails application server backend.',
        },
      },
      {
        id: 'sqlite-dev',
        type: 'dbNode',
        position: { x: 400, y: 180 },
        data: {
          label: 'SQLite Dev',
          status: 'Down',
          cpu: 95,
          memory: 0.1,
          disk: 2.0,
          region: 'us-east-1',
          cost: '$0.01/HR',
          provider: 'aws',
          activeResourceTab: 'CPU',
          description: 'Local development file database (overloaded).',
        },
      },
    ],
    edges: [{ id: 'ruby-e1', source: 'rails-monolith', target: 'sqlite-dev' }],
  },
  'supertokens-go': {
    nodes: [
      {
        id: 'go-micro',
        type: 'serviceNode',
        position: { x: 100, y: 150 },
        data: {
          label: 'Go Microservice',
          status: 'Healthy',
          cpu: 18,
          memory: 0.12,
          disk: 5.0,
          region: 'ap-southeast-1',
          cost: '$0.02/HR',
          provider: 'azure',
          activeResourceTab: 'CPU',
          description: 'High efficiency Go microservice controller.',
        },
      },
      {
        id: 'cosmos-db',
        type: 'dbNode',
        position: { x: 400, y: 150 },
        data: {
          label: 'Cosmos DB',
          status: 'Healthy',
          cpu: 4,
          memory: 1.0,
          disk: 50.0,
          region: 'ap-southeast-1',
          cost: '$0.22/HR',
          provider: 'azure',
          activeResourceTab: 'CPU',
          description: 'Azure Cosmos DB globally distributed databases.',
        },
      },
    ],
    edges: [{ id: 'go-e1', source: 'go-micro', target: 'cosmos-db' }],
  },
};

// API Endpoint 1: GET /apps
export const fetchApps = async (): Promise<App[]> => {
  await delay(600);
  if (errorSimulated) {
    throw new Error('Simulated API Error: Failed to fetch applications list.');
  }
  return [...mockApps];
};

// API Endpoint 2: GET /apps/:appId/graph
export const fetchGraph = async (appId: string): Promise<GraphData> => {
  await delay(700);
  if (errorSimulated) {
    throw new Error(`Simulated API Error: Failed to load network topology for "${appId}".`);
  }
  const graph = mockGraphs[appId];
  if (!graph) {
    throw new Error(`App Graph with ID "${appId}" not found.`);
  }
  // Return a deep copy to allow modifications without affecting original immediately,
  // or return the direct reference if we want updates to write in memory.
  // We want modifications to persist during the session, so we serialize/deserialize
  // to prevent accidental direct state mutations without using our API.
  return JSON.parse(JSON.stringify(graph));
};

// Simulated PUT/PATCH to persist updates in memory
export const updateNodeDataInMock = (
  appId: string,
  nodeId: string,
  updatedData: Partial<CustomNodeData>
) => {
  const graph = mockGraphs[appId];
  if (graph) {
    const node = graph.nodes.find((n) => n.id === nodeId);
    if (node) {
      node.data = { ...node.data, ...updatedData };
      return node;
    }
  }
  return null;
};

// Add a node to mock database to make it persistent
export const addNodeToMock = (appId: string, newNode: GraphNode) => {
  const graph = mockGraphs[appId];
  if (graph) {
    graph.nodes.push(newNode);
  }
};

// Remove a node from mock database to make it persistent
export const removeNodeFromMock = (appId: string, nodeId: string) => {
  const graph = mockGraphs[appId];
  if (graph) {
    graph.nodes = graph.nodes.filter((n) => n.id !== nodeId);
    graph.edges = graph.edges.filter((e) => e.source !== nodeId && e.target !== nodeId);
  }
};
