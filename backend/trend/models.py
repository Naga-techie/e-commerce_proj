
from django.db import models
from django.contrib.auth.models import User

class Category(models.Model):
	name = models.CharField(max_length=100, unique=True)

	def __str__(self):
		return self.name

class Product(models.Model):
	title = models.CharField(max_length=255)
	price = models.DecimalField(max_digits=10, decimal_places=2)
	category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='products')
	img = models.URLField(blank=True)

	def __str__(self):
		return self.title

class CartItem(models.Model):
	user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='cart_items')
	product = models.ForeignKey(Product, on_delete=models.CASCADE)
	quantity = models.PositiveIntegerField(default=1)

	def __str__(self):
		return f"{self.product.title} x {self.quantity} ({self.user.username})"

class WishlistItem(models.Model):
	user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='wishlist_items')
	product = models.ForeignKey(Product, on_delete=models.CASCADE)

	def __str__(self):
		return f"{self.product.title} ({self.user.username})"

class APIMethodUsage(models.Model):
	method = models.CharField(max_length=10, unique=True)
	count = models.PositiveIntegerField(default=0)
	last_used = models.DateTimeField(auto_now=True)

	def __str__(self):
		return f"{self.method}: {self.count}"
