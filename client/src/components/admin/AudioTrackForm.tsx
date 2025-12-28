import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trpc } from '@/lib/trpc';

const trackSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  artist: z.string().min(1, 'Artist is required'),
  album: z.string().optional(),
  duration: z.number().optional(),
  audioUrl: z.string().url('Must be a valid URL'),
  coverImage: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  genre: z.string().optional(),
  releaseYear: z.number().min(1900).max(2100).optional(),
  description: z.string().optional(),
  sortOrder: z.number().default(0),
  isActive: z.boolean().default(true),
});

type TrackFormData = z.infer<typeof trackSchema>;

interface AudioTrackFormProps {
  track?: any;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AudioTrackForm({ track, onClose, onSuccess }: AudioTrackFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createMutation = trpc.audioTracks.create.useMutation();
  const updateMutation = trpc.audioTracks.update.useMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<TrackFormData>({
    resolver: zodResolver(trackSchema),
    defaultValues: track
      ? {
          title: track.title,
          artist: track.artist,
          album: track.album || '',
          duration: track.duration || undefined,
          audioUrl: track.audioUrl,
          coverImage: track.coverImage || '',
          genre: track.genre || '',
          releaseYear: track.releaseYear || undefined,
          description: track.description || '',
          sortOrder: track.sortOrder || 0,
          isActive: Boolean(track.isActive),
        }
      : {
          title: '',
          artist: '',
          album: '',
          audioUrl: '',
          coverImage: '',
          genre: '',
          sortOrder: 0,
          isActive: true,
        },
  });

  const onSubmit = async (data: TrackFormData) => {
    setIsSubmitting(true);
    try {
      if (track) {
        await updateMutation.mutateAsync({ id: track.id, ...data });
      } else {
        await createMutation.mutateAsync(data);
      }
      onSuccess();
      onClose();
    } catch (error) {
      console.error('Error saving track:', error);
      alert('Failed to save track. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 rounded-t-2xl flex justify-between items-center">
          <h2 className="text-2xl font-bold">
            {track ? 'Edit Track' : 'Add New Track'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Track Title *
            </label>
            <input
              {...register('title')}
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="e.g., Sunset Vibes"
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
            )}
          </div>

          {/* Artist */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Artist *
            </label>
            <input
              {...register('artist')}
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="e.g., Pixel Bloom Studios"
            />
            {errors.artist && (
              <p className="text-red-500 text-sm mt-1">{errors.artist.message}</p>
            )}
          </div>

          {/* Album & Genre */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Album
              </label>
              <input
                {...register('album')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., Creative Sessions Vol. 1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Genre
              </label>
              <input
                {...register('genre')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., Electronic"
              />
            </div>
          </div>

          {/* Duration & Release Year */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Duration (seconds)
              </label>
              <input
                {...register('duration', { valueAsNumber: true })}
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., 180"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Release Year
              </label>
              <input
                {...register('releaseYear', { valueAsNumber: true })}
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., 2024"
              />
            </div>
          </div>

          {/* Audio URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Audio File URL *
            </label>
            <input
              {...register('audioUrl')}
              type="url"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="https://example.com/audio.mp3"
            />
            {errors.audioUrl && (
              <p className="text-red-500 text-sm mt-1">{errors.audioUrl.message}</p>
            )}
            <p className="text-gray-500 text-sm mt-1">
              Upload audio file to a hosting service and paste the URL here
            </p>
          </div>

          {/* Cover Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cover Image URL
            </label>
            <input
              {...register('coverImage')}
              type="url"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="https://example.com/cover.jpg"
            />
            {errors.coverImage && (
              <p className="text-red-500 text-sm mt-1">{errors.coverImage.message}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              {...register('description')}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Optional description or notes about the track"
            />
          </div>

          {/* Sort Order & Active */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort Order
              </label>
              <input
                {...register('sortOrder', { valueAsNumber: true })}
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="0"
              />
              <p className="text-gray-500 text-sm mt-1">
                Lower numbers appear first in playlist
              </p>
            </div>
            <div>
              <label className="flex items-center space-x-2 mt-8">
                <input
                  {...register('isActive')}
                  type="checkbox"
                  className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
                />
                <span className="text-sm font-medium text-gray-700">
                  Active (visible in player)
                </span>
              </label>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="flex-1"
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : track ? 'Update Track' : 'Add Track'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
