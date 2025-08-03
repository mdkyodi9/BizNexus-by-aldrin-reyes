import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Server, Zap, Clock, Users, Eye } from "lucide-react";
import { useEffect, useState } from "react";

interface RealtimeData {
  activeUsers: number;
  serverLoad: number;
  apiCalls: number;
  responseTime: number;
  status: {
    users: string;
    server: string;
    api: string;
    response: string;
  };
}

interface LiveActivity {
  id: string;
  type: string;
  description: string;
  timestamp: Date;
}

export default function RealtimeSection() {
  const [liveActivities, setLiveActivities] = useState<LiveActivity[]>([]);
  
  const { data: realtime, isLoading } = useQuery<RealtimeData>({
    queryKey: ["/api/realtime"],
    refetchInterval: 2000 // Refresh every 2 seconds for real-time feel
  });

  // Simulate live activity feed
  useEffect(() => {
    const addRandomActivity = () => {
      const activities = [
        { type: 'user_session', description: 'New user session started', icon: Users },
        { type: 'api_call', description: 'API endpoint accessed', icon: Zap },
        { type: 'page_view', description: 'Page viewed', icon: Eye },
        { type: 'server_event', description: 'Server process completed', icon: Server },
      ];
      
      const randomActivity = activities[Math.floor(Math.random() * activities.length)];
      const newActivity: LiveActivity = {
        id: Date.now().toString(),
        type: randomActivity.type,
        description: `${randomActivity.description} • User ID: ${Math.floor(Math.random() * 10000)}`,
        timestamp: new Date()
      };

      setLiveActivities(prev => [newActivity, ...prev.slice(0, 9)]); // Keep only 10 items
    };

    const interval = setInterval(addRandomActivity, 3000);
    return () => clearInterval(interval);
  }, []);

  if (isLoading) {
    return <div className="animate-pulse">Loading real-time data...</div>;
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal':
        return 'bg-success/10 text-success';
      case 'good':
        return 'bg-secondary/10 text-secondary';
      case 'high':
        return 'bg-accent/10 text-accent';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user_session':
        return <Users className="w-4 h-4 text-primary" />;
      case 'api_call':
        return <Zap className="w-4 h-4 text-accent" />;
      case 'page_view':
        return <Eye className="w-4 h-4 text-secondary" />;
      case 'server_event':
        return <Server className="w-4 h-4 text-success" />;
      default:
        return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  const getActivityBgColor = (type: string) => {
    switch (type) {
      case 'user_session':
        return 'bg-primary/10';
      case 'api_call':
        return 'bg-accent/10';
      case 'page_view':
        return 'bg-secondary/10';
      case 'server_event':
        return 'bg-success/10';
      default:
        return 'bg-gray-100';
    }
  };

  const formatTimeAgo = (timestamp: Date) => {
    const seconds = Math.floor((new Date().getTime() - timestamp.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ago`;
  };

  return (
    <div className="space-y-6">
      {/* Live Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="text-sm font-medium text-gray-600">Active Users</h3>
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                </div>
                <p className="text-2xl font-bold text-custom-text">
                  {realtime?.activeUsers.toLocaleString() || 0}
                </p>
                <Badge className={getStatusColor(realtime?.status.users || 'good')}>
                  Live data
                </Badge>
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
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="text-sm font-medium text-gray-600">Server Load</h3>
                  <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                </div>
                <p className="text-2xl font-bold text-custom-text">
                  {realtime?.serverLoad}%
                </p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-secondary h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${realtime?.serverLoad}%` }}
                  />
                </div>
              </div>
              <div className="bg-secondary/10 p-3 rounded-lg">
                <Server className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="text-sm font-medium text-gray-600">API Calls</h3>
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                </div>
                <p className="text-2xl font-bold text-custom-text">
                  {realtime?.apiCalls ? `${(realtime.apiCalls / 1000).toFixed(0)}K` : '0'}
                </p>
                <p className="text-accent text-sm mt-1">Per hour</p>
              </div>
              <div className="bg-accent/10 p-3 rounded-lg">
                <Zap className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="text-sm font-medium text-gray-600">Response Time</h3>
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                </div>
                <p className="text-2xl font-bold text-custom-text">
                  {realtime?.responseTime}ms
                </p>
                <Badge className={getStatusColor(realtime?.status.response || 'optimal')}>
                  Optimal
                </Badge>
              </div>
              <div className="bg-success/10 p-3 rounded-lg">
                <Clock className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Status Overview */}
      <Card className="glassmorphism">
        <CardHeader>
          <CardTitle>System Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
                  <span className="font-medium text-custom-text">Database</span>
                </div>
                <Badge className="bg-success/10 text-success">Operational</Badge>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
                  <span className="font-medium text-custom-text">API Services</span>
                </div>
                <Badge className="bg-success/10 text-success">Operational</Badge>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-secondary rounded-full animate-pulse" />
                  <span className="font-medium text-custom-text">CDN</span>
                </div>
                <Badge className="bg-secondary/10 text-secondary">Healthy</Badge>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
                  <span className="font-medium text-custom-text">Payment Gateway</span>
                </div>
                <Badge className="bg-success/10 text-success">Operational</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Real-time Activity Feed */}
      <Card className="glassmorphism">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Live Activity Feed</CardTitle>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-sm text-success font-medium">Live</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="max-h-96 overflow-y-auto space-y-3">
            {liveActivities.length > 0 ? (
              liveActivities.map((activity, index) => (
                <div 
                  key={activity.id} 
                  className={`flex items-start space-x-3 p-3 rounded-lg transition-all duration-300 ${
                    index === 0 ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className={`p-2 rounded-full ${getActivityBgColor(activity.type)}`}>
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-custom-text">
                      {activity.description}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatTimeAgo(activity.timestamp)}
                    </p>
                  </div>
                  {index === 0 && (
                    <Badge className="bg-blue-100 text-blue-600 text-xs">New</Badge>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Activity className="mx-auto w-12 h-12 text-gray-400 mb-4" />
                <p className="text-gray-500">Waiting for live activities...</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
