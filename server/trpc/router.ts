import { router } from './trpc';
import { authRouter } from './routers/auth';
import { portfolioRouter } from './routers/portfolio';
import { blogRouter } from './routers/blog';
import { teamRouter } from './routers/team';
import { testimonialsRouter } from './routers/testimonials';
import { contactRouter } from './routers/contact';
import { newsletterRouter } from './routers/newsletter';
import { productionServicesRouter } from './routers/productionServices';
import { customerAuthRouter } from './routers/customerAuth';
import { bookingsRouter } from './routers/bookings';
import { paymentsRouter } from './routers/payments';
import { audioTracksRouter } from './routers/audioTracks';
import { exchangeRateRouter } from '../routers/exchangeRate';
import { cmsRouter } from '../routers/cms';
import { settingsRouter } from './routers/settings';

export const appRouter = router({
  auth: authRouter,
  customerAuth: customerAuthRouter,
  bookings: bookingsRouter,
  payments: paymentsRouter,
  portfolio: portfolioRouter,
  blog: blogRouter,
  team: teamRouter,
  testimonials: testimonialsRouter,
  contact: contactRouter,
  newsletter: newsletterRouter,
  productionServices: productionServicesRouter,
  audioTracks: audioTracksRouter,
  exchangeRate: exchangeRateRouter,
  cms: cmsRouter,
  settings: settingsRouter,
});

export type AppRouter = typeof appRouter;
