from sqlalchemy import Column, Integer, String, Text, Float, DateTime, ForeignKey, JSON
from sqlalchemy.sql import func
from .database import Base

class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    college = Column(String)
    degree = Column(String)
    branch = Column(String)
    graduation_year = Column(Integer)
    skills = Column(JSON) # List of strings
    interests = Column(JSON) # List of strings
    preferred_roles = Column(JSON) # List of strings
    preferred_opportunity_types = Column(JSON) # List of strings
    preferred_location = Column(String)
    projects = Column(Text)
    experience = Column(Text)
    resume_text = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Opportunity(Base):
    __tablename__ = "opportunities"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    organization = Column(String, index=True)
    opportunity_type = Column(String, index=True) # internship, job, etc.
    location = Column(String)
    mode = Column(String) # remote, onsite, hybrid
    deadline = Column(DateTime, nullable=True)
    required_skills = Column(JSON)
    preferred_skills = Column(JSON)
    eligibility = Column(Text)
    description = Column(Text)
    application_link = Column(String)
    stipend = Column(String)
    tags = Column(JSON)
    source = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Recommendation(Base):
    __tablename__ = "recommendations"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    opportunity_id = Column(Integer, ForeignKey("opportunities.id"))
    match_score = Column(Float)
    matched_skills = Column(JSON)
    missing_skills = Column(JSON)
    explanation = Column(Text)
    suggested_actions = Column(JSON)
    generated_at = Column(DateTime(timezone=True), server_default=func.now())

class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    opportunity_id = Column(Integer, ForeignKey("opportunities.id"))
    status = Column(String) # saved, planning to apply, applied, etc.
    notes = Column(Text)
    reminder_date = Column(DateTime, nullable=True)
    applied_at = Column(DateTime, nullable=True)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
