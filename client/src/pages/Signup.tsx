import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-md bg-study-gray border-study-muted">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center text-white" data-testid="text-signup-title">
            Join Study Storm
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" data-testid="form-signup">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName" className="text-white">First Name</Label>
                <Input
                  id="firstName"
                  type="text"
                  placeholder="First name"
                  className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                  data-testid="input-firstname"
                />
              </div>
              <div>
                <Label htmlFor="lastName" className="text-white">Last Name</Label>
                <Input
                  id="lastName"
                  type="text"
                  placeholder="Last name"
                  className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                  data-testid="input-lastname"
                />
              </div>
            </div>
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
                placeholder="Create a password"
                className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                data-testid="input-password"
              />
            </div>
            <div>
              <Label htmlFor="confirmPassword" className="text-white">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                data-testid="input-confirm-password"
              />
            </div>
            <div className="flex items-start space-x-2">
              <Checkbox id="terms" data-testid="checkbox-terms" />
              <Label htmlFor="terms" className="text-sm text-white">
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
              data-testid="button-submit"
            >
              Create Account
            </Button>
            <div className="text-center">
              <span className="text-study-muted">Already have an account? </span>
              <Link href="/login" data-testid="link-login">
                <span className="text-study-yellow hover:underline">Sign in here</span>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
