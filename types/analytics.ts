export interface AnalyticsData {
  overview: {
    totalRevenue: number;
    averageOrderValue: number;
    totalProductsSold: number;
    uniqueCustomers: number;
  };

  revenueByDay: Record<string, number>;

  ordersByDay: Record<string, number>;

  orderStatus: {
    processing: number;
    shipped: number;
    delivered: number;
    cancelled: number;
  };

  topSellingProducts: {
    name: string;
    sold: number;
  }[];
}