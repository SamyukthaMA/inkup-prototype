import { Navigation } from "../components/Navigation";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Trophy, Medal, Crown, TrendingUp, Zap } from "lucide-react";
import { leaderboardData } from "../data/mockData";
import { motion } from "motion/react";

export function Leaderboard() {
  const topThree = leaderboardData.slice(0, 3);
  const restOfLeaderboard = leaderboardData.slice(3);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full mb-4">
            <Trophy className="w-4 h-4" />
            <span className="text-sm">March 2026 Rankings</span>
          </div>
          <h1 className="text-4xl font-bold mb-2 dark:text-white">Global Leaderboard 🏆</h1>
          <p className="text-gray-600 dark:text-gray-400">Top writers and communicators of the month</p>
        </motion.div>

        {/* Top 3 Podium */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* 2nd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="md:order-1"
          >
            <Card className="p-6 text-center bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-gray-300">
              <div className="relative mb-4">
                <Avatar className="w-24 h-24 mx-auto border-4 border-gray-400">
                  <AvatarFallback className="bg-gray-300 text-gray-700 text-xl">
                    {topThree[1].avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center">
                  <Medal className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mb-2">
                <Badge className="bg-gray-500 mb-2">2nd Place</Badge>
              </div>
              <h3 className="font-bold text-lg mb-1">{topThree[1].name}</h3>
              <p className="text-2xl font-bold text-gray-700 mb-2">{topThree[1].points.toLocaleString()}</p>
              <Badge variant="outline" className="text-xs">{topThree[1].badge}</Badge>
            </Card>
          </motion.div>

          {/* 1st Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="md:order-2"
          >
            <Card className="p-6 text-center bg-gradient-to-br from-yellow-100 to-yellow-200 border-2 border-yellow-400 md:-mt-4">
              <div className="relative mb-4">
                <Avatar className="w-28 h-28 mx-auto border-4 border-yellow-500">
                  <AvatarFallback className="bg-yellow-300 text-yellow-900 text-2xl">
                    {topThree[0].avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Crown className="w-7 h-7 text-white" />
                </div>
              </div>
              <div className="mb-2">
                <Badge className="bg-yellow-500 mb-2">1st Place</Badge>
              </div>
              <h3 className="font-bold text-xl mb-1">{topThree[0].name}</h3>
              <p className="text-3xl font-bold text-yellow-700 mb-2">{topThree[0].points.toLocaleString()}</p>
              <Badge variant="outline" className="text-xs border-yellow-600">{topThree[0].badge}</Badge>
            </Card>
          </motion.div>

          {/* 3rd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="md:order-3"
          >
            <Card className="p-6 text-center bg-gradient-to-br from-orange-100 to-orange-200 border-2 border-orange-300">
              <div className="relative mb-4">
                <Avatar className="w-24 h-24 mx-auto border-4 border-orange-400">
                  <AvatarFallback className="bg-orange-300 text-orange-700 text-xl">
                    {topThree[2].avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center">
                  <Medal className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mb-2">
                <Badge className="bg-orange-500 mb-2">3rd Place</Badge>
              </div>
              <h3 className="font-bold text-lg mb-1">{topThree[2].name}</h3>
              <p className="text-2xl font-bold text-orange-700 mb-2">{topThree[2].points.toLocaleString()}</p>
              <Badge variant="outline" className="text-xs">{topThree[2].badge}</Badge>
            </Card>
          </motion.div>
        </div>

        {/* Rest of Leaderboard */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold mb-4">Top 10 Rankings</h2>
          {restOfLeaderboard.map((user, index) => (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.05, duration: 0.4 }}
            >
              <Card className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  {/* Rank */}
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-indigo-600">#{user.rank}</span>
                  </div>

                  {/* Avatar */}
                  <Avatar>
                    <AvatarFallback className="bg-gray-200 text-gray-700">
                      {user.avatar}
                    </AvatarFallback>
                  </Avatar>

                  {/* User Info */}
                  <div className="flex-1">
                    <h3 className="font-semibold">{user.name}</h3>
                    <Badge variant="outline" className="text-xs mt-1">{user.badge}</Badge>
                  </div>

                  {/* Points */}
                  <div className="text-right">
                    <p className="font-bold text-lg text-indigo-600">{user.points.toLocaleString()}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1 justify-end">
                      <TrendingUp className="w-3 h-3" />
                      +125 this week
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Your Rank Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <Card className="p-6 mt-8 bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90 mb-1">Your Current Rank</p>
                <p className="text-3xl font-bold mb-2">#127</p>
                <p className="text-sm opacity-90">3,450 points • 23 points to next rank</p>
              </div>
              <Zap className="w-16 h-16 opacity-20" />
            </div>
            <div className="mt-4 pt-4 border-t border-white/20">
              <p className="text-sm">
                💡 Complete 2 more exercises to climb to #120!
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Points Breakdown */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <Card className="p-6 mt-6">
            <h3 className="font-semibold mb-4">How to Earn Points</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold">Complete Module</p>
                  <p className="text-gray-600">+100 points</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold">Weekly Challenge</p>
                  <p className="text-gray-600">+150 points</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-semibold">Community Feedback</p>
                  <p className="text-gray-600">+25 points per review</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Crown className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="font-semibold">Daily Streak</p>
                  <p className="text-gray-600">+10 points/day</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}