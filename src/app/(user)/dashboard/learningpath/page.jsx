"use client";
import React, { useEffect, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Book,
  Clock,
  Target,
  Users,
  GraduationCap,
  Calendar,
  RefreshCw,
  Sparkles,
  AlertTriangle,
  Award,
} from "lucide-react";

import { getLearningPath, setLearningPath } from "@/firebase/learningpath/crud";
import { getResume } from "@/firebase/users/read";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import Link from "next/link";
import confetti from "canvas-confetti";
import GenerateLearningPath from "@/app/AiModels/learningRecommendationModel";

const LearningPath = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [resumeData, setResumeData] = useState(null);
  const [learningTopic, setLearningTopic] = useState("");
  const user = useSelector((state) => state?.user);

  // Access the nested learning_path object
  const learningPaths = data?.learning_path || data;
  const [expandedModule, setExpandedModule] = useState(null);
  const [expandedPhase, setExpandedPhase] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const rr = await getResume({ uid: user?.uid });
        if (rr) {
          setResumeData(rr);
          if (rr.learningInterest) {
            setLearningTopic(rr.learningInterest);
          }
        }

        try {
          const res = await getLearningPath({ uid: user?.uid });
          if (res) {
            setData(res);
          }
        } catch (error) {
          console.log("No existing learning paths found");
        }
      } catch (error) {
        console.log("error", error);
        toast.error(error.message || "An error occurred");
        setError("Unable to load data. Please try again.");
      }
    })();
  }, [user]);

  const handleGenerateLearningPath = async () => {
    setIsLoading(true);
    setError(null);
    try {
      if (resumeData) {
        const assessmentWithTopic = {
          ...resumeData,
          learningTopic: learningTopic || "Not specified",
        };

        const res = await GenerateLearningPath({
          assessmentData: assessmentWithTopic,
        });
        const aiResponse = JSON.parse(await res);
        console.log("AI :RES:", JSON.stringify(aiResponse));

        if (user?.uid && aiResponse) {
          const result = await setLearningPath({
            uid: user?.uid,
            learningPaths: aiResponse,
          });

          if (result) {
            toast.success("Learning Path Generated Successfully");
            setData(aiResponse);
            confetti();
          }
        }
      } else {
        throw new Error("No assessment data available");
      }
    } catch (err) {
      console.error("Error generating learning path:", err);
      toast.error("Failed to Generate Learning Path. Try Again");
      setError("Failed to generate learning path. Please check your data and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const getColorByDifficulty = (level) => {
    if (level === "Advanced") return "bg-gradient-to-r from-purple-600 to-indigo-600 text-white";
    if (level === "Intermediate") return "bg-gradient-to-r from-purple-500 to-indigo-500 text-white";
    return "bg-gradient-to-r from-purple-300 to-indigo-300 text-purple-900";
  };

  const SkillBadge = ({ skillName, toolsTechnologies, proficiencyLevel }) => (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-purple-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="flex justify-between items-center mb-3">
        <span className="font-semibold text-purple-800 dark:text-purple-200 text-lg">{skillName}</span>
        <span
          className={`text-sm px-4 py-1 rounded-full font-medium ${proficiencyLevel === "Advanced"
            ? "bg-purple-600 text-white"
            : proficiencyLevel === "Intermediate"
            ? "bg-purple-500 text-white"
            : "bg-purple-200 text-purple-900"
          }`}
        >
          {proficiencyLevel}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {toolsTechnologies.map((tech, index) => (
          <span
            key={index}
            className="text-sm bg-purple-100 dark:bg-gray-700 text-purple-700 dark:text-purple-200 border border-purple-200 dark:border-gray-600 rounded-full px-3 py-1 text-center"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );

  const LearningPathCard = () => (
    <div className="mb-8 rounded-3xl shadow-xl border border-purple-200/50 dark:border-gray-700/50 overflow-hidden bg-gradient-to-b from-white to-purple-50 dark:from-gray-900 dark:to-gray-800 transition-all duration-300">
      <div className="p-8 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="flex items-center gap-4">
          <Book className="h-8 w-8" />
          <h2 className="text-2xl font-bold">{learningPaths.learningPath.pathOverview.name}</h2>
        </div>
        <div className="flex items-center gap-4 mt-4">
          <span
            className={`px-5 py-2 rounded-full text-sm font-medium ${getColorByDifficulty(
              learningPaths.learningPath.pathOverview.difficultyLevel
            )}`}
          >
            {learningPaths.learningPath.pathOverview.difficultyLevel}
          </span>
        </div>
      </div>

      <div className="p-8 space-y-8">
        <div>
          <h3 className="text-purple-800 dark:text-purple-300 font-semibold text-xl mb-3 flex items-center">
            <Sparkles className="mr-2 h-5 w-5" /> Overview
          </h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            {learningPaths.learningPath.pathOverview.description}
          </p>
        </div>

        <div>
          <h3 className="text-purple-800 dark:text-purple-300 font-semibold text-xl mb-3 flex items-center">
            <Target className="mr-2 h-5 w-5" /> Target Audience
          </h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            {learningPaths.learningPath.pathOverview.targetAudience}
          </p>
        </div>

        {learningPaths.learningPath.timeline && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md">
            <h3 className="text-purple-800 dark:text-purple-300 font-semibold text-xl mb-4 flex items-center">
              <Calendar className="mr-2 h-5 w-5" /> Timeline
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-purple-50 dark:bg-gray-700 p-4 rounded-lg border border-purple-100 dark:border-gray-600">
                <span className="text-purple-600 dark:text-purple-400 font-medium block mb-1">
                  Total Duration
                </span>
                <span className="text-gray-700 dark:text-gray-200">
                  {learningPaths.learningPath.timeline.totalDuration}
                </span>
              </div>
              <div className="bg-purple-50 dark:bg-gray-700 p-4 rounded-lg border border-purple-100 dark:border-gray-600">
                <span className="text-purple-600 dark:text-purple-400 font-medium block mb-1">
                  Weekly Commitment
                </span>
                <span className="text-gray-700 dark:text-gray-200">
                  {learningPaths.learningPath.timeline.weeklyCommitment}
                </span>
              </div>
            </div>
            <h4 className="text-purple-700 dark:text-purple-400 font-medium mb-4">Learning Phases</h4>
            {learningPaths.learningPath.timeline.phases?.map((phase, index) => (
              <div
                key={index}
                className="border border-purple-200/50 dark:border-gray-700/50 rounded-xl mb-3 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div
                  className="bg-purple-100 dark:bg-gray-800 p-4 flex justify-between items-center cursor-pointer"
                  onClick={() => setExpandedPhase(expandedPhase === index ? null : index)}
                >
                  <h4 className="font-medium text-purple-900 dark:text-purple-200 text-lg">
                    {phase.phaseName}
                  </h4>
                  {expandedPhase === index ? (
                    <ChevronUp size={20} className="text-purple-600 dark:text-purple-400" />
                  ) : (
                    <ChevronDown size={20} className="text-purple-600 dark:text-purple-400" />
                  )}
                </div>
                {expandedPhase === index && (
                  <div className="p-4 bg-white dark:bg-gray-900">
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Duration: {phase.duration} ({phase.weekRange})
                    </p>
                    <h5 className="text-purple-700 dark:text-purple-400 font-medium mb-2">Objectives</h5>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
                      {phase.objectives?.map((obj, idx) => (
                        <li key={idx}>{obj}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {learningPaths.learningPath.modules && (
          <div>
            <h3 className="text-purple-800 dark:text-purple-300 font-semibold text-xl mb-4 flex items-center">
              <Book className="mr-2 h-5 w-5" /> Learning Modules
            </h3>
            {learningPaths.learningPath.modules?.map((module, index) => (
              <div
                key={index}
                className="border border-purple-200/50 dark:border-gray-700/50 rounded-xl mb-4 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div
                  className="bg-gradient-to-r from-purple-100 to-indigo-100 dark:from-gray-800 dark:to-gray-700 p-4 flex justify-between items-center cursor-pointer"
                  onClick={() => setExpandedModule(expandedModule === index ? null : index)}
                >
                  <h4 className="font-medium text-purple-900 dark:text-purple-200 text-lg">
                    {module.moduleName}
                  </h4>
                  {expandedModule === index ? (
                    <ChevronUp size={20} className="text-purple-600 dark:text-purple-400" />
                  ) : (
                    <ChevronDown size={20} className="text-purple-600 dark:text-purple-400" />
                  )}
                </div>
                {expandedModule === index && (
                  <div className="p-6 bg-white dark:bg-gray-900 space-y-6">
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {module.description}
                    </p>
                    <div>
                      <h5 className="text-purple-700 dark:text-purple-400 font-medium mb-3 flex items-center">
                        <Target size={16} className="mr-2" /> Learning Outcomes
                      </h5>
                      <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
                        {module.learningOutcomes?.map((outcome, idx) => (
                          <li key={idx}>{outcome}</li>
                        ))}
                      </ul>
                    </div>
                    {module.skillsDeveloped && (
                      <div>
                        <h5 className="text-purple-700 dark:text-purple-400 font-medium mb-3">
                          Skills Developed
                        </h5>
                        {module.skillsDeveloped.technicalSkills && (
                          <div className="mb-4">
                            <h6 className="text-purple-600 dark:text-purple-400 font-medium mb-2">
                              Technical Skills
                            </h6>
                            {module.skillsDeveloped.technicalSkills?.map((skill, idx) => (
                              <SkillBadge key={idx} {...skill} />
                            ))}
                          </div>
                        )}
                        {module.skillsDeveloped.softSkills && (
                          <div>
                            <h6 className="text-purple-600 dark:text-purple-400 font-medium mb-2">
                              Soft Skills
                            </h6>
                            <div className="flex flex-wrap gap-2">
                              {module.skillsDeveloped.softSkills?.map((skill, idx) => (
                                <span
                                  key={idx}
                                  className="bg-purple-100 dark:bg-gray-700 text-purple-700 dark:text-purple-200 px-4 py-1 rounded-full text-sm"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    {module.resources && (
                      <div>
                        <h5 className="text-purple-700 dark:text-purple-400 font-medium mb-3 flex items-center">
                          <Book size={16} className="mr-2" /> Resources
                        </h5>
                        {module.resources.onlineCourses && (
                          <div className="mb-4">
                            <h6 className="text-purple-600 dark:text-purple-400 font-medium mb-2">Online Courses</h6>
                            <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
                              {module.resources.onlineCourses?.map((course, idx) => (
                                <li key={idx}>
                                  <Link
                                    href={course.link}
                                    className="text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                  >
                                    {course.courseName} ({course.platform}, {course.duration})
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {module.resources.readingMaterials && (
                          <div className="mb-4">
                            <h6 className="text-purple-600 dark:text-purple-400 font-medium mb-2">Reading Materials</h6>
                            <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
                              {module.resources.readingMaterials?.map((material, idx) => (
                                <li key={idx}>
                                  {material.title} by {material.author} ({material.source})
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {module.resources.practicalExercises && (
                          <div>
                            <h6 className="text-purple-600 dark:text-purple-400 font-medium mb-2">Practical Exercises</h6>
                            <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
                              {module.resources.practicalExercises?.map((exercise, idx) => (
                                <li key={idx}>
                                  <Link
                                    href={exercise.link}
                                    className="text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                  >
                                    {exercise.exerciseName} ({exercise.type})
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {learningPaths.learningPath.assessmentPlan && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md">
            <h3 className="text-purple-800 dark:text-purple-300 font-semibold text-xl mb-4 flex items-center">
              <Award className="mr-2 h-5 w-5" /> Assessment Plan
            </h3>
            {learningPaths.learningPath.assessmentPlan.assessments?.map((assessment, index) => (
              <div key={index} className="mb-4 p-4 bg-purple-50 dark:bg-gray-700 rounded-lg">
                <h4 className="text-purple-700 dark:text-purple-400 font-medium">{assessment.assessmentType}</h4>
                <p className="text-gray-600 dark:text-gray-300">{assessment.description} (Frequency: {assessment.frequency})</p>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2 mt-2">
                  {assessment.resources?.map((res, idx) => (
                    <li key={idx}>{res}</li>
                  ))}
                </ul>
              </div>
            ))}
            <h4 className="text-purple-700 dark:text-purple-400 font-medium mt-4 mb-2">Progress Tracking</h4>
            <p className="text-gray-600 dark:text-gray-300 mb-2">Tools: {learningPaths.learningPath.assessmentPlan.progressTracking.tools?.join(", ")}</p>
            <p className="text-gray-600 dark:text-gray-300">Metrics: {learningPaths.learningPath.assessmentPlan.progressTracking.metrics?.join(", ")}</p>
          </div>
        )}

        {learningPaths.learningPath.supportResources && (
          <div className="mt-6">
            <h3 className="text-purple-800 dark:text-purple-300 font-semibold text-xl mb-4 flex items-center">
              <Users className="mr-2 h-5 w-5" /> Support Resources
            </h3>
            <h4 className="text-purple-700 dark:text-purple-400 font-medium mb-2">Communities</h4>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2 mb-4">
              {learningPaths.learningPath.supportResources.communities?.map((community, idx) => (
                <li key={idx}>
                  <Link
                    href={community.link}
                    className="text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {community.name} ({community.platform})
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-purple-700 dark:text-purple-400 font-medium mb-2">Mentorship</h4>
            <p className="text-gray-600 dark:text-gray-300 mb-2">Platforms: {learningPaths.learningPath.supportResources.mentorship.platforms?.join(", ")}</p>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
              {learningPaths.learningPath.supportResources.mentorship.tips?.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Learning Topic Section */}
      <div className="mb-12 bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-purple-200/50 dark:border-gray-700/50 overflow-hidden transform transition-all duration-300">
        <div className="p-8 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
          <h2 className="text-2xl font-bold flex items-center">
            <Target className="mr-3 h-7 w-7" /> Choose Your Learning Topic
          </h2>
        </div>
        <div className="p-8">
          <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
            Enter the topic you want to master, and we'll create a personalized learning path for you:
          </p>
          <textarea
            value={learningTopic}
            onChange={(e) => setLearningTopic(e.target.value)}
            placeholder="e.g., I'm interested in learning machine learning, focusing on neural networks and applications in healthcare..."
            className="w-full h-36 p-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
          />
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleGenerateLearningPath}
              disabled={isLoading || !resumeData}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Generating...
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 h-5 w-5" />
                  {learningPaths ? "Regenerate Learning Path" : "Generate Learning Path"}
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Loading Indicator */}
      {isLoading && (
        <div className="text-center py-12">
          <div className="inline-flex items-center px-6 py-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl shadow-lg">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600 dark:border-purple-400 mr-3"></div>
            <span className="text-purple-700 dark:text-purple-300 font-medium text-lg">
              Crafting your personalized learning path...
            </span>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="text-center py-12 mb-12">
          <AlertTriangle size={56} className="text-red-400 dark:text-red-300 mx-auto mb-4" />
          <p className="text-red-400 dark:text-red-300 text-2xl font-medium mb-4">{error}</p>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Please try again or contact support if the issue persists.
          </p>
        </div>
      )}

      {/* Learning Path Display */}
      {learningPaths && !isLoading && (
        <>
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-purple-800 dark:text-purple-300 mb-4">
              Your Personalized Learning Path
            </h1>
            <p className="text-purple-600 dark:text-purple-400 text-xl max-w-3xl mx-auto">
              A tailored roadmap for mastering <span className="font-semibold">{learningPaths.topic}</span>, designed based on your interests and goals.
            </p>
          </div>

          <LearningPathCard />
        </>
      )}

      {!learningPaths && !isLoading && (
        <div className="text-center py-16">
          <AlertTriangle size={56} className="text-red-400 dark:text-red-300 mx-auto mb-4" />
          <p className="text-red-400 dark:text-red-300 text-2xl font-medium mb-4">
            No Learning Path Available
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Enter a learning topic above and click "Generate Learning Path" to start your journey.
          </p>
        </div>
      )}
    </div>
  );
};

export default LearningPath;