import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";
import { Eye, EyeOff } from "lucide-react";
import AppleSignInOption from "@/components/AppleSignInOption";

const loginSchema = z.object({
  email: z.string().trim().email("Invalid email address").max(255, "Email too long"),
  password: z.string().min(6, "Password must be at least 6 characters").max(100, "Password too long"),
});

export default function Login() {
  const { signInWithEmail, signInWithGoogle, signInWithApple, continueAsGuest, authMessage, authLoading, user, session } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const rawNext = searchParams.get("next");
  const nextPath = rawNext && rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/";

  useEffect(() => {
    // Only redirect if user has an actual authenticated session (not guest)
    if (user && session) {
      navigate(nextPath);
    }
  }, [user, session, navigate, nextPath]);

  useEffect(() => {
    if (authMessage) {
      if (authMessage.includes("successful")) {
        toast.success(authMessage);
      } else {
        toast.error(authMessage);
      }
    }
  }, [authMessage]);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = loginSchema.safeParse({ email: email.trim(), password });
    if (!validation.success) {
      const firstError = validation.error.errors[0];
      toast.error(firstError.message);
      return;
    }

    try {
      await signInWithEmail(validation.data.email, validation.data.password);
    } catch (err) {
      // Error handled by context
    }
  };

  const handleGoogle = async () => {
    try {
      await signInWithGoogle(nextPath);
    } catch (err) {
      // Error handled by context
    }
  };

  const handleApple = async () => {
    try {
      await signInWithApple(nextPath);
    } catch (err) {
      // Error handled by context
    }
  };

  const handleGuestContinue = () => {
    continueAsGuest();
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
          <h1 className="text-2xl font-semibold text-center mb-1">
            Welcome back
          </h1>
          <p className="text-center text-muted-foreground mb-6 text-sm">
            Sign in to Raag Connect
          </p>

          <form onSubmit={handleEmailLogin} className="space-y-3">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              disabled={authLoading}
            />

            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                disabled={authLoading}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <Button type="submit" className="w-full" disabled={authLoading}>
              {authLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-5 space-y-3">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-card px-2 text-muted-foreground">or</span>
              </div>
            </div>

            <AppleSignInOption onContinue={handleApple} disabled={authLoading} />

            <Button
              type="button"
              variant="outline"
              onClick={handleGoogle}
              disabled={authLoading}
              className="w-full"
            >
              Continue with Google
            </Button>

            <Button
              type="button"
              variant="ghost"
              onClick={handleGuestContinue}
              disabled={authLoading}
              className="w-full text-muted-foreground"
            >
              Continue as Guest
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="text-primary hover:underline font-medium"
            >
              Sign up
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
