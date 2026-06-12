export type NodeStatus = 'Healthy' | 'Degraded' | 'Down' | 'Success' | 'Error';

export type ResourceTab = 'CPU' | 'Memory' | 'Disk' | 'Region';

export interface App {
  id: string;
  name: string;
  description?: string;
  category?: string;
}

export interface CustomNodeData {
  label: string;
  status: NodeStatus;
  cpu: number; // 0 to 100
  memory: number; // in GB
  disk: number; // in GB
  region: string; // Region identifier, e.g., "1" or "us-east-1"
  cost: string; // Cost, e.g., "$0.03/HR"
  provider: 'aws' | 'gcp' | 'azure';
  activeResourceTab: ResourceTab;
  description?: string;
  [key: string]: any;
}

export interface GraphNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: CustomNodeData;
}

export interface GraphData {
  nodes: GraphNode[];
  edges: {
    id: string;
    source: string;
    target: string;
  }[];
}
