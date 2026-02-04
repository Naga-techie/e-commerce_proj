
from django.urls import path
from . import views

urlpatterns = [
	path('register/', views.RegisterView.as_view(), name='register'),
	path('categories/', views.CategoryListView.as_view(), name='category-list'),
	path('products/', views.ProductListView.as_view(), name='product-list'),
	path('products/<int:pk>/', views.ProductDetailView.as_view(), name='product-detail'),
	path('cart/', views.CartItemListCreateView.as_view(), name='cart-list-create'),
	path('cart/<int:pk>/', views.CartItemDeleteView.as_view(), name='cart-delete'),
	path('wishlist/', views.WishlistItemListCreateView.as_view(), name='wishlist-list-create'),
	path('wishlist/<int:pk>/', views.WishlistItemDeleteView.as_view(), name='wishlist-delete'),
]
