def test_bookmark_lifecycle(client):
    # 1. Login student
    login_res = client.post("/api/auth/login", json={"email": "student@examhub.in", "password": "Student@12345"})
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 2. Get an exam
    exams_res = client.get("/api/exams?page=1&page_size=1")
    exam_id = exams_res.json()["data"][0]["id"]

    # 3. Toggle bookmark
    bk_res = client.post(f"/api/bookmarks/exam/{exam_id}", headers=headers)
    assert bk_res.status_code == 200
    is_bk = bk_res.json()["data"]["is_bookmarked"]

    # 4. Check user dashboard
    dash_res = client.get("/api/users/me/dashboard", headers=headers)
    assert dash_res.status_code == 200
    dash_data = dash_res.json()["data"]
    assert "saved_exams" in dash_data
