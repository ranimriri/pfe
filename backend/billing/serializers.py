from rest_framework import serializers
from .models import Invoice


class InvoiceSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(
        source='appointment.patient.user.get_full_name', read_only=True
    )
    treatment_name = serializers.CharField(
        source='appointment.treatment.name', read_only=True, default=''
    )
    doctor_name = serializers.CharField(
        source='appointment.doctor.user.get_full_name', read_only=True
    )
    
    class Meta:
        model = Invoice
        fields = ['id', 'appointment', 'amount', 'tax', 'total', 'status',
                  'notes', 'patient_name', 'treatment_name', 'doctor_name',
                  'created_at', 'paid_at']
