---
layout: page
icon: fas fa-graduation-cap
order: 2
title: ESL Lesson Generator
---

<div id="lesson-generator-app">
  <div class="generator-intro">
    <h2>ESL & Portuguese Lesson Generator</h2>
    <p>Create personalized language lessons tailored to your students' needs. Fill out the form below to generate a comprehensive lesson plan.</p>
  </div>

  <div class="generator-form">
    <form id="lessonForm">
      <div class="form-section">
        <h3>Basic Information</h3>

        <div class="form-group">
          <label for="language">Target Language *</label>
          <select id="language" required>
            <option value="">Select a language...</option>
            <option value="English">English</option>
            <option value="Portuguese">Portuguese (Português)</option>
            <option value="Spanish">Spanish (Español)</option>
          </select>
        </div>

        <div class="form-group">
          <label for="level">Student Proficiency Level *</label>
          <select id="level" required>
            <option value="">Select level...</option>
            <option value="absolute beginner">Absolute Beginner (A0)</option>
            <option value="beginner">Beginner (A1)</option>
            <option value="elementary">Elementary (A2)</option>
            <option value="pre-intermediate">Pre-Intermediate (B1)</option>
            <option value="intermediate">Intermediate (B2)</option>
            <option value="upper-intermediate">Upper-Intermediate (C1)</option>
            <option value="advanced">Advanced (C2)</option>
          </select>
        </div>

        <div class="form-group">
          <label for="topic">Lesson Topic *</label>
          <input type="text" id="topic" placeholder="e.g., Past Tense, Restaurant Vocabulary, Business Emails" required>
        </div>
      </div>

      <div class="form-section">
        <h3>Lesson Configuration</h3>

        <div class="form-group">
          <label for="style">Lesson Style / Approach *</label>
          <select id="style" required>
            <option value="">Select style...</option>
            <option value="grammar-focused">Grammar-Focused</option>
            <option value="vocabulary-building">Vocabulary Building</option>
            <option value="reading comprehension">Reading Comprehension</option>
            <option value="conversation practice">Conversation Practice</option>
            <option value="listening comprehension">Listening Comprehension</option>
            <option value="writing practice">Writing Practice</option>
            <option value="mixed approach">Mixed Approach</option>
          </select>
        </div>

        <div class="form-group">
          <label for="length">Desired Lesson Length *</label>
          <select id="length" required>
            <option value="">Select length...</option>
            <option value="short">Short (15-20 minutes)</option>
            <option value="medium">Medium (30-45 minutes)</option>
            <option value="long">Long (60+ minutes)</option>
          </select>
        </div>

        <div class="form-group">
          <label for="content_format">Content Format *</label>
          <select id="content_format" required>
            <option value="">Select format...</option>
            <option value="explanation and examples">Explanation & Examples</option>
            <option value="dialogue">Dialogue</option>
            <option value="reading text">Reading Text</option>
            <option value="exercises">Exercises</option>
            <option value="quiz">Quiz</option>
            <option value="writing prompts">Writing Prompts</option>
            <option value="mixed">Mixed (All of the above)</option>
          </select>
        </div>

        <div class="form-group">
          <label for="tone">Tone / Teaching Style *</label>
          <select id="tone" required>
            <option value="">Select tone...</option>
            <option value="simple and clear">Simple & Clear</option>
            <option value="friendly and encouraging">Friendly & Encouraging</option>
            <option value="academic">Academic</option>
            <option value="fun and playful">Fun & Playful</option>
            <option value="professional">Professional</option>
          </select>
        </div>
      </div>

      <div class="form-section">
        <h3>Optional Details</h3>

        <div class="form-group">
          <label for="age_group">Age Group</label>
          <select id="age_group">
            <option value="">Not specified</option>
            <option value="children (6-12)">Children (6-12)</option>
            <option value="teenagers (13-17)">Teenagers (13-17)</option>
            <option value="young adults (18-25)">Young Adults (18-25)</option>
            <option value="adults (26-59)">Adults (26-59)</option>
            <option value="seniors (60+)">Seniors (60+)</option>
          </select>
        </div>

        <div class="form-group">
          <label for="skills">Target Skills (comma-separated)</label>
          <input type="text" id="skills" placeholder="e.g., reading, writing, speaking, listening, pronunciation">
        </div>

        <div class="form-group">
          <label for="goals">Learning Goals</label>
          <input type="text" id="goals" placeholder="e.g., test prep, business communication, conversation fluency">
        </div>

        <div class="form-group">
          <label for="time_available">Time Available for Study</label>
          <input type="text" id="time_available" placeholder="e.g., 30 minutes daily, weekends only">
        </div>

        <div class="form-group">
          <label for="notes">Additional Notes</label>
          <textarea id="notes" rows="4" placeholder="e.g., struggles with verbs, needs more vocabulary, avoids slang, business-focused"></textarea>
        </div>
      </div>

      <div class="form-actions">
        <button type="submit" class="btn-generate">
          <i class="fas fa-magic"></i> Generate Lesson
        </button>
        <button type="button" id="resetBtn" class="btn-reset">
          <i class="fas fa-redo"></i> Reset Form
        </button>
      </div>
    </form>
  </div>

  <div id="lessonOutput" class="lesson-output" style="display: none;">
    <div class="output-header">
      <h2>Generated Lesson</h2>
      <div class="output-actions">
        <button id="copyBtn" class="btn-action">
          <i class="fas fa-copy"></i> Copy to Clipboard
        </button>
        <button id="downloadBtn" class="btn-action">
          <i class="fas fa-download"></i> Download as Markdown
        </button>
        <button id="printBtn" class="btn-action">
          <i class="fas fa-print"></i> Print
        </button>
        <button id="newLessonBtn" class="btn-action btn-primary">
          <i class="fas fa-plus"></i> Create New Lesson
        </button>
      </div>
    </div>
    <div id="lessonContent" class="lesson-content"></div>
  </div>
</div>

<link rel="stylesheet" href="{{ '/assets/css/lesson-generator.css' | relative_url }}">
<script src="{{ '/assets/js/lesson-generator.js' | relative_url }}"></script>
