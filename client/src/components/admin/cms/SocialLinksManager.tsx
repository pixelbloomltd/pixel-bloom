import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Edit, Trash2, Save, X, Eye, EyeOff, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function SocialLinksManager() {
  const [editingId, setEditingId] = useState<number | 'new' | null>(null);
  const [formData, setFormData] = useState({
    platform: '',
    url: '',
    iconName: '',
    sortOrder: 0,
    isActive: true,
  });

  const { data: socialLinks, refetch } = trpc.cms.getAllSocialLinks.useQuery();
  const createMutation = trpc.cms.createSocialLink.useMutation();
  const updateMutation = trpc.cms.updateSocialLink.useMutation();
  const deleteMutation = trpc.cms.deleteSocialLink.useMutation();

  const platforms = ['Instagram', 'Facebook', 'Twitter', 'LinkedIn', 'YouTube', 'TikTok', 'Pinterest', 'Behance', 'Dribbble'];
  const sortedLinks = socialLinks?.sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

  const handleEdit = (link: any) => {
    setEditingId(link.id);
    setFormData({
      platform: link.platform,
      url: link.url,
      iconName: link.iconName || '',
      sortOrder: link.sortOrder || 0,
      isActive: link.isActive ?? true,
    });
  };

  const handleSave = async () => {
    try {
      if (editingId === 'new') {
        await createMutation.mutateAsync(formData);
        toast.success('Social link created');
      } else if (typeof editingId === 'number') {
        await updateMutation.mutateAsync({ id: editingId, data: formData });
        toast.success('Social link updated');
      }
      refetch();
      handleCancel();
    } catch (error) {
      toast.error('Failed to save social link');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Delete this social link?')) {
      try {
        await deleteMutation.mutateAsync({ id });
        toast.success('Social link deleted');
        refetch();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ platform: '', url: '', iconName: '', sortOrder: 0, isActive: true });
  };

  const toggleActive = async (id: number, isActive: boolean) => {
    try {
      await updateMutation.mutateAsync({ id, data: { isActive: !isActive } });
      refetch();
    } catch (error) {
      toast.error('Failed to update');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Social Links</h2>
          <p className="text-gray-600">Manage social media links</p>
        </div>
        {!editingId && (
          <Button onClick={() => setEditingId('new')}>
            <Plus className="w-4 h-4 mr-2" />
            Add Social Link
          </Button>
        )}
      </div>

      {editingId && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId === 'new' ? 'New Social Link' : 'Edit Social Link'}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Platform *</Label>
                <Select value={formData.platform} onValueChange={(value) => setFormData({ ...formData, platform: value, iconName: value })}>
                  <SelectTrigger><SelectValue placeholder="Select platform" /></SelectTrigger>
                  <SelectContent>
                    {platforms.map((platform) => (
                      <SelectItem key={platform} value={platform}>{platform}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Icon Name</Label>
                <Input value={formData.iconName} onChange={(e) => setFormData({ ...formData, iconName: e.target.value })} placeholder="Auto-filled from platform" />
              </div>
            </div>

            <div>
              <Label>URL *</Label>
              <Input value={formData.url} onChange={(e) => setFormData({ ...formData, url: e.target.value })} placeholder="https://instagram.com/yourhandle" />
            </div>

            <div>
              <Label>Sort Order</Label>
              <Input type="number" value={formData.sortOrder} onChange={(e) => setFormData({ ...formData, sortOrder: parseInt(e.target.value) })} />
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="isActive" checked={formData.isActive} onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })} />
              <Label htmlFor="isActive">Active</Label>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSave}><Save className="w-4 h-4 mr-2" />Save</Button>
              <Button variant="outline" onClick={handleCancel}><X className="w-4 h-4 mr-2" />Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Social Links Preview</CardTitle>
          <CardDescription>How social links will appear on the website</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {sortedLinks?.filter(link => link.isActive).map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
              >
                <span>{link.platform}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedLinks?.map((link) => (
          <Card key={link.id} className={!link.isActive ? 'opacity-60' : ''}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">{link.platform}</CardTitle>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline flex items-center gap-1 mt-1">
                    {link.url.replace(/^https?:\/\//, '').substring(0, 30)}...
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <div className="text-xs text-gray-400 mt-2">
                    Order: {link.sortOrder} | Icon: {link.iconName || 'None'}
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button size="sm" variant="ghost" onClick={() => toggleActive(link.id, link.isActive ?? true)}>
                    {link.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => handleEdit(link)}><Edit className="w-4 h-4" /></Button>
                  <Button size="sm" variant="ghost" onClick={() => handleDelete(link.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {sortedLinks?.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-gray-500">
            No social links yet. Add your first social media link to get started.
          </CardContent>
        </Card>
      )}
    </div>
  );
}
