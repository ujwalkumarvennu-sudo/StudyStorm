import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Key } from "lucide-react";

export default function ForgotPassword() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-md bg-study-gray border-study-muted">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center text-white" data-testid="text-forgot-title">
            Reset Password
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center mb-6">
            <Key className="text-study-yellow text-4xl mb-4 mx-auto" />
            <p className="text-study-muted" data-testid="text-forgot-description">
              Enter your email address and we'll send you instructions to reset your password.
            </p>
          </div>
          <form className="space-y-6" data-testid="form-forgot-password">
            <div>
              <Label htmlFor="email" className="text-white">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                data-testid="input-email"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-study-yellow text-black hover:bg-yellow-400 font-semibold"
              data-testid="button-submit"
            >
              Send Reset Instructions
            </Button>
            <div className="text-center">
              <Link href="/login" data-testid="link-back-login">
                <span className="text-study-yellow hover:underline">Back to Sign In</span>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
