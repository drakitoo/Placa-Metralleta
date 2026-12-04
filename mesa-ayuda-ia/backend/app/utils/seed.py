from datetime import datetime, timedelta

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import Ticket


def seed_demo_tickets(db: Session) -> None:
    if db.scalar(select(func.count(Ticket.id))):
        return

    now = datetime.now()
    examples = [
        ("TCK-1048", "No se puede acceder al correo corporativo", "open", "high", 0),
        ("TCK-1047", "Solicitud de instalación de software", "in_progress", "medium", 0),
        ("TCK-1046", "Equipo portátil con rendimiento lento", "resolved", "low", 1),
        ("TCK-1045", "Restablecimiento de acceso a la VPN", "pending", "medium", 1),
        ("TCK-1044", "Error al imprimir desde Finanzas", "open", "urgent", 2),
        ("TCK-1043", "Acceso a carpeta compartida", "resolved", "low", 3),
        ("TCK-1042", "Pantalla externa sin señal", "in_progress", "high", 4),
        ("TCK-1041", "Actualización de permisos de usuario", "pending", "low", 5),
        ("TCK-1040", "Aplicación de inventario no inicia", "resolved", "urgent", 6),
        ("TCK-1039", "Configuración de firma de correo", "open", "medium", 8),
        ("TCK-1038", "Conexión Wi-Fi intermitente", "resolved", "high", 10),
        ("TCK-1037", "Consulta sobre acceso al portal", "open", "low", 13),
    ]
    db.add_all(
        [
            Ticket(
                ticket_number=number,
                subject=subject,
                status=status,
                priority=priority,
                created_at=now - timedelta(days=days, hours=index % 8),
            )
            for index, (number, subject, status, priority, days) in enumerate(examples)
        ]
    )
    db.commit()
