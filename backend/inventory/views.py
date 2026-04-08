from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Product, StockTransaction
from .serializers import ProductSerializer, StockTransactionSerializer
from accounts.permissions import IsDoctorOrAdmin


class ProductViewSet(viewsets.ModelViewSet):
    serializer_class = ProductSerializer
    permission_classes = [IsDoctorOrAdmin]
    filterset_fields = ['category', 'clinic']
    search_fields = ['name']
    
    def get_queryset(self):
        return Product.objects.all()
    
    @action(detail=False, methods=['get'])
    def low_stock(self, request):
        """Get products with low stock levels."""
        products = Product.objects.all()
        low = [p for p in products if p.is_low_stock]
        serializer = ProductSerializer(low, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def add_stock(self, request, pk=None):
        """Add stock to a product."""
        product = self.get_object()
        quantity = int(request.data.get('quantity', 0))
        reason = request.data.get('reason', 'Stock replenishment')
        
        if quantity <= 0:
            return Response({'error': 'Quantity must be positive'}, status=400)
        
        product.quantity += quantity
        product.save()
        
        StockTransaction.objects.create(
            product=product,
            transaction_type='IN',
            quantity_change=quantity,
            reason=reason,
            created_by=request.user
        )
        
        return Response(ProductSerializer(product).data)
    
    @action(detail=True, methods=['post'])
    def use_stock(self, request, pk=None):
        """Use (deduct) stock from a product."""
        product = self.get_object()
        quantity = int(request.data.get('quantity', 0))
        reason = request.data.get('reason', 'Used in treatment')
        
        if quantity <= 0:
            return Response({'error': 'Quantity must be positive'}, status=400)
        
        if product.quantity < quantity:
            return Response({'error': 'Insufficient stock'}, status=400)
        
        product.quantity -= quantity
        product.save()
        
        StockTransaction.objects.create(
            product=product,
            transaction_type='OUT',
            quantity_change=-quantity,
            reason=reason,
            created_by=request.user
        )
        
        return Response(ProductSerializer(product).data)


class StockTransactionViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = StockTransactionSerializer
    permission_classes = [IsDoctorOrAdmin]
    filterset_fields = ['product', 'transaction_type']
    
    def get_queryset(self):
        return StockTransaction.objects.select_related('product', 'created_by').all()
