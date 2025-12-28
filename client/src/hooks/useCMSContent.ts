import { trpc } from '@/lib/trpc';

export function useHeroSection(pageSlug: string) {
  const { data, isLoading, error } = trpc.cms.getHeroSection.useQuery({ pageSlug });
  return { hero: data, isLoading, error };
}

export function usePageSections(pageSlug: string) {
  const { data, isLoading, error } = trpc.cms.getPageSections.useQuery({ pageSlug });
  return { sections: data || [], isLoading, error };
}

export function usePageSection(pageSlug: string, sectionKey: string) {
  const { data, isLoading, error } = trpc.cms.getPageSection.useQuery({ pageSlug, sectionKey });
  return { section: data, isLoading, error };
}

export function useSiteSettings() {
  const { data, isLoading, error } = trpc.cms.getSiteSettings.useQuery();
  
  const settingsMap = data?.reduce((acc, setting) => {
    acc[setting.settingKey] = setting.settingValue || '';
    return acc;
  }, {} as Record<string, string>) || {};
  
  return { settings: settingsMap, isLoading, error };
}

export function useFAQs(pageSlug?: string) {
  const { data, isLoading, error } = trpc.cms.getFAQs.useQuery({ pageSlug });
  return { faqs: data || [], isLoading, error };
}

export function useStats(pageSlug?: string) {
  const { data, isLoading, error } = trpc.cms.getStats.useQuery({ pageSlug });
  return { stats: data || [], isLoading, error };
}

export function useProcessSteps(pageSlug: string) {
  const { data, isLoading, error } = trpc.cms.getProcessSteps.useQuery({ pageSlug });
  return { steps: data || [], isLoading, error };
}

export function useNavigationItems() {
  const { data, isLoading, error } = trpc.cms.getNavigationItems.useQuery();
  return { navItems: data || [], isLoading, error };
}

export function useSocialLinks() {
  const { data, isLoading, error } = trpc.cms.getSocialLinks.useQuery();
  return { socialLinks: data || [], isLoading, error };
}
