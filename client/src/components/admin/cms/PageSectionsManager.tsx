import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Edit, Trash2, Save, X, Eye, EyeOff, FileText } from 'lucide-react';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function PageSectionsManager() {
  const [editingId, setEditingId] = useState<number | 'new' | null>(null);
  const [filterPage, setFilterPage] = useState<string>('all');
  const [formData, setFormData] = useState({
    pageSlug: '',
    sectionKey: '',
    sectionType: 'text',
    title: '',
    subtitle: '',
    description: '',
    content: '',
    backgroundType: 'none',
    backgroundValue: '',
    sortOrder: 0,
    isActive: true,
  });

  const { data: sections, refetch } = trpc.cms.getAllPageSections.useQuery();
  const createMutation = trpc.cms.createPageSection.useMutation();
  const updateMutation = trpc.cms.updatePageSection.useMutation();
  const deleteMutation = trpc.cms.deletePageSection.useMutation();

  const pages = ['home', 'about', 'services', 'work', 'strategy', 'contact', 'production-hub'];
  const sectionTypes = ['text', 'grid', 'list', 'hero', 'cta', 'feature', 'testimonial'];

  const filteredSections = sections?.filter((section) =>
    filterPage === 'all' || section.pageSlug === filterPage
  ).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

  const groupedSections = filteredSections?.reduce((acc, section) => {
    const page = section.pageSlug || 'unknown';
    if (!acc[page]) acc[page] = [];
    acc[page].push(section);
    return acc;
  }, {} as Record<string, typeof sections>);

  const handleEdit = (section: any) => {
    setEditingId(section.id);
    setFormData({
      pageSlug: section.pageSlug,
      sectionKey: section.sectionKey,
      sectionType: section.sectionType,
      title: section.title || '',
      subtitle: section.subtitle || '',
      description: section.description || '',
      content: section.content || '',
      backgroundType: section.backgroundType || 'none',
      backgroundValue: section.backgroundValue || '',
      sortOrder: section.sortOrder || 0,
      isActive: section.isActive ?? true,
    });
  };

  const handleSave = async () => {
    try {
      if (editingId === 'new') {
        await createMutation.mutateAsync(formData);
        toast.success('Section created successfully');
      } else if (typeof editingId === 'number') {
        await updateMutation.mutateAsync({
          id: editingId,
          data: formData,
        });
        toast.success('Section updated successfully');
      }
      refetch();
      handleCancel();
    } catch (error) {
      toast.error('Failed to save section');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this section?')) {
      try {
        await deleteMutation.mutateAsync({ id });
        toast.success('Section deleted successfully');
        refetch();
      } catch (error) {
        toast.error('Failed to delete section');
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      pageSlug: '',
      sectionKey: '',
      sectionType: 'text',
      title: '',
      subtitle: '',
      description: '',
      content: '',
      backgroundType: 'none',
      backgroundValue: '',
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
      toast.success(`Section ${!isActive ? 'activated' : 'deactivated'}`);
      refetch();
    } catch (error) {
      toast.error('Failed to update section status');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Page Sections</h2>
          <p className="text-gray-600">Manage content sections for all pages</p>
        </div>
        {!editingId && (
          <Button onClick={() => setEditingId('new')}>
            <Plus className="w-4 h-4 mr-2" />
            Add Section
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
            <CardTitle>{editingId === 'new' ? 'New Page Section' : 'Edit Page Section'}</CardTitle>
            <CardDescription>Configure the section content and layout</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label>Page *</Label>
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
              <div>
                <Label>Section Key *</Label>
                <Input
                  value={formData.sectionKey}
                  onChange={(e) => setFormData({ ...formData, sectionKey: e.target.value })}
                  placeholder="e.g., services_intro"
                />
              </div>
              <div>
                <Label>Section Type *</Label>
                <Select
                  value={formData.sectionType}
                  onValueChange={(value) => setFormData({ ...formData, sectionType: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {sectionTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Title</Label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Section title"
                />
              </div>
              <div>
                <Label>Subtitle</Label>
                <Input
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  placeholder="Section subtitle"
                />
              </div>
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Section description"
                rows={3}
              />
            </div>

            <div>
              <Label>Content (JSON or text)</Label>
              <Textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder='{"items": [...]} or plain text'
                rows={5}
                className="font-mono text-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Background Type</Label>
                <Select
                  value={formData.backgroundType}
                  onValueChange={(value) => setFormData({ ...formData, backgroundType: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="color">Color</SelectItem>
                    <SelectItem value="gradient">Gradient</SelectItem>
                    <SelectItem value="image">Image</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Background Value</Label>
                <Input
                  value={formData.backgroundValue}
                  onChange={(e) => setFormData({ ...formData, backgroundValue: e.target.value })}
                  placeholder="e.g., #FFFFFF or /images/bg.jpg"
                />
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

      {/* Grouped List by Page */}
      <div className="space-y-6">
        {Object.entries(groupedSections || {}).map(([page, pageSections]) => (
          <Card key={page}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                {page} Page
                <span className="ml-auto text-sm font-normal text-gray-500">
                  {pageSections.length} sections
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pageSections.map((section) => (
                  <div
                    key={section.id}
                    className={`p-4 border rounded-lg ${!section.isActive ? 'opacity-60 bg-gray-50' : 'bg-white'}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded">
                            {section.sectionType}
                          </span>
                          <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded">
                            {section.sectionKey}
                          </span>
                          <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                            Order: {section.sortOrder}
                          </span>
                        </div>
                        <h4 className="font-semibold">{section.title || 'Untitled Section'}</h4>
                        {section.subtitle && (
                          <p className="text-sm text-gray-600 mt-1">{section.subtitle}</p>
                        )}
                        {section.description && (
                          <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                            {section.description}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => toggleActive(section.id, section.isActive ?? true)}
                        >
                          {section.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => handleEdit(section)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => handleDelete(section.id)}>
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSections?.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-gray-500">
            No sections found. Create your first section to get started.
          </CardContent>
        </Card>
      )}
    </div>
  );
}
