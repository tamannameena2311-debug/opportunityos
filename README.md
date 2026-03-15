# OpportunityOS — AI-Native Opportunity Engine

An AI-native talent and opportunity intelligence platform that helps students move from scattered information to personalized action. 
OpportunityOS acts as a personal career copilot, matching students with internships, fellowships, and jobs while providing deep gap analysis and outreach generation.

## 🚀 Features

- **Smart Matching System:** Evaluates student skills, domains, and preferences to assign a 0-100% fit score for opportunities.
- **AI Gap Analysis:** Analyzes the gap between a student's profile and job requirements, giving actionable next steps.
- **Outreach Copilot:** Automatically drafts personalized referral messages.
- **Application Tracker:** Kanban-style tracking for saved and active applications.
- **Dashboard:** Real-time analytics on platform impact and personal progress.

## 🛠 Tech Stack

- **Frontend:** Next.js (App Router), React, Tailwind CSS, Framer Motion, Lucide React
- **Backend:** Python, FastAPI, SQLAlchemy
- **Database:** PostgreSQL (via Docker Compose)
- **AI Layer:** OpenAI GPT-3.5/4 integration (with a fallback NLP logic if no API key is provided)

## 📦 Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/tamannameena2311-debug/opportunityos.git
   cd opportunityos
   ```

2. **Add environment variables (Optional but recommended):**
   Create a `.env` file in the `backend/` directory:
   ```env
   OPENAI_API_KEY=your_openai_key_here
   DATABASE_URL=postgresql://postgres:postgres@db:5432/opportunityos
   ```

3. **Run the application using Docker Compose:**
   ```bash
   docker-compose up --build
   ```
   *The database, backend API, and frontend will start automatically.*

4. **Seed the Database:**
   To populate the system with 50 realistic sample opportunities, run:
   ```bash
   docker-compose exec backend python seed.py
   ```

5. **Open the Application:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📡 Core API Endpoints

- `GET /api/opportunities/` - List opportunities
- `POST /api/students/` - Create a student profile
- `GET /api/recommendations/{student_id}` - Get personalized matches
- `GET /api/recommendations/{student_id}/opportunities/{opportunity_id}/analysis` - Get AI gap analysis
- `GET /api/dashboard/{student_id}` - Get dashboard stats

## 🔮 Future Scope

- Automatic scraping from LinkedIn & company career pages.
- Vector search with embeddings and `pgvector`.
- WhatsApp/Email ingestion for new opportunities.
- Mentor feedback loop.
