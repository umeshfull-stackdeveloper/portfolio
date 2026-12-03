// Centralized Project Data & Link Management (Single Source of Truth)
// Update githubLink and liveDemoLink here to automatically enable buttons on cards and case study pages.

export const FEATURED_PROJECT_SLUGS = [
  'online-food-ordering',
  'student-management',
  'personal-portfolio',
];

export const PROJECTS_DATA = [
  // =========================================================================
  // 1. FEATURED PROJECTS (3)
  // =========================================================================
  {
    id: 'online-food-ordering',
    title: 'Online Food Ordering System',
    description:
      'Full-stack MERN food ordering platform where users browse menus, manage cart items, place orders, and manage accounts.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    category: 'Full Stack',
    status: 'completed',
    featured: true,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/online-food-ordering',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'A full-stack MERN food ordering web application built to streamline menu discovery, shopping cart management, and order placement through a responsive web interface.',
    problemStatement:
      'Small food outlets often lack a structured web storefront where customers can browse categorized menus, adjust quantities, and submit orders cleanly without manual phone calls.',
    features: [
      'Categorized menu browsing with clear item pricing and details.',
      'Interactive cart management supporting item additions, removals, and quantity updates.',
      'Order placement and user account management integrated with MongoDB persistence.',
    ],
    contributions: [
      'Designed and built the React.js frontend components and responsive layout.',
      'Developed Express.js REST API routes and MongoDB schemas for menu items and orders.',
      'Integrated client-side cart state synchronization with backend order workflows.',
    ],
    implementationDetails: [
      'Modeled menu, cart, and order documents in MongoDB via Mongoose schemas.',
      'Built Node.js and Express.js REST endpoints to handle order submission and account state.',
      'Connected React.js UI components to backend endpoints with dynamic cart recalculation.',
    ],
    challenges: [
      'Keeping cart item quantities and computed totals synchronized across UI views.',
      'Structuring flexible MongoDB documents for order line items and user accounts.',
    ],
    solutions: [
      'Centralized cart state updates in React so quantity changes immediately recalculate order totals.',
      'Defined clean Mongoose schemas separating menu catalog items from submitted orders.',
    ],
  },
  {
    id: 'student-management',
    title: 'Student Management System',
    description:
      'Database-driven Java application to add, update, delete, and search student records with relational MySQL integration.',
    technologies: ['Java', 'MySQL', 'JDBC'],
    category: 'Java',
    status: 'completed',
    featured: true,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/student-management',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'A Java and MySQL database management application engineered for maintaining accurate academic student records with full CRUD and search capabilities.',
    problemStatement:
      'Manual spreadsheet tracking of student enrollments and details leads to duplicate entries, slow lookups, and inconsistent record updates.',
    features: [
      'Complete CRUD operations for student profiles persisted in MySQL.',
      'Search functionality to locate student records quickly by identifiers or fields.',
      'Input validation to enforce clean, required student attributes before database writes.',
    ],
    contributions: [
      'Designed the MySQL relational table structure and JDBC connectivity layer.',
      'Implemented Java business logic and CRUD data access methods.',
      'Added validation checks and exception handling for database transactions.',
    ],
    implementationDetails: [
      'Created normalized student tables and constraints inside MySQL.',
      'Configured JDBC drivers and connection management in Java.',
      'Used PreparedStatement queries across insert, update, delete, and search operations.',
    ],
    challenges: [
      'Preventing SQL syntax errors or injection issues during dynamic search queries.',
      'Handling database connection lifecycle and clean resource closure.',
    ],
    solutions: [
      'Used JDBC PreparedStatement parameterized queries across all database operations.',
      'Wrapped database operations in structured try-with-resources and exception-handling blocks.',
    ],
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    description:
      'Responsive MERN portfolio website showcasing skills, projects, internships, certifications, and recruiter contact workflows.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'HTML5', 'CSS3'],
    category: 'Full Stack',
    status: 'completed',
    featured: true,
    githubLink: 'https://github.com/umeshfull-stackdeveloper/portfolio',
    liveDemoLink: 'https://portfolio-umesh1.vercel.app',
    caseStudyLink: '/projects/personal-portfolio',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'A full-stack MERN developer portfolio built to present technical skills, Cyber Security focus, internships, certifications, dynamic project case studies, and recruiter contact workflows.',
    problemStatement:
      'Static resumes alone do not allow technical recruiters to interactively inspect live projects, architecture case studies, GitHub activity, and verified credentials in one place.',
    features: [
      'Dynamic project filtering, search, Grid/List toggle, and dedicated Case Study routes.',
      'Contact form with client/server validation, MongoDB persistence, and Nodemailer SMTP delivery.',
      'Protected /admin dashboard for creating, editing, and deleting project entries.',
    ],
    contributions: [
      'Architected the React.js frontend, custom CSS theme system, and responsive components.',
      'Built the Express.js REST API, Mongoose models, Helmet security headers, and CORS setup.',
      'Configured Vercel frontend deployment and Express backend integration.',
    ],
    implementationDetails: [
      'Organized modular React components backed by a centralized data layer and REST API integration.',
      'Implemented backend endpoints (/api/projects, /api/contact, /api/admin) with Helmet and CORS.',
      'Added dark/light theme persistence, accessible navigation, and JSON fallback handling.',
    ],
    challenges: [
      'Keeping portfolio data available if MongoDB Atlas connectivity is temporarily unavailable.',
      'Ensuring high readability and zero horizontal overflow across mobile and desktop viewports.',
    ],
    solutions: [
      'Implemented JSON fallback persistence on the backend and centralized fallback data on the client.',
      'Applied responsive CSS grids, overflow-x clipping, and theme-aware CSS variables.',
    ],
  },

  // =========================================================================
  // 2. COMPLETED PROJECTS (12)
  // =========================================================================
  {
    id: 'hospital-management',
    title: 'Hospital Management System',
    description:
      'Java and MySQL system built to manage patient records, appointments, doctors, and billing records efficiently.',
    technologies: ['Java', 'MySQL'],
    category: 'Java',
    status: 'completed',
    featured: false,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/hospital-management',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'A Java and MySQL management system designed to organize clinic and hospital operations including patient registrations, doctor rosters, appointments, and billing.',
    problemStatement:
      'Paper-based patient logs and disconnected appointment sheets make scheduling conflicts and billing lookups common in small clinics.',
    features: [
      'Patient record creation, lookup, and update workflows.',
      'Doctor directory and appointment scheduling linkage.',
      'Billing record tracking tied to patient visits.',
    ],
    contributions: [
      'Modeled relational MySQL tables for patients, doctors, appointments, and billing.',
      'Built Java database interaction routines for record management.',
    ],
    implementationDetails: [
      'Defined entity relationships between patients, doctors, and appointments in MySQL.',
      'Implemented SQL queries and Java service classes for each administrative module.',
    ],
    challenges: [
      'Maintaining referential integrity across patients, doctors, and appointments.',
    ],
    solutions: [
      'Used structured primary/foreign keys in MySQL to connect patient and doctor IDs to appointments.',
    ],
  },
  {
    id: 'movie-recommendation',
    title: 'Movie Recommendation App',
    description:
      'React.js application displaying movie information, ratings, and recommendations powered by third-party REST APIs.',
    technologies: ['React.js', 'REST API', 'JavaScript'],
    category: 'Frontend',
    status: 'completed',
    featured: false,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/movie-recommendation',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'A React.js web application that consumes third-party movie REST APIs to showcase film metadata, ratings, and curated recommendations.',
    problemStatement:
      'Users browsing large movie catalogs need a clean interface to inspect ratings, genres, and related recommendations without visual clutter.',
    features: [
      'Dynamic movie listing cards displaying ratings and summaries.',
      'Category and recommendation browsing powered by REST API responses.',
    ],
    contributions: [
      'Implemented React components and asynchronous API fetch hooks.',
      'Handled loading and empty states cleanly across device viewports.',
    ],
    implementationDetails: [
      'Mapped third-party REST API JSON payloads into reusable React movie card components.',
      'Managed loading, error, and fallback image states cleanly.',
    ],
    challenges: [
      'Handling missing movie poster URLs or slow network responses cleanly.',
    ],
    solutions: [
      'Added loading indicators and safe fallback rendering for missing API fields.',
    ],
  },
  {
    id: 'chat-application',
    title: 'Chat Application',
    description:
      'Real-time messaging application with user authentication and instant communication using Socket.io and MongoDB.',
    technologies: ['React.js', 'Node.js', 'Socket.io', 'MongoDB'],
    category: 'Full Stack',
    status: 'completed',
    featured: false,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/chat-application',
    image: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'A real-time full-stack chat application built with React.js, Node.js, Socket.io, and MongoDB to support authenticated messaging.',
    problemStatement:
      'Standard HTTP polling introduces message delays and unnecessary network overhead for interactive user-to-user messaging.',
    features: [
      'User authentication for verified messaging sessions.',
      'Instant real-time message broadcasting via WebSockets (Socket.io).',
      'Persistent conversation storage in MongoDB.',
    ],
    contributions: [
      'Configured Socket.io event listeners on both Node.js server and React.js client.',
      'Implemented MongoDB schemas for users and chat messages.',
    ],
    implementationDetails: [
      'Built bidirectional Socket.io event handlers on the Node.js backend.',
      'Connected React chat UI listeners to live WebSocket channels and MongoDB storage.',
    ],
    challenges: [
      'Keeping UI message lists synchronized immediately as socket events arrive.',
    ],
    solutions: [
      'Managed React state updates inside Socket.io effect listeners with proper cleanup on unmount.',
    ],
  },
  {
    id: 'online-examination',
    title: 'Online Examination System',
    description:
      'Web-based examination platform with student login, question management, automated evaluation, and result generation.',
    technologies: ['Java', 'MySQL', 'JDBC'],
    category: 'Java',
    status: 'completed',
    featured: false,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/online-examination',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'A Java and MySQL examination platform automating student login, question bank storage, answer evaluation, and score reporting.',
    problemStatement:
      'Manual paper grading and test distribution consume substantial instructor time and delay student score feedback.',
    features: [
      'Student login verification before accessing assessments.',
      'Question management and structured multiple-choice evaluation.',
      'Automated score calculation and result storage.',
    ],
    contributions: [
      'Created MySQL tables for students, questions, and exam results.',
      'Implemented JDBC data access and automated grading logic in Java.',
    ],
    implementationDetails: [
      'Structured relational student, question, and score tables in MySQL.',
      'Built Java evaluation modules matching submitted answers against stored keys via JDBC.',
    ],
    challenges: [
      'Ensuring accurate comparison between submitted answers and stored answer keys.',
    ],
    solutions: [
      'Normalized question-option records and evaluated submissions deterministically against stored keys.',
    ],
  },
  {
    id: 'url-shortener',
    title: 'URL Shortener',
    description:
      'Node.js and MongoDB URL shortening service generating compact links and tracking click statistics.',
    technologies: ['Node.js', 'Express.js', 'MongoDB'],
    category: 'Backend',
    status: 'completed',
    featured: false,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/url-shortener',
    image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'A backend Node.js, Express.js, and MongoDB service that converts long URLs into compact redirects and records click analytics.',
    problemStatement:
      'Long query-heavy URLs are awkward to share and provide no visibility into how often a shared link is visited.',
    features: [
      'Short link generation endpoint with URL persistence.',
      'Fast HTTP redirection from short slug to original URL.',
      'Click count tracking stored per shortened link.',
    ],
    contributions: [
      'Built Express.js route handlers for link creation, redirection, and analytics.',
      'Designed the MongoDB schema storing original URLs, short IDs, and visit counts.',
    ],
    implementationDetails: [
      'Implemented short-code generation and Mongoose schema with unique indexing.',
      'Tested redirect responses and click counter increments via Postman.',
    ],
    challenges: [
      'Preventing duplicate short-code collisions and validating incoming URL formats.',
    ],
    solutions: [
      'Added unique indexing on short codes in MongoDB and URL validation before insertion.',
    ],
  },
  {
    id: 'quiz-application',
    title: 'Quiz Application',
    description:
      'Interactive quiz platform with multiple categories, score tracking, timer functionality, and performance analysis.',
    technologies: ['JavaScript', 'HTML5', 'CSS3'],
    category: 'Frontend',
    status: 'completed',
    featured: false,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/quiz-application',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'An interactive browser-based quiz application built with vanilla JavaScript, HTML5, and CSS3 supporting timed assessments and score summaries.',
    problemStatement:
      'Learners practicing technical topics need quick, self-paced timed quizzes with immediate performance feedback.',
    features: [
      'Category selection and sequential question navigation.',
      'Countdown timer per question/session.',
      'End-of-quiz score breakdown and accuracy summary.',
    ],
    contributions: [
      'Engineered JavaScript timer intervals, DOM state updates, and scoring logic.',
      'Styled clean interactive answer states using CSS3.',
    ],
    implementationDetails: [
      'Structured question datasets by category and implemented DOM transitions in JavaScript.',
      'Added timer lifecycle cleanup and final score calculation views.',
    ],
    challenges: [
      'Preventing timer drift or overlapping intervals when users advance questions early.',
    ],
    solutions: [
      'Cleared active timer intervals cleanly on every question transition and quiz submission.',
    ],
  },
  {
    id: 'blog-management',
    title: 'Blog Management Platform',
    description:
      'MERN blogging platform enabling users to create, edit, delete, and manage posts with authentication and storage.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    category: 'Full Stack',
    status: 'completed',
    featured: false,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/blog-management',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'A MERN-stack blogging platform supporting authenticated post authoring, editing, deletion, and persistent article storage.',
    problemStatement:
      'Writers need an organized publishing workflow where only authenticated authors can edit or remove their articles.',
    features: [
      'Create, read, update, and delete workflows for blog posts.',
      'Authentication protecting author publishing actions.',
      'Responsive reading and authoring views built in React.js.',
    ],
    contributions: [
      'Built Express.js CRUD routes and MongoDB schemas for users and posts.',
      'Created React.js forms and post list/detail views.',
    ],
    implementationDetails: [
      'Built REST API endpoints for authentication and blog CRUD in Express.js.',
      'Connected React.js article authoring forms and reading views to MongoDB.',
    ],
    challenges: [
      'Restricting edit and delete actions to authenticated post owners.',
    ],
    solutions: [
      'Added server-side authorization checks verifying post ownership before updates or deletions.',
    ],
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker Application',
    description:
      'Personal finance tracker helping users record expenses, categorize transactions, and monitor spending habits.',
    technologies: ['React.js', 'Node.js', 'MongoDB'],
    category: 'Full Stack',
    status: 'completed',
    featured: false,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/expense-tracker',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'A personal finance web application built with React.js, Node.js, and MongoDB for logging categorized transactions and monitoring spending.',
    problemStatement:
      'Without categorization and persistent logs, tracking where monthly expenses go becomes guesswork.',
    features: [
      'Expense entry and deletion with category tagging.',
      'Aggregated spending overview persisted in MongoDB.',
    ],
    contributions: [
      'Developed React transaction forms and summary components.',
      'Built Node.js API handlers and MongoDB persistence for expense records.',
    ],
    implementationDetails: [
      'Defined expense schemas with categories and timestamps in MongoDB.',
      'Connected React summary views with backend transaction storage.',
    ],
    challenges: [
      'Keeping category totals accurate immediately after adding or removing entries.',
    ],
    solutions: [
      'Derived summary totals directly from the current validated transaction list in React.',
    ],
  },
  {
    id: 'library-management',
    title: 'Library Management System',
    description:
      'Java and MySQL system managing books, issue/return records, and member details with normalized database design.',
    technologies: ['Java', 'MySQL'],
    category: 'Java',
    status: 'completed',
    featured: false,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/library-management',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'A Java and MySQL library administration system tracking book inventory, member registrations, and issue/return transactions.',
    problemStatement:
      'Libraries need reliable tracking of which member holds which copy and when books are returned to keep inventory accurate.',
    features: [
      'Book catalog and member management.',
      'Issue and return tracking updating book availability.',
    ],
    contributions: [
      'Designed MySQL schemas for books, members, and circulation logs.',
      'Implemented Java modules for catalog updates and circulation tracking.',
    ],
    implementationDetails: [
      'Designed normalized book, member, and transaction tables in MySQL.',
      'Implemented circulation queries and inventory updates in Java.',
    ],
    challenges: [
      'Keeping available book counts synchronized during issue and return operations.',
    ],
    solutions: [
      'Updated availability flags atomically whenever an issue or return transaction completed.',
    ],
  },
  {
    id: 'employee-management',
    title: 'Employee Management System',
    description:
      'Java and MySQL application managing employee records, departments, salaries, and attendance via JDBC CRUD.',
    technologies: ['Java', 'MySQL', 'JDBC'],
    category: 'Java',
    status: 'completed',
    featured: false,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/employee-management',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'A Java, JDBC, and MySQL workforce record system managing employee details, departments, salaries, and attendance.',
    problemStatement:
      'Managing employee rosters, department assignments, and attendance across scattered files increases administrative overhead.',
    features: [
      'Employee onboarding, record updates, and removal.',
      'Department, salary, and attendance tracking.',
    ],
    contributions: [
      'Created MySQL schemas and JDBC repository classes in Java.',
      'Implemented CRUD and lookup workflows across employee records.',
    ],
    implementationDetails: [
      'Structured relational tables for departments and employees in MySQL.',
      'Connected Java business logic via JDBC PreparedStatements.',
    ],
    challenges: [
      'Validating salary and attendance updates before persisting to MySQL.',
    ],
    solutions: [
      'Added type and range validation checks prior to executing JDBC updates.',
    ],
  },
  {
    id: 'weather-information',
    title: 'Weather Information App',
    description:
      'JavaScript web app fetching real-time weather data via REST APIs and presenting forecasts in a clean UI.',
    technologies: ['JavaScript', 'REST API', 'HTML5', 'CSS3'],
    category: 'Frontend',
    status: 'completed',
    featured: false,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/weather-information',
    image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'A client-side JavaScript application querying real-time weather REST APIs and presenting current temperature and conditions cleanly.',
    problemStatement:
      'Users want quick city-level weather checks without navigating ad-heavy forecast portals.',
    features: [
      'City search fetching live temperature and weather conditions.',
      'Error handling for invalid city names or network failures.',
    ],
    contributions: [
      'Implemented asynchronous Fetch API requests and DOM updates in JavaScript.',
      'Designed responsive weather display cards with HTML5 and CSS3.',
    ],
    implementationDetails: [
      'Integrated weather REST API endpoints and mapped JSON fields cleanly.',
      'Added input checks and user-friendly error states for invalid queries.',
    ],
    challenges: [
      'Gracefully handling unknown city queries or empty input submissions.',
    ],
    solutions: [
      'Validated input before fetching and rendered clear feedback for non-200 API responses.',
    ],
  },
  {
    id: 'task-management',
    title: 'Task Management Application',
    description:
      'Full Stack Task Management System (MERN) with authentication, CRUD operations, and responsive UI.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    category: 'Full Stack',
    status: 'completed',
    featured: false,
    githubLink: 'https://github.com/umeshfull-stackdeveloper/task-management-system',
    liveDemoLink: 'https://task-management-system-umesh1.vercel.app',
    caseStudyLink: '/projects/task-management',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'A deployed MERN-stack task management system supporting user authentication, task CRUD operations, status organization, and a responsive UI.',
    problemStatement:
      'Individuals managing daily coursework and development tasks need a persistent, authenticated workspace accessible across devices.',
    features: [
      'User authentication separating personal task lists.',
      'Full CRUD operations to create, update, organize, and complete daily tasks.',
      'Responsive React.js UI deployed live on Vercel.',
    ],
    contributions: [
      'Implemented React.js UI components and responsive task views.',
      'Built Node.js/Express.js REST endpoints and MongoDB schemas.',
      'Deployed and verified the live application on Vercel.',
    ],
    implementationDetails: [
      'Designed task and user schemas in MongoDB.',
      'Developed Express API routes with authentication and connected the React frontend.',
      'Deployed to Vercel and verified live functionality.',
    ],
    challenges: [
      'Ensuring authenticated user tasks stay isolated and update smoothly in UI state.',
    ],
    solutions: [
      'Scoped API queries to the authenticated user and refreshed client state cleanly after CRUD actions.',
    ],
  },

  // =========================================================================
  // 3. IN-DEVELOPMENT PROJECTS (4)
  // =========================================================================
  {
    id: 'ecommerce-enterprise',
    title: 'E-Commerce Enterprise Platform',
    description:
      'Full-stack E-Commerce application with React.js, Node.js, Express.js, MySQL, JWT auth, and admin dashboard.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'JWT', 'Spring Boot'],
    category: 'Full Stack',
    status: 'in-development',
    featured: false,
    githubLink: 'https://github.com/umeshfull-stackdeveloper/ecommerce-web-application',
    liveDemoLink: '',
    caseStudyLink: '/projects/ecommerce-enterprise',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'An ongoing full-stack e-commerce web application implementing JWT authentication, product catalog management, shopping cart workflows, order processing, and an admin dashboard.',
    problemStatement:
      'Growing storefronts require role-separated customer shopping flows and administrative inventory/order control secured by token-based authentication.',
    features: [
      'JWT-based user authentication and protected routes.',
      'Product management, shopping cart, and order processing workflows.',
      'Admin dashboard structure for catalog and order administration.',
    ],
    contributions: [
      'Structured client/server repository architecture on GitHub.',
      'Implemented authentication, product, cart, and order modules while continuing deployment polish.',
    ],
    implementationDetails: [
      'Initialized full-stack client and server workspace in GitHub.',
      'Built MySQL integration, JWT auth, and core commerce flows (live deployment in progress).',
    ],
    challenges: [
      'Coordinating frontend environment routing and live production deployment configuration.',
    ],
    solutions: [
      'Maintaining clean separation between client build and backend APIs during active iteration.',
    ],
  },
  {
    id: 'secure-banking',
    title: 'Secure Banking Management System',
    description:
      'Transactional banking app in development with Spring Boot, Spring Security, RBAC, and MySQL account auditing.',
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'MySQL'],
    category: 'Java',
    status: 'in-development',
    featured: false,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/secure-banking',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'An in-development Java and Spring Boot application centered on secure banking workflows, Spring Security access control, and transactional MySQL integrity.',
    problemStatement:
      'Financial applications demand strict authorization boundaries and atomic balance updates to prevent unauthorized access or inconsistent account states.',
    features: [
      'Planned role-based access control via Spring Security.',
      'Transactional account and balance management backed by MySQL.',
    ],
    contributions: [
      'Architecting Spring Boot service layers and MySQL schema structure.',
    ],
    implementationDetails: [
      'Defining security requirements, account entities, and Spring Boot REST structure (currently in development).',
    ],
    challenges: [
      'Enforcing strict authorization checks and atomic database transactions on account operations.',
    ],
    solutions: [
      'Designing Spring Security filter rules alongside Spring transactional boundaries.',
    ],
  },
  {
    id: 'enterprise-job-portal',
    title: 'Enterprise Job Portal',
    description:
      'MERN job portal in development connecting corporate recruiters and candidates with structured filters and REST APIs.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API'],
    category: 'Full Stack',
    status: 'in-development',
    featured: false,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/enterprise-job-portal',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'An in-development MERN job portal connecting candidates and recruiters with role-based listings, filtering, and application tracking.',
    problemStatement:
      'Entry-level candidates and recruiters need clear role filtering and streamlined application workflows.',
    features: [
      'Planned recruiter job posting and candidate application endpoints.',
      'Structured role and skill-based filtering in React.js.',
    ],
    contributions: [
      'Designing REST API routes, MongoDB collections, and frontend layout architecture.',
    ],
    implementationDetails: [
      'Scoping data schemas and REST endpoints for job postings and applications (currently in development).',
    ],
    challenges: [
      'Supporting multi-criteria job filtering cleanly across MongoDB queries.',
    ],
    solutions: [
      'Structuring indexed query parameters in Express.js controllers.',
    ],
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer & Feedback Engine',
    description:
      'Resume analysis utility in development comparing resume content against job descriptions to surface skill alignment.',
    technologies: ['Python', 'React.js', 'REST API', 'MongoDB'],
    category: 'Full Stack',
    status: 'in-development',
    featured: false,
    githubLink: '',
    liveDemoLink: '',
    caseStudyLink: '/projects/ai-resume-analyzer',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    ],
    overview:
      'An in-development developer utility combining Python text analysis with a React.js UI to compare resumes against job descriptions.',
    problemStatement:
      'Students often miss key technical terms present in job descriptions when tailoring their resumes.',
    features: [
      'Planned resume vs. job description comparison workflow.',
      'Structured keyword gap feedback displayed in the React frontend.',
    ],
    contributions: [
      'Designing the Python parsing pipeline and React feedback interface.',
    ],
    implementationDetails: [
      'Prototyping text extraction and REST API integration (currently in development).',
    ],
    challenges: [
      'Accurately normalizing technical skill synonyms across varied resume formats.',
    ],
    solutions: [
      'Building a structured keyword normalization dictionary in Python.',
    ],
  },
];

export const getProjectBySlug = (slug) =>
  PROJECTS_DATA.find((p) => p.id === slug) || null;

// Merge any backend API projects with centralized metadata while preventing duplicates and fake URLs
export const mergeWithApiProjects = (apiProjects = []) => {
  const apiByTitle = new Map();
  for (const item of apiProjects) {
    if (item?.title) {
      apiByTitle.set(item.title.trim().toLowerCase(), item);
    }
  }

  const seenTitles = new Set();
  const merged = PROJECTS_DATA.map((base) => {
    const key = base.title.trim().toLowerCase();
    seenTitles.add(key);
    const apiMatch = apiByTitle.get(key);

    const apiGithub = apiMatch?.githubLink?.trim() || '';
    const isGenericProfileGithub = apiGithub.includes('?tab=repositories');
    const validApiGithub = apiGithub && !isGenericProfileGithub ? apiGithub : '';

    const apiLive = apiMatch?.liveLink?.trim() || '';
    const validApiLive =
      apiLive &&
      !apiLive.includes('github.com') &&
      /^https?:\/\//i.test(apiLive)
        ? apiLive
        : '';

    return {
      ...base,
      _id: apiMatch?._id || base.id,
      githubLink: base.githubLink || validApiGithub,
      liveDemoLink:
        base.status === 'in-development'
          ? ''
          : base.liveDemoLink || validApiLive,
    };
  });

  // Append any brand-new projects created via /admin that are not in PROJECTS_DATA
  for (const item of apiProjects) {
    if (!item?.title) continue;
    const key = item.title.trim().toLowerCase();
    if (seenTitles.has(key)) continue;
    seenTitles.add(key);

    const slug = key.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const apiGithub = item.githubLink?.trim() || '';
    const validGithub = apiGithub && !apiGithub.includes('?tab=repositories') ? apiGithub : '';
    const apiLive = item.liveLink?.trim() || '';
    const validLive = apiLive && !apiLive.includes('github.com') && /^https?:\/\//i.test(apiLive) ? apiLive : '';

    merged.push({
      id: slug,
      _id: item._id || slug,
      title: item.title,
      description: item.description,
      technologies: item.technologies || item.techStack || [],
      category: 'Full Stack',
      status: 'completed',
      featured: false,
      githubLink: validGithub,
      liveDemoLink: validLive,
      caseStudyLink: '',
      image: item.image,
      screenshots: item.image ? [item.image] : [],
      overview: item.description,
      problemStatement: '',
      features: [],
      contributions: [],
      implementationDetails: [],
      challenges: [],
      solutions: [],
    });
  }

  return merged;
};
