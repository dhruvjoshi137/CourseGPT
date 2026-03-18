import { generateRoadmapWithAI } from '../utils/aiService.js';

export const generateRoadmap = async (req, res) => {
    try {
        const { goal, skillLevel, language } = req.body;

        // Validation
        if (!goal || !skillLevel || !language) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields: goal, skillLevel, language'
            });
        }

        // Validate input values
        const validSkillLevels = ['Beginner', 'Intermediate', 'Advanced'];
        const validLanguages = ['English', 'Hindi'];

        if (!validSkillLevels.includes(skillLevel)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid skill level. Must be Beginner, Intermediate, or Advanced'
            });
        }

        if (!validLanguages.includes(language)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid language. Must be English or Hindi'
            });
        }

        // Generate roadmap using AI
        const roadmap = await generateRoadmapWithAI(goal, skillLevel, language);

        // Return success response
        res.json({
            success: true,
            data: roadmap
        });
    } catch (error) {
        console.error('Error generating roadmap:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating roadmap',
            error: error.message
        });
    }
};

export const getGoals = (req, res) => {
    const goals = [
        'Web Developer',
        'AI Engineer',
        'Data Scientist',
        'Mobile Developer',
        'DevOps Engineer',
        'Cloud Architect',
        'Full Stack Developer',
        'Machine Learning Engineer'
    ];

    res.json({
        success: true,
        data: goals
    });
};

export const getSampleResponse = (req, res) => {
    const sampleResponse = {
        success: true,
        data: {
            title: "Web Development Learning Path",
            duration: "6-8 months",
            description: "Complete roadmap to become a web developer from scratch",
            roadmap: [
                {
                    phase: 1,
                    title: "HTML & CSS Fundamentals",
                    duration: "4 weeks",
                    description: "Learn the building blocks of web pages",
                    topics: [
                        "HTML structure and semantics",
                        "CSS styling and positioning",
                        "Responsive design principles",
                        "Flexbox and Grid layouts"
                    ]
                },
                {
                    phase: 2,
                    title: "JavaScript Essentials",
                    duration: "6 weeks",
                    description: "Master JavaScript programming basics",
                    topics: [
                        "Variables and data types",
                        "Functions and scope",
                        "DOM manipulation",
                        "Event handling",
                        "ES6+ features"
                    ]
                },
                {
                    phase: 3,
                    title: "React Fundamentals",
                    duration: "8 weeks",
                    description: "Learn React for building interactive UIs",
                    topics: [
                        "Components and JSX",
                        "Props and State",
                        "Hooks (useState, useEffect)",
                        "Forms and validation",
                        "Component lifecycle"
                    ]
                },
                {
                    phase: 4,
                    title: "Backend with Node.js",
                    duration: "8 weeks",
                    description: "Build backend servers with Node.js and Express",
                    topics: [
                        "Express.js basics",
                        "RESTful API design",
                        "Database fundamentals (MongoDB)",
                        "Authentication and authorization",
                        "Error handling and middleware"
                    ]
                }
            ],
            courses: [
                {
                    title: "The Complete JavaScript Course 2024",
                    platform: "Udemy",
                    type: "paid",
                    rating: 4.8,
                    students: 1500000,
                    price: "$14.99",
                    url: "https://www.udemy.com/course/the-complete-javascript-course/",
                    duration: "69 hours"
                },
                {
                    title: "React - The Complete Guide 2024",
                    platform: "Udemy",
                    type: "paid",
                    rating: 4.7,
                    students: 1000000,
                    price: "$14.99",
                    url: "https://www.udemy.com/course/react-the-complete-guide/",
                    duration: "48 hours"
                },
                {
                    title: "JavaScript Fundamentals",
                    platform: "FreeCodeCamp",
                    type: "free",
                    rating: 4.9,
                    students: 2000000,
                    price: "Free",
                    url: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
                    duration: "4 hours"
                }
            ],
            resources: {
                free: [
                    {
                        platform: "YouTube",
                        channels: [
                            {
                                name: "Traversy Media",
                                url: "https://www.youtube.com/c/TraversyMedia",
                                content: "Web development tutorials"
                            },
                            {
                                name: "FreeCodeCamp",
                                url: "https://www.youtube.com/c/FreeCodeCamp",
                                content: "Full courses and tutorials"
                            }
                        ]
                    }
                ],
                paid: [
                    {
                        platform: "Udemy",
                        courses: ["JavaScript", "React", "Node.js"],
                        avgPrice: "$14.99"
                    },
                    {
                        platform: "Coursera",
                        courses: ["Web Development", "Specializations"],
                        avgPrice: "$39-49/month"
                    }
                ]
            },
            nextSteps: [
                "Complete HTML & CSS basics with small projects",
                "Build 3-5 vanilla JavaScript projects",
                "Learn React and build 2-3 React applications",
                "Master Node.js and create REST APIs",
                "Build a full-stack project combining frontend and backend"
            ]
        }
    };

    res.json(sampleResponse);
};
