import { useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import { trpc } from '@/lib/trpc';
import { getAdminToken, removeAdminToken } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  FileText,
  FolderOpen,
  MessageSquare,
  LogOut,
  Settings,
  DollarSign,
  Music,
  TrendingUp,
  Layout,
} from 'lucide-react';

export default function AdminDashboard() {
  const [, setLocation] = useLocation();

  // Check if user is authenticated
  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setLocation('/admin');
    }
  }, [setLocation]);

  // Fetch user info
  const { data: user } = trpc.auth.me.useQuery();

  // Fetch counts
  const { data: portfolio } = trpc.portfolio.getAll.useQuery();
  const { data: team } = trpc.team.getAllAdmin.useQuery();
  const { data: blog } = trpc.blog.getAllAdmin.useQuery();
  const { data: testimonials } = trpc.testimonials.getAllAdmin.useQuery();
  const { data: productionServices } = trpc.productionServices.getAll.useQuery({ activeOnly: false });
  const { data: audioTracks } = trpc.audioTracks.getAllAdmin.useQuery();

  const handleLogout = () => {
    removeAdminToken();
    toast.success('Logged out successfully');
    setLocation('/admin');
  };

  const stats = [
    {
      title: 'Portfolio Items',
      count: portfolio?.length || 0,
      icon: Briefcase,
      link: '/admin/portfolio',
      color: 'text-blue-600',
    },
    {
      title: 'Team Members',
      count: team?.length || 0,
      icon: Users,
      link: '/admin/team',
      color: 'text-green-600',
    },
    {
      title: 'Blog Posts',
      count: blog?.length || 0,
      icon: FileText,
      link: '/admin/blog',
      color: 'text-purple-600',
    },
    {
      title: 'Testimonials',
      count: testimonials?.length || 0,
      icon: MessageSquare,
      link: '/admin/testimonials',
      color: 'text-orange-600',
    },
    {
      title: 'Production Services',
      count: productionServices?.length || 0,
      icon: DollarSign,
      link: '/admin/production-services',
      color: 'text-pink-600',
    },
    {
      title: 'Audio Tracks',
      count: audioTracks?.length || 0,
      icon: Music,
      link: '/admin/audio-tracks',
      color: 'text-pink-600',
    },
  ];

  const quickLinks = [
    { title: 'Portfolio', href: '/admin/portfolio', icon: Briefcase },
    { title: 'Team', href: '/admin/team', icon: Users },
    { title: 'Blog', href: '/admin/blog', icon: FileText },
    { title: 'Testimonials', href: '/admin/testimonials', icon: MessageSquare },
    { title: 'Production Services', href: '/admin/production-services', icon: DollarSign },
    { title: 'Content Management', href: '/admin/content', icon: Layout },
    { title: 'Exchange Rates', href: '/admin/exchange-rates', icon: TrendingUp },
    { title: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#9B87B5] rounded" />
              <span className="text-xl font-bold">Pixel Bloom Admin</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Welcome, {user?.username || 'Admin'}
            </span>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your website content and settings
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <Link key={stat.title} href={stat.link}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.count}</div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Quick Links */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Links</CardTitle>
            <CardDescription>
              Access different sections of the admin panel
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {quickLinks.map((link) => (
                <Link key={link.title} href={link.href}>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    size="lg"
                  >
                    <link.icon className="w-4 h-4 mr-2" />
                    {link.title}
                  </Button>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity (placeholder) */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest updates and changes to your content
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              No recent activity to display
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
