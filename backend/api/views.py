from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Resume
from .resume_parser import extract_resume_text
from .ai_service import analyze_resume, calculate_ats_score


@api_view(["POST"])
def upload_resume(request):
    resume_file = request.FILES.get("file")
    job_description = request.data.get("job_description", "")

    if not resume_file:
        return Response(
            {"error": "No resume file provided."},
            status=status.HTTP_400_BAD_REQUEST
        )

    resume = Resume.objects.create(
        file=resume_file,
        job_description=job_description
    )

    file_path = resume.file.path

    extracted_text = extract_resume_text(file_path)

    resume.extracted_text = extracted_text
    resume.save()

    return Response(
        {
            "message": "Resume uploaded and processed successfully!",
            "resume_id": resume.id,
            "file_name": resume.file.name,
            "extracted_text": extracted_text,
            "job_description": resume.job_description
        },
        status=status.HTTP_201_CREATED
    )


@api_view(["GET"])
def get_resume(request, resume_id):
    try:
        resume = Resume.objects.get(id=resume_id)

        return Response({
            "resume_id": resume.id,
            "file_name": resume.file.name,
            "extracted_text": resume.extracted_text,
            "job_description": resume.job_description,
            "uploaded_at": resume.uploaded_at
        })

    except Resume.DoesNotExist:
        return Response(
            {"error": "Resume not found."},
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(["POST"])
def analyze_resume_api(request, resume_id):
    try:
        resume = Resume.objects.get(id=resume_id)

        if not resume.extracted_text:
            return Response(
                {"error": "Resume text has not been extracted."},
                status=status.HTTP_400_BAD_REQUEST
            )

        result = analyze_resume(
            resume.extracted_text,
            resume.job_description
        )
        resume.analysis_result = result
        resume.save()
        return Response({
            "resume_id": resume.id,
            "analysis": result
        })

    except Resume.DoesNotExist:
        return Response(
            {"error": "Resume not found."},
            status=status.HTTP_404_NOT_FOUND
        )

    except Exception as e:
        return Response(
            {"error": str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(["POST"])
def ats_score_api(request, resume_id):
    try:
        resume = Resume.objects.get(id=resume_id)

        if not resume.extracted_text:
            return Response(
                {"error": "Resume text has not been extracted."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not resume.job_description:
            return Response(
                {"error": "Job description is missing."},
                status=status.HTTP_400_BAD_REQUEST
            )

        result = calculate_ats_score(
            resume.extracted_text,
            resume.job_description
        )
        resume.ats_result = result
        resume.save()
        return Response({
            "resume_id": resume.id,
            "ats_analysis": result
        })

    except Resume.DoesNotExist:
        return Response(
            {"error": "Resume not found."},
            status=status.HTTP_404_NOT_FOUND
        )

    except Exception as e:
        return Response(
            {"error": str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
    
@api_view(["GET"])
def resume_history(request):
    resumes = Resume.objects.all().order_by("-uploaded_at")

    history = []

    for resume in resumes:
        history.append({
            "resume_id": resume.id,
            "file_name": resume.file.name,
            "job_description": resume.job_description,
            "analysis_result": resume.analysis_result,
            "ats_result": resume.ats_result,
            "uploaded_at": resume.uploaded_at,
        })

    return Response(history)

@api_view(["GET"])
def latest_resume(request):
    resume = Resume.objects.order_by("-uploaded_at").first()

    if not resume:
        return Response(
            {"message": "No resume found."},
            status=status.HTTP_404_NOT_FOUND
        )

    return Response({
        "resume_id": resume.id,
        "file_name": resume.file.name,
        "job_description": resume.job_description,
        "analysis_result": resume.analysis_result,
        "ats_result": resume.ats_result,
        "uploaded_at": resume.uploaded_at,
    })