import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { X, Key } from "lucide-react";

export default function AuthModals() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);

  return (
    <>
      {/* Login Modal */}
      <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
        <DialogContent className="bg-study-gray border border-study-muted text-white max-w-md">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-2xl font-bold">Welcome Back</DialogTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsLoginOpen(false)}
                className="text-study-muted hover:text-white"
                data-testid="button-close-login"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </DialogHeader>
          <form className="space-y-6" data-testid="form-login">
            <div>
              <Label htmlFor="login-email">Email</Label>
              <Input
                id="login-email"
                type="email"
                placeholder="Enter your email"
                className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                data-testid="input-login-email"
              />
            </div>
            <div>
              <Label htmlFor="login-password">Password</Label>
              <Input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                data-testid="input-login-password"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id="remember" data-testid="checkbox-remember" />
                <Label htmlFor="remember" className="text-sm">Remember me</Label>
              </div>
              <Button
                type="button"
                variant="link"
                className="text-study-yellow hover:underline p-0 text-sm"
                onClick={() => {
                  setIsLoginOpen(false);
                  setIsForgotPasswordOpen(true);
                }}
                data-testid="button-forgot-password"
              >
                Forgot password?
              </Button>
            </div>
            <Button
              type="submit"
              className="w-full bg-study-yellow text-black hover:bg-yellow-400 font-semibold"
              data-testid="button-submit-login"
            >
              Sign In
            </Button>
            <div className="text-center">
              <span className="text-study-muted">Don't have an account? </span>
              <Button
                type="button"
                variant="link"
                className="text-study-yellow hover:underline p-0"
                onClick={() => {
                  setIsLoginOpen(false);
                  setIsSignupOpen(true);
                }}
                data-testid="button-switch-signup"
              >
                Sign up here
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Signup Modal */}
      <Dialog open={isSignupOpen} onOpenChange={setIsSignupOpen}>
        <DialogContent className="bg-study-gray border border-study-muted text-white max-w-md">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-2xl font-bold">Join Study Storm</DialogTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSignupOpen(false)}
                className="text-study-muted hover:text-white"
                data-testid="button-close-signup"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </DialogHeader>
          <form className="space-y-6" data-testid="form-signup">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="signup-firstname">First Name</Label>
                <Input
                  id="signup-firstname"
                  type="text"
                  placeholder="First name"
                  className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                  data-testid="input-signup-firstname"
                />
              </div>
              <div>
                <Label htmlFor="signup-lastname">Last Name</Label>
                <Input
                  id="signup-lastname"
                  type="text"
                  placeholder="Last name"
                  className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                  data-testid="input-signup-lastname"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="signup-email">Email</Label>
              <Input
                id="signup-email"
                type="email"
                placeholder="Enter your email"
                className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                data-testid="input-signup-email"
              />
            </div>
            <div>
              <Label htmlFor="signup-password">Password</Label>
              <Input
                id="signup-password"
                type="password"
                placeholder="Create a password"
                className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                data-testid="input-signup-password"
              />
            </div>
            <div>
              <Label htmlFor="signup-confirm">Confirm Password</Label>
              <Input
                id="signup-confirm"
                type="password"
                placeholder="Confirm your password"
                className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                data-testid="input-signup-confirm"
              />
            </div>
            <div className="flex items-start space-x-2">
              <Checkbox id="terms" data-testid="checkbox-terms" />
              <Label htmlFor="terms" className="text-sm">
                I agree to the{" "}
                <a href="#" className="text-study-yellow hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-study-yellow hover:underline">
                  Privacy Policy
                </a>
              </Label>
            </div>
            <Button
              type="submit"
              className="w-full bg-study-yellow text-black hover:bg-yellow-400 font-semibold"
              data-testid="button-submit-signup"
            >
              Create Account
            </Button>
            <div className="text-center">
              <span className="text-study-muted">Already have an account? </span>
              <Button
                type="button"
                variant="link"
                className="text-study-yellow hover:underline p-0"
                onClick={() => {
                  setIsSignupOpen(false);
                  setIsLoginOpen(true);
                }}
                data-testid="button-switch-login"
              >
                Sign in here
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Forgot Password Modal */}
      <Dialog open={isForgotPasswordOpen} onOpenChange={setIsForgotPasswordOpen}>
        <DialogContent className="bg-study-gray border border-study-muted text-white max-w-md">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-2xl font-bold">Reset Password</DialogTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsForgotPasswordOpen(false)}
                className="text-study-muted hover:text-white"
                data-testid="button-close-forgot"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </DialogHeader>
          <div className="text-center mb-6">
            <Key className="text-study-yellow text-4xl mb-4 mx-auto" />
            <p className="text-study-muted">
              Enter your email address and we'll send you instructions to reset your password.
            </p>
          </div>
          <form className="space-y-6" data-testid="form-forgot-password">
            <div>
              <Label htmlFor="forgot-email">Email</Label>
              <Input
                id="forgot-email"
                type="email"
                placeholder="Enter your email"
                className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                data-testid="input-forgot-email"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-study-yellow text-black hover:bg-yellow-400 font-semibold"
              data-testid="button-submit-forgot"
            >
              Send Reset Instructions
            </Button>
            <div className="text-center">
              <Button
                type="button"
                variant="link"
                className="text-study-yellow hover:underline"
                onClick={() => {
                  setIsForgotPasswordOpen(false);
                  setIsLoginOpen(true);
                }}
                data-testid="button-back-login"
              >
                Back to Sign In
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
