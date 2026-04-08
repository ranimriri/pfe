from rest_framework import viewsets, permissions
from .models import Review
from .serializers import ReviewSerializer
from accounts.permissions import ReadOnly


class ReviewViewSet(viewsets.ModelViewSet):
    serializer_class = ReviewSerializer
    filterset_fields = ['doctor', 'treatment', 'rating']
    ordering_fields = ['created_at', 'rating']
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]
    
    def get_queryset(self):
        return Review.objects.select_related(
            'patient__user', 'doctor__user', 'treatment'
        )
