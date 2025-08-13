import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const Auth = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [mode, setMode] = useState<"signIn" | "signUp">("signIn");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      // Update UI immediately on auth changes
      if (session?.user) {
        // Redirect authenticated users to home
        navigate("/", { replace: true });
      }
    });

    // Initialize existing session after listener is set
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        navigate("/", { replace: true });
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [navigate]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      toast({ title: "Signed in", description: "Welcome back!" });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Please check your credentials and try again.";
      toast({
        title: "Sign in failed",
        description: message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const redirectUrl = `${window.location.origin}/`;
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: redirectUrl },
      });
      if (error) throw error;
      toast({
        title: "Check your email",
        description: "We sent you a confirmation link to complete sign up.",
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Please try again with a different email/password.";
      toast({
        title: "Sign up failed",
        description: message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const canonical = typeof window !== "undefined" ? window.location.href : "https://flowbridge.app/auth";

  return (
    <main className="min-h-screen bg-background">
      <Helmet>
        <title>Login or Sign Up — FlowBridge</title>
        <meta name="description" content="Access your FlowBridge account. Sign in or create an account to save your requests and preferences." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Login or Sign Up — FlowBridge" />
        <meta property="og:description" content="Sign in to FlowBridge or create a new account." />
      </Helmet>

      <section className="container mx-auto px-6 py-16">
        <header className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{mode === "signIn" ? "Sign in" : "Create your account"}</h1>
          <p className="mt-2 text-muted-foreground">Use your email and password to {mode === "signIn" ? "access" : "create"} your account.</p>
        </header>

        <div className="mx-auto max-w-md">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>{mode === "signIn" ? "Welcome back" : "Join FlowBridge"}</CardTitle>
              <CardDescription>
                {mode === "signIn" ? "Enter your credentials to continue." : "Create an account with your email and password."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={mode === "signIn" ? handleSignIn : handleSignUp} className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    autoComplete={mode === "signIn" ? "current-password" : "new-password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={loading} aria-busy={loading}>
                  {loading ? "Please wait…" : mode === "signIn" ? "Sign in" : "Sign up"}
                </Button>
              </form>
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {mode === "signIn" ? "Don't have an account?" : "Already have an account?"}
              </p>
              <Button variant="ghost" onClick={() => setMode(mode === "signIn" ? "signUp" : "signIn")}>
                {mode === "signIn" ? "Create one" : "Sign in"}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>
    </main>
  );
};

export default Auth;
