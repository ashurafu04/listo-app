from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import AllowAny

from django.contrib.auth.hashers import make_password
from .models import CustomUser
from django.contrib.auth import authenticate
from .serializers import LoginSerializer

@api_view(['POST'])
def signup(request):
    permission_classes = [AllowAny]
    data = request.data
    # recuperer l'image 
    profile_image = request.FILES.get('profileImage')

    # Validation basique
    if data['password'] != data.get('confirmPassword'):
        return Response({'error': 'Passwords do not match'}, status=status.HTTP_400_BAD_REQUEST)
    
    # Créer l'utilisateur
    try:
        user = CustomUser.objects.create(
            username=data['username'],
            first_name=data['firstName'],
            last_name=data['lastName'],
            email=data['email'],
            phone_number=data['phone'],
            birth_date=data['birthDate'],
            address=data['address'],
            city=data['city'],
            country=data['country'],
            password=make_password(data['password']),
            profile_photo=profile_image,
        )
        return Response({'message': 'User created successfully'}, status=status.HTTP_201_CREATED)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
    

# login view
class LoginView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        # Validation des données envoyées
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        # Extraction email et password validés
        email = serializer.validated_data['email']
        password = serializer.validated_data['password']

        # Authentification utilisateur
        user = authenticate(request, email=email, password=password)
        if user and user.account_status == 'active':
            # Génération des tokens JWT
            refresh = RefreshToken.for_user(user)
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'user': {
                    'id': user.id,
                    'email': user.email,
                    'first_name': user.first_name,
                    'last_name': user.last_name,
                    'role': user.role,
                }
            })

        return Response({'detail': 'Invalid credentials or inactive account'}, status=status.HTTP_401_UNAUTHORIZED)
