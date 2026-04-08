from rest_framework import viewsets, status, permissions
from rest_framework.response import Response
from rest_framework.decorators import action
from django.utils import timezone
from .models import Invoice
from .serializers import InvoiceSerializer
from accounts.permissions import IsDoctorOrAdmin


class InvoiceViewSet(viewsets.ModelViewSet):
    serializer_class = InvoiceSerializer
    filterset_fields = ['status']
    ordering_fields = ['created_at', 'total']
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [permissions.IsAuthenticated()]
        return [IsDoctorOrAdmin()]
    
    def get_queryset(self):
        user = self.request.user
        qs = Invoice.objects.select_related(
            'appointment__patient__user',
            'appointment__doctor__user',
            'appointment__treatment'
        )
        
        if user.role == 'DOCTOR':
            return qs.filter(appointment__doctor=user.doctor_profile)
        elif user.role == 'PATIENT':
            return qs.filter(appointment__patient=user.patient_profile)
        return qs
    
    @action(detail=True, methods=['post'])
    def mark_paid(self, request, pk=None):
        invoice = self.get_object()
        invoice.status = Invoice.Status.PAID
        invoice.paid_at = timezone.now()
        invoice.save()
        return Response(InvoiceSerializer(invoice).data)
    
    @action(detail=True, methods=['post'])
    def refund(self, request, pk=None):
        invoice = self.get_object()
        invoice.status = Invoice.Status.REFUNDED
        invoice.save()
        return Response(InvoiceSerializer(invoice).data)
