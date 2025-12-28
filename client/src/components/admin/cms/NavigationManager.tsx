import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Edit, Trash2, Save, X, Eye, EyeOff, MoveUp, MoveDown, Menu } from 'lucide-react';
import { toast } from 'sonner';

export default function NavigationManager() {
  const [editingId, setEditingId] = useState<number | 'new' | null>(null);
  const [formData, setFormData] = useState({
    label: '',
    href: '',
    sortOrder: 0,
    isActive: true,
  });

  const { data: navItems, refetch } = trpc.cms.getAllNavigationItems.useQuery();
  const createMutation = trpc.cms.createNavigationItem.useMutation();
  const updateMutation = trpc.cms.updateNavigationItem.useMutation();
  const deleteMutation = trpc.cms.deleteNavigationItem.useMutation();

  const sortedItems = navItems?.sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setFormData({
      label: item.label,
      href: item.href,
      sortOrder: item.sortOrder || 0,
      isActive: item.isActive ?? true,
    });
  };

  const handleSave = async () => {
    try {
      if (editingId === 'new') {
        await createMutation.mutateAsync(formData);
        toast.success('Navigation item created');
      } else if (typeof editingId === 'number') {
        await updateMutation.mutateAsync({ id: editingId, data: formData });
        toast.success('Navigation item updated');
      }
      refetch();
      handleCancel();
    } catch (error) {
      toast.error('Failed to save navigation item');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Delete this navigation item?')) {
      try {
        await deleteMutation.mutateAsync({ id });
        toast.success('Navigation item deleted');
        refetch();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ label: '', href: '', sortOrder: 0, isActive: true });
  };

  const toggleActive = async (id: number, isActive: boolean) => {
    try {
      await updateMutation.mutateAsync({ id, data: { isActive: !isActive } });
      refetch();
    } catch (error) {
      toast.error('Failed to update');
    }
  };

  const moveItem = async (id: number, currentOrder: number, direction: 'up' | 'down') => {
    try {
      await updateMutation.mutateAsync({
        id,
        data: { sortOrder: direction === 'up' ? currentOrder - 1 : currentOrder + 1 },
      });
      refetch();
    } catch (error) {
      toast.error('Failed to reorder');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Navigation Menu</h2>
          <p className="text-gray-600">Manage main navigation links</p>
        </div>
        {!editingId && (
          <Button onClick={() => setEditingId('new')}>
            <Plus className="w-4 h-4 mr-2" />
            Add Nav Item
          </Button>
        )}
      </div>

      {editingId && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId === 'new' ? 'New Navigation Item' : 'Edit Navigation Item'}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Label *</Label>
                <Input value={formData.label} onChange={(e) => setFormData({ ...formData, label: e.target.value })} placeholder="e.g., Services" />
              </div>
              <div>
                <Label>Link (href) *</Label>
                <Input value={formData.href} onChange={(e) => setFormData({ ...formData, href: e.target.value })} placeholder="e.g., /services" />
              </div>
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
          <CardTitle className="flex items-center gap-2">
            <Menu className="w-5 h-5" />
            Navigation Preview
          </CardTitle>
          <CardDescription>How the navigation will appear on the website</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 p-4 bg-gray-50 rounded-lg">
            {sortedItems?.filter(item => item.isActive).map((item) => (
              <a key={item.id} href={item.href} className="text-sm font-medium hover:text-purple-600 transition-colors">
                {item.label}
              </a>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-2">
        {sortedItems?.map((item, index) => (
          <Card key={item.id} className={!item.isActive ? 'opacity-60' : ''}>
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex flex-col gap-1">
                    <Button size="sm" variant="ghost" onClick={() => moveItem(item.id, item.sortOrder || 0, 'up')} disabled={index === 0}>
                      <MoveUp className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => moveItem(item.id, item.sortOrder || 0, 'down')} disabled={index === (sortedItems?.length || 0) - 1}>
                      <MoveDown className="w-4 h-4" />
                    </Button>
                  </div>
                  <div>
                    <div className="font-semibold">{item.label}</div>
                    <div className="text-sm text-gray-500">{item.href}</div>
                    <div className="text-xs text-gray-400 mt-1">Order: {item.sortOrder}</div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button size="sm" variant="ghost" onClick={() => toggleActive(item.id, item.isActive ?? true)}>
                    {item.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => handleEdit(item)}><Edit className="w-4 h-4" /></Button>
                  <Button size="sm" variant="ghost" onClick={() => handleDelete(item.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
