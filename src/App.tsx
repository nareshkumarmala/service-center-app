import React, { useState, useEffect, Suspense } from 'react';
import { Toaster } from "sonner";
import { Screen, User, Notification } from './types';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { ScreenRouter } from './components/ScreenRouter';
import { DashboardLayout } from './components/DashboardLayout';
import { SEOHead } from './components/SEOHead';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SubtleStatusIndicator, MinimalHeaderIndicator } from './components/SubtleStatusIndicator';
import { RealTimeDataSync } from './components/RealTimeDataSync';
import { OfflineFunctionality } from './components/OfflineFunctionality';
import { PerformanceOptimizer, usePerformanceMonitor, BundleAnalyzer } from './components/PerformanceOptimizer';
import { supabaseConfig, testSupabaseConnection } from './lib/supabase-shared';
import { GoogleAnalytics, SearchConsoleVerification } from './components/GoogleAnalytics';
import { PWANotifications } from './components/PWANotifications';
import wayPartnerLogo from 'figma:asset/ea118e1526297764532531f23f9344671d6deee6.png';

// Fallback notifications in case import fails
const FALLBACK_NOTIFICATIONS: Notification[] = [
  { id: '1', message: 'New Booking Received - TS09EA1234', time: '2 mins ago', read: false },
  { id: '2', message: 'Additional Work Approved - KA05MN5678', time: '5 mins ago', read: false },
  { id: '3', message: 'Service Completed - AP09BC9012', time: '10 mins ago', read: true },
  { id: '4', message: 'Invoice Sent - TS09EA1234', time: '15 mins ago', read: true },
  { id: '5', message: 'Customer Feedback Received', time: '20 mins ago', read: true },
];

export default function ServiceCenterApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [showNotifications, setShowNotifications] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [appReady, setAppReady] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<string>('checking');
  const [realTimeData, setRealTimeData] = useState<any>(null);
  const [user, setUser] = useState<User>({
    name: '',
    email: '',
    phone: '',
    address: '',
    services: [],
    isLoggedIn: false
  });

  // Performance monitoring
  const { metrics, measureRenderTime } = usePerformanceMonitor();

  // Use fallback notifications to prevent undefined errors
  const notifications = FALLBACK_NOTIFICATIONS;
  const unreadCount = notifications?.filter(n => !n.read).length || 0;

  // Initialize app and check environment
  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      console.log('🚀 WayPartner Service Center App Initializing...', {
        isProduction: !supabaseConfig.isDemo,
        supabaseUrl: supabaseConfig.url,
        timestamp: new Date().toISOString()
      });
      
      // Version verification for cache clearing
      console.log('🔄 App Version: 2.1.0-SERVICE-CENTER');
      console.log('💾 Cache Buster:', Math.random().toString(36).substring(7));

      // Test Supabase connection
      setConnectionStatus('connecting');
      const connectionTest = await testSupabaseConnection();
      
      if (connectionTest.success) {
        setConnectionStatus('connected');
        console.log('✅ Production Mode - Connected to Supabase database');
        console.log('🎯 All APIs ready for real-time operations');
        console.log('🔄 Build timestamp:', new Date().toISOString());
      } else {
        setConnectionStatus('error');
        console.error('❌ Database connection failed:', connectionTest);
      }

      setAppReady(true);
    } catch (error) {
      console.error('App initialization error:', error);
      setConnectionStatus('error');
      setAppReady(true); // App will still work with fallback data
    }
  };

  // Add keyboard shortcuts for business efficiency
  useKeyboardShortcuts({
    user,
    showNotifications,
    setCurrentScreen,
    setShowNotifications
  });

  const handleLogin = async (loggedInUser: User) => {
    setUser(loggedInUser);
    
    // Check if user has completed registration process
    const registrationStatus = localStorage.getItem('waypartner_registration_status');
    let hasCompletedRegistration = false;
    let isPendingApproval = false;
    let isRejected = false;
    
    if (registrationStatus) {
      try {
        const status = JSON.parse(registrationStatus);
        hasCompletedRegistration = status.status === 'approved';
        isPendingApproval = status.status === 'pending';
        isRejected = status.status === 'rejected';
      } catch (error) {
        console.error('Failed to parse registration status:', error);
      }
    }
    
    // For service centers only - no admin access in this application
    if (hasCompletedRegistration) {
      // Only approved service centers can access dashboard
      setCurrentScreen('dashboard');
    } else if (isPendingApproval) {
      // Service centers with pending approval must wait
      setCurrentScreen('registration-pending');
    } else if (isRejected) {
      // Rejected service centers can re-register
      setCurrentScreen('account-creation');
    } else {
      // No registration found or incomplete - start registration process
      setCurrentScreen('account-creation');
    }
    
    // Log the routing decision for debugging
    console.log('🔀 Service Center routing decision:', {
      user: loggedInUser.name,
      hasCompletedRegistration,
      isPendingApproval,
      isRejected,
      targetScreen: currentScreen
    });
    
    // Session token should already be created by AuthenticationFlow
    const sessionToken = localStorage.getItem('waypartner_session_token');
    console.log('🔐 Service Center logged in with session:', {
      user: loggedInUser.name,
      hasSession: !!sessionToken,
      hasCompletedRegistration,
      currentScreen: currentScreen
    });
  };

  const handleLogout = () => {
    setUser({ 
      name: '',
      email: '',
      phone: '',
      address: '',
      services: [],
      isLoggedIn: false 
    });
    setCurrentScreen('home');
    setSidebarOpen(false);
    setShowNotifications(false);
    
    // Clear all session tokens
    try {
      localStorage.removeItem('waypartner_session');
      localStorage.removeItem('waypartner_session_token');
      console.log('🔓 All session tokens cleared');
    } catch (error) {
      console.warn('Could not clear session tokens:', error);
    }
  };

  // Show loading screen while app initializes
  if (!appReady) {
    return (
      <>
        <SEOHead currentScreen="home" />
        <GoogleAnalytics 
          measurementId={import.meta.env.VITE_GOOGLE_ANALYTICS_ID || 'G-XXXXXXXXXX'}
          userId={user.id}
          userRole="service_center"
        />
        <SearchConsoleVerification 
          verificationCode={import.meta.env.VITE_GOOGLE_SEARCH_CONSOLE_VERIFICATION || 'default'}
        />
        <div className="min-h-screen bg-gradient-to-br from-[#f5f5f5] to-[#e8f4f1] flex items-center justify-center">
          <div className="text-center bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <div className="w-16 h-16 bg-white rounded-xl border border-gray-200 flex items-center justify-center mx-auto mb-6">
              <img 
                src={wayPartnerLogo} 
                alt="WayPartner Logo" 
                className="w-12 h-12 object-contain animate-pulse"
              />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">WayPartner</h2>
            <p className="text-gray-600 mb-4">Initializing service center management system...</p>
            
            <div className="flex items-center justify-center space-x-2 text-sm">
              <div className={`w-2 h-2 rounded-full ${
                connectionStatus === 'connected' ? 'bg-green-500' : 
                connectionStatus === 'connecting' ? 'bg-yellow-500 animate-pulse' : 
                'bg-red-500'
              }`}></div>
              <span className="text-gray-500">
                {connectionStatus === 'connected' ? 'Database Connected' :
                 connectionStatus === 'connecting' ? 'Connecting to Database...' :
                 'Connection Failed - Using Demo Mode'}
              </span>
            </div>
            
            {connectionStatus === 'connected' && (
              <div className="mt-4 text-sm text-gray-600">
                ✅ System Ready
              </div>
            )}
          </div>
        </div>
      </>
    );
  }

  // Show home page layout for non-logged in states
  if (currentScreen === 'home' || currentScreen === 'login') {
    return (
      <ErrorBoundary>
        <div className="min-h-screen bg-gradient-to-br from-[#f5f5f5] to-[#e8f4f1]">
          <SEOHead currentScreen={currentScreen} />
          <GoogleAnalytics 
            measurementId={import.meta.env.VITE_GOOGLE_ANALYTICS_ID || 'G-XXXXXXXXXX'}
            userId={user.id}
            userRole="service_center"
          />
          <SearchConsoleVerification 
            verificationCode={import.meta.env.VITE_GOOGLE_SEARCH_CONSOLE_VERIFICATION || 'default'}
          />
        
        {/* Subtle connection indicator - only show if there are issues */}
        {connectionStatus === 'error' && (
          <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-2">
            <div className="max-w-7xl mx-auto">
              <p className="text-sm text-yellow-800 text-center">
                ⚠️ <strong>Demo Mode:</strong> All features working with sample data. 
                <button 
                  onClick={() => setCurrentScreen('settings')}
                  className="underline ml-1 hover:text-yellow-900"
                >
                  Check database connection →
                </button>
              </p>
            </div>
          </div>
        )}
        
        {/* Minimal header status - only for non-connected states */}
        <div className="max-w-7xl mx-auto px-4 py-2">
          <MinimalHeaderIndicator 
            connectionStatus={connectionStatus}
            onSettingsClick={() => setCurrentScreen('settings')}
          />
        </div>
        
        <ScreenRouter
          currentScreen={currentScreen}
          onNavigate={setCurrentScreen}
          user={user}
          onLogin={handleLogin}
          onUpdateUser={setUser}
        />
        
        <Toaster 
          position="top-right"
          richColors
          expand={true}
          toastOptions={{
            className: 'font-medium',
            duration: 4000,
          }}
        />
        
        {/* Subtle status indicator - only shows for issues */}
        <SubtleStatusIndicator 
          connectionStatus={connectionStatus}
          onSettingsClick={() => setCurrentScreen('settings')}
        />
        </div>
      </ErrorBoundary>
    );
  }

  // Check if current screen requires dashboard layout or standalone layout
  const isDashboardScreen = [
    'dashboard', 'slot-booking', 'mobile-inspection', 'vehicle-status', 
    'feedback', 'green-coins', 'reports', 'settings', 'fleet', 
    'additional-work-approval', 'quick-navigation', 'operations-guide', 
    'data-demo', 'privacy', 'terms'
  ].includes(currentScreen);

  // Registration screens should NOT use dashboard layout
  const isRegistrationScreen = [
    'account-creation', 'service-center-registration', 'registration-pending', 'registration-success',
    'terms-conditions', 'service-center-sop'
  ].includes(currentScreen);

  // If it's a registration screen, show standalone layout
  if (isRegistrationScreen) {
    return (
      <ErrorBoundary>
        <div className="min-h-screen bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef]">
          <SEOHead currentScreen={currentScreen} />
          <GoogleAnalytics 
            measurementId={import.meta.env.VITE_GOOGLE_ANALYTICS_ID || 'G-XXXXXXXXXX'}
            userId={user.id}
            userRole="service_center"
          />
          
          {/* Minimal status indicator for registration */}
          {connectionStatus === 'error' && (
            <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-2">
              <div className="max-w-4xl mx-auto">
                <p className="text-sm text-yellow-800 text-center">
                  ⚠️ <strong>Demo Mode:</strong> Registration working with sample data
                </p>
              </div>
            </div>
          )}
          
          <div className="container mx-auto px-4 py-6">
            <ScreenRouter
              currentScreen={currentScreen}
              onNavigate={setCurrentScreen}
              user={user}
              onLogin={handleLogin}
              onUpdateUser={setUser}
            />
          </div>
          
          <Toaster 
            position="top-right"
            richColors
            expand={true}
            toastOptions={{
              className: 'font-medium',
              duration: 4000,
            }}
          />
        </div>
      </ErrorBoundary>
    );
  }

  // Handle real-time data updates
  const handleRealTimeUpdate = (type: string, data: any) => {
    console.log('📡 Real-time update received:', type, data);
    
    if (type === 'navigate') {
      setCurrentScreen(data.screen);
    } else {
      setRealTimeData({ type, data, timestamp: Date.now() });
    }
  };

  // Show dashboard layout for logged in dashboard screens
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-[#f5f5f5] to-[#e8f4f1]">
        <SEOHead currentScreen={currentScreen} />
        <GoogleAnalytics 
          measurementId={import.meta.env.VITE_GOOGLE_ANALYTICS_ID || 'G-XXXXXXXXXX'}
          userId={user.id}
          userRole="service_center"
        />
      
        {/* Minimal status indicator - only for issues */}
        {connectionStatus === 'error' && (
          <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-2 relative z-50">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <p className="text-sm text-yellow-800">
                  ⚠️ <strong>Demo Mode:</strong> Using sample data - all features functional
                </p>
                <button
                  onClick={() => setCurrentScreen('settings')}
                  className="text-xs text-yellow-700 hover:text-yellow-900 underline"
                >
                  Fix Connection →
                </button>
              </div>
            </div>
          </div>
        )}

        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading dashboard...</p>
            </div>
          </div>
        }>
          <DashboardLayout
            currentScreen={currentScreen}
            onNavigate={setCurrentScreen}
            user={user}
            onUpdateUser={setUser}
            onLogout={handleLogout}
            sidebarOpen={sidebarOpen}
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
            notifications={notifications}
            showNotifications={showNotifications}
            onToggleNotifications={() => setShowNotifications(!showNotifications)}
            unreadCount={unreadCount}
          />
        </Suspense>
        
        {/* Real-time data synchronization */}
        {user.isLoggedIn && (
          <RealTimeDataSync 
            user={user} 
            onDataUpdate={handleRealTimeUpdate} 
          />
        )}
        
        {/* Offline functionality */}
        <OfflineFunctionality />
        
        {/* PWA Notifications */}
        {user.isLoggedIn && <PWANotifications />}
        
        {/* Enhanced toast notifications */}
        <Toaster 
          position="top-right"
          richColors
          expand={true}
          visibleToasts={5}
          toastOptions={{
            className: 'font-medium',
            duration: 4000,
            style: {
              background: 'white',
              border: '1px solid #e5e7eb',
              color: '#374151'
            }
          }}
        />
        
        {/* Performance monitoring (dev only) */}
        {import.meta.env.DEV && <BundleAnalyzer />}
        
        {/* Performance metrics display (dev only) */}
        {import.meta.env.DEV && metrics.loadTime > 0 && (
          <div className="fixed bottom-4 right-4 bg-blue-900 text-white p-2 rounded text-xs z-50">
            <div>Load: {metrics.loadTime}ms</div>
            <div>Render: {metrics.renderTime}ms</div>
            {metrics.memoryUsage && (
              <div>Memory: {Math.round(metrics.memoryUsage / 1024 / 1024)}MB</div>
            )}
          </div>
        )}
        
        {/* Subtle status indicator for dashboard - only shows for issues */}
        <SubtleStatusIndicator 
          connectionStatus={connectionStatus}
          onSettingsClick={() => setCurrentScreen('settings')}
        />
      </div>
    </ErrorBoundary>
  );
}