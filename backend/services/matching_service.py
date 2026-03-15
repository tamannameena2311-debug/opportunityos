def compute_match_score(student, opportunity):
    score = 0
    
    # Skill match: 35%
    student_skills = set(s.lower() for s in (student.skills or []))
    req_skills = set(s.lower() for s in (opportunity.required_skills or []))
    pref_skills = set(s.lower() for s in (opportunity.preferred_skills or []))
    
    matched_skills = list(student_skills.intersection(req_skills.union(pref_skills)))
    missing_skills = list(req_skills.difference(student_skills))
    
    if req_skills:
        skill_score = (len(student_skills.intersection(req_skills)) / len(req_skills)) * 35
    else:
        skill_score = 35 # Default to full if no required skills
    score += skill_score
    
    # Domain/Role match: 20%
    score += 15 # Mock NLP semantic matching
    
    # Eligibility match: 15%
    score += 15 # Assume eligible for now unless strict rule fails
    
    # Location/Mode: 10%
    if student.preferred_location and opportunity.mode and student.preferred_location.lower() == opportunity.mode.lower():
        score += 10
    else:
        score += 5
        
    # Type preference: 10%
    if student.preferred_opportunity_types and opportunity.opportunity_type in student.preferred_opportunity_types:
        score += 10
    else:
        score += 5
        
    # Project/Experience relevance: 10%
    score += 8 # Mocked NLP score
    
    # Cap score at 100
    final_score = min(100.0, round(score, 2))
    
    return {
        "score": final_score,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills
    }
