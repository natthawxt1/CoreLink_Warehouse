import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

// Pages
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import InventoryPage from "./pages/InventoryPage";
import ReceivingPage from "./pages/ReceivingPage";
import PickingPage from "./pages/PickingPage";
import TransferPage from "./pages/TransferPage";
import ReportsPage from "./pages/ReportsPage";
import PlaceholderPage from "./pages/PlaceholderPage";

function Router() {
  return (
    <Switch>
      {/* Public */}
      <Route path="/" component={LoginPage} />
      <Route path="/login" component={LoginPage} />

      {/* Dashboard */}
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/dashboard/inventory" component={InventoryPage} />
      <Route path="/dashboard/receiving" component={ReceivingPage} />
      <Route path="/dashboard/picking" component={PickingPage} />
      <Route path="/dashboard/transfer" component={TransferPage} />
      <Route path="/dashboard/reports" component={ReportsPage} />
      <Route path="/dashboard/cycle-count">
        {() => <PlaceholderPage title="Cycle Count" description="Physical inventory counting and reconciliation module. Supports zone-based counting with variance reporting." />}
      </Route>
      <Route path="/dashboard/orders">
        {() => <PlaceholderPage title="Purchase Orders" description="Purchase order management, supplier tracking, and goods receipt integration." />}
      </Route>
      <Route path="/dashboard/settings">
        {() => <PlaceholderPage title="Settings" description="System configuration, user management, warehouse zones, and integration settings." />}
      </Route>

      {/* Fallback */}
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster position="top-right" />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
