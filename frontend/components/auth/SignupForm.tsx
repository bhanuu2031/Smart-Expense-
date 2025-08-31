import { useRouter } from "next/router";
import { useState } from "react";

export default function SignupForm() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const router = useRouter();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password === form.confirmPassword) {
      router.push("/onboarding");
    }
  };

  return (
    <form onSubmit={handleSignup} className="space-y-4">
      <input
        type="text"
        placeholder="Full name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="w-full p-3 border border-gray-300 rounded-lg"
        required
      />
      <input
        type="email"
        placeholder="Email address"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="w-full p-3 border border-gray-300 rounded-lg"
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        className="w-full p-3 border border-gray-300 rounded-lg"
        required
      />
      <input
        type="password"
        placeholder="Confirm password"
        value={form.confirmPassword}
        onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
        className="w-full p-3 border border-gray-300 rounded-lg"
        required
      />
      <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg">
        Create Account
      </button>
    </form>
  );
}
