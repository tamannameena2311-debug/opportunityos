from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class StudentBase(BaseModel):
    name: str
    email: str
    college: str
    degree: str
    branch: str
    graduation_year: int
    skills: List[str] = []
    interests: List[str] = []
    preferred_roles: List[str] = []
    preferred_opportunity_types: List[str] = []
    preferred_location: str = ""
    projects: str = ""
    experience: str = ""
    resume_text: str = ""

class StudentCreate(StudentBase):
    pass

class StudentUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    college: Optional[str] = None
    degree: Optional[str] = None
    branch: Optional[str] = None
    graduation_year: Optional[int] = None
    skills: Optional[List[str]] = None
    interests: Optional[List[str]] = None
    preferred_roles: Optional[List[str]] = None
    preferred_opportunity_types: Optional[List[str]] = None
    preferred_location: Optional[str] = None
    projects: Optional[str] = None
    experience: Optional[str] = None
    resume_text: Optional[str] = None

class StudentResponse(StudentBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True

class OpportunityBase(BaseModel):
    title: str
    organization: str
    opportunity_type: str
    location: str = ""
    mode: str = ""
    deadline: Optional[datetime] = None
    required_skills: List[str] = []
    preferred_skills: List[str] = []
    eligibility: str = ""
    description: str = ""
    application_link: str = ""
    stipend: str = ""
    tags: List[str] = []
    source: str = ""

class OpportunityCreate(OpportunityBase):
    pass

class OpportunityResponse(OpportunityBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True

class RecommendationResponse(BaseModel):
    id: int
    student_id: int
    opportunity_id: int
    match_score: float
    matched_skills: List[str] = []
    missing_skills: List[str] = []
    explanation: str = ""
    suggested_actions: List[str] = []
    generated_at: datetime
    opportunity: Optional[OpportunityResponse] = None
    
    class Config:
        from_attributes = True

class ApplicationBase(BaseModel):
    student_id: int
    opportunity_id: int
    status: str
    notes: str = ""
    reminder_date: Optional[datetime] = None
    applied_at: Optional[datetime] = None

class ApplicationCreate(ApplicationBase):
    pass

class ApplicationUpdate(BaseModel):
    status: Optional[str] = None
    notes: Optional[str] = None
    reminder_date: Optional[datetime] = None
    applied_at: Optional[datetime] = None

class ApplicationResponse(ApplicationBase):
    id: int
    updated_at: datetime
    opportunity: Optional[OpportunityResponse] = None
    class Config:
        from_attributes = True
