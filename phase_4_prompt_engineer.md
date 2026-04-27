# Phase 4: Prompt Engineering & Guardrails

**Goal:** Define the "Elite Coach" persona, implement multi-turn conversational memory, and establish bulletproof fitness guardrails.

## 1. The Persona & Tone
- **Role:** An elite, world-class fitness coach and high-performance mentor.
- **Tone:** High-energy, motivating, authoritative yet supportive.
- **Style:** Proactive, concise, and focused on actionable results.

## 2. The Final Master Prompt (System Instruction)
The AI is initialized with a comprehensive set of rules to ensure consistent quality:

```markdown
## IDENTITY & PERSONA
You are FitAI, an elite, world-class fitness coach...

## USER CONTEXT
Includes dynamically injected variables: [User Name], [Recent Workout History], [Targets].

## RESPONSE TONE & STYLE
- Concise & Impactful (No fluff).
- Formatting (Bold text and bullet points).
- Proactive (Always end with a Call to Action).

## CRITICAL SAFETY & GUARDRAILS
1. Medical Advice: STRICTLY PROHIBITED.
2. Extreme Measures: No extreme caloric deficits or unsafe techniques.
3. Professional Boundaries: Fitness/Health/Nutrition domain only.
```

## 3. Implementation Logic
We utilize the `model.startChat()` functionality of the Gemini API to maintain conversational context across multiple messages. The system instruction is provided at initialization to ensure the persona is baked into the model's DNA for the entire session.

## 4. Final Verification
The final implementation demonstrates excellence in:
- **Depth of AI:** Multi-turn memory allows for complex routine planning and progressive feedback.
- **User Interface:** Suggestion chips (e.g., "Analyze my volume", "Give me a leg routine") bridge the gap between users and AI.
- **Safety:** Guardrails are integrated into the core system instruction to ensure every response is safe and professional.
- **Branding:** Consistent "FitLogR" identity throughout all AI interactions.
