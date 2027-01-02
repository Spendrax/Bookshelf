package com.spendrax.listeningtest;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ComponentName;
import android.content.Intent;
import android.media.MediaMetadata;
import android.media.session.MediaController;
import android.media.session.MediaSession;
import android.media.session.MediaSessionManager;
import android.media.session.PlaybackState;
import android.os.Bundle;
import android.os.Handler;
import android.os.SystemClock;
import android.provider.Settings;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;
import java.util.List;

/** One screen: what each app that is playing says about itself, read again every second. */
public class MainActivity extends Activity {
  private final Handler clock = new Handler();
  private TextView text;
  private Button allow;
  private Button copy;

  private final Runnable tick =
      new Runnable() {
        @Override
        public void run() {
          draw();
          clock.postDelayed(this, 1000);
        }
      };

  @Override
  protected void onCreate(Bundle saved) {
    super.onCreate(saved);
    int pad = Math.round(20 * getResources().getDisplayMetrics().density);
    LinearLayout box = new LinearLayout(this);
    box.setOrientation(LinearLayout.VERTICAL);
    box.setPadding(pad, pad, pad, pad);

    allow = new Button(this);
    allow.setText("1. Allow access");
    allow.setOnClickListener(
        new View.OnClickListener() {
          @Override
          public void onClick(View v) {
            startActivity(new Intent("android.settings.ACTION_NOTIFICATION_LISTENER_SETTINGS"));
          }
        });
    box.addView(allow);

    copy = new Button(this);
    copy.setText("Copy this result");
    copy.setOnClickListener(
        new View.OnClickListener() {
          @Override
          public void onClick(View v) {
            ClipboardManager board = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
            board.setPrimaryClip(ClipData.newPlainText("Listening test", text.getText()));
            Toast.makeText(MainActivity.this, "Copied", Toast.LENGTH_SHORT).show();
          }
        });
    box.addView(copy);

    text = new TextView(this);
    text.setTextSize(16);
    text.setTextIsSelectable(true);
    text.setPadding(0, pad, 0, pad);
    box.addView(text);

    ScrollView scroll = new ScrollView(this);
    scroll.setFitsSystemWindows(true);
    scroll.addView(box);
    setContentView(scroll);
  }

  @Override
  protected void onResume() {
    super.onResume();
    clock.post(tick);
  }

  @Override
  protected void onPause() {
    super.onPause();
    clock.removeCallbacks(tick);
  }

  private boolean allowed() {
    String on = Settings.Secure.getString(getContentResolver(), "enabled_notification_listeners");
    return on != null && on.contains(getPackageName() + "/");
  }

  private void draw() {
    boolean ok = allowed();
    allow.setVisibility(ok ? View.GONE : View.VISIBLE);
    copy.setVisibility(ok ? View.VISIBLE : View.GONE);
    String now;
    if (!ok) {
      now = "Tap the button, then turn on \"Listening test\" in the list.";
    } else {
      try {
        now = report();
      } catch (RuntimeException e) {
        now = "Could not read it: " + e;
      }
    }
    /* writing the same text again would drop a selection */
    if (!now.contentEquals(text.getText())) text.setText(now);
  }

  private String report() {
    MediaSessionManager manager =
        (MediaSessionManager) getSystemService(MEDIA_SESSION_SERVICE);
    List<MediaController> playing =
        manager.getActiveSessions(new ComponentName(this, Listener.class));
    if (playing.isEmpty()) {
      return "Access is on.\n\n2. Play your audiobook in Audible for a few seconds, then come back here.";
    }
    StringBuilder out = new StringBuilder();
    for (MediaController app : playing) describe(app, out);
    return out.toString();
  }

  private void describe(MediaController app, StringBuilder out) {
    out.append("APP: ").append(app.getPackageName()).append('\n');

    PlaybackState state = app.getPlaybackState();
    if (state == null) {
      out.append("Position: not given\n");
    } else {
      long at = state.getPosition();
      boolean runs = state.getState() == PlaybackState.STATE_PLAYING;
      /* apps give a position and when it was true: while playing, the time since then is added */
      if (runs && at >= 0 && state.getLastPositionUpdateTime() > 0) {
        long since = SystemClock.elapsedRealtime() - state.getLastPositionUpdateTime();
        at += (long) (since * state.getPlaybackSpeed());
      }
      out.append("Position: ").append(time(at)).append(runs ? " (playing" : " (not playing");
      out.append(", speed ").append(state.getPlaybackSpeed()).append(")\n");
      if (state.getExtras() != null) {
        for (String key : state.getExtras().keySet()) {
          out.append("extra ").append(key).append(" = ").append(state.getExtras().get(key)).append('\n');
        }
      }
    }

    MediaMetadata about = app.getMetadata();
    if (about == null) {
      out.append("Details: not given\n");
    } else {
      long length = about.getLong(MediaMetadata.METADATA_KEY_DURATION);
      out.append("Length: ").append(time(length)).append("\n\n");
      for (String key : about.keySet()) {
        String value = value(about, key);
        if (value != null) out.append(shortName(key)).append(": ").append(value).append('\n');
      }
    }

    List<MediaSession.QueueItem> queue = app.getQueue();
    if (queue != null && !queue.isEmpty()) {
      out.append("\nList of ").append(queue.size()).append(" parts, starting with:\n");
      for (int i = 0; i < Math.min(5, queue.size()); i++) {
        out.append("- ").append(queue.get(i).getDescription().getTitle()).append('\n');
      }
    }
    out.append("\n--------\n\n");
  }

  /** A detail as text or as a number; null for pictures, which are neither. */
  private static String value(MediaMetadata about, String key) {
    CharSequence words = about.getText(key);
    if (words != null) return words.toString();
    long number = about.getLong(key);
    return number == 0 ? null : String.valueOf(number);
  }

  private static String shortName(String key) {
    return key.substring(key.lastIndexOf('.') + 1);
  }

  private static String time(long ms) {
    if (ms <= 0) return ms == 0 ? "0:00:00" : "not given";
    long s = ms / 1000;
    return String.format(java.util.Locale.ROOT, "%d:%02d:%02d", s / 3600, s / 60 % 60, s % 60);
  }
}
