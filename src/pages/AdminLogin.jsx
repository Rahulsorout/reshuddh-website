import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { Zap, Lock, Mail, ArrowRight } from "lucide-react";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) throw loginError;

      const { data: admin, error: adminError } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", data.user.id)
        .maybeSingle();

      if (adminError) throw adminError;

      if (!admin) {
        await supabase.auth.signOut();
        throw new Error("You are not authorized to access this dashboard.");
      }

      navigate("/admin", { replace: true });

    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#073B2A] flex items-center justify-center px-5">

      <div className="w-full max-w-md bg-white rounded-[30px] p-9 md:p-11 shadow-2xl">

        <div className="text-center">

          <div className="w-16 h-16 rounded-2xl bg-[#073B2A] flex items-center justify-center mx-auto">
            <Zap size={34} className="text-lime-400 fill-lime-400" />
          </div>

          <h1 className="text-3xl font-black text-[#073B2A] mt-6">
            ReShuddh
          </h1>

          <p className="text-green-600 text-xs tracking-[4px] font-bold mt-1">
            ENTERPRISES
          </p>

          <h2 className="text-2xl font-bold text-gray-800 mt-10">
            Admin Portal
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Sign in to manage business enquiries.
          </p>

        </div>

        <form onSubmit={handleLogin} className="mt-9 space-y-5">

          <div>
            <label className="text-sm font-bold text-gray-700">
              Email Address
            </label>

            <div className="relative mt-2">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@reshuddh.com"
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 outline-none focus:border-green-600"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700">
              Password
            </label>

            <div className="relative mt-2">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 outline-none focus:border-green-600"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-red-600 text-sm bg-red-50 p-3 rounded-xl">
              {error}
            </p>
          )}

          <button
            disabled={loading}
            className="w-full bg-[#073B2A] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-green-700 transition disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
            {!loading && <ArrowRight size={20} />}
          </button>

        </form>

        <p className="text-center text-xs text-gray-400 mt-9">
          Authorized personnel only · ReShuddh Enterprises
        </p>

      </div>

    </div>
  );
}