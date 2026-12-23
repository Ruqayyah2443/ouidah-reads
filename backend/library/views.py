import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Book, Member, Loan


def book_list(request):
    books = list(Book.objects.values())
    return JsonResponse({"books": books})


@csrf_exempt
def borrow_book(request):
    if request.method != "POST":
        return JsonResponse({"message": "POST only"}, status=405)

    data = json.loads(request.body)
    member = Member.objects.filter(id=data.get("member_id")).first()
    book = Book.objects.filter(id=data.get("book_id")).first()

    if member is None or book is None:
        return JsonResponse({"message": "Member or book not found"}, status=404)

    if not book.available:
        return JsonResponse({"message": "This book is already on loan"}, status=400)

    Loan.objects.create(member=member, book=book)
    book.available = False
    book.save()
    return JsonResponse({"message": "Borrowed"}, status=201)