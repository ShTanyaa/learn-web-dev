from fastapi import FastAPI, HTTPException

app = FastAPI(title="Salon & Barbershop API")

# Данные категорий
categories = [
    {"id": 1, "name": "Стрижки и укладки"},
    {"id": 2, "name": "Маникюр и педикюр"},
    {"id": 3, "name": "Брови и ресницы"},
    {"id": 4, "name": "Спа-процедуры"},
]

# Данные услуг с привязкой к category_id
services = [
    # Категория 1 (5 услуг)
    {"id": 1, "name": "Мужская стрижка", "category_id": 1, "price": 1500},
    {"id": 2, "name": "Женская стрижка", "category_id": 1, "price": 2000},
    {"id": 3, "name": "Укладка феном", "category_id": 1, "price": 1200},
    {"id": 4, "name": "Оформление бороды", "category_id": 1, "price": 1000},
    {"id": 5, "name": "Детская стрижка", "category_id": 1, "price": 900},
    # Категория 2 (5 услуг)
    {"id": 6, "name": "Классический маникюр", "category_id": 2, "price": 1300},
    {"id": 7, "name": "Маникюр с покрытием гель-лак", "category_id": 2, "price": 2100},
    {"id": 8, "name": "Педикюр классический", "category_id": 2, "price": 2300},
    {"id": 9, "name": "Снятие покрытия", "category_id": 2, "price": 400},
    {"id": 10, "name": "Уход для рук", "category_id": 2, "price": 700},
    # Категория 3 (4 услуги)
    {"id": 11, "name": "Коррекция бровей", "category_id": 3, "price": 800},
    {"id": 12, "name": "Окрашивание бровей", "category_id": 3, "price": 900},
    {"id": 13, "name": "Ламинирование ресниц", "category_id": 3, "price": 2200},
    {"id": 14, "name": "Наращивание ресниц", "category_id": 3, "price": 2800},
    # Категория 4 (4 услуги)
    {"id": 15, "name": "Массаж головы", "category_id": 4, "price": 1000},
    {"id": 16, "name": "Спа-уход для волос", "category_id": 4, "price": 2500},
    {"id": 17, "name": "Парафинотерапия", "category_id": 4, "price": 900},
    {"id": 18, "name": "Расслабляющий массаж", "category_id": 4, "price": 3000},
]


def format_category(category: dict) -> dict:
    """Формирует объект категории с подсчетом количества услуг (servicesCount)."""
    count = sum(1 for service in services if service["category_id"] == category["id"])
    return {
        "id": category["id"],
        "name": category["name"],
        "servicesCount": count,
    }


# Задание 1. Список категорий
@app.get("/categories")
def get_categories():
    return [format_category(cat) for cat in categories]


# Задание 2. Информация по конкретной категории
@app.get("/categories/{category_id}")
def get_category_by_id(category_id: int):
    for category in categories:
        if category["id"] == category_id:
            return format_category(category)

    raise HTTPException(status_code=404, detail="Category not found")
