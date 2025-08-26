import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';

class FirebaseService {
  static final FirebaseFirestore _firestore = FirebaseFirestore.instance;
  static const String _collection = 'admissions';

  // Submit admission form
  static Future<String> submitAdmissionForm({
    required String fullName,
    required String email,
    required String phone,
    required String course,
    required String qualification,
    required String dateOfBirth,
    required String address,
    required String city,
    required String state,
    String? userId,
    String? userFcmToken,
  }) async {
    try {
      // Validate required fields
      if (fullName.trim().isEmpty ||
          email.trim().isEmpty ||
          phone.trim().isEmpty ||
          course.trim().isEmpty) {
        throw Exception('Please fill all required fields');
      }

      // Validate email format
      if (!RegExp(r'^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$').hasMatch(email)) {
        throw Exception('Please enter a valid email address');
      }

      // Create admission data
      Map<String, dynamic> admissionData = {
        'fullName': fullName.trim(),
        'email': email.trim().toLowerCase(),
        'phone': phone.trim(),
        'course': course.trim(),
        'qualification': qualification.trim(),
        'dateOfBirth': dateOfBirth.trim(),
        'address': address.trim(),
        'city': city.trim(),
        'state': state.trim(),
        'submittedAt': FieldValue.serverTimestamp(),
        'status': 'pending',
        'userId': userId,
        'userFcmToken': userFcmToken,
        'applicationNumber': _generateApplicationNumber(),
      };

      // Add document to Firestore
      DocumentReference docRef = await _firestore
          .collection(_collection)
          .add(admissionData);

      return docRef.id;
    } on FirebaseException catch (e) {
      throw Exception('Firebase error: ${e.message}');
    } catch (e) {
      throw Exception('Failed to submit application: ${e.toString()}');
    }
  }

  // Generate unique application number
  static String _generateApplicationNumber() {
    DateTime now = DateTime.now();
    String timestamp = now.millisecondsSinceEpoch.toString();
    return 'APP${timestamp.substring(timestamp.length - 8)}';
  }

  // Get all admissions (for admin panel)
  static Future<List<Map<String, dynamic>>> getAllAdmissions() async {
    try {
      QuerySnapshot querySnapshot = await _firestore
          .collection(_collection)
          .orderBy('submittedAt', descending: true)
          .get();

      return querySnapshot.docs.map((doc) {
        Map<String, dynamic> data = doc.data() as Map<String, dynamic>;
        data['id'] = doc.id;

        // Handle Timestamp conversion for UI display
        if (data['submittedAt'] != null && data['submittedAt'] is Timestamp) {
          data['submittedAtFormatted'] = (data['submittedAt'] as Timestamp)
              .toDate();
        }

        return data;
      }).toList();
    } on FirebaseException catch (e) {
      throw Exception('Firebase error: ${e.message}');
    } catch (e) {
      throw Exception('Failed to fetch admissions: ${e.toString()}');
    }
  }

  // Get admission by ID
  static Future<Map<String, dynamic>?> getAdmissionById(String id) async {
    try {
      if (id.trim().isEmpty) {
        throw Exception('Invalid admission ID');
      }

      DocumentSnapshot doc = await _firestore
          .collection(_collection)
          .doc(id)
          .get();

      if (doc.exists && doc.data() != null) {
        Map<String, dynamic> data = doc.data() as Map<String, dynamic>;
        data['id'] = doc.id;

        // Handle Timestamp conversion
        if (data['submittedAt'] != null && data['submittedAt'] is Timestamp) {
          data['submittedAtFormatted'] = (data['submittedAt'] as Timestamp)
              .toDate();
        }

        return data;
      }
      return null;
    } on FirebaseException catch (e) {
      throw Exception('Firebase error: ${e.message}');
    } catch (e) {
      throw Exception('Failed to fetch admission: ${e.toString()}');
    }
  }

  // Get admissions by user ID
  static Future<List<Map<String, dynamic>>> getAdmissionsByUserId(
    String userId,
  ) async {
    try {
      if (userId.trim().isEmpty) {
        throw Exception('Invalid user ID');
      }

      QuerySnapshot querySnapshot = await _firestore
          .collection(_collection)
          .where('userId', isEqualTo: userId)
          .orderBy('submittedAt', descending: true)
          .get();

      return querySnapshot.docs.map((doc) {
        Map<String, dynamic> data = doc.data() as Map<String, dynamic>;
        data['id'] = doc.id;

        if (data['submittedAt'] != null && data['submittedAt'] is Timestamp) {
          data['submittedAtFormatted'] = (data['submittedAt'] as Timestamp)
              .toDate();
        }

        return data;
      }).toList();
    } on FirebaseException catch (e) {
      throw Exception('Firebase error: ${e.message}');
    } catch (e) {
      throw Exception('Failed to fetch user admissions: ${e.toString()}');
    }
  }
}
