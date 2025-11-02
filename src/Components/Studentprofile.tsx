import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { User, MapPin, Target, DollarSign, Award, Edit } from "lucide-react";

interface StudentProfileProps {
  student: {
    name: string;
    rank: number;
    category: string;
    cbseScore: number;
    state: string;
    preference: string[];
    goal: string;
    financialCondition: string;
    photo?: string;
  };
}

export const StudentProfile = ({ student }: StudentProfileProps) => {
  return (
    <Card className="p-6 shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-hero flex items-center justify-center">
            {student.photo ? (
              <img src={student.photo} alt={student.name} className="w-16 h-16 rounded-full object-cover" />
            ) : (
              <User className="w-8 h-8 text-white" />
            )}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-1">{student.name}</h3>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="font-semibold">
                <Award className="w-3 h-3 mr-1" />
                Rank: {student.rank.toLocaleString()}
              </Badge>
              <Badge variant="outline">{student.category}</Badge>
            </div>
          </div>
        </div>
        <Button size="sm" variant="outline">
          <Edit className="w-4 h-4 mr-2" />
          Edit
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Award className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="text-sm text-muted-foreground">CBSE Score</div>
            <div className="font-semibold text-foreground">{student.cbseScore}%</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
            <MapPin className="w-5 h-5 text-accent" />
          </div>
          <div>
            <div className="text-sm text-muted-foreground">State</div>
            <div className="font-semibold text-foreground">{student.state}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Target className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Goal</div>
            <div className="font-semibold text-foreground">{student.goal}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-accent" />
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Financial</div>
            <div className="font-semibold text-foreground">{student.financialCondition}</div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <div className="text-sm text-muted-foreground mb-2">Preferences</div>
        <div className="flex flex-wrap gap-2">
          {student.preference.map((pref, index) => (
            <Badge key={index} variant="secondary" className="bg-primary/10 text-primary">
              {pref}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
};