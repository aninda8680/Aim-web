rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    /*
     * =====================================================
     * COMMON HELPERS
     * =====================================================
     */

    function isSignedIn() {
      return request.auth != null;
    }

    function isSelf(userId) {
      return request.auth != null &&
             request.auth.uid == userId;
    }

    function isAdmin() {
      return request.auth != null &&
             exists(
               /databases/$(database)/documents/admins/$(request.auth.uid)
             );
    }

    /*
     * =====================================================
     * ADMIN COLLECTION
     * =====================================================
     */

    match /admins/{adminId} {

      allow read: if request.auth != null &&
                   request.auth.uid == adminId;

      allow create, update, delete: if false;
    }

    /*
     * =====================================================
     * EXISTING WIDGETS
     * =====================================================
     */

    match /widgets/{widgetId} {

      allow list: if true;

      allow read: if resource.data.visibility == "PUBLIC"
                  || (
                      request.auth != null &&
                      request.auth.uid == resource.data.ownerUid
                  );

      allow create: if request.auth != null &&
                    request.auth.uid ==
                    request.resource.data.ownerUid;

      allow update, delete: if request.auth != null &&
                            request.auth.uid ==
                            resource.data.ownerUid;
    }

    /*
     * =====================================================
     * EXISTING USERS COLLECTION
     * =====================================================
     */

    match /users/{userId} {

      allow read, write: if isSelf(userId) || isAdmin();

      match /widgets/{widgetId} {

        allow read: if resource.data.visibility == "PUBLIC";

        allow read, write: if isSelf(userId) || isAdmin();
      }

      match /datasources/{dataSourceId} {
        allow read, write: if isSelf(userId) || isAdmin();
      }

      match /fences/{fenceId} {
        allow read, write: if isSelf(userId) || isAdmin();
      }

      match /markers/{markerId} {
        allow read, write: if isSelf(userId) || isAdmin();
      }
    }

    /*
     * =====================================================
     * CONFIG
     * =====================================================
     */

    match /config/{docId} {
      allow read: if true;
    }

    /*
     * =====================================================
     * SAAYA CUSTOMERS
     * =====================================================
     */

    match /customers/{userId} {

      allow read: if isSelf(userId) || isAdmin();

      allow write: if isSelf(userId) || isAdmin();
    }

    /*
     * =====================================================
     * DEVICES
     * =====================================================
     */

    match /devices/{deviceId} {

      allow read: if isSignedIn();

      allow create: if isAdmin() ||
                    (
                      isSignedIn() &&
                      request.resource.data.owner ==
                      request.auth.uid
                    );

      allow update: if isAdmin() ||
                    (
                      isSignedIn() &&
                      (
                        !resource.data.keys().hasAny(['owner']) ||
                        resource.data.owner == null
                      ) &&
                      request.resource.data.owner ==
                      request.auth.uid
                    );

      allow delete: if isAdmin();

      /*
       * Device ownership details
       */

      match /details/{ownerUserId} {

        allow read, write:
          if isSelf(ownerUserId) || isAdmin();
      }

      /*
       * Live telemetry
       */

      match /live/{docId} {

        allow read:
          if isSignedIn() || isAdmin();

        allow write:
          if isAdmin();
      }

      /*
       * Device Readings
       * FIX ADDED HERE
       */
       
       match /status/{docId} {

        allow read:
          if isSignedIn();

        allow write:
          if isAdmin();
      }

      match /readings/{readingId} {

        allow read:
          if isSignedIn() || isAdmin();

        allow write:
          if isAdmin();
      }

      /*
       * Daily summaries
       */

      match /dailySummaries/{summaryId} {

        allow read:
          if isSignedIn() || isAdmin();

        allow write:
          if isAdmin();
      }

      /*
       * Monthly summaries
       */

      match /monthlySummaries/{summaryId} {

        allow read:
          if isSignedIn() || isAdmin();

        allow write:
          if isAdmin();
      }

      /*
       * Monthly analytics
       */

      match /monthly/{monthId} {

        allow read:
          if isSignedIn() || isAdmin();

        allow write:
          if isAdmin();
      }

      /*
       * Yearly analytics
       */

      match /yearly/{yearId} {

        allow read:
          if isSignedIn() || isAdmin();

        allow write:
          if isAdmin();
      }
    }
  }
}