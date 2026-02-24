import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginAdmin } from "@/lib/api";
import { GraduationCap } from "lucide-react";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const response = await loginAdmin(email, password);
      localStorage.setItem("admin_token", response.token);
      localStorage.setItem("admin_user", JSON.stringify(response.user));
      navigate("/admin/dashboard");
    } catch (apiError) {
      setError(apiError instanceof Error ? apiError.message : "Admin login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-background p-4">
      <div className="w-full max-w-md rounded-xl border border-border bg-card p-6">
        <div className="mb-6 flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-accent" />
          <h1 className="text-2xl font-bold font-display text-card-foreground">Admin Login</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}

          <div className="space-y-2">
            <Label htmlFor="email">Admin Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@xyzonlms.com"
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              disabled={isSubmitting}
            />
          </div>

          <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-gold-light" disabled={isSubmitting}>
            {isSubmitting ? "Signing In..." : "Sign In as Admin"}
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Demo: admin@xyzonlms.com / admin123
          </p>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
