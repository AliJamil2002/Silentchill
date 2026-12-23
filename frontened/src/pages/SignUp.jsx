import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import { Button, Input } from "../components/ui.jsx";

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (form.password.length < 8) e.password = "Password must be at least 8 characters.";
    if (!form.confirm || form.confirm !== form.password) e.confirm = "Passwords do not match.";
    return e;
  };

const submit = async (ev) => {
  ev.preventDefault();

  const e = validate();
  setErrors(e);

  if (Object.keys(e).length) return;

  setLoading(true);

  try {
    const response = await fetch("http://127.0.0.1:8000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        full_name: form.name,
        email: form.email,
        password: form.password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Signup failed");
    }

    alert("Account created successfully!");

    navigate("/signin");

  } catch (error) {
    setErrors({
      general: error.message,
    });
  } finally {
    setLoading(false);
  }
};

  const f = "!h-12";
  return (
    <AuthLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Create your account</h1>
        <p className="mt-3 text-lg text-muted">Start protecting your pharmaceutical shipments.</p>
      </div>

      <form onSubmit={submit} noValidate className="space-y-5">
        <Input label="Full name" name="name" placeholder="Olivia Chen" value={form.name} onChange={set("name")} error={errors.name} autoComplete="name" className={f} />
        <Input label="Email address" name="email" type="email" placeholder="name@company.com" value={form.email} onChange={set("email")} error={errors.email} autoComplete="email" className={f} />
        <Input label="Password" name="password" type="password" placeholder="Minimum 8 characters" value={form.password} onChange={set("password")} error={errors.password} autoComplete="new-password" className={f} />
        <Input label="Confirm password" name="confirm" type="password" placeholder="Re-enter your password" value={form.confirm} onChange={set("confirm")} error={errors.confirm} autoComplete="new-password" className={f} />

        <p className="text-sm text-muted">By creating an account, you agree to the Terms of Service and Privacy Policy.</p>

        <Button type="submit" full loading={loading} className="!h-12 !text-base">Create Account</Button>
      </form>

      <p className="mt-8 text-center text-base text-muted">
        Already have an account?{" "}
        <Link to="/signin" className="font-semibold text-primary hover:underline">Sign In</Link>
      </p>
    </AuthLayout>
  );
}