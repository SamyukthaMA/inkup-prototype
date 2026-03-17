import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { PenTool, Target, Users, Zap, TrendingUp, Award } from "lucide-react";
import { motion } from "motion/react";

export function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Target,
      title: "Goal-Oriented Learning",
      description: "Customized pathways for students, writers, job seekers, and professionals",
    },
    {
      icon: Zap,
      title: "AI Writing Assistant",
      description: "Get instant feedback to improve tone, clarity, and structure",
    },
    {
      icon: Users,
      title: "Community Feedback",
      description: "Roast & Toast system for peer reviews and constructive criticism",
    },
    {
      icon: TrendingUp,
      title: "Skill Heat Maps",
      description: "Visual comparison with beginner, intermediate, and advanced benchmarks",
    },
    {
      icon: Award,
      title: "Gamified Learning",
      description: "Earn points, climb leaderboards, and complete weekly challenges",
    },
    {
      icon: PenTool,
      title: "Real-World Skills",
      description: "From school essays to corporate emails - practical communication for life",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full mb-6">
            <Zap className="w-4 h-4" />
            <span className="text-sm">Master Communication Skills from School to Boardroom</span>
          </div>
          
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Welcome to InkUp
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Your personal communication skill development platform. Move beyond generic courses —
            learn <span className="font-semibold text-indigo-600">exactly what you need</span>, from academic writing to professional communication.
          </p>

          <div className="flex gap-4 justify-center">
            <Button
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-700 text-lg px-8 py-6"
              onClick={() => navigate("/onboarding")}
            >
              Get Started Free
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6"
              onClick={() => navigate("/dashboard")}
            >
              View Demo
            </Button>
          </div>

          <p className="text-sm text-gray-500 mt-4">No credit card required • 5 pathways • 1000+ exercises</p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Learning Pathways Preview */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-24 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">5 Core Learning Pathways</h2>
          <p className="text-gray-600 mb-12">Choose your journey based on your goals</p>
          
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { name: "School Foundation", color: "from-blue-500 to-cyan-500" },
              { name: "Creative Pathway", color: "from-purple-500 to-pink-500" },
              { name: "MUN Lab", color: "from-green-500 to-emerald-500" },
              { name: "Career & Freelance", color: "from-orange-500 to-red-500" },
              { name: "Professional", color: "from-slate-600 to-slate-800" },
            ].map((pathway, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
                className={`bg-gradient-to-br ${pathway.color} p-6 rounded-2xl text-white h-32 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer`}
              >
                <span className="font-semibold text-center text-sm">{pathway.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-24 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Communication?</h2>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of learners improving their writing skills every day
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-indigo-600 hover:bg-gray-100 text-lg px-8 py-6"
            onClick={() => navigate("/onboarding")}
          >
            Start Your Journey
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
