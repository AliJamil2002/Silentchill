import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import AuthLayout from "../components/AuthLayout.jsx";
import { Button, Checkbox, Input } from "../components/ui.jsx";

export default function SignIn() {
  const navigate = useNavigate();
 const [form, setForm] = useState({
  email: "",
  password: "",
  remember_me: false,
});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = async (e) => {
  e.preventDefault();

  const next = {};

  if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    next.email = "Enter a valid email address.";
  }

  if (!form.password) {
    next.password = "Password is required.";
  }

  setErrors(next);

  if (Object.keys(next).length) return;

  setLoading(true);

  try {
    const response = await fetch("http://127.0.0.1:8000/signin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: form.email,
        password: form.password,
        remember_me: form.remember_me,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Login failed");
    }

    const storage = form.remember_me
      ? localStorage
      : sessionStorage;

    storage.setItem("access_token", data.access_token);
    storage.setItem("user", JSON.stringify(data.user));

    navigate("/risk");

  } catch (error) {
    setErrors({ general: error.message });
  } finally {
    setLoading(false);
  }
};

  return (
    <AuthLayout>
      <div className="mb-10">
        <div className="mb-8 grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-primary">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight">Welcome back</h1>
        <p className="mt-3 text-lg text-muted">Sign in to your SilentChill workspace.</p>
      </div>

      <form onSubmit={submit} noValidate className="space-y-6">
        <Input label="Email address" name="email" type="email" placeholder="name@company.com" value={form.email} onChange={set("email")} error={errors.email} autoComplete="email" className="!h-12" />
        <Input label="Password" name="password" type="password" placeholder="Enter your password" value={form.password} onChange={set("password")} error={errors.password} autoComplete="current-password" className="!h-12" />

        <div className="flex items-center justify-between">
          <Checkbox label="Remember me" name="remember_me" checked={form.remember_me} onChange={set("remember_me")} />
          <a href="#" className="text-sm font-semibold text-primary hover:underline">Forgot password?</a>
        </div>

        <Button type="submit" full loading={loading} className="!h-12 !text-base">Sign In</Button>
      </form>

      <p className="mt-10 text-center text-base text-muted">
        New to SilentChill?{" "}
        <Link to="/signup" className="font-semibold text-primary hover:underline">Create Account</Link>
      </p>
    </AuthLayout>
  );
}