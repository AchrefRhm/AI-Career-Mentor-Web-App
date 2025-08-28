'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { analyzeResume } from '@/lib/openai';
import { Loader2, FileText, CheckCircle, AlertTriangle, TrendingUp, Award } from 'lucide-react';

export default function ResumeAnalysis() {
  const [resumeContent, setResumeContent] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeContent.trim()) return;

    setIsLoading(true);
    try {
      const result = await analyzeResume(resumeContent);
      setAnalysis(result);
    } catch (error) {
      console.error('Error analyzing resume:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const resumeTips = [
    {
      icon: CheckCircle,
      title: 'Strong Action Verbs',
      description: 'Use powerful verbs like "achieved," "implemented," "optimized"',
      color: 'text-green-500'
    },
    {
      icon: TrendingUp,
      title: 'Quantify Results',
      description: 'Include specific numbers, percentages, and measurable outcomes',
      color: 'text-blue-500'
    },
    {
      icon: Award,
      title: 'Relevant Keywords',
      description: 'Match job descriptions with industry-specific terminology',
      color: 'text-purple-500'
    },
    {
      icon: FileText,
      title: 'Clean Format',
      description: 'Maintain consistent formatting and clear section divisions',
      color: 'text-orange-500'
    }
  ];

  const sampleResume = `John Doe
Software Engineer
john.doe@email.com | (555) 123-4567 | LinkedIn: linkedin.com/in/johndoe

EXPERIENCE
Senior Software Engineer | TechCorp Inc. | 2022 - Present
• Developed and maintained scalable web applications using React and Node.js
• Improved application performance by 40% through code optimization
• Led a team of 5 developers in agile development processes
• Implemented automated testing procedures that reduced bugs by 60%

Software Engineer | StartupXYZ | 2020 - 2022
• Built responsive web applications serving 10,000+ daily users
• Collaborated with cross-functional teams to deliver features on time
• Participated in code reviews and mentored junior developers

EDUCATION
Bachelor of Science in Computer Science | University of Technology | 2020

SKILLS
Programming: JavaScript, Python, Java, SQL
Frameworks: React, Vue.js, Express.js, Django
Tools: Git, Docker, AWS, Jenkins
`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-violet-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-100 to-blue-100 rounded-full text-sm font-medium text-emerald-800 mb-4">
            <FileText className="w-4 h-4 mr-2" />
            AI-Powered Resume Analysis
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Perfect Your
            <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent"> Resume</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get detailed AI feedback on your resume with specific suggestions for improvements, 
            keyword optimization, and formatting recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Resume Input */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">Upload Your Resume</CardTitle>
                <CardDescription>
                  Paste your resume content below for detailed AI analysis and improvement suggestions.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="resume" className="text-base font-semibold">Resume Content</Label>
                    <Textarea
                      id="resume"
                      value={resumeContent}
                      onChange={(e) => setResumeContent(e.target.value)}
                      placeholder="Paste your resume content here..."
                      className="min-h-[400px] mt-2"
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      type="submit"
                      disabled={!resumeContent.trim() || isLoading}
                      className="bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Analyzing Resume...
                        </>
                      ) : (
                        'Analyze Resume'
                      )}
                    </Button>
                    
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setResumeContent(sampleResume)}
                    >
                      Use Sample Resume
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Resume Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Resume Best Practices</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {resumeTips.map((tip, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <tip.icon className={`h-5 w-5 mt-0.5 ${tip.color}`} />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 text-sm">{tip.title}</p>
                        <p className="text-xs text-gray-600 mt-1">{tip.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Analysis Results */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                <Award className="mr-2 h-6 w-6 text-emerald-500" />
                Analysis Results
              </CardTitle>
              <CardDescription>
                Detailed feedback and suggestions from our AI resume analyzer.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {analysis ? (
                <div className="prose max-w-none">
                  <div className="bg-gradient-to-r from-emerald-50 to-blue-50 p-6 rounded-lg">
                    <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                      {analysis}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
                    <div className="text-center">
                      <CheckCircle className="h-6 w-6 text-green-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-gray-900">Strengths</p>
                      <p className="text-xs text-gray-500">What's working well</p>
                    </div>
                    <div className="text-center">
                      <AlertTriangle className="h-6 w-6 text-yellow-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-gray-900">Improvements</p>
                      <p className="text-xs text-gray-500">Areas to enhance</p>
                    </div>
                    <div className="text-center">
                      <TrendingUp className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-gray-900">Impact</p>
                      <p className="text-xs text-gray-500">Expected results</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to Analyze?</h3>
                  <p className="text-gray-600 mb-4">
                    Paste your resume content and get instant AI-powered feedback and improvement suggestions.
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg text-left">
                    <h4 className="font-medium text-blue-900 mb-2">What our AI analyzes:</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Content structure and formatting</li>
                      <li>• Keyword optimization for ATS</li>
                      <li>• Achievement quantification</li>
                      <li>• Industry-specific improvements</li>
                      <li>• Overall presentation quality</li>
                    </ul>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}