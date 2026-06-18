export type OperatingModel =
  | 'MSO'
  | 'Single-State Chain'
  | 'Independent'
  | 'Medical Only'
  | 'Adult-Use'
  | 'Delivery Only';

export interface Account {
  id: string;
  name: string;
  state: string;
  stateCode: string;
  operatingModel: OperatingModel;
  pbbRate: number;           // % of transactions via Pay by Bank
  monthlyTransactions: number;
  avgTicket: number;         // average transaction value in $
  pbbGrowthMoM: number;      // month-over-month PBB adoption growth in pp
  monthlyRetailSales: number; // total monthly retail sales in $
  pbbTransactions: number;   // # of PBB transactions per month
  pbbVolume: number;         // $ volume via PBB per month
  launchDate: string;        // when PBB was launched (YYYY-MM)
  topFeatures: string[];     // what drives adoption
}

export interface StateStats {
  state: string;
  stateCode: string;
  accountCount: number;
  avgPbbRate: number;
  totalPbbVolume: number;
  totalRetailSales: number;
  pbbPenetration: number; // pbbVolume / totalRetailSales
  topOperatingModel: OperatingModel;
}

export interface ModelStats {
  model: OperatingModel;
  accountCount: number;
  avgPbbRate: number;
  avgTicket: number;
  avgGrowthMoM: number;
  totalPbbVolume: number;
}

export type SortField = keyof Account;
export type SortDir = 'asc' | 'desc';
