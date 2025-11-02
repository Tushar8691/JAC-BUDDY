import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Slider } from "./ui/slider";
import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

export type CollegeFilters = {
  query?: string;
  state?: string;
  course?: string;
  minScore?: number;
  minPlacement?: number;
  budget?: string;
};

interface SearchFiltersProps {
  onSearch?: (filters: CollegeFilters) => void;
}

export const SearchFilters: React.FC<SearchFiltersProps> = ({ onSearch }) => {
  const [query, setQuery] = useState("");
  const [stateValue, setStateValue] = useState("");
  const [course, setCourse] = useState("");
  const [collegeScore, setCollegeScore] = useState([50]);
  const [placementRate, setPlacementRate] = useState([60]);
  const [budget, setBudget] = useState("");

  const handleSearch = () => {
    if (onSearch) {
      onSearch({
        query: query.trim(),
        state: stateValue,
        course,
        minScore: collegeScore[0],
        minPlacement: placementRate[0],
        budget,
      });
    }
  };

  return (
    <Card className="p-6 shadow-lg">
      <div className="flex items-center gap-2 mb-6">
        <SlidersHorizontal className="w-5 h-5 text-primary" />
        <h3 className="text-xl font-bold text-foreground">Search & Filter Colleges</h3>
      </div>

      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Search College
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or location..."
              className="pl-10"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Location Preference
          </label>
          <Select>
            <SelectTrigger>
              <SelectValue>{stateValue || undefined}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="" onSelect={() => setStateValue("")}>Any</SelectItem>
              <SelectItem value="Delhi" onSelect={() => setStateValue("Delhi")}>Delhi</SelectItem>
              <SelectItem value="Maharashtra" onSelect={() => setStateValue("Maharashtra")}>Maharashtra</SelectItem>
              <SelectItem value="Karnataka" onSelect={() => setStateValue("Karnataka")}>Karnataka</SelectItem>
              <SelectItem value="Tamil Nadu" onSelect={() => setStateValue("Tamil Nadu")}>Tamil Nadu</SelectItem>
              <SelectItem value="West Bengal" onSelect={() => setStateValue("West Bengal")}>West Bengal</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Course Specialty
          </label>
          <Select>
            <SelectTrigger>
              <SelectValue>{course || undefined}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="" onSelect={() => setCourse("")}>Any</SelectItem>
              <SelectItem value="Computer Science" onSelect={() => setCourse("Computer Science")}>Computer Science</SelectItem>
              <SelectItem value="Engineering" onSelect={() => setCourse("Engineering")}>Engineering</SelectItem>
              <SelectItem value="Medicine" onSelect={() => setCourse("Medicine")}>Medicine</SelectItem>
              <SelectItem value="Management" onSelect={() => setCourse("Management")}>Management</SelectItem>
              <SelectItem value="Law" onSelect={() => setCourse("Law")}>Law</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 flex items-center justify-between">
            <span>Minimum College Score</span>
            <span className="text-primary font-bold">{collegeScore[0]}</span>
          </label>
          <Slider 
            value={collegeScore} 
            onValueChange={setCollegeScore} 
            max={100} 
            step={5}
            className="mt-2"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 flex items-center justify-between">
            <span>Minimum Placement Rate</span>
            <span className="text-accent font-bold">{placementRate[0]}%</span>
          </label>
          <Slider 
            value={placementRate} 
            onValueChange={setPlacementRate} 
            max={100} 
            step={5}
            className="mt-2"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Financial Feasibility
          </label>
          <Select>
            <SelectTrigger>
              <SelectValue>{budget || undefined}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="" onSelect={() => setBudget("")}>Any</SelectItem>
              <SelectItem value="low" onSelect={() => setBudget("low")}>Low (&lt; ₹2 Lakhs)</SelectItem>
              <SelectItem value="medium" onSelect={() => setBudget("medium")}>Medium (₹2-5 Lakhs)</SelectItem>
              <SelectItem value="high" onSelect={() => setBudget("high")}>High (₹5-10 Lakhs)</SelectItem>
              <SelectItem value="premium" onSelect={() => setBudget("premium")}>Premium (&gt; ₹10 Lakhs)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button onClick={handleSearch} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
          <Search className="mr-2 h-4 w-4" />
          Search Colleges
        </Button>
      </div>
    </Card>
  );
};