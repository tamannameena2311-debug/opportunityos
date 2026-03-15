from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from .. import models, schemas

router = APIRouter()

@router.post("/", response_model=schemas.OpportunityResponse)
def create_opportunity(opportunity: schemas.OpportunityCreate, db: Session = Depends(get_db)):
    # Simple deduplication check based on title and organization
    existing = db.query(models.Opportunity).filter(
        models.Opportunity.title == opportunity.title,
        models.Opportunity.organization == opportunity.organization
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Opportunity already exists (possible duplicate)")

    db_opp = models.Opportunity(**opportunity.model_dump())
    db.add(db_opp)
    db.commit()
    db.refresh(db_opp)
    return db_opp

@router.get("/", response_model=List[schemas.OpportunityResponse])
def list_opportunities(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return db.query(models.Opportunity).offset(skip).limit(limit).all()

@router.get("/{opportunity_id}", response_model=schemas.OpportunityResponse)
def get_opportunity(opportunity_id: int, db: Session = Depends(get_db)):
    db_opp = db.query(models.Opportunity).filter(models.Opportunity.id == opportunity_id).first()
    if db_opp is None:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    return db_opp
