import React, { useState } from "react";
import { Hero } from "../Components/Hero";
import { StudentProfile } from "../Components/Studentprofile";
import { Colleagecard as CollegeCard } from "../Components/Colleagecard";
import { SearchFilters } from "../Components/SearchFilter";
import { GraduationCap } from "lucide-react";
import Login from "./Login";
import Register from "./Register";

const Index = () => {
  // Sample student data
  const defaultStudent = {
    name: "Rahul Sharma",
    rank: 12450,
    category: "General",
    cbseScore: 92.5,
    state: "Delhi",
    preference: ["Computer Science", "Delhi NCR", "Good Placement"],
    goal: "Software Engineer",
    financialCondition: "Medium",
  };

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [student, setStudent] = useState<any | null>(null);
  const [view, setView] = useState<"home" | "login" | "register">("home");

  // Sample college data
  const sampleColleges = [
    {
      name: "Indian Institute of Technology Delhi",
      nirf: 2,
      location: "Delhi",
      history: "Established in 1961, IIT Delhi is one of the premier engineering institutions in India.",
      courses: ["Computer Science", "Mechanical Engineering", "Electrical Engineering", "Civil Engineering"],
      fees: "₹2.5 Lakhs",
      reviews: 4.8,
      specialty: "Engineering & Technology",
      placement: 95,
      research: 92,
      collegeScore: 94,
    },
    {
      name: "National Institute of Technology Trichy",
      nirf: 9,
      location: "Tamil Nadu",
      history: "Founded in 1964, NIT Trichy is known for its excellence in technical education.",
      courses: ["Computer Science", "Electronics", "Mechanical", "Chemical Engineering"],
      fees: "₹1.8 Lakhs",
      reviews: 4.6,
      specialty: "Engineering",
      placement: 88,
      research: 85,
      collegeScore: 87,
    },
    {
      name: "Delhi Technological University",
      nirf: 36,
      location: "Delhi",
      history: "Established in 1941, DTU is Delhi's premier engineering university.",
      courses: ["Software Engineering", "IT", "ECE", "Mechanical"],
      fees: "₹1.5 Lakhs",
      reviews: 4.4,
      specialty: "Technology",
      placement: 82,
      research: 78,
      collegeScore: 81,
    },
  ];

  const [filters, setFilters] = useState<any>({});

  const parseFeesToLakhs = (feeStr: string) => {
    if (!feeStr) return Infinity;
    // extract number like 2.5 from "₹2.5 Lakhs"
    const match = feeStr.replace(/,/g, "").match(/([0-9]+\.?[0-9]*)/);
    if (!match) return Infinity;
    const num = Number(match[1]);
    return isNaN(num) ? Infinity : num; // in lakhs
  };

  const filteredColleges = sampleColleges.filter((c) => {
    if (!filters) return true;
    const q = (filters.query || "").toLowerCase();
    if (q) {
      const inName = c.name.toLowerCase().includes(q);
      const inLocation = c.location.toLowerCase().includes(q);
      if (!inName && !inLocation) return false;
    }
    if (filters.state) {
      if (filters.state && filters.state !== "" && c.location.toLowerCase() !== filters.state.toLowerCase()) return false;
    }
    if (filters.course) {
      if (filters.course && filters.course !== "") {
        const hasCourse = c.courses?.some((cr: string) => cr.toLowerCase().includes(filters.course.toLowerCase()));
        if (!hasCourse) return false;
      }
    }
    if (filters.minScore) {
      if ((c.collegeScore || 0) < filters.minScore) return false;
    }
    if (filters.minPlacement) {
      if ((c.placement || 0) < filters.minPlacement) return false;
    }
    if (filters.budget) {
      const feeLakhs = parseFeesToLakhs(c.fees || "");
      if (filters.budget === "low" && feeLakhs >= 2) return false;
      if (filters.budget === "medium" && (feeLakhs < 2 || feeLakhs > 5)) return false;
      if (filters.budget === "high" && (feeLakhs <= 5 || feeLakhs > 10)) return false;
      if (filters.budget === "premium" && feeLakhs <= 10) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-hero flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">Jac Buddy</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#home" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                Home
              </a>
              <a href="#colleges" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                Colleges
              </a>
              <a href="#search" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                Search
              </a>
              <a href="#profile" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                My Profile
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero />

      {/* Student Profile Section */}
      <section id="profile" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Your Profile
              </h2>
              <p className="text-muted-foreground">
                Your personalized college recommendations are based on this information
              </p>
            </div>

            {!isAuthenticated ? (
              <div className="space-y-6">
                {view === "home" && (
                  <div className="text-center">
                    <p className="mb-4 text-muted-foreground">Please login or register to view your profile.</p>
                    <div className="flex items-center justify-center gap-4">
                      <button onClick={() => setView("login")} className="px-4 py-2 rounded bg-primary text-white">
                        Login
                      </button>
                      <button onClick={() => setView("register")} className="px-4 py-2 rounded border">
                        Register
                      </button>
                    </div>
                  </div>
                )}

                {view === "login" && (
                  <Login
                    onLogin={(email) => {
                      // For demo, set default student
                      setStudent({ ...defaultStudent, name: email || defaultStudent.name });
                      setIsAuthenticated(true);
                    }}
                    onBack={() => setView("home")}
                  />
                )}

                {view === "register" && (
                  <Register
                    onRegister={(s) => {
                      setStudent(s);
                      setIsAuthenticated(true);
                    }}
                    onBack={() => setView("home")}
                  />
                )}
              </div>
            ) : (
              <div>
                <div className="flex justify-end mb-4">
                  <button
                    onClick={() => {
                      setIsAuthenticated(false);
                      setStudent(null);
                      setView("home");
                    }}
                    className="px-3 py-2 rounded border"
                  >
                    Logout
                  </button>
                </div>
                <StudentProfile student={student || defaultStudent} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Search and Colleges Section */}
      <section id="search" className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Find Your Perfect College
            </h2>
            <p className="text-muted-foreground">
              Search and filter colleges based on your preferences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <SearchFilters onSearch={(f) => setFilters(f)} />
            </div>

            <div id="colleges" className="lg:col-span-2">
              <div className="grid grid-cols-1 gap-6">
                {filteredColleges.map((college, index) => (
                  <CollegeCard key={index} college={college} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-hero flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-foreground">Jac Buddy</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted college guidance partner
            </p>
            <p className="text-xs text-muted-foreground">
              © 2024 Jac Buddy. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
