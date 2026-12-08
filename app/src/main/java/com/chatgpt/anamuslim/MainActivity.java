
package com.chatgpt.anamuslim;

import android.Manifest;
import android.app.Activity;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

public class MainActivity extends Activity {

    private static final String CHANNEL_ID = "ana_muslim_channel";
    private static final String PREFS = "ana_muslim_alarms";
    private static final String ACTION_ALARM =
            "com.chatgpt.anamuslim.PRAYER_ALARM";

    private static final int LOCATION_REQUEST = 201;

    private WebView webView;
    private GeolocationPermissions.Callback geoCallback;
    private String geoOrigin;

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
        settings.setGeolocationEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);

        webView.setWebViewClient(new WebViewClient());

        webView.setWebChromeClient(new WebChromeClient() {

            @Override
            public void onGeolocationPermissionsShowPrompt(
                    String origin,
                    GeolocationPermissions.Callback callback) {

                boolean granted =
                        checkSelfPermission(
                                Manifest.permission.ACCESS_FINE_LOCATION
                        ) == PackageManager.PERMISSION_GRANTED
                        ||
                        checkSelfPermission(
                                Manifest.permission.ACCESS_COARSE_LOCATION
                        ) == PackageManager.PERMISSION_GRANTED;

                if (granted) {
                    callback.invoke(origin, true, false);
                } else {
                    geoOrigin = origin;
                    geoCallback = callback;

                    requestPermissions(
                            new String[]{
                                    Manifest.permission.ACCESS_FINE_LOCATION,
                                    Manifest.permission.ACCESS_COARSE_LOCATION
                            },
                            LOCATION_REQUEST
                    );
                }
            }
        });

        webView.addJavascriptInterface(
                new AndroidBridge(this),
                "Android"
        );

        setContentView(webView);

        webView.loadUrl(
                "file:///android_asset/index.html"
        );
    }

    public class AndroidBridge {

        private final Activity activity;

        AndroidBridge(Activity activity) {
            this.activity = activity;
        }

        @JavascriptInterface
        public void showMessage(String message) {
            runOnUiThread(() ->
                    Toast.makeText(
                            activity,
                            message,
                            Toast.LENGTH_SHORT
                    ).show()
            );
        }

        @JavascriptInterface
        public void schedulePrayer(
                String prayerName,
                long timeMillis) {

            if (timeMillis <= System.currentTimeMillis()) {
                return;
            }

            scheduleAlarm(
                    activity,
                    prayerName,
                    timeMillis
            );
        }

        @JavascriptInterface
        public void cancelPrayer(String prayerName) {

            SharedPreferences preferences =
                    getSharedPreferences(PREFS, MODE_PRIVATE);

            for (String key : preferences.getAll().keySet()) {

                String value = preferences.getString(key, "");

                if (value != null &&
                        value.startsWith(prayerName + "|")) {

                    try {
                        long time = Long.parseLong(key);

                        cancelAlarm(activity, time);

                        preferences.edit()
                                .remove(key)
                                .apply();

                    } catch (Exception ignored) {
                    }
                }
            }
        }

        @JavascriptInterface
        public void requestExactAlarmPermission() {

            if (Build.VERSION.SDK_INT >= 31) {

                AlarmManager manager =
                        (AlarmManager) activity.getSystemService(
                                ALARM_SERVICE
                        );

                if (manager != null &&
                        !manager.canScheduleExactAlarms()) {

                    runOnUiThread(() -> {

                        Intent intent = new Intent(
                                Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,
                                Uri.parse(
                                        "package:" +
                                        activity.getPackageName()
                                )
                        );

                        activity.startActivity(intent);
                    });
                }
            }
        }
    }

    private static int getRequestCode(long timeMillis) {
        return (int) (timeMillis / 60000L);
    }

    private static PendingIntent createPendingIntent(
            Context context,
            String prayerName,
            long timeMillis) {

        Intent intent = new Intent(
                context,
                PrayerAlarmReceiver.class
        );

        intent.setAction(ACTION_ALARM);

        intent.putExtra("prayer_name", prayerName);
        intent.putExtra("alarm_time", timeMillis);

        return PendingIntent.getBroadcast(
                context,
                getRequestCode(timeMillis),
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT |
                        PendingIntent.FLAG_IMMUTABLE
        );
    }

    private static void scheduleAlarm(
            Context context,
            String prayerName,
            long timeMillis) {

        if (timeMillis <= System.currentTimeMillis()) {
            return;
        }

        AlarmManager manager =
                (AlarmManager) context.getSystemService(
                        ALARM_SERVICE
                );

        if (manager == null) return;

        PendingIntent pendingIntent =
                createPendingIntent(
                        context,
                        prayerName,
                        timeMillis
                );

        try {

            if (Build.VERSION.SDK_INT >= 31 &&
                    !manager.canScheduleExactAlarms()) {

                manager.setAndAllowWhileIdle(
                        AlarmManager.RTC_WAKEUP,
                        timeMillis,
                        pendingIntent
                );

            } else if (Build.VERSION.SDK_INT >= 23) {

                manager.setExactAndAllowWhileIdle(
                        AlarmManager.RTC_WAKEUP,
                        timeMillis,
                        pendingIntent
                );

            } else {

                manager.setExact(
                        AlarmManager.RTC_WAKEUP,
                        timeMillis,
                        pendingIntent
                );
            }

            context.getSharedPreferences(
                    PREFS,
                    Context.MODE_PRIVATE
            ).edit()
                    .putString(
                            Long.toString(timeMillis),
                            prayerName + "|" + timeMillis
                    )
                    .apply();

        } catch (SecurityException e) {

            manager.setAndAllowWhileIdle(
                    AlarmManager.RTC_WAKEUP,
                    timeMillis,
                    pendingIntent
            );
        }
    }

    private static void cancelAlarm(
            Context context,
            long timeMillis) {

        AlarmManager manager =
                (AlarmManager) context.getSystemService(
                        ALARM_SERVICE
                );

        if (manager != null) {

            PendingIntent pendingIntent =
                    createPendingIntent(
                            context,
                            "",
                            timeMillis
                    );

            manager.cancel(pendingIntent);
            pendingIntent.cancel();
        }
    }

    public static class PrayerAlarmReceiver
            extends BroadcastReceiver {

        @Override
        public void onReceive(
                Context context,
                Intent intent) {

            String prayerName =
                    intent.getStringExtra("prayer_name");

            long time =
                    intent.getLongExtra("alarm_time", 0);

            if (time > 0) {

                context.getSharedPreferences(
                        PREFS,
                        Context.MODE_PRIVATE
                ).edit()
                        .remove(Long.toString(time))
                        .apply();
            }

            Intent serviceIntent = new Intent(
                    context,
                    AdhanService.class
            );

            serviceIntent.putExtra(
                    "prayer_name",
                    prayerName
            );

            if (Build.VERSION.SDK_INT >= 26) {
                context.startForegroundService(serviceIntent);
            } else {
                context.startService(serviceIntent);
            }
        }
    }

    public static class BootReceiver
            extends BroadcastReceiver {

        @Override
        public void onReceive(
                Context context,
                Intent intent) {

            if (intent == null) return;

            String action = intent.getAction();

            if (!Intent.ACTION_BOOT_COMPLETED.equals(action)
                    &&
                    !Intent.ACTION_MY_PACKAGE_REPLACED.equals(action)) {
                return;
            }

            SharedPreferences preferences =
                    context.getSharedPreferences(
                            PREFS,
                            Context.MODE_PRIVATE
                    );

            for (String key : preferences.getAll().keySet()) {

                try {

                    long time = Long.parseLong(key);

                    String value =
                            preferences.getString(key, "");

                    if (value == null ||
                            time <= System.currentTimeMillis()) {

                        preferences.edit()
                                .remove(key)
                                .apply();

                        continue;
                    }

                    String prayerName =
                            value.split("\\|", 2)[0];

                    scheduleAlarm(
                            context,
                            prayerName,
                            time
                    );

                } catch (Exception ignored) {
                }
            }
        }
    }

    public static class AdhanService
            extends android.app.Service {

        private MediaPlayer player;

        @Override
        public int onStartCommand(
                Intent intent,
                int flags,
                int startId) {

            createNotificationChannel();

            String prayerName = intent == null
                    ? "الصلاة"
                    : intent.getStringExtra("prayer_name");

            Notification notification;

            if (Build.VERSION.SDK_INT >= 26) {

                notification = new Notification.Builder(
                        this,
                        CHANNEL_ID
                )
                        .setContentTitle("أنا مسلم")
                        .setContentText(
                                "حان الآن موعد صلاة " +
                                (prayerName == null ? "" : prayerName)
                        )
                        .setCategory(Notification.CATEGORY_ALARM)
                        .setSmallIcon(
                                android.R.drawable.ic_lock_idle_alarm
                        )
                        .setOngoing(true)
                        .build();

            } else {

                notification = new Notification.Builder(this)
                        .setContentTitle("أنا مسلم")
                        .setContentText("حان وقت الصلاة")
                        .setSmallIcon(
                                android.R.drawable.ic_lock_idle_alarm
                        )
                        .build();
            }

            startForeground(1001, notification);

            releasePlayer();

            int audioId = getResources().getIdentifier(
                    "adhan_yasser",
                    "raw",
                    getPackageName()
            );

            if (audioId == 0) {
                stopForeground(true);
                stopSelf(startId);
                return START_NOT_STICKY;
            }

            try {

                AudioAttributes attributes =
                        new AudioAttributes.Builder()
                                .setUsage(AudioAttributes.USAGE_ALARM)
                                .setContentType(
                                        AudioAttributes.CONTENT_TYPE_MUSIC
                                )
                                .build();

                player = MediaPlayer.create(
                        this,
                        audioId,
                        null,
                        attributes,
                        0
                );

                if (player == null) {
                    stopForeground(true);
                    stopSelf(startId);
                    return START_NOT_STICKY;
                }

                player.setOnCompletionListener(mp -> {

                    releasePlayer();

                    stopForeground(true);
                    stopSelf(startId);
                });

                player.start();

            } catch (Exception e) {

                releasePlayer();

                stopForeground(true);
                stopSelf(startId);
            }

            return START_NOT_STICKY;
        }

        private void releasePlayer() {

            if (player != null) {

                try {
                    if (player.isPlaying()) {
                        player.stop();
                    }
                } catch (Exception ignored) {
                }

                player.release();
                player = null;
            }
        }

        @Override
        public void onDestroy() {
            releasePlayer();
            stopForeground(true);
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
                            "تنبيهات الصلاة",
                            NotificationManager.IMPORTANCE_HIGH
                    );

            channel.setDescription("تنبيهات وأذان الصلوات");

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
    public void onRequestPermissionsResult(
            int requestCode,
            String[] permissions,
            int[] grantResults) {

        super.onRequestPermissionsResult(
                requestCode,
                permissions,
                grantResults
        );

        if (requestCode == LOCATION_REQUEST &&
                geoCallback != null) {

            boolean granted =
                    checkSelfPermission(
                            Manifest.permission.ACCESS_FINE_LOCATION
                    ) == PackageManager.PERMISSION_GRANTED
                    ||
                    checkSelfPermission(
                            Manifest.permission.ACCESS_COARSE_LOCATION
                    ) == PackageManager.PERMISSION_GRANTED;

            geoCallback.invoke(
                    geoOrigin,
                    granted,
                    false
            );

            geoCallback = null;
            geoOrigin = null;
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
            webView = null;
        }

        super.onDestroy();
    }
}
