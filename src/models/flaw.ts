export interface IFlawDefinition {
  name: string;
  description: string;
  bonusResolve?: number;
}

export interface IFlaw extends IFlawDefinition {
  notes?: string;
}

export default IFlaw;
