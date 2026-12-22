package app.codeex.mobile.updates;

import android.Manifest;
import android.app.*;
import android.content.*;
import android.content.pm.*;
import android.content.res.Configuration;
import android.graphics.*;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.text.*;
import android.view.*;
import android.view.inputmethod.InputMethodManager;
import android.widget.*;
import java.util.Locale;
import java.util.concurrent.Future;

/** Local settings screen. It never accepts a repository or APK in an incoming Intent. */
public final class UpdatesActivity extends Activity {
    private int bg, card, ink, muted, blue, field;
    private EditText source;
    private Switch auto;
    private TextView status, details, notice;
    private Button save, check, download;
    private ProgressBar bar;
    private Release available;
    private Future<?> running;
    private boolean resumed, readyToInstall;

    private int dp(int value) { return Math.round(value * getResources().getDisplayMetrics().density); }
    private GradientDrawable surface(int color, int radius) {
        GradientDrawable drawable = new GradientDrawable();
        drawable.setColor(color); drawable.setCornerRadius(dp(radius));
        return drawable;
    }
    private LinearLayout stack() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        return box;
    }
    private LinearLayout group(LinearLayout parent) {
        LinearLayout box = stack();
        box.setBackground(surface(card,17));
        box.setPadding(dp(18),dp(17),dp(18),dp(17));
        LinearLayout.LayoutParams layout = new LinearLayout.LayoutParams(-1,-2);
        layout.topMargin=dp(16);
        parent.addView(box,layout);
        return box;
    }
    private TextView label(String value,int sp,int color,boolean bold) {
        TextView v = new TextView(this);
        v.setText(value); v.setTextSize(sp); v.setTextColor(color);
        v.setLineSpacing(dp(2),1);
        if (bold) v.setTypeface(Typeface.DEFAULT,Typeface.BOLD);
        return v;
    }
    private Button button(String text, boolean primary) {
        Button b = new Button(this);
        b.setAllCaps(false); b.setText(text); b.setTextSize(16);
        b.setMinHeight(dp(46));
        b.setTextColor(primary ? Color.WHITE : blue);
        b.setBackground(surface(primary ? 0xff306fea : field,12));
        b.setPadding(dp(8),dp(10),dp(8),dp(10));
        return b;
    }
    private void add(LinearLayout box, View view, int gap) {
        LinearLayout.LayoutParams x = new LinearLayout.LayoutParams(-1,-2);
        x.topMargin = dp(gap);
        box.addView(view,x);
    }
    @Override protected void onCreate(Bundle state) {
        boolean dark = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        setTheme(dark ? android.R.style.Theme_Material_NoActionBar : android.R.style.Theme_Material_Light_NoActionBar);
        super.onCreate(state);
        bg = dark ? 0xff161619 : 0xfff4f5f8;
        card = dark ? 0xff2b2b30 : Color.WHITE;
        ink = dark ? 0xfff4f4f5 : 0xff1a2030;
        muted = dark ? 0xffb2b4bd : 0xff656d7c;
        blue = dark ? 0xff81afff : 0xff245ec7;
        field = dark ? 0xff383a42 : 0xffeef2f9;
        getWindow().setStatusBarColor(bg);
        getWindow().setNavigationBarColor(bg);
        if (Build.VERSION.SDK_INT>=30) getWindow().setDecorFitsSystemWindows(false);
        if (!dark) getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR |
                (Build.VERSION.SDK_INT>=26 ? View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR : 0));
        LinearLayout page = stack();
        page.setBackgroundColor(bg);
        if (Build.VERSION.SDK_INT>=30) page.setOnApplyWindowInsetsListener((v,i) -> {
            Insets safe = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            v.setPadding(safe.left,safe.top,safe.right,safe.bottom); return i;
        });
        FrameLayout header = new FrameLayout(this);
        TextView title = label("应用更新",18,ink,true);
        title.setGravity(Gravity.CENTER);
        header.addView(title,new FrameLayout.LayoutParams(-1,dp(54)));
        TextView back = label("‹",36,blue,false);
        back.setContentDescription("返回");
        back.setGravity(Gravity.CENTER);
        back.setOnClickListener(v -> finish());
        header.addView(back,new FrameLayout.LayoutParams(dp(56),dp(54),Gravity.START));
        page.addView(header);
        ScrollView scroll = new ScrollView(this);
        LinearLayout body = stack();
        body.setPadding(dp(16),0,dp(16),dp(24));
        body.setFocusableInTouchMode(true);
        scroll.addView(body,new ScrollView.LayoutParams(-1,-2));
        page.addView(scroll,new LinearLayout.LayoutParams(-1,0,1));

        PackageInfo info = Release.local(this);
        LinearLayout version = group(body);
        LinearLayout identity = new LinearLayout(this);
        identity.setGravity(Gravity.CENTER_VERTICAL);
        ImageView icon = new ImageView(this);
        icon.setImageDrawable(getApplicationInfo().loadIcon(getPackageManager()));
        identity.addView(icon,dp(56),dp(56));
        LinearLayout titles = stack();
        titles.setPadding(dp(13),0,0,0);
        titles.addView(label("Codeex",21,ink,true));
        add(titles,label("当前版本  " + info.versionName + "  ·  " + Release.version(info),13,muted,false),2);
        identity.addView(titles,new LinearLayout.LayoutParams(0,-2,1));
        version.addView(identity);
        status = label("",15,ink,false);
        status.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
        add(version,status,16);
        details=label("",14,muted,false); details.setVisibility(View.GONE);
        add(version,details,7);
        bar=new ProgressBar(this,null,android.R.attr.progressBarStyleHorizontal);
        bar.setVisibility(View.GONE);
        add(version,bar,10);
        download=button("下载更新",true); download.setVisibility(View.GONE);
        download.setOnClickListener(v -> download());
        add(version,download,14);
        check=button("检查更新",false);
        check.setOnClickListener(v -> check());
        add(version,check,10);
        LinearLayout settings = group(body);
        settings.addView(label("GitHub 更新源",17,ink,true));
        add(settings,label("默认从 Codeex 的 GitHub 发布页检查正式版。清空后保存可恢复默认更新源。",13,muted,false),5);
        source=new EditText(this);
        source.setSingleLine(true);
        source.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_URI | InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS);
        source.setTextSize(16); source.setTextColor(ink); source.setHintTextColor(muted);
        source.setHint(UpdateJob.DEFAULT_REPO);
        source.setContentDescription("GitHub 仓库");
        source.setFilters(new InputFilter[]{new InputFilter.LengthFilter(190)});
        source.setBackground(surface(field,11));
        source.setPadding(dp(13),dp(13),dp(13),dp(13));
        source.setText(UpdateJob.source(this));
        add(settings,source,14);
        auto = new Switch(this);
        auto.setText("新版本提醒"); auto.setTextColor(ink); auto.setTextSize(16); auto.setMinHeight(dp(48));
        auto.setChecked(UpdateJob.prefs(this).getBoolean("auto",true));
        add(settings,auto,8);
        notice=label("",13,muted,false);
        add(settings,notice,0);
        save=button("保存并检查",true); save.setOnClickListener(v -> save());
        add(settings,save,15);
        source.addTextChangedListener(new TextWatcher() {
            public void beforeTextChanged(CharSequence s,int a,int b,int c) {}
            public void onTextChanged(CharSequence s,int a,int b,int c) {}
            public void afterTextChanged(Editable s) { edits(); }
        });
        auto.setOnCheckedChangeListener((v,b) -> edits());
        add(body,label("关闭新版本提醒并保存后会停止自动检查。安装前会核对包名、版本、文件摘要和签名，最终由你确认安装。",13,muted,false),13);
        setContentView(page);
        body.requestFocus();
        idle();
        edits();
        if ("app.codeex.mobile.VIEW_RELEASE".equals(getIntent().getAction())) check();
    }
    private void idle() {
        status.setText("可以检查新版本");
        details.setVisibility(View.GONE); download.setVisibility(View.GONE);
        available=null; readyToInstall=false;
    }
    private void edits() {
        boolean empty=source.getText().toString().trim().isEmpty();
        boolean dirty=!source.getText().toString().trim().equals(UpdateJob.source(this))
                || auto.isChecked()!=UpdateJob.prefs(this).getBoolean("auto",true);
        check.setVisibility(!empty && !dirty ? View.VISIBLE : View.GONE);
        save.setText(empty ? "恢复默认并检查" : "保存并检查");
        save.setVisibility(dirty ? View.VISIBLE : View.GONE);
        if (dirty) idle();
        reminder();
    }
    private void reminder() {
        boolean blocked = !getSystemService(NotificationManager.class).areNotificationsEnabled();
        boolean open = auto.isChecked() && blocked;
        notice.setText(open ? "系统通知已关闭，点此打开通知设置。" :
                auto.isChecked() ? "打开应用时和后台定期检查。仅提醒，不自动安装。" :
                "关闭后只能手动检查。");
        notice.setTextColor(open ? blue : muted);
        notice.setOnClickListener(open ? v -> {
            try {startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:"+getPackageName())));}
            catch (RuntimeException ignored) {status.setText("请在系统设置中允许 Codeex 发送通知。");}
        } : null);
    }
    private void save() {
        String raw = source.getText().toString().trim();
        String repo;
        try { repo = raw.isEmpty() ? UpdateJob.DEFAULT_REPO : Release.repository(raw); }
        catch (Release.Problem bad) { source.setError(bad.getMessage()); return; }
        getSystemService(InputMethodManager.class).hideSoftInputFromWindow(source.getWindowToken(),0);
        boolean changed = !repo.equals(UpdateJob.source(this));
        SharedPreferences.Editor change = UpdateJob.prefs(this).edit().putString(UpdateJob.SOURCE_KEY,repo).putBoolean("auto",auto.isChecked());
        if (changed || !auto.isChecked()) {
            change.remove("checked").remove("notified");
            getSystemService(NotificationManager.class).cancel(UpdateJob.NOTICE);
        }
        change.apply();
        source.setText(repo); source.clearFocus(); idle(); edits();
        boolean scheduled = UpdateJob.schedule(this);
        if (!scheduled) Toast.makeText(this,"系统未安排后台检查，仍可在应用内更新。",Toast.LENGTH_LONG).show();
        if (auto.isChecked() && Build.VERSION.SDK_INT>=33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},41);
        check();
    }
    private void busy(boolean value) {
        source.setEnabled(!value); auto.setEnabled(!value); save.setEnabled(!value);
        check.setEnabled(!value); download.setEnabled(!value);
        bar.setVisibility(value? View.VISIBLE : View.GONE);
        if (!value) { running=null; edits(); }
    }
    private void fail(Exception error) {
        runOnUiThread(() -> {
            if (isFinishing() || isDestroyed()) return;
            busy(false);
            status.setText(error instanceof Release.Problem ? error.getMessage() : "无法完成更新，请检查网络连接和可用空间后重试。");
        });
    }
    private void check() {
        final String repo = UpdateJob.source(this);
        if (running != null || repo.isEmpty()) return;
        idle(); busy(true); bar.setIndeterminate(true); status.setText("正在检查新版本…");
        running=UpdateJob.IO.submit(() -> {
            try {
                Release result = Release.check(repo);
                runOnUiThread(() -> {
                    if (isDestroyed() || isFinishing()) return;
                    busy(false);
                    if (!repo.equals(UpdateJob.source(this))) { idle(); return; }
                    UpdateJob.prefs(this).edit().putLong("checked",System.currentTimeMillis()).apply();
                    if (result.code <= Release.version(Release.local(this))) {
                        status.setText("已是最新版本"); return;
                    }
                    available=result;
                    status.setText("发现新版本  " + result.name);
                    details.setText(result.notes); details.setVisibility(result.notes.isEmpty() ? View.GONE : View.VISIBLE);
                    download.setText(String.format(Locale.CHINA,"下载更新  ·  %.1f MB",result.size/1048576.0));
                    download.setVisibility(View.VISIBLE);
                });
            } catch (Exception e) { fail(e); }
        });
    }
    private void download() {
        final Release target=available;
        if (running != null || target==null || !target.repo.equals(UpdateJob.source(this))) return;
        if (Build.VERSION.SDK_INT>=26 && !getPackageManager().canRequestPackageInstalls()) {
            status.setText("请允许 Codeex 安装应用，返回后再点下载更新。");
            try { startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,Uri.parse("package:"+getPackageName()))); }
            catch (RuntimeException ignored) {}
            return;
        }
        busy(true); bar.setIndeterminate(false); bar.setProgress(0);
        status.setText("正在下载并校验安装包…");
        running=UpdateJob.IO.submit(() -> {
            try {
                target.download(getApplicationContext(),percent -> runOnUiThread(() -> bar.setProgress(percent)));
                runOnUiThread(() -> {
                    if (isDestroyed() || isFinishing()) return;
                    busy(false);
                    if (target != available || !target.repo.equals(UpdateJob.source(this))) { idle(); return; }
                    status.setText("安装包校验通过"); download.setText("继续安装");
                    readyToInstall = true;
                    if (resumed) install();
                });
            } catch (Exception e) { fail(e); }
        });
    }
    private void install() {
        if (!readyToInstall || available==null) return;
        readyToInstall=false;
        try {
            // The base application also handles generic VIEW intents. Prefer
            // the installer-specific action so it cannot select itself.
            Intent intent = new Intent(Intent.ACTION_INSTALL_PACKAGE).setDataAndType(UpdateProvider.APK, UpdateProvider.TYPE);
            intent.setClipData(ClipData.newRawUri("Codeex",UpdateProvider.APK));
            intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            try { startActivity(intent); }
            catch (ActivityNotFoundException absent) { startActivity(intent.setAction(Intent.ACTION_VIEW)); }
        }
        catch (RuntimeException ex) { status.setText("无法打开系统安装器，请检查安装权限。"); }
    }
    @Override protected void onResume() { super.onResume(); resumed=true; reminder(); }
    @Override protected void onPause() { resumed=false; super.onPause(); }
    @Override protected void onDestroy() {
        if (running != null) running.cancel(true);
        super.onDestroy();
    }
}
