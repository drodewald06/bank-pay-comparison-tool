import { Account, StateStats, ModelStats, OperatingModel } from '../types';

export const accounts: Account[] = [
  // California
  { id: 'ca-01', name: 'Green Leaf Dispensary', state: 'California', stateCode: 'CA', operatingModel: 'Adult-Use', pbbRate: 34.2, monthlyTransactions: 12400, avgTicket: 68, pbbGrowthMoM: 2.1, monthlyRetailSales: 843200, pbbTransactions: 4241, pbbVolume: 288388, launchDate: '2023-09', topFeatures: ['Budtender training', 'Checkout signage', 'Loyalty integration'] },
  { id: 'ca-02', name: 'Pacific Wellness', state: 'California', stateCode: 'CA', operatingModel: 'MSO', pbbRate: 28.7, monthlyTransactions: 18900, avgTicket: 72, pbbGrowthMoM: 1.8, monthlyRetailSales: 1360800, pbbTransactions: 5424, pbbVolume: 390528, launchDate: '2023-06', topFeatures: ['Digital receipt prompt', 'Staff incentives'] },
  { id: 'ca-03', name: 'Solano Collective', state: 'California', stateCode: 'CA', operatingModel: 'Independent', pbbRate: 19.4, monthlyTransactions: 6200, avgTicket: 59, pbbGrowthMoM: 3.2, monthlyRetailSales: 365800, pbbTransactions: 1203, pbbVolume: 70977, launchDate: '2024-01', topFeatures: ['In-store QR codes'] },
  { id: 'ca-04', name: 'Bay Area Cannabis Co.', state: 'California', stateCode: 'CA', operatingModel: 'Single-State Chain', pbbRate: 31.5, monthlyTransactions: 22100, avgTicket: 75, pbbGrowthMoM: 1.5, monthlyRetailSales: 1657500, pbbTransactions: 6962, pbbVolume: 522150, launchDate: '2023-03', topFeatures: ['Loyalty integration', 'Checkout signage', 'Digital receipt prompt'] },
  { id: 'ca-05', name: 'Sunset Herbal', state: 'California', stateCode: 'CA', operatingModel: 'Delivery Only', pbbRate: 41.8, monthlyTransactions: 4100, avgTicket: 88, pbbGrowthMoM: 4.5, monthlyRetailSales: 360800, pbbTransactions: 1714, pbbVolume: 150832, launchDate: '2023-11', topFeatures: ['Default payment option', 'Driver prompt'] },

  // Colorado
  { id: 'co-01', name: 'Mile High Dispensary', state: 'Colorado', stateCode: 'CO', operatingModel: 'Adult-Use', pbbRate: 26.3, monthlyTransactions: 9800, avgTicket: 62, pbbGrowthMoM: 1.9, monthlyRetailSales: 607600, pbbTransactions: 2577, pbbVolume: 159774, launchDate: '2023-07', topFeatures: ['Budtender training', 'Checkout signage'] },
  { id: 'co-02', name: 'Rocky Mountain Relief', state: 'Colorado', stateCode: 'CO', operatingModel: 'MSO', pbbRate: 33.1, monthlyTransactions: 15600, avgTicket: 71, pbbGrowthMoM: 2.3, monthlyRetailSales: 1107600, pbbTransactions: 5164, pbbVolume: 366644, launchDate: '2023-04', topFeatures: ['Staff incentives', 'Loyalty integration', 'Checkout signage'] },
  { id: 'co-03', name: 'Peaks Cannabis', state: 'Colorado', stateCode: 'CO', operatingModel: 'Independent', pbbRate: 14.7, monthlyTransactions: 5400, avgTicket: 55, pbbGrowthMoM: 0.8, monthlyRetailSales: 297000, pbbTransactions: 794, pbbVolume: 43670, launchDate: '2024-02', topFeatures: ['Checkout signage'] },
  { id: 'co-04', name: 'Green Cross Medical', state: 'Colorado', stateCode: 'CO', operatingModel: 'Medical Only', pbbRate: 18.2, monthlyTransactions: 7100, avgTicket: 78, pbbGrowthMoM: 1.4, monthlyRetailSales: 553800, pbbTransactions: 1292, pbbVolume: 100776, launchDate: '2023-10', topFeatures: ['Patient education', 'In-store QR codes'] },

  // Michigan
  { id: 'mi-01', name: 'Great Lakes Greens', state: 'Michigan', stateCode: 'MI', operatingModel: 'Adult-Use', pbbRate: 38.9, monthlyTransactions: 14200, avgTicket: 65, pbbGrowthMoM: 3.8, monthlyRetailSales: 923000, pbbTransactions: 5524, pbbVolume: 359060, launchDate: '2023-05', topFeatures: ['Budtender training', 'Loyalty integration', 'Checkout signage', 'Staff incentives'] },
  { id: 'mi-02', name: 'Motor City Cannabis', state: 'Michigan', stateCode: 'MI', operatingModel: 'Single-State Chain', pbbRate: 29.4, monthlyTransactions: 11800, avgTicket: 61, pbbGrowthMoM: 2.1, monthlyRetailSales: 719800, pbbTransactions: 3469, pbbVolume: 211609, launchDate: '2023-08', topFeatures: ['Digital receipt prompt', 'Checkout signage'] },
  { id: 'mi-03', name: 'Wolverine Wellness', state: 'Michigan', stateCode: 'MI', operatingModel: 'MSO', pbbRate: 35.6, monthlyTransactions: 19400, avgTicket: 69, pbbGrowthMoM: 2.9, monthlyRetailSales: 1338600, pbbTransactions: 6907, pbbVolume: 476583, launchDate: '2023-03', topFeatures: ['Staff incentives', 'Loyalty integration', 'Budtender training'] },
  { id: 'mi-04', name: 'Northern Lights Collective', state: 'Michigan', stateCode: 'MI', operatingModel: 'Independent', pbbRate: 22.1, monthlyTransactions: 4900, avgTicket: 58, pbbGrowthMoM: 1.6, monthlyRetailSales: 284200, pbbTransactions: 1083, pbbVolume: 62814, launchDate: '2024-01', topFeatures: ['In-store QR codes'] },

  // Illinois
  { id: 'il-01', name: 'Midwest Cannabis Co.', state: 'Illinois', stateCode: 'IL', operatingModel: 'MSO', pbbRate: 31.8, monthlyTransactions: 21300, avgTicket: 74, pbbGrowthMoM: 2.4, monthlyRetailSales: 1576200, pbbTransactions: 6773, pbbVolume: 501202, launchDate: '2023-04', topFeatures: ['Loyalty integration', 'Staff incentives', 'Checkout signage'] },
  { id: 'il-02', name: 'Chicago Green', state: 'Illinois', stateCode: 'IL', operatingModel: 'Adult-Use', pbbRate: 24.9, monthlyTransactions: 16700, avgTicket: 70, pbbGrowthMoM: 1.7, monthlyRetailSales: 1169000, pbbTransactions: 4158, pbbVolume: 291060, launchDate: '2023-07', topFeatures: ['Budtender training', 'Digital receipt prompt'] },
  { id: 'il-03', name: 'Prairie State Dispensary', state: 'Illinois', stateCode: 'IL', operatingModel: 'Single-State Chain', pbbRate: 27.3, monthlyTransactions: 13400, avgTicket: 67, pbbGrowthMoM: 2.0, monthlyRetailSales: 897800, pbbTransactions: 3658, pbbVolume: 245086, launchDate: '2023-06', topFeatures: ['Checkout signage', 'Budtender training'] },

  // Nevada
  { id: 'nv-01', name: 'Vegas Green', state: 'Nevada', stateCode: 'NV', operatingModel: 'Adult-Use', pbbRate: 22.7, monthlyTransactions: 24500, avgTicket: 82, pbbGrowthMoM: 1.2, monthlyRetailSales: 2009000, pbbTransactions: 5562, pbbVolume: 456084, launchDate: '2023-09', topFeatures: ['Tourist signage', 'Checkout prompt'] },
  { id: 'nv-02', name: 'Silver State Cannabis', state: 'Nevada', stateCode: 'NV', operatingModel: 'MSO', pbbRate: 29.5, monthlyTransactions: 18200, avgTicket: 79, pbbGrowthMoM: 1.9, monthlyRetailSales: 1437800, pbbTransactions: 5369, pbbVolume: 424151, launchDate: '2023-05', topFeatures: ['Loyalty integration', 'Staff incentives'] },
  { id: 'nv-03', name: 'Desert Bloom', state: 'Nevada', stateCode: 'NV', operatingModel: 'Independent', pbbRate: 16.4, monthlyTransactions: 8900, avgTicket: 76, pbbGrowthMoM: 0.9, monthlyRetailSales: 676400, pbbTransactions: 1460, pbbVolume: 110960, launchDate: '2024-03', topFeatures: ['In-store QR codes'] },

  // Arizona
  { id: 'az-01', name: 'Sonoran Cannabis', state: 'Arizona', stateCode: 'AZ', operatingModel: 'Adult-Use', pbbRate: 30.2, monthlyTransactions: 11600, avgTicket: 66, pbbGrowthMoM: 2.6, monthlyRetailSales: 765600, pbbTransactions: 3503, pbbVolume: 231198, launchDate: '2023-06', topFeatures: ['Budtender training', 'Loyalty integration'] },
  { id: 'az-02', name: 'Desert Sky Dispensary', state: 'Arizona', stateCode: 'AZ', operatingModel: 'MSO', pbbRate: 36.4, monthlyTransactions: 17800, avgTicket: 71, pbbGrowthMoM: 3.1, monthlyRetailSales: 1263800, pbbTransactions: 6479, pbbVolume: 460009, launchDate: '2023-03', topFeatures: ['Staff incentives', 'Checkout signage', 'Budtender training', 'Loyalty integration'] },
  { id: 'az-03', name: 'Cactus Cannabis', state: 'Arizona', stateCode: 'AZ', operatingModel: 'Single-State Chain', pbbRate: 23.8, monthlyTransactions: 9200, avgTicket: 63, pbbGrowthMoM: 1.8, monthlyRetailSales: 579600, pbbTransactions: 2190, pbbVolume: 137970, launchDate: '2023-10', topFeatures: ['Digital receipt prompt'] },

  // Massachusetts
  { id: 'ma-01', name: 'Bay State Botanicals', state: 'Massachusetts', stateCode: 'MA', operatingModel: 'Adult-Use', pbbRate: 32.7, monthlyTransactions: 10900, avgTicket: 73, pbbGrowthMoM: 2.8, monthlyRetailSales: 795700, pbbTransactions: 3564, pbbVolume: 260172, launchDate: '2023-07', topFeatures: ['Budtender training', 'Checkout signage', 'Loyalty integration'] },
  { id: 'ma-02', name: 'New England Cannabis', state: 'Massachusetts', stateCode: 'MA', operatingModel: 'Single-State Chain', pbbRate: 27.9, monthlyTransactions: 14300, avgTicket: 69, pbbGrowthMoM: 2.2, monthlyRetailSales: 986700, pbbTransactions: 3990, pbbVolume: 275310, launchDate: '2023-05', topFeatures: ['Digital receipt prompt', 'Checkout signage'] },
  { id: 'ma-03', name: 'Patriot Dispensary', state: 'Massachusetts', stateCode: 'MA', operatingModel: 'MSO', pbbRate: 34.1, monthlyTransactions: 16200, avgTicket: 76, pbbGrowthMoM: 2.6, monthlyRetailSales: 1231200, pbbTransactions: 5524, pbbVolume: 419824, launchDate: '2023-04', topFeatures: ['Loyalty integration', 'Staff incentives', 'Checkout signage'] },

  // New Jersey
  { id: 'nj-01', name: 'Garden State Cannabis', state: 'New Jersey', stateCode: 'NJ', operatingModel: 'Adult-Use', pbbRate: 29.8, monthlyTransactions: 13700, avgTicket: 71, pbbGrowthMoM: 3.4, monthlyRetailSales: 972700, pbbTransactions: 4083, pbbVolume: 289893, launchDate: '2023-08', topFeatures: ['Budtender training', 'Loyalty integration'] },
  { id: 'nj-02', name: 'Jersey Shore Dispensary', state: 'New Jersey', stateCode: 'NJ', operatingModel: 'MSO', pbbRate: 37.2, monthlyTransactions: 20100, avgTicket: 75, pbbGrowthMoM: 3.8, monthlyRetailSales: 1507500, pbbTransactions: 7477, pbbVolume: 560775, launchDate: '2023-05', topFeatures: ['Staff incentives', 'Loyalty integration', 'Checkout signage', 'Digital receipt prompt'] },
  { id: 'nj-03', name: 'Tri-State Green', state: 'New Jersey', stateCode: 'NJ', operatingModel: 'Single-State Chain', pbbRate: 24.5, monthlyTransactions: 11200, avgTicket: 68, pbbGrowthMoM: 2.1, monthlyRetailSales: 761600, pbbTransactions: 2744, pbbVolume: 186592, launchDate: '2023-09', topFeatures: ['Checkout signage'] },

  // New York
  { id: 'ny-01', name: 'Empire State Cannabis', state: 'New York', stateCode: 'NY', operatingModel: 'Adult-Use', pbbRate: 21.3, monthlyTransactions: 19800, avgTicket: 77, pbbGrowthMoM: 4.2, monthlyRetailSales: 1524600, pbbTransactions: 4217, pbbVolume: 324709, launchDate: '2024-01', topFeatures: ['Budtender training', 'Digital receipt prompt'] },
  { id: 'ny-02', name: 'NYC Cannabis Collective', state: 'New York', stateCode: 'NY', operatingModel: 'MSO', pbbRate: 26.9, monthlyTransactions: 28400, avgTicket: 82, pbbGrowthMoM: 5.1, monthlyRetailSales: 2328800, pbbTransactions: 7640, pbbVolume: 626480, launchDate: '2024-01', topFeatures: ['Loyalty integration', 'Staff incentives'] },
  { id: 'ny-03', name: 'Hudson Valley Herb', state: 'New York', stateCode: 'NY', operatingModel: 'Independent', pbbRate: 15.8, monthlyTransactions: 6800, avgTicket: 64, pbbGrowthMoM: 2.9, monthlyRetailSales: 435200, pbbTransactions: 1074, pbbVolume: 68736, launchDate: '2024-03', topFeatures: ['In-store QR codes'] },

  // Maryland
  { id: 'md-01', name: 'Chesapeake Cannabis', state: 'Maryland', stateCode: 'MD', operatingModel: 'Adult-Use', pbbRate: 33.6, monthlyTransactions: 10400, avgTicket: 69, pbbGrowthMoM: 3.1, monthlyRetailSales: 717600, pbbTransactions: 3494, pbbVolume: 241086, launchDate: '2023-09', topFeatures: ['Budtender training', 'Checkout signage', 'Loyalty integration'] },
  { id: 'md-02', name: 'Old Line State Dispensary', state: 'Maryland', stateCode: 'MD', operatingModel: 'MSO', pbbRate: 39.4, monthlyTransactions: 15700, avgTicket: 74, pbbGrowthMoM: 4.0, monthlyRetailSales: 1161800, pbbTransactions: 6186, pbbVolume: 457764, launchDate: '2023-06', topFeatures: ['Staff incentives', 'Loyalty integration', 'Checkout signage', 'Budtender training'] },
  { id: 'md-03', name: 'Capital Region Cannabis', state: 'Maryland', stateCode: 'MD', operatingModel: 'Single-State Chain', pbbRate: 28.1, monthlyTransactions: 12600, avgTicket: 71, pbbGrowthMoM: 2.5, monthlyRetailSales: 894600, pbbTransactions: 3541, pbbVolume: 251411, launchDate: '2023-08', topFeatures: ['Digital receipt prompt', 'Checkout signage'] },

  // Missouri
  { id: 'mo-01', name: 'Show-Me Cannabis', state: 'Missouri', stateCode: 'MO', operatingModel: 'Adult-Use', pbbRate: 27.4, monthlyTransactions: 9100, avgTicket: 61, pbbGrowthMoM: 3.6, monthlyRetailSales: 555100, pbbTransactions: 2493, pbbVolume: 152073, launchDate: '2023-10', topFeatures: ['Budtender training', 'Checkout signage'] },
  { id: 'mo-02', name: 'Gateway Cannabis', state: 'Missouri', stateCode: 'MO', operatingModel: 'MSO', pbbRate: 31.9, monthlyTransactions: 12400, avgTicket: 65, pbbGrowthMoM: 2.8, monthlyRetailSales: 806000, pbbTransactions: 3956, pbbVolume: 257140, launchDate: '2023-07', topFeatures: ['Loyalty integration', 'Staff incentives'] },
  { id: 'mo-03', name: 'Heartland Herbal', state: 'Missouri', stateCode: 'MO', operatingModel: 'Independent', pbbRate: 18.3, monthlyTransactions: 5200, avgTicket: 57, pbbGrowthMoM: 1.5, monthlyRetailSales: 296400, pbbTransactions: 952, pbbVolume: 54264, launchDate: '2024-02', topFeatures: ['In-store QR codes'] },

  // Washington
  { id: 'wa-01', name: 'Evergreen Cannabis', state: 'Washington', stateCode: 'WA', operatingModel: 'Adult-Use', pbbRate: 25.6, monthlyTransactions: 11200, avgTicket: 64, pbbGrowthMoM: 1.4, monthlyRetailSales: 716800, pbbTransactions: 2867, pbbVolume: 183488, launchDate: '2023-06', topFeatures: ['Checkout signage', 'Budtender training'] },
  { id: 'wa-02', name: 'Pacific Northwest Botanicals', state: 'Washington', stateCode: 'WA', operatingModel: 'Single-State Chain', pbbRate: 30.8, monthlyTransactions: 16800, avgTicket: 67, pbbGrowthMoM: 2.0, monthlyRetailSales: 1125600, pbbTransactions: 5174, pbbVolume: 346658, launchDate: '2023-04', topFeatures: ['Loyalty integration', 'Digital receipt prompt'] },
  { id: 'wa-03', name: 'Sound Cannabis', state: 'Washington', stateCode: 'WA', operatingModel: 'MSO', pbbRate: 28.2, monthlyTransactions: 13900, avgTicket: 66, pbbGrowthMoM: 1.7, monthlyRetailSales: 917400, pbbTransactions: 3920, pbbVolume: 258720, launchDate: '2023-07', topFeatures: ['Staff incentives', 'Checkout signage'] },

  // Oregon
  { id: 'or-01', name: 'Cascade Cannabis', state: 'Oregon', stateCode: 'OR', operatingModel: 'Adult-Use', pbbRate: 23.4, monthlyTransactions: 8700, avgTicket: 58, pbbGrowthMoM: 1.1, monthlyRetailSales: 504600, pbbTransactions: 2036, pbbVolume: 118088, launchDate: '2023-08', topFeatures: ['Checkout signage'] },
  { id: 'or-02', name: 'Rose City Collective', state: 'Oregon', stateCode: 'OR', operatingModel: 'Independent', pbbRate: 17.9, monthlyTransactions: 5900, avgTicket: 55, pbbGrowthMoM: 0.9, monthlyRetailSales: 324500, pbbTransactions: 1056, pbbVolume: 58080, launchDate: '2024-01', topFeatures: ['In-store QR codes'] },
  { id: 'or-03', name: 'Timber Country Dispensary', state: 'Oregon', stateCode: 'OR', operatingModel: 'Single-State Chain', pbbRate: 26.7, monthlyTransactions: 10300, avgTicket: 60, pbbGrowthMoM: 1.6, monthlyRetailSales: 618000, pbbTransactions: 2750, pbbVolume: 165000, launchDate: '2023-06', topFeatures: ['Budtender training', 'Digital receipt prompt'] },

  // Minnesota
  { id: 'mn-01', name: 'North Star Cannabis', state: 'Minnesota', stateCode: 'MN', operatingModel: 'Adult-Use', pbbRate: 19.7, monthlyTransactions: 7800, avgTicket: 63, pbbGrowthMoM: 5.4, monthlyRetailSales: 491400, pbbTransactions: 1537, pbbVolume: 96831, launchDate: '2024-03', topFeatures: ['Budtender training'] },
  { id: 'mn-02', name: 'Twin Cities Green', state: 'Minnesota', stateCode: 'MN', operatingModel: 'MSO', pbbRate: 24.3, monthlyTransactions: 11400, avgTicket: 67, pbbGrowthMoM: 6.2, monthlyRetailSales: 763800, pbbTransactions: 2770, pbbVolume: 185590, launchDate: '2024-03', topFeatures: ['Loyalty integration', 'Checkout signage'] },

  // Ohio
  { id: 'oh-01', name: 'Buckeye Cannabis', state: 'Ohio', stateCode: 'OH', operatingModel: 'Adult-Use', pbbRate: 22.8, monthlyTransactions: 8900, avgTicket: 62, pbbGrowthMoM: 4.7, monthlyRetailSales: 551800, pbbTransactions: 2029, pbbVolume: 125798, launchDate: '2024-02', topFeatures: ['Checkout signage', 'Digital receipt prompt'] },
  { id: 'oh-02', name: 'Great Lakes Dispensary', state: 'Ohio', stateCode: 'OH', operatingModel: 'Single-State Chain', pbbRate: 28.5, monthlyTransactions: 13600, avgTicket: 66, pbbGrowthMoM: 5.1, monthlyRetailSales: 897600, pbbTransactions: 3876, pbbVolume: 255816, launchDate: '2024-02', topFeatures: ['Budtender training', 'Loyalty integration'] },
];

export function computeStateStats(): StateStats[] {
  const byState = new Map<string, Account[]>();
  for (const a of accounts) {
    if (!byState.has(a.stateCode)) byState.set(a.stateCode, []);
    byState.get(a.stateCode)!.push(a);
  }

  return Array.from(byState.entries()).map(([code, accts]) => {
    const totalRetail = accts.reduce((s, a) => s + a.monthlyRetailSales, 0);
    const totalPbb = accts.reduce((s, a) => s + a.pbbVolume, 0);
    const modelCounts = new Map<OperatingModel, number>();
    for (const a of accts) modelCounts.set(a.operatingModel, (modelCounts.get(a.operatingModel) ?? 0) + 1);
    const topModel = [...modelCounts.entries()].sort((a, b) => b[1] - a[1])[0][0];
    return {
      state: accts[0].state,
      stateCode: code,
      accountCount: accts.length,
      avgPbbRate: accts.reduce((s, a) => s + a.pbbRate, 0) / accts.length,
      totalPbbVolume: totalPbb,
      totalRetailSales: totalRetail,
      pbbPenetration: (totalPbb / totalRetail) * 100,
      topOperatingModel: topModel,
    };
  }).sort((a, b) => b.avgPbbRate - a.avgPbbRate);
}

export function computeModelStats(): ModelStats[] {
  const byModel = new Map<OperatingModel, Account[]>();
  for (const a of accounts) {
    if (!byModel.has(a.operatingModel)) byModel.set(a.operatingModel, []);
    byModel.get(a.operatingModel)!.push(a);
  }

  return Array.from(byModel.entries()).map(([model, accts]) => ({
    model,
    accountCount: accts.length,
    avgPbbRate: accts.reduce((s, a) => s + a.pbbRate, 0) / accts.length,
    avgTicket: accts.reduce((s, a) => s + a.avgTicket, 0) / accts.length,
    avgGrowthMoM: accts.reduce((s, a) => s + a.pbbGrowthMoM, 0) / accts.length,
    totalPbbVolume: accts.reduce((s, a) => s + a.pbbVolume, 0),
  })).sort((a, b) => b.avgPbbRate - a.avgPbbRate);
}

export function getTopPerformers(n = 5): Account[] {
  return [...accounts].sort((a, b) => b.pbbRate - a.pbbRate).slice(0, n);
}

export function getTopGrowers(n = 5): Account[] {
  return [...accounts].sort((a, b) => b.pbbGrowthMoM - a.pbbGrowthMoM).slice(0, n);
}

export const OVERVIEW_STATS = {
  totalAccounts: accounts.length,
  avgPbbRate: accounts.reduce((s, a) => s + a.pbbRate, 0) / accounts.length,
  totalPbbVolume: accounts.reduce((s, a) => s + a.pbbVolume, 0),
  totalRetailSales: accounts.reduce((s, a) => s + a.monthlyRetailSales, 0),
  avgGrowthMoM: accounts.reduce((s, a) => s + a.pbbGrowthMoM, 0) / accounts.length,
  statesRepresented: new Set(accounts.map(a => a.stateCode)).size,
};
