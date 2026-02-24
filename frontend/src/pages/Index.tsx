import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Award, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroBg from "@/assets/hero-bg.jpg";

const stats = [
  { icon: BookOpen, label: "Courses", value: "200+" },
  { icon: Users, label: "Students", value: "15,000+" },
  { icon: Award, label: "Certifications", value: "50+" },
];

const Index = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />

    {/* Hero */}
    <section className="relative overflow-hidden">
      <img
        src={heroBg}
        alt="Learning background"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 hero-gradient opacity-85" />
      <div className="relative container mx-auto px-4 py-28 md:py-40">
        <div className="max-w-2xl animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold font-display text-primary-foreground leading-tight">
            Unlock Your <span className="text-accent">Potential</span>
          </h1>
          <p className="mt-5 text-lg text-primary-foreground/80 leading-relaxed">
            Access world-class courses, expert instructors, and a supportive community.
            Start your learning journey today.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/login">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-gold-light gold-glow font-semibold">
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="border-primary-foreground/70 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20">
                Browse Courses
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center">
              <s.icon className="h-8 w-8 text-accent" />
              <p className="mt-2 text-3xl font-bold font-display text-foreground">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Features */}
    <section className="container mx-auto px-4 py-20">
      <h2 className="text-center text-3xl font-bold font-display text-foreground">
        Why Choose <span className="text-accent">Xyzon LMS</span>?
      </h2>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {[
          { title: "Expert Instructors", desc: "Learn from industry professionals with years of real-world experience." },
          { title: "Flexible Learning", desc: "Study at your own pace with lifetime access to all course materials." },
          { title: "Certificates", desc: "Earn recognized certificates to boost your career and portfolio." },
        ].map((f) => (
          <div key={f.title} className="rounded-lg border border-border bg-card p-8 text-center card-hover">
            <h3 className="font-display text-xl font-semibold text-card-foreground">{f.title}</h3>
            <p className="mt-3 text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>

    <Footer />
  </div>
);

export default Index;
