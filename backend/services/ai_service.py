import os
import json
from openai import OpenAI

client = None
if os.getenv("OPENAI_API_KEY"):
    try:
        client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    except Exception:
        pass

def generate_ai_explanation(student, opportunity, match_data):
    if client:
        try:
            prompt = f"""
            You are an AI career coach for students.
            Student Profile:
            - Name: {student.name}
            - College: {student.college}
            - Skills: {student.skills}
            - Projects/Exp: {student.projects} {student.experience}
            
            Opportunity:
            - Title: {opportunity.title}
            - Company: {opportunity.organization}
            - Required: {opportunity.required_skills}
            - Description: {opportunity.description}
            
            Match Score: {match_data['score']}
            Matched Skills: {match_data['matched_skills']}
            Missing Skills: {match_data['missing_skills']}
            
            Generate a JSON response with:
            1. "explanation": A 2-3 sentence summary of why this fits and what the main gap is.
            2. "suggested_actions": A list of 3-4 string steps the student should take to improve their chances (e.g., "Build a demo", "Improve README").
            3. "outreach_draft": A short, professional draft message they can use for outreach/referrals.
            """
            
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}],
                response_format={ "type": "json_object" }
            )
            
            result = json.loads(response.choices[0].message.content)
            
            explanation_text = result.get("explanation", "")
            if result.get("outreach_draft"):
                explanation_text += f"\n\n### Outreach Draft:\n{result.get('outreach_draft')}"
                
            return {
                "explanation": explanation_text,
                "suggested_actions": result.get("suggested_actions", [])
            }
        except Exception as e:
            print("OpenAI Generation Error:", e)
            pass
            
    # Mock Fallback
    missing_str = ", ".join(match_data["missing_skills"]) if match_data["missing_skills"] else "none"
    matched_subset = ", ".join(match_data['matched_skills'][:3]) if match_data['matched_skills'] else "the required skills"
    explanation = f"This is a strong fit because your skills match well. The main gap is: {missing_str}. Before applying, focus on building a project that demonstrates these missing skills."
    outreach_draft = f"Hi, I'm {student.name} from {student.college}. I came across the {opportunity.title} role at {opportunity.organization} and found it aligned with my background in {matched_subset}. I would love to connect!"
    
    explanation += f"\n\n### Outreach Draft:\n{outreach_draft}"
    
    suggested_actions = [
        "Improve your project README",
        f"Learn the basics of {match_data['missing_skills'][0] if match_data['missing_skills'] else 'the required domain'}",
        "Add a live deployment link to your portfolio",
        "Send the outreach message on LinkedIn"
    ]
    
    return {
        "explanation": explanation,
        "suggested_actions": suggested_actions
    }
