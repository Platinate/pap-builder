export type PowerSource = "tech" | "magic" | "innate";

declare interface IPower {
  name: string;
  source: PowerSource;
  cost: number;
  rank: number;
  description: string;
  scalabe: boolean;
}

export default IPower;
