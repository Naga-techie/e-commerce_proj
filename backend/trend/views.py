from rest_framework import generics, status
from rest_framework.response import Response
from django.contrib.auth.models import User

from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.serializers import ModelSerializer
from .models import Category, Product, CartItem, WishlistItem
from .serializers import CategorySerializer, ProductSerializer, CartItemSerializer, WishlistItemSerializer


# User registration serializer
class RegisterSerializer(ModelSerializer):
	class Meta:
		model = User
		fields = ('username', 'password', 'email')
		extra_kwargs = {'password': {'write_only': True}}

	def create(self, validated_data):
		user = User.objects.create_user(
			username=validated_data['username'],
			email=validated_data.get('email', ''),
			password=validated_data['password']
		)
		return user


# User registration view
class RegisterView(generics.CreateAPIView):
	queryset = User.objects.all()
	permission_classes = (AllowAny,)
	serializer_class = RegisterSerializer

# Category list
class CategoryListView(generics.ListAPIView):
	queryset = Category.objects.all()
	serializer_class = CategorySerializer

# Product list and detail
class ProductListView(generics.ListCreateAPIView):
	queryset = Product.objects.all()
	serializer_class = ProductSerializer

class ProductDetailView(generics.RetrieveAPIView):
	queryset = Product.objects.all()
	serializer_class = ProductSerializer

# Cart (user-specific)
class CartItemListCreateView(generics.ListCreateAPIView):
	serializer_class = CartItemSerializer
	permission_classes = [IsAuthenticated]

	def get_queryset(self):
		return CartItem.objects.filter(user=self.request.user)

	def perform_create(self, serializer):
		serializer.save(user=self.request.user)

class CartItemDeleteView(generics.DestroyAPIView):
	serializer_class = CartItemSerializer
	permission_classes = [IsAuthenticated]
	def get_queryset(self):
		return CartItem.objects.filter(user=self.request.user)

# Wishlist (user-specific)
class WishlistItemListCreateView(generics.ListCreateAPIView):
	serializer_class = WishlistItemSerializer
	permission_classes = [IsAuthenticated]

	def get_queryset(self):
		return WishlistItem.objects.filter(user=self.request.user)

	def perform_create(self, serializer):
		serializer.save(user=self.request.user)

class WishlistItemDeleteView(generics.DestroyAPIView):
	serializer_class = WishlistItemSerializer
	permission_classes = [IsAuthenticated]
	def get_queryset(self):
		return WishlistItem.objects.filter(user=self.request.user)
