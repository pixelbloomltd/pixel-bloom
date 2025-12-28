import { useState, useEffect } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Save, Globe, Mail, Phone, MapPin, Search } from 'lucide-react';
import { toast } from 'sonner';

export default function SiteSettingsManager() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('general');

  const { data: siteSettings, refetch } = trpc.cms.getSiteSettings.useQuery();
  const updateMutation = trpc.cms.updateSiteSetting.useMutation();

  useEffect(() => {
    if (siteSettings) {
      const settingsMap: Record<string, string> = {};
      siteSettings.forEach((setting) => {
        settingsMap[setting.settingKey] = setting.settingValue || '';
      });
      setSettings(settingsMap);
    }
  }, [siteSettings]);

  const handleSave = async (key: string, value: string) => {
    try {
      await updateMutation.mutateAsync({ key, value });
      toast.success('Setting updated successfully');
      refetch();
    } catch (error) {
      toast.error('Failed to update setting');
    }
  };

  const handleSaveAll = async () => {
    try {
      const promises = Object.entries(settings).map(([key, value]) =>
        updateMutation.mutateAsync({ key, value })
      );
      await Promise.all(promises);
      toast.success('All settings updated successfully');
      refetch();
    } catch (error) {
      toast.error('Failed to update settings');
    }
  };

  const categories = [
    { key: 'general', label: 'General', icon: Globe },
    { key: 'contact', label: 'Contact', icon: Mail },
    { key: 'seo', label: 'SEO', icon: Search },
  ];

  const settingsByCategory = siteSettings?.reduce((acc, setting) => {
    const category = setting.category || 'general';
    if (!acc[category]) acc[category] = [];
    acc[category].push(setting);
    return acc;
  }, {} as Record<string, typeof siteSettings>);

  const filteredSettings = siteSettings?.filter((setting) =>
    setting.settingKey.toLowerCase().includes(searchTerm.toLowerCase()) ||
    setting.label?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Site Settings</h2>
          <p className="text-gray-600">Manage global website settings</p>
        </div>
        <Button onClick={handleSaveAll} disabled={updateMutation.isPending}>
          <Save className="w-4 h-4 mr-2" />
          Save All Changes
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search settings..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Tabs by Category */}
      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <TabsList>
          {categories.map((cat) => (
            <TabsTrigger key={cat.key} value={cat.key} className="flex items-center gap-2">
              <cat.icon className="w-4 h-4" />
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((cat) => (
          <TabsContent key={cat.key} value={cat.key} className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <cat.icon className="w-5 h-5" />
                  {cat.label} Settings
                </CardTitle>
                <CardDescription>
                  Configure {cat.label.toLowerCase()} settings for your website
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {settingsByCategory?.[cat.key]?.map((setting) => (
                  <div key={setting.settingKey} className="space-y-2">
                    <Label htmlFor={setting.settingKey}>
                      {setting.label || setting.settingKey}
                    </Label>
                    {setting.description && (
                      <p className="text-sm text-gray-500">{setting.description}</p>
                    )}
                    {setting.settingType === 'text' && (
                      <div className="flex gap-2">
                        <Input
                          id={setting.settingKey}
                          value={settings[setting.settingKey] || ''}
                          onChange={(e) =>
                            setSettings({ ...settings, [setting.settingKey]: e.target.value })
                          }
                          placeholder={`Enter ${setting.label?.toLowerCase() || setting.settingKey}`}
                        />
                        <Button
                          size="sm"
                          onClick={() =>
                            handleSave(setting.settingKey, settings[setting.settingKey])
                          }
                          disabled={updateMutation.isPending}
                        >
                          Save
                        </Button>
                      </div>
                    )}
                    {setting.settingType === 'textarea' && (
                      <div className="space-y-2">
                        <Textarea
                          id={setting.settingKey}
                          value={settings[setting.settingKey] || ''}
                          onChange={(e) =>
                            setSettings({ ...settings, [setting.settingKey]: e.target.value })
                          }
                          placeholder={`Enter ${setting.label?.toLowerCase() || setting.settingKey}`}
                          rows={4}
                        />
                        <Button
                          size="sm"
                          onClick={() =>
                            handleSave(setting.settingKey, settings[setting.settingKey])
                          }
                          disabled={updateMutation.isPending}
                        >
                          Save
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {/* Search Results */}
      {searchTerm && (
        <Card>
          <CardHeader>
            <CardTitle>Search Results</CardTitle>
            <CardDescription>
              Found {filteredSettings?.length || 0} settings matching "{searchTerm}"
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {filteredSettings?.map((setting) => (
              <div key={setting.settingKey} className="space-y-2">
                <Label htmlFor={`search-${setting.settingKey}`}>
                  {setting.label || setting.settingKey}
                  <span className="ml-2 text-xs text-gray-500">({setting.category})</span>
                </Label>
                <div className="flex gap-2">
                  <Input
                    id={`search-${setting.settingKey}`}
                    value={settings[setting.settingKey] || ''}
                    onChange={(e) =>
                      setSettings({ ...settings, [setting.settingKey]: e.target.value })
                    }
                  />
                  <Button
                    size="sm"
                    onClick={() => handleSave(setting.settingKey, settings[setting.settingKey])}
                    disabled={updateMutation.isPending}
                  >
                    Save
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Quick Settings Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Site Identity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label className="text-sm">Site Name</Label>
              <p className="font-medium">{settings.site_name || 'Not set'}</p>
            </div>
            <div>
              <Label className="text-sm">Tagline</Label>
              <p className="text-sm text-gray-600">{settings.site_tagline || 'Not set'}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Contact Info
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4 text-gray-400" />
              <span>{settings.contact_email || 'Not set'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-gray-400" />
              <span>{settings.contact_phone || 'Not set'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4 text-gray-400" />
              <span>{settings.contact_address || 'Not set'}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Search className="w-5 h-5" />
              SEO
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label className="text-sm">Meta Title</Label>
              <p className="text-sm text-gray-600 line-clamp-1">
                {settings.seo_title || 'Not set'}
              </p>
            </div>
            <div>
              <Label className="text-sm">Meta Description</Label>
              <p className="text-sm text-gray-600 line-clamp-2">
                {settings.seo_description || 'Not set'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
