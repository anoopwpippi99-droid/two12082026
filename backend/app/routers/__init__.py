from app.routers.auth import router as auth_router
from app.routers.categories import router as categories_router
from app.routers.exams import router as exams_router
from app.routers.search import router as search_router
from app.routers.syllabus import router as syllabus_router
from app.routers.question_papers import router as question_papers_router
from app.routers.bookmarks import router as bookmarks_router
from app.routers.collectors import router as collectors_router
from app.routers.users import router as users_router

__all__ = [
    "auth_router",
    "categories_router",
    "exams_router",
    "search_router",
    "syllabus_router",
    "question_papers_router",
    "bookmarks_router",
    "collectors_router",
    "users_router",
]
