import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { ArrowRight, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOTP = async () => {
    if (phone.length !== 10) return;
    
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    setStep('otp');
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) return;
    
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    
    // Store login state
    localStorage.setItem('user_authenticated', 'true');
    localStorage.setItem('user_phone', phone);
    
    // Navigate to cafeteria selection
    navigate('/cafeteria-selection');
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-[#F8F5ED] p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[#DFFF32] to-[#CFFF04] rounded-3xl flex items-center justify-center shadow-xl">
            <span className="text-5xl">🍽️</span>
          </div>
          <h1 className="text-3xl font-bold text-[#1C2120] mb-2">
            Welcome to Cafeteria
          </h1>
          <p className="text-gray-600">
            {step === 'phone' ? 'Enter your mobile number to continue' : 'Enter the OTP sent to your phone'}
          </p>
        </div>

        {/* Phone Number Step */}
        {step === 'phone' && (
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mobile Number
              </label>
              <div className="flex gap-2">
                <div className="flex items-center bg-white border-2 border-gray-200 rounded-xl px-4 py-3">
                  <span className="font-medium text-gray-600">+91</span>
                </div>
                <Input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="9876543210"
                  className="flex-1 h-auto py-3 px-4 text-lg border-2 border-gray-200 rounded-xl focus-visible:ring-0 focus-visible:border-[#DFFF32]"
                  onKeyPress={(e) => e.key === 'Enter' && phone.length === 10 && handleSendOTP()}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                You'll receive a 6-digit OTP on this number
              </p>
            </div>

            <Button
              onClick={handleSendOTP}
              disabled={phone.length !== 10 || isLoading}
              className="w-full bg-[#DFFF32] hover:bg-[#d0f020] text-[#1C2120] rounded-xl h-14 text-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Sending OTP...
                </>
              ) : (
                <>
                  Send OTP
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </motion.div>
        )}

        {/* OTP Step */}
        {step === 'otp' && (
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter OTP
              </label>
              <Input
                type="tel"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="123456"
                className="w-full h-auto py-3 px-4 text-lg text-center tracking-widest border-2 border-gray-200 rounded-xl focus-visible:ring-0 focus-visible:border-[#DFFF32]"
                onKeyPress={(e) => e.key === 'Enter' && otp.length === 6 && handleVerifyOTP()}
                autoFocus
              />
              <div className="flex items-center justify-between mt-2">
                <p className="text-xs text-gray-500">
                  Sent to +91 {phone}
                </p>
                <button
                  onClick={() => setStep('phone')}
                  className="text-xs text-[#1C2120] font-medium hover:underline"
                >
                  Change number
                </button>
              </div>
            </div>

            <Button
              onClick={handleVerifyOTP}
              disabled={otp.length !== 6 || isLoading}
              className="w-full bg-[#DFFF32] hover:bg-[#d0f020] text-[#1C2120] rounded-xl h-14 text-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  Verify & Continue
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>

            <button
              onClick={handleSendOTP}
              className="w-full text-center text-sm text-gray-600 hover:text-[#1C2120] font-medium"
            >
              Didn't receive? Resend OTP
            </button>
          </motion.div>
        )}

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 mt-8">
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </motion.div>
    </div>
  );
}