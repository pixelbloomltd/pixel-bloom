import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { toast } from 'sonner';

export default function HeroSectionsManager() {
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [uploadMethod, setUploadMethod] = useState<'url' | 'upload'>('url');
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    pageSlug: '',
    heading: '',
    subheading: '',
    description: '',
    ctaText: '',
    ctaLink: '',
    backgroundType: 'color',
    backgroundValue: '',
    mediaUrl: '',
  });

  const { data: heroSections, refetch } = trpc.cms.getAllHeroSections.useQuery();
  const createMutation = trpc.cms.createHeroSection.useMutation();
  const updateMutation = trpc.cms.updateHeroSection.useMutation();
  const deleteMutation = trpc.cms.deleteHeroSection.useMutation();

  const handleEdit = (hero: any) => {
    setEditingSlug(hero.pageSlug);
    setFormData({
      pageSlug: hero.pageSlug,
      heading: hero.heading || '',
      subheading: hero.subheading || '',
      description: hero.description || '',
      ctaText: hero.ctaText || '',
      ctaLink: hero.ctaLink || '',
      backgroundType: hero.backgroundType || 'color',
      backgroundValue: hero.backgroundValue || '',
      mediaUrl: hero.mediaUrl || '',
    });
  };

  const handleSave = async () => {
    try {
      if (editingSlug) {
        await updateMutation.mutateAsync({
          pageSlug: editingSlug,
          data: formData,
        });
        toast.success('Hero section updated successfully');
      } else {
        await createMutation.mutateAsync(formData);
        toast.success('Hero section created successfully');
      }
      refetch();
      handleCancel();
    } catch (error) {
      toast.error('Failed to save hero section');
    }
  };

  const handleDelete = async (pageSlug: string) => {
    if (confirm('Are you sure you want to delete this hero section?')) {
      try {
        await deleteMutation.mutateAsync({ pageSlug });
        toast.success('Hero section deleted successfully');
        refetch();
      } catch (error) {
        toast.error('Failed to delete hero section');
      }
    }
  };

  const handleCancel = () => {
    setEditingSlug(null);
    setFormData({
      pageSlug: '',
      heading: '',
      subheading: '',
      description: '',
      ctaText: '',
      ctaLink: '',
      backgroundType: 'color',
      backgroundValue: '',
      mediaUrl: '',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Hero Sections</h2>
          <p className="text-gray-600">Manage hero sections for all pages</p>
        </div>
        {!editingSlug && (
          <Button onClick={() => setEditingSlug('new')}>
            <Plus className="w-4 h-4 mr-2" />
            Add Hero Section
          </Button>
        )}
      </div>

      {/* Edit Form */}
      {editingSlug && (
        <Card>
          <CardHeader>
            <CardTitle>{editingSlug === 'new' ? 'New Hero Section' : `Edit: ${editingSlug}`}</CardTitle>
            <CardDescription>Configure the hero section content</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Page Slug</Label>
                <Input
                  value={formData.pageSlug}
                  onChange={(e) => setFormData({ ...formData, pageSlug: e.target.value })}
                  placeholder="e.g., home, about, services"
                  disabled={editingSlug !== 'new'}
                />
              </div>
              <div>
                <Label>Subheading</Label>
                <Input
                  value={formData.subheading}
                  onChange={(e) => setFormData({ ...formData, subheading: e.target.value })}
                  placeholder="Optional subheading"
                />
              </div>
            </div>

            <div>
              <Label>Heading</Label>
              <Input
                value={formData.heading}
                onChange={(e) => setFormData({ ...formData, heading: e.target.value })}
                placeholder="Main heading text"
              />
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Hero description"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>CTA Button Text</Label>
                <Input
                  value={formData.ctaText}
                  onChange={(e) => setFormData({ ...formData, ctaText: e.target.value })}
                  placeholder="e.g., Get Started"
                />
              </div>
              <div>
                <Label>CTA Button Link</Label>
                <Input
                  value={formData.ctaLink}
                  onChange={(e) => setFormData({ ...formData, ctaLink: e.target.value })}
                  placeholder="e.g., /contact"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Background Type</Label>
                <select
                  className="w-full border rounded-md px-3 py-2"
                  value={formData.backgroundType}
                  onChange={(e) => setFormData({ ...formData, backgroundType: e.target.value })}
                >
                  <option value="color">Color</option>
                  <option value="gradient">Gradient</option>
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
              </div>
              <div>
                <Label>Background Value</Label>
                <Input
                  value={formData.backgroundValue}
                  onChange={(e) => setFormData({ ...formData, backgroundValue: e.target.value })}
                  placeholder="e.g., #FFFFFF or from-blue-600 to-purple-600"
                />
              </div>
            </div>

            <div>
              <Label>
                Media Image
                <span className="ml-2 text-xs text-gray-500">(Recommended: 1920x1080px for hero images)</span>
              </Label>
              
              {/* Toggle between Upload and URL */}
              <div className="flex gap-2 mb-2">
                <Button
                  type="button"
                  variant={uploadMethod === 'upload' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setUploadMethod('upload')}
                >
                  Upload Image
                </Button>
                <Button
                  type="button"
                  variant={uploadMethod === 'url' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setUploadMethod('url')}
                >
                  Use URL
                </Button>
              </div>

              {uploadMethod === 'upload' ? (
                <div className="space-y-2">
                  <div
                    className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-500 transition-colors cursor-pointer"
                    onClick={() => document.getElementById('hero-image-upload')?.click()}
                  >
                    <input
                      id="hero-image-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;

                        // Validate file size (5MB max)
                        if (file.size > 5 * 1024 * 1024) {
                          toast.error('File size must be less than 5MB');
                          return;
                        }

                        setUploading(true);
                        try {
                          const formData = new FormData();
                          formData.append('file', file);

                          const response = await fetch('http://localhost:5001/api/upload', {
                            method: 'POST',
                            body: formData,
                          });

                          if (!response.ok) throw new Error('Upload failed');

                          const data = await response.json();
                          setFormData(prev => ({ ...prev, mediaUrl: data.url }));
                          toast.success('Image uploaded successfully');
                        } catch (error) {
                          toast.error('Failed to upload image');
                        } finally {
                          setUploading(false);
                        }
                      }}
                    />
                    {uploading ? (
                      <p className="text-gray-600">Uploading...</p>
                    ) : (
                      <>
                        <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                        <p className="text-sm text-gray-500">PNG, JPG, JPEG, GIF, WEBP (max 5MB)</p>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <Input
                  value={formData.mediaUrl}
                  onChange={(e) => setFormData({ ...formData, mediaUrl: e.target.value })}
                  placeholder="Enter image URL (e.g., /images/hero-bg.jpg)"
                />
              )}
              {formData.mediaUrl && (
                <div className="mt-2 space-y-2">
                  <img
                    src={formData.mediaUrl}
                    alt="Preview"
                    className="w-full h-32 object-cover rounded border"
                    onLoad={(e) => {
                      const img = e.currentTarget as HTMLImageElement;
                      const dimensions = `${img.naturalWidth}x${img.naturalHeight}px`;
                      const info = img.nextElementSibling;
                      if (info) {
                        info.textContent = `📐 ${dimensions}`;
                      }
                    }}
                    onError={(e) => {
                      const img = e.currentTarget as HTMLImageElement;
                      img.style.display = 'none';
                    }}
                  />
                  <p className="text-xs text-gray-500 font-mono">Loading...</p>
                </div>
              )}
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

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {heroSections?.map((hero) => (
          <Card key={hero.pageSlug}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{hero.pageSlug}</CardTitle>
                  <CardDescription className="text-sm mt-1">{hero.heading}</CardDescription>
                </div>
                <div className="flex gap-1">
                  <Button size="sm" variant="ghost" onClick={() => handleEdit(hero)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(hero.pageSlug)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-gray-600 space-y-1">
                {hero.subheading && <p className="font-medium">{hero.subheading}</p>}
                {hero.description && <p className="line-clamp-2">{hero.description}</p>}
                {hero.ctaText && (
                  <p className="text-purple-600">
                    Button: {hero.ctaText} → {hero.ctaLink}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
