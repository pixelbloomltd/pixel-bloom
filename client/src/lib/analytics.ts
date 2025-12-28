// Analytics and Performance Monitoring Utilities

export interface PageViewData {
  page: string;
  timestamp: number;
  referrer: string;
  userAgent: string;
}

export interface PerformanceMetrics {
  loadTime: number;
  domContentLoaded: number;
  firstContentfulPaint?: number;
  largestContentfulPaint?: number;
}

// Track page views
export function trackPageView(page: string) {
  const data: PageViewData = {
    page,
    timestamp: Date.now(),
    referrer: document.referrer,
    userAgent: navigator.userAgent,
  };

  // Log to console in development
  if (import.meta.env.DEV) {
    console.log('Page View:', data);
  }

  // In production, send to analytics service
  // Example: Google Analytics, Mixpanel, etc.
  // gtag('event', 'page_view', { page_path: page });
}

// Track custom events
export function trackEvent(category: string, action: string, label?: string, value?: number) {
  const eventData = {
    category,
    action,
    label,
    value,
    timestamp: Date.now(),
  };

  if (import.meta.env.DEV) {
    console.log('Event:', eventData);
  }

  // In production, send to analytics service
  // gtag('event', action, { event_category: category, event_label: label, value });
}

// Measure performance metrics
export function measurePerformance(): PerformanceMetrics | null {
  if (typeof window === 'undefined' || !window.performance) {
    return null;
  }

  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
  const paint = performance.getEntriesByType('paint');

  const metrics: PerformanceMetrics = {
    loadTime: navigation ? navigation.loadEventEnd - navigation.fetchStart : 0,
    domContentLoaded: navigation ? navigation.domContentLoadedEventEnd - navigation.fetchStart : 0,
  };

  // Get paint metrics
  const fcp = paint.find(entry => entry.name === 'first-contentful-paint');
  if (fcp) {
    metrics.firstContentfulPaint = fcp.startTime;
  }

  // Get LCP if available
  try {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1] as any;
      metrics.largestContentfulPaint = lastEntry.renderTime || lastEntry.loadTime;
    });
    observer.observe({ type: 'largest-contentful-paint', buffered: true });
  } catch (e) {
    // LCP not supported
  }

  return metrics;
}

// Initialize analytics (call this in main.tsx)
export function initAnalytics() {
  // Measure initial page load performance
  if (typeof window !== 'undefined') {
    window.addEventListener('load', () => {
      setTimeout(() => {
        const metrics = measurePerformance();
        if (metrics && import.meta.env.DEV) {
          console.log('Performance Metrics:', metrics);
        }
      }, 0);
    });
  }

  // Track initial page view
  trackPageView(window.location.pathname);
}

// Google Analytics integration (uncomment when ready)
export function initGoogleAnalytics(measurementId: string) {
  if (typeof window === 'undefined') return;

  // Load GA script
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  // Initialize GA
  (window as any).dataLayer = (window as any).dataLayer || [];
  function gtag(...args: any[]) {
    (window as any).dataLayer.push(args);
  }
  gtag('js', new Date());
  gtag('config', measurementId);

  // Make gtag available globally
  (window as any).gtag = gtag;
}
