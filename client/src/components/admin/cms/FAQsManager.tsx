import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Edit, Trash2, Save, X, Search, ChevronDown, ChevronUp, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function FAQsManager() {
  const [editingId, setEditingId] = useState<number | 'new' | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPage, setFilterPage] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    question: '',
    answer: '',
    category: '',
    pageSlug: '',
    sortOrder: 0,
    isActive: true,
  });

  const { data: faqs, refetch } = trpc.cms.getAllFAQs.useQuery();
  const createMutation = trpc.cms.createFAQ.useMutation();
  const updateMutation = trpc.cms.updateFAQ.useMutation();
  const deleteMutation = trpc.cms.deleteFAQ.useMutation();

  const pages = ['home', 'about', 'services', 'work', 'contact', 'production-hub'];
  const categories = Array.from(new Set(faqs?.map((f) => f.category).filter(Boolean)));

  const filteredFAQs = faqs?.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPage = filterPage === 'all' || faq.pageSlug === filterPage;
    const matchesCategory = filterCategory === 'all' || faq.category === filterCategory;
    return matchesSearch && matchesPage && matchesCategory;
  });

  const handleEdit = (faq: any) => {
    setEditingId(faq.id);
    setFormData({
      question: faq.question,
      answer: faq.answer,
      category: faq.category || '',
      pageSlug: faq.pageSlug || '',
      sortOrder: faq.sortOrder || 0,
      isActive: faq.isActive ?? true,
    });
  };

  const handleSave = async () => {
    try {
      if (editingId === 'new') {
        await createMutation.mutateAsync(formData);
        toast.success('FAQ created successfully');
      } else if (typeof editingId === 'number') {
        await updateMutation.mutateAsync({
          id: editingId,
          data: formData,
        });
        toast.success('FAQ updated successfully');
      }
      refetch();
      handleCancel();
    } catch (error) {
      toast.error('Failed to save FAQ');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this FAQ?')) {
      try {
        await deleteMutation.mutateAsync({ id });
        toast.success('FAQ deleted successfully');
        refetch();
      } catch (error) {
        toast.error('Failed to delete FAQ');
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      question: '',
      answer: '',
      category: '',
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
      toast.success(`FAQ ${!isActive ? 'activated' : 'deactivated'}`);
      refetch();
    } catch (error) {
      toast.error('Failed to update FAQ status');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">FAQs</h2>
          <p className="text-gray-600">Manage frequently asked questions</p>
        </div>
        {!editingId && (
          <Button onClick={() => setEditingId('new')}>
            <Plus className="w-4 h-4 mr-2" />
            Add FAQ
          </Button>
        )}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search FAQs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Label>Filter by Page</Label>
              <Select value={filterPage} onValueChange={setFilterPage}>
                <SelectTrigger>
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
            <div>
              <Label>Filter by Category</Label>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat!}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Edit Form */}
      {editingId && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId === 'new' ? 'New FAQ' : 'Edit FAQ'}</CardTitle>
            <CardDescription>Configure the FAQ content and settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Question *</Label>
              <Input
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                placeholder="Enter the question"
              />
            </div>

            <div>
              <Label>Answer *</Label>
              <Textarea
                value={formData.answer}
                onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                placeholder="Enter the answer"
                rows={4}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label>Category</Label>
                <Input
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g., Services, Pricing"
                />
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
              <div>
                <Label>Sort Order</Label>
                <Input
                  type="number"
                  value={formData.sortOrder}
                  onChange={(e) => setFormData({ ...formData, sortOrder: parseInt(e.target.value) })}
                />
              </div>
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

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{faqs?.length || 0}</div>
            <div className="text-sm text-gray-600">Total FAQs</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">
              {faqs?.filter((f) => f.isActive).length || 0}
            </div>
            <div className="text-sm text-gray-600">Active</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-400">
              {faqs?.filter((f) => !f.isActive).length || 0}
            </div>
            <div className="text-sm text-gray-600">Inactive</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-600">
              {categories.length}
            </div>
            <div className="text-sm text-gray-600">Categories</div>
          </CardContent>
        </Card>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filteredFAQs?.map((faq) => (
          <Card key={faq.id} className={!faq.isActive ? 'opacity-60' : ''}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {faq.category && (
                      <span className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded">
                        {faq.category}
                      </span>
                    )}
                    {faq.pageSlug && (
                      <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded">
                        {faq.pageSlug}
                      </span>
                    )}
                    <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                      Order: {faq.sortOrder}
                    </span>
                  </div>
                  <CardTitle className="text-lg cursor-pointer" onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}>
                    {faq.question}
                  </CardTitle>
                </div>
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => toggleActive(faq.id, faq.isActive ?? true)}
                  >
                    {faq.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => handleEdit(faq)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => handleDelete(faq.id)}>
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
                  >
                    {expandedId === faq.id ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            </CardHeader>
            {expandedId === faq.id && (
              <CardContent>
                <p className="text-gray-700 whitespace-pre-wrap">{faq.answer}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {filteredFAQs?.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-gray-500">
            No FAQs found. {searchTerm || filterPage !== 'all' || filterCategory !== 'all' ? 'Try adjusting your filters.' : 'Create your first FAQ to get started.'}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
