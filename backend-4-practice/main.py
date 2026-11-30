from fastapi import FastAPI, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import engine, SessionLocal, Base, get_db
from models import Category, Service
from schemas import ServiceCreate

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Salon API — Services & Pydantic")


def seed_categories():
    db = SessionLocal()
    try:
        if db.query(Category).count() == 0:
            initial_categories = [
                Category(id=1, name="Стрижки и укладки"),
                Category(id=2, name="Маникюр и педикюр"),
                Category(id=3, name="Брови и ресницы"),
                Category(id=4, name="Спа-процедуры"),
            ]
            db.add_all(initial_categories)
            db.commit()
    finally:
        db.close()


seed_categories()


@app.post("/services", status_code=status.HTTP_201_CREATED)
def create_service(service_data: ServiceCreate, db: Session = Depends(get_db)):
    # Проверяем, что указанная категория существует в БД
    category = db.query(Category).filter(Category.id == service_data.categoryId).first()
    if category is None:
        raise HTTPException(status_code=404, detail="Category not found")

    new_service = Service(
        category_id=service_data.categoryId,
        title=service_data.title,
        desc=service_data.desc,
        duration=service_data.duration,
        price=service_data.price,
    )
    db.add(new_service)
    db.commit()
    db.refresh(new_service)

    return {
        "id": new_service.id,
        "categoryId": new_service.category_id,
        "title": new_service.title,
        "desc": new_service.desc,
        "duration": new_service.duration,
        "price": new_service.price,
    }


@app.get("/services")
def get_services(db: Session = Depends(get_db)):
    return db.query(Service).all()
