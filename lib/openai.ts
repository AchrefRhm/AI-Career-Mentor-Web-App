import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Note: In production, use server-side API routes
});

export async function generateCareerRecommendations(skills: string[], interests: string[], experience: string) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are an expert career counselor. Provide detailed career path recommendations based on skills, interests, and experience level.'
        },
        {
          role: 'user',
          content: `Based on these skills: ${skills.join(', ')}, interests: ${interests.join(', ')}, and experience level: ${experience}, recommend 3-5 career paths with detailed explanations, required skills, and growth potential.`
        }
      ],
      max_tokens: 1500,
      temperature: 0.7
    });

    return response.choices[0]?.message?.content || 'No recommendations available.';
  } catch (error) {
    console.error('OpenAI API Error:', error);
    return 'Unable to generate recommendations at this time.';
  }
}

export async function analyzeResume(resumeContent: string) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a professional resume reviewer. Analyze the resume and provide detailed feedback on improvements, strengths, and suggestions.'
        },
        {
          role: 'user',
          content: `Please analyze this resume and provide detailed feedback: ${resumeContent}`
        }
      ],
      max_tokens: 1500,
      temperature: 0.3
    });

    return response.choices[0]?.message?.content || 'Unable to analyze resume.';
  } catch (error) {
    console.error('OpenAI API Error:', error);
    return 'Unable to analyze resume at this time.';
  }
}

export async function generateInterviewQuestions(jobTitle: string, experience: string) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are an HR professional conducting interviews. Generate relevant interview questions based on job title and experience level.'
        },
        {
          role: 'user',
          content: `Generate 5 interview questions for a ${jobTitle} position with ${experience} experience level.`
        }
      ],
      max_tokens: 800,
      temperature: 0.5
    });

    return response.choices[0]?.message?.content || 'Unable to generate questions.';
  } catch (error) {
    console.error('OpenAI API Error:', error);
    return 'Unable to generate questions at this time.';
  }
}

export async function provideFeedback(question: string, answer: string) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are an interview coach providing constructive feedback on interview answers.'
        },
        {
          role: 'user',
          content: `Question: ${question}\nAnswer: ${answer}\n\nProvide constructive feedback on this interview answer, including strengths and areas for improvement.`
        }
      ],
      max_tokens: 500,
      temperature: 0.3
    });

    return response.choices[0]?.message?.content || 'Unable to provide feedback.';
  } catch (error) {
    console.error('OpenAI API Error:', error);
    return 'Unable to provide feedback at this time.';
  }
}

export async function generateLearningRoadmap(currentSkills: string[], targetRole: string, timeframe: string) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a learning and development expert. Create personalized learning roadmaps based on current skills and career goals.'
        },
        {
          role: 'user',
          content: `Current skills: ${currentSkills.join(', ')}\nTarget role: ${targetRole}\nTimeframe: ${timeframe}\n\nCreate a detailed learning roadmap with specific resources, milestones, and timeline.`
        }
      ],
      max_tokens: 2000,
      temperature: 0.4
    });

    return response.choices[0]?.message?.content || 'Unable to generate roadmap.';
  } catch (error) {
    console.error('OpenAI API Error:', error);
    return 'Unable to generate roadmap at this time.';
  }
}