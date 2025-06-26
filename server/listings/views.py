from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from .models import Listing, Category
from .serializers import ListingSerializer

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
