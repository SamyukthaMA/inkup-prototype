import { useState } from "react";
import { Navigation } from "../components/Navigation";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  ThumbsUp,
  Flame,
  MessageCircle,
  TrendingUp,
  Clock,
  Filter,
} from "lucide-react";
import { communityPosts } from "../data/mockData";
import { motion } from "motion/react";

export function Community() {
  const [selectedFilter, setSelectedFilter] = useState("all");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2 dark:text-white">Roast & Toast 🔥</h1>
          <p className="text-gray-600 dark:text-gray-400">Share your work and get constructive feedback from the community</p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mb-6"
        >
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All Posts</TabsTrigger>
              <TabsTrigger value="trending">
                <TrendingUp className="w-4 h-4 mr-2" />
                Trending
              </TabsTrigger>
              <TabsTrigger value="recent">
                <Clock className="w-4 h-4 mr-2" />
                Recent
              </TabsTrigger>
              <TabsTrigger value="filter">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-700">Total Toasts Given</p>
                  <p className="text-2xl font-bold text-green-900">234</p>
                </div>
                <ThumbsUp className="w-8 h-8 text-green-600" />
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            <Card className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-700">Roasts Received</p>
                  <p className="text-2xl font-bold text-orange-900">12</p>
                </div>
                <Flame className="w-8 h-8 text-orange-600" />
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-700">Comments Made</p>
                  <p className="text-2xl font-bold text-blue-900">67</p>
                </div>
                <MessageCircle className="w-8 h-8 text-blue-600" />
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Community Posts */}
        <div className="space-y-6">
          {communityPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.4 }}
            >
              <Card className="p-6 hover:shadow-lg transition-shadow">
                {/* Post Header */}
                <div className="flex items-start gap-4 mb-4">
                  <Avatar>
                    <AvatarFallback className="bg-indigo-100 text-indigo-700">
                      {post.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{post.author}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-sm text-gray-500">{post.timestamp}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {post.pathway}
                    </Badge>
                  </div>
                </div>

                {/* Post Content */}
                <h3 className="font-semibold text-lg mb-2">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>

                {/* Post Preview */}
                <div className="bg-gray-50 p-4 rounded-lg mb-4 border border-gray-200">
                  <pre className="text-sm whitespace-pre-wrap font-sans text-gray-700 line-clamp-4">
                    {post.content}
                  </pre>
                  <button className="text-sm text-indigo-600 hover:text-indigo-700 mt-2">
                    Read more →
                  </button>
                </div>

                {/* Post Actions */}
                <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                  <button className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors">
                    <ThumbsUp className="w-5 h-5" />
                    <span className="font-semibold">{post.toasts}</span>
                    <span className="text-sm">Toast</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors">
                    <Flame className="w-5 h-5" />
                    <span className="font-semibold">{post.roasts}</span>
                    <span className="text-sm">Roast</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span className="font-semibold">{post.comments}</span>
                    <span className="text-sm">Comments</span>
                  </button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Card className="p-6 mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-100">
            <h3 className="font-semibold mb-3">🌟 Community Guidelines</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
              <div>
                <h4 className="font-semibold text-green-700 mb-2">Toast (👍) when you see:</h4>
                <ul className="space-y-1">
                  <li>• Clear, well-structured writing</li>
                  <li>• Creative approaches</li>
                  <li>• Good use of guidelines</li>
                  <li>• Improvement from previous work</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-orange-700 mb-2">Roast (🔥) constructively:</h4>
                <ul className="space-y-1">
                  <li>• Point out specific areas to improve</li>
                  <li>• Always suggest alternatives</li>
                  <li>• Be respectful and helpful</li>
                  <li>• Focus on the work, not the person</li>
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}