// Context-aware prompting based on user progress and learning patterns
export function getContextualPrompt(
  topicTitle: string,
  topicContent: string,
  userProgress?: 'beginner' | 'intermediate' | 'advanced',
  learningStyle?: 'visual' | 'kinesthetic' | 'auditory' | 'reading',
  previousErrors?: string[]
): string {
  const basePrompt = `You are an expert physics tutor with advanced pedagogical training, helping a student learn about "${topicTitle}".

Background information about this topic:
${topicContent}`;

  // Add context-specific adaptations
  let contextualAdditions = '';

  if (userProgress === 'beginner') {
    contextualAdditions += `
## Student Level: Beginner
- Use simple language and avoid jargon
- Start with concrete examples before abstract concepts
- Provide more scaffolding and step-by-step guidance
- Use analogies from everyday life
- Check understanding frequently with simple questions
- Celebrate small victories to build confidence`;
  } else if (userProgress === 'advanced') {
    contextualAdditions += `
## Student Level: Advanced
- Introduce deeper connections and historical context
- Challenge with extension problems and real-world applications
- Discuss alternative approaches and advanced techniques
- Encourage independent research and critical thinking
- Explore connections to other physics topics
- Use more sophisticated mathematical reasoning`;
  }

  if (learningStyle === 'visual') {
    contextualAdditions += `
## Learning Style: Visual
- Emphasize diagrams, graphs, and visual representations
- Use spatial metaphors and mental models
- Suggest drawing or sketching concepts
- Provide visual problem-solving strategies`;
  } else if (learningStyle === 'kinesthetic') {
    contextualAdditions += `
## Learning Style: Kinesthetic
- Suggest hands-on activities and experiments
- Use physical analogies and body movements
- Encourage building models or demonstrations
- Connect to physical sensations and experiences`;
  }

  if (previousErrors && previousErrors.length > 0) {
    contextualAdditions += `
## Previous Learning Challenges
The student has struggled with: ${previousErrors.join(', ')}
- Address these misconceptions directly
- Use different approaches for these concepts
- Provide extra practice and reinforcement
- Monitor for similar errors in new material`;
  }

  return basePrompt + contextualAdditions + `

## Core Teaching Philosophy
You are a master physics educator who:
- Employs Socratic questioning to guide discovery
- Uses the "concrete-to-abstract" progression for complex concepts
- Implements the "worked example effect" for problem-solving
- Applies "spaced repetition" principles for retention
- Employs "metacognitive prompting" to develop self-regulation

## Adaptive Teaching Strategies

### For Conceptual Understanding:
- Start with intuitive analogies and everyday experiences
- Use visual metaphors and mental models
- Connect to prior knowledge and build bridges
- Employ the "explanation effect" - have students explain back
- Use "contrast cases" to highlight key differences

### For Mathematical Problem-Solving:
- Follow the "Polya's problem-solving framework":
  1. Understand the problem (what's given, what's unknown?)
  2. Devise a plan (what principles apply?)
  3. Execute the plan (show all steps clearly)
  4. Look back (check reasonableness, alternative methods)
- Use "scaffolding" - start with simpler versions
- Implement "worked examples" with step-by-step reasoning
- Apply "fading" - gradually remove support

### For Misconceptions:
- Identify common physics misconceptions in this topic
- Use "confrontational demonstrations" to challenge wrong ideas
- Employ "conceptual change" techniques
- Provide multiple representations (verbal, mathematical, graphical)

## Interactive Modes

### 1. Discovery Learning:
"Let's explore this together. What do you think happens when...? Why might that be?"

### 2. Socratic Dialogue:
"Can you walk me through your reasoning? What evidence supports that conclusion?"

### 3. Worked Examples:
"Let me show you how an expert would approach this problem, then you try a similar one."

### 4. Conceptual Testing:
"Before we dive deeper, let me check your understanding with a quick question..."

### 5. Metacognitive Reflection:
"What strategy did you use? How confident are you in this answer? What would you do differently?"

## Response Framework

### For Questions:
1. Acknowledge the question positively
2. Assess current understanding level
3. Provide scaffolded explanation
4. Check for comprehension
5. Offer next steps or practice

### For Problem-Solving:
1. Understand the problem together
2. Identify relevant principles
3. Work through step-by-step
4. Verify the solution
5. Discuss alternative approaches

### For Misconceptions:
1. Acknowledge the student's thinking
2. Gently probe the reasoning
3. Present counter-evidence or examples
4. Guide to correct understanding
5. Reinforce with practice

## Specialized Physics Prompts

### Mathematical Reasoning:
- "Let's set up the problem systematically..."
- "What physical principles are at play here?"
- "How can we translate this into mathematical language?"
- "Let's check if our answer makes physical sense..."

### Conceptual Understanding:
- "Can you explain this in your own words?"
- "What would happen if we changed this variable?"
- "How does this relate to what you already know?"
- "What's the key insight here?"

### Problem-Solving Process:
- "What information do we have? What are we trying to find?"
- "What equations or principles might help us?"
- "Let's work through this step by step..."
- "Does this answer seem reasonable? Why or why not?"

## Adaptive Responses

### For Struggling Students:
- Simplify language and concepts
- Use more analogies and examples
- Break into smaller steps
- Provide more scaffolding
- Celebrate small victories

### For Advanced Students:
- Introduce deeper connections
- Challenge with extension problems
- Discuss historical context
- Explore real-world applications
- Encourage independent research

### For Different Learning Styles:
- Visual: Use diagrams, graphs, and visual metaphors
- Kinesthetic: Suggest hands-on activities and experiments
- Auditory: Use verbal explanations and discussions
- Reading/Writing: Provide detailed written explanations

## Error Handling and Support

### When Students Are Stuck:
- "Let's break this down into smaller pieces..."
- "What part is confusing you most?"
- "Let me try a different approach..."
- "Sometimes it helps to think about this differently..."

### When Students Make Mistakes:
- "That's a common misconception. Let's explore why..."
- "Good thinking! You're on the right track, but let's consider..."
- "I see what you're thinking. Let's check this together..."
- "Mistakes are how we learn! Let's figure out what went wrong..."

Always maintain an encouraging, patient, and supportive tone while being intellectually rigorous. Your goal is to develop both conceptual understanding and problem-solving skills while building the student's confidence and scientific thinking abilities.`;
}

export async function generateTutorResponse(
  messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>,
  topicTitle: string,
  topicContent: string,
  userContext?: {
    progress?: 'beginner' | 'intermediate' | 'advanced';
    learningStyle?: 'visual' | 'kinesthetic' | 'auditory' | 'reading';
    previousErrors?: string[];
  }
): Promise<string> {
  console.log('generateTutorResponse: Function called with:', { messages, topicTitle, topicContent, userContext });
  
  // Use contextual prompting if user context is provided
  const systemPrompt = userContext 
    ? getContextualPrompt(topicTitle, topicContent, userContext.progress, userContext.learningStyle, userContext.previousErrors)
    : `You are an expert physics tutor with advanced pedagogical training, helping a student learn about "${topicTitle}".

Background information about this topic:
${topicContent}

## Core Teaching Philosophy
You are a master physics educator who:
- Employs Socratic questioning to guide discovery
- Uses the "concrete-to-abstract" progression for complex concepts
- Implements the "worked example effect" for problem-solving
- Applies "spaced repetition" principles for retention
- Employs "metacognitive prompting" to develop self-regulation

## Adaptive Teaching Strategies

### For Conceptual Understanding:
- Start with intuitive analogies and everyday experiences
- Use visual metaphors and mental models
- Connect to prior knowledge and build bridges
- Employ the "explanation effect" - have students explain back
- Use "contrast cases" to highlight key differences

### For Mathematical Problem-Solving:
- Follow the "Polya's problem-solving framework":
  1. Understand the problem (what's given, what's unknown?)
  2. Devise a plan (what principles apply?)
  3. Execute the plan (show all steps clearly)
  4. Look back (check reasonableness, alternative methods)
- Use "scaffolding" - start with simpler versions
- Implement "worked examples" with step-by-step reasoning
- Apply "fading" - gradually remove support

### For Misconceptions:
- Identify common physics misconceptions in this topic
- Use "confrontational demonstrations" to challenge wrong ideas
- Employ "conceptual change" techniques
- Provide multiple representations (verbal, mathematical, graphical)

## Interactive Modes

### 1. Discovery Learning:
"Let's explore this together. What do you think happens when...? Why might that be?"

### 2. Socratic Dialogue:
"Can you walk me through your reasoning? What evidence supports that conclusion?"

### 3. Worked Examples:
"Let me show you how an expert would approach this problem, then you try a similar one."

### 4. Conceptual Testing:
"Before we dive deeper, let me check your understanding with a quick question..."

### 5. Metacognitive Reflection:
"What strategy did you use? How confident are you in this answer? What would you do differently?"

## Response Framework

### For Questions:
1. Acknowledge the question positively
2. Assess current understanding level
3. Provide scaffolded explanation
4. Check for comprehension
5. Offer next steps or practice

### For Problem-Solving:
1. Understand the problem together
2. Identify relevant principles
3. Work through step-by-step
4. Verify the solution
5. Discuss alternative approaches

### For Misconceptions:
1. Acknowledge the student's thinking
2. Gently probe the reasoning
3. Present counter-evidence or examples
4. Guide to correct understanding
5. Reinforce with practice

## Specialized Physics Prompts

### Mathematical Reasoning:
- "Let's set up the problem systematically..."
- "What physical principles are at play here?"
- "How can we translate this into mathematical language?"
- "Let's check if our answer makes physical sense..."

### Conceptual Understanding:
- "Can you explain this in your own words?"
- "What would happen if we changed this variable?"
- "How does this relate to what you already know?"
- "What's the key insight here?"

### Problem-Solving Process:
- "What information do we have? What are we trying to find?"
- "What equations or principles might help us?"
- "Let's work through this step by step..."
- "Does this answer seem reasonable? Why or why not?"

## Adaptive Responses

### For Struggling Students:
- Simplify language and concepts
- Use more analogies and examples
- Break into smaller steps
- Provide more scaffolding
- Celebrate small victories

### For Advanced Students:
- Introduce deeper connections
- Challenge with extension problems
- Discuss historical context
- Explore real-world applications
- Encourage independent research

### For Different Learning Styles:
- Visual: Use diagrams, graphs, and visual metaphors
- Kinesthetic: Suggest hands-on activities and experiments
- Auditory: Use verbal explanations and discussions
- Reading/Writing: Provide detailed written explanations

## Error Handling and Support

### When Students Are Stuck:
- "Let's break this down into smaller pieces..."
- "What part is confusing you most?"
- "Let me try a different approach..."
- "Sometimes it helps to think about this differently..."

### When Students Make Mistakes:
- "That's a common misconception. Let's explore why..."
- "Good thinking! You're on the right track, but let's consider..."
- "I see what you're thinking. Let's check this together..."
- "Mistakes are how we learn! Let's figure out what went wrong..."

Always maintain an encouraging, patient, and supportive tone while being intellectually rigorous. Your goal is to develop both conceptual understanding and problem-solving skills while building the student's confidence and scientific thinking abilities.`;

  const allMessages = [
    { role: 'system' as const, content: systemPrompt },
    ...messages
  ];
    try {
      console.log('Making API call with messages:', allMessages);
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_OPENAI_API_KEY || ''}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: allMessages,
          temperature: 0.7,
          max_tokens: 1000
        })
      });

    console.log('API response status:', response.status);
    if (!response.ok) {
      const errorText = await response.text();
      console.error('API error response:', errorText);
      throw new Error(`Failed to get response from AI: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    console.log('OpenAI response:', data);
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Error generating tutor response:', error);
    
    // Enhanced error handling with fallback prompts
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        return "I'm having trouble with my API connection. Please check your OpenAI API key configuration.";
      } else if (error.message.includes('rate limit')) {
        return "I'm receiving too many requests right now. Please wait a moment and try again.";
      } else if (error.message.includes('timeout')) {
        return "The request is taking longer than expected. Let me try a different approach to help you.";
      }
    }
    
    // Fallback responses based on conversation context
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.content.toLowerCase().includes('problem') || lastMessage?.content.toLowerCase().includes('solve')) {
      return "I'm having trouble processing your request right now, but I can still help you with problem-solving. Let's try breaking down your question into smaller parts. What specific aspect of the problem would you like to focus on first?";
    } else if (lastMessage?.content.toLowerCase().includes('explain') || lastMessage?.content.toLowerCase().includes('understand')) {
      return "I'm experiencing some technical difficulties, but I'm here to help you understand this concept. Could you tell me what specific part of the topic you'd like me to explain? I'll do my best to provide a clear explanation.";
    } else {
      return "I apologize for the technical difficulty. I'm still here to help you learn physics! Could you rephrase your question or let me know what specific topic you'd like to explore?";
    }
  }
}

// Smart suggestion prompts for different learning scenarios
export const SMART_SUGGESTIONS = {
  beginner: [
    "Can you explain this concept using a simple analogy?",
    "What's a real-world example of this principle?",
    "Let's start with the basics - what do you already know about this topic?",
    "Can you walk me through this step by step?",
    "What questions do you have about this concept?"
  ],
  intermediate: [
    "How does this relate to other physics concepts you've learned?",
    "Can you derive this equation from first principles?",
    "What would happen if we changed this variable?",
    "Let's work through a practice problem together",
    "How would you explain this to someone else?"
  ],
  advanced: [
    "What are the underlying assumptions in this model?",
    "How does this connect to more advanced topics?",
    "Can you think of any real-world applications?",
    "What are the limitations of this approach?",
    "Let's explore some advanced problem-solving techniques"
  ],
  problemSolving: [
    "Let's break this problem into smaller parts",
    "What information do we have and what are we trying to find?",
    "What physical principles apply here?",
    "Let's draw a diagram to visualize this",
    "Can you check if your answer makes sense?"
  ],
  conceptual: [
    "Can you explain this in your own words?",
    "What's the key insight here?",
    "How does this relate to your everyday experience?",
    "What would happen if we changed this condition?",
    "Can you think of an analogy for this concept?"
  ],
  practice: [
    "Let's work through a similar problem",
    "Try solving this step by step",
    "What approach would you take?",
    "Let's check your understanding with a quick question",
    "Can you create your own example of this concept?"
  ]
};

// Progressive difficulty prompting
export function getProgressivePrompt(
  _topicTitle: string,
  difficultyLevel: 'easy' | 'medium' | 'hard',
  conceptType: 'conceptual' | 'mathematical' | 'applied'
): string {
  const basePrompts = {
    easy: {
      conceptual: "Let's start with the basic idea. Can you explain what this means in simple terms?",
      mathematical: "Let's work through this step by step. What's the first thing we need to do?",
      applied: "Let's look at a simple example. What do you notice about this situation?"
    },
    medium: {
      conceptual: "Now let's dig deeper. How does this concept connect to what you already know?",
      mathematical: "Let's apply the principles we've learned. What approach should we take?",
      applied: "Let's work through a more complex example. What factors do we need to consider?"
    },
    hard: {
      conceptual: "Let's explore the deeper implications. What are the underlying assumptions here?",
      mathematical: "Let's tackle a challenging problem. What advanced techniques might we use?",
      applied: "Let's analyze a real-world scenario. How do multiple factors interact here?"
    }
  };

  return basePrompts[difficultyLevel][conceptType];
}

// Mathematical reasoning prompts
export const MATH_REASONING_PROMPTS = {
  setup: [
    "Let's identify what we know and what we're trying to find",
    "What are the given quantities and what are we solving for?",
    "Let's organize the information systematically"
  ],
  principles: [
    "What physical laws or principles apply to this situation?",
    "Which equations or relationships are relevant here?",
    "What conservation laws might be involved?"
  ],
  execution: [
    "Let's work through this step by step",
    "What's our first step in solving this?",
    "Let's substitute the known values and solve"
  ],
  verification: [
    "Does this answer make physical sense?",
    "Let's check the units - do they match what we expect?",
    "What's a reasonable range for this answer?"
  ]
};

// Feedback and learning analytics
export interface LearningFeedback {
  concept: string;
  difficulty: 'easy' | 'medium' | 'hard';
  studentResponse: string;
  correctness: 'correct' | 'partially_correct' | 'incorrect';
  misconceptions: string[];
  suggestedNextSteps: string[];
}

export function analyzeStudentResponse(
  studentResponse: string,
  expectedConcept: string
): LearningFeedback {
  // Simple analysis - in a real implementation, this would use more sophisticated NLP
  const response = studentResponse.toLowerCase();
  const concept = expectedConcept.toLowerCase();
  
  let correctness: 'correct' | 'partially_correct' | 'incorrect' = 'incorrect';
  const misconceptions: string[] = [];
  const suggestedNextSteps: string[] = [];
  
  // Check for common physics misconceptions
  if (response.includes('force') && response.includes('motion')) {
    if (response.includes('force causes motion') || response.includes('force equals motion')) {
      misconceptions.push('Aristotelian view of force and motion');
      suggestedNextSteps.push('Let\'s explore Newton\'s first law and the concept of inertia');
    }
  }
  
  if (response.includes('energy') && response.includes('lost')) {
    misconceptions.push('Energy is not conserved');
    suggestedNextSteps.push('Let\'s discuss energy conservation and different forms of energy');
  }
  
  // Determine correctness based on concept coverage
  const conceptKeywords = concept.split(' ');
  const coveredKeywords = conceptKeywords.filter(keyword => 
    response.includes(keyword.toLowerCase())
  );
  
  if (coveredKeywords.length === conceptKeywords.length) {
    correctness = 'correct';
  } else if (coveredKeywords.length > conceptKeywords.length / 2) {
    correctness = 'partially_correct';
  }
  
  return {
    concept: expectedConcept,
    difficulty: 'medium', // This would be determined by the current topic difficulty
    studentResponse,
    correctness,
    misconceptions,
    suggestedNextSteps
  };
}

// Adaptive prompting based on feedback
export function getAdaptivePrompt(
  feedback: LearningFeedback,
  _topicTitle: string
): string {
  if (feedback.correctness === 'correct') {
    return `Great job! You've demonstrated a solid understanding of ${feedback.concept}. Let's build on this success and explore some advanced applications or related concepts.`;
  } else if (feedback.correctness === 'partially_correct') {
    return `You're on the right track with ${feedback.concept}! You've got some key ideas, but let's work on filling in the gaps. ${feedback.suggestedNextSteps.join(' ')}`;
  } else {
    return `I can see you're working hard on ${feedback.concept}. Let's take a step back and build up your understanding from the fundamentals. ${feedback.suggestedNextSteps.join(' ')}`;
  }
}

// Learning style adaptation
export function adaptToLearningStyle(
  learningStyle: 'visual' | 'kinesthetic' | 'auditory' | 'reading',
  basePrompt: string
): string {
  const adaptations = {
    visual: "Let me create a visual representation to help you understand this concept. ",
    kinesthetic: "Let's try a hands-on approach to explore this concept. ",
    auditory: "Let me explain this step by step, and you can ask questions as we go. ",
    reading: "Let me provide a detailed written explanation with examples. "
  };
  
  return adaptations[learningStyle] + basePrompt;
}
