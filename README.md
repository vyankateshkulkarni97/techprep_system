# TechPrep – responsive interview preparation website

## 1. Current version
This starter project is a static, responsive multi-page website built with HTML, CSS and JavaScript.
It includes:
- Home page with category cards and search
- Six category landing pages
- Individual technology pages for every listed technology
- Study-plan outline, starter interview questions and practice checklist
- Shared responsive navigation and styling

## 2. Folder structure
- `index.html` – home page
- `assets/css/main.css` – shared design system and responsive layout
- `assets/js/main.js` – mobile navigation and search
- `pages/<category>/index.html` – category landing pages
- `pages/<category>/<technology>/index.html` – technology learning pages
- Each category and technology folder has a `style.css` file for future local overrides

## 3. Run locally
From this folder:
```bash
python3 -m http.server 8000
```
Open http://localhost:8000

For phone/tablet testing on the same Wi-Fi, open `http://YOUR_COMPUTER_IP:8000` on the device.
Do not expose the development server directly to the public internet.

## 4. Recommended next phase: Django REST Framework backend
Keep this frontend as the presentation layer and build a separate backend:
```text
techprep/
  frontend/                 # this HTML/CSS/JS project
  backend/
    manage.py
    config/
    apps/
      accounts/
      technologies/
      questions/
      quizzes/
      progress/
```
Suggested models:
- TechnologyCategory: name, slug, description
- Technology: category, name, slug, description, display_order
- Topic: technology, title, content, difficulty, display_order
- InterviewQuestion: technology, topic, question, answer, difficulty, question_type
- Quiz, QuizQuestion, QuizAttempt
- UserProgress: user, topic, status, score, updated_at

Suggested API endpoints:
- `GET /api/categories/`
- `GET /api/technologies/`
- `GET /api/technologies/<slug>/`
- `GET /api/questions/?technology=python&difficulty=beginner`
- `GET /api/topics/?technology=python`
- `POST /api/quiz-attempts/`
- `GET /api/me/progress/`

Build order:
1. Create Django project and install Django REST Framework.
2. Create the apps and database models.
3. Register models in Django admin.
4. Add serializers, viewsets and URL routes.
5. Add authentication and permissions.
6. Replace static question outlines with API data using JavaScript `fetch`.
7. Add quizzes, saved questions and progress tracking.
8. Deploy frontend and backend behind HTTPS.

The question prompts in this starter are templates, not a complete verified question bank. Add reviewed answers and examples before publishing as a learning resource.
