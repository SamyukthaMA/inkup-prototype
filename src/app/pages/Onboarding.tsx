import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { GraduationCap, Briefcase, Users, PenTool, Building2, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export function Onboarding() {
  const navigate = useNavigate();
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);

  const goals = [
    {
      id: "student",
      title: "Student",
      description: "Improve academic writing, essays, and reports",
      icon: GraduationCap,
      pathways: ["School Foundation", "Creative Pathway", "MUN Lab"],
    },
    {
      id: "writer",
      title: "Creative Writer",
      description: "Develop storytelling, blogging, and poetry skills",
      icon: PenTool,
      pathways: ["Creative Pathway", "School Foundation"],
    },
    {
      id: "job-seeker",
      title: "Job Seeker",
      description: "Master resumes, cover letters, and cold emails",
      icon: Briefcase,
      pathways: ["Career & Freelance", "Professional Communication"],
    },
    {
      id: "freelancer",
      title: "Freelancer",
      description: "Build client communication and copywriting skills",
      icon: Users,
      pathways: ["Career & Freelance", "Creative Pathway"],
    },
    {
      id: "professional",
      title: "Professional",
      description: "Excel in corporate communication and leadership",
      icon: Building2,
      pathways: ["Professional Communication", "Career & Freelance"],
    },
  ];

  const handleContinue = () => {
    if (selectedGoal) {
      // In a real app, this would save the user's goal preference
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 px-4">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">Welcome to InkUp! 👋</h1>
          <p className="text-xl text-gray-600">Let's personalize your learning journey. What's your primary goal?</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
        >
          {goals.map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
            >
              <Card
                className={`p-6 cursor-pointer transition-all hover:shadow-lg ${
                  selectedGoal === goal.id
                    ? "border-2 border-indigo-600 bg-indigo-50"
                    : "border border-gray-200 hover:border-indigo-300"
                }`}
                onClick={() => setSelectedGoal(goal.id)}
              >
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${
                      selectedGoal === goal.id
                        ? "bg-indigo-600 text-white"
                        : "bg-indigo-100 text-indigo-600"
                    }`}
                  >
                    <goal.icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-semibold mb-2">{goal.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{goal.description}</p>
                  
                  <div className="mt-auto">
                    <p className="text-xs text-gray-500 mb-2">Recommended pathways:</p>
                    <div className="flex flex-wrap gap-1 justify-center">
                      {goal.pathways.map((pathway) => (
                        <span
                          key={pathway}
                          className="text-xs bg-gray-100 px-2 py-1 rounded-full"
                        >
                          {pathway}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {selectedGoal && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <Button
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-700 text-lg px-8 py-6"
              onClick={handleContinue}
            >
              Continue to Dashboard
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        )}

        <div className="mt-12 text-center">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-sm text-gray-500 hover:text-gray-700 underline"
          >
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
}
