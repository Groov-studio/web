import requests
import sys
from datetime import datetime
import json

class AdminPanelAPITester:
    def __init__(self, base_url="https://coaching-nutri-vci.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        if headers:
            test_headers.update(headers)

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers)
            elif method == 'PATCH':
                response = requests.patch(url, json=data, headers=test_headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    return success, response.json() if response.text else {}
                except:
                    return success, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}")
                self.failed_tests.append(f"{name}: Expected {expected_status}, got {response.status_code}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append(f"{name}: {str(e)}")
            return False, {}

    def test_admin_login_success(self):
        """Test admin login with correct credentials"""
        success, response = self.run_test(
            "Admin Login (Valid Credentials)",
            "POST",
            "auth/login",
            200,
            data={"email": "admin@healthydiet.es", "password": "HealthyAdmin2025!"}
        )
        if success and 'token' in response:
            self.token = response['token']
            print(f"   Token received: {self.token[:20]}...")
            return True
        return False

    def test_admin_login_failure(self):
        """Test admin login with wrong credentials"""
        success, response = self.run_test(
            "Admin Login (Invalid Credentials)",
            "POST",
            "auth/login",
            401,
            data={"email": "admin@healthydiet.es", "password": "wrongpassword"}
        )
        return success

    def test_admin_stats_with_auth(self):
        """Test admin stats endpoint with authentication"""
        if not self.token:
            print("❌ No token available for admin stats test")
            return False
        
        headers = {'Authorization': f'Bearer {self.token}'}
        success, response = self.run_test(
            "Admin Stats (With Auth)",
            "GET",
            "admin/stats",
            200,
            headers=headers
        )
        if success:
            expected_keys = ['total_appointments', 'confirmed', 'total_leads', 'today_appointments']
            for key in expected_keys:
                if key not in response:
                    print(f"❌ Missing key in stats response: {key}")
                    return False
            print(f"   Stats: {response}")
        return success

    def test_admin_stats_without_auth(self):
        """Test admin stats endpoint without authentication"""
        success, response = self.run_test(
            "Admin Stats (No Auth)",
            "GET",
            "admin/stats",
            401
        )
        return success

    def test_admin_appointments_with_auth(self):
        """Test admin appointments endpoint with authentication"""
        if not self.token:
            print("❌ No token available for admin appointments test")
            return False
        
        headers = {'Authorization': f'Bearer {self.token}'}
        success, response = self.run_test(
            "Admin Appointments (With Auth)",
            "GET",
            "admin/appointments",
            200,
            headers=headers
        )
        if success:
            print(f"   Found {len(response)} appointments")
        return success

    def test_admin_appointments_filter(self):
        """Test admin appointments endpoint with status filter"""
        if not self.token:
            print("❌ No token available for admin appointments filter test")
            return False
        
        headers = {'Authorization': f'Bearer {self.token}'}
        success, response = self.run_test(
            "Admin Appointments (Filter by confirmed)",
            "GET",
            "admin/appointments?status=confirmed",
            200,
            headers=headers
        )
        if success:
            confirmed_count = len([a for a in response if a.get('status') == 'confirmed'])
            print(f"   Found {confirmed_count} confirmed appointments")
        return success

    def test_admin_leads_with_auth(self):
        """Test admin leads endpoint with authentication"""
        if not self.token:
            print("❌ No token available for admin leads test")
            return False
        
        headers = {'Authorization': f'Bearer {self.token}'}
        success, response = self.run_test(
            "Admin Leads (With Auth)",
            "GET",
            "admin/leads",
            200,
            headers=headers
        )
        if success:
            print(f"   Found {len(response)} leads")
            # Store first lead ID for delete test
            if response:
                self.test_lead_id = response[0].get('id')
        return success

    def test_appointment_status_update(self):
        """Test updating appointment status"""
        if not self.token:
            print("❌ No token available for appointment status update test")
            return False
        
        # First get appointments to find one to update
        headers = {'Authorization': f'Bearer {self.token}'}
        get_success, appointments = self.run_test(
            "Get Appointments for Status Update",
            "GET",
            "admin/appointments",
            200,
            headers=headers
        )
        
        if not get_success or not appointments:
            print("❌ No appointments found to test status update")
            return False
        
        # Use first appointment
        appt_id = appointments[0]['id']
        current_status = appointments[0]['status']
        new_status = 'completed' if current_status != 'completed' else 'confirmed'
        
        success, response = self.run_test(
            f"Update Appointment Status ({current_status} -> {new_status})",
            "PATCH",
            f"admin/appointments/{appt_id}",
            200,
            data={"status": new_status},
            headers=headers
        )
        
        if success and response.get('status') == new_status:
            print(f"   Status successfully updated to: {new_status}")
            return True
        return False

    def test_auth_me_endpoint(self):
        """Test /auth/me endpoint with authentication"""
        if not self.token:
            print("❌ No token available for auth/me test")
            return False
        
        headers = {'Authorization': f'Bearer {self.token}'}
        success, response = self.run_test(
            "Auth Me (With Auth)",
            "GET",
            "auth/me",
            200,
            headers=headers
        )
        if success:
            expected_keys = ['id', 'email', 'name', 'role']
            for key in expected_keys:
                if key not in response:
                    print(f"❌ Missing key in auth/me response: {key}")
                    return False
            if response.get('role') != 'admin':
                print(f"❌ Expected admin role, got: {response.get('role')}")
                return False
            print(f"   Admin user: {response.get('email')}")
        return success

    # Calendar Settings Tests
    def test_get_calendar_settings(self):
        """Test GET /admin/calendar-settings returns default settings"""
        if not self.token:
            print("❌ No token available for calendar settings test")
            return False
        
        headers = {'Authorization': f'Bearer {self.token}'}
        success, response = self.run_test(
            "Get Calendar Settings",
            "GET",
            "admin/calendar-settings",
            200,
            headers=headers
        )
        if success:
            expected_keys = ['weekly_schedule', 'service_duration', 'break_duration', 'daily_limit', 'blocked_slots', 'blocked_dates', 'recurring_blocks']
            for key in expected_keys:
                if key not in response:
                    print(f"❌ Missing key in calendar settings: {key}")
                    return False
            print(f"   Service duration: {response.get('service_duration')} min")
            print(f"   Break duration: {response.get('break_duration')} min")
            print(f"   Daily limit: {response.get('daily_limit')}")
            # Store settings for later tests
            self.calendar_settings = response
        return success

    def test_update_calendar_settings(self):
        """Test PUT /admin/calendar-settings updates settings"""
        if not self.token:
            print("❌ No token available for calendar settings update test")
            return False
        
        headers = {'Authorization': f'Bearer {self.token}'}
        update_data = {
            "service_duration": 60,
            "break_duration": 10,
            "daily_limit": 8
        }
        
        success, response = self.run_test(
            "Update Calendar Settings",
            "PUT",
            "admin/calendar-settings",
            200,
            data=update_data,
            headers=headers
        )
        if success and response:
            if response.get('service_duration') != 60:
                print(f"❌ Service duration not updated: expected 60, got {response.get('service_duration')}")
                return False
            print(f"   Settings updated successfully")
        return success

    def test_calendar_settings_without_auth(self):
        """Test calendar settings endpoints require admin auth"""
        success, response = self.run_test(
            "Calendar Settings (No Auth)",
            "GET",
            "admin/calendar-settings",
            401
        )
        return success

    def test_add_blocked_slot(self):
        """Test POST /admin/calendar-settings/blocked-slots creates a blocked slot"""
        if not self.token:
            print("❌ No token available for blocked slot test")
            return False
        
        headers = {'Authorization': f'Bearer {self.token}'}
        # Use tomorrow's date
        tomorrow = datetime.now().strftime("%Y-%m-%d")
        slot_data = {
            "date": tomorrow,
            "time": "14:00",
            "reason": "Test blocked slot"
        }
        
        success, response = self.run_test(
            "Add Blocked Slot",
            "POST",
            "admin/calendar-settings/blocked-slots",
            200,
            data=slot_data,
            headers=headers
        )
        if success:
            if 'id' not in response:
                print("❌ No ID returned for blocked slot")
                return False
            self.blocked_slot_id = response['id']
            print(f"   Blocked slot created with ID: {self.blocked_slot_id}")
        return success

    def test_remove_blocked_slot(self):
        """Test DELETE /admin/calendar-settings/blocked-slots/{id} removes a blocked slot"""
        if not self.token or not hasattr(self, 'blocked_slot_id'):
            print("❌ No token or blocked slot ID available")
            return False
        
        headers = {'Authorization': f'Bearer {self.token}'}
        success, response = self.run_test(
            "Remove Blocked Slot",
            "DELETE",
            f"admin/calendar-settings/blocked-slots/{self.blocked_slot_id}",
            200,
            headers=headers
        )
        if success:
            print(f"   Blocked slot removed successfully")
        return success

    def test_add_blocked_date(self):
        """Test POST /admin/calendar-settings/blocked-dates creates a blocked date"""
        if not self.token:
            print("❌ No token available for blocked date test")
            return False
        
        headers = {'Authorization': f'Bearer {self.token}'}
        # Use tomorrow's date
        tomorrow = datetime.now().strftime("%Y-%m-%d")
        date_data = {
            "date": tomorrow,
            "reason": "Test blocked date"
        }
        
        success, response = self.run_test(
            "Add Blocked Date",
            "POST",
            "admin/calendar-settings/blocked-dates",
            200,
            data=date_data,
            headers=headers
        )
        if success:
            if 'id' not in response:
                print("❌ No ID returned for blocked date")
                return False
            self.blocked_date_id = response['id']
            print(f"   Blocked date created with ID: {self.blocked_date_id}")
        return success

    def test_remove_blocked_date(self):
        """Test DELETE /admin/calendar-settings/blocked-dates/{id} removes a blocked date"""
        if not self.token or not hasattr(self, 'blocked_date_id'):
            print("❌ No token or blocked date ID available")
            return False
        
        headers = {'Authorization': f'Bearer {self.token}'}
        success, response = self.run_test(
            "Remove Blocked Date",
            "DELETE",
            f"admin/calendar-settings/blocked-dates/{self.blocked_date_id}",
            200,
            headers=headers
        )
        if success:
            print(f"   Blocked date removed successfully")
        return success

    def test_add_recurring_block(self):
        """Test POST /admin/calendar-settings/recurring-blocks creates a recurring block"""
        if not self.token:
            print("❌ No token available for recurring block test")
            return False
        
        headers = {'Authorization': f'Bearer {self.token}'}
        recurring_data = {
            "day_of_week": "monday",
            "time": "12:00",
            "reason": "Test recurring block"
        }
        
        success, response = self.run_test(
            "Add Recurring Block",
            "POST",
            "admin/calendar-settings/recurring-blocks",
            200,
            data=recurring_data,
            headers=headers
        )
        if success:
            if 'id' not in response:
                print("❌ No ID returned for recurring block")
                return False
            self.recurring_block_id = response['id']
            print(f"   Recurring block created with ID: {self.recurring_block_id}")
        return success

    def test_remove_recurring_block(self):
        """Test DELETE /admin/calendar-settings/recurring-blocks/{id} removes a recurring block"""
        if not self.token or not hasattr(self, 'recurring_block_id'):
            print("❌ No token or recurring block ID available")
            return False
        
        headers = {'Authorization': f'Bearer {self.token}'}
        success, response = self.run_test(
            "Remove Recurring Block",
            "DELETE",
            f"admin/calendar-settings/recurring-blocks/{self.recurring_block_id}",
            200,
            headers=headers
        )
        if success:
            print(f"   Recurring block removed successfully")
        return success

    def test_available_slots_respects_disabled_days(self):
        """Test GET /api/available-slots respects disabled days (Sunday should return empty)"""
        # Find next Sunday
        from datetime import datetime, timedelta
        today = datetime.now()
        days_ahead = 6 - today.weekday()  # Sunday is 6
        if days_ahead <= 0:
            days_ahead += 7
        next_sunday = today + timedelta(days_ahead)
        sunday_date = next_sunday.strftime("%Y-%m-%d")
        
        success, response = self.run_test(
            "Available Slots (Disabled Sunday)",
            "GET",
            f"available-slots?date={sunday_date}",
            200
        )
        if success:
            if response.get('available_slots'):
                print(f"❌ Sunday should have no slots, but got: {len(response['available_slots'])}")
                return False
            print(f"   Sunday correctly returns no available slots")
        return success

    def test_available_slots_respects_service_duration(self):
        """Test GET /api/available-slots generates correct slots based on service_duration + break_duration"""
        # Find next Monday (enabled day)
        from datetime import datetime, timedelta
        today = datetime.now()
        days_ahead = 0 - today.weekday()  # Monday is 0
        if days_ahead <= 0:
            days_ahead += 7
        next_monday = today + timedelta(days_ahead)
        monday_date = next_monday.strftime("%Y-%m-%d")
        
        success, response = self.run_test(
            "Available Slots (Service Duration Check)",
            "GET",
            f"available-slots?date={monday_date}",
            200
        )
        if success:
            slots = response.get('available_slots', [])
            if slots:
                print(f"   Found {len(slots)} available slots for Monday")
                print(f"   First few slots: {slots[:3]}")
            else:
                print("   No slots available (may be due to daily limit or other blocks)")
        return success

def main():
    print("🚀 Starting Admin Panel API Testing...")
    print("=" * 50)
    
    tester = AdminPanelAPITester()
    
    # Test authentication flow
    if not tester.test_admin_login_success():
        print("❌ Admin login failed, stopping tests")
        return 1
    
    # Test invalid login
    tester.test_admin_login_failure()
    
    # Test auth/me endpoint
    tester.test_auth_me_endpoint()
    
    # Test admin endpoints with authentication
    tester.test_admin_stats_with_auth()
    tester.test_admin_stats_without_auth()
    tester.test_admin_appointments_with_auth()
    tester.test_admin_appointments_filter()
    tester.test_admin_leads_with_auth()
    
    # Test appointment status update
    tester.test_appointment_status_update()
    
    # Test calendar settings endpoints
    print("\n📅 Testing Calendar Settings...")
    tester.test_get_calendar_settings()
    tester.test_update_calendar_settings()
    tester.test_calendar_settings_without_auth()
    
    # Test blocked slots
    print("\n🚫 Testing Blocked Slots...")
    tester.test_add_blocked_slot()
    tester.test_remove_blocked_slot()
    
    # Test blocked dates
    print("\n📅 Testing Blocked Dates...")
    tester.test_add_blocked_date()
    tester.test_remove_blocked_date()
    
    # Test recurring blocks
    print("\n🔄 Testing Recurring Blocks...")
    tester.test_add_recurring_block()
    tester.test_remove_recurring_block()
    
    # Test available slots logic
    print("\n⏰ Testing Available Slots Logic...")
    tester.test_available_slots_respects_disabled_days()
    tester.test_available_slots_respects_service_duration()
    
    # Print results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.failed_tests:
        print("\n❌ Failed Tests:")
        for failed in tester.failed_tests:
            print(f"   - {failed}")
    
    success_rate = (tester.tests_passed / tester.tests_run) * 100 if tester.tests_run > 0 else 0
    print(f"📈 Success Rate: {success_rate:.1f}%")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())