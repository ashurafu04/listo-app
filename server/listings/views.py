from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from .models import Listing, Category
from .serializers import ListingSerializer, PhotoSerializer

class CreateListingView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        data = request.data

        # Récupération ou création de la catégorie
        category_name = data.get('category')
        category, _ = Category.objects.get_or_create(name=category_name)

        # Création du listing avec l'utilisateur authentifié
        listing = Listing.objects.create(
            title=data.get('title'),
            description=data.get('description'),
            price=data.get('price'),
            city=data.get('city'),
            mode=data.get('mode'),
            user=request.user,
            category=category
        )

        serializer = ListingSerializer(listing)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class PhotoUploadView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        listing_id = request.data.get('listing')

        if not listing_id:
            return Response({'error': 'Listing ID is required.'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            listing = Listing.objects.get(id=listing_id)
        except Listing.DoesNotExist:
            return Response({'error': 'Listing not found.'}, status=status.HTTP_404_NOT_FOUND)

        files = request.FILES.getlist('image')

        # Autoriser l'absence d'image
        if not files:
            return Response({'message': 'No image uploaded, but request accepted.'}, status=status.HTTP_200_OK)

        existing_count = listing.photos.count()
        incoming_count = len(files)

        if existing_count + incoming_count > 3:
            return Response(
                {'error': f'Maximum 3 photos allowed per listing. '
                          f'{existing_count} already uploaded, {incoming_count} attempted.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        created = []
        for file in files:
            serializer = PhotoSerializer(data={'listing': listing_id, 'image': file})
            if serializer.is_valid():
                serializer.save()
                created.append(serializer.data)
            else:
                return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        return Response(created, status=status.HTTP_201_CREATED)
