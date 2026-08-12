def test_list_exams_with_pagination(client):
    res = client.get("/api/exams?page=1&page_size=5")
    assert res.status_code == 200
    data = res.json()
    assert "data" in data
    assert "pagination" in data
    assert len(data["data"]) <= 5
    assert data["pagination"]["total"] > 0

def test_search_exams(client):
    res = client.get("/api/exams?q=railway")
    assert res.status_code == 200
    items = res.json()["data"]
    assert len(items) > 0
    assert any("RRB" in item["short_name"] or "Railway" in item["organization"] for item in items)

def test_get_categories_with_exam_count(client):
    res = client.get("/api/categories")
    assert res.status_code == 200
    categories = res.json()["data"]
    assert len(categories) > 0
    # Check that SSC and Railway categories exist with exam counts
    slugs = [c["slug"] for c in categories]
    assert "ssc" in slugs
    assert "railway" in slugs

def test_get_exam_detail_with_syllabi_and_papers(client):
    # Fetch SSC CGL
    res = client.get("/api/exams/ssc-cgl-2026")
    assert res.status_code == 200
    exam = res.json()["data"]
    assert exam["slug"] == "ssc-cgl-2026"
    assert exam["source_name"] is not None
    assert exam["source_url"] is not None
    assert len(exam["syllabi"]) > 0
    assert len(exam["question_papers"]) > 0

def test_exam_timeline_endpoint(client):
    res = client.get("/api/exams/timeline?limit=10")
    assert res.status_code == 200
    milestones = res.json()["data"]
    assert isinstance(milestones, list)
    assert len(milestones) > 0
    assert "event_label" in milestones[0]

def test_exam_stats_endpoint(client):
    res = client.get("/api/exams/stats")
    assert res.status_code == 200
    stats = res.json()["data"]
    assert stats["total_exams"] > 0
    assert "applications_open" in stats
    assert "exam_dates_announced" in stats
