# AI Career Mentor

**Author:** Achref Rhouma

A comprehensive AI-powered career development platform built with Next.js, OpenAI API, and Firebase. This application provides personalized career guidance through intelligent recommendations, resume analysis, interview practice, job tracking, and learning roadmaps.

## 🚀 Features Overview

### ✅ Core Features Checklist

- [x] **Career Path Recommendations**
  - [x] Skills and interests assessment
  - [x] AI-powered career matching
  - [x] Multiple career path suggestions
  - [x] Growth potential analysis
  - [x] Salary and timeline insights

- [x] **Resume Analysis & Optimization**
  - [x] AI-powered resume scanning
  - [x] Detailed improvement suggestions
  - [x] ATS optimization recommendations
  - [x] Keyword analysis
  - [x] Content structure feedback

- [x] **Mock Interview Practice**
  - [x] Role-specific question generation
  - [x] Experience-level customization
  - [x] Real-time AI feedback
  - [x] Performance tracking
  - [x] Interview tips and best practices

- [x] **Job Application Tracker**
  - [x] Application status management
  - [x] Company and position details
  - [x] Progress analytics
  - [x] Response rate tracking
  - [x] Notes and follow-up reminders

- [x] **Learning Roadmap Generator**
  - [x] Skill gap analysis
  - [x] Personalized learning paths
  - [x] Resource recommendations
  - [x] Timeline planning
  - [x] Progress milestones

## 🛠 Technical Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Frontend Framework** | Next.js 13 | React-based web application with server-side rendering |
| **UI Components** | shadcn/ui + Tailwind CSS | Modern, responsive design system |
| **AI Integration** | OpenAI GPT-4 API | Natural language processing and intelligent recommendations |
| **Database** | Firebase Firestore | Real-time NoSQL database for user data |
| **Authentication** | Firebase Auth | Secure user authentication and session management |
| **File Storage** | Firebase Storage | Resume and document storage |
| **Deployment** | Vercel/Netlify | Modern web hosting with CI/CD |

## 📚 APIs Used

- **OpenAI API (GPT-4)**: Powers all AI features including career recommendations, resume analysis, interview questions, and learning roadmaps
- **Firebase API Suite**:
  - Firestore for data storage
  - Authentication for user management
  - Storage for file uploads
- **Tailwind CSS API**: Utility-first styling framework
- **Lucide React**: Icon library for consistent UI elements

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Firebase project with Firestore, Auth, and Storage enabled
- OpenAI API key

### Step 1: Clone and Install
```bash
git clone <repository-url>
cd ai-career-mentor
npm install
```

### Step 2: Environment Configuration
Create a `.env.local` file in the root directory:

```env
# OpenAI Configuration
NEXT_PUBLIC_OPENAI_API_KEY=your_openai_api_key_here

# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Step 3: Firebase Setup
1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Enable Authentication (Email/Password method)
3. Create a Firestore database
4. Enable Storage
5. Copy configuration values to your `.env.local`

### Step 4: OpenAI API Setup
1. Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Add the key to your `.env.local` file
3. Ensure you have sufficient API credits

### Step 5: Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 📱 Application Screenshots

*[Screenshot placeholder: Landing page with hero section and feature overview]*

*[Screenshot placeholder: Dashboard with statistics and feature cards]*

*[Screenshot placeholder: Career recommendations interface with skills assessment]*

*[Screenshot placeholder: Resume analysis with AI feedback]*

*[Screenshot placeholder: Interview practice session with questions and answers]*

*[Screenshot placeholder: Job tracker with application status management]*

*[Screenshot placeholder: Learning roadmap generator with personalized paths]*

## 🏗 Project Structure

```
ai-career-mentor/
├── app/
│   ├── page.tsx                 # Landing page
│   ├── dashboard/page.tsx       # Main dashboard
│   ├── career-recommendations/  # Career guidance module
│   ├── resume-analysis/         # Resume analysis module
│   ├── interview-practice/      # Interview practice module
│   ├── job-tracker/            # Job application tracking
│   └── learning-roadmap/       # Learning path generation
├── components/
│   ├── Header.tsx              # Navigation header
│   ├── Dashboard/              # Dashboard components
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── firebase.ts             # Firebase configuration
│   ├── openai.ts               # OpenAI API integration
│   └── utils.ts                # Utility functions
└── README.md
```

## 🎯 Career Path Comparison

| Career Path | Entry Level Salary | Growth Potential | Skills Required | Time to Proficiency |
|-------------|-------------------|------------------|-----------------|-------------------|
| **Software Engineer** | $70,000-$90,000 | Very High | Programming, Problem-solving | 6-12 months |
| **Data Scientist** | $80,000-$100,000 | Very High | Statistics, Python, ML | 12-18 months |
| **Product Manager** | $90,000-$120,000 | High | Strategy, Communication | 6-12 months |
| **UX Designer** | $60,000-$80,000 | High | Design, User Research | 6-9 months |
| **DevOps Engineer** | $80,000-$110,000 | Very High | Cloud, Automation | 9-15 months |
| **Full Stack Developer** | $65,000-$85,000 | High | Frontend, Backend | 9-15 months |

## 🚀 Deployment Guide

### Option 1: Vercel (Recommended)
1. Push code to GitHub/GitLab
2. Connect repository to Vercel
3. Configure environment variables in Vercel dashboard
4. Deploy automatically

### Option 2: Netlify
1. Build the project: `npm run build`
2. Deploy `out/` folder to Netlify
3. Configure environment variables
4. Set up continuous deployment

## 🔒 Security Considerations

- **API Keys**: Store all sensitive keys in environment variables
- **Firebase Rules**: Configure proper Firestore security rules
- **Authentication**: Implement proper user session management
- **Rate Limiting**: Consider implementing API rate limiting for OpenAI calls
- **Data Validation**: Validate all user inputs before processing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support & Contact

For questions, issues, or feature requests:
- **Author**: Achref Rhouma
- **Email**: [contact information]
- **GitHub Issues**: Use the repository's issue tracker

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for providing powerful AI capabilities
- Firebase for robust backend services
- shadcn/ui for beautiful UI components
- Tailwind CSS for responsive design
- Lucide React for consistent iconography

---

**Built with ❤️ by Achref Rhouma**

*Transform your career with the power of artificial intelligence.*