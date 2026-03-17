import { Navigation } from "../components/Navigation";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import {
  Trophy,
  Flame,
  Target,
  TrendingUp,
  Award,
  Calendar,
  Edit,
} from "lucide-react";
import { userStats } from "../data/mockData";
import { motion } from "motion/react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

export function Profile() {
  // Transform skill scores for radar chart
  const skillData = Object.entries(userStats.skillScores).map(([key, value]) => ({
    skill: key.charAt(0).toUpperCase() + key.slice(1),
    user: value,
    beginner: 40,
    intermediate: 70,
    advanced: 90,
  }));

  const achievements = [
    { id: 1, title: "First Steps", description: "Complete your first module", earned: true },
    { id: 2, title: "Week Warrior", description: "Maintain a 7-day streak", earned: true },
    { id: 3, title: "Community Helper", description: "Give 50 feedbacks", earned: true },
    { id: 4, title: "Rising Star", description: "Reach Level 5", earned: true },
    { id: 5, title: "Wordsmith", description: "Write 10,000 words", earned: false },
    { id: 6, title: "Perfectionist", description: "Score 95%+ on 5 exercises", earned: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="p-8 mb-8">
            <div className="flex items-start gap-6">
              <Avatar className="w-24 h-24 border-4 border-indigo-200">
                <AvatarFallback className="bg-indigo-600 text-white text-3xl">
                  YU
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2 dark:text-white">{userStats.name}</h1>
                    <Badge className="bg-indigo-600 mb-2">Level {userStats.level}</Badge>
                    <p className="text-gray-600 dark:text-gray-400">Communication Enthusiast</p>
                  </div>
                  <Button variant="outline">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </div>

                <div className="grid grid-cols-4 gap-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Points</p>
                    <p className="text-2xl font-bold text-indigo-600">{userStats.points}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Global Rank</p>
                    <p className="text-2xl font-bold text-green-600">#{userStats.currentRank}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Current Streak</p>
                    <p className="text-2xl font-bold text-orange-600 flex items-center gap-1">
                      {userStats.streak}
                      <Flame className="w-6 h-6" />
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Badges Earned</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {achievements.filter(a => a.earned).length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Skill Heat Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-6">Skill Comparison Heat Map</h2>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={skillData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="skill" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar
                    name="Beginner"
                    dataKey="beginner"
                    stroke="#94a3b8"
                    fill="#94a3b8"
                    fillOpacity={0.1}
                  />
                  <Radar
                    name="Intermediate"
                    dataKey="intermediate"
                    stroke="#fbbf24"
                    fill="#fbbf24"
                    fillOpacity={0.2}
                  />
                  <Radar
                    name="Advanced"
                    dataKey="advanced"
                    stroke="#22c55e"
                    fill="#22c55e"
                    fillOpacity={0.2}
                  />
                  <Radar
                    name="Your Skills"
                    dataKey="user"
                    stroke="#6366f1"
                    fill="#6366f1"
                    fillOpacity={0.5}
                  />
                </RadarChart>
              </ResponsiveContainer>
              <div className="flex items-center justify-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-indigo-600"></div>
                  <span>You</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                  <span>Beginner</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <span>Intermediate</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span>Advanced</span>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Skill Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-6">Detailed Skill Scores</h2>
              <div className="space-y-4">
                {Object.entries(userStats.skillScores).map(([skill, score], index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.05, duration: 0.3 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="capitalize font-medium">{skill}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-indigo-600">{score}%</span>
                        <Badge
                          variant={score >= 70 ? "default" : "secondary"}
                          className={score >= 70 ? "bg-green-600" : ""}
                        >
                          {score >= 70 ? "Strong" : "Improving"}
                        </Badge>
                      </div>
                    </div>
                    <Progress value={score} className="h-2" />
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
                <p className="text-sm text-indigo-900">
                  <TrendingUp className="w-4 h-4 inline mr-1" />
                  <strong>Tip:</strong> Focus on improving Creativity and Persuasion scores by completing Creative Pathway modules!
                </p>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-8"
        >
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-yellow-600" />
              Achievements & Badges
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.05, duration: 0.3 }}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    achievement.earned
                      ? "bg-yellow-50 border-yellow-300"
                      : "bg-gray-50 border-gray-200 opacity-60"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                        achievement.earned
                          ? "bg-yellow-400 text-white"
                          : "bg-gray-300 text-gray-500"
                      }`}
                    >
                      {achievement.earned ? (
                        <Award className="w-6 h-6" />
                      ) : (
                        <Award className="w-6 h-6" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{achievement.title}</h3>
                      <p className="text-sm text-gray-600">{achievement.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-8"
        >
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-indigo-600" />
              Recent Activity
            </h2>
            <div className="space-y-4">
              {userStats.recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b last:border-0"
                >
                  <div>
                    <h3 className="font-semibold">{activity.module}</h3>
                    <p className="text-sm text-gray-500">{activity.date}</p>
                  </div>
                  <Badge
                    variant={activity.score >= 85 ? "default" : "secondary"}
                    className={activity.score >= 85 ? "bg-green-600" : ""}
                  >
                    Score: {activity.score}%
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}