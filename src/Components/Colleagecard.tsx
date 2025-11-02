import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Award, MapPin, TrendingUp, Star, DollarSign } from "lucide-react";

interface College {
  name: string;
  nirf?: number | string;
  location?: string;
  collegeScore: number;
  history?: string;
  placement?: number;
  reviews?: number;
  fees?: string | number;
  specialty?: string;
  courses: string[];
}

interface ColleagecardProps {
  college: College;
}

const getScoreColor = (score: number) => {
  if (score >= 85) return "text-emerald-500";
  if (score >= 70) return "text-lime-500";
  if (score >= 50) return "text-amber-500";
  return "text-red-500";
};

export const Colleagecard = ({ college }: ColleagecardProps) => {
  return (
    <Card className="p-4 hover:shadow-lg transition">
      <div className="flex items-start justify-between">
        <div className="flex-1 pr-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
              <Award className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                {college.name}
              </h3>
              <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4" />
                  <span>NIRF: {college.nirf ?? "—"}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{college.location}</span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-4 line-clamp-2 mt-4">{college.history}</p>

          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-accent" />
                <span className="text-muted-foreground">Placement Rate</span>
              </div>
              <span className="font-semibold text-foreground">{college.placement ?? 0}%</span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">Reviews</span>
              </div>
              <span className="font-semibold text-foreground">{college.reviews ?? 0}/5</span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-accent" />
                <span className="text-muted-foreground">Fees (Annual)</span>
              </div>
              <span className="font-semibold text-foreground">{college.fees ?? "N/A"}</span>
            </div>
          </div>

          <div className="mb-4">
            <div className="text-xs text-muted-foreground mb-2">Specialty</div>
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
              {college.specialty ?? "General"}
            </Badge>
          </div>

          <div className="mb-4">
            <div className="text-xs text-muted-foreground mb-2">Popular Courses</div>
            <div className="flex flex-wrap gap-2">
              {college.courses?.slice(0, 3).map((course, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {course}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="w-36 text-right">
          <div className={`text-3xl font-bold ${getScoreColor(college.collegeScore)}`}>
            {college.collegeScore}
          </div>
          <div className="text-xs text-muted-foreground">Score</div>
          <div className="grid grid-cols-1 gap-2 pt-4">
            <Button variant="outline" size="sm">
              View Details
            </Button>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Compare
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};