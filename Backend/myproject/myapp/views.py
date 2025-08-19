from rest_framework import generics
from .models import *
from .serializers import CustomerSerializer
from rest_framework.views import APIView
from rest_framework.response import Response

# GET, POST
class CustomerListCreateView(generics.ListCreateAPIView):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer

# DELETE
class CustomerDeleteView(generics.DestroyAPIView):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer



class TotalCustomersView(APIView):
    def get(self, request):
        return Response({"total": Customer.objects.count()})

   