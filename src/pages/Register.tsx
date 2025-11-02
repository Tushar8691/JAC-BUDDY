import React, { useState } from "react";

interface RegisterProps {
  onRegister: (student: any) => void;
  onBack?: () => void;
}

export const Register: React.FC<RegisterProps> = ({ onRegister, onBack }) => {
  const [name, setName] = useState("");
  const [cbse, setCbse] = useState(90);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [rank, setRank] = useState(99999);
  const [category, setCategory] = useState("General");
  const [stateInput, setStateInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const student = {
      name: name || "New Student",
      rank: rank || 99999,
      category: category || "General",
      cbseScore: cbse,
      state: stateInput || "Unknown",
      preference: ["Computer Science"],
      goal: "Undecided",
      financialCondition: "Medium",
      phone: phone || "",
      email: email || "",
    };
    onRegister(student);
  };

  return (
    <div className="max-w-md mx-auto bg-card p-6 rounded-lg shadow">
      <h3 className="text-xl font-bold mb-4">Register (Demo)</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-muted-foreground mb-1">Full name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            placeholder="Rahul Sharma"
            type="text"
          />
        </div>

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

        <div>
          <label className="block text-sm text-muted-foreground mb-1">Phone</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            placeholder="+91 98765 43210"
            type="tel"
          />
        </div>

        <div>
          <label className="block text-sm text-muted-foreground mb-1">Rank</label>
          <input
            value={rank}
            onChange={(e) => setRank(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded"
            placeholder="JEE All India Rank"
            type="number"
          />
        </div>

        <div>
          <label className="block text-sm text-muted-foreground mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 border rounded bg-white"
          >
            <option value="General">General</option>
            <option value="OBC">OBC</option>
            <option value="SC">SC</option>
            <option value="ST">ST</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-muted-foreground mb-1">State</label>
          <input
            value={stateInput}
            onChange={(e) => setStateInput(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            placeholder="From where you do schooling?"
            type="text"
          />
        </div>

        <div>
          <label className="block text-sm text-muted-foreground mb-1">CBSE Score (%)</label>
          <input
            value={cbse}
            onChange={(e) => setCbse(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded"
            placeholder="92.5"
            type="number"
            step="0.1"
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
            Register
          </button>
        </div>
      </form>
    </div>
  );
};

export default Register;
