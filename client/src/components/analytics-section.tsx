import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface AnalyticsData {
  engagement: {
    activeUsers: number;
    inactiveUsers: number;
    newUsers: number;
  };
  trafficSources: {
    organic: number;
    social: number;
    direct: number;
    email: number;
    paid: number;
  };
  userGrowth: Array<{
    month: string;
    users: number;
  }>;
}

export default function AnalyticsSection() {
  const { data: analytics, isLoading } = useQuery<AnalyticsData>({
    queryKey: ["/api/analytics"]
  });

  if (isLoading) {
    return <div className="animate-pulse">Loading analytics...</div>;
  }

  const engagementData = analytics ? [
    { name: 'Active Users', value: analytics.engagement.activeUsers, color: 'hsl(238, 76%, 60%)' },
    { name: 'Inactive Users', value: analytics.engagement.inactiveUsers, color: 'hsl(190, 95%, 43%)' },
    { name: 'New Users', value: analytics.engagement.newUsers, color: 'hsl(268, 83%, 70%)' }
  ] : [];

  const trafficData = analytics ? [
    { name: 'Organic', value: analytics.trafficSources.organic, color: 'hsl(162, 72%, 40%)' },
    { name: 'Social', value: analytics.trafficSources.social, color: 'hsl(238, 76%, 60%)' },
    { name: 'Direct', value: analytics.trafficSources.direct, color: 'hsl(190, 95%, 43%)' },
    { name: 'Email', value: analytics.trafficSources.email, color: 'hsl(268, 83%, 70%)' },
    { name: 'Paid', value: analytics.trafficSources.paid, color: 'hsl(43, 96%, 56%)' }
  ] : [];

  return (
    <div className="space-y-6">
      {/* Analytics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-600">Total Users</h3>
            <p className="text-2xl font-bold text-custom-text mt-2">
              {analytics ? (analytics.engagement.activeUsers + analytics.engagement.inactiveUsers + analytics.engagement.newUsers).toLocaleString() : 0}
            </p>
            <p className="text-success text-sm mt-1">+15.2% this month</p>
          </CardContent>
        </Card>
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-600">Engagement Rate</h3>
            <p className="text-2xl font-bold text-custom-text mt-2">68.5%</p>
            <p className="text-success text-sm mt-1">+3.1% this month</p>
          </CardContent>
        </Card>
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-600">Avg Session Duration</h3>
            <p className="text-2xl font-bold text-custom-text mt-2">4m 32s</p>
            <p className="text-success text-sm mt-1">+12% this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Engagement Chart */}
        <Card className="glassmorphism">
          <CardHeader>
            <CardTitle>User Engagement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={engagementData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {engagementData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [value, 'Users']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {engagementData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-gray-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium text-custom-text">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Traffic Sources Chart */}
        <Card className="glassmorphism">
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false}
                    tickLine={false}
                    className="text-sm text-gray-600"
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    className="text-sm text-gray-600"
                  />
                  <Tooltip 
                    formatter={(value: number) => [`${value}%`, 'Traffic']}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Bar dataKey="value" fill="hsl(238, 76%, 60%)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* User Growth Chart */}
      <Card className="glassmorphism">
        <CardHeader>
          <CardTitle>User Growth Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics?.userGrowth || []}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false}
                  tickLine={false}
                  className="text-sm text-gray-600"
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  className="text-sm text-gray-600"
                  tickFormatter={(value) => value.toLocaleString()}
                />
                <Tooltip 
                  formatter={(value: number) => [value.toLocaleString(), 'Users']}
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="users" 
                  stroke="hsl(238, 76%, 60%)"
                  strokeWidth={3}
                  dot={{ fill: 'hsl(238, 76%, 60%)', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: 'hsl(238, 76%, 60%)', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
