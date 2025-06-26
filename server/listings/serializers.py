from rest_framework import serializers
from .models import Listing, Category

class ListingSerializer(serializers.ModelSerializer):
    category = serializers.SlugRelatedField(
        slug_field='name',
        queryset=Category.objects.all()
    )

    class Meta:
        model = Listing
        fields = [
            'id',
            'title',
            'description',
            'price',
            'city',
            'mode',
            'status',
            'publication_date',
            'category'
        ]
        read_only_fields = ['id', 'status', 'publication_date']
