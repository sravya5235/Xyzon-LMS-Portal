import { Link } from "react-router-dom";
import { Course } from "@/types/course";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Users } from "lucide-react";

const levelColor = {
  Beginner: "bg-success/15 text-success border-success/30",
  Intermediate: "bg-accent/15 text-accent-foreground border-accent/30",
  Advanced: "bg-destructive/15 text-destructive border-destructive/30",
};

const CourseCard = ({ course }: { course: Course }) => (
  <Link to={`/course/${course.id}`} className="block card-hover">
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="relative h-44 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <Badge className={`absolute top-3 left-3 ${levelColor[course.level]}`}>
          {course.level}
        </Badge>
      </div>
      <div className="p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-accent">
          {course.category}
        </p>
        <h3 className="mt-1 font-display text-lg font-semibold text-card-foreground leading-snug">
          {course.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{course.instructor}</p>
        <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-accent text-accent" />
            {course.rating}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            {course.enrolled}
          </span>
        </div>
        {course.progress !== undefined && course.progress > 0 && (
          <div className="mt-3">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>Progress</span>
              <span>{course.progress}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-accent transition-all"
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  </Link>
);

export default CourseCard;
