from django.contrib import admin
from .models import Category, Product, CartItem, WishlistItem, APIMethodUsage

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('id', 'name')

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'price', 'category')

@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'product', 'quantity')

@admin.register(WishlistItem)
class WishlistItemAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'product')

@admin.register(APIMethodUsage)
class APIMethodUsageAdmin(admin.ModelAdmin):
    list_display = ('method', 'count', 'last_used')
    readonly_fields = ('method', 'count', 'last_used')
