# اتصال تاریخچه گفت‌وگو بین سایت و اپلیکیشن اندروید

این بسته یک نمونه `ChatHistoryRepository.kt` ارائه می‌کند که از همان مسیرهای Firestore نسخه وب استفاده می‌کند. در مخزن Android فعلی، وابستگی‌های Firebase Auth و Firestore در `app/build.gradle.kts` کامنت شده‌اند و ورود کاربر نیز هنوز به این مخزن تاریخچه متصل نیست؛ بنابراین این فایل به‌تنهایی به معنای فعال‌شدن همگام‌سازی در APK نیست.

## مراحل اتصال در Android Studio
1. در Firebase Console همان پروژه‌ای را انتخاب کنید که برای سایت پیکربندی می‌شود.
2. Firebase Authentication را فعال و ورود Google را برای Android نیز تنظیم کنید.
3. Firestore را ایجاد و فایل `assets/firebase/firestore.rules` همین بسته را منتشر کنید.
4. در `gradle/libs.versions.toml` aliasهای Firebase Auth و Firestore را با نسخه‌های هماهنگ Firebase BoM اضافه کنید؛ سپس آن‌ها را در `app/build.gradle.kts` فعال کنید. در صورت استفاده از `await()`، وابستگی `kotlinx-coroutines-play-services` نیز لازم است.
5. فایل `ChatHistoryRepository.kt` را به package مناسب پروژه اندروید منتقل کنید.
6. پس از ورود موفق، `FirebaseAuth.getInstance().currentUser?.uid` را به متدهای repository بدهید. از همان UID و مسیرها استفاده کنید تا گفت‌وگوهای وب و اندروید یکی باشند.
7. برای پاسخ‌های Gemini در Android، پیام‌های `role=user` و `role=model` را به history مدل تبدیل کنید و هر دو سمت مکالمه را با `appendMessage` ذخیره کنید.

## قالب داده مشترک
- `users/{uid}/conversations/{conversationId}`: `title`, `createdAt`, `updatedAt`, `platform`
- `users/{uid}/conversations/{conversationId}/messages/{messageId}`: `role`, `text`, `createdAt`, `platform`

هر دو پلتفرم باید همان Firebase project را استفاده کنند. Rules فقط مالکیت کاربر را کنترل می‌کند؛ Firebase App Check و محدودیت‌های استفاده نیز باید در Console فعال شوند.
