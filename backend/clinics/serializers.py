from rest_framework import serializers
from .models import Clinic


class ClinicSerializer(serializers.ModelSerializer):
    doctor_count = serializers.ReadOnlyField()
    
    class Meta:
        model = Clinic
        fields = ['id', 'name', 'address', 'phone', 'email', 'description',
                  'image', 'working_hours_start', 'working_hours_end',
                  'is_active', 'doctor_count', 'created_at']
