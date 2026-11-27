package com.nightcitycollector.demo;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Map;

public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String ENTRY = "https://" + HOST + "/collection.html";
    private static final int IMPORT = 1;
    private static final int EXPORT = 2;
    private static final Map<String, String> ASSETS = Map.of(
        "/collection.html", "text/html",
        "/collection.js", "text/javascript",
        "/Electrolize-Regular.ttf", "font/ttf",
        "/credits.txt", "text/plain"
    );
    private WebView web;
    private ValueCallback<Uri[]> importCallback;
    private String pendingExport;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        if (state != null) pendingExport = state.getString("export");
        web = new WebView(this);
        setContentView(web);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setAllowFileAccess(false);
        web.getSettings().setAllowContentAccess(false);
        web.addJavascriptInterface(new ExportBridge(), "AndroidCollection");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (!isLocal(uri)) return null;
                String path = uri.getPath();
                String type = ASSETS.get(path);
                if (type != null) {
                    try {
                        return new WebResourceResponse(type, type.startsWith("text/") ? "UTF-8" : null,
                            200, "OK", Map.of("Content-Security-Policy", "frame-src 'none'; object-src 'none'; form-action 'none'"),
                            getAssets().open(path.substring(1)));
                    } catch (IOException ignored) { }
                }
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", Map.of(), null);
            }

            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (isLocal(uri)) return false;
                if (request.isForMainFrame() && "https".equals(uri.getScheme())) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); }
                    catch (ActivityNotFoundException ignored) { }
                }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (importCallback != null) importCallback.onReceiveValue(null);
                importCallback = callback;
                Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("*/*");
                try { startActivityForResult(intent, IMPORT); }
                catch (ActivityNotFoundException error) {
                    importCallback = null;
                    callback.onReceiveValue(null);
                }
                return true;
            }
        });
        web.loadUrl(ENTRY);
    }

    private static boolean isLocal(Uri uri) {
        return "https".equals(uri.getScheme()) && HOST.equals(uri.getHost()) && uri.getPort() == -1;
    }

    public final class ExportBridge {
        @JavascriptInterface public void save(String json) {
            runOnUiThread(() -> {
                if (pendingExport != null || !ENTRY.equals(web.getUrl())) return;
                pendingExport = json;
                Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("application/json").putExtra(Intent.EXTRA_TITLE, "collection-ncc-demo.json");
                try { startActivityForResult(intent, EXPORT); }
                catch (ActivityNotFoundException error) {
                    pendingExport = null;
                    Toast.makeText(MainActivity.this, "Exportation impossible.", Toast.LENGTH_SHORT).show();
                }
            });
        }
    }

    @Override protected void onSaveInstanceState(Bundle state) {
        super.onSaveInstanceState(state);
        state.putString("export", pendingExport);
    }

    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request == IMPORT && importCallback != null) {
            ValueCallback<Uri[]> callback = importCallback;
            importCallback = null;
            callback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
        }
        if (request == EXPORT) {
            String json = pendingExport;
            pendingExport = null;
            if (result != RESULT_OK || data == null || data.getData() == null || json == null) return;
            try (OutputStream output = getContentResolver().openOutputStream(data.getData())) {
                if (output == null) throw new IOException();
                output.write(json.getBytes(StandardCharsets.UTF_8));
            } catch (IOException error) {
                Toast.makeText(this, "Exportation impossible.", Toast.LENGTH_SHORT).show();
            }
        }
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript(
            "(()=>{const d=document.getElementById('modal');if(!d?.open)return false;d.close();return true})()",
            result -> { if (!"true".equals(result)) {
                if (web.canGoBack()) web.goBack();
                else super.onBackPressed();
            } }
        );
    }
}
