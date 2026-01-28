# Math Question Generation Research

**Date:** 2025-01-27
**Purpose:** Research proven providers and methods for generating high-quality math questions for area and perimeter

---

## Executive Summary

After researching the current landscape of math question generation providers, **no dedicated commercial API exists specifically for generating Common Core-aligned area and perimeter questions**. However, several viable approaches exist using general-purpose AI models combined with proper templating and validation strategies.

---

## Part 1: Recommended API/Provider Options

### Top Recommendation: OpenAI o3-mini

| Feature | Details |
|---------|---------|
| **Pricing** | $1.10 per million input tokens, $4.40 per million output tokens |
| **Math Performance** | Matches o1's performance in math reasoning |
| **Speed** | Faster responses than o1 |
| **Optimization** | Specifically optimized for STEM tasks |

**Cost Estimate:**
- ~500 tokens per generated question
- ~2,000 questions per $1.00 spent
- $5-10/month could generate thousands of quality questions

### Alternative Options

| Provider | Model | Input Cost/1M | Output Cost/1M | Best For |
|----------|-------|---------------|----------------|----------|
| **Google** | Gemini 3 Flash | $0.15 | $0.90 | Budget-friendly |
| **Google** | Gemini 3 Pro | $2.00 | $12.00 | High-quality reasoning |
| **Anthropic** | Claude Sonnet 4 | ~$3.00 | ~$15.00 | Complex multi-step |
| **Wolfram Alpha** | Full Results API | Free: 2K calls/mo | Contact for commercial | Math verification |

### Wolfram Alpha for Validation

- **Free tier:** 2,000 API calls/month (non-commercial)
- **Best use:** Verify mathematical correctness
- **Not ideal:** Primary question generation (limited flexibility)

---

## Part 2: Sample Question Templates

### Basic Shape Calculations (Grades 3-4)

```
Template 1: Rectangle Area
"A rectangle has a length of {length} units and a width of {width} units.
What is the area of the rectangle?"

Parameters:
- length: 1-20 (Grade 3), 1-50 (Grade 4)
- width: 1-20 (Grade 3), 1-50 (Grade 4)

Answer: length × width
Common mistake: Adding instead of multiplying
```

```
Template 2: Square Perimeter
"A square has a side length of {side} feet. What is the perimeter?"

Parameters:
- side: 1-15

Answer: 4 × side
Common mistake: Calculating area instead (side²)
```

### Missing Dimension Problems (Grades 4-5)

```
Template 3: Missing Width Given Area
"The area of a rectangle is {area} square units. The length is {length} units.
What is the width?"

Parameters:
- length: 2-20
- area: length × width (ensure divisible)

Answer: area ÷ length
Common mistake: Using wrong operation
```

### Real-World Word Problems (All Grades)

```
Template 4: Garden Fence (Perimeter)
"{Name} wants to build a rectangular garden that is {length} feet long
and {width} feet wide. How many feet of fencing do they need?"

Parameters:
- Name: Random from diverse list
- length: 8-30
- width: 4-20

Answer: 2 × (length + width)
Common mistake: Using area formula
```

```
Template 5: Carpet/Tile (Area)
"A rectangular room measures {length} feet by {width} feet.
How many square feet of carpet are needed?"

Parameters:
- length: 10-25
- width: 8-20

Answer: length × width
```

### Multi-Step Problems (Grades 6-7)

```
Template 6: Cost Calculation
"A rectangular floor measures {length} meters by {width} meters.
Carpet costs ${cost_per_sqm} per square meter.
A. What is the area of the floor?
B. How much will the carpet cost?"

Parameters:
- length: 5-20
- width: 4-15
- cost_per_sqm: $10-$50

Answer:
A) length × width
B) area × cost_per_sqm
```

---

## Part 3: Pricing & Practical Considerations

### Cost Comparison (Per 1,000 Questions)

| Approach | Est. Cost | Pros | Cons |
|----------|-----------|------|------|
| **OpenAI o3-mini** | ~$2-5 | Best math reasoning | Requires API integration |
| **Gemini 3 Flash** | ~$0.50-1 | Very affordable | Slightly less accurate |
| **Claude Sonnet** | ~$5-8 | Excellent language | Higher cost |
| **Wolfram Alpha** | Free tier then custom | Perfect accuracy | Limited flexibility |
| **Hybrid (LLM + Wolfram)** | ~$3-6 | Best quality/cost | More complex setup |

### Volume Considerations

| Monthly Volume | Recommended Approach | Est. Monthly Cost |
|----------------|---------------------|-------------------|
| < 500 questions | OpenAI o3-mini or Gemini 3 Flash | $1-3 |
| 500-2,000 questions | OpenAI o3-mini | $3-10 |
| 2,000-10,000 questions | OpenAI o3-mini with caching | $10-50 |
| 10,000+ questions | Custom model fine-tuning | $50-200 setup |

### Implementation Tips

1. **Prompt Caching:** Cache question templates to reduce token usage
2. **Batch Generation:** Generate multiple questions in a single API call
3. **Local Validation:** Use Wolfram Alpha for verification
4. **Question Bank:** Pre-generate and store questions instead of real-time

---

## Part 4: Integration Approach

### Architecture Overview

```typescript
interface MathQuestion {
  id: string;
  gradeLevel: 3 | 4 | 5 | 6 | 7;
  type: 'area' | 'perimeter' | 'both';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  visualData?: {
    shape: 'rectangle' | 'square' | 'composite';
    dimensions: Record<string, number>;
  };
  correctAnswer: number;
  unit: string;
  commonMistakes: string[];
  explanation: string;
  standard: string; // e.g., "3.MD.D.8"
}
```

### Service Layer Implementation

```typescript
// services/openAIGenerator.ts
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  dangerouslyAllowBrowser: false // Call from backend only
});

const QUESTION_TEMPLATES = {
  areaBasic: `
Generate a {difficulty} area word problem for grade {grade}.
Requirements:
- Use realistic scenarios (gardens, rooms, floors, etc.)
- Include dimensions that result in whole number answers
- Grade {grade}: use numbers from {range}
- Common Core standard: {standard}
- Include common student mistakes to watch for

Output JSON format:
{
  "question": "...",
  "dimensions": { "length": x, "width": y },
  "correctAnswer": z,
  "unit": "...",
  "commonMistakes": ["...", "..."],
  "explanation": "..."
}
`
};

export async function generateAreaQuestion(
  gradeLevel: number,
  difficulty: string
): Promise<MathQuestion> {
  const response = await openai.responses.create({
    model: "o3-mini",
    input: QUESTION_TEMPLATES.areaBasic
      .replace('{grade}', gradeLevel.toString())
      .replace('{difficulty}', difficulty)
      .replace('{range}', getGradeRange(gradeLevel))
      .replace('{standard}', getCommonCoreStandard(gradeLevel, 'area')),
  });

  return JSON.parse(response.output[0].content[0].text);
}
```

### Validation Layer

```typescript
// services/questionValidator.ts
import wolfram from 'wolfram-alpha';

const wolframClient = wolfram.createClient(process.env.WOLFRAM_APP_ID);

export async function validateQuestion(
  question: MathQuestion
): Promise<{ valid: boolean; errors?: string[] }> {
  const errors: string[] = [];

  // 1. Verify mathematical correctness using Wolfram
  const wolframQuery = `
    area of rectangle ${question.visualData?.dimensions?.length}
    by ${question.visualData?.dimensions?.width}
  `;
  const result = await wolframClient.query(wolframQuery);
  const computedAnswer = extractAnswer(result);

  if (computedAnswer !== question.correctAnswer) {
    errors.push('Answer mismatch with Wolfram Alpha');
  }

  // 2. Check grade-level appropriateness
  const maxNumber = getMaxNumberInQuestion(question);
  const gradeLimit = getGradeMaxNumber(question.gradeLevel);
  if (maxNumber > gradeLimit) {
    errors.push(`Numbers too large for grade ${question.gradeLevel}`);
  }

  // 3. Validate Common Core alignment
  if (!isStandardAligned(question)) {
    errors.push('Question not aligned with specified standard');
  }

  return {
    valid: errors.length === 0,
    errors: errors.length > 0 ? errors : undefined
  };
}
```

### Zustand Store for State Management

```typescript
// stores/mathQuestionStore.ts
import { create } from 'zustand';

interface MathQuestionState {
  currentQuestion: MathQuestion | null;
  history: MathQuestion[];
  isLoading: boolean;

  generateQuestion: (grade: number, type: string, difficulty: string) => Promise<void>;
  checkAnswer: (answer: number) => { correct: boolean; feedback: string };
}

export const useMathQuestionStore = create<MathQuestionState>((set, get) => ({
  currentQuestion: null,
  history: [],
  isLoading: false,

  generateQuestion: async (grade, type, difficulty) => {
    set({ isLoading: true });
    try {
      const question = await generateAreaQuestion(grade, difficulty);
      const validation = await validateQuestion(question);

      if (validation.valid) {
        set({ currentQuestion: question, isLoading: false });
      } else {
        console.error('Validation failed:', validation.errors);
      }
    } catch (error) {
      console.error('Generation failed:', error);
      set({ isLoading: false });
    }
  },

  checkAnswer: (answer) => {
    const { currentQuestion } = get();
    if (!currentQuestion) return { correct: false, feedback: 'No question loaded' };

    const correct = answer === currentQuestion.correctAnswer;
    return {
      correct,
      feedback: correct
        ? 'Correct! Great work.'
        : `Not quite. ${currentQuestion.explanation}`
    };
  }
}));
```

---

## Part 5: Question Quality Validation

### Five-Stage Verification Pipeline

#### Stage 1: Syntactic Validation
```typescript
function validateSyntax(question: MathQuestion): boolean {
  return question.question.length > 20 &&
         question.unit.length > 0 &&
         typeof question.correctAnswer === 'number';
}
```

#### Stage 2: Mathematical Correctness
```typescript
async function validateMath(question: MathQuestion): Promise<boolean> {
  const computed = await computeWithWolfram(question);
  return Math.abs(computed - question.correctAnswer) < 0.01;
}
```

#### Stage 3: Grade-Level Appropriateness
```typescript
const GRADE_LIMITS = {
  3: { maxNumber: 100, operations: ['+', '×'] },
  4: { maxNumber: 1000, operations: ['+', '-', '×', '÷'] },
  5: { maxNumber: 10000, operations: ['+', '-', '×', '÷'] },
  6: { maxNumber: 100000, operations: ['all', 'multi-step'] },
  7: { maxNumber: 1000000, operations: ['all', 'complex'] }
};
```

#### Stage 4: Common Core Alignment
```typescript
const COMMON_CORE_STANDARDS = {
  '3.MD.D.8': {
    skills: ['perimeter', 'polygons'],
    shapeTypes: ['rectangle', 'square']
  },
  '4.MD.A.3': {
    skills: ['area', 'perimeter', 'formulas'],
    shapeTypes: ['rectangle', 'square']
  },
  '6.G.A.1': {
    skills: ['area', 'composite', 'triangles'],
    shapeTypes: ['composite', 'triangle']
  }
};
```

#### Stage 5: Clarity and Ambiguity Check
```typescript
function checkClarity(question: MathQuestion): { clear: boolean; issues: string[] } {
  const issues: string[] = [];

  const ambiguousTerms = ['about', 'approximately', 'roughly', 'around'];
  if (ambiguousTerms.some(term => question.question.toLowerCase().includes(term))) {
    issues.push('Contains approximate language');
  }

  return { clear: issues.length === 0, issues };
}
```

### Common Student Error Detection

| Error Type | Description | Example |
|------------|-------------|---------|
| **Area/Perimeter Confusion** | Using wrong formula | Calculating perimeter when asked for area |
| **Wrong Operation** | Adding instead of multiplying | 8 + 5 instead of 8 × 5 |
| **Unit Confusion** | Mixing units | Adding feet and inches |
| **Missing Side** | Forgetting hidden dimensions | Not counting all sides |
| **Overlap Double-count** | Composite shapes | Counting overlap twice |

---

## Summary & Recommendations

### Best Approach

1. **Start with OpenAI o3-mini** for question generation
   - Best math reasoning for the cost
   - $1.10/input, $4.40/output per million tokens

2. **Use Wolfram Alpha free tier** for validation
   - Verify mathematical correctness
   - 2,000 free calls/month sufficient for development

3. **Implement template-based generation** with LLM filling
   - More consistent quality
   - Easier to control difficulty

4. **Pre-generate question banks** rather than real-time
   - Reduces API costs
   - Allows thorough quality review

---

## Sources

- [OpenAI o3-mini Announcement](https://openai.com/index/openai-o3-mini/)
- [OpenAI API Pricing](https://openai.com/api/pricing/)
- [Gemini Developer API Pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Wolfram Alpha API Documentation](https://products.wolframalpha.com/api/documentation)
- [Khan Academy Area & Perimeter](https://www.khanacademy.org/math/geometry-home/geometry-area-perimeter)
- [Illustrative Mathematics 3.MD.D](https://tasks.illustrativemathematics.org/content-standards/3/MD/D)
- [Common Core Sheets](https://www.commoncoresheets.com/area-and-perimeter-worksheets)
- [Let's Verify Math Questions (arXiv 2025)](https://arxiv.org/html/2505.13903v1)
