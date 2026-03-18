/**
 * Prompt X-Ray Analyzer
 * Heuristic NLP analysis of AI prompts — no AI API needed.
 */

// Section detection patterns
const SECTION_PATTERNS = {
  context: {
    label: 'Context',
    color: '#f59e0b',
    icon: '🔍',
    patterns: [
      /you are\b/i, /act as\b/i, /role\b/i, /persona\b/i,
      /background\b/i, /given that\b/i, /context\b/i, /assume\b/i,
      /imagine you/i, /pretend you/i, /as a\b/i, /system:/i,
    ],
    keywords: ['you are', 'act as', 'role', 'background', 'context', 'given', 'assume', 'expert', 'specialist', 'professional'],
  },
  task: {
    label: 'Task',
    color: '#3b82f6',
    icon: '🎯',
    patterns: [
      /please\b/i, /write\b/i, /create\b/i, /generate\b/i,
      /build\b/i, /make\b/i, /help me\b/i, /can you\b/i,
      /i need\b/i, /i want\b/i, /analyze\b/i, /explain\b/i,
      /summarize\b/i, /translate\b/i, /convert\b/i, /fix\b/i,
      /implement\b/i, /design\b/i, /optimize\b/i, /review\b/i,
    ],
    keywords: ['write', 'create', 'generate', 'build', 'make', 'help', 'analyze', 'explain', 'summarize', 'implement', 'design', 'fix', 'review'],
  },
  constraint: {
    label: 'Constraints',
    color: '#ef4444',
    icon: '🚫',
    patterns: [
      /don't\b/i, /do not\b/i, /avoid\b/i, /never\b/i,
      /must\b/i, /should\b/i, /ensure\b/i, /make sure\b/i,
      /limit\b/i, /only\b/i, /restrict\b/i, /no more than\b/i,
      /at least\b/i, /at most\b/i, /within\b/i, /maximum\b/i,
      /minimum\b/i, /require/i, /important/i, /critical/i,
    ],
    keywords: ["don't", 'do not', 'avoid', 'never', 'must', 'should', 'ensure', 'limit', 'only', 'restrict', 'require', 'important'],
  },
  example: {
    label: 'Examples',
    color: '#10b981',
    icon: '📝',
    patterns: [
      /for example\b/i, /e\.g\./i, /such as\b/i, /like this\b/i,
      /here's an example\b/i, /sample\b/i, /instance\b/i,
      /```/i, /input:/i, /output:/i, /example:/i,
    ],
    keywords: ['example', 'e.g.', 'such as', 'like this', 'sample', 'instance', 'input:', 'output:'],
  },
  format: {
    label: 'Format',
    color: '#8b5cf6',
    icon: '📐',
    patterns: [
      /format\b/i, /json\b/i, /markdown\b/i, /csv\b/i,
      /bullet\b/i, /list\b/i, /table\b/i, /paragraph\b/i,
      /structure\b/i, /template\b/i, /style\b/i, /tone\b/i,
      /length\b/i, /word count\b/i, /concise\b/i, /detailed\b/i,
      /step.by.step\b/i, /numbered\b/i, /heading/i, /section/i,
    ],
    keywords: ['format', 'json', 'markdown', 'csv', 'bullet', 'list', 'table', 'structure', 'template', 'style', 'tone', 'length', 'concise', 'detailed', 'step-by-step'],
  },
};

/**
 * Split prompt into sentences (rough heuristic)
 */
function splitSentences(text) {
  return text
    .split(/(?<=[.!?\n])\s+/)
    .map(s => s.trim())
    .filter(s => s.length > 0);
}

/**
 * Classify each sentence into sections
 */
function classifySentences(sentences) {
  return sentences.map((sentence, index) => {
    const scores = {};
    for (const [type, config] of Object.entries(SECTION_PATTERNS)) {
      let score = 0;
      for (const pattern of config.patterns) {
        if (pattern.test(sentence)) score += 2;
      }
      for (const keyword of config.keywords) {
        if (sentence.toLowerCase().includes(keyword.toLowerCase())) score += 1;
      }
      scores[type] = score;
    }

    const maxScore = Math.max(...Object.values(scores));
    const bestType = maxScore > 0
      ? Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0]
      : 'task'; // default to task if no patterns match

    return {
      text: sentence,
      type: bestType,
      confidence: maxScore > 0 ? Math.min(maxScore / 6, 1) : 0.3,
      index,
    };
  });
}

/**
 * Score individual dimensions (0-100)
 */
function scoreClarity(text, classified) {
  let score = 50;

  // Sentence length (shorter = clearer, but not too short)
  const avgLength = text.length / classified.length;
  if (avgLength > 20 && avgLength < 100) score += 15;
  else if (avgLength >= 100 && avgLength < 200) score += 5;
  else if (avgLength >= 200) score -= 10;

  // Has clear task definition
  if (classified.some(s => s.type === 'task' && s.confidence > 0.5)) score += 15;

  // No ambiguous words
  const ambiguous = ['maybe', 'perhaps', 'might', 'kind of', 'sort of', 'stuff', 'things', 'whatever'];
  const ambiguousCount = ambiguous.filter(w => text.toLowerCase().includes(w)).length;
  score -= ambiguousCount * 5;

  // Uses specific verbs
  const specificVerbs = ['analyze', 'create', 'write', 'generate', 'list', 'compare', 'explain', 'summarize', 'implement', 'design'];
  const verbCount = specificVerbs.filter(v => text.toLowerCase().includes(v)).length;
  score += verbCount * 5;

  return Math.max(0, Math.min(100, score));
}

function scoreSpecificity(text, classified) {
  let score = 40;

  // Has numbers or quantities
  if (/\d+/.test(text)) score += 10;

  // Has specific formats mentioned
  if (/json|csv|markdown|html|xml|yaml/i.test(text)) score += 10;

  // Has constraints
  if (classified.some(s => s.type === 'constraint')) score += 15;

  // Has named entities or technical terms
  const words = text.split(/\s+/);
  const capitalizedWords = words.filter(w => /^[A-Z][a-z]+/.test(w) && w.length > 3);
  score += Math.min(capitalizedWords.length * 3, 15);

  // Penalize vagueness
  const vague = ['good', 'nice', 'better', 'best', 'great', 'awesome', 'cool'];
  const vagueCount = vague.filter(w => text.toLowerCase().includes(w)).length;
  score -= vagueCount * 5;

  // Length bonus (longer prompts tend to be more specific, up to a point)
  if (text.length > 100) score += 5;
  if (text.length > 300) score += 5;
  if (text.length > 500) score += 5;

  return Math.max(0, Math.min(100, score));
}

function scoreStructure(text, classified) {
  let score = 40;

  // Has multiple section types
  const types = new Set(classified.map(s => s.type));
  score += types.size * 10;

  // Has line breaks / paragraphs
  const lineBreaks = (text.match(/\n/g) || []).length;
  if (lineBreaks > 0) score += 5;
  if (lineBreaks > 3) score += 5;

  // Has numbered lists or bullets
  if (/^\s*[\d]+[.)]/m.test(text) || /^\s*[-*•]/m.test(text)) score += 10;

  // Has headers or labels
  if (/^#+\s/m.test(text) || /^\w+:/m.test(text)) score += 10;

  // Has code blocks
  if (/```/.test(text)) score += 5;

  return Math.max(0, Math.min(100, score));
}

function scoreContext(text, classified) {
  let score = 30;

  // Has context section
  if (classified.some(s => s.type === 'context')) score += 25;

  // Has role/persona definition
  if (/you are|act as|role|persona/i.test(text)) score += 15;

  // Has audience mentioned
  if (/audience|reader|user|beginner|expert|developer/i.test(text)) score += 10;

  // Has background info
  if (text.length > 200 && classified.filter(s => s.type === 'context').length > 1) score += 10;

  // Has domain specified
  if (/in the context of|regarding|about|for the|related to/i.test(text)) score += 10;

  return Math.max(0, Math.min(100, score));
}

function scoreActionability(text, classified) {
  let score = 40;

  // Has clear task
  if (classified.some(s => s.type === 'task')) score += 15;

  // Has format specification
  if (classified.some(s => s.type === 'format')) score += 15;

  // Has examples
  if (classified.some(s => s.type === 'example')) score += 15;

  // Has success criteria or expected output
  if (/should|must|expected|output|result|deliverable/i.test(text)) score += 10;

  // Single clear ask vs. multiple unclear asks
  const taskSentences = classified.filter(s => s.type === 'task');
  if (taskSentences.length === 1) score += 5;
  else if (taskSentences.length > 3) score -= 5;

  return Math.max(0, Math.min(100, score));
}

/**
 * Get letter grade from score
 */
function getGrade(score) {
  if (score >= 90) return 'A+';
  if (score >= 85) return 'A';
  if (score >= 80) return 'A-';
  if (score >= 75) return 'B+';
  if (score >= 70) return 'B';
  if (score >= 65) return 'B-';
  if (score >= 60) return 'C+';
  if (score >= 55) return 'C';
  if (score >= 50) return 'C-';
  if (score >= 45) return 'D+';
  if (score >= 40) return 'D';
  if (score >= 35) return 'D-';
  return 'F';
}

function getGradeColor(grade) {
  if (grade.startsWith('A')) return '#10b981';
  if (grade.startsWith('B')) return '#3b82f6';
  if (grade.startsWith('C')) return '#f59e0b';
  if (grade.startsWith('D')) return '#f97316';
  return '#ef4444';
}

/**
 * Generate improvement suggestions
 */
function getSuggestions(scores, classified, text) {
  const suggestions = [];

  if (scores.context < 50) {
    suggestions.push({
      priority: 'high',
      category: 'context',
      text: 'Add role/persona context — tell the AI who it should be (e.g., "You are an experienced Python developer...")',
    });
  }

  if (scores.specificity < 50) {
    suggestions.push({
      priority: 'high',
      category: 'task',
      text: 'Be more specific — replace vague words with concrete details, numbers, or named technologies.',
    });
  }

  if (!classified.some(s => s.type === 'example')) {
    suggestions.push({
      priority: 'medium',
      category: 'example',
      text: 'Add an example — show the AI what you want with a concrete input/output sample.',
    });
  }

  if (!classified.some(s => s.type === 'format')) {
    suggestions.push({
      priority: 'medium',
      category: 'format',
      text: 'Specify the output format — tell the AI how to structure its response (JSON, bullet list, paragraph, etc.).',
    });
  }

  if (!classified.some(s => s.type === 'constraint')) {
    suggestions.push({
      priority: 'medium',
      category: 'constraint',
      text: 'Add constraints — set boundaries (length limits, things to avoid, required elements).',
    });
  }

  if (scores.structure < 50) {
    suggestions.push({
      priority: 'low',
      category: 'format',
      text: 'Improve structure — use line breaks, numbered steps, or headers to organize your prompt.',
    });
  }

  if (text.length < 50) {
    suggestions.push({
      priority: 'high',
      category: 'task',
      text: 'Your prompt is very short — more detail generally produces better results.',
    });
  }

  if (text.length > 2000) {
    suggestions.push({
      priority: 'low',
      category: 'constraint',
      text: 'Consider trimming — very long prompts can dilute the core ask. Focus on what matters most.',
    });
  }

  return suggestions.sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 };
    return order[a.priority] - order[b.priority];
  });
}

/**
 * Main analysis function
 */
export function analyzePrompt(text) {
  if (!text || text.trim().length === 0) {
    return null;
  }

  const trimmed = text.trim();
  const sentences = splitSentences(trimmed);
  const classified = classifySentences(sentences);

  const scores = {
    clarity: scoreClarity(trimmed, classified),
    specificity: scoreSpecificity(trimmed, classified),
    structure: scoreStructure(trimmed, classified),
    context: scoreContext(trimmed, classified),
    actionability: scoreActionability(trimmed, classified),
  };

  const overall = Math.round(
    (scores.clarity * 0.25 +
      scores.specificity * 0.2 +
      scores.structure * 0.15 +
      scores.context * 0.2 +
      scores.actionability * 0.2)
  );

  const grade = getGrade(overall);

  const sectionCounts = {};
  for (const s of classified) {
    sectionCounts[s.type] = (sectionCounts[s.type] || 0) + 1;
  }

  const sections = Object.entries(SECTION_PATTERNS).map(([type, config]) => ({
    type,
    label: config.label,
    color: config.color,
    icon: config.icon,
    count: sectionCounts[type] || 0,
    sentences: classified.filter(s => s.type === type),
  }));

  const suggestions = getSuggestions(scores, classified, trimmed);

  return {
    text: trimmed,
    sentences: classified,
    sections,
    scores,
    overall,
    grade,
    gradeColor: getGradeColor(grade),
    suggestions,
    stats: {
      wordCount: trimmed.split(/\s+/).length,
      charCount: trimmed.length,
      sentenceCount: sentences.length,
      sectionCount: new Set(classified.map(s => s.type)).size,
    },
  };
}

export { SECTION_PATTERNS };
