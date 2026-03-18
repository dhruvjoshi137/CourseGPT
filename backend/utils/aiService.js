import axios from 'axios';

// Mock data for fallback when API key is not available
const mockRoadmaps = {
    'Web Developer': {
        Beginner: {
            English: {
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
                        id: 1,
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
                        id: 2,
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
                        id: 3,
                        title: "The Complete Node.js Developer Course",
                        platform: "Udemy",
                        type: "paid",
                        rating: 4.7,
                        students: 800000,
                        price: "$14.99",
                        url: "https://www.udemy.com/course/the-complete-nodejs-developer-course/",
                        duration: "35 hours"
                    },
                    {
                        id: 4,
                        title: "Web Development with HTML/CSS/JavaScript",
                        platform: "Coursera",
                        type: "paid",
                        rating: 4.6,
                        students: 500000,
                        price: "Free to audit",
                        url: "https://www.coursera.org/learn/web-development",
                        duration: "Variable"
                    },
                    {
                        id: 5,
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
                                },
                                {
                                    name: "Code with Mosh",
                                    url: "https://www.youtube.com/c/CodeWithMosh",
                                    content: "Programming fundamentals"
                                }
                            ]
                        },
                        {
                            platform: "Documentation",
                            resources: [
                                {
                                    name: "MDN Web Docs",
                                    url: "https://developer.mozilla.org/",
                                    content: "Comprehensive web documentation"
                                },
                                {
                                    name: "W3Schools",
                                    url: "https://www.w3schools.com/",
                                    content: "HTML, CSS, JavaScript reference"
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
                            avgPrice: "Free to audit, $39-49/month for certificate"
                        }
                    ]
                },
                nextSteps: [
                    "Complete HTML & CSS basics with small projects",
                    "Build 3-5 vanilla JavaScript projects",
                    "Learn React and build 2-3 React applications",
                    "Master Node.js and create REST APIs",
                    "Build a full-stack project combining frontend and backend"
                ],
                timeline: {
                    month1_2: "HTML/CSS fundamentals + basic projects",
                    month3_4: "JavaScript mastery + DOM projects",
                    month5_6: "React basics + component projects",
                    month7_8: "Node.js/Express + full-stack project"
                }
            },
            Hindi: {
                title: "वेब डेवलपमेंट लर्निंग पाथ",
                duration: "6-8 महीने",
                description: "शुरुआत से वेब डेवलपर बनने के लिए संपूर्ण रोडमैप",
                roadmap: [
                    {
                        phase: 1,
                        title: "HTML & CSS फंडामेंटल्स",
                        duration: "4 सप्ताह",
                        description: "वेब पेजों के निर्माण के लिए मूल तत्व सीखें",
                        topics: [
                            "HTML संरचना और शब्दार्थ",
                            "CSS स्टाइलिंग और पोजिशनिंग",
                            "रेस्पॉन्सिव डिज़ाइन सिद्धांत",
                            "Flexbox और Grid लेआउट"
                        ]
                    },
                    {
                        phase: 2,
                        title: "JavaScript एसेंशियल्स",
                        duration: "6 सप्ताह",
                        description: "JavaScript प्रोग्रामिंग की मूल बातें सीखें",
                        topics: [
                            "वेरिएबल और डेटा टाइप",
                            "फंक्शन और स्कोप",
                            "DOM हेरफेर",
                            "ईवेंट हैंडलिंग",
                            "ES6+ फीचर्स"
                        ]
                    },
                    {
                        phase: 3,
                        title: "React फंडामेंटल्स",
                        duration: "8 सप्ताह",
                        description: "इंटरैक्टिव UI बनाने के लिए React सीखें",
                        topics: [
                            "कंपोनेंट्स और JSX",
                            "Props और State",
                            "Hooks (useState, useEffect)",
                            "फॉर्म्स और वेलिडेशन",
                            "कंपोनेंट लाइफसाइकिल"
                        ]
                    },
                    {
                        phase: 4,
                        title: "Node.js के साथ बैकएंड",
                        duration: "8 सप्ताह",
                        description: "Node.js और Express के साथ बैकएंड सर्वर बनाएं",
                        topics: [
                            "Express.js बेसिक्स",
                            "RESTful API डिज़ाइन",
                            "डेटाबेस फंडामेंटल्स (MongoDB)",
                            "ऑथेंटिकेशन और ऑथराइजेशन",
                            "एरर हैंडलिंग और मिडलवेयर"
                        ]
                    }
                ],
                courses: [
                    {
                        id: 1,
                        title: "The Complete JavaScript Course 2024",
                        platform: "Udemy",
                        type: "paid",
                        rating: 4.8,
                        students: 1500000,
                        price: "$14.99",
                        url: "https://www.udemy.com/course/the-complete-javascript-course/",
                        duration: "69 घंटे"
                    }
                ],
                resources: {
                    free: [
                        {
                            platform: "YouTube",
                            channels: [
                                {
                                    name: "Code with Harry (हिंदी)",
                                    url: "https://www.youtube.com/c/CodeWithHarry",
                                    content: "हिंदी में वेब डेवलपमेंट ट्यूटोरियल्स"
                                }
                            ]
                        }
                    ],
                    paid: [
                        {
                            platform: "Udemy",
                            courses: ["JavaScript", "React", "Node.js"],
                            avgPrice: "$14.99"
                        }
                    ]
                },
                nextSteps: [
                    "HTML & CSS बेसिक्स को छोटे प्रोजेक्ट्स के साथ पूरा करें",
                    "3-5 JavaScript प्रोजेक्ट्स बनाएं",
                    "React सीखें और 2-3 React एप्लिकेशन्स बनाएं",
                    "Node.js में महारत हासिल करें और REST APIs बनाएं",
                    "फुल-स्टैक प्रोजेक्ट बनाएं"
                ]
            }
        },
        Intermediate: {
            English: {
                title: "Advanced Web Development Path",
                duration: "4-6 months",
                description: "Deepen your web development skills",
                roadmap: [
                    {
                        phase: 1,
                        title: "Advanced React & State Management",
                        duration: "4 weeks",
                        topics: ["Redux/Context API", "Performance optimization", "Testing"]
                    },
                    {
                        phase: 2,
                        title: "TypeScript Mastery",
                        duration: "3 weeks",
                        topics: ["Type system", "Interfaces", "Generics"]
                    },
                    {
                        phase: 3,
                        title: "Advanced Node.js & Databases",
                        duration: "6 weeks",
                        topics: ["PostgreSQL", "Query optimization", "Caching"]
                    },
                    {
                        phase: 4,
                        title: "DevOps & Deployment",
                        duration: "4 weeks",
                        topics: ["Docker", "CI/CD", "Cloud deployment"]
                    }
                ],
                courses: [
                    {
                        title: "Advanced React Course",
                        platform: "Udemy",
                        type: "paid",
                        price: "$14.99"
                    },
                    {
                        title: "TypeScript - Complete Guide",
                        platform: "Udemy",
                        type: "paid",
                        price: "$14.99"
                    }
                ],
                resources: {
                    free: [
                        {
                            platform: "YouTube",
                            channels: [
                                {
                                    name: "Web Dev Simplified",
                                    url: "https://www.youtube.com/c/WebDevSimplified"
                                }
                            ]
                        }
                    ]
                },
                nextSteps: [
                    "Master advanced React patterns",
                    "Learn TypeScript thoroughly",
                    "Explore database optimization",
                    "Set up CI/CD pipelines"
                ]
            }
        }
    },
    'AI Engineer': {
        Beginner: {
            English: {
                title: "AI & Machine Learning Learning Path",
                duration: "8-12 months",
                description: "Complete roadmap to become an AI Engineer",
                roadmap: [
                    {
                        phase: 1,
                        title: "Python Fundamentals",
                        duration: "4 weeks",
                        topics: ["Python basics", "Libraries (NumPy, Pandas)", "Data manipulation"]
                    },
                    {
                        phase: 2,
                        title: "Mathematics for ML",
                        duration: "6 weeks",
                        topics: ["Linear Algebra", "Calculus", "Probability & Statistics"]
                    },
                    {
                        phase: 3,
                        title: "Machine Learning Basics",
                        duration: "8 weeks",
                        topics: ["Supervised learning", "Unsupervised learning", "Model evaluation"]
                    },
                    {
                        phase: 4,
                        title: "Deep Learning",
                        duration: "10 weeks",
                        topics: ["Neural networks", "CNN", "RNN", "TensorFlow/PyTorch"]
                    }
                ],
                courses: [
                    {
                        title: "Machine Learning A-Z",
                        platform: "Udemy",
                        type: "paid",
                        price: "$14.99"
                    },
                    {
                        title: "Deep Learning Specialization",
                        platform: "Coursera",
                        type: "paid",
                        price: "$39-49/month"
                    }
                ],
                resources: {
                    free: [
                        {
                            platform: "YouTube",
                            channels: [
                                {
                                    name: "StatQuest with Josh Starmer",
                                    url: "https://www.youtube.com/c/joshstarmer"
                                },
                                {
                                    name: "3Blue1Brown",
                                    url: "https://www.youtube.com/c/3Blue1Brown"
                                }
                            ]
                        }
                    ]
                },
                nextSteps: [
                    "Master Python and data manipulation",
                    "Study mathematics fundamentals",
                    "Implement ML algorithms from scratch",
                    "Build deep learning projects",
                    "Participate in Kaggle competitions"
                ]
            }
        }
    },
    'Data Scientist': {
        Beginner: {
            English: {
                title: "Data Science Learning Path",
                duration: "6-10 months",
                description: "Journey to become a data scientist",
                roadmap: [
                    {
                        phase: 1,
                        title: "Python & SQL",
                        duration: "5 weeks",
                        topics: ["Python", "SQL", "Data manipulation"]
                    },
                    {
                        phase: 2,
                        title: "Data Visualization",
                        duration: "3 weeks",
                        topics: ["Matplotlib", "Seaborn", "Tableau"]
                    },
                    {
                        phase: 3,
                        title: "Statistics & EDA",
                        duration: "6 weeks",
                        topics: ["Descriptive statistics", "Exploratory data analysis"]
                    },
                    {
                        phase: 4,
                        title: "Machine Learning",
                        duration: "8 weeks",
                        topics: ["Regression", "Classification", "Clustering"]
                    }
                ],
                courses: [
                    {
                        title: "Data Science A-Z",
                        platform: "Udemy",
                        type: "paid",
                        price: "$14.99"
                    }
                ],
                resources: {
                    free: [
                        {
                            platform: "YouTube",
                            channels: [
                                {
                                    name: "Alex The Analyst",
                                    url: "https://www.youtube.com/c/AlexTheAnalyst"
                                }
                            ]
                        }
                    ]
                },
                nextSteps: [
                    "Learn SQL and Python deeply",
                    "Create visualizations from datasets",
                    "Master statistical concepts",
                    "Build ML models",
                    "Work on real-world datasets"
                ]
            }
        }
    }
};

const curatedResources = {
    'Web Developer': {
        documentation: [
            {
                name: 'MDN Web Docs',
                url: 'https://developer.mozilla.org/',
                content: 'HTML, CSS, JavaScript, Web APIs'
            },
            {
                name: 'web.dev',
                url: 'https://web.dev/learn/',
                content: 'Modern web development guides'
            },
            {
                name: 'React Docs',
                url: 'https://react.dev/learn',
                content: 'Official React learning path'
            }
        ],
        books: [
            {
                name: 'Eloquent JavaScript',
                url: 'https://eloquentjavascript.net/',
                content: 'Deep dive into JavaScript'
            },
            {
                name: 'You Don’t Know JS Yet',
                url: 'https://github.com/getify/You-Dont-Know-JS',
                content: 'JavaScript core concepts'
            },
            {
                name: 'HTML & CSS: Design and Build Websites',
                url: 'https://www.goodreads.com/book/show/10361330-html-and-css',
                content: 'Beginner-friendly HTML/CSS'
            }
        ],
        playlists: [
            {
                name: 'freeCodeCamp: Responsive Web Design (Playlist)',
                url: 'https://www.youtube.com/playlist?list=PLWKjhJtqVAbmTn1_wm5tM2xO2iX6Xv1tW',
                content: 'HTML/CSS from scratch'
            },
            {
                name: 'Traversy Media: JavaScript Crash Course',
                url: 'https://www.youtube.com/watch?v=hdI2bqOjy3c',
                content: 'JavaScript essentials'
            },
            {
                name: 'React Tutorial (Playlist) - The Net Ninja',
                url: 'https://www.youtube.com/playlist?list=PL4cUxeGkcC9ixPU-QkScoRBVxtZ1qJ3N',
                content: 'React fundamentals'
            }
        ]
    },
    'AI Engineer': {
        documentation: [
            {
                name: 'PyTorch Docs',
                url: 'https://pytorch.org/docs/stable/index.html',
                content: 'Deep learning framework docs'
            },
            {
                name: 'TensorFlow Tutorials',
                url: 'https://www.tensorflow.org/tutorials',
                content: 'Hands-on ML tutorials'
            },
            {
                name: 'scikit-learn User Guide',
                url: 'https://scikit-learn.org/stable/user_guide.html',
                content: 'Classic ML algorithms'
            }
        ],
        books: [
            {
                name: 'Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow',
                url: 'https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/',
                content: 'Practical ML recipes'
            },
            {
                name: 'Deep Learning (Goodfellow, Bengio, Courville)',
                url: 'https://www.deeplearningbook.org/',
                content: 'Foundational deep learning text'
            },
            {
                name: 'Pattern Recognition and Machine Learning',
                url: 'https://www.springer.com/gp/book/9780387310732',
                content: 'Advanced ML theory'
            }
        ],
        playlists: [
            {
                name: 'Andrew Ng: Machine Learning (playlist)',
                url: 'https://www.youtube.com/playlist?list=PLkDaE6sCZn6FNC6YRfRQc_FbeQrF8BwGI',
                content: 'Core ML concepts'
            },
            {
                name: '3Blue1Brown: Neural Networks',
                url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDN3i56u5R_7xk2w0J8uM8p',
                content: 'Intuitive neural network math'
            }
        ]
    },
    'Data Scientist': {
        documentation: [
            {
                name: 'Pandas Documentation',
                url: 'https://pandas.pydata.org/docs/',
                content: 'Data analysis with pandas'
            },
            {
                name: 'NumPy Docs',
                url: 'https://numpy.org/doc/',
                content: 'Numerical computing'
            },
            {
                name: 'Matplotlib Tutorials',
                url: 'https://matplotlib.org/stable/tutorials/index.html',
                content: 'Data visualization'
            }
        ],
        books: [
            {
                name: 'Python for Data Analysis',
                url: 'https://www.oreilly.com/library/view/python-for-data/9781491957653/',
                content: 'Pandas + analysis workflows'
            },
            {
                name: 'Practical Statistics for Data Scientists',
                url: 'https://www.oreilly.com/library/view/practical-statistics-for/9781492072935/',
                content: 'Stats for DS'
            },
            {
                name: 'Storytelling with Data',
                url: 'https://www.storytellingwithdata.com/book',
                content: 'Data communication'
            }
        ],
        playlists: [
            {
                name: 'freeCodeCamp: Data Analysis with Python',
                url: 'https://www.youtube.com/watch?v=GPVsHOlRBBI',
                content: 'Full data analysis course'
            },
            {
                name: 'StatQuest: Statistics Fundamentals',
                url: 'https://www.youtube.com/playlist?list=PLblh5JKOoLUIxGDQs4LFFD--41Vzf-ME1',
                content: 'Stats explained clearly'
            }
        ]
    }
};

const domainReferencePacks = {
    'Web Developer': {
        wikipedia: [
            { name: 'Web development', url: 'https://en.wikipedia.org/wiki/Web_development', content: 'Overview of web development ecosystem' },
            { name: 'JavaScript', url: 'https://en.wikipedia.org/wiki/JavaScript', content: 'Language history and fundamentals' },
            { name: 'React (software)', url: 'https://en.wikipedia.org/wiki/React_(software)', content: 'React concepts and usage context' }
        ],
        notes: [
            { name: 'MDN - Learn Web Development', url: 'https://developer.mozilla.org/en-US/docs/Learn', content: 'Structured web dev learning notes' },
            { name: 'JavaScript.info', url: 'https://javascript.info/', content: 'Practical JS notes and exercises' },
            { name: 'Frontend Handbook', url: 'https://frontendmasters.com/guides/front-end-handbook/2024/', content: 'Frontend skill roadmap and references' }
        ],
        communities: [
            { name: 'Stack Overflow (Web Dev)', url: 'https://stackoverflow.com/questions/tagged/web-development', content: 'Troubleshooting and Q&A' },
            { name: 'r/webdev', url: 'https://www.reddit.com/r/webdev/', content: 'Community discussions and trends' },
            { name: 'Dev.to (Web)', url: 'https://dev.to/t/webdev', content: 'Developer notes and articles' }
        ],
        tools: [
            { name: 'Can I use', url: 'https://caniuse.com/', content: 'Browser compatibility reference' },
            { name: 'CodePen', url: 'https://codepen.io/', content: 'Quick frontend prototyping' },
            { name: 'Vercel Docs', url: 'https://vercel.com/docs', content: 'Frontend deployment notes' }
        ]
    },
    'AI Engineer': {
        wikipedia: [
            { name: 'Artificial intelligence', url: 'https://en.wikipedia.org/wiki/Artificial_intelligence', content: 'AI field overview' },
            { name: 'Machine learning', url: 'https://en.wikipedia.org/wiki/Machine_learning', content: 'ML fundamentals and paradigms' },
            { name: 'Large language model', url: 'https://en.wikipedia.org/wiki/Large_language_model', content: 'LLM concepts and architecture' }
        ],
        notes: [
            { name: 'OpenAI API Docs', url: 'https://platform.openai.com/docs/overview', content: 'Building with LLM APIs' },
            { name: 'DeepLearning.AI Short Courses', url: 'https://www.deeplearning.ai/short-courses/', content: 'Applied AI notes and practice' },
            { name: 'Hugging Face Course', url: 'https://huggingface.co/learn', content: 'Transformers and NLP notes' }
        ],
        communities: [
            { name: 'r/MachineLearning', url: 'https://www.reddit.com/r/MachineLearning/', content: 'Research and applied ML discussions' },
            { name: 'Hugging Face Forums', url: 'https://discuss.huggingface.co/', content: 'Model and library support' },
            { name: 'Kaggle Discussions', url: 'https://www.kaggle.com/discussion', content: 'Datasets and competition insights' }
        ],
        tools: [
            { name: 'Weights & Biases Docs', url: 'https://docs.wandb.ai/', content: 'Experiment tracking notes' },
            { name: 'Papers with Code', url: 'https://paperswithcode.com/', content: 'Research implementation references' },
            { name: 'LangChain Docs', url: 'https://python.langchain.com/docs/introduction/', content: 'LLM app framework notes' }
        ]
    },
    'Data Scientist': {
        wikipedia: [
            { name: 'Data science', url: 'https://en.wikipedia.org/wiki/Data_science', content: 'Data science workflow and scope' },
            { name: 'Statistical inference', url: 'https://en.wikipedia.org/wiki/Statistical_inference', content: 'Inference and hypothesis foundations' },
            { name: 'Exploratory data analysis', url: 'https://en.wikipedia.org/wiki/Exploratory_data_analysis', content: 'EDA methodology' }
        ],
        notes: [
            { name: 'Google ML Crash Course', url: 'https://developers.google.com/machine-learning/crash-course', content: 'ML for analytics practitioners' },
            { name: 'Khan Academy Statistics', url: 'https://www.khanacademy.org/math/statistics-probability', content: 'Statistics revision notes' },
            { name: 'Pandas User Guide', url: 'https://pandas.pydata.org/docs/user_guide/index.html', content: 'Data wrangling notes' }
        ],
        communities: [
            { name: 'Data Science Stack Exchange', url: 'https://datascience.stackexchange.com/', content: 'Q&A for data science problems' },
            { name: 'r/datascience', url: 'https://www.reddit.com/r/datascience/', content: 'Industry and project discussions' },
            { name: 'Kaggle Learn', url: 'https://www.kaggle.com/learn', content: 'Practice notes and micro-courses' }
        ],
        tools: [
            { name: 'Tableau Public', url: 'https://public.tableau.com/', content: 'Visualization exploration' },
            { name: 'Google Colab', url: 'https://colab.research.google.com/', content: 'Notebook-based experimentation' },
            { name: 'Plotly Docs', url: 'https://plotly.com/python/', content: 'Interactive charts documentation' }
        ]
    },
    'Mobile Developer': {
        wikipedia: [
            { name: 'Mobile app development', url: 'https://en.wikipedia.org/wiki/Mobile_app_development', content: 'Mobile ecosystem overview' },
            { name: 'Android (operating system)', url: 'https://en.wikipedia.org/wiki/Android_(operating_system)', content: 'Android platform background' },
            { name: 'iOS', url: 'https://en.wikipedia.org/wiki/IOS', content: 'Apple mobile platform context' }
        ],
        notes: [
            { name: 'React Native Docs', url: 'https://reactnative.dev/docs/getting-started', content: 'Cross-platform app notes' },
            { name: 'Android Developers Guide', url: 'https://developer.android.com/guide', content: 'Android best practices' },
            { name: 'Apple Developer Documentation', url: 'https://developer.apple.com/documentation/', content: 'iOS and SwiftUI docs' }
        ],
        communities: [
            { name: 'r/androiddev', url: 'https://www.reddit.com/r/androiddev/', content: 'Android engineering discussions' },
            { name: 'r/iOSProgramming', url: 'https://www.reddit.com/r/iOSProgramming/', content: 'iOS development discussions' },
            { name: 'Flutter Community', url: 'https://github.com/flutter/flutter/discussions', content: 'Flutter Q&A and updates' }
        ],
        tools: [
            { name: 'Expo Docs', url: 'https://docs.expo.dev/', content: 'React Native development workflow' },
            { name: 'Firebase Docs', url: 'https://firebase.google.com/docs', content: 'Backend services for mobile apps' },
            { name: 'App Center', url: 'https://learn.microsoft.com/en-us/appcenter/', content: 'Build, test, and distribution notes' }
        ]
    },
    'DevOps Engineer': {
        wikipedia: [
            { name: 'DevOps', url: 'https://en.wikipedia.org/wiki/DevOps', content: 'DevOps culture and practices' },
            { name: 'Continuous delivery', url: 'https://en.wikipedia.org/wiki/Continuous_delivery', content: 'CI/CD principles' },
            { name: 'Site reliability engineering', url: 'https://en.wikipedia.org/wiki/Site_reliability_engineering', content: 'Reliability discipline overview' }
        ],
        notes: [
            { name: 'Docker Docs', url: 'https://docs.docker.com/', content: 'Containerization references' },
            { name: 'Kubernetes Docs', url: 'https://kubernetes.io/docs/home/', content: 'Cluster orchestration notes' },
            { name: 'Terraform Tutorials', url: 'https://developer.hashicorp.com/terraform/tutorials', content: 'Infrastructure as code learning' }
        ],
        communities: [
            { name: 'r/devops', url: 'https://www.reddit.com/r/devops/', content: 'Practical DevOps discussions' },
            { name: 'DevOps Stack Exchange', url: 'https://devops.stackexchange.com/', content: 'DevOps troubleshooting Q&A' },
            { name: 'CNCF Slack', url: 'https://communityinviter.com/apps/cloud-native/cncf', content: 'Cloud-native practitioner community' }
        ],
        tools: [
            { name: 'GitHub Actions Docs', url: 'https://docs.github.com/en/actions', content: 'CI automation references' },
            { name: 'Prometheus Docs', url: 'https://prometheus.io/docs/introduction/overview/', content: 'Monitoring and alerting notes' },
            { name: 'Grafana Docs', url: 'https://grafana.com/docs/', content: 'Dashboards and observability' }
        ]
    },
    'Cloud Architect': {
        wikipedia: [
            { name: 'Cloud computing', url: 'https://en.wikipedia.org/wiki/Cloud_computing', content: 'Cloud service model foundations' },
            { name: 'Distributed computing', url: 'https://en.wikipedia.org/wiki/Distributed_computing', content: 'Distributed systems background' },
            { name: 'Microservices', url: 'https://en.wikipedia.org/wiki/Microservices', content: 'Scalable architecture style' }
        ],
        notes: [
            { name: 'AWS Well-Architected', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html', content: 'Cloud architecture framework' },
            { name: 'Azure Architecture Center', url: 'https://learn.microsoft.com/en-us/azure/architecture/', content: 'Reference architectures' },
            { name: 'Google Cloud Architecture', url: 'https://cloud.google.com/architecture', content: 'Design patterns and guidance' }
        ],
        communities: [
            { name: 'r/cloudcomputing', url: 'https://www.reddit.com/r/cloudcomputing/', content: 'Cloud engineering discussions' },
            { name: 'AWS re:Post', url: 'https://repost.aws/', content: 'AWS technical Q&A' },
            { name: 'Azure Q&A', url: 'https://learn.microsoft.com/en-us/answers/products/', content: 'Azure community support' }
        ],
        tools: [
            { name: 'Cloud Design Patterns', url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/', content: 'Reusable architecture patterns' },
            { name: 'C4 Model', url: 'https://c4model.com/', content: 'Architecture visualization notes' },
            { name: 'Draw.io', url: 'https://app.diagrams.net/', content: 'Architecture diagramming tool' }
        ]
    },
    'Full Stack Developer': {
        wikipedia: [
            { name: 'Web application', url: 'https://en.wikipedia.org/wiki/Web_application', content: 'Full-stack app fundamentals' },
            { name: 'REST', url: 'https://en.wikipedia.org/wiki/REST', content: 'API architecture constraints' },
            { name: 'NoSQL', url: 'https://en.wikipedia.org/wiki/NoSQL', content: 'Database model overview' }
        ],
        notes: [
            { name: 'Node.js Docs', url: 'https://nodejs.org/en/docs', content: 'Backend runtime references' },
            { name: 'Express Docs', url: 'https://expressjs.com/', content: 'Web API patterns and middleware' },
            { name: 'MongoDB University', url: 'https://learn.mongodb.com/', content: 'Database notes and courses' }
        ],
        communities: [
            { name: 'r/fullstack', url: 'https://www.reddit.com/r/fullstack/', content: 'Full-stack project discussions' },
            { name: 'Stack Overflow (Node.js)', url: 'https://stackoverflow.com/questions/tagged/node.js', content: 'Backend debugging and Q&A' },
            { name: 'Dev.to (Fullstack)', url: 'https://dev.to/t/fullstack', content: 'Learning notes and articles' }
        ],
        tools: [
            { name: 'Postman Learning Center', url: 'https://learning.postman.com/', content: 'API testing notes' },
            { name: 'Prisma Docs', url: 'https://www.prisma.io/docs', content: 'Database access layer docs' },
            { name: 'Vite Guide', url: 'https://vite.dev/guide/', content: 'Frontend tooling and optimization' }
        ]
    },
    'Machine Learning Engineer': {
        wikipedia: [
            { name: 'Machine learning', url: 'https://en.wikipedia.org/wiki/Machine_learning', content: 'Core ML paradigms' },
            { name: 'Neural network', url: 'https://en.wikipedia.org/wiki/Neural_network_(machine_learning)', content: 'Neural architectures overview' },
            { name: 'MLOps', url: 'https://en.wikipedia.org/wiki/MLOps', content: 'Production ML lifecycle' }
        ],
        notes: [
            { name: 'scikit-learn Tutorials', url: 'https://scikit-learn.org/stable/tutorial/index.html', content: 'Traditional ML implementation notes' },
            { name: 'PyTorch Tutorials', url: 'https://pytorch.org/tutorials/', content: 'Deep learning model building' },
            { name: 'Google MLOps Guide', url: 'https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning', content: 'End-to-end ML operations' }
        ],
        communities: [
            { name: 'r/learnmachinelearning', url: 'https://www.reddit.com/r/learnmachinelearning/', content: 'Learning-oriented ML discussions' },
            { name: 'Kaggle', url: 'https://www.kaggle.com/', content: 'Hands-on projects and datasets' },
            { name: 'Papers with Code', url: 'https://paperswithcode.com/', content: 'Research + implementation references' }
        ],
        tools: [
            { name: 'MLflow Docs', url: 'https://mlflow.org/docs/latest/index.html', content: 'Experiment and model lifecycle tracking' },
            { name: 'DVC Docs', url: 'https://dvc.org/doc', content: 'Data and model versioning notes' },
            { name: 'Hugging Face Hub', url: 'https://huggingface.co/docs/hub/index', content: 'Model hosting and sharing' }
        ]
    }
};

const roleAliases = {
    'frontend developer': 'Web Developer',
    'backend developer': 'Full Stack Developer',
    'software engineer': 'Full Stack Developer',
    'ml engineer': 'Machine Learning Engineer',
    'data analyst': 'Data Scientist',
    'ai developer': 'AI Engineer',
    'cloud engineer': 'Cloud Architect'
};

const defaultReferencePack = {
    wikipedia: [
        { name: 'Computer science', url: 'https://en.wikipedia.org/wiki/Computer_science', content: 'General CS foundations' },
        { name: 'Software engineering', url: 'https://en.wikipedia.org/wiki/Software_engineering', content: 'Engineering process and principles' }
    ],
    notes: [
        { name: 'roadmap.sh Guides', url: 'https://roadmap.sh/', content: 'Skill navigation and role-based outlines' },
        { name: 'freeCodeCamp Learn', url: 'https://www.freecodecamp.org/learn/', content: 'Project-based learning notes' }
    ],
    communities: [
        { name: 'Stack Overflow', url: 'https://stackoverflow.com/', content: 'Technical Q&A for development' },
        { name: 'GitHub Topics', url: 'https://github.com/topics', content: 'Explore repositories by domain' }
    ],
    tools: [
        { name: 'Notion Templates (Learning)', url: 'https://www.notion.so/templates/category/study', content: 'Organize personal learning notes' },
        { name: 'Anki', url: 'https://apps.ankiweb.net/', content: 'Spaced repetition for key concepts' }
    ]
};

const curatedCourseCatalog = {
    'Web Developer': [
        { title: 'The Web Developer Bootcamp 2024', platform: 'Udemy', type: 'paid', rating: 4.7, price: '$14.99', duration: '70 hours', url: 'https://www.udemy.com/course/the-web-developer-bootcamp/' },
        { title: 'Meta Front-End Developer Professional Certificate', platform: 'Coursera', type: 'paid', rating: 4.7, price: '$39/month', duration: '7 months', url: 'https://www.coursera.org/professional-certificates/meta-front-end-developer' },
        { title: 'CS50’s Web Programming with Python and JavaScript', platform: 'edX', type: 'free', rating: 4.8, price: 'Free to audit', duration: '12 weeks', url: 'https://www.edx.org/learn/web-development/harvard-university-cs50-s-web-programming-with-python-and-javascript' },
        { title: 'Responsive Web Design', platform: 'freeCodeCamp', type: 'free', rating: 4.9, price: 'Free', duration: '300 hours', url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/' },
        { title: 'Frontend Developer Career Path', platform: 'Scrimba', type: 'paid', rating: 4.8, price: '$20/month', duration: '6 months', url: 'https://scrimba.com/learn/frontend' },
        { title: 'Full Stack Open', platform: 'University of Helsinki', type: 'free', rating: 4.8, price: 'Free', duration: '13 parts', url: 'https://fullstackopen.com/en/' },
        { title: 'JavaScript Algorithms and Data Structures', platform: 'freeCodeCamp', type: 'free', rating: 4.9, price: 'Free', duration: '300 hours', url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/' },
        { title: 'Learn React', platform: 'Codecademy', type: 'paid', rating: 4.6, price: '$20/month', duration: '20 hours', url: 'https://www.codecademy.com/learn/react-101' }
    ],
    'AI Engineer': [
        { title: 'AI For Everyone', platform: 'Coursera', type: 'paid', rating: 4.8, price: '$49', duration: '10 hours', url: 'https://www.coursera.org/learn/ai-for-everyone' },
        { title: 'Machine Learning Specialization', platform: 'Coursera', type: 'paid', rating: 4.9, price: '$49/month', duration: '3 months', url: 'https://www.coursera.org/specializations/machine-learning-introduction' },
        { title: 'Deep Learning Specialization', platform: 'Coursera', type: 'paid', rating: 4.9, price: '$49/month', duration: '5 courses', url: 'https://www.coursera.org/specializations/deep-learning' },
        { title: 'Artificial Intelligence Nanodegree', platform: 'Udacity', type: 'paid', rating: 4.7, price: '$249/month', duration: '3 months', url: 'https://www.udacity.com/course/ai-programming-python-nanodegree--nd089' },
        { title: 'Practical Deep Learning for Coders', platform: 'fast.ai', type: 'free', rating: 4.9, price: 'Free', duration: '7 lessons', url: 'https://course.fast.ai/' },
        { title: 'Generative AI Learning Path', platform: 'Google Cloud Skills Boost', type: 'free', rating: 4.7, price: 'Free/Paid labs', duration: 'Flexible', url: 'https://www.cloudskillsboost.google/paths/118' },
        { title: 'NLP Specialization', platform: 'Coursera', type: 'paid', rating: 4.8, price: '$49/month', duration: '4 courses', url: 'https://www.coursera.org/specializations/natural-language-processing' },
        { title: 'Machine Learning with Python', platform: 'freeCodeCamp', type: 'free', rating: 4.8, price: 'Free', duration: '300 hours', url: 'https://www.freecodecamp.org/learn/machine-learning-with-python/' }
    ],
    'Data Scientist': [
        { title: 'IBM Data Science Professional Certificate', platform: 'Coursera', type: 'paid', rating: 4.6, price: '$39/month', duration: '5 months', url: 'https://www.coursera.org/professional-certificates/ibm-data-science' },
        { title: 'Data Science A-Z', platform: 'Udemy', type: 'paid', rating: 4.6, price: '$14.99', duration: '21 hours', url: 'https://www.udemy.com/course/datascience/' },
        { title: 'Introduction to Data Science', platform: 'edX', type: 'free', rating: 4.6, price: 'Free to audit', duration: '8 weeks', url: 'https://www.edx.org/learn/data-science' },
        { title: 'Data Analyst in Python', platform: 'DataCamp', type: 'paid', rating: 4.7, price: '$25/month', duration: '80 hours', url: 'https://www.datacamp.com/tracks/data-analyst-with-python' },
        { title: 'Data Analysis with Python', platform: 'freeCodeCamp', type: 'free', rating: 4.9, price: 'Free', duration: '300 hours', url: 'https://www.freecodecamp.org/learn/data-analysis-with-python/' },
        { title: 'Google Data Analytics Professional Certificate', platform: 'Coursera', type: 'paid', rating: 4.8, price: '$39/month', duration: '6 months', url: 'https://www.coursera.org/professional-certificates/google-data-analytics' },
        { title: 'SQL for Data Science', platform: 'Coursera', type: 'paid', rating: 4.6, price: '$49', duration: '4 weeks', url: 'https://www.coursera.org/learn/sql-for-data-science' },
        { title: 'Applied Data Science with Python', platform: 'Coursera', type: 'paid', rating: 4.5, price: '$49/month', duration: '5 courses', url: 'https://www.coursera.org/specializations/data-science-python' }
    ],
    'Mobile Developer': [
        { title: 'The Complete Android 14 Developer Course', platform: 'Udemy', type: 'paid', rating: 4.6, price: '$14.99', duration: '40 hours', url: 'https://www.udemy.com/topic/android-development/' },
        { title: 'iOS App Development with Swift', platform: 'Coursera', type: 'paid', rating: 4.7, price: '$49/month', duration: '4 courses', url: 'https://www.coursera.org/specializations/app-development' },
        { title: 'React Native - The Practical Guide', platform: 'Udemy', type: 'paid', rating: 4.7, price: '$14.99', duration: '32 hours', url: 'https://www.udemy.com/course/react-native-the-practical-guide/' },
        { title: 'Flutter Bootcamp with Dart', platform: 'Udemy', type: 'paid', rating: 4.8, price: '$14.99', duration: '28 hours', url: 'https://www.udemy.com/course/flutter-bootcamp-with-dart/' },
        { title: 'Android Basics in Kotlin', platform: 'Google', type: 'free', rating: 4.8, price: 'Free', duration: 'Self-paced', url: 'https://developer.android.com/courses/android-basics-kotlin/course' },
        { title: 'Developing iOS 11 Apps with Swift', platform: 'Stanford Online', type: 'free', rating: 4.7, price: 'Free', duration: 'Lecture series', url: 'https://cs193p.sites.stanford.edu/' }
    ],
    'DevOps Engineer': [
        { title: 'Docker & Kubernetes: The Complete Guide', platform: 'Udemy', type: 'paid', rating: 4.7, price: '$14.99', duration: '22 hours', url: 'https://www.udemy.com/course/docker-and-kubernetes-the-complete-guide/' },
        { title: 'DevOps on AWS Specialization', platform: 'Coursera', type: 'paid', rating: 4.6, price: '$49/month', duration: '4 courses', url: 'https://www.coursera.org/specializations/aws-devops' },
        { title: 'Introduction to DevOps', platform: 'edX', type: 'free', rating: 4.6, price: 'Free to audit', duration: '10 weeks', url: 'https://www.edx.org/learn/devops' },
        { title: 'Terraform Associate Prep', platform: 'Udemy', type: 'paid', rating: 4.7, price: '$14.99', duration: '15 hours', url: 'https://www.udemy.com/course/terraform-beginner-to-advanced/' },
        { title: 'Kubernetes for the Absolute Beginners', platform: 'KodeKloud', type: 'paid', rating: 4.8, price: '$19/month', duration: '6 hours', url: 'https://kodekloud.com/courses/kubernetes-for-the-absolute-beginners-hands-on/' },
        { title: 'SRE and DevOps Engineering', platform: 'Google Cloud Skills Boost', type: 'free', rating: 4.6, price: 'Free/Paid labs', duration: 'Flexible', url: 'https://www.cloudskillsboost.google/' }
    ],
    'Cloud Architect': [
        { title: 'AWS Solutions Architect Professional', platform: 'A Cloud Guru', type: 'paid', rating: 4.7, price: '$49/month', duration: '40 hours', url: 'https://www.pluralsight.com/cloud-guru' },
        { title: 'Architecting with Google Compute Engine', platform: 'Coursera', type: 'paid', rating: 4.7, price: '$49/month', duration: '5 courses', url: 'https://www.coursera.org/specializations/gcp-architecture' },
        { title: 'Microsoft Azure Architecture Design', platform: 'Microsoft Learn', type: 'free', rating: 4.8, price: 'Free', duration: 'Self-paced', url: 'https://learn.microsoft.com/en-us/training/' },
        { title: 'Cloud Architecture with GCP', platform: 'Pluralsight', type: 'paid', rating: 4.5, price: '$29/month', duration: '30 hours', url: 'https://www.pluralsight.com/' },
        { title: 'AWS Cloud Practitioner Essentials', platform: 'AWS Skill Builder', type: 'free', rating: 4.7, price: 'Free', duration: '6 hours', url: 'https://explore.skillbuilder.aws/learn/course/external/view/elearning/134/aws-cloud-practitioner-essentials' },
        { title: 'Cloud Computing Concepts', platform: 'Coursera', type: 'paid', rating: 4.6, price: '$49', duration: '5 weeks', url: 'https://www.coursera.org/learn/cloud-computing' }
    ],
    'Full Stack Developer': [
        { title: 'The Odin Project Full Stack JavaScript', platform: 'The Odin Project', type: 'free', rating: 4.9, price: 'Free', duration: 'Self-paced', url: 'https://www.theodinproject.com/paths/full-stack-javascript' },
        { title: 'Full-Stack Engineer Career Path', platform: 'Codecademy', type: 'paid', rating: 4.6, price: '$20/month', duration: '6 months', url: 'https://www.codecademy.com/career-journey/full-stack-engineer' },
        { title: 'The Complete 2024 Web Development Bootcamp', platform: 'Udemy', type: 'paid', rating: 4.7, price: '$14.99', duration: '61 hours', url: 'https://www.udemy.com/course/the-complete-web-development-bootcamp/' },
        { title: 'Meta Back-End Developer Professional Certificate', platform: 'Coursera', type: 'paid', rating: 4.7, price: '$39/month', duration: '8 months', url: 'https://www.coursera.org/professional-certificates/meta-back-end-developer' },
        { title: 'Node.js Developer Nanodegree', platform: 'Udacity', type: 'paid', rating: 4.5, price: '$249/month', duration: '3 months', url: 'https://www.udacity.com/course/full-stack-web-developer-nanodegree--nd0044' },
        { title: 'Full Stack Open', platform: 'University of Helsinki', type: 'free', rating: 4.8, price: 'Free', duration: '13 parts', url: 'https://fullstackopen.com/en/' }
    ],
    'Machine Learning Engineer': [
        { title: 'Machine Learning Engineer Career Path', platform: 'DataCamp', type: 'paid', rating: 4.7, price: '$25/month', duration: '90 hours', url: 'https://www.datacamp.com/tracks/machine-learning-scientist-with-python' },
        { title: 'Machine Learning Specialization', platform: 'Coursera', type: 'paid', rating: 4.9, price: '$49/month', duration: '3 months', url: 'https://www.coursera.org/specializations/machine-learning-introduction' },
        { title: 'TensorFlow Developer Certificate', platform: 'Coursera', type: 'paid', rating: 4.7, price: '$49/month', duration: '4 courses', url: 'https://www.coursera.org/professional-certificates/tensorflow-in-practice' },
        { title: 'Deep Learning with PyTorch', platform: 'Udacity', type: 'paid', rating: 4.6, price: '$249/month', duration: '2 months', url: 'https://www.udacity.com/course/deep-learning-pytorch--ud188' },
        { title: 'Kaggle Learn ML Courses', platform: 'Kaggle', type: 'free', rating: 4.8, price: 'Free', duration: 'Micro-courses', url: 'https://www.kaggle.com/learn' },
        { title: 'Machine Learning Crash Course', platform: 'Google', type: 'free', rating: 4.7, price: 'Free', duration: '15 hours', url: 'https://developers.google.com/machine-learning/crash-course' }
    ]
};

const defaultCourseCatalog = [
    { title: 'Learning How to Learn', platform: 'Coursera', type: 'free', rating: 4.8, price: 'Free to audit', duration: '4 weeks', url: 'https://www.coursera.org/learn/learning-how-to-learn' },
    { title: 'CS50x: Introduction to Computer Science', platform: 'edX', type: 'free', rating: 4.9, price: 'Free to audit', duration: '12 weeks', url: 'https://www.edx.org/learn/computer-science/harvard-university-cs50-s-introduction-to-computer-science' },
    { title: 'Career Essentials in Software Development', platform: 'LinkedIn Learning', type: 'paid', rating: 4.5, price: 'Subscription', duration: '12+ hours', url: 'https://www.linkedin.com/learning/' },
    { title: 'Full Course Library', platform: 'freeCodeCamp', type: 'free', rating: 4.8, price: 'Free', duration: 'Self-paced', url: 'https://www.freecodecamp.org/learn/' }
];

const normalizeCourse = (course) => ({
    title: course.title || 'Course',
    platform: course.platform || 'Online',
    type: course.type === 'free' ? 'free' : 'paid',
    rating: typeof course.rating === 'number' ? course.rating : undefined,
    price: course.price || (course.type === 'free' ? 'Free' : 'Paid'),
    duration: course.duration || 'Self-paced',
    url: course.url || 'https://www.google.com'
});

const mergeCourses = (existingCourses = [], curatedCourses = []) => {
    const merged = [...existingCourses, ...curatedCourses].map(normalizeCourse);
    const seen = new Set();

    return merged.filter((course) => {
        const key = `${course.title.toLowerCase()}|${course.platform.toLowerCase()}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
};

const resolveRoleKey = (goal = '') => {
    const normalized = goal.toLowerCase().trim();
    const alias = roleAliases[normalized];
    if (alias) return alias;

    const direct = Object.keys(domainReferencePacks).find(
        key => key.toLowerCase() === normalized
    );
    return direct || null;
};

const normalizeRoadmap = (roadmap) => {
    if (!roadmap || !Array.isArray(roadmap.roadmap)) return roadmap;

    return {
        ...roadmap,
        roadmap: roadmap.roadmap.map((phase, idx) => ({
            phase: phase.phase ?? idx + 1,
            title: phase.title || 'Phase',
            duration: phase.duration || '2-4 weeks',
            description: phase.description || '',
            topics: Array.isArray(phase.topics) ? phase.topics : [],
            milestones: Array.isArray(phase.milestones) ? phase.milestones : [],
            projects: Array.isArray(phase.projects) ? phase.projects : [],
            objectives: Array.isArray(phase.objectives) ? phase.objectives : [],
            outcomes: Array.isArray(phase.outcomes) ? phase.outcomes : [],
            assessments: Array.isArray(phase.assessments) ? phase.assessments : [],
        }))
    };
};

const enrichRoadmap = (roadmap, goal) => {
    if (!roadmap || typeof roadmap !== 'object') return roadmap;

    const normalizedGoal = Object.keys(curatedResources).find(
        key => key.toLowerCase() === (goal || '').toLowerCase()
    );

    const curated = normalizedGoal ? curatedResources[normalizedGoal] : {};
    const roleKey = resolveRoleKey(goal);
    const domainPack = roleKey ? domainReferencePacks[roleKey] : defaultReferencePack;
    const resources = roadmap.resources || {};
    const curatedCourses = roleKey ? curatedCourseCatalog[roleKey] || [] : defaultCourseCatalog;

    const normalized = normalizeRoadmap(roadmap);

    return {
        ...normalized,
        courses: mergeCourses(normalized.courses || [], curatedCourses),
        resources: {
            ...resources,
            documentation: resources.documentation?.length
                ? resources.documentation
                : (curated.documentation || []),
            books: resources.books?.length ? resources.books : (curated.books || []),
            playlists: resources.playlists?.length ? resources.playlists : (curated.playlists || []),
            wikipedia: resources.wikipedia?.length ? resources.wikipedia : domainPack.wikipedia,
            notes: resources.notes?.length ? resources.notes : domainPack.notes,
            communities: resources.communities?.length ? resources.communities : domainPack.communities,
            tools: resources.tools?.length ? resources.tools : domainPack.tools
        }
    };
};

// Call OpenAI API for roadmap generation
export const generateRoadmapWithAI = async (goal, skillLevel, language) => {
    try {
        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_api_key_here') {
            console.log('No valid OpenAI API key found. Using mock data...');
            return enrichRoadmap(getMockRoadmap(goal, skillLevel, language), goal);
        }

        const prompt = `You are an expert career counselor and learning path designer. Generate a comprehensive learning roadmap in JSON format for someone with the following profile:

Career Goal: ${goal}
Skill Level: ${skillLevel}
Language: ${language}

Return a JSON object with this structure:
{
  "title": "string",
  "duration": "string",
  "description": "string",
  "roadmap": [
    {
      "phase": number,
      "title": "string",
      "duration": "string",
      "description": "string",
    "topics": ["string"],
    "milestones": ["string"],
    "projects": ["string"],
    "objectives": ["string"],
    "outcomes": ["string"],
    "assessments": ["string"]
    }
  ],
  "courses": [
    {
      "title": "string",
      "platform": "string (Udemy/Coursera/YouTube)",
      "type": "free/paid",
      "rating": number,
      "price": "string",
      "url": "string",
      "duration": "string"
    }
  ],
  "resources": {
    "free": [
      {
        "platform": "string",
        "channels/resources": [
          {
            "name": "string",
            "url": "string",
            "content": "string"
          }
        ]
      }
    ],
    "paid": [
      {
        "platform": "string",
        "courses": ["string"],
        "avgPrice": "string"
      }
    ]
  },
    "nextSteps": ["string"],
    "timeline": {}
}

Include 10-14 courses from diverse platforms (Udemy, Coursera, edX, freeCodeCamp, Udacity, Pluralsight, LinkedIn Learning, Kaggle, DataCamp where relevant). Use ${language} for all text content.`;

        const response = await axios.post(
            'https://api.openai.com/v1/chat/completions',
            {
                model: 'gpt-3.5-turbo',
                messages: [{ role: 'user', content: prompt }],
                temperature: 0.7,
                max_tokens: 2000
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        const content = response.data.choices[0].message.content;
        const roadmapData = JSON.parse(content);
        return enrichRoadmap(roadmapData, goal);
    } catch (error) {
        console.error('Error calling OpenAI API:', error.message);
        console.log('Falling back to mock data...');
        return enrichRoadmap(getMockRoadmap(goal, skillLevel, language), goal);
    }
};

// Get mock roadmap as fallback
export const getMockRoadmap = (goal, skillLevel, language) => {
    const goalKey = Object.keys(mockRoadmaps).find(
        key => key.toLowerCase() === goal.toLowerCase()
    ) || 'Web Developer';

    const levelData = mockRoadmaps[goalKey]?.[skillLevel];

    if (!levelData) {
        return getDefaultMockRoadmap(goal, skillLevel, language);
    }

    const langData = levelData[language === 'Hindi' ? 'Hindi' : 'English'];

    if (!langData) {
        return getDefaultMockRoadmap(goal, skillLevel, language);
    }

    return enrichRoadmap(langData, goal);
};

const getDefaultMockRoadmap = (goal, skillLevel, language) => {
    const isHindi = language === 'Hindi';

    return {
        title: isHindi ? `${goal} लर्निंग पाथ` : `${goal} Learning Path`,
        duration: isHindi ? "6-8 महीने" : "6-8 months",
        description: isHindi
            ? `${goal} में विशेषज्ञ बनने के लिए संपूर्ण रोडमैप`
            : `Complete roadmap to become a ${goal}`,
        roadmap: [
            {
                phase: 1,
                title: isHindi ? "फंडामेंटल्स" : "Fundamentals",
                duration: isHindi ? "4 सप्ताह" : "4 weeks",
                description: isHindi ? "मूल अवधारणाएं सीखें" : "Learn core concepts",
                topics: isHindi
                    ? ["बेसिक्स", "कोर कांसेप्ट्स", "प्रैक्टिकल एक्सरसाइजेस"]
                    : ["Basics", "Core concepts", "Practical exercises"],
                milestones: isHindi
                    ? ["मुख्य अवधारणाओं को समझें", "पहला छोटा प्रोजेक्ट बनाएं"]
                    : ["Understand key concepts", "Build your first mini project"],
                projects: isHindi
                    ? ["स्टार्टअप लैंडिंग पेज", "टू-डू ऐप"]
                    : ["Startup landing page", "To-do app"],
                objectives: isHindi
                    ? ["मूल बातें सीखें", "नियमित अभ्यास करें"]
                    : ["Learn fundamentals", "Practice consistently"],
                outcomes: isHindi
                    ? ["कंसेप्ट्स की स्पष्टता", "छोटे प्रोजेक्ट्स पूरा करना"]
                    : ["Clear grasp of concepts", "Finish small projects"],
                assessments: isHindi
                    ? ["क्विज़ पूरा करें", "प्रोजेक्ट रिव्यू"]
                    : ["Complete a quiz", "Project review"]
            },
            {
                phase: 2,
                title: isHindi ? "मध्य-स्तर" : "Intermediate",
                duration: isHindi ? "6 सप्ताह" : "6 weeks",
                description: isHindi ? "उन्नत विषयों में गहराई जाएं" : "Dive deeper into advanced topics",
                topics: isHindi
                    ? ["उन्नत तकनीकें", "प्रोजेक्ट-बेस्ड सीखना", "रियल-वर्ल्ड एप्लिकेशन"]
                    : ["Advanced techniques", "Project-based learning", "Real-world applications"],
                milestones: isHindi
                    ? ["2-3 प्रोजेक्ट्स बनाएं", "कोड रिव्यू करें"]
                    : ["Build 2-3 projects", "Do a code review"],
                projects: isHindi
                    ? ["पोर्टफोलियो वेबसाइट", "एपीआई इंटीग्रेशन डेमो"]
                    : ["Portfolio website", "API integration demo"],
                objectives: isHindi
                    ? ["उन्नत कौशल विकसित करें", "प्रोजेक्ट्स पर काम करें"]
                    : ["Develop advanced skills", "Work on projects"],
                outcomes: isHindi
                    ? ["प्रोजेक्ट पोर्टफोलियो", "इंटरमीडिएट स्तर की दक्षता"]
                    : ["Project portfolio", "Intermediate proficiency"],
                assessments: isHindi
                    ? ["कोड रिव्यू", "फीचर डेमो"]
                    : ["Code review", "Feature demo"]
            },
            {
                phase: 3,
                title: isHindi ? "उन्नत" : "Advanced",
                duration: isHindi ? "6 सप्ताह" : "6 weeks",
                description: isHindi ? "विशेषज्ञ स्तर की दक्षता" : "Expert-level proficiency",
                topics: isHindi
                    ? ["जटिल समस्याएं", "इंडस्ट्री स्टैंडर्ड्स", "लीडरशिप"]
                    : ["Complex problems", "Industry standards", "Leadership skills"],
                milestones: isHindi
                    ? ["कैपस्टोन प्रोजेक्ट पूरा करें", "इंटरव्यू तैयारी करें"]
                    : ["Complete a capstone project", "Prepare for interviews"],
                projects: isHindi
                    ? ["फुल-स्टैक एप्लिकेशन", "स्केलेबल सिस्टम डिज़ाइन"]
                    : ["Full-stack application", "Scalable system design"],
                objectives: isHindi
                    ? ["उद्योग मानकों को अपनाएं", "सिस्टम डिज़ाइन समझें"]
                    : ["Adopt industry standards", "Understand system design"],
                outcomes: isHindi
                    ? ["कैपस्टोन प्रोजेक्ट", "इंटरव्यू-रेडी प्रोफाइल"]
                    : ["Capstone project", "Interview-ready profile"],
                assessments: isHindi
                    ? ["मॉक इंटरव्यू", "डिज़ाइन समीक्षा"]
                    : ["Mock interview", "Design review"]
            }
        ],
        courses: [
            {
                title: isHindi ? "संपूर्ण पाठ्यक्रम" : "Complete Course",
                platform: "Udemy",
                type: "paid",
                rating: 4.5,
                price: "$14.99",
                url: "https://www.udemy.com",
                duration: isHindi ? "40 घंटे" : "40 hours"
            }
        ],
        resources: {
            free: [
                {
                    platform: "YouTube",
                    channels: [
                        {
                            name: isHindi ? "लोकप्रिय चैनल" : "Popular Channel",
                            url: "https://www.youtube.com",
                            content: isHindi ? "निःशुल्क ट्यूटोरियल्स" : "Free tutorials"
                        }
                    ]
                }
            ]
        },
        nextSteps: isHindi
            ? ["बेसिक्स को सुदृढ़ करें", "प्रोजेक्ट बनाएं", "कम्युनिटी से जुड़ें"]
            : ["Solidify basics", "Build projects", "Join community"]
    };
};

export default generateRoadmapWithAI;
