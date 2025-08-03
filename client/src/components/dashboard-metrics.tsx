import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import RevenueChart from "@/components/revenue-chart";
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  ShoppingCart,
  CheckCircle,
  CreditCard,
  Mail,
  AlertCircle
} from "lucide-react";

interface DashboardMetrics {
  totalRevenue: number;
  activeCustomers: number;
  conversionRate: number;
  avgOrderValue: number;
  growth: {
    revenue: number;
    customers: number;
    conversion: number;
    avgOrder: number;
  };
  revenueData: Array<{ month: string; revenue: number }>;
  topProducts: Array<{
    name: string;
    category: string;
    revenue: number;
    units: number;
    growth: number;
  }>;
}

interface Activity {
  id: string;
  type: string;
  description: string;
  timestamp: string;
}

export default function DashboardMetrics() {
  const { data: metrics, isLoading: metricsLoading } = useQuery<DashboardMetrics>({
    queryKey: ["/api/dashboard/metrics"]
  });

  const { data: activities, isLoading: activitiesLoading } = useQuery<Activity[]>({
    queryKey: ["/api/activities"],
    refetchInterval: 30000 // Refresh every 30 seconds
  });

  if (metricsLoading) {
    return <div className="animate-pulse">Loading dashboard...</div>;
  }

  const formatCurrency = (value: number) => `$${value.toLocaleString()}`;
  const formatPercentage = (value: number) => `${value > 0 ? '+' : ''}${value}%`;

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'customer_registered':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'payment_processed':
        return <CreditCard className="w-4 h-4 text-primary" />;
      case 'email_sent':
        return <Mail className="w-4 h-4 text-secondary" />;
      default:
        return <AlertCircle className="w-4 h-4 text-accent" />;
    }
  };

  const getActivityBgColor = (type: string) => {
    switch (type) {
      case 'customer_registered':
        return 'bg-success/10';
      case 'payment_processed':
        return 'bg-primary/10';
      case 'email_sent':
        return 'bg-secondary/10';
      default:
        return 'bg-accent/10';
    }
  };

  return (
    <div className="space-y-6">
      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-3xl font-bold text-custom-text mt-2">
                  {formatCurrency(metrics?.totalRevenue || 0)}
                </p>
                <div className="flex items-center mt-2">
                  <span className="text-success text-sm font-medium">
                    {formatPercentage(metrics?.growth.revenue || 0)}
                  </span>
                  <span className="text-gray-500 text-sm ml-2">vs last month</span>
                </div>
              </div>
              <div className="bg-success/10 p-3 rounded-lg">
                <DollarSign className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Customers</p>
                <p className="text-3xl font-bold text-custom-text mt-2">
                  {metrics?.activeCustomers.toLocaleString() || 0}
                </p>
                <div className="flex items-center mt-2">
                  <span className="text-success text-sm font-medium">
                    {formatPercentage(metrics?.growth.customers || 0)}
                  </span>
                  <span className="text-gray-500 text-sm ml-2">vs last month</span>
                </div>
              </div>
              <div className="bg-primary/10 p-3 rounded-lg">
                <Users className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Conversion Rate</p>
                <p className="text-3xl font-bold text-custom-text mt-2">
                  {metrics?.conversionRate}%
                </p>
                <div className="flex items-center mt-2">
                  <span className="text-success text-sm font-medium">
                    {formatPercentage(metrics?.growth.conversion || 0)}
                  </span>
                  <span className="text-gray-500 text-sm ml-2">vs last month</span>
                </div>
              </div>
              <div className="bg-secondary/10 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
                <p className="text-3xl font-bold text-custom-text mt-2">
                  {formatCurrency(metrics?.avgOrderValue || 0)}
                </p>
                <div className="flex items-center mt-2">
                  <span className={`text-sm font-medium ${
                    (metrics?.growth.avgOrder || 0) < 0 ? 'text-red-500' : 'text-success'
                  }`}>
                    {formatPercentage(metrics?.growth.avgOrder || 0)}
                  </span>
                  <span className="text-gray-500 text-sm ml-2">vs last month</span>
                </div>
              </div>
              <div className="bg-accent/10 p-3 rounded-lg">
                <ShoppingCart className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2">
          <Card className="glassmorphism">
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Revenue Overview</CardTitle>
              <select className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:ring-2 focus:ring-primary focus:border-transparent outline-none">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 3 months</option>
              </select>
            </CardHeader>
            <CardContent>
              <RevenueChart data={metrics?.revenueData || []} />
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="glassmorphism">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activitiesLoading ? (
                <div className="animate-pulse">Loading activities...</div>
              ) : (
                activities?.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className={`p-2 rounded-full ${getActivityBgColor(activity.type)}`}>
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-custom-text">
                        {activity.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(activity.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Performing Products */}
      <Card className="glassmorphism">
        <CardHeader>
          <CardTitle>Top Performing Products</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Product</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Revenue</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Units Sold</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {metrics?.topProducts.map((product, index) => (
                  <tr key={index}>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                          <ShoppingCart className="w-5 h-5 text-gray-500" />
                        </div>
                        <div>
                          <p className="font-medium text-custom-text">{product.name}</p>
                          <p className="text-sm text-gray-500">{product.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-medium text-custom-text">
                      {formatCurrency(product.revenue)}
                    </td>
                    <td className="py-4 px-4 text-gray-600">
                      {product.units.toLocaleString()}
                    </td>
                    <td className="py-4 px-4">
                      <Badge 
                        variant={product.growth > 0 ? "default" : "destructive"}
                        className={product.growth > 0 ? "bg-success/10 text-success" : ""}
                      >
                        {formatPercentage(product.growth)}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
