from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from .. import models, schemas
from ..services.matching_service import compute_match_score
from ..services.ai_service import generate_ai_explanation

router = APIRouter()

@router.get("/{student_id}", response_model=List[schemas.RecommendationResponse])
def get_recommendations(student_id: int, db: Session = Depends(get_db)):
    student = db.query(models.Student).filter(models.Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")

    opportunities = db.query(models.Opportunity).all()
    
    recommendations = []
    for opp in opportunities:
        existing_rec = db.query(models.Recommendation).filter(
            models.Recommendation.student_id == student_id,
            models.Recommendation.opportunity_id == opp.id
        ).first()

        if not existing_rec:
            match_data = compute_match_score(student, opp)
            ai_data = generate_ai_explanation(student, opp, match_data)
            
            new_rec = models.Recommendation(
                student_id=student_id,
                opportunity_id=opp.id,
                match_score=match_data["score"],
                matched_skills=match_data["matched_skills"],
                missing_skills=match_data["missing_skills"],
                explanation=ai_data["explanation"],
                suggested_actions=ai_data["suggested_actions"]
            )
            db.add(new_rec)
            db.commit()
            db.refresh(new_rec)
            recommendations.append(new_rec)
        else:
            recommendations.append(existing_rec)

    recommendations.sort(key=lambda x: x.match_score, reverse=True)
    
    for rec in recommendations:
        rec.opportunity = db.query(models.Opportunity).filter(models.Opportunity.id == rec.opportunity_id).first()

    return recommendations

@router.get("/{student_id}/opportunities/{opportunity_id}/analysis", response_model=schemas.RecommendationResponse)
def get_opportunity_analysis(student_id: int, opportunity_id: int, db: Session = Depends(get_db)):
    rec = db.query(models.Recommendation).filter(
        models.Recommendation.student_id == student_id,
        models.Recommendation.opportunity_id == opportunity_id
    ).first()
    
    if not rec:
        raise HTTPException(status_code=404, detail="Recommendation not found. Generate recommendations first.")
        
    opp = db.query(models.Opportunity).filter(models.Opportunity.id == opportunity_id).first()
    rec.opportunity = opp
    return rec
