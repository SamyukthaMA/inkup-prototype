import { useState } from "react";
import { useNavigate } from "react-router";
import { Navigation } from "../components/Navigation";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import {
  GraduationCap,
  Sparkles,
  Users,
  Briefcase,
  Building2,
  BookOpen,
  Trophy,
  Flame,
  Target,
  Clock,
  ChevronRight,
  Smile,
  Frown,
  Zap,
  Lightbulb,
  Coffee,
} from "lucide-react";
import { pathways, weeklyChallenge, moodPrompts } from "../data/pathways";
import { userStats } from "../data/mockData";
import { motion } from "motion/react";

const iconMap: Record<string, any> = {
  BookOpen,
  GraduationCap,
  Sparkles,
  Users,
  Briefcase,
  Building2,
};

type Mood = "happy" | "sad" | "motivated" | "creative" | "stressed";

export function Dashboard() {
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);

  const moods = [
    { id: "happy" as Mood, label: "Happy", icon: Smile, color: "text-yellow-500" },
    { id: "sad" as Mood, label: "Reflective", icon: Frown, color: "text-blue-500" },
    { id: "motivated" as Mood, label: "Motivated", icon: Zap, color: "text-green-500" },
    { id: "creative" as Mood, label: "Creative", icon: Lightbulb, color: "text-purple-500" },
    { id: "stressed" as Mood, label: "Stressed", icon: Coffee, color: "text-orange-500" },
  ];

  const currentMoodPrompts = selectedMood ? moodPrompts[selectedMood] : [];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header Stats */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2 dark:text-white">Welcome back! 👋</h1>
          <p className="text-gray-600 dark:text-gray-400">Continue your learning journey</p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Points</p>
                  <p className="text-2xl font-bold text-indigo-600">{userStats.points}</p>
                </div>
                <Trophy className="w-8 h-8 text-indigo-600" />
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Current Rank</p>
                  <p className="text-2xl font-bold text-green-600">#{userStats.currentRank}</p>
                </div>
                <Target className="w-8 h-8 text-green-600" />
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Level</p>
                  <p className="text-2xl font-bold text-purple-600">{userStats.level}</p>
                </div>
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Day Streak</p>
                  <p className="text-2xl font-bold text-orange-600">{userStats.streak}</p>
                </div>
                <Flame className="w-8 h-8 text-orange-600" />
              </div>
            </Card>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Weekly Challenge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <Card className="p-6 bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <Badge className="bg-white/20 text-white border-0 mb-2">Weekly Challenge</Badge>
                    <h3 className="text-xl font-bold mb-2">{weeklyChallenge.title}</h3>
                    <p className="text-white/90 text-sm mb-4">{weeklyChallenge.description}</p>
                  </div>
                  <Trophy className="w-8 h-8" />
                </div>
                <div className="flex items-center gap-4 text-sm mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {weeklyChallenge.deadline}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {weeklyChallenge.participants} participants
                  </span>
                  <Badge className="bg-yellow-400 text-yellow-900 border-0">
                    {weeklyChallenge.points} pts
                  </Badge>
                </div>
                <Button
                  className="bg-white text-indigo-600 hover:bg-gray-100"
                  onClick={() => navigate(`/exercise/${weeklyChallenge.id}`)}
                >
                  Start Challenge
                </Button>
              </Card>
            </motion.div>

            {/* Learning Pathways */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Your Learning Pathways</h2>
              <div className="space-y-4">
                {pathways.map((pathway, index) => {
                  const Icon = iconMap[pathway.icon];
                  return (
                    <motion.div
                      key={pathway.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                    >
                      <Card
                        className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
                        onClick={() => navigate(`/pathway/${pathway.id}`)}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 bg-gradient-to-br ${pathway.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="font-semibold mb-1">{pathway.title}</h3>
                                <p className="text-sm text-gray-600">{pathway.description}</p>
                              </div>
                              <ChevronRight className="w-5 h-5 text-gray-400" />
                            </div>
                            <div className="mt-4">
                              <div className="flex items-center justify-between text-sm mb-2">
                                <span className="text-gray-600">
                                  {pathway.modules.filter(m => m.completed).length} / {pathway.modules.length} modules
                                </span>
                                <span className="font-semibold text-indigo-600">{pathway.progress}%</span>
                              </div>
                              <Progress value={pathway.progress} className="h-2" />
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Mood Setter */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.4 }}
            >
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Mood Setter ✨</h3>
                <p className="text-sm text-gray-600 mb-4">How are you feeling today?</p>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {moods.map((mood) => (
                    <button
                      key={mood.id}
                      onClick={() => setSelectedMood(mood.id)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        selectedMood === mood.id
                          ? "border-indigo-600 bg-indigo-50"
                          : "border-gray-200 hover:border-indigo-300"
                      }`}
                    >
                      <mood.icon className={`w-6 h-6 mx-auto ${mood.color}`} />
                      <p className="text-xs mt-1">{mood.label}</p>
                    </button>
                  ))}
                </div>
                {selectedMood && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Writing prompts:</p>
                    {currentMoodPrompts.map((prompt, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-gray-50 rounded-lg text-sm hover:bg-indigo-50 cursor-pointer transition-colors"
                      >
                        {prompt}
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.4 }}
            >
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {userStats.recentActivity.map((activity, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2 border-b last:border-0">
                      <div>
                        <p className="text-sm font-medium">{activity.module}</p>
                        <p className="text-xs text-gray-500">{activity.date}</p>
                      </div>
                      <Badge
                        variant={activity.score >= 85 ? "default" : "secondary"}
                        className={activity.score >= 85 ? "bg-green-600" : ""}
                      >
                        {activity.score}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}