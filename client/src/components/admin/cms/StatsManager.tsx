import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Edit, Trash2, Save, X, TrendingUp, Eye, EyeOff, MoveUp, MoveDown } from 'lucide-react';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function StatsManager() {
  const [editingId, setEditingId] = useState<number | 'new' | null>(null);
  const [filterPage, setFilterPage] = useState<string>('all');
  const [formData, setFormData] = useState({
    label: '',
    value: '',
    suffix: '',
    iconName: '',
    pageSlug: '',
    sortOrder: 0,
    isActive: true,
  });

  const { data: stats, refetch } = trpc.cms.getAllStats.useQuery();
  const createMutation = trpc.cms.createStat.useMutation();
  const updateMutation = trpc.cms.updateStat.useMutation();
  const deleteMutation = trpc.cms.deleteStat.useMutation();

  const pages = ['home', 'about', 'services', 'work', 'contact', 'production-hub'];
  const icons = ['Briefcase', 'Users', 'Award', 'Heart', 'CheckCircle', 'Star', 'Globe', 'TrendingUp', 'Target', 'Zap'];

  const filteredStats = stats?.filter((stat) => 
    filterPage === 'all' || stat.pageSlug === filterPage
  ).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

  const handleEdit = (stat: any) => {
    setEditingId(stat.id);
    setFormData({
      label: stat.label,
      value: stat.value,
      suffix: stat.suffix || '',
      iconName: stat.iconName || '',
      pageSlug: stat.pageSlug || '',
      sortOrder: stat.sortOrder || 0,
      isActive: stat.isActive ?? true,
    });
  };

  const handleSave = async () => {
    try {
      if (editingId === 'new') {
        await createMutation.mutateAsync(formData);
        toast.success('Stat created successfully');
      } else if (typeof editingId === 'number') {
        await updateMutation.mutateAsync({
          id: editingId,
          data: formData,
        });
        toast.success('Stat updated successfully');
      }
      refetch();
      handleCancel();
    } catch (error) {
      toast.error('Failed to save stat');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this stat?')) {
      try {
        await deleteMutation.mutateAsync({ id });
        toast.success('Stat deleted successfully');
        refetch();
      } catch (error) {
        toast.error('Failed to delete stat');
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      label: '',
      value: '',
      suffix: '',
      iconName: '',
      pageSlug: '',
      sortOrder: 0,
      isActive: true,
    });
  };

  const toggleActive = async (id: number, isActive: boolean) => {
    try {
      await updateMutation.mutateAsync({
        id,
        data: { isActive: !isActive },
      });
      toast.success(`Stat ${!isActive ? 'activated' : 'deactivated'}`);
      refetch();
    } catch (error) {
      toast.error('Failed to update stat status');
    }
  };

  const moveStat = async (id: number, currentOrder: number, direction: 'up' | 'down') => {
    const newOrder = direction === 'up' ? currentOrder - 1 : currentOrder + 1;
    try {
      await updateMutation.mutateAsync({
        id,
        data: { sortOrder: newOrder },
      });
      refetch();
    } catch (error) {
      toast.error('Failed to reorder stat');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Stats & Numbers</h2>
          <p className="text-gray-600">Manage statistics displayed on your website</p>
        </div>
        {!editingId && (
          <Button onClick={() => setEditingId('new')}>
            <Plus className="w-4 h-4 mr-2" />
            Add Stat
          </Button>
        )}
      </div>

      {/* Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <Label>Filter by Page:</Label>
            <Select value={filterPage} onValueChange={setFilterPage}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Pages</SelectItem>
                {pages.map((page) => (
                  <SelectItem key={page} value={page}>
                    {page}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Edit Form */}
      {editingId && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId === 'new' ? 'New Stat' : 'Edit Stat'}</CardTitle>
            <CardDescription>Configure the statistic content and display</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Label *</Label>
                <Input
                  value={formData.label}
                  onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                  placeholder="e.g., Projects Completed"
                />
              </div>
              <div>
                <Label>Value *</Label>
                <Input
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                  placeholder="e.g., 500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label>Suffix</Label>
                <Input
                  value={formData.suffix}
                  onChange={(e) => setFormData({ ...formData, suffix: e.target.value })}
                  placeholder="e.g., +, %, K"
                />
              </div>
              <div>
                <Label>Icon</Label>
                <Select
                  value={formData.iconName}
                  onValueChange={(value) => setFormData({ ...formData, iconName: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select icon" />
                  </SelectTrigger>
                  <SelectContent>
                    {icons.map((icon) => (
                      <SelectItem key={icon} value={icon}>
                        {icon}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Page</Label>
                <Select
                  value={formData.pageSlug}
                  onValueChange={(value) => setFormData({ ...formData, pageSlug: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select page" />
                  </SelectTrigger>
                  <SelectContent>
                    {pages.map((page) => (
                      <SelectItem key={page} value={page}>
                        {page}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Sort Order</Label>
              <Input
                type="number"
                value={formData.sortOrder}
                onChange={(e) => setFormData({ ...formData, sortOrder: parseInt(e.target.value) })}
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="isActive"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="rounded"
              />
              <Label htmlFor="isActive" className="cursor-pointer">
                Active (visible on website)
              </Label>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSave} disabled={createMutation.isPending || updateMutation.isPending}>
                <Save className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button variant="outline" onClick={handleCancel}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Preview</CardTitle>
          <CardDescription>How stats will appear on the website</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {filteredStats?.filter(s => s.isActive).slice(0, 4).map((stat) => (
              <div key={stat.id} className="text-center">
                <div className="text-3xl font-bold text-purple-600">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStats?.map((stat, index) => (
          <Card key={stat.id} className={!stat.isActive ? 'opacity-60' : ''}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {stat.pageSlug && (
                      <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded">
                        {stat.pageSlug}
                      </span>
                    )}
                    <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                      Order: {stat.sortOrder}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-purple-600">
                    {stat.value}{stat.suffix}
                  </div>
                  <CardTitle className="text-sm mt-1">{stat.label}</CardTitle>
                  {stat.iconName && (
                    <p className="text-xs text-gray-500 mt-1">Icon: {stat.iconName}</p>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => moveStat(stat.id, stat.sortOrder || 0, 'up')}
                    disabled={index === 0}
                  >
                    <MoveUp className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => toggleActive(stat.id, stat.isActive ?? true)}
                  >
                    {stat.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => handleEdit(stat)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => handleDelete(stat.id)}>
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => moveStat(stat.id, stat.sortOrder || 0, 'down')}
                    disabled={index === (filteredStats?.length || 0) - 1}
                  >
                    <MoveDown className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {filteredStats?.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-gray-500">
            No stats found for this page. Create your first stat to get started.
          </CardContent>
        </Card>
      )}
    </div>
  );
}
