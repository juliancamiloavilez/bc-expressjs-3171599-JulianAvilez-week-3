export interface ArcadeMachine {
  id: number;
  name: string;
  game: string;
  tokensRequired: number;
  status: "available" | "maintenance";
  createdAt: string;
}