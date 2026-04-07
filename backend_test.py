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