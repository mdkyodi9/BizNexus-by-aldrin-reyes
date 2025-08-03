import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, CreditCard, TrendingUp, Users } from "lucide-react";
import type { Subscription } from "@shared/schema";

export default function BillingSection() {
  const { data: subscriptions, isLoading } = useQuery<Subscription[]>({
    queryKey: ["/api/subscriptions"]
  });

  if (isLoading) {
    return <div className="animate-pulse">Loading billing data...</div>;
  }

  const formatCurrency = (value: string) => `$${parseFloat(value).toLocaleString()}`;
  const totalRevenue = subscriptions?.reduce((acc, sub) => acc + (parseFloat(sub.price) * sub.subscriberCount), 0) || 0;
  const totalSubscribers = subscriptions?.reduce((acc, sub) => acc + sub.subscriberCount, 0) || 0;
  const avgChurnRate = 2.4; // Mock churn rate

  return (
    <div className="space-y-6">
      {/* Billing Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-600">Monthly Revenue</h3>
                <p className="text-2xl font-bold text-custom-text mt-2">
                  {formatCurrency(totalRevenue.toString())}
                </p>
                <p className="text-success text-sm mt-1">+15.2% from last month</p>
              </div>
              <div className="bg-success/10 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-600">Active Subscriptions</h3>
                <p className="text-2xl font-bold text-custom-text mt-2">
                  {totalSubscribers.toLocaleString()}
                </p>
                <p className="text-success text-sm mt-1">+38 new this month</p>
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
                <h3 className="text-sm font-medium text-gray-600">Churn Rate</h3>
                <p className="text-2xl font-bold text-custom-text mt-2">{avgChurnRate}%</p>
                <p className="text-red-500 text-sm mt-1">+0.3% from last month</p>
              </div>
              <div className="bg-red-50 p-3 rounded-lg">
                <CreditCard className="w-6 h-6 text-red-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subscription Plans */}
      <Card className="glassmorphism">
        <CardHeader>
          <CardTitle>Subscription Plans</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subscriptions?.map((plan) => (
              <div key={plan.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow relative">
                {plan.planName === 'Professional Plan' && (
                  <Badge className="absolute -top-2 left-4 bg-primary text-white">
                    Most Popular
                  </Badge>
                )}
                <div className="text-center mb-6">
                  <h4 className="text-lg font-semibold text-custom-text mb-2">{plan.planName}</h4>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-custom-text">
                      {formatCurrency(plan.price)}
                    </span>
                    <span className="text-gray-500">/month</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    {plan.subscriberCount.toLocaleString()} subscribers
                  </p>
                </div>
                
                <ul className="space-y-3 mb-6">
                  {plan.features?.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-600">
                      <Check className="w-4 h-4 text-success mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full ${
                    plan.planName === 'Professional Plan' 
                      ? 'bg-primary text-white hover:bg-primary/90' 
                      : 'bg-gray-100 text-custom-text hover:bg-gray-200'
                  }`}
                >
                  {plan.planName === 'Starter Plan' ? 'Current Plan' : 'Manage Plan'}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Revenue Breakdown */}
      <Card className="glassmorphism">
        <CardHeader>
          <CardTitle>Revenue Breakdown by Plan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {subscriptions?.map((plan) => {
              const planRevenue = parseFloat(plan.price) * plan.subscriberCount;
              const percentage = totalRevenue > 0 ? (planRevenue / totalRevenue * 100) : 0;
              
              return (
                <div key={plan.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-custom-text">{plan.planName}</h4>
                      <span className="text-sm font-medium text-custom-text">
                        {formatCurrency(planRevenue.toString())}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>{plan.subscriberCount.toLocaleString()} subscribers</span>
                      <span>{percentage.toFixed(1)}% of total revenue</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Payment History Preview */}
      <Card className="glassmorphism">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { id: '1', date: new Date(), amount: 2950, customer: 'Acme Corp', plan: 'Professional Plan' },
              { id: '2', date: new Date(Date.now() - 86400000), amount: 790, customer: 'Tech Solutions', plan: 'Professional Plan' },
              { id: '3', date: new Date(Date.now() - 172800000), amount: 290, customer: 'StartupCo', plan: 'Starter Plan' },
            ].map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="bg-success/10 p-2 rounded-full">
                    <CreditCard className="w-4 h-4 text-success" />
                  </div>
                  <div>
                    <p className="font-medium text-custom-text">{transaction.customer}</p>
                    <p className="text-sm text-gray-500">{transaction.plan}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-custom-text">
                    {formatCurrency((transaction.amount / 100).toString())}
                  </p>
                  <p className="text-sm text-gray-500">
                    {transaction.date.toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Button variant="outline">View All Transactions</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
