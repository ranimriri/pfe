from django.urls import path
from . import views

urlpatterns = [
    path('analyze/', views.SkinAnalysisView.as_view(), name='skin_analysis'),
]
