import requests
import sys
from datetime import datetime, timedelta
import json

class HealthyDietAPITester:
    def __init__(self, base_url="https://coaching-nutri-vci.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, params=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=params, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    print(f"   Response: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.failed_tests.append({
                    "test": name,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "response": response.text[:200]
                })

            return success, response.json() if success and response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                "test": name,
                "error": str(e)
            })
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test(
            "Root API endpoint",
            "GET",
            "",
            200
        )

    def test_available_slots(self, date_str):
        """Test available slots endpoint"""
        return self.run_test(
            f"Available slots for {date_str}",
            "GET",
            "available-slots",
            200,
            params={"date": date_str}
        )

    def test_create_lead(self):
        """Test lead creation"""
        test_lead = {
            "name": f"Test Lead {datetime.now().strftime('%H%M%S')}",
            "email": f"test{datetime.now().strftime('%H%M%S')}@example.com",
            "phone": "+34 600 123 456",
            "message": "Test message from API testing"
        }
        
        success, response = self.run_test(
            "Create lead",
            "POST",
            "leads",
            200,
            data=test_lead
        )
        return success, response.get('id') if success else None

    def test_create_appointment(self, date_str, time_slot):
        """Test appointment creation"""
        test_appointment = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "email": f"test{datetime.now().strftime('%H%M%S')}@example.com",
            "phone": "+34 600 123 456",
            "date": date_str,
            "time_slot": time_slot,
            "program": "8weeks",
            "notes": "Test appointment from API testing"
        }
        
        success, response = self.run_test(
            f"Create appointment for {date_str} at {time_slot}",
            "POST",
            "appointments",
            200,
            data=test_appointment
        )
        return success, response.get('id') if success else None

    def test_duplicate_appointment(self, date_str, time_slot):
        """Test duplicate appointment creation (should fail with 409)"""
        test_appointment = {
            "name": f"Duplicate Test {datetime.now().strftime('%H%M%S')}",
            "email": f"duplicate{datetime.now().strftime('%H%M%S')}@example.com",
            "phone": "+34 600 123 456",
            "date": date_str,
            "time_slot": time_slot,
            "program": "4weeks",
            "notes": "Duplicate test appointment"
        }
        
        return self.run_test(
            f"Duplicate appointment for {date_str} at {time_slot} (should fail)",
            "POST",
            "appointments",
            409,
            data=test_appointment
        )

    def test_get_appointments(self):
        """Test getting all appointments"""
        return self.run_test(
            "Get all appointments",
            "GET",
            "appointments",
            200
        )

    def test_get_leads(self):
        """Test getting all leads"""
        return self.run_test(
            "Get all leads",
            "GET",
            "leads",
            200
        )

def main():
    print("🚀 Starting Healthy Diet API Testing...")
    print("=" * 50)
    
    # Setup
    tester = HealthyDietAPITester()
    
    # Test dates - tomorrow and day after
    tomorrow = datetime.now() + timedelta(days=1)
    day_after = datetime.now() + timedelta(days=2)
    tomorrow_str = tomorrow.strftime('%Y-%m-%d')
    day_after_str = day_after.strftime('%Y-%m-%d')
    
    # Run tests
    print("\n📋 Testing Basic Endpoints...")
    tester.test_root_endpoint()
    
    print("\n📅 Testing Available Slots...")
    success, slots_data = tester.test_available_slots(tomorrow_str)
    available_slots = slots_data.get('available_slots', []) if success else []
    
    tester.test_available_slots(day_after_str)
    
    print("\n👥 Testing Lead Management...")
    tester.test_create_lead()
    tester.test_get_leads()
    
    print("\n📝 Testing Appointment Management...")
    # Create an appointment if we have available slots
    appointment_id = None
    test_slot = "10:00"  # Default test slot
    if available_slots and len(available_slots) > 0:
        test_slot = available_slots[0]
        success, appointment_id = tester.test_create_appointment(tomorrow_str, test_slot)
    else:
        # Try with default slot anyway
        success, appointment_id = tester.test_create_appointment(tomorrow_str, test_slot)
    
    # Test duplicate appointment (should fail with 409)
    if appointment_id:
        tester.test_duplicate_appointment(tomorrow_str, test_slot)
    
    tester.test_get_appointments()
    
    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.failed_tests:
        print("\n❌ Failed Tests:")
        for failed in tester.failed_tests:
            print(f"   - {failed.get('test', 'Unknown')}")
            if 'error' in failed:
                print(f"     Error: {failed['error']}")
            else:
                print(f"     Expected: {failed.get('expected')}, Got: {failed.get('actual')}")
    
    success_rate = (tester.tests_passed / tester.tests_run) * 100 if tester.tests_run > 0 else 0
    print(f"\n🎯 Success Rate: {success_rate:.1f}%")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())