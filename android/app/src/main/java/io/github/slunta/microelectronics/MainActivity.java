package io.github.slunta.microelectronics;

import android.app.Activity;
import android.content.res.Configuration;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import java.util.Collections;
import java.util.regex.Pattern;

public final class MainActivity extends Activity {
    private static final String APP_HOST = "appassets.androidplatform.net";
    private static final String HOME = "https://" + APP_HOST + "/index.html";
    private static final String THEME_PREFERENCE = "theme";
    private static final Pattern STUDY_FIGURE = Pattern.compile("figures/[a-z0-9-]+[.]webp");
    private static final Map<String, String> MIME_TYPES;

    static {
        Map<String, String> types = new HashMap<>();
        types.put("index.html", "text/html");
        types.put("styles.css", "text/css");
        types.put("theme.js", "text/javascript");
        types.put("questions.mjs", "text/javascript");
        types.put("original-prompts.mjs", "text/javascript");
        types.put("grading.mjs", "text/javascript");
        types.put("study-figures.mjs", "text/javascript");
        types.put("app.mjs", "text/javascript");
        types.put("icon.png", "image/png");
        MIME_TYPES = Collections.unmodifiableMap(types);
    }
    private WebView web;
    private FrameLayout root;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        web = new WebView(this);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setUserAgentString(settings.getUserAgentString() + " MicroelectronicsStudyLab");
        web.setWebChromeClient(new WebChromeClient());
        // Navigation and resources below are limited to bundled study pages.
        web.addJavascriptInterface(new ThemeBridge(), "StudyLabTheme");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !isLocal(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return !isLocal(Uri.parse(url));
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                String path = url.getPath();
                if (isLocal(url) && path != null && path.startsWith("/")) {
                    String file = path.substring(1);
                    String mimeType = STUDY_FIGURE.matcher(file).matches() ? "image/webp" : MIME_TYPES.get(file);
                    if (mimeType != null) {
                        try {
                            String encoding = mimeType.startsWith("image/") ? null : "UTF-8";
                            return new WebResourceResponse(mimeType, encoding, getAssets().open(file));
                        } catch (IOException ignored) {
                            // Return an offline 404 if a packaged asset is missing.
                        }
                    }
                }
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                        Collections.emptyMap(), null);
            }
        });

        root = new FrameLayout(this);
        root.addView(web, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        if (Build.VERSION.SDK_INT >= 35) {
            root.setOnApplyWindowInsetsListener((view, insets) -> {
                android.graphics.Insets bars = insets.getInsets(
                        WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return insets;
            });
        }
        setContentView(root);
        String theme = getPreferences(MODE_PRIVATE).getString(THEME_PREFERENCE, "system");
        boolean systemDark = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK)
                == Configuration.UI_MODE_NIGHT_YES;
        applyChrome("dark".equals(theme) || ("system".equals(theme) && systemDark));

        if (savedInstanceState == null || web.restoreState(savedInstanceState) == null) {
            web.loadUrl(HOME);
        }
    }

    private final class ThemeBridge {
        @JavascriptInterface
        public void update(String choice, boolean dark) {
            runOnUiThread(() -> {
                if (isDestroyed()) return;
                getPreferences(MODE_PRIVATE).edit().putString(THEME_PREFERENCE, choice).apply();
                applyChrome(dark);
            });
        }
    }

    @SuppressWarnings("deprecation")
    private void applyChrome(boolean dark) {
        int surface = getColor(dark ? R.color.study_surface_dark : R.color.study_surface_light);
        boolean lightNavigation = Build.VERSION.SDK_INT >= 26 && !dark;
        root.setBackgroundColor(surface);
        web.setBackgroundColor(surface);
        getWindow().setStatusBarColor(surface);
        getWindow().setNavigationBarColor(dark || lightNavigation ? surface : Color.BLACK);
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController controller = getWindow().getInsetsController();
            if (controller != null) {
                int bars = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                        | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                controller.setSystemBarsAppearance(dark ? 0 : bars, bars);
            }
        } else {
            View decor = getWindow().getDecorView();
            int current = decor.getSystemUiVisibility()
                    & ~(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
            if (!dark) current |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            if (lightNavigation) current |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            decor.setSystemUiVisibility(current);
        }
    }

    private static boolean isLocal(Uri url) {
        return "https".equals(url.getScheme()) && APP_HOST.equals(url.getHost());
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        web.saveState(outState);
        super.onSaveInstanceState(outState);
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        web.removeJavascriptInterface("StudyLabTheme");
        root.removeView(web);
        web.destroy();
        super.onDestroy();
    }
}
