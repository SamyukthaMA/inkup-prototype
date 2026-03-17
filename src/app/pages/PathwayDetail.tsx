import { useNavigate, useParams } from "react-router";
import { Navigation } from "../components/Navigation";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import {
  GraduationCap,
  Sparkles,
  Users,
  Briefcase,
  Building2,
  BookOpen,
  Clock,
  Lock,
  CheckCircle2,
  PlayCircle,
  ArrowLeft,
} from "lucide-react";
import { pathways } from "../data/pathways";
import { motion } from "motion/react";

const iconMap: Record<string, any> = {
  BookOpen,
  GraduationCap,
  Sparkles,
  Users,
  Briefcase,
  Building2,
};

export function PathwayDetail() {
  const { pathwayId } = useParams();
  const navigate = useNavigate();
  
  const pathway = pathways.find((p) => p.id === pathwayId);

  if (!pathway) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <p>Pathway not found</p>
        </div>
      </div>
    );
  }

  const Icon = iconMap[pathway.icon];
  const completedModules = pathway.modules.filter(m => m.completed).length;

  // Group modules by zone if pathway has zones
  const groupedModules = pathway.hasZones
    ? pathway.modules.reduce((acc, module) => {
        const zone = module.zone || "Other";
        if (!acc[zone]) acc[zone] = [];
        acc[zone].push(module);
        return acc;
      }, {} as Record<string, typeof pathway.modules>)
    : { "All Modules": pathway.modules };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button
            variant="ghost"
            onClick={() => navigate("/dashboard")}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>

          {/* Pathway Header */}
          <Card className="p-8 mb-8">
            <div className="flex items-start gap-6">
              <div className={`w-20 h-20 bg-gradient-to-br ${pathway.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                <Icon className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2 dark:text-white">{pathway.title}</h1>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{pathway.description}</p>
                
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Progress</p>
                    <div className="flex items-center gap-3">
                      <Progress value={pathway.progress} className="w-40 h-2" />
                      <span className="font-semibold text-indigo-600">{pathway.progress}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Modules Completed</p>
                    <p className="font-semibold dark:text-white">{completedModules} / {pathway.modules.length}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Modules List */}
          <div>
            <h2 className="text-2xl font-bold mb-6 dark:text-white">Course Modules</h2>
            
            {Object.entries(groupedModules).map(([zoneName, zoneModules], zoneIndex) => (
              <div key={zoneName} className="mb-8 last:mb-0">
                {pathway.hasZones && (
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400 mb-1">
                      {zoneName}
                    </h3>
                    <div className="h-1 w-20 bg-indigo-600 rounded-full"></div>
                  </div>
                )}
                
                <div className="space-y-4">
                  {zoneModules.map((module, index) => (
                    <motion.div
                      key={module.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * (zoneIndex * 2 + index), duration: 0.4 }}
                    >
                      <Card
                        className={`p-6 transition-all ${
                          module.locked
                            ? "opacity-60 cursor-not-allowed"
                            : "hover:shadow-lg cursor-pointer"
                        }`}
                        onClick={() => !module.locked && navigate(`/exercise/${module.id}`)}
                      >
                        <div className="flex items-center gap-6">
                          {/* Module Number */}
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                            module.completed
                              ? "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400"
                              : module.locked
                              ? "bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600"
                              : "bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400"
                          }`}>
                            {module.completed ? (
                              <CheckCircle2 className="w-6 h-6" />
                            ) : module.locked ? (
                              <Lock className="w-6 h-6" />
                            ) : (
                              <PlayCircle className="w-6 h-6" />
                            )}
                          </div>

                          {/* Module Info */}
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg dark:text-white">{module.title}</h3>
                              {module.completed && (
                                <Badge className="bg-green-600">Completed</Badge>
                              )}
                              {module.locked && (
                                <Badge variant="secondary">Locked</Badge>
                              )}
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{module.description}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {module.duration}
                              </span>
                              {!module.locked && !module.completed && (
                                <Badge variant="outline" className="bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800">
                                  Ready to start
                                </Badge>
                              )}
                            </div>
                          </div>

                          {/* Action Button */}
                          {!module.locked && (
                            <Button
                              className={module.completed ? "bg-green-600 hover:bg-green-700" : ""}
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/exercise/${module.id}`);
                              }}
                            >
                              {module.completed ? "Review" : "Start"}
                            </Button>
                          )}
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <Card className="p-6 mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950 dark:to-purple-950 border-indigo-100 dark:border-indigo-900">
              <h3 className="font-semibold mb-2 dark:text-white">💡 Learning Tips</h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>• Complete modules in order to unlock the next one</li>
                <li>• Practice regularly to maintain your learning streak</li>
                <li>• Share your work in the Community for feedback</li>
                <li>• Complete all modules to earn pathway completion badge</li>
              </ul>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}