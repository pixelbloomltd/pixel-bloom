import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import CustomCursor from "./components/CustomCursor";
import AudioPlayer from "./components/AudioPlayer";
import About from "./pages/About";
import Work from "./pages/Work";
import PortfolioDetail from "./pages/PortfolioDetail";
import Strategy from "./pages/Strategy";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import { ProductionHubPlaceholder } from "./pages/Placeholders";
import Quiz from "./pages/Quiz";
import Blueprint from "./pages/Blueprint";
import ThankYou from "./pages/ThankYou";
import ProductionHub from "./pages/ProductionHub";
import ServiceDetail from "./pages/ServiceDetail";
import AdminLogin from "./pages/admin/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminPortfolio from "./pages/admin/Portfolio";
import AdminTeam from "./pages/admin/Team";
import AdminBlog from "./pages/admin/Blog";
import AdminTestimonials from "./pages/admin/Testimonials";
import AdminProductionServices from "./pages/admin/ProductionServices";
import BookingConfirm from "./pages/BookingConfirm";
import Booking from "./pages/Booking";
import AdminAudioTracks from "./pages/admin/AudioTracks";
import AdminExchangeRates from "./pages/admin/ExchangeRates";
import AdminContentManagement from "./pages/admin/ContentManagement";
import AdminBookings from "./pages/admin/Bookings";
import AdminSettings from "./pages/admin/Settings";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/about"} component={About} />
      <Route path={"/work"} component={Work} />
      <Route path="/work/:id" component={PortfolioDetail} />
      <Route path={"/services"} component={Services} />
      <Route path={"/strategy"} component={Strategy} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/contact" component={Contact} />
      <Route path="/quiz" component={Quiz} />
      <Route path="/blueprint/:resultId" component={Blueprint} />
      <Route path="/thank-you" component={ThankYou} />
      <Route path="/production-hub" component={ProductionHub} />
      <Route path="/production-hub/:service" component={ServiceDetail} />
      <Route path="/booking" component={Booking} />
      <Route path="/booking/confirm/:bookingId" component={BookingConfirm} />
      {/* Admin routes */}
      <Route path="/admin" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/portfolio" component={AdminPortfolio} />
      <Route path="/admin/team" component={AdminTeam} />
      <Route path="/admin/production-services" component={AdminProductionServices} />
      <Route path="/admin/blog" component={AdminBlog} />
      <Route path="/admin/testimonials" component={AdminTestimonials} />
      <Route path="/admin/audio-tracks" component={AdminAudioTracks} />
      <Route path="/admin/content" component={AdminContentManagement} />
      <Route path="/admin/exchange-rates" component={AdminExchangeRates} />
      <Route path="/admin/bookings" component={AdminBookings} />
      <Route path="/admin/settings" component={AdminSettings} />
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <CustomCursor />
          <Toaster />
          <Router />
          <AudioPlayer />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
