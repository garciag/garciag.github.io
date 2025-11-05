// ESL Lesson Generator - Main JavaScript Logic
// Author: Gabriel Garcia
// Purpose: Generate personalized ESL/Portuguese lessons based on user inputs

(function() {
  'use strict';

  // Wait for DOM to be ready
  document.addEventListener('DOMContentLoaded', function() {
    initializeLessonGenerator();
  });

  function initializeLessonGenerator() {
    const form = document.getElementById('lessonForm');
    const resetBtn = document.getElementById('resetBtn');
    const copyBtn = document.getElementById('copyBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const printBtn = document.getElementById('printBtn');
    const newLessonBtn = document.getElementById('newLessonBtn');

    if (form) {
      form.addEventListener('submit', handleFormSubmit);
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', resetForm);
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', copyToClipboard);
    }

    if (downloadBtn) {
      downloadBtn.addEventListener('click', downloadMarkdown);
    }

    if (printBtn) {
      printBtn.addEventListener('click', printLesson);
    }

    if (newLessonBtn) {
      newLessonBtn.addEventListener('click', createNewLesson);
    }
  }

  function handleFormSubmit(e) {
    e.preventDefault();

    // Collect form data
    const formData = {
      language: document.getElementById('language').value,
      level: document.getElementById('level').value,
      topic: document.getElementById('topic').value,
      style: document.getElementById('style').value,
      length: document.getElementById('length').value,
      content_format: document.getElementById('content_format').value,
      tone: document.getElementById('tone').value,
      age_group: document.getElementById('age_group').value,
      skills: document.getElementById('skills').value,
      goals: document.getElementById('goals').value,
      time_available: document.getElementById('time_available').value,
      notes: document.getElementById('notes').value
    };

    // Generate the lesson
    const lesson = generateLesson(formData);

    // Display the lesson
    displayLesson(lesson);
  }

  function generateLesson(data) {
    const lessonTitle = generateTitle(data);
    const objectives = generateObjectives(data);
    const warmUp = generateWarmUp(data);
    const mainContent = generateMainContent(data);
    const exercises = generateExercises(data);
    const answerKey = generateAnswerKey(data);
    const extension = generateExtension(data);

    // Compile the lesson in Markdown format
    let lesson = `# ${lessonTitle}\n\n`;
    lesson += `**Language:** ${data.language}  \n`;
    lesson += `**Level:** ${data.level}  \n`;
    lesson += `**Duration:** ${getLengthDescription(data.length)}  \n`;
    lesson += `**Style:** ${data.style}  \n\n`;

    lesson += `---\n\n`;
    lesson += `## 📋 Learning Objectives\n\n${objectives}\n\n`;
    lesson += `---\n\n`;
    lesson += `## 🔥 Warm-Up Activity\n\n${warmUp}\n\n`;
    lesson += `---\n\n`;
    lesson += `## 📚 Main Content\n\n${mainContent}\n\n`;
    lesson += `---\n\n`;
    lesson += `## ✏️ Practice Exercises\n\n${exercises}\n\n`;
    lesson += `---\n\n`;
    lesson += `## ✅ Answer Key\n\n${answerKey}\n\n`;
    lesson += `---\n\n`;
    lesson += `## 🏠 Extension / Homework\n\n${extension}\n\n`;

    return lesson;
  }

  function generateTitle(data) {
    const articleMap = {
      'English': 'English',
      'Portuguese': 'Portuguese',
      'Spanish': 'Spanish'
    };
    const lang = articleMap[data.language] || data.language;
    return `${lang} Lesson: ${capitalizeFirstLetter(data.topic)}`;
  }

  function generateObjectives(data) {
    const objectives = [];
    const level = data.level.toLowerCase();
    const topic = data.topic;
    const style = data.style;

    if (style.includes('grammar')) {
      objectives.push(`- Understand and apply the rules of ${topic}`);
      objectives.push(`- Identify ${topic} in context`);
      if (level.includes('beginner') || level.includes('elementary')) {
        objectives.push(`- Practice basic ${topic} patterns`);
      } else {
        objectives.push(`- Use ${topic} accurately in complex sentences`);
      }
    } else if (style.includes('vocabulary')) {
      objectives.push(`- Learn 15-20 new words related to ${topic}`);
      objectives.push(`- Use new vocabulary in meaningful contexts`);
      objectives.push(`- Develop strategies for remembering new words`);
    } else if (style.includes('conversation')) {
      objectives.push(`- Engage in conversations about ${topic}`);
      objectives.push(`- Use appropriate phrases and expressions`);
      objectives.push(`- Improve fluency and confidence in speaking`);
    } else if (style.includes('reading')) {
      objectives.push(`- Read and comprehend texts about ${topic}`);
      objectives.push(`- Identify main ideas and supporting details`);
      objectives.push(`- Build vocabulary through context`);
    } else if (style.includes('writing')) {
      objectives.push(`- Write coherently about ${topic}`);
      objectives.push(`- Use appropriate structure and organization`);
      objectives.push(`- Apply learned grammar and vocabulary`);
    } else {
      objectives.push(`- Develop comprehensive skills in ${topic}`);
      objectives.push(`- Apply knowledge in multiple contexts`);
      objectives.push(`- Build confidence in ${data.language}`);
    }

    if (data.goals) {
      objectives.push(`- Work towards: ${data.goals}`);
    }

    return objectives.join('\n');
  }

  function generateWarmUp(data) {
    const length = data.length;
    const topic = data.topic;
    const level = data.level.toLowerCase();
    const tone = data.tone;

    let warmUp = '';

    if (tone.includes('fun') || tone.includes('playful')) {
      warmUp += `**🎮 Engaging Starter (${length === 'short' ? '3' : length === 'medium' ? '5' : '7'} minutes)**\n\n`;
    } else {
      warmUp += `**Activity (${length === 'short' ? '3' : length === 'medium' ? '5' : '7'} minutes)**\n\n`;
    }

    if (level.includes('beginner') || level.includes('elementary')) {
      warmUp += `1. **Visual Introduction**: Show images or objects related to "${topic}"\n`;
      warmUp += `2. **Simple Questions**: \n`;
      warmUp += `   - What do you see?\n`;
      warmUp += `   - Do you know any words about this topic?\n`;
      warmUp += `   - Have you talked about this before?\n\n`;
      warmUp += `3. **Brainstorm**: Create a simple mind map with words students already know\n`;
    } else if (level.includes('intermediate')) {
      warmUp += `1. **Quick Discussion**: In pairs, discuss:\n`;
      warmUp += `   - What do you already know about ${topic}?\n`;
      warmUp += `   - Why is this topic important?\n`;
      warmUp += `   - Share a personal experience related to ${topic}\n\n`;
      warmUp += `2. **Prediction Activity**: Based on the lesson title, predict what you will learn today\n`;
    } else {
      warmUp += `1. **Thought-Provoking Question**: \n`;
      warmUp += `   - How does ${topic} impact your daily life or work?\n`;
      warmUp += `   - What challenges have you faced with ${topic}?\n\n`;
      warmUp += `2. **Quick Write**: Spend 2 minutes writing everything you know about ${topic}\n\n`;
      warmUp += `3. **Share & Compare**: Exchange ideas with a partner\n`;
    }

    return warmUp;
  }

  function generateMainContent(data) {
    const style = data.style;
    const topic = data.topic;
    const level = data.level.toLowerCase();
    const language = data.language;
    const contentFormat = data.content_format;

    let content = '';

    // Grammar-focused content
    if (style.includes('grammar')) {
      content += `### 📖 Grammar Focus: ${topic}\n\n`;

      if (level.includes('beginner')) {
        content += `#### Simple Explanation\n\n`;
        content += `${topic} is used when we want to [explain the function in simple terms].\n\n`;
        content += `#### Basic Structure\n\n`;
        content += `**Affirmative:** Subject + [verb form] + complement\n\n`;
        content += `**Examples:**\n`;
        content += `- I [example]\n`;
        content += `- You [example]\n`;
        content += `- We [example]\n\n`;
      } else {
        content += `#### Detailed Explanation\n\n`;
        content += `${topic} serves multiple functions in ${language}:\n\n`;
        content += `1. **Primary use:** [explain main function]\n`;
        content += `2. **Secondary uses:** [explain additional functions]\n`;
        content += `3. **Common exceptions:** [note any irregular forms or exceptions]\n\n`;
        content += `#### Formation Rules\n\n`;
        content += `| Form | Structure | Example |\n`;
        content += `|------|-----------|----------|\n`;
        content += `| Affirmative | Subject + verb | [example] |\n`;
        content += `| Negative | Subject + not + verb | [example] |\n`;
        content += `| Question | Auxiliary + subject + verb | [example] |\n\n`;
      }

      content += `#### Common Mistakes to Avoid ⚠️\n\n`;
      content += `1. ❌ [common mistake] → ✅ [correction]\n`;
      content += `2. ❌ [common mistake] → ✅ [correction]\n`;
      content += `3. ❌ [common mistake] → ✅ [correction]\n\n`;
    }

    // Vocabulary-building content
    else if (style.includes('vocabulary')) {
      content += `### 📝 Vocabulary List: ${topic}\n\n`;

      const vocabSets = generateVocabularySet(topic, level, language);

      content += `#### Core Vocabulary\n\n`;
      content += `| Word/Phrase | Part of Speech | Definition | Example Sentence |\n`;
      content += `|-------------|----------------|------------|------------------|\n`;
      content += vocabSets.core.map(v => `| ${v.word} | ${v.pos} | ${v.definition} | ${v.example} |`).join('\n');
      content += `\n\n`;

      if (!level.includes('beginner')) {
        content += `#### Extended Vocabulary\n\n`;
        content += `| Word/Phrase | Part of Speech | Definition | Example Sentence |\n`;
        content += `|-------------|----------------|------------|------------------|\n`;
        content += vocabSets.extended.map(v => `| ${v.word} | ${v.pos} | ${v.definition} | ${v.example} |`).join('\n');
        content += `\n\n`;
      }

      content += `#### 💡 Memory Tips\n\n`;
      content += `- **Chunking:** Group related words together\n`;
      content += `- **Visualization:** Create mental images for each word\n`;
      content += `- **Context:** Use words in sentences immediately\n`;
      content += `- **Repetition:** Review words daily for one week\n\n`;
    }

    // Reading comprehension content
    else if (style.includes('reading')) {
      content += `### 📖 Reading Text: ${topic}\n\n`;
      content += generateReadingText(topic, level, language);
      content += `\n\n#### Comprehension Questions\n\n`;
      content += `1. What is the main idea of the text?\n`;
      content += `2. According to the text, [specific question]?\n`;
      content += `3. Find evidence in the text that shows [point].\n`;
      if (!level.includes('beginner')) {
        content += `4. What can you infer about [topic]?\n`;
        content += `5. How does this relate to your own experience?\n`;
      }
      content += `\n`;
    }

    // Conversation practice content
    else if (style.includes('conversation')) {
      content += `### 💬 Conversation Practice: ${topic}\n\n`;
      content += `#### Key Phrases & Expressions\n\n`;
      content += generateConversationPhrases(topic, level, language);
      content += `\n\n#### Sample Dialogue\n\n`;
      content += generateDialogue(topic, level, language);
      content += `\n\n#### Discussion Prompts\n\n`;
      content += `1. [Question about personal experience]\n`;
      content += `2. [Question requiring opinion]\n`;
      content += `3. [Question about preferences]\n`;
      if (!level.includes('beginner')) {
        content += `4. [Question requiring explanation]\n`;
        content += `5. [Question for debate/discussion]\n`;
      }
      content += `\n`;
    }

    // Writing practice content
    else if (style.includes('writing')) {
      content += `### ✍️ Writing Focus: ${topic}\n\n`;
      content += `#### Writing Model\n\n`;
      content += generateWritingModel(topic, level, language);
      content += `\n\n#### Key Writing Features\n\n`;
      content += `- **Structure:** [explain organization]\n`;
      content += `- **Useful phrases:** [list transitional phrases]\n`;
      content += `- **Tone:** [describe appropriate tone]\n\n`;
      if (!level.includes('beginner')) {
        content += `#### Advanced Writing Tips\n\n`;
        content += `- Vary your sentence structure\n`;
        content += `- Use linking words to improve flow\n`;
        content += `- Check for consistency in tense and person\n\n`;
      }
    }

    // Mixed approach
    else {
      content += `### 🎯 Comprehensive Learning: ${topic}\n\n`;
      content += `#### Part 1: Key Information\n\n`;
      content += `[Explanation of ${topic} appropriate for ${level} level]\n\n`;
      content += `#### Part 2: Vocabulary\n\n`;
      content += `**Essential words:** [word 1], [word 2], [word 3], [word 4], [word 5]\n\n`;
      content += `#### Part 3: Examples in Context\n\n`;
      content += `1. [Example sentence]\n`;
      content += `2. [Example sentence]\n`;
      content += `3. [Example sentence]\n\n`;
    }

    // Add notes about student if provided
    if (data.notes) {
      content += `\n#### 📌 Special Focus\n\n`;
      content += `Based on student needs: ${data.notes}\n\n`;
    }

    return content;
  }

  function generateExercises(data) {
    const style = data.style;
    const topic = data.topic;
    const level = data.level.toLowerCase();
    const contentFormat = data.content_format;
    const length = data.length;

    let exercises = '';
    const numExercises = length === 'short' ? 2 : length === 'medium' ? 3 : 4;

    for (let i = 1; i <= numExercises; i++) {
      exercises += `### Exercise ${i}\n\n`;

      if (i === 1 && (style.includes('grammar') || style.includes('mixed'))) {
        exercises += `**Fill in the blanks** (${level.includes('beginner') ? '5' : '8'} questions)\n\n`;
        exercises += `Complete the sentences using the correct form:\n\n`;
        for (let q = 1; q <= (level.includes('beginner') ? 5 : 8); q++) {
          exercises += `${q}. I _________ (example verb) yesterday.\n`;
        }
      } else if (i === 2 && (style.includes('vocabulary') || style.includes('mixed'))) {
        exercises += `**Matching Exercise**\n\n`;
        exercises += `Match the words with their definitions:\n\n`;
        exercises += `| Word | Definition |\n`;
        exercises += `|------|------------|\n`;
        for (let q = 1; q <= 6; q++) {
          exercises += `| ${q}. [word] | [definition] |\n`;
        }
      } else if (i === 3 && style.includes('conversation')) {
        exercises += `**Role Play Activity**\n\n`;
        exercises += `**Scenario:** [Describe a realistic situation related to ${topic}]\n\n`;
        exercises += `**Instructions:**\n`;
        exercises += `- Work in pairs\n`;
        exercises += `- Student A: [role description]\n`;
        exercises += `- Student B: [role description]\n`;
        exercises += `- Duration: 5-7 minutes\n`;
      } else if (style.includes('writing')) {
        exercises += `**Writing Task**\n\n`;
        if (level.includes('beginner')) {
          exercises += `Write 5-7 sentences about ${topic}. Use the vocabulary and structures you learned.\n\n`;
        } else {
          exercises += `Write a ${level.includes('intermediate') ? '150-200' : '250-300'} word text about ${topic}.\n\n`;
          exercises += `**Requirements:**\n`;
          exercises += `- Include at least 5 vocabulary words from today's lesson\n`;
          exercises += `- Use appropriate grammar structures\n`;
          exercises += `- Organize your ideas clearly\n`;
        }
      } else {
        exercises += `**Multiple Choice** (${level.includes('beginner') ? '5' : '8'} questions)\n\n`;
        exercises += `Choose the correct answer:\n\n`;
        for (let q = 1; q <= (level.includes('beginner') ? 5 : 8); q++) {
          exercises += `${q}. [Question text]?\n`;
          exercises += `   a) [option]\n`;
          exercises += `   b) [option]\n`;
          exercises += `   c) [option]\n`;
          exercises += `   ${level.includes('beginner') ? '' : 'd) [option]\n'}\n`;
        }
      }

      exercises += `\n`;
    }

    return exercises;
  }

  function generateAnswerKey(data) {
    let answerKey = '';
    const length = data.length;
    const numExercises = length === 'short' ? 2 : length === 'medium' ? 3 : 4;

    answerKey += `*Answer key for practice exercises*\n\n`;

    for (let i = 1; i <= numExercises; i++) {
      answerKey += `**Exercise ${i}:**\n`;
      answerKey += `1. [answer] 2. [answer] 3. [answer] 4. [answer] 5. [answer]\n\n`;
    }

    answerKey += `> **Note for Teachers:** Review answers with students and encourage them to explain their choices.\n`;

    return answerKey;
  }

  function generateExtension(data) {
    const topic = data.topic;
    const level = data.level.toLowerCase();
    const skills = data.skills;
    const goals = data.goals;

    let extension = '';

    extension += `### 📚 Additional Practice\n\n`;

    if (level.includes('beginner')) {
      extension += `1. **Daily Practice:** Review today's vocabulary for 10 minutes\n`;
      extension += `2. **Notebook Work:** Write 5 new sentences using today's topic\n`;
      extension += `3. **Listening:** Find a simple video or song about ${topic}\n`;
    } else {
      extension += `1. **Extended Reading:** Find an article or short story about ${topic}\n`;
      extension += `2. **Writing Journal:** Write a reflection on today's lesson (150+ words)\n`;
      extension += `3. **Real-world Application:** Use ${topic} in a real conversation this week\n`;
      extension += `4. **Research Task:** Investigate [related topic] and prepare to share\n`;
    }

    extension += `\n### 🎯 For Next Lesson\n\n`;
    extension += `- Review today's exercises\n`;
    extension += `- Prepare questions about any difficulties\n`;
    if (skills) {
      extension += `- Focus on improving: ${skills}\n`;
    }
    if (goals) {
      extension += `- Continue working towards: ${goals}\n`;
    }

    extension += `\n### 📱 Recommended Resources\n\n`;
    extension += `- Online dictionaries and grammar checkers\n`;
    extension += `- Language learning apps for daily practice\n`;
    extension += `- YouTube channels for ${data.language} learners\n`;
    extension += `- Conversation exchange platforms\n`;

    return extension;
  }

  // Helper functions for generating specific content

  function generateVocabularySet(topic, level, language) {
    return {
      core: [
        { word: '[word 1]', pos: 'noun', definition: '[definition]', example: '[example sentence]' },
        { word: '[word 2]', pos: 'verb', definition: '[definition]', example: '[example sentence]' },
        { word: '[word 3]', pos: 'adjective', definition: '[definition]', example: '[example sentence]' },
        { word: '[word 4]', pos: 'adverb', definition: '[definition]', example: '[example sentence]' },
        { word: '[word 5]', pos: 'phrase', definition: '[definition]', example: '[example sentence]' }
      ],
      extended: [
        { word: '[word 6]', pos: 'noun', definition: '[definition]', example: '[example sentence]' },
        { word: '[word 7]', pos: 'verb', definition: '[definition]', example: '[example sentence]' },
        { word: '[word 8]', pos: 'adjective', definition: '[definition]', example: '[example sentence]' }
      ]
    };
  }

  function generateReadingText(topic, level, language) {
    const wordCount = level.includes('beginner') ? '100-150' : level.includes('intermediate') ? '200-300' : '350-500';

    let text = `> **Reading passage (approximately ${wordCount} words)**\n\n`;
    text += `[This section would contain a ${level}-appropriate reading text about ${topic}. `;
    text += `The text should use vocabulary and grammar structures suitable for the student's proficiency level, `;
    text += `with clear paragraphs, engaging content, and contextual clues to support comprehension.]\n\n`;
    text += `**Paragraph 1:** [Introduction to the topic]\n\n`;
    text += `**Paragraph 2:** [Main information/details]\n\n`;

    if (!level.includes('beginner')) {
      text += `**Paragraph 3:** [Additional details/examples]\n\n`;
    }

    if (level.includes('advanced')) {
      text += `**Paragraph 4:** [Conclusion/implications]\n\n`;
    }

    return text;
  }

  function generateConversationPhrases(topic, level, language) {
    let phrases = '';

    if (level.includes('beginner')) {
      phrases += `**Starting a conversation:**\n`;
      phrases += `- Hello! / Hi!\n`;
      phrases += `- How are you?\n`;
      phrases += `- Nice to meet you.\n\n`;
      phrases += `**Talking about ${topic}:**\n`;
      phrases += `- I like...\n`;
      phrases += `- Do you...?\n`;
      phrases += `- What about...?\n\n`;
    } else {
      phrases += `**Opening:**\n`;
      phrases += `- Have you heard about...?\n`;
      phrases += `- I'd like to discuss...\n`;
      phrases += `- What's your opinion on...?\n\n`;
      phrases += `**Expressing opinions:**\n`;
      phrases += `- In my opinion...\n`;
      phrases += `- I believe that...\n`;
      phrases += `- From my perspective...\n\n`;
      phrases += `**Agreeing/Disagreeing:**\n`;
      phrases += `- I completely agree...\n`;
      phrases += `- That's a good point, but...\n`;
      phrases += `- I see it differently...\n\n`;
    }

    return phrases;
  }

  function generateDialogue(topic, level, language) {
    let dialogue = '```\n';

    if (level.includes('beginner')) {
      dialogue += `Person A: Hello! How are you?\n`;
      dialogue += `Person B: I'm fine, thank you. And you?\n`;
      dialogue += `Person A: I'm good! Do you like [topic]?\n`;
      dialogue += `Person B: Yes, I do. It's very interesting.\n`;
      dialogue += `Person A: Me too! What is your favorite...?\n`;
      dialogue += `Person B: I like... What about you?\n`;
      dialogue += `Person A: I prefer...\n`;
    } else {
      dialogue += `Person A: Have you had a chance to explore ${topic} recently?\n`;
      dialogue += `Person B: Actually, yes. I've been quite interested in it lately.\n`;
      dialogue += `Person A: That's great! What aspects do you find most fascinating?\n`;
      dialogue += `Person B: Well, I particularly enjoy... What about you?\n`;
      dialogue += `Person A: I have a different perspective. I think...\n`;
      dialogue += `Person B: That's an interesting point. Could you elaborate?\n`;
      dialogue += `Person A: Of course. In my experience...\n`;
    }

    dialogue += '```\n';
    return dialogue;
  }

  function generateWritingModel(topic, level, language) {
    let model = '';

    if (level.includes('beginner')) {
      model += `**Example (Simple Paragraph):**\n\n`;
      model += `> I like ${topic}. It is very interesting. [Add 3-4 more simple sentences]. `;
      model += `I think ${topic} is important because [reason]. I enjoy [activity related to topic].\n`;
    } else {
      model += `**Example (${level.includes('intermediate') ? 'Paragraph' : 'Essay'}):**\n\n`;
      model += `> **Introduction:** ${topic} is an important aspect of [context]. `;
      model += `This ${level.includes('intermediate') ? 'paragraph' : 'essay'} will explore...\n\n`;
      model += `> **Body:** [Detailed discussion with examples and explanations]\n\n`;
      model += `> **Conclusion:** In conclusion, ${topic} [summary of main points].\n`;
    }

    return model;
  }

  function getLengthDescription(length) {
    const map = {
      'short': '15-20 minutes',
      'medium': '30-45 minutes',
      'long': '60+ minutes'
    };
    return map[length] || length;
  }

  function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  function displayLesson(lesson) {
    const formDiv = document.querySelector('.generator-form');
    const outputDiv = document.getElementById('lessonOutput');
    const contentDiv = document.getElementById('lessonContent');

    // Convert Markdown to HTML
    const htmlContent = markdownToHtml(lesson);
    contentDiv.innerHTML = htmlContent;

    // Hide form and show output
    formDiv.style.display = 'none';
    outputDiv.style.display = 'block';

    // Scroll to top of lesson
    outputDiv.scrollIntoView({ behavior: 'smooth' });

    // Store lesson for download
    window.currentLesson = lesson;
  }

  function markdownToHtml(markdown) {
    let html = markdown;

    // Headers
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

    // Bold
    html = html.replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>');

    // Italic
    html = html.replace(/\*(.*?)\*/gim, '<em>$1</em>');

    // Links
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/gim, '<a href="$2">$1</a>');

    // Line breaks
    html = html.replace(/\n\n/gim, '</p><p>');
    html = '<p>' + html + '</p>';

    // Lists
    html = html.replace(/<p>- (.*?)<\/p>/gim, '<ul><li>$1</li></ul>');
    html = html.replace(/<\/ul><ul>/gim, '');

    html = html.replace(/<p>\d+\. (.*?)<\/p>/gim, '<ol><li>$1</li></ol>');
    html = html.replace(/<\/ol><ol>/gim, '');

    // Blockquotes
    html = html.replace(/<p>&gt; (.*?)<\/p>/gim, '<blockquote>$1</blockquote>');

    // Code blocks
    html = html.replace(/```([\s\S]*?)```/gim, '<pre><code>$1</code></pre>');

    // Tables (basic support)
    html = html.replace(/\|(.*?)\|/gim, function(match) {
      const cells = match.split('|').filter(cell => cell.trim());
      return '<tr>' + cells.map(cell => '<td>' + cell.trim() + '</td>').join('') + '</tr>';
    });
    html = html.replace(/(<tr>.*?<\/tr>)+/gim, '<table>$&</table>');

    // Horizontal rules
    html = html.replace(/^---$/gim, '<hr>');

    return html;
  }

  function copyToClipboard() {
    const lesson = window.currentLesson;

    navigator.clipboard.writeText(lesson).then(function() {
      showNotification('Lesson copied to clipboard!', 'success');
    }, function(err) {
      showNotification('Failed to copy lesson', 'error');
    });
  }

  function downloadMarkdown() {
    const lesson = window.currentLesson;
    const blob = new Blob([lesson], { type: 'text/markdown' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'esl-lesson-' + Date.now() + '.md';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);

    showNotification('Lesson downloaded!', 'success');
  }

  function printLesson() {
    window.print();
  }

  function createNewLesson() {
    const formDiv = document.querySelector('.generator-form');
    const outputDiv = document.getElementById('lessonOutput');

    outputDiv.style.display = 'none';
    formDiv.style.display = 'block';

    // Scroll to form
    formDiv.scrollIntoView({ behavior: 'smooth' });
  }

  function resetForm() {
    document.getElementById('lessonForm').reset();
    showNotification('Form reset', 'info');
  }

  function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 15px 25px;
      background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
      color: white;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      z-index: 10000;
      animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

})();
