def test_list_and_run_collectors(client):
    # 1. List registered collectors
    res = client.get("/api/collectors")
    assert res.status_code == 200
    collectors = res.json()["data"]
    assert len(collectors) >= 5

    # 2. Run SSC collector
    run_res = client.post("/api/collectors/run/ssc")
    assert run_res.status_code == 200
    report = run_res.json()["data"]
    assert report["status"] == "SUCCESS"
    assert report["items_found"] > 0

    # 3. Check collector logs
    logs_res = client.get("/api/collectors/logs")
    assert logs_res.status_code == 200
    assert len(logs_res.json()["data"]) > 0
