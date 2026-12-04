from datetime import date, datetime, time, timedelta

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import Ticket

STATUSES = ("open", "in_progress", "resolved", "pending")
PRIORITIES = ("urgent", "high", "medium", "low")


def get_dashboard_stats(db: Session) -> dict:
    tickets = db.scalars(select(Ticket)).all()
    totals_by_status = {status: 0 for status in STATUSES}
    totals_by_priority = {priority: 0 for priority in PRIORITIES}
    for ticket in tickets:
        if ticket.status in totals_by_status:
            totals_by_status[ticket.status] += 1
        if ticket.priority in totals_by_priority:
            totals_by_priority[ticket.priority] += 1

    today = date.today()
    first_day = today - timedelta(days=6)
    start = datetime.combine(first_day, time.min)
    end = datetime.combine(today + timedelta(days=1), time.min)
    created_by_day = dict(
        db.execute(
            select(func.date(Ticket.created_at), func.count(Ticket.id))
            .where(Ticket.created_at >= start, Ticket.created_at < end)
            .group_by(func.date(Ticket.created_at))
        ).all()
    )
    daily_counts = [
        {
            "date": (first_day + timedelta(days=offset)).isoformat(),
            "label": (first_day + timedelta(days=offset)).strftime("%d %b"),
            "total": int(created_by_day.get((first_day + timedelta(days=offset)).isoformat(), 0)),
        }
        for offset in range(7)
    ]

    recent = db.scalars(
        select(Ticket).order_by(Ticket.created_at.desc(), Ticket.id.desc()).limit(8)
    ).all()

    return {
        "total_tickets": len(tickets),
        "open_tickets": totals_by_status["open"],
        "in_progress_tickets": totals_by_status["in_progress"],
        "resolved_tickets": totals_by_status["resolved"],
        "pending_tickets": totals_by_status["pending"],
        "tickets_by_priority": [
            {"name": priority, "value": totals_by_priority[priority]}
            for priority in PRIORITIES
        ],
        "tickets_by_status": [
            {"name": status, "value": totals_by_status[status]} for status in STATUSES
        ],
        "tickets_created_last_seven_days": daily_counts,
        "recent_activity": [
            {
                "ticket_number": ticket.ticket_number,
                "subject": ticket.subject,
                "status": ticket.status,
                "priority": ticket.priority,
                "created_at": ticket.created_at,
            }
            for ticket in recent
        ],
    }
