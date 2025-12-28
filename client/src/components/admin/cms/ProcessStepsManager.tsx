import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Edit, Trash2, Save, X, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function ProcessStepsManager() {
  const [editingId, setEditingId] = useState<number | 'new' | null>(null);
  const [filterPage, setFilterPage] = useState<string>('all');
  const [formData, setFormData] = useState({
    pageSlug: '',
    title: '',
    description: '',
    iconName: '',
    sortOrder: 0,
    isActive: true,
  });

  const { data: steps, refetch } = trpc.cms.getAllProcessSteps.useQuery();
  const createMutation = trpc.cms.createProcessStep.useMutation();
  const updateMutation = trpc.cms.updateProcessStep.useMutation();
  const deleteMutation = trpc.cms.deleteProcessStep.useMutation();

  const pages = ['home', 'about', 'services', 'strategy', 'production-hub'];
  const icons = ['Target', 'Lightbulb', 'Users', 'TrendingUp', 'CheckCircle', 'Zap', 'Award', 'Heart'];

  const filteredSteps = steps?.filter((step) =>
    filterPage === 'all' || step.pageSlug === filterPage
  ).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

  const handleEdit = (step: any) => {
    setEditingId(step.id);
    setFormData({
      pageSlug: step.pageSlug,
      title: step.title,
      description: step.description || '',
      iconName: step.iconName || '',
      sortOrder: step.sortOrder || 0,
      isActive: step.isActive ?? true,
    });
  };

  const handleSave = async () => {
    try {
      if (editingId === 'new') {
        await createMutation.mutateAsync(formData);
        toast.success('Process step created');
      } else if (typeof editingId === 'number') {
        await updateMutation.mutateAsync({ id: editingId, data: formData });
        toast.success('Process step updated');
      }
      refetch();
      handleCancel();
    } catch (error) {
      toast.error('Failed to save process step');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Delete this process step?')) {
      try {
        await deleteMutation.mutateAsync({ id });
        toast.success('Process step deleted');
        refetch();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ pageSlug: '', title: '', description: '', iconName: '', sortOrder: 0, isActive: true });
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
          <h2 className="text-2xl font-bold">Process Steps</h2>
          <p className="text-gray-600">Manage process/workflow steps</p>
        </div>
        {!editingId && (
          <Button onClick={() => setEditingId('new')}>
            <Plus className="w-4 h-4 mr-2" />
            Add Step
          </Button>
        )}
      </div>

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
                  <SelectItem key={page} value={page}>{page}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {editingId && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId === 'new' ? 'New Process Step' : 'Edit Process Step'}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Page *</Label>
                <Select value={formData.pageSlug} onValueChange={(value) => setFormData({ ...formData, pageSlug: value })}>
                  <SelectTrigger><SelectValue placeholder="Select page" /></SelectTrigger>
                  <SelectContent>
                    {pages.map((page) => (
                      <SelectItem key={page} value={page}>{page}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Icon</Label>
                <Select value={formData.iconName} onValueChange={(value) => setFormData({ ...formData, iconName: value })}>
                  <SelectTrigger><SelectValue placeholder="Select icon" /></SelectTrigger>
                  <SelectContent>
                    {icons.map((icon) => (
                      <SelectItem key={icon} value={icon}>{icon}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Title *</Label>
              <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="Step title" />
            </div>

            <div>
              <Label>Description</Label>
              <Textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} />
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSteps?.map((step) => (
          <Card key={step.id} className={!step.isActive ? 'opacity-60' : ''}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded">{step.pageSlug}</span>
                    <span className="px-2 py-1 text-xs bg-gray-100 rounded">Order: {step.sortOrder}</span>
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                  {step.description && <p className="text-sm text-gray-600 mt-2">{step.description}</p>}
                  {step.iconName && <p className="text-xs text-gray-500 mt-1">Icon: {step.iconName}</p>}
                </div>
                <div className="flex gap-1">
                  <Button size="sm" variant="ghost" onClick={() => toggleActive(step.id, step.isActive ?? true)}>
                    {step.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => handleEdit(step)}><Edit className="w-4 h-4" /></Button>
                  <Button size="sm" variant="ghost" onClick={() => handleDelete(step.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
