import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { SplashScreen } from '../components/SplashScreen';

export function OnboardingFlow() {
  const navigate = useNavigate();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    if (!showSplash) {
      // Once splash is complete, mark onboarding as done and navigate to chat
      localStorage.setItem('onboarding_complete', 'true');
      navigate('/chat');
    }
  }, [showSplash, navigate]);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return null;
}
