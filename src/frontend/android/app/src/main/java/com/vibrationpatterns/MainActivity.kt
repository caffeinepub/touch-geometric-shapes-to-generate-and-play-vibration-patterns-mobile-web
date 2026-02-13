package com.vibrationpatterns

import android.annotation.SuppressLint
import android.os.Bundle
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        webView = findViewById(R.id.webview)

        // Configure WebView settings
        webView.settings.apply {
            // Enable JavaScript (required for the PWA)
            javaScriptEnabled = true

            // Enable DOM storage (required for modern web apps)
            domStorageEnabled = true

            // Enable database storage
            databaseEnabled = true

            // Enable caching for better performance
            cacheMode = WebSettings.LOAD_DEFAULT
            setAppCacheEnabled(true)

            // Allow file access from file URLs (if needed)
            allowFileAccess = true
            allowContentAccess = true

            // Enable zooming controls (optional, can be disabled)
            builtInZoomControls = false
            displayZoomControls = false

            // Support for viewport meta tag
            useWideViewPort = true
            loadWithOverviewMode = true

            // Enable mixed content (only if your PWA requires it)
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW

            // Media playback settings
            mediaPlaybackRequiresUserGesture = false
        }

        // Set WebViewClient to handle navigation within the WebView
        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView?, url: String?): Boolean {
                // Keep navigation within the WebView
                return false
            }
        }

        // Set WebChromeClient to enable additional features like geolocation, alerts, etc.
        webView.webChromeClient = WebChromeClient()

        // Load the deployed PWA URL
        // TODO: Replace this URL with your actual deployed PWA URL
        // Example: webView.loadUrl("https://your-canister-id.icp0.io")
        webView.loadUrl("https://your-deployed-pwa-url.icp0.io")
    }

    override fun onBackPressed() {
        // Handle back button to navigate WebView history
        if (webView.canGoBack()) {
            webView.goBack()
        } else {
            super.onBackPressed()
        }
    }

    override fun onDestroy() {
        super.onDestroy()
        // Clean up WebView
        webView.destroy()
    }
}
