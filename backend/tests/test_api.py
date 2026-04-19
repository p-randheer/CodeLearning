"""Backend API tests for Randheer Ponnamkunnath personal brand site"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')


# Health endpoints
class TestHealth:
    def test_root_returns_message(self):
        r = requests.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        data = r.json()
        assert "message" in data

    def test_health_returns_ok(self):
        r = requests.get(f"{BASE_URL}/api/health")
        assert r.status_code == 200
        assert r.json()["status"] == "ok"
        assert "timestamp" in r.json()


# Contact endpoints
class TestContact:
    def test_create_contact_valid(self):
        payload = {"name": "TEST_User", "email": "test@example.com", "message": "Hello there"}
        r = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 201
        data = r.json()
        assert "id" in data
        assert data["email_sent"] == False
        assert "_id" not in data
        # timestamps should be ISO strings in response (FastAPI serializes datetime)
        assert "created_at" in data

    def test_create_contact_invalid_email(self):
        payload = {"name": "Test", "email": "not-an-email", "message": "Hi"}
        r = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 422

    def test_create_contact_missing_fields(self):
        r = requests.post(f"{BASE_URL}/api/contact", json={"name": "Test"})
        assert r.status_code == 422

    def test_list_contact_messages(self):
        r = requests.get(f"{BASE_URL}/api/contact")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        if data:
            assert "_id" not in data[0]


# Bookings endpoints
class TestBookings:
    def test_create_booking_strategy_sprint(self):
        payload = {
            "service": "strategy_sprint",
            "name": "TEST_Booker",
            "email": "booker@example.com",
            "challenge": "Need product strategy help"
        }
        r = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        assert r.status_code == 201
        data = r.json()
        assert data["service"] == "strategy_sprint"
        assert data["email_sent"] == False
        assert "_id" not in data
        assert "id" in data

    def test_create_booking_coaching(self):
        payload = {
            "service": "coaching",
            "name": "TEST_Coach",
            "email": "coach@example.com",
            "challenge": "Need coaching"
        }
        r = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        assert r.status_code == 201

    def test_create_booking_mentoring(self):
        payload = {
            "service": "mentoring",
            "name": "TEST_Mentor",
            "email": "mentor@example.com",
            "challenge": "Need mentoring"
        }
        r = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        assert r.status_code == 201

    def test_create_booking_invalid_service(self):
        payload = {
            "service": "invalid_service",
            "name": "Test",
            "email": "test@example.com",
            "challenge": "test"
        }
        r = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        assert r.status_code == 422

    def test_list_bookings(self):
        r = requests.get(f"{BASE_URL}/api/bookings")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        if data:
            assert "_id" not in data[0]

    def test_booking_persists_in_db(self):
        """Create booking then verify it appears in list"""
        payload = {
            "service": "strategy_sprint",
            "name": "TEST_PersistCheck",
            "email": "persist@example.com",
            "challenge": "Persistence check"
        }
        r = requests.post(f"{BASE_URL}/api/bookings", json=payload)
        assert r.status_code == 201
        booking_id = r.json()["id"]

        # Verify in list
        list_r = requests.get(f"{BASE_URL}/api/bookings")
        ids = [b["id"] for b in list_r.json()]
        assert booking_id in ids
