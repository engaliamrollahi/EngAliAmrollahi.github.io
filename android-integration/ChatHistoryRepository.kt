package com.example.data.repository

import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.Query
import kotlinx.coroutines.tasks.await

/**
 * نمونه اتصال Android به همان ساختار Firestore وب:
 * users/{uid}/conversations/{conversationId}/messages/{messageId}
 * این فایل را پس از فعال‌سازی Firebase Auth و Firestore در پروژه Android وارد کنید.
 */
class ChatHistoryRepository(private val firestore: FirebaseFirestore = FirebaseFirestore.getInstance()) {
    private fun conversations(uid: String) = firestore.collection("users").document(uid).collection("conversations")
    private fun messages(uid: String, conversationId: String) = conversations(uid).document(conversationId).collection("messages")

    suspend fun createConversation(uid: String, title: String, platform: String = "android"): String {
        val ref = conversations(uid).add(mapOf(
            "title" to title.take(90), "createdAt" to com.google.firebase.firestore.FieldValue.serverTimestamp(),
            "updatedAt" to com.google.firebase.firestore.FieldValue.serverTimestamp(), "platform" to platform
        )).await()
        return ref.id
    }

    suspend fun appendMessage(uid: String, conversationId: String, role: String, text: String, platform: String = "android") {
        require(role == "user" || role == "model") { "role must be user or model" }
        messages(uid, conversationId).add(mapOf(
            "role" to role, "text" to text, "createdAt" to com.google.firebase.firestore.FieldValue.serverTimestamp(), "platform" to platform
        )).await()
        conversations(uid).document(conversationId).update("updatedAt", com.google.firebase.firestore.FieldValue.serverTimestamp()).await()
    }

    suspend fun loadMessages(uid: String, conversationId: String): List<Map<String, Any>> =
        messages(uid, conversationId).orderBy("createdAt", Query.Direction.ASCENDING).limit(100).get().await()
            .documents.mapNotNull { it.data }

    suspend fun loadConversations(uid: String): List<Map<String, Any>> =
        conversations(uid).orderBy("updatedAt", Query.Direction.DESCENDING).limit(30).get().await()
            .documents.mapNotNull { document -> document.data + ("id" to document.id) }
}
