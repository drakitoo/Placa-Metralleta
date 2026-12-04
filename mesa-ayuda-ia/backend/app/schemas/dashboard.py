from datetime import datetime

from pydantic import BaseModel


class CountItem(BaseModel):
    name: str
    value: int


class DailyTicketCount(BaseModel):
    date: str
    label: str
    total: int


class RecentActivityItem(BaseModel):
    ticket_number: str
    subject: str
    status: str
    priority: str
    created_at: datetime


class DashboardStats(BaseModel):
    total_tickets: int
    open_tickets: int
    in_progress_tickets: int
    resolved_tickets: int
    pending_tickets: int
    tickets_by_priority: list[CountItem]
    tickets_by_status: list[CountItem]
    tickets_created_last_seven_days: list[DailyTicketCount]
    recent_activity: list[RecentActivityItem]
