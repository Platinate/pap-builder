export interface IPerkDefinition {
  name: string;
  cost: number;
  description: string;
  variableCost?: boolean;
}

export interface IPerk extends IPerkDefinition {
  notes?: string;
}

export default IPerk;
