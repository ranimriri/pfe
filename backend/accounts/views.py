from rest_framework import generics, status, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model
from .serializers import (
    RegisterSerializer, UserSerializer, DoctorProfileSerializer,
    PatientProfileSerializer, ChangePasswordSerializer
)
from .models import DoctorProfile, PatientProfile
from .permissions import IsAdmin, IsOwnerOrAdmin

User = get_user_model()


class RegisterView(generics.CreateAPIView):
    """Register a new user."""
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        
        # Generate JWT tokens
        refresh = RefreshToken.for_user(user)
        
        return Response({
            'user': UserSerializer(user).data,
            'tokens': {
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            }
        }, status=status.HTTP_201_CREATED)


class ProfileView(APIView):
    """Get or update current user profile."""
    parser_classes = [MultiPartParser, FormParser]
    
    def get(self, request):
        user = request.user
        data = UserSerializer(user).data
        
        if user.role == 'DOCTOR' and hasattr(user, 'doctor_profile'):
            data['doctor_profile'] = DoctorProfileSerializer(user.doctor_profile).data
        elif user.role == 'PATIENT' and hasattr(user, 'patient_profile'):
            data['patient_profile'] = PatientProfileSerializer(user.patient_profile).data
        
        return Response(data)
    
    def patch(self, request):
        user = request.user
        serializer = UserSerializer(user, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class DoctorProfileUpdateView(APIView):
    """Update doctor profile details."""
    
    def patch(self, request):
        if request.user.role != 'DOCTOR':
            return Response({'error': 'Not a doctor'}, status=403)
        
        profile = request.user.doctor_profile
        serializer = DoctorProfileSerializer(profile, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class PatientProfileUpdateView(APIView):
    """Update patient profile details."""
    
    def patch(self, request):
        if request.user.role != 'PATIENT':
            return Response({'error': 'Not a patient'}, status=403)
        
        profile = request.user.patient_profile
        serializer = PatientProfileSerializer(profile, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class ChangePasswordView(APIView):
    """Change user password."""
    
    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        if not request.user.check_password(serializer.data['old_password']):
            return Response({'error': 'Incorrect old password'}, status=400)
        
        request.user.set_password(serializer.data['new_password'])
        request.user.save()
        return Response({'message': 'Password changed successfully'})


class UserListView(generics.ListAPIView):
    """List all users (Admin only)."""
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAdmin]
    filterset_fields = ['role']
    search_fields = ['username', 'email', 'first_name', 'last_name']


class DoctorListView(generics.ListAPIView):
    """List all doctors (public)."""
    serializer_class = DoctorProfileSerializer
    permission_classes = [permissions.AllowAny]
    
    def get_queryset(self):
        return DoctorProfile.objects.select_related('user', 'clinic').all()


class UserDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Admin: manage individual users."""
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAdmin]
