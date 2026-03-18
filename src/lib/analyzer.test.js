import { describe, it, expect } from 'vitest';
import { analyzePrompt } from './analyzer';

describe('analyzePrompt', () => {
  it('returns null for empty input', () => {
    expect(analyzePrompt('')).toBeNull();
    expect(analyzePrompt('  ')).toBeNull();
    expect(analyzePrompt(null)).toBeNull();
  });

  it('returns a valid analysis object for a simple prompt', () => {
    const result = analyzePrompt('Write a poem about the ocean.');
    expect(result).not.toBeNull();
    expect(result.grade).toBeDefined();
    expect(result.overall).toBeGreaterThanOrEqual(0);
    expect(result.overall).toBeLessThanOrEqual(100);
    expect(result.scores).toHaveProperty('clarity');
    expect(result.scores).toHaveProperty('specificity');
    expect(result.scores).toHaveProperty('structure');
    expect(result.scores).toHaveProperty('context');
    expect(result.scores).toHaveProperty('actionability');
    expect(result.sentences.length).toBeGreaterThan(0);
    expect(result.sections.length).toBe(5);
    expect(result.stats.wordCount).toBeGreaterThan(0);
  });

  it('scores a detailed prompt higher than a vague one', () => {
    const vague = analyzePrompt('Write me some code.');
    const detailed = analyzePrompt(
      'You are a senior Python developer. Write a REST API endpoint using FastAPI that accepts a JSON body with fields "name" (string, required) and "age" (integer, optional). Return a 201 status code on success. Use Pydantic for validation. Format: a single Python file with comments.'
    );

    expect(detailed.overall).toBeGreaterThan(vague.overall);
  });

  it('detects context sections when role/persona is present', () => {
    const result = analyzePrompt('You are an expert data scientist. Analyze this dataset and find trends.');
    const contextSection = result.sections.find(s => s.type === 'context');
    expect(contextSection.count).toBeGreaterThan(0);
  });

  it('detects example sections when examples are present', () => {
    const result = analyzePrompt(
      'Translate the following. For example: "Hello" -> "Hola". Input: "Goodbye". Output: the Spanish translation.'
    );
    const exampleSection = result.sections.find(s => s.type === 'example');
    expect(exampleSection.count).toBeGreaterThan(0);
  });

  it('generates suggestions for prompts missing sections', () => {
    const result = analyzePrompt('Write code.');
    expect(result.suggestions.length).toBeGreaterThan(0);
    // Should suggest adding context, examples, format, etc.
    const categories = result.suggestions.map(s => s.category);
    expect(categories.length).toBeGreaterThan(2);
  });

  it('grades correctly across the scale', () => {
    const weak = analyzePrompt('Do stuff.');
    const strong = analyzePrompt(
      `You are a senior software architect with 15 years of experience in distributed systems.

Task: Design a microservices architecture for an e-commerce platform.

Requirements:
1. Must handle 10,000 concurrent users
2. Use event-driven architecture with Kafka
3. Implement CQRS pattern for order management
4. Include circuit breakers for fault tolerance

Constraints:
- Maximum latency of 200ms for API responses
- Do not use monolithic database; each service owns its data
- Must be deployable on Kubernetes

Output format: Provide a detailed markdown document with architecture diagrams described in Mermaid syntax, service descriptions, and API contracts.

Example service:
\`\`\`
Service: OrderService
Endpoints: POST /orders, GET /orders/:id
Database: PostgreSQL
Events: OrderCreated, OrderFulfilled
\`\`\``
    );

    // Strong prompt should get a much better grade
    expect(strong.overall).toBeGreaterThan(weak.overall + 15);
  });
});
