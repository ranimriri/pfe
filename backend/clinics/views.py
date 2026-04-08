from rest_framework import viewsets, permissions
from .models import Clinic
from .serializers import ClinicSerializer
from accounts.permissions import IsAdmin, ReadOnly


class ClinicViewSet(viewsets.ModelViewSet):
    queryset = Clinic.objects.all()
    serializer_class = ClinicSerializer
    permission_classes = [IsAdmin | ReadOnly]
    search_fields = ['name', 'address']
    filterset_fields = ['is_active']
