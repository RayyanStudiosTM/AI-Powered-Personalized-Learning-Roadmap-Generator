import { SchemaType } from "@google/generative-ai";

;

export const careerRecommendationsSchema = {
  description: "Career recommendations based on assessment data",
  type: SchemaType.OBJECT,
  properties: {
    career_recommendations: {
      type: SchemaType.OBJECT,
      properties: {
        primaryCareerPaths: {
          type: SchemaType.ARRAY,
          description: "List of primary recommended career paths",
          items: {
            type: SchemaType.OBJECT,
            properties: {
              career: {
                type: SchemaType.STRING,
                description: "The name of the career path",
              },
              matchScore: {
                type: SchemaType.NUMBER,
                description: "Compatibility score for this career path",
              },
              reasonForMatch: {
                type: SchemaType.STRING,
                description:
                  "Explanation of why this career matches the assessment",
              },
              industryOutlook: {
                type: SchemaType.OBJECT,
                description: "Information about the industry outlook",
                properties: {
                  growthRate: {
                    type: SchemaType.STRING,
                    description: "Projected growth rate of the industry",
                  },
                  marketDemand: {
                    type: SchemaType.STRING,
                    description: "Current market demand for professionals",
                  },
                  futureProspects: {
                    type: SchemaType.STRING,
                    description: "Future prospects of the career path",
                  },
                  topRecruiters: {
                    type: SchemaType.ARRAY,
                    description:
                      "Information about top recruiters in this field",
                    items: {
                      type: SchemaType.OBJECT,
                      properties: {
                        type: {
                          type: SchemaType.STRING,
                          description: "Type of recruiter or industry segment",
                        },
                        companies: {
                          type: SchemaType.ARRAY,
                          description:
                            "List of major companies hiring in this field",
                          items: {
                            type: SchemaType.STRING,
                          },
                        },
                        averagePackage: {
                          type: SchemaType.STRING,
                          description: "Average compensation package offered",
                        },
                      },
                      required: ["type", "companies", "averagePackage"],
                    },
                  },
                },
                required: [
                  "growthRate",
                  "marketDemand",
                  "futureProspects",
                  "topRecruiters",
                ],
              },
              subFields: {
                type: SchemaType.ARRAY,
                description: "Specialized sub-fields within this career path",
                items: {
                  type: SchemaType.OBJECT,
                  properties: {
                    name: {
                      type: SchemaType.STRING,
                      description: "Name of the sub-field",
                    },
                    description: {
                      type: SchemaType.STRING,
                      description: "Description of the sub-field",
                    },
                    currentTrends: {
                      type: SchemaType.ARRAY,
                      description: "Current trends in this sub-field",
                      items: {
                        type: SchemaType.STRING,
                      },
                    },
                    requiredSkills: {
                      type: SchemaType.OBJECT,
                      description: "Skills required for this sub-field",
                      properties: {
                        technical: {
                          type: SchemaType.ARRAY,
                          description: "Technical skills required",
                          items: {
                            type: SchemaType.OBJECT,
                            properties: {
                              skill: {
                                type: SchemaType.STRING,
                                description: "Name of the technical skill",
                              },
                              technologies: {
                                type: SchemaType.ARRAY,
                                description: "Related technologies or tools",
                                items: {
                                  type: SchemaType.STRING,
                                },
                              },
                              proficiencyLevel: {
                                type: SchemaType.STRING,
                                description: "Required proficiency level",
                              },
                            },
                            required: [
                              "skill",
                              "technologies",
                              "proficiencyLevel",
                            ],
                          },
                        },
                        soft: {
                          type: SchemaType.ARRAY,
                          description: "Soft skills required",
                          items: {
                            type: SchemaType.STRING,
                          },
                        },
                      },
                      required: ["technical", "soft"],
                    },
                    preparationResources: {
                      type: SchemaType.OBJECT,
                      description: "Resources to prepare for this sub-field",
                      properties: {
                        courses: {
                          type: SchemaType.ARRAY,
                          description: "Recommended courses",
                          items: {
                            type: SchemaType.OBJECT,
                            properties: {
                              name: {
                                type: SchemaType.STRING,
                                description: "Name of the course",
                              },
                            },
                            required: ["name"],
                          },
                        },
                      },
                      required: ["courses"],
                    },
                  },
                  required: [
                    "name",
                    "description",
                    "currentTrends",
                    "requiredSkills",
                    "preparationResources",
                  ],
                },
              },
            },
            required: [
              "career",
              "matchScore",
              "reasonForMatch",
              "industryOutlook",
              "subFields",
            ],
          },
        },
        secondaryCareerPaths: {
          type: SchemaType.ARRAY,
          description: "List of secondary recommended career paths",
          items: {
            type: SchemaType.OBJECT,
            properties: {
              career: {
                type: SchemaType.STRING,
                description: "The name of the career path",
              },
              matchScore: {
                type: SchemaType.NUMBER,
                description: "Compatibility score for this career path",
              },
              reasonForMatch: {
                type: SchemaType.STRING,
                description:
                  "Explanation of why this career matches the assessment",
              },
              industryOutlook: {
                type: SchemaType.OBJECT,
                description: "Information about the industry outlook",
                properties: {
                  growthRate: {
                    type: SchemaType.STRING,
                    description: "Projected growth rate of the industry",
                  },
                  marketDemand: {
                    type: SchemaType.STRING,
                    description: "Current market demand for professionals",
                  },
                  futureProspects: {
                    type: SchemaType.STRING,
                    description: "Future prospects of the career path",
                  },
                  topRecruiters: {
                    type: SchemaType.ARRAY,
                    description:
                      "Information about top recruiters in this field",
                    items: {
                      type: SchemaType.OBJECT,
                      properties: {
                        type: {
                          type: SchemaType.STRING,
                          description: "Type of recruiter or industry segment",
                        },
                        companies: {
                          type: SchemaType.ARRAY,
                          description:
                            "List of major companies hiring in this field",
                          items: {
                            type: SchemaType.STRING,
                          },
                        },
                        averagePackage: {
                          type: SchemaType.STRING,
                          description: "Average compensation package offered",
                        },
                      },
                      required: ["type", "companies", "averagePackage"],
                    },
                  },
                },
                required: [
                  "growthRate",
                  "marketDemand",
                  "futureProspects",
                  "topRecruiters",
                ],
              },
              subFields: {
                type: SchemaType.ARRAY,
                description: "Specialized sub-fields within this career path",
                items: {
                  type: SchemaType.OBJECT,
                  properties: {
                    name: {
                      type: SchemaType.STRING,
                      description: "Name of the sub-field",
                    },
                    description: {
                      type: SchemaType.STRING,
                      description: "Description of the sub-field",
                    },
                    currentTrends: {
                      type: SchemaType.ARRAY,
                      description: "Current trends in this sub-field",
                      items: {
                        type: SchemaType.STRING,
                      },
                    },
                    requiredSkills: {
                      type: SchemaType.OBJECT,
                      description: "Skills required for this sub-field",
                      properties: {
                        technical: {
                          type: SchemaType.ARRAY,
                          description: "Technical skills required",
                          items: {
                            type: SchemaType.OBJECT,
                            properties: {
                              skill: {
                                type: SchemaType.STRING,
                                description: "Name of the technical skill",
                              },
                              technologies: {
                                type: SchemaType.ARRAY,
                                description: "Related technologies or tools",
                                items: {
                                  type: SchemaType.STRING,
                                },
                              },
                              proficiencyLevel: {
                                type: SchemaType.STRING,
                                description: "Required proficiency level",
                              },
                            },
                            required: [
                              "skill",
                              "technologies",
                              "proficiencyLevel",
                            ],
                          },
                        },
                        soft: {
                          type: SchemaType.ARRAY,
                          description: "Soft skills required",
                          items: {
                            type: SchemaType.STRING,
                          },
                        },
                      },
                      required: ["technical", "soft"],
                    },
                    preparationResources: {
                      type: SchemaType.OBJECT,
                      description: "Resources to prepare for this sub-field",
                      properties: {
                        courses: {
                          type: SchemaType.ARRAY,
                          description: "Recommended courses",
                          items: {
                            type: SchemaType.OBJECT,
                            properties: {
                              name: {
                                type: SchemaType.STRING,
                                description: "Name of the course",
                              },
                            },
                            required: ["name"],
                          },
                        },
                      },
                      required: ["courses"],
                    },
                  },
                  required: [
                    "name",
                    "description",
                    "currentTrends",
                    "requiredSkills",
                    "preparationResources",
                  ],
                },
              },
            },
            required: [
              "career",
              "matchScore",
              "reasonForMatch",
              "industryOutlook",
              "subFields",
            ],
          },
        },
        additionalInsights: {
          type: SchemaType.OBJECT,
          description:
            "Additional insights about career progression and work-life balance",
          properties: {
            careerProgression: {
              type: SchemaType.OBJECT,
              description: "Expected career progression over time",
              properties: {
                year1: {
                  type: SchemaType.OBJECT,
                  description: "Expected position after 1 year",
                  properties: {
                    role: {
                      type: SchemaType.STRING,
                      description: "Expected role",
                    },
                    focus: {
                      type: SchemaType.STRING,
                      description: "Focus areas",
                    },
                    expectedPackage: {
                      type: SchemaType.STRING,
                      description: "Expected compensation package",
                    },
                  },
                  required: ["role", "focus", "expectedPackage"],
                },
                year3: {
                  type: SchemaType.OBJECT,
                  description: "Expected position after 3 years",
                  properties: {
                    role: {
                      type: SchemaType.STRING,
                      description: "Expected role",
                    },
                    focus: {
                      type: SchemaType.STRING,
                      description: "Focus areas",
                    },
                    expectedPackage: {
                      type: SchemaType.STRING,
                      description: "Expected compensation package",
                    },
                  },
                  required: ["role", "focus", "expectedPackage"],
                },
                year5: {
                  type: SchemaType.OBJECT,
                  description: "Expected position after 5 years",
                  properties: {
                    role: {
                      type: SchemaType.STRING,
                      description: "Expected role",
                    },
                    focus: {
                      type: SchemaType.STRING,
                      description: "Focus areas",
                    },
                    expectedPackage: {
                      type: SchemaType.STRING,
                      description: "Expected compensation package",
                    },
                  },
                  required: ["role", "focus", "expectedPackage"],
                },
              },
              required: ["year1", "year3", "year5"],
            },
            workLifeBalance: {
              type: SchemaType.OBJECT,
              description: "Work-life balance information",
              properties: {
                averageWorkHours: {
                  type: SchemaType.STRING,
                  description: "Average work hours per week",
                },
                remoteOpportunities: {
                  type: SchemaType.STRING,
                  description: "Availability of remote work opportunities",
                },
                stressLevel: {
                  type: SchemaType.STRING,
                  description: "Typical stress level of the career",
                },
                tips: {
                  type: SchemaType.ARRAY,
                  description: "Tips for maintaining work-life balance",
                  items: {
                    type: SchemaType.STRING,
                  },
                },
              },
              required: [
                "averageWorkHours",
                "remoteOpportunities",
                "stressLevel",
                "tips",
              ],
            },
          },
          required: ["careerProgression", "workLifeBalance"],
        },
      },
      required: [
        "primaryCareerPaths",
        "secondaryCareerPaths",
        "additionalInsights",
      ],
    },
  },
  required: ["career_recommendations"],
};



export const learningPathSchema = {
  description: "Detailed learning path for a specific topic with timeline and resources",
  type: SchemaType.OBJECT,
  properties: {
    learning_path: {
      type: SchemaType.OBJECT,
      properties: {
        topic: {
          type: SchemaType.STRING,
          description: "The main topic or subject of the learning path",
        },
        learningPath: {
          type: SchemaType.OBJECT,
          description: "Comprehensive learning path for the specified topic",
          properties: {
            pathOverview: {
              type: SchemaType.OBJECT,
              description: "Overview of the learning path",
              properties: {
                name: {
                  type: SchemaType.STRING,
                  description: "Name of the learning path",
                },
                description: {
                  type: SchemaType.STRING,
                  description: "Detailed description of the learning path and its goals",
                },
                difficultyLevel: {
                  type: SchemaType.STRING,
                  description: "Difficulty level of the learning path (e.g., Beginner, Intermediate, Advanced)",
                },
                targetAudience: {
                  type: SchemaType.STRING,
                  description: "Intended audience for the learning path (e.g., students, professionals)",
                },
              },
              required: ["name", "description", "difficultyLevel", "targetAudience"],
            },
            timeline: {
              type: SchemaType.OBJECT,
              description: "Structured timeline for completing the learning path",
              properties: {
                totalDuration: {
                  type: SchemaType.STRING,
                  description: "Total estimated duration to complete the path (e.g., '4 months')",
                },
                weeklyCommitment: {
                  type: SchemaType.STRING,
                  description: "Estimated weekly time commitment (e.g., '6-8 hours')",
                },
                phases: {
                  type: SchemaType.ARRAY,
                  description: "Phases of the learning path with specific goals",
                  items: {
                    type: SchemaType.OBJECT,
                    properties: {
                      phaseName: {
                        type: SchemaType.STRING,
                        description: "Name of the phase (e.g., Foundation, Intermediate)",
                      },
                      duration: {
                        type: SchemaType.STRING,
                        description: "Estimated duration of the phase",
                      },
                      weekRange: {
                        type: SchemaType.STRING,
                        description: "Week range for this phase (e.g., 'Weeks 1-4')",
                      },
                      objectives: {
                        type: SchemaType.ARRAY,
                        description: "Learning objectives for this phase",
                        items: {
                          type: SchemaType.STRING,
                        },
                      },
                    },
                    required: ["phaseName", "duration", "weekRange", "objectives"],
                  },
                },
              },
              required: ["totalDuration", "weeklyCommitment", "phases"],
            },
            modules: {
              type: SchemaType.ARRAY,
              description: "Core modules covering the topic's key areas",
              items: {
                type: SchemaType.OBJECT,
                properties: {
                  moduleName: {
                    type: SchemaType.STRING,
                    description: "Name of the module",
                  },
                  description: {
                    type: SchemaType.STRING,
                    description: "Description of the module's content and purpose",
                  },
                  learningOutcomes: {
                    type: SchemaType.ARRAY,
                    description: "Expected outcomes after completing the module",
                    items: {
                      type: SchemaType.STRING,
                    },
                  },
                  skillsDeveloped: {
                    type: SchemaType.OBJECT,
                    description: "Skills gained through this module",
                    properties: {
                      technicalSkills: {
                        type: SchemaType.ARRAY,
                        description: "Technical skills to be acquired",
                        items: {
                          type: SchemaType.OBJECT,
                          properties: {
                            skillName: {
                              type: SchemaType.STRING,
                              description: "Name of the technical skill",
                            },
                            toolsTechnologies: {
                              type: SchemaType.ARRAY,
                              description: "Associated tools or technologies",
                              items: {
                                type: SchemaType.STRING,
                              },
                            },
                            proficiencyLevel: {
                              type: SchemaType.STRING,
                              description: "Expected proficiency level (e.g., Basic, Intermediate)",
                            },
                          },
                          required: ["skillName", "toolsTechnologies", "proficiencyLevel"],
                        },
                      },
                      softSkills: {
                        type: SchemaType.ARRAY,
                        description: "Soft skills to be developed",
                        items: {
                          type: SchemaType.STRING,
                        },
                      },
                    },
                    required: ["technicalSkills", "softSkills"],
                  },
                  resources: {
                    type: SchemaType.OBJECT,
                    description: "Recommended resources for the module",
                    properties: {
                      onlineCourses: {
                        type: SchemaType.ARRAY,
                        description: "Recommended online courses",
                        items: {
                          type: SchemaType.OBJECT,
                          properties: {
                            courseName: {
                              type: SchemaType.STRING,
                              description: "Name of the course",
                            },
                            platform: {
                              type: SchemaType.STRING,
                              description: "Platform offering the course (e.g., Coursera, edX)",
                            },
                            link: {
                              type: SchemaType.STRING,
                              description: "URL to access the course",
                            },
                            duration: {
                              type: SchemaType.STRING,
                              description: "Estimated duration to complete the course",
                            },
                          },
                          required: ["courseName", "platform", "link", "duration"],
                        },
                      },
                      readingMaterials: {
                        type: SchemaType.ARRAY,
                        description: "Recommended books or articles",
                        items: {
                          type: SchemaType.OBJECT,
                          properties: {
                            title: {
                              type: SchemaType.STRING,
                              description: "Title of the book or article",
                            },
                            author: {
                              type: SchemaType.STRING,
                              description: "Author of the material",
                            },
                            source: {
                              type: SchemaType.STRING,
                              description: "Source or publisher of the material",
                            },
                          },
                          required: ["title", "author", "source"],
                        },
                      },
                      practicalExercises: {
                        type: SchemaType.ARRAY,
                        description: "Hands-on exercises or projects",
                        items: {
                          type: SchemaType.OBJECT,
                          properties: {
                            exerciseName: {
                              type: SchemaType.STRING,
                              description: "Name of the exercise or project",
                            },
                            type: {
                              type: SchemaType.STRING,
                              description: "Type of exercise (e.g., coding challenge, case study)",
                            },
                            link: {
                              type: SchemaType.STRING,
                              description: "URL to access the exercise or project",
                            },
                          },
                          required: ["exerciseName", "type", "link"],
                        },
                      },
                    },
                    required: ["onlineCourses", "readingMaterials", "practicalExercises"],
                  },
                },
                required: ["moduleName", "description", "learningOutcomes", "skillsDeveloped", "resources"],
              },
            },
            assessmentPlan: {
              type: SchemaType.OBJECT,
              description: "Plan for assessing progress in the learning path",
              properties: {
                assessments: {
                  type: SchemaType.ARRAY,
                  description: "Methods to evaluate learning progress",
                  items: {
                    type: SchemaType.OBJECT,
                    properties: {
                      assessmentType: {
                        type: SchemaType.STRING,
                        description: "Type of assessment (e.g., quiz, project, certification)",
                      },
                      description: {
                        type: SchemaType.STRING,
                        description: "Description of the assessment",
                      },
                      frequency: {
                        type: SchemaType.STRING,
                        description: "How often the assessment should be taken",
                      },
                      resources: {
                        type: SchemaType.ARRAY,
                        description: "Resources to prepare for the assessment",
                        items: {
                          type: SchemaType.STRING,
                        },
                      },
                    },
                    required: ["assessmentType", "description", "frequency", "resources"],
                  },
                },
                progressTracking: {
                  type: SchemaType.OBJECT,
                  description: "Methods for tracking learning progress",
                  properties: {
                    tools: {
                      type: SchemaType.ARRAY,
                      description: "Tools or platforms for tracking progress",
                      items: {
                        type: SchemaType.STRING,
                      },
                    },
                    metrics: {
                      type: SchemaType.ARRAY,
                      description: "Key metrics to monitor (e.g., completion rate, skill proficiency)",
                      items: {
                        type: SchemaType.STRING,
                      },
                    },
                  },
                  required: ["tools", "metrics"],
                },
              },
              required: ["assessments", "progressTracking"],
            },
            supportResources: {
              type: SchemaType.OBJECT,
              description: "Additional support for learners",
              properties: {
                communities: {
                  type: SchemaType.ARRAY,
                  description: "Online communities or forums for learner support",
                  items: {
                    type: SchemaType.OBJECT,
                    properties: {
                      name: {
                        type: SchemaType.STRING,
                        description: "Name of the community",
                      },
                      platform: {
                        type: SchemaType.STRING,
                        description: "Platform hosting the community (e.g., Discord, Reddit)",
                      },
                      link: {
                        type: SchemaType.STRING,
                        description: "URL to join the community",
                      },
                    },
                    required: ["name", "platform", "link"],
                  },
                },
                mentorship: {
                  type: SchemaType.OBJECT,
                  description: "Mentorship opportunities for guidance",
                  properties: {
                    platforms: {
                      type: SchemaType.ARRAY,
                      description: "Platforms offering mentorship programs",
                      items: {
                        type: SchemaType.STRING,
                      },
                    },
                    tips: {
                      type: SchemaType.ARRAY,
                      description: "Tips for finding and working with mentors",
                      items: {
                        type: SchemaType.STRING,
                      },
                    },
                  },
                  required: ["platforms", "tips"],
                },
              },
              required: ["communities", "mentorship"],
            },
          },
          required: ["pathOverview", "timeline", "modules", "assessmentPlan", "supportResources"],
        },
      },
      required: ["topic", "learningPath"],
    },
  },
  required: ["learning_path"],
};