from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import DoctorProfile, PatientProfile

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)
    password2 = serializers.CharField(write_only=True, min_length=6)
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name',
                  'password', 'password2', 'role', 'phone', 'date_of_birth']
    
    def validate(self, data):
        if data['password'] != data['password2']:
            raise serializers.ValidationError({'password': 'Passwords do not match.'})
        if data.get('role') == 'ADMIN':
            raise serializers.ValidationError({'role': 'Cannot register as admin.'})
        return data
    
    def create(self, validated_data):
        validated_data.pop('password2')
        password = validated_data.pop('password')
        user = User(**validated_data)
        user.set_password(password)
        user.save()
        
        # Auto-create profile based on role
        if user.role == User.Role.DOCTOR:
            DoctorProfile.objects.create(user=user, specialization='General')
        elif user.role == User.Role.PATIENT:
            PatientProfile.objects.create(user=user)
        
        return user


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name',
                  'role', 'phone', 'avatar', 'date_of_birth', 'date_joined']
        read_only_fields = ['id', 'date_joined']


class DoctorProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    clinic_name = serializers.CharField(source='clinic.name', read_only=True, default='')
    average_rating = serializers.SerializerMethodField()
    
    class Meta:
        model = DoctorProfile
        fields = ['id', 'user', 'specialization', 'bio', 'experience_years',
                  'clinic', 'clinic_name', 'average_rating']
    
    def get_average_rating(self, obj):
        from reviews.models import Review
        from django.db.models import Avg
        avg = Review.objects.filter(doctor=obj).aggregate(Avg('rating'))['rating__avg']
        return round(avg, 1) if avg else 0


class PatientProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = PatientProfile
        fields = ['id', 'user', 'medical_history', 'allergies',
                  'blood_type', 'emergency_contact']


class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField()
    new_password = serializers.CharField(min_length=6)
