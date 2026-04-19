import json
import redis
from django.conf import settings
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Prompt

try:
    redis_client = redis.Redis(
        host=settings.REDIS_HOST,
        port=settings.REDIS_PORT,
        db=0,
        decode_responses=True
    )
    redis_client.ping()
except Exception:
    redis_client = None

@csrf_exempt
def prompt_list_create(request):
    if request.method == "GET":
        prompts = Prompt.objects.all().order_by('-created_at')
        return JsonResponse([p.to_dict() for p in prompts], safe=False)
    
    elif request.method == "POST":
        try:
            data = json.loads(request.body)
            # Basic validation
            title = data.get('title', '').strip()
            content = data.get('content', '').strip()
            complexity = data.get('complexity')

            if len(title) < 3:
                return JsonResponse({"error": "Title must be at least 3 characters."}, status=400)
            if len(content) < 20:
                return JsonResponse({"error": "Content must be at least 20 characters."}, status=400)
            if not isinstance(complexity, int) or complexity < 1 or complexity > 10:
                return JsonResponse({"error": "Complexity must be an integer between 1 and 10."}, status=400)
            
            prompt = Prompt.objects.create(
                title=title,
                content=content,
                complexity=complexity
            )
            return JsonResponse(prompt.to_dict(), status=201)
            
        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON."}, status=400)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)

@csrf_exempt
def prompt_detail(request, prompt_id):
    if request.method == "GET":
        try:
            prompt = Prompt.objects.get(id=prompt_id)
            view_count = 0
            
            if redis_client:
                key = f"prompt:{prompt_id}:views"
                view_count = redis_client.incr(key)
            else:
                view_count = 1  # Fallback if Redis is down
            
            prompt_data = prompt.to_dict()
            prompt_data['view_count'] = int(view_count)
            return JsonResponse(prompt_data)
        
        except Prompt.DoesNotExist:
            return JsonResponse({"error": "Prompt not found."}, status=404)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)
