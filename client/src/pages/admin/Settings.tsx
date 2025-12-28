import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';
import { getAdminToken } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Mail, Save, Settings as SettingsIcon } from 'lucide-react';
import AdminLayout from '@/components/admin/AdminLayout';

export default function Settings() {
  const [, setLocation] = useLocation();
  const [notificationEmail, setNotificationEmail] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setLocation('/admin');
    }
  }, [setLocation]);

  // Fetch current notification email
  const { data: settings } = trpc.settings.getByKey.useQuery({ key: 'booking_notification_email' });
  const updateSetting = trpc.settings.upsert.useMutation();

  useEffect(() => {
    if (settings?.value) {
      setNotificationEmail(settings.value);
    }
  }, [settings]);

  const handleSave = async () => {
    if (!notificationEmail) {
      toast.error('Please enter an email address');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(notificationEmail)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSaving(true);

    try {
      await updateSetting.mutateAsync({
        key: 'booking_notification_email',
        value: notificationEmail,
        type: 'string',
        description: 'Email address to receive booking notifications'
      });

      toast.success('Notification email updated successfully');
    } catch (error) {
      console.error('Error updating settings:', error);
      toast.error('Failed to update settings');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8 max-w-2xl">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <SettingsIcon className="w-8 h-8" />
            Settings
          </h1>
          <p className="text-muted-foreground mt-2">
            Configure system settings and preferences
          </p>
        </div>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Booking Notifications
            </CardTitle>
            <CardDescription>
              Configure where booking notifications should be sent
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="notification-email">Notification Email Address</Label>
              <Input
                id="notification-email"
                type="email"
                placeholder="bookings@pixelbloom.com"
                value={notificationEmail}
                onChange={(e) => setNotificationEmail(e.target.value)}
              />
              <p className="text-sm text-muted-foreground">
                All new booking notifications will be sent to this email address
              </p>
            </div>

            <Button onClick={handleSave} disabled={isSaving}>
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save Settings'}
            </Button>
          </CardContent>
        </Card>

        {/* Additional Settings Sections */}
        <Card>
          <CardHeader>
            <CardTitle>Email Templates</CardTitle>
            <CardDescription>
              Customize email templates for different notifications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Email template customization coming soon...
            </p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
