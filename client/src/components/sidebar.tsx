import { 
  BarChart3, 
  Users, 
  TrendingUp, 
  FileText, 
  CreditCard, 
  Zap,
  Building
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Section } from "@/pages/dashboard";

interface SidebarProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
}

const navigation = [
  { id: 'dashboard' as Section, name: 'Dashboard', icon: BarChart3 },
  { id: 'crm' as Section, name: 'CRM', icon: Users },
  { id: 'analytics' as Section, name: 'Analytics', icon: TrendingUp },
  { id: 'content' as Section, name: 'Content', icon: FileText },
  { id: 'billing' as Section, name: 'Billing', icon: CreditCard },
  { id: 'realtime' as Section, name: 'Real-time Data', icon: Zap },
];

export default function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <div className="w-64 bg-white shadow-lg border-r border-gray-200 flex flex-col">
      {/* Logo and Brand */}
      <div className="p-5 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Building className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-custom-text">BusinessHub</span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={cn(
                "flex items-center space-x-3 p-3 rounded-lg w-full text-left transition-colors",
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-gray-600 hover:text-custom-text hover:bg-gray-100"
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100" 
            alt="User avatar" 
            className="w-10 h-10 rounded-full object-cover" 
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-custom-text truncate">John Martinez</p>
            <p className="text-xs text-gray-500 truncate">Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
}
