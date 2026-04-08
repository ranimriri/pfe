from rest_framework import viewsets, generics, status, permissions
from rest_framework.response import Response
from rest_framework.decorators import action
from rest_framework.parsers import MultiPartParser, FormParser
from .models import Treatment, TreatmentImage, MedicalRecord, MedicalRecordImage
from .serializers import (
    TreatmentSerializer, TreatmentImageSerializer,
    MedicalRecordSerializer, MedicalRecordImageSerializer
)
from accounts.permissions import IsDoctor, IsDoctorOrAdmin, ReadOnly


class TreatmentViewSet(viewsets.ModelViewSet):
    serializer_class = TreatmentSerializer
    filterset_fields = ['category', 'clinic', 'doctor', 'is_active']
    search_fields = ['name', 'description']
    ordering_fields = ['price', 'created_at', 'name']
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [permissions.AllowAny()]
        return [IsDoctorOrAdmin()]
    
    def get_queryset(self):
        return Treatment.objects.select_related('clinic', 'doctor__user').prefetch_related('images')
    
    @action(detail=True, methods=['post'], parser_classes=[MultiPartParser, FormParser])
    def upload_image(self, request, pk=None):
        treatment = self.get_object()
        serializer = TreatmentImageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(treatment=treatment)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class MedicalRecordViewSet(viewsets.ModelViewSet):
    serializer_class = MedicalRecordSerializer
    filterset_fields = ['patient', 'doctor', 'treatment']
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [permissions.IsAuthenticated()]
        return [IsDoctorOrAdmin()]
    
    def get_queryset(self):
        user = self.request.user
        qs = MedicalRecord.objects.select_related('patient__user', 'doctor__user', 'treatment')
        
        if user.role == 'DOCTOR':
            return qs.filter(doctor=user.doctor_profile)
        elif user.role == 'PATIENT':
            return qs.filter(patient=user.patient_profile)
        return qs  # Admin sees all
    
    @action(detail=True, methods=['post'], parser_classes=[MultiPartParser, FormParser])
    def upload_image(self, request, pk=None):
        record = self.get_object()
        serializer = MedicalRecordImageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(record=record)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
