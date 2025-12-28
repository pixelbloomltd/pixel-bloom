import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  FileText, 
  MessageSquare, 
  DollarSign, 
  Music, 
  Calendar,
  Settings,
  LogOut,
  Layout
} from 'lucide-react';
import { removeAdminToken } from '@/lib/trpc';
import { toast } from 'sonner';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [location, setLocation] = useLocation();

  const handleLogout = () => {
    removeAdminToken();
    toast.success('Logged out successfully');
    setLocation('/admin');
  };

  const navItems = [
    { title: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { title: 'Bookings', href: '/admin/bookings', icon: Calendar },
    { title: 'Portfolio', href: '/admin/portfolio', icon: Briefcase },
    { title: 'Team', href: '/admin/team', icon: Users },
    { title: 'Blog', href: '/admin/blog', icon: FileText },
    { title: 'Testimonials', href: '/admin/testimonials', icon: MessageSquare },
    { title: 'Production Services', href: '/admin/production-services', icon: DollarSign },
    { title: 'Audio Tracks', href: '/admin/audio-tracks', icon: Music },
    { title: 'Content Management', href: '/admin/content', icon: Layout },
    { title: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 border-r bg-card p-6 overflow-y-auto">
        <div className="mb-8">
          <Link href="/admin/dashboard">
            <h1 className="text-2xl font-bold">Pixel Bloom</h1>
            <p className="text-sm text-muted-foreground">Admin Panel</p>
          </Link>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={isActive ? 'default' : 'ghost'}
                  className="w-full justify-start"
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {item.title}
                </Button>
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 pt-8 border-t">
          <Button
            variant="ghost"
            className="w-full justify-start text-destructive hover:text-destructive"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        {children}
      </main>
    </div>
  );
}
