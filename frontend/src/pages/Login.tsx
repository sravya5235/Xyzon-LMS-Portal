import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap, Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [isSignupMode, setIsSignupMode] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((isSignupMode && !name) || !email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (isSignupMode && password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setIsSubmitting(true);
    setError("");
    const success = isSignupMode
      ? await signup(name.trim(), email, password)
      : await login(email, password);
    setIsSubmitting(false);

    if (success) {
      navigate("/dashboard");
    } else {
      setError(isSignupMode ? "Signup failed. Email may already exist." : "Invalid credentials");
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 hero-gradient items-center justify-center p-12">
        <div className="max-w-md text-center">
          <GraduationCap className="mx-auto h-16 w-16 text-accent" />
          <h2 className="mt-6 font-display text-4xl font-bold text-primary-foreground">
            Welcome Back, Learner!
          </h2>
          <p className="mt-4 text-primary-foreground/70 text-lg">
            Continue your learning journey and achieve your goals.
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex w-full lg:w-1/2 items-center justify-center bg-background p-8">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 lg:hidden mb-8">
            <GraduationCap className="h-7 w-7 text-accent" />
            <span className="text-xl font-bold font-display">Xyzon LMS</span>
          </div>

          <h1 className="font-display text-3xl font-bold text-foreground">
            {isSignupMode ? "Student Sign Up" : "Student Login"}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {isSignupMode
              ? "Create your account to start learning"
              : "Enter your credentials to access your dashboard"}
          </p>

          <div className="mt-6 inline-flex rounded-md border border-border p-1">
            <button
              type="button"
              className={`rounded px-3 py-1.5 text-sm ${!isSignupMode ? "bg-accent text-accent-foreground" : "text-muted-foreground"}`}
              onClick={() => {
                setIsSignupMode(false);
                setError("");
              }}
            >
              Login
            </button>
            <button
              type="button"
              className={`rounded px-3 py-1.5 text-sm ${isSignupMode ? "bg-accent text-accent-foreground" : "text-muted-foreground"}`}
              onClick={() => {
                setIsSignupMode(true);
                setError("");
              }}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {error && (
              <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            {isSignupMode && (
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="student@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-gold-light font-semibold" size="lg" disabled={isSubmitting}>
              {isSubmitting
                ? isSignupMode
                  ? "Creating Account..."
                  : "Signing In..."
                : isSignupMode
                  ? "Create Account"
                  : "Sign In"}
            </Button>

            {isSignupMode && (
              <p className="text-center text-sm text-muted-foreground">
                Use a new email to create your account
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
