from django.urls import path
from .views import (
    upload_resume,
    get_resume,
    analyze_resume_api,
    ats_score_api,
    resume_history,
    latest_resume
)

urlpatterns = [
    path("resumes/upload/", upload_resume),
    path("resumes/history/", resume_history),
    path("resumes/latest/", latest_resume),
    path("resumes/<int:resume_id>/", get_resume),
    path("resumes/<int:resume_id>/analyze/", analyze_resume_api),
    path("resumes/<int:resume_id>/ats/", ats_score_api),
]