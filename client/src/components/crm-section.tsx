import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search } from "lucide-react";
import type { Customer } from "@shared/schema";

export default function CrmSection() {
  const { data: customers, isLoading } = useQuery<Customer[]>({
    queryKey: ["/api/customers"]
  });

  if (isLoading) {
    return <div className="animate-pulse">Loading CRM data...</div>;
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-success/10 text-success';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (value: string) => `$${parseFloat(value).toLocaleString()}`;
  const formatDate = (date: Date | null) => {
    if (!date) return 'Never';
    return new Date(date).toLocaleDateString();
  };

  // Calculate CRM stats
  const totalLeads = customers?.length || 0;
  const qualifiedLeads = customers?.filter(c => c.status === 'active').length || 0;
  const dealsThisWeek = Math.floor(totalLeads * 0.12);
  const winRate = totalLeads > 0 ? ((qualifiedLeads / totalLeads) * 100).toFixed(1) : '0';

  return (
    <div className="space-y-6">
      {/* CRM Header */}
      <Card className="glassmorphism">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-custom-text">Customer Relationship Management</h2>
              <p className="text-gray-600 mt-1">Manage your customer relationships and sales pipeline</p>
            </div>
            <Button className="bg-primary text-white hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Add Customer
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* CRM Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-600">Total Leads</h3>
            <p className="text-2xl font-bold text-custom-text mt-2">{totalLeads.toLocaleString()}</p>
            <p className="text-success text-sm mt-1">+24 this week</p>
          </CardContent>
        </Card>
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-600">Qualified Leads</h3>
            <p className="text-2xl font-bold text-custom-text mt-2">{qualifiedLeads.toLocaleString()}</p>
            <p className="text-success text-sm mt-1">+18 this week</p>
          </CardContent>
        </Card>
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-600">Deals Closed</h3>
            <p className="text-2xl font-bold text-custom-text mt-2">{dealsThisWeek}</p>
            <p className="text-success text-sm mt-1">+12 this week</p>
          </CardContent>
        </Card>
        <Card className="glassmorphism">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-600">Win Rate</h3>
            <p className="text-2xl font-bold text-custom-text mt-2">{winRate}%</p>
            <p className="text-success text-sm mt-1">+2.1% this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Customer List */}
      <Card className="glassmorphism">
        <CardHeader className="border-b border-gray-200">
          <div className="flex items-center justify-between">
            <CardTitle>Customer List</CardTitle>
            <div className="flex items-center space-x-3">
              <select className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:ring-2 focus:ring-primary focus:border-transparent outline-none">
                <option>All Customers</option>
                <option>Active</option>
                <option>Pending</option>
                <option>Inactive</option>
              </select>
              <div className="relative">
                <Search className="absolute left-3 top-2 w-4 h-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search customers..."
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Customer</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Company</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Status</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Value</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Last Contact</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {customers?.map((customer) => (
                  <tr key={customer.id}>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-primary font-medium">
                            {customer.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-custom-text">{customer.name}</p>
                          <p className="text-sm text-gray-500">{customer.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-custom-text">{customer.company || 'N/A'}</td>
                    <td className="py-4 px-6">
                      <Badge className={getStatusColor(customer.status)}>
                        {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="py-4 px-6 font-medium text-custom-text">
                      {formatCurrency(customer.value)}
                    </td>
                    <td className="py-4 px-6 text-gray-600">
                      {formatDate(customer.lastContact)}
                    </td>
                    <td className="py-4 px-6">
                      <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                        View
                      </Button>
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
