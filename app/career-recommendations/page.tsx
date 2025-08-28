'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { generateCareerRecommendations } from '@/lib/openai';
import { Loader2, Target, TrendingUp, DollarSign, Clock, Users, Award } from 'lucide-react';

export default function CareerRecommendations() {
  const [skills, setSkills] = useState<string[]>([]);
  const [interests, setInterests] = useState<string[]>([]);
  const [experience, setExperience] = useState('');
  const [currentSkill, setCurrentSkill] = useState('');
  const [currentInterest, setCurrentInterest] = useState('');
  const [recommendations, setRecommendations] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const experienceLevels = ['Entry Level', 'Mid Level', 'Senior Level', 'Executive Level'];

  const addSkill = () => {
    if (currentSkill.trim() && !skills.includes(currentSkill.trim())) {
      setSkills([...skills, currentSkill.trim()]);
      setCurrentSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const addInterest = () => {
    if (currentInterest.trim() && !interests.includes(currentInterest.trim())) {
      setInterests([...interests, currentInterest.trim()]);
      setCurrentInterest('');
    }
  };

  const removeInterest = (interestToRemove: string) => {
    setInterests(interests.filter(interest => interest !== interestToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (skills.length === 0 || interests.length === 0 || !experience) {
      return;
    }

    setIsLoading(true);
    try {
      const result = await generateCareerRecommendations(skills, interests, experience);
      setRecommendations(result);
    } catch (error) {
      console.error('Error generating recommendations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedSkills = [
    'JavaScript', 'Python', 'React', 'Node.js', 'SQL', 'Data Analysis', 
    'Machine Learning', 'Project Management', 'UI/UX Design', 'Marketing',
    'Sales', 'Leadership', 'Communication', 'Problem Solving'
  ];

  const suggestedInterests = [
    'Technology', 'Healthcare', 'Finance', 'Education', 'Entertainment',
    'Environment', 'Social Impact', 'Entrepreneurship', 'Research', 'Design',
    'Analytics', 'Innovation', 'Strategy', 'Operations'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-violet-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-violet-100 rounded-full text-sm font-medium text-blue-800 mb-4">
            <Target className="w-4 h-4 mr-2" />
            AI-Powered Career Guidance
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Discover Your Perfect
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent"> Career Path</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get personalized career recommendations based on your skills, interests, and experience level.
            Our AI analyzes thousands of career paths to find your ideal match.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Assessment Form */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900">Skills & Interests Assessment</CardTitle>
              <CardDescription>
                Tell us about yourself to get personalized career recommendations.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Skills */}
                <div>
                  <Label htmlFor="skills" className="text-base font-semibold">Your Skills</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      id="skills"
                      value={currentSkill}
                      onChange={(e) => setCurrentSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                      placeholder="Add a skill (e.g., JavaScript, Leadership)"
                      className="flex-1"
                    />
                    <Button type="button" onClick={addSkill} variant="outline">
                      Add
                    </Button>
                  </div>
                  
                  {skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {skills.map((skill, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="cursor-pointer hover:bg-red-100 hover:text-red-800"
                          onClick={() => removeSkill(skill)}
                        >
                          {skill} ×
                        </Badge>
                      ))}
                    </div>
                  )}

                  <div className="mt-3">
                    <p className="text-sm text-gray-600 mb-2">Suggested skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestedSkills.filter(skill => !skills.includes(skill)).slice(0, 8).map((skill, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="cursor-pointer hover:bg-blue-50"
                          onClick={() => setSkills([...skills, skill])}
                        >
                          {skill} +
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Interests */}
                <div>
                  <Label htmlFor="interests" className="text-base font-semibold">Your Interests</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      id="interests"
                      value={currentInterest}
                      onChange={(e) => setCurrentInterest(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest())}
                      placeholder="Add an interest (e.g., Technology, Healthcare)"
                      className="flex-1"
                    />
                    <Button type="button" onClick={addInterest} variant="outline">
                      Add
                    </Button>
                  </div>
                  
                  {interests.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {interests.map((interest, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="cursor-pointer hover:bg-red-100 hover:text-red-800"
                          onClick={() => removeInterest(interest)}
                        >
                          {interest} ×
                        </Badge>
                      ))}
                    </div>
                  )}

                  <div className="mt-3">
                    <p className="text-sm text-gray-600 mb-2">Suggested interests:</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestedInterests.filter(interest => !interests.includes(interest)).slice(0, 8).map((interest, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="cursor-pointer hover:bg-blue-50"
                          onClick={() => setInterests([...interests, interest])}
                        >
                          {interest} +
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Experience Level */}
                <div>
                  <Label htmlFor="experience" className="text-base font-semibold">Experience Level</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {experienceLevels.map((level) => (
                      <Button
                        key={level}
                        type="button"
                        variant={experience === level ? "default" : "outline"}
                        onClick={() => setExperience(level)}
                        className="justify-start"
                      >
                        {level}
                      </Button>
                    ))}
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={skills.length === 0 || interests.length === 0 || !experience || isLoading}
                  className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating Recommendations...
                    </>
                  ) : (
                    'Get Career Recommendations'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Recommendations Display */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                <Award className="mr-2 h-6 w-6 text-yellow-500" />
                Your Career Recommendations
              </CardTitle>
              <CardDescription>
                AI-powered career paths tailored specifically for you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {recommendations ? (
                <div className="prose max-w-none">
                  <div className="bg-gradient-to-r from-blue-50 to-violet-50 p-6 rounded-lg">
                    <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                      {recommendations}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
                    <div className="text-center">
                      <TrendingUp className="h-6 w-6 text-green-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-gray-900">Growth Potential</p>
                      <p className="text-xs text-gray-500">High demand careers</p>
                    </div>
                    <div className="text-center">
                      <DollarSign className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-gray-900">Salary Range</p>
                      <p className="text-xs text-gray-500">Market competitive</p>
                    </div>
                    <div className="text-center">
                      <Clock className="h-6 w-6 text-purple-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-gray-900">Timeline</p>
                      <p className="text-xs text-gray-500">Realistic goals</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Target className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Ready for Your Recommendations?</h3>
                  <p className="text-gray-600">
                    Complete the assessment form to discover personalized career paths that match your unique profile.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}