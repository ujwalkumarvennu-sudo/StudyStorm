import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-md bg-study-gray border-study-muted">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center text-white" data-testid="text-login-title">
            Welcome Back
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" data-testid="form-login">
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
            <div>
              <Label htmlFor="password" className="text-white">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                data-testid="input-password"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id="remember" data-testid="checkbox-remember" />
                <Label htmlFor="remember" className="text-sm text-white">Remember me</Label>
              </div>
              <Link href="/forgot-password" data-testid="link-forgot-password">
                <span className="text-study-yellow text-sm hover:underline">Forgot password?</span>
              </Link>
            </div>
            <Button
              type="submit"
              className="w-full bg-study-yellow text-black hover:bg-yellow-400 font-semibold"
              data-testid="button-submit"
            >
              Sign In
            </Button>
            <div className="text-center">
              <span className="text-study-muted">Don't have an account? </span>
              <Link href="/signup" data-testid="link-signup">
                <span className="text-study-yellow hover:underline">Sign up here</span>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
