from rest_framework import viewsets, status, permissions
from rest_framework.response import Response
from rest_framework.decorators import action
from django.utils import timezone
from .models import Appointment, TimeSlot
from .serializers import AppointmentSerializer, TimeSlotSerializer
from accounts.permissions import IsDoctor, IsDoctorOrAdmin, IsPatient


class AppointmentViewSet(viewsets.ModelViewSet):
    serializer_class = AppointmentSerializer
    filterset_fields = ['status', 'doctor', 'patient', 'clinic', 'date']
    ordering_fields = ['date', 'time', 'created_at']
    
    def get_permissions(self):
        if self.action == 'create':
            return [IsPatient()]
        return [permissions.IsAuthenticated()]
    
    def get_queryset(self):
        user = self.request.user
        qs = Appointment.objects.select_related(
            'patient__user', 'doctor__user', 'treatment', 'clinic'
        )
        
        if user.role == 'DOCTOR':
            return qs.filter(doctor=user.doctor_profile)
        elif user.role == 'PATIENT':
            return qs.filter(patient=user.patient_profile)
        return qs  # Admin
    
    @action(detail=True, methods=['post'])
    def approve(self, request, pk=None):
        appointment = self.get_object()
        if request.user.role not in ['DOCTOR', 'ADMIN']:
            return Response({'error': 'Permission denied'}, status=403)
        if appointment.status != Appointment.Status.PENDING:
            return Response({'error': 'Only pending appointments can be approved'}, status=400)
        appointment.status = Appointment.Status.APPROVED
        appointment.save()
        return Response(AppointmentSerializer(appointment).data)
    
    @action(detail=True, methods=['post'])
    def complete(self, request, pk=None):
        appointment = self.get_object()
        if request.user.role not in ['DOCTOR', 'ADMIN']:
            return Response({'error': 'Permission denied'}, status=403)
        if appointment.status != Appointment.Status.APPROVED:
            return Response({'error': 'Only approved appointments can be completed'}, status=400)
        appointment.status = Appointment.Status.COMPLETED
        appointment.save()
        
        # Auto-generate invoice
        from billing.models import Invoice
        if not hasattr(appointment, 'invoice') and appointment.treatment:
            Invoice.objects.create(
                appointment=appointment,
                amount=appointment.treatment.price,
                tax=appointment.treatment.price * 0,  # No tax for now
                total=appointment.treatment.price,
            )
        
        return Response(AppointmentSerializer(appointment).data)
    
    @action(detail=True, methods=['post'])
    def cancel(self, request, pk=None):
        appointment = self.get_object()
        # Only the patient who owns it, the assigned doctor, or admin can cancel
        user = request.user
        if user.role == 'PATIENT' and appointment.patient != user.patient_profile:
            return Response({'error': 'You can only cancel your own appointments'}, status=403)
        if user.role == 'DOCTOR' and appointment.doctor != user.doctor_profile:
            return Response({'error': 'You can only cancel your own appointments'}, status=403)
        if appointment.status in [Appointment.Status.COMPLETED, Appointment.Status.CANCELLED]:
            return Response({'error': 'Cannot cancel a completed or already cancelled appointment'}, status=400)
        appointment.status = Appointment.Status.CANCELLED
        appointment.save()
        return Response(AppointmentSerializer(appointment).data)
    
    @action(detail=False, methods=['get'])
    def available_slots(self, request):
        """Get available time slots for a doctor on a given date."""
        doctor_id = request.query_params.get('doctor_id')
        date = request.query_params.get('date')
        
        if not doctor_id or not date:
            return Response({'error': 'doctor_id and date are required'}, status=400)
        
        from datetime import datetime
        date_obj = datetime.strptime(date, '%Y-%m-%d').date()
        day_of_week = date_obj.weekday()
        
        # Get doctor's time slots for the day
        slots = TimeSlot.objects.filter(
            doctor_id=doctor_id, day_of_week=day_of_week, is_available=True
        )
        
        # Get booked times
        booked = Appointment.objects.filter(
            doctor_id=doctor_id, date=date_obj,
            status__in=['PENDING', 'APPROVED']
        ).values_list('time', flat=True)
        
        available = []
        for slot in slots:
            if slot.start_time not in booked:
                available.append(TimeSlotSerializer(slot).data)
        
        return Response(available)


class TimeSlotViewSet(viewsets.ModelViewSet):
    serializer_class = TimeSlotSerializer
    permission_classes = [IsDoctorOrAdmin]
    filterset_fields = ['doctor', 'day_of_week', 'is_available']
    
    def get_queryset(self):
        user = self.request.user
        if user.role == 'DOCTOR':
            return TimeSlot.objects.filter(doctor=user.doctor_profile)
        return TimeSlot.objects.all()
