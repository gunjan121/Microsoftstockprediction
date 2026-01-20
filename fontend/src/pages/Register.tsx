import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { TrendingUp, Mail, Lock, Eye, EyeOff, Phone, User, ArrowRight, Loader2, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import axios from 'axios';

const Register: React.FC = () => {
  const [step, setStep] = useState<'form' | 'otp' | 'success'>('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [serverOtp, setServerOtp] = useState(''); // demo only

  const navigate = useNavigate();
  const { toast } = useToast();


 



  // STEP 1 — SEND OTP
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !password || !phone) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsLoading(true);

      const res = await axios.post("http://localhost:8000/auth/send-otp", {
        phone: phone,
      });

      setServerOtp(res.data.otp); // demo only
      setStep('otp');

      toast({
        title: "OTP Sent",
        description: `Verification code sent to ${phone}`,
      });

    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to send OTP",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // STEP 2 — HANDLE OTP INPUT
  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  // STEP 3 — VERIFY OTP + CREATE ACCOUNT
  const handleVerifyOtp = async () => {
    const otpValue = otp.join('');

    if (otpValue.length !== 6) {
      toast({
        title: "Error",
        description: "Please enter complete OTP",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsLoading(true);

      const res = await axios.post("http://localhost:8000/auth/verify-otp", {
        name,
        email,
        password,
        phone,
        otp: otpValue,
      });

      setStep('success');

      toast({
        title: "Account Created!",
        description: "Your account has been successfully created",
      });

    } catch (err: any) {
      toast({
        title: "Error",
        description: err.response?.data?.detail || "Invalid OTP",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-semibold text-xl">StockPredict</span>
          </Link>
        </div>

        <Card variant="elevated">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl">
              {step === 'success' ? 'Welcome!' : 'Create Account'}
            </CardTitle>
            <CardDescription>
              {step === 'form' && 'Sign up to access the prediction system'}
              {step === 'otp' && 'Verify your phone number'}
              {step === 'success' && 'Your account has been created successfully'}
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-4">

            {/* FORM STEP */}
            {step === 'form' && (
              <form onSubmit={handleSubmit} className="space-y-4">

                <div>
                  <Label>Full Name</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} />
                </div>

                <div>
                  <Label>Email</Label>
                  <Input value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>

                <div>
                  <Label>Password</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                </div>

                <div>
                  <Label>Mobile Number</Label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Sending OTP..." : "Send OTP"}
                </Button>
              </form>
            )}

            {/* OTP STEP */}
            {step === 'otp' && (
              <div className="space-y-6 text-center">

                <p className="text-sm text-muted-foreground">
                  Code sent to <strong>{phone}</strong>
                </p>

                {/* Demo OTP display */}
                <p className="text-xs text-red-500">
                  (Demo OTP: {serverOtp})
                </p>

                <div className="flex justify-center gap-2">
                  {otp.map((digit, index) => (
                    <Input
                      key={index}
                      id={`otp-${index}`}
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      className="w-12 h-12 text-center text-xl"
                    />
                  ))}
                </div>

                <Button onClick={handleVerifyOtp} className="w-full" disabled={isLoading}>
                  {isLoading ? "Verifying..." : "Verify & Create Account"}
                </Button>
              </div>
            )}

            {/* SUCCESS STEP */}
            {step === 'success' && (
              <div className="text-center space-y-4">
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
                <p>Welcome, {name}!</p>
                <Button onClick={() => navigate('/dashboard')} className="w-full">
                  Go to Dashboard
                </Button>
              </div>
            )}

          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Register;
