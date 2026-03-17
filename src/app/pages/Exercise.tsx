import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Navigation } from "../components/Navigation";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import {
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Send,
} from "lucide-react";
import { motion } from "motion/react";

export function Exercise() {
  const { exerciseId } = useParams();
  const navigate = useNavigate();
  const [userText, setUserText] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Mock exercise data
  const exercise = {
    id: exerciseId,
    title: "Write a Professional Cold Email",
    instruction: "Write a cold email to a potential client introducing your services. Your email should be concise, professional, and include a clear call-to-action.",
    guidelines: [
      "Keep it under 150 words",
      "Personalize the opening",
      "Highlight one key benefit",
      "End with a specific ask",
      "Professional yet friendly tone",
    ],
    example: `Subject: Quick question about [Company]'s content strategy

Hi [Name],

I noticed [Company] recently launched [Product]. Congrats on the milestone!

I help SaaS companies like yours turn complex features into compelling stories. My recent work with [Similar Company] increased their blog traffic by 300% in 6 months.

Would you be open to a 15-minute call next week to discuss how we could do something similar for [Company]?

Best,
[Your Name]`,
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowFeedback(true);
    }, 1500);
  };

  const aiFeedback = {
    overall: 78,
    strengths: [
      "Strong opening that shows research",
      "Clear value proposition mentioned",
      "Specific call-to-action included",
    ],
    improvements: [
      "Email is slightly long (182 words). Aim for 120-150 words.",
      "Consider adding more personalization beyond company name",
      "The subject line could be more specific to grab attention",
    ],
    toneAnalysis: {
      professional: 85,
      friendly: 72,
      persuasive: 68,
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Button
          variant="ghost"
          onClick={() => navigate("/dashboard")}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Instructions Panel */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-6">
                <Badge className="mb-4">Career & Freelance</Badge>
                <h1 className="text-2xl font-bold mb-4 dark:text-white">{exercise.title}</h1>
                <p className="text-gray-700 dark:text-gray-300 mb-6">{exercise.instruction}</p>

                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Guidelines:</h3>
                  <ul className="space-y-2">
                    {exercise.guidelines.map((guideline, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{guideline}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-yellow-600" />
                    Example Structure:
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <pre className="text-sm whitespace-pre-wrap font-sans text-gray-700">
                      {exercise.example}
                    </pre>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Writing Panel */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold">Your Draft</h2>
                  <span className="text-sm text-gray-500">
                    {userText.split(" ").filter(Boolean).length} words
                  </span>
                </div>

                <Textarea
                  placeholder="Start writing your cold email here..."
                  value={userText}
                  onChange={(e) => setUserText(e.target.value)}
                  className="min-h-[300px] mb-4"
                />

                <div className="flex gap-3">
                  <Button
                    className="flex-1"
                    onClick={handleAnalyze}
                    disabled={!userText.trim() || isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <>
                        <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Get AI Feedback
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => navigate("/community")}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Share to Community
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* AI Feedback */}
            {showFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="p-6 border-2 border-indigo-200 bg-indigo-50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-indigo-600" />
                      AI Analysis
                    </h3>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Overall Score</p>
                      <p className="text-2xl font-bold text-indigo-600">{aiFeedback.overall}%</p>
                    </div>
                  </div>

                  {/* Tone Analysis */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold mb-3">Tone Analysis</h4>
                    <div className="space-y-2">
                      {Object.entries(aiFeedback.toneAnalysis).map(([key, value]) => (
                        <div key={key}>
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="capitalize">{key}</span>
                            <span className="font-semibold">{value}%</span>
                          </div>
                          <Progress value={value} className="h-1.5" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Strengths */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      Strengths
                    </h4>
                    <ul className="space-y-1">
                      {aiFeedback.strengths.map((strength, idx) => (
                        <li key={idx} className="text-sm text-gray-700 pl-6">
                          • {strength}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Improvements */}
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-orange-600" />
                      Suggested Improvements
                    </h4>
                    <ul className="space-y-1">
                      {aiFeedback.improvements.map((improvement, idx) => (
                        <li key={idx} className="text-sm text-gray-700 pl-6">
                          • {improvement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-6 border-t border-indigo-200">
                    <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
                      Mark as Complete & Continue
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}