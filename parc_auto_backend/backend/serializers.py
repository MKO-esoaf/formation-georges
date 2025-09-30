# parc_auto_backend/serializers.py
from rest_framework import serializers
from .models import Brand, CarModel, Car
from django.contrib.auth.models import User

class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = ['id', 'name']

class CarModelSerializer(serializers.ModelSerializer):
    brand = BrandSerializer(read_only=True)
    brand_id = serializers.PrimaryKeyRelatedField(
        queryset=Brand.objects.all(), source='brand', write_only=True
    )

    class Meta:
        model = CarModel
        fields = ['id', 'name', 'brand', 'brand_id']

class CarSerializer(serializers.ModelSerializer):
    brand = BrandSerializer(read_only=True)
    brand_id = serializers.PrimaryKeyRelatedField(
        queryset=Brand.objects.all(), source='brand', write_only=True
    )
    model = CarModelSerializer(read_only=True)
    model_id = serializers.PrimaryKeyRelatedField(
        queryset=CarModel.objects.all(), source='model', write_only=True
    )

    class Meta:
        model = Car
        fields = [
            'id',
            'brand', 'brand_id',
            'model', 'model_id',
            'year', 'price', 'available'
        ]


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'password']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            password=validated_data['password']
        )
        return user