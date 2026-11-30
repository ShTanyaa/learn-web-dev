class Master:
    def __init__(self, master_id: int, name: str):
        self.master_id = master_id
        self.name = name


class Service:
    def __init__(self, service_id: int, title: str):
        self.service_id = service_id
        self.title = title


# База мастеров и услуг для работы функций поиска
masters = [
    Master(1, "Дмитрий"),
    Master(2, "Алексей"),
]

services = [
    Service(1, "Мужская стрижка"),
    Service(2, "Оформление бороды"),
]


def get_master(master_id: int) -> Master | None:
    for master in masters:
        if master.master_id == master_id:
            return master
    return None


def get_service(service_id: int) -> Service | None:
    for service in services:
        if service.service_id == service_id:
            return service
    return None


# Задание 1. Класс Appointment (запись клиента)
class Appointment:
    def __init__(
        self,
        appointment_id: int,
        client_name: str,
        master_id: int,
        service_id: int,
        time: str,
    ):
        self.id = appointment_id
        self.client_name = client_name
        self.master_id = master_id
        self.service_id = service_id
        self.time = time


appointments: list[Appointment] = []


def is_working_hours(time_str: str) -> bool:
    """Задание 2. Проверка бизнес-правила: салон работает с 08:00 до 20:00."""
    try:
        hours, minutes = map(int, time_str.split(":"))
        if not (0 <= hours <= 23 and 0 <= minutes <= 59):
            return False
        total_minutes = hours * 60 + minutes
        # 08:00 = 480 минут, 20:00 = 1200 минут
        return 8 * 60 <= total_minutes <= 20 * 60
    except (ValueError, AttributeError):
        return False


def create_appointment(
    client_name: str,
    master_id: int,
    service_id: int,
    time: str,
) -> Appointment | None:
    # Проверка, что заполнены все обязательные поля
    if not client_name or not client_name.strip() or not time or not time.strip():
        return None
    if master_id is None or service_id is None:
        return None

    # Проверка существования мастера и услуги
    master = get_master(master_id)
    service = get_service(service_id)
    if master is None or service is None:
        return None

    # Задание 2: проверка рабочих часов (с 08:00 до 20:00)
    if not is_working_hours(time):
        return None

    # Проверка, что время у данного мастера еще не занято
    for existing in appointments:
        if existing.master_id == master.master_id and existing.time == time:
            return None

    appointment = Appointment(
        appointment_id=len(appointments) + 1,
        client_name=client_name.strip(),
        master_id=master.master_id,
        service_id=service.service_id,
        time=time.strip(),
    )
    appointments.append(appointment)
    return appointment


# === БЛОК ПРОВЕРКИ ===
if __name__ == "__main__":
    # 1. Проверка создания корректных записей
    first_appointment = create_appointment("Иванова А.А.", 1, 1, "10:00")
    second_appointment = create_appointment("Петрова А.А.", 1, 1, "11:00")

    print("Список записей:")
    for appointment in appointments:
        print(appointment.client_name, appointment.time)

    # 2. Проверка создания записи с пустым полем
    appointments.clear()
    no_correct_appointment = create_appointment("", 1, 1, "12:00")
    print("Записей после пустого поля:", len(appointments))  # Ожидается 0

    # 3. Проверка создания записи в нерабочее время (00:00)
    no_correct_time_appointment = create_appointment("Сидорова А.А.", 1, 1, "00:00")
    print("Записей после некорректного времени:", len(appointments))  # Ожидается 0
