import os
from datetime import datetime, timedelta
from database import SessionLocal, engine, Base
import models

Base.metadata.create_all(bind=engine)

def seed_data():
    db = SessionLocal()
    if db.query(models.Opportunity).count() > 0:
        print("Database already seeded.")
        return

    tech_stacks = [
        ["Python", "FastAPI", "React", "Docker"],
        ["Java", "Spring Boot", "SQL"],
        ["JavaScript", "Node.js", "Express", "MongoDB"],
        ["TypeScript", "Next.js", "Tailwind CSS"],
        ["Go", "Kubernetes", "AWS"],
        ["Python", "TensorFlow", "PyTorch", "Machine Learning"],
        ["C++", "Algorithms", "Data Structures"],
        ["SQL", "Tableau", "Data Analysis", "Python"]
    ]
    
    roles = ["Software Engineer", "Frontend Developer", "Backend Developer", "Data Scientist", "Machine Learning Engineer", "DevOps Engineer", "Full Stack Developer", "Data Analyst"]
    companies = ["Google", "Microsoft", "Amazon", "Meta", "Apple", "Netflix", "Spotify", "Stripe", "Airbnb", "Uber", "Lyft", "Twitter", "Snap", "ByteDance", "Atlassian", "Adobe", "Salesforce"]
    
    for i in range(50):
        role_idx = i % len(roles)
        stack = tech_stacks[role_idx % len(tech_stacks)]
        company = companies[i % len(companies)]
        type_ = "internship" if i % 3 == 0 else ("job" if i % 3 == 1 else "fellowship")
        
        opp = models.Opportunity(
            title=roles[role_idx],
            organization=company,
            opportunity_type=type_,
            location="San Francisco, CA" if i % 2 == 0 else "New York, NY",
            mode="hybrid" if i % 2 == 0 else "remote",
            deadline=datetime.now() + timedelta(days=30 + i),
            required_skills=stack,
            preferred_skills=["Git", "Agile", "Communication"],
            eligibility="Current students or recent graduates",
            description=f"Join {company} as a {roles[role_idx]} and help us build the future. You will work with {', '.join(stack)} to deliver high-impact solutions. This is an incredible opportunity to grow.",
            application_link=f"https://careers.{company.lower()}.com",
            stipend="$8,000/month" if type_ == "internship" else ("$120,000/year" if type_ == "job" else "$5,000 grant"),
            tags=[roles[role_idx].lower(), type_],
            source="internal"
        )
        db.add(opp)
    
    db.commit()
    print("Seeded 50 opportunities.")

if __name__ == "__main__":
    seed_data()
