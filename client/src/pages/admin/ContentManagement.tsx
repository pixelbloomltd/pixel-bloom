import { useState } from 'react';
import { Link } from 'wouter';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { FileText, Settings, HelpCircle, TrendingUp, Navigation as NavIcon, Share2, Layout, ArrowLeft } from 'lucide-react';
import HeroSectionsManager from '@/components/admin/cms/HeroSectionsManager';
import PageSectionsManager from '@/components/admin/cms/PageSectionsManager';
import SiteSettingsManager from '@/components/admin/cms/SiteSettingsManager';
import FAQsManager from '@/components/admin/cms/FAQsManager';
import StatsManager from '@/components/admin/cms/StatsManager';
import ProcessStepsManager from '@/components/admin/cms/ProcessStepsManager';
import NavigationManager from '@/components/admin/cms/NavigationManager';
import SocialLinksManager from '@/components/admin/cms/SocialLinksManager';

export default function ContentManagement() {
  const [activeTab, setActiveTab] = useState('hero');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Content Management</h1>
          <p className="text-gray-600">Manage all website content from one place</p>
        </div>
        <Link to="/admin/dashboard">
          <Button variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 mb-6">
          <TabsTrigger value="hero" className="flex items-center gap-2">
            <Layout className="w-4 h-4" />
            <span className="hidden sm:inline">Hero</span>
          </TabsTrigger>
          <TabsTrigger value="sections" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline">Sections</span>
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Settings</span>
          </TabsTrigger>
          <TabsTrigger value="faqs" className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4" />
            <span className="hidden sm:inline">FAQs</span>
          </TabsTrigger>
          <TabsTrigger value="stats" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            <span className="hidden sm:inline">Stats</span>
          </TabsTrigger>
          <TabsTrigger value="process" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            <span className="hidden sm:inline">Process</span>
          </TabsTrigger>
          <TabsTrigger value="navigation" className="flex items-center gap-2">
            <NavIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Nav</span>
          </TabsTrigger>
          <TabsTrigger value="social" className="flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Social</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="hero">
          <HeroSectionsManager />
        </TabsContent>

        <TabsContent value="sections">
          <PageSectionsManager />
        </TabsContent>

        <TabsContent value="settings">
          <SiteSettingsManager />
        </TabsContent>

        <TabsContent value="faqs">
          <FAQsManager />
        </TabsContent>

        <TabsContent value="stats">
          <StatsManager />
        </TabsContent>

        <TabsContent value="process">
          <ProcessStepsManager />
        </TabsContent>

        <TabsContent value="navigation">
          <NavigationManager />
        </TabsContent>

        <TabsContent value="social">
          <SocialLinksManager />
        </TabsContent>
      </Tabs>
    </div>
  );
}
