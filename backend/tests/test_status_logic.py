from datetime import date, timedelta
from app.services.exam_service import calculate_exam_status

def test_status_application_open():
    today = date(2026, 8, 12)
    start = date(2026, 8, 1)
    end = date(2026, 9, 20)  # > 7 days
    res = calculate_exam_status(
        application_start=start,
        application_end=end,
        exam_date=date(2026, 11, 1),
        exam_date_status="ANNOUNCED",
        result_date=None,
        reference_date=today
    )
    assert res["status"] == "APPLICATION_OPEN"
    assert res["status_color"] == "green"
    assert res["is_urgent"] is False
    assert res["days_left_application"] == 39

def test_status_closing_soon_warning():
    today = date(2026, 8, 12)
    start = date(2026, 7, 1)
    end = date(2026, 8, 17)  # 5 days left -> Orange warning
    res = calculate_exam_status(
        application_start=start,
        application_end=end,
        exam_date=date(2026, 10, 1),
        exam_date_status="ANNOUNCED",
        result_date=None,
        reference_date=today
    )
    assert res["status"] == "APPLICATION_CLOSING_SOON"
    assert res["status_color"] == "orange"
    assert res["is_urgent"] is True
    assert res["days_left_application"] == 5

def test_status_closing_soon_urgent():
    today = date(2026, 8, 12)
    start = date(2026, 7, 1)
    end = date(2026, 8, 13)  # 1 day left -> Red alert
    res = calculate_exam_status(
        application_start=start,
        application_end=end,
        exam_date=date(2026, 10, 1),
        exam_date_status="ANNOUNCED",
        result_date=None,
        reference_date=today
    )
    assert res["status"] == "APPLICATION_CLOSING_SOON"
    assert res["status_color"] == "red"
    assert res["is_urgent"] is True
    assert res["days_left_application"] == 1

def test_status_application_not_started():
    today = date(2026, 8, 12)
    start = date(2026, 9, 1)
    end = date(2026, 10, 1)
    res = calculate_exam_status(
        application_start=start,
        application_end=end,
        exam_date=date(2026, 12, 1),
        exam_date_status="EXPECTED",
        result_date=None,
        reference_date=today
    )
    assert res["status"] == "APPLICATION_NOT_STARTED"
    assert res["status_color"] == "yellow"

def test_status_exam_date_announced():
    today = date(2026, 8, 12)
    start = date(2026, 6, 1)
    end = date(2026, 7, 1)  # closed
    exam_date = date(2026, 9, 15)  # announced in future
    res = calculate_exam_status(
        application_start=start,
        application_end=end,
        exam_date=exam_date,
        exam_date_status="ANNOUNCED",
        result_date=None,
        reference_date=today
    )
    assert res["status"] == "EXAM_DATE_ANNOUNCED"
    assert res["days_left_exam"] == (exam_date - today).days

def test_status_exam_completed():
    today = date(2026, 8, 12)
    exam_date = date(2026, 7, 10)  # past
    res = calculate_exam_status(
        application_start=date(2026, 5, 1),
        application_end=date(2026, 6, 1),
        exam_date=exam_date,
        exam_date_status="ANNOUNCED",
        result_date=None,
        reference_date=today
    )
    assert res["status"] == "EXAM_COMPLETED"
    assert res["status_color"] == "gray"
