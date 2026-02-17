import { createBrowserRouter, Navigate } from 'react-router';
import { Layout } from './components/Layout';
import { Login } from './screens/Login';
import { CafeteriaSelection } from './screens/CafeteriaSelection';
import { OnboardingFlow } from './screens/OnboardingFlow';
import { ChatScreen } from './screens/ChatScreen';
import { History } from './screens/History';
import { Profile } from './screens/Profile';

function Root() {
  const isAuthenticated = localStorage.getItem('user_authenticated');
  const hasCompletedOnboarding = localStorage.getItem('onboarding_complete');
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (!hasCompletedOnboarding) {
    return <Navigate to="/cafeteria-selection" replace />;
  }
  
  return <Navigate to="/chat" replace />;
}

function NotFound() {
  return <Navigate to="/chat" replace />;
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Root },
      { path: 'login', Component: Login },
      { path: 'cafeteria-selection', Component: CafeteriaSelection },
      { path: 'onboarding', Component: OnboardingFlow },
      { path: 'chat', Component: ChatScreen },
      { path: 'history', Component: History },
      { path: 'profile', Component: Profile },
      { path: '*', Component: NotFound },
    ],
  },
]);