
package com.chatgpt.anamuslim;

import android.Manifest;
import android.app.Activity;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.util.Calendar;

public class MainActivity extends Activity {

    private WebView webView;

    private static final String CHANNEL_ID = "ana_muslim_channel";
    private static final String CHANNEL_NAME = "تنبيهات الصلاة";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        createNotificationChannel();
        requestNotificationPermission();
        setupWebView();
    }

    private void setupWebView() {
        webView = new WebView(this);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(false);

        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient());

        webView.addJavascriptInterface(
                new AndroidBridge(this),
                "Android"
        );

        setContentView(webView);

        webView.loadUrl("file:///android_asset/index.html");
    }

    public class AndroidBridge {

        private final Context context;

        AndroidBridge(Context context) {
            this.context = context;
        }

        @JavascriptInterface
        public void showMessage(String message) {
            runOnUiThread(() ->
                    Toast.makeText(
                            context,
                            message,
                            Toast.LENGTH_SHORT
                    ).show()
            );
        }

        @JavascriptInterface
        public void schedulePrayer(String prayerName, long timeMillis) {
            if (timeMillis <= System.currentTimeMillis()) {
                return;
            }

            Intent intent = new Intent(
                    context,
                    PrayerAlarmReceiver.class
            );

            intent.setAction("com.chatgpt.anamuslim.PRAYER_ALARM");
            intent.putExtra("prayer_name", prayerName);

            int requestCode = prayerName.hashCode();

            PendingIntent pendingIntent = PendingIntent.getBroadcast(
                    context,
                    requestCode,
                    intent,
                    PendingIntent.FLAG_UPDATE_CURRENT |
                            (Build.VERSION.SDK_INT >= 23
                                    ? PendingIntent.FLAG_IMMUTABLE : 0)
            );

            AlarmManager alarmManager =
                    (AlarmManager) context.getSystemService(
                            Context.ALARM_SERVICE
                    );

            if (alarmManager == null) return;

            try {
                if (Build.VERSION.SDK_INT >= 23) {
                    alarmManager.setExactAndAllowWhileIdle(
                            AlarmManager.RTC_WAKEUP,
                            timeMillis,
                            pendingIntent
                    );
                } else {
                    alarmManager.setExact(
                            AlarmManager.RTC_WAKEUP,
                            timeMillis,
                            pendingIntent
                    );
                }
            } catch (SecurityException e) {
                runOnUiThread(() ->
                        Toast.makeText(
                                context,
                                "يرجى السماح بالتنبيهات الدقيقة",
                                Toast.LENGTH_LONG
                        ).show()
                );
            }
        }

        @JavascriptInterface
        public void cancelPrayer(String prayerName) {
            Intent intent = new Intent(
                    context,
                    PrayerAlarmReceiver.class
            );

            intent.setAction("com.chatgpt.anamuslim.PRAYER_ALARM");

            PendingIntent pendingIntent = PendingIntent.getBroadcast(
                    context,
                    prayerName.hashCode(),
                    intent,
                    PendingIntent.FLAG_UPDATE_CURRENT |
                            (Build.VERSION.SDK_INT >= 23
                                    ? PendingIntent.FLAG_IMMUTABLE : 0)
            );

            AlarmManager alarmManager =
                    (AlarmManager) context.getSystemService(
                            Context.ALARM_SERVICE
                    );

            if (alarmManager != null) {
                alarmManager.cancel(pendingIntent);
            }
        }

        @JavascriptInterface
        public void requestExactAlarmPermission() {
            if (Build.VERSION.SDK_INT >= 31) {
                AlarmManager manager =
                        (AlarmManager) context.getSystemService(
                                Context.ALARM_SERVICE
                        );

                if (manager != null &&
                        !manager.canScheduleExactAlarms()) {

                    Intent intent = new Intent(
                            Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,
                            Uri.parse("package:" + context.getPackageName())
                    );

                    startActivity(intent);
                }
            }
        }
    }

    public static class PrayerAlarmReceiver
            extends android.content.BroadcastReceiver {

        @Override
        public void onReceive(Context context, Intent intent) {
            String prayerName = intent.getStringExtra("prayer_name");

            Intent serviceIntent = new Intent(
                    context,
                    AdhanService.class
            );

            serviceIntent.putExtra("prayer_name", prayerName);

            if (Build.VERSION.SDK_INT >= 26) {
                context.startForegroundService(serviceIntent);
            } else {
                context.startService(serviceIntent);
            }
        }
    }

    public static class AdhanService
            extends android.app.Service {

        private android.media.MediaPlayer player;

        @Override
        public int onStartCommand(
                Intent intent,
                int flags,
                int startId
        ) {
            createNotificationChannelForService();

            Notification notification =
                    new Notification.Builder(this, CHANNEL_ID)
                            .setContentTitle("أنا مسلم")
                            .setContentText("حان وقت الصلاة")
                            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
                            .setOngoing(true)
                            .build();

            startForeground(1001, notification);

            int audioId = getResources().getIdentifier(
                    "adhan_yasser",
                    "raw",
                    getPackageName()
            );

            if (audioId == 0) {
                stopSelf();
                return START_NOT_STICKY;
            }

            try {
                player = android.media.MediaPlayer.create(this, audioId);

                if (player == null) {
                    stopSelf();
                    return START_NOT_STICKY;
                }

                player.setOnCompletionListener(mp -> stopSelf());
                player.start();

            } catch (Exception e) {
                stopSelf();
            }

            return START_NOT_STICKY;
        }

        private void createNotificationChannelForService() {
            if (Build.VERSION.SDK_INT >= 26) {
                NotificationChannel channel =
                        new NotificationChannel(
                                CHANNEL_ID,
                                CHANNEL_NAME,
                                NotificationManager.IMPORTANCE_HIGH
                        );

                NotificationManager manager =
                        getSystemService(NotificationManager.class);

                if (manager != null) {
                    manager.createNotificationChannel(channel);
                }
            }
        }

        @Override
        public void onDestroy() {
            if (player != null) {
                if (player.isPlaying()) {
                    player.stop();
                }
                player.release();
                player = null;
            }

            super.onDestroy();
        }

        @Override
        public android.os.IBinder onBind(Intent intent) {
            return null;
        }
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel channel =
                    new NotificationChannel(
                            CHANNEL_ID,
                            CHANNEL_NAME,
                            NotificationManager.IMPORTANCE_HIGH
                    );

            NotificationManager manager =
                    getSystemService(NotificationManager.class);

            if (manager != null) {
                manager.createNotificationChannel(channel);
            }
        }
    }

    private void requestNotificationPermission() {
        if (Build.VERSION.SDK_INT >= 33 &&
                checkSelfPermission(
                        Manifest.permission.POST_NOTIFICATIONS
                ) != PackageManager.PERMISSION_GRANTED) {

            requestPermissions(
                    new String[]{
                            Manifest.permission.POST_NOTIFICATIONS
                    },
                    100
            );
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }
}
