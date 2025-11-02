import React, { useState } from "react";

interface LoginProps {
  onLogin: (email: string) => void;
  onBack?: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, onBack }) => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy auth: accept any email
    onLogin(email || "student@example.com");
  };

  return (
    <div className="max-w-md mx-auto bg-card p-6 rounded-lg shadow">
      <h3 className="text-xl font-bold mb-4">Student Login (Demo)</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-muted-foreground mb-1">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            placeholder="you@example.com"
            type="email"
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {onBack && (
              <button type="button" onClick={onBack} className="px-3 py-2 rounded border">
                Back
              </button>
            )}
          </div>
          <button type="submit" className="px-4 py-2 rounded bg-primary text-white">
            Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
