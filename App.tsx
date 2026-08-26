/**
 * Ametyst Design Note: routing protects the full editorial narrative while ensuring
 * both menu pages are first-class destinations with a consistent premium masthead.
 */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import DailyMenuPage from "./pages/DailyMenuPage";
import FullMenuPage from "./pages/FullMenuPage";
import Home from "./pages/Home";

function Router() {
  return <Switch><Route path="/" component={Home} /><Route path="/denne-menu" component={DailyMenuPage} /><Route path="/jedalny-listok" component={FullMenuPage} /><Route path="/404" component={NotFound} /><Route component={NotFound} /></Switch>;
}

function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster /><Router /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}

export default App;

