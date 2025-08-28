'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { generateInterviewQuestions, provideFeedback } from '@/lib/openai';
import { Loader2, MessageSquare, Play, CheckCircle, Clock, Target, Lightbulb } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  answer: string;
  feedback: string;
}

export default function InterviewPractice() {
  const [jobTitle, setJobTitle] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);
  const [isGeneratingFeedback, setIsGeneratingFeedback] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);

  const experienceLevels = ['Entry Level', 'Mid Level', 'Senior Level', 'Executive Level'];
  const popularJobTitles = [
    'Software Engineer', 'Product Manager', 'Data Scientist', 'Marketing Manager',
    'Sales Representative', 'UX Designer', 'Business Analyst', 'Project Manager'
  ];

  const startInterviewSession = async () => {
    if (!jobTitle || !experienceLevel) return;

    setIsGeneratingQuestions(true);
    try {
      const questionsText = await generateInterviewQuestions(jobTitle, experienceLevel);
      const questionsList = questionsText
        .split('\n')
        .filter(line => line.trim() && (line.includes('?') || line.match(/^\d+\./)))
        .map((q, index) => ({
          id: index + 1,
          question: q.replace(/^\d+\.\s*/, '').trim(),
          answer: '',
          feedback: ''
        }));
      
      setQuestions(questionsList);
      setCurrentQuestionIndex(0);
      setSessionStarted(true);
    } catch (error) {
      console.error('Error generating questions:', error);
    } finally {
      setIsGeneratingQuestions(false);
    }
  };

  const submitAnswer = async () => {
    if (!currentAnswer.trim()) return;

    const updatedQuestions = [...questions];
    updatedQuestions[currentQuestionIndex].answer = currentAnswer;
    setQuestions(updatedQuestions);

    setIsGeneratingFeedback(true);
    try {
      const feedback = await provideFeedback(
        questions[currentQuestionIndex].question,
        currentAnswer
      );
      updatedQuestions[currentQuestionIndex].feedback = feedback;
      setQuestions(updatedQuestions);
    } catch (error) {
      console.error('Error generating feedback:', error);
    } finally {
      setIsGeneratingFeedback(false);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCurrentAnswer('');
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setCurrentAnswer(questions[currentQuestionIndex - 1].answer);
    }
  };

  const resetSession = () => {
    setSessionStarted(false);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setCurrentAnswer('');
    setJobTitle('');
    setExperienceLevel('');
  };

  const currentQuestion = questions[currentQuestionIndex];
  const completedQuestions = questions.filter(q => q.answer && q.feedback).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-violet-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-violet-100 to-blue-100 rounded-full text-sm font-medium text-violet-800 mb-4">
            <MessageSquare className="w-4 h-4 mr-2" />
            AI Interview Coach
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Practice Mock
            <span className="bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent"> Interviews</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Build confidence with AI-generated interview questions and personalized feedback 
            tailored to your target role and experience level.
          </p>
        </div>

        {!sessionStarted ? (
          /* Setup Form */
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">Start Interview Practice</CardTitle>
                <CardDescription>
                  Configure your mock interview session based on your target role.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="jobTitle" className="text-base font-semibold">Job Title</Label>
                  <Input
                    id="jobTitle"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Software Engineer, Product Manager"
                    className="mt-2"
                  />
                  <div className="mt-3">
                    <p className="text-sm text-gray-600 mb-2">Popular job titles:</p>
                    <div className="flex flex-wrap gap-2">
                      {popularJobTitles.map((title, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="cursor-pointer hover:bg-blue-50"
                          onClick={() => setJobTitle(title)}
                        >
                          {title}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-base font-semibold">Experience Level</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {experienceLevels.map((level) => (
                      <Button
                        key={level}
                        type="button"
                        variant={experienceLevel === level ? "default" : "outline"}
                        onClick={() => setExperienceLevel(level)}
                        className="justify-start"
                      >
                        {level}
                      </Button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={startInterviewSession}
                  disabled={!jobTitle || !experienceLevel || isGeneratingQuestions}
                  className="w-full bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700"
                >
                  {isGeneratingQuestions ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating Questions...
                    </>
                  ) : (
                    <>
                      <Play className="mr-2 h-4 w-4" />
                      Start Interview Session
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          /* Interview Session */
          <div className="space-y-6">
            {/* Progress Header */}
            <Card>
              <CardContent className="py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge variant="secondary" className="text-sm">
                      {jobTitle} - {experienceLevel}
                    </Badge>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-4 h-4 mr-1" />
                      Question {currentQuestionIndex + 1} of {questions.length}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 mr-1 text-green-500" />
                      {completedQuestions} completed
                    </div>
                    <Button variant="outline" size="sm" onClick={resetSession}>
                      New Session
                    </Button>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-violet-600 to-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Question & Answer */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-semibold flex items-center">
                    <Target className="mr-2 h-5 w-5 text-violet-500" />
                    Interview Question
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {currentQuestion && (
                    <>
                      <div className="bg-gradient-to-r from-violet-50 to-blue-50 p-4 rounded-lg">
                        <p className="text-lg text-gray-800 font-medium leading-relaxed">
                          {currentQuestion.question}
                        </p>
                      </div>

                      <div>
                        <Label htmlFor="answer" className="text-base font-semibold">Your Answer</Label>
                        <Textarea
                          id="answer"
                          value={currentAnswer}
                          onChange={(e) => setCurrentAnswer(e.target.value)}
                          placeholder="Type your answer here..."
                          className="min-h-[200px] mt-2"
                        />
                      </div>

                      <div className="flex gap-2">
                        <Button
                          onClick={submitAnswer}
                          disabled={!currentAnswer.trim() || isGeneratingFeedback}
                          className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700"
                        >
                          {isGeneratingFeedback ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Getting Feedback...
                            </>
                          ) : (
                            'Submit Answer'
                          )}
                        </Button>
                        
                        <Button
                          variant="outline"
                          onClick={previousQuestion}
                          disabled={currentQuestionIndex === 0}
                        >
                          Previous
                        </Button>
                        
                        <Button
                          variant="outline"
                          onClick={nextQuestion}
                          disabled={currentQuestionIndex === questions.length - 1}
                        >
                          Next
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Feedback */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-semibold flex items-center">
                    <Lightbulb className="mr-2 h-5 w-5 text-yellow-500" />
                    AI Feedback
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {currentQuestion?.feedback ? (
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
                      <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                        {currentQuestion.feedback}
                      </div>
                    </div>
                  ) : currentQuestion?.answer ? (
                    <div className="text-center py-8">
                      <Loader2 className="h-8 w-8 animate-spin text-violet-500 mx-auto mb-4" />
                      <p className="text-gray-600">Analyzing your answer and preparing feedback...</p>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <MessageSquare className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">Ready for Feedback?</h3>
                      <p className="text-gray-600">
                        Submit your answer to receive personalized AI feedback and improvement suggestions.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Session Summary */}
            {completedQuestions === questions.length && questions.length > 0 && (
              <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-green-800 flex items-center">
                    <CheckCircle className="mr-2 h-6 w-6" />
                    Interview Session Complete!
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-green-700 mb-4">
                    Congratulations! You've completed all {questions.length} interview questions. 
                    Review the feedback to improve your interview performance.
                  </p>
                  <Button
                    onClick={resetSession}
                    className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700"
                  >
                    Start New Session
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}