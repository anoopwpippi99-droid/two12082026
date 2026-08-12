def test_register_and_login_flow(client):
    # 1. Register new user
    reg_payload = {
        "email": "priya.test@examhub.in",
        "password": "Password@123",
        "full_name": "Priya Test User"
    }
    reg_res = client.post("/api/auth/register", json=reg_payload)
    assert reg_res.status_code == 200
    reg_json = reg_res.json()
    assert "access_token" in reg_json
    assert reg_json["user"]["email"] == "priya.test@examhub.in"

    # 2. Duplicate registration should fail
    dup_res = client.post("/api/auth/register", json=reg_payload)
    assert dup_res.status_code == 400

    # 3. Login
    login_payload = {
        "email": "priya.test@examhub.in",
        "password": "Password@123"
    }
    login_res = client.post("/api/auth/login", json=login_payload)
    assert login_res.status_code == 200
    token = login_res.json()["access_token"]

    # 4. Get Current User /auth/me
    headers = {"Authorization": f"Bearer {token}"}
    me_res = client.get("/api/auth/me", headers=headers)
    assert me_res.status_code == 200
    assert me_res.json()["data"]["email"] == "priya.test@examhub.in"

def test_login_invalid_password(client):
    res = client.post("/api/auth/login", json={"email": "admin@examhub.in", "password": "WrongPassword"})
    assert res.status_code == 401
