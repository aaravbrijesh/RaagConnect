import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Music, Eye, Calendar, EyeOff, GraduationCap } from 'lucide-react';
import { z } from 'zod';
import AppleSignInOption from '@/components/AppleSignInOption';
import GoogleSignInIcon from '@/components/GoogleSignInIcon';

const registerSchema = z.object({
  email: z.string().trim().email('Invalid email address').max(255, 'Email too long'),
  password: z.string().min(6, 'Password must be at least 6 characters').max(100, 'Password too long'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
});

export default function Register() {
  const { registerUser, signInWithGoogle, signInWithApple, authMessage, authLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [role, setRole] = useState<'viewer' | 'artist' | 'organizer' | 'teacher'>('viewer');
  const [showHostOptions, setShowHostOptions] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (authMessage) {
      if (authMessage.includes('check your email') || authMessage.includes('verify')) {
        toast.success(authMessage);
        // Navigate to verification pending page
        setTimeout(() => navigate('/verify-email'), 1500);
      } else if (authMessage.includes('successful')) {
        // For artists, go straight to profile creation after email verification
        if (role !== 'artist') {
          toast.success(authMessage);
          setTimeout(() => navigate('/login'), 2000);
        }
      } else {
        toast.error(authMessage);
      }
    }
  }, [authMessage, navigate, role]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = registerSchema.safeParse({ 
      email: email.trim(), 
      password, 
      confirmPassword 
    });
    
    if (!validation.success) {
      const firstError = validation.error.errors[0];
      toast.error(firstError.message);
      return;
    }

    try {
      await registerUser(validation.data.email, validation.data.password, role);
      // Navigation is now handled by authMessage effect
    } catch (err) {
      // Error handled by context
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      await signInWithGoogle();
    } catch (err) {
      // Error handled by context
    }
  };

  const handleAppleSignUp = async () => {
    try {
      await signInWithApple();
    } catch (err) {
      // Error handled by context
    }
  };

  return (
    <div className="min-h-screen flex items-start sm:items-center justify-center p-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md"
      >
        <div className="bg-card rounded-xl p-6 sm:p-8 shadow-lg border border-border">
          <h1 className="text-2xl font-semibold text-center mb-1">
            Create an account
          </h1>
          <p className="text-center text-muted-foreground mb-6 text-sm">
            Join the classical music community
          </p>

          <div className="space-y-3">
            <AppleSignInOption onContinue={handleAppleSignUp} disabled={authLoading} />

            <Button
              type="button"
              variant="outline"
              onClick={handleGoogleSignUp}
              disabled={authLoading}
              className="w-full h-12 text-base"
            >
              <GoogleSignInIcon />
              Continue with Google
            </Button>
          </div>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-card px-2 text-muted-foreground">or use email</span>
            </div>
          </div>

          <form onSubmit={handleRegister} className="space-y-3">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              disabled={authLoading}
              className="h-12 text-base"
            />

            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (6+ characters)"
                disabled={authLoading}
                className="h-12 pr-12 text-base"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <div className="relative">
              <Input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
                disabled={authLoading}
                className="h-12 pr-12 text-base"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-muted-foreground hover:text-foreground"
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <div className="space-y-2 pt-2">
              <p className="text-sm text-muted-foreground">
                You'll be able to discover and book events and classes.
              </p>
              {!showHostOptions ? (
                <button
                  type="button"
                  className="text-sm text-primary underline-offset-4 hover:underline"
                  onClick={() => setShowHostOptions(true)}
                >
                  I also organize events, teach or perform
                </button>
              ) : (
                <div className="space-y-2 rounded-lg border p-3">
                  <Label className="text-sm">Also set up a profile as (optional)</Label>
                  <div className="flex flex-wrap gap-2">
                    {([
                      { v: 'organizer', label: 'Organizer', Icon: Calendar },
                      { v: 'teacher', label: 'Teacher', Icon: GraduationCap },
                      { v: 'artist', label: 'Artist', Icon: Music },
                    ] as const).map(({ v, label, Icon }) => (
                      <Button
                        key={v}
                        type="button"
                        size="sm"
                        variant={role === v ? 'default' : 'outline'}
                        className="min-h-11 gap-1"
                        onClick={() => setRole(role === v ? 'viewer' : v)}
                      >
                        <Icon className="h-4 w-4" /> {label}
                      </Button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">You can add more profiles later in Settings.</p>
                </div>
              )}
            </div>

            <Button type="submit" className="h-12 w-full text-base" disabled={authLoading}>
              {authLoading ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-primary hover:underline font-medium"
            >
              Sign in
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
