from django.contrib.auth.models import User
from rest_framework import viewsets, permissions
from django_filters import rest_framework as filters
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from .models import Brand, CarModel, Car
from .serializers import BrandSerializer, CarModelSerializer, CarSerializer, UserSerializer
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny



class BrandViewSet(viewsets.ModelViewSet):
    
    queryset = Brand.objects.all().filter

    serializer_class = BrandSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class CarModelFilter(filters.FilterSet):
    brand = filters.NumberFilter(field_name='brand__id')

    class Meta:
        model = CarModel
        fields = ['brand']

class CarModelViewSet(viewsets.ModelViewSet):
    queryset = CarModel.objects.select_related('brand').all()
    serializer_class = CarModelSerializer
    filter_backends = (filters.DjangoFilterBackend,)
    filterset_class = CarModelFilter
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class CarFilter(filters.FilterSet):
    brand = filters.NumberFilter(field_name='brand__id')
    model = filters.NumberFilter(field_name='model__id')
    year_min = filters.NumberFilter(field_name='year', lookup_expr='gte')
    year_max = filters.NumberFilter(field_name='year', lookup_expr='lte')
    price_min = filters.NumberFilter(field_name='price', lookup_expr='gte')
    price_max = filters.NumberFilter(field_name='price', lookup_expr='lte')
    available = filters.BooleanFilter(field_name='available')

    class Meta:
        model = Car
        fields = ['brand', 'model', 'year_min', 'year_max', 'price_min', 'price_max', 'available']

class CarViewSet(viewsets.ModelViewSet):
    queryset = Car.objects.select_related('brand', 'model').all()
    serializer_class = CarSerializer
    filter_backends = (filters.DjangoFilterBackend,)
    filterset_class = CarFilter
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class UserViewSet(viewsets.ViewSet):
    permission_classes = [AllowAny] 
    def create(self, request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()  # Crée l'utilisateur
            return Response({"message": "User created successfully."}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
