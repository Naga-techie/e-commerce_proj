
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from trend.models import Category, Product

def populate():
    electronics, _ = Category.objects.get_or_create(name='Electronics')
    clothing, _ = Category.objects.get_or_create(name='Clothing')
    home, _ = Category.objects.get_or_create(name='Home & Kitchen')

    products = [
        {'title': 'Smartphone', 'price': 699.99, 'category': electronics, 'img': 'https://via.placeholder.com/150'},
        {'title': 'Laptop', 'price': 1200.00, 'category': electronics, 'img': 'https://via.placeholder.com/150'},
        {'title': 'T-Shirt', 'price': 19.99, 'category': clothing, 'img': 'https://via.placeholder.com/150'},
        {'title': 'Jeans', 'price': 49.99, 'category': clothing, 'img': 'https://via.placeholder.com/150'},
        {'title': 'Coffee Maker', 'price': 89.99, 'category': home, 'img': 'https://via.placeholder.com/150'},
    ]

    for p in products:
        Product.objects.get_or_create(**p)
    
    print("Database populated successfully!")

if __name__ == '__main__':
    populate()
