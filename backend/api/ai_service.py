from google import genai
from django.conf import settings


def analyze_resume(resume_text, job_description):
    client = genai.Client(api_key=settings.GEMINI_API_KEY)

    prompt = f"""
You are an AI resume analyzer.

Analyze the following resume against the given job description.

RESUME:
{resume_text}

JOB DESCRIPTION:
{job_description}

Return the analysis in this exact JSON structure:

{{
    "match_score": 0,
    "matched_skills": [],
    "missing_skills": [],
    "strengths": [],
    "weaknesses": [],
    "suggestions": []
}}

Rules:
- match_score must be a number from 0 to 100.
- matched_skills should contain skills present in both the resume and job description.
- missing_skills should contain important skills from the job description that are missing from the resume.
- strengths should contain specific strengths from the resume.
- weaknesses should contain specific areas that could be improved.
- suggestions should contain practical recommendations to improve the resume for this job.
- Return only valid JSON.
"""

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt
    )

    return response.text


def calculate_ats_score(resume_text, job_description):
    client = genai.Client(api_key=settings.GEMINI_API_KEY)

    prompt = f"""
You are an ATS (Applicant Tracking System) resume evaluator.

Compare the resume against the job description.

RESUME:
{resume_text}

JOB DESCRIPTION:
{job_description}

Calculate an ATS compatibility score from 0 to 100.

Consider:
- Relevant keywords
- Technical skills
- Job-specific requirements
- Experience and project relevance
- Education relevance
- Overall alignment with the job description

Return ONLY valid JSON in this exact format:

{{
    "ats_score": 0,
    "matched_keywords": [],
    "missing_keywords": [],
    "recommendations": []
}}

Rules:
- ats_score must be a number from 0 to 100.
- matched_keywords should contain important job-description keywords found in the resume.
- missing_keywords should contain important keywords absent from the resume.
- recommendations should contain practical suggestions to improve ATS compatibility.
- Return only valid JSON.
"""

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt
    )

    return response.text