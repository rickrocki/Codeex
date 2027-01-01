package app.codeex.mobile.ui

import android.Manifest
import android.annotation.SuppressLint
import android.content.Intent
import android.graphics.Bitmap
import android.net.Uri
import android.os.Build
import android.webkit.*
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.*
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.*
import androidx.compose.ui.viewinterop.AndroidView
import androidx.lifecycle.*
import androidx.lifecycle.compose.LocalLifecycleOwner
import app.codeex.mobile.R
import app.codeex.mobile.web.*
import kotlinx.coroutines.*

@Composable
fun Browser() {
    val p=P
    val tr=LocalWords.current
    val context=LocalContext.current
    val scope=rememberCoroutineScope()
    var window by remember {mutableStateOf<WebNavigator?>(null)}
    LaunchedEffect(p) {
        val url=p.externalUrl
        val saved=p.browserData()
        val state=when {
            url.isNotBlank()->saved.add(url)
            saved.current==null->saved.add()
            else->saved
        }
        p.externalUrl=""
        window=WebNavigator(p,state,scope)
        p.keepBrowser(state)
    }
    val n=window ?:return
    val tab=n.tab
    val permission=rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) {allowed->
        val request=n.pending
        if(allowed && request!=null) n.download(context,request,tr) else n.pending=null
    }
    BackHandler {n.back()}
    DisposableEffect(n) {
        onDispose {p.keepBrowser(n.data,true)}
    }
    Box(Modifier.fillMaxSize().background(C.background)) {
        Column(Modifier.fillMaxSize().systemBarsPadding().displayCutoutPadding().imePadding()) {
            if(tab.url.isNotBlank()) AddressBar(n)
            if(n.find!=null) FindOnPage(n)
            if(n.reading) LinearProgressIndicator(Modifier.fillMaxWidth())
            else if(n.progress in 1..99) LinearProgressIndicator({n.progress/100f},Modifier.fillMaxWidth().height(2.dp))
            Box(Modifier.weight(1f).fillMaxWidth()) {
                if(tab.url.isBlank()) WebStart(n)
                else key(tab.id,n.edition) {SystemPage(n,tab)}
                n.document?.let {ArticleView(n,it)}
                if(n.error.isNotBlank() && n.document==null) {
                    Column(Modifier.fillMaxSize().background(C.background).padding(24.dp),
                        horizontalAlignment=Alignment.CenterHorizontally,verticalArrangement=Arrangement.Center) {
                        Glyph(R.drawable.ic_globeoutline18,36)
                        Label(n.error,15,C.sub,modifier=Modifier.padding(16.dp),lines=5)
                        TextButton(onClick={n.reload()}) {Text(tr(R.string.ui_common_retry))}
                    }
                }
            }
            BrowserToolbar(n)
        }
        when(n.panel) {
            WebPanel.None -> Unit
            WebPanel.Address -> EditAddress(n)
            WebPanel.Menu -> BrowserMenu(n)
            WebPanel.Tabs -> BrowserTabs(n)
            WebPanel.Site -> SiteInformation(n)
            WebPanel.List -> BrowserRecords(n)
            WebPanel.Link -> LinkMenu(n)
            WebPanel.Reader -> ReaderStyle(n)
        }
        n.pending?.let {request->
            Confirm(tr(R.string.extra_web_menu_downloads),request.name+"\n"+Uri.parse(request.url).host,
                tr(R.string.ui_common_save),{n.pending=null}) {
                if(Build.VERSION.SDK_INT>=29) n.download(context,request,tr)
                else permission.launch(Manifest.permission.WRITE_EXTERNAL_STORAGE)
            }
        }
    }
}

/** The renderer only receives the public page URL. No device headers, file access, or JavaScript interface. */
@SuppressLint("SetJavaScriptEnabled")
@Composable
private fun SystemPage(n:WebNavigator,tab:WebTab) {
    val tr=LocalWords.current
    val lifecycle=LocalLifecycleOwner.current
    var renderer by remember { mutableStateOf<WebView?>(null) }
    var chooser by remember { mutableStateOf<ValueCallback<Array<Uri>>?>(null) }
    var requestingPage by remember {mutableStateOf<String?>(null)}
    var allowMultiple by remember {mutableStateOf(false)}
    val packageName=LocalContext.current.packageName
    val picker=rememberLauncherForActivityResult(ActivityResultContracts.OpenMultipleDocuments()) {uris->
        val values=uris.filter {it.scheme=="content" && !it.authority.orEmpty().startsWith("$packageName.")}
            .take(if(allowMultiple) 32 else 1).toTypedArray()
        chooser?.onReceiveValue(values.takeIf {it.isNotEmpty() && requestingPage!=null && renderer?.url==requestingPage})
        chooser=null
        requestingPage=null
    }
    val reading=n.document!=null
    DisposableEffect(lifecycle,renderer,reading) {
        val page=renderer
        val observer=LifecycleEventObserver {_,event->
            if(event==Lifecycle.Event.ON_PAUSE) page?.onPause()
            else if(event==Lifecycle.Event.ON_RESUME && !reading) page?.onResume()
        }
        lifecycle.lifecycle.addObserver(observer)
        if(!reading && lifecycle.lifecycle.currentState.isAtLeast(Lifecycle.State.RESUMED)) page?.onResume()
        onDispose {lifecycle.lifecycle.removeObserver(observer)}
    }
    AndroidView(factory={context->
        WebView(context).apply {
            n.view=this;renderer=this
            val current=this
            val id=tab.id
            val prefs=settings
            prefs.allowFileAccess=false
            prefs.allowContentAccess=false
            prefs.javaScriptEnabled=true
            prefs.domStorageEnabled=!tab.incognito
            prefs.setSupportZoom(true)
            prefs.builtInZoomControls=true
            prefs.displayZoomControls=false
            prefs.textZoom=tab.zoom
            prefs.useWideViewPort=true
            prefs.loadWithOverviewMode=true
            prefs.mediaPlaybackRequiresUserGesture=true
            prefs.mixedContentMode=WebSettings.MIXED_CONTENT_NEVER_ALLOW
            if(tab.incognito) prefs.cacheMode=WebSettings.LOAD_NO_CACHE
            if(tab.desktop) prefs.userAgentString=prefs.userAgentString
                .replace(Regex("""\(Linux; Android [^)]+\)"""),"(X11; Linux x86_64)").replace(" Mobile "," ")
            var restoreScroll=tab.scroll
            webViewClient=object:WebViewClient() {
                override fun shouldOverrideUrlLoading(view:WebView,request:WebResourceRequest)=
                    webAddress(request.url.toString())==null
                override fun onPageStarted(view:WebView,url:String?,icon:Bitmap?) {
                    if(n.view!==view) return
                    n.error="";n.progress=1
                    n.document=null;n.reading=false
                    n.updatePage(view,id)
                }
                override fun doUpdateVisitedHistory(view:WebView,url:String?,isReload:Boolean) {
                    n.updatePage(view,id)
                }
                override fun onPageFinished(view:WebView,url:String?) {
                    if(n.view!==view || id!=n.selected) return
                    n.progress=100
                    n.updatePage(view,id,true)
                    if(restoreScroll>0 && tab.url==url) {
                        val top=restoreScroll
                        view.post {if(n.view===view && view.url==url) view.scrollTo(0,top)}
                    }
                    restoreScroll=0
                }
                override fun onReceivedError(view:WebView,request:WebResourceRequest,e:WebResourceError) {
                    if(request.isForMainFrame && n.view===view) {
                        n.error=e.description?.toString().orEmpty().ifEmpty {tr(R.string.extra_file_failed)}
                        n.progress=100
                    }
                }
                override fun onRenderProcessGone(view:WebView,detail:RenderProcessGoneDetail):Boolean {
                    if(n.view===view) {
                        n.error=tr(R.string.extra_web_page_crashed)
                        n.view=null
                        n.progress=100
                        renderer=null
                    }
                    return true
                }
            }
            webChromeClient=object:WebChromeClient() {
                override fun onProgressChanged(view:WebView,value:Int) {if(n.view===view)n.progress=value}
                override fun onReceivedTitle(view:WebView,title:String?) {n.updatePage(view,id)}
                override fun onShowFileChooser(view:WebView,send:ValueCallback<Array<Uri>>,params:FileChooserParams):Boolean {
                    if(n.view!==view || chooser!=null || webAddress(view.url.orEmpty())==null) return false
                    requestingPage=view.url
                    allowMultiple=params.mode==FileChooserParams.MODE_OPEN_MULTIPLE
                    chooser=send
                    val types=params.acceptTypes.orEmpty().flatMap {it.split(',')}.map {it.trim()}
                        .filter {it.contains('/') && it.length<100}.ifEmpty {listOf("*/*")}
                    try {picker.launch(types.toTypedArray())}
                    catch(_:android.content.ActivityNotFoundException) {chooser=null;return false}
                    return true
                }
            }
            setDownloadListener {url,_,disposition,mime,_->
                if(n.view===current && url!=null) n.requestDownload(url,disposition,mime)
            }
            setOnLongClickListener {
                val hit=hitTestResult
                val url=webAddress(hit.extra.orEmpty())
                if(url!=null && hit.type in setOf(WebView.HitTestResult.SRC_ANCHOR_TYPE,
                        WebView.HitTestResult.SRC_IMAGE_ANCHOR_TYPE,WebView.HitTestResult.IMAGE_TYPE)) {
                    n.link=url
                    n.linkedImage=hit.type!=WebView.HitTestResult.SRC_ANCHOR_TYPE
                    n.panel=WebPanel.Link
                    true
                } else false
            }
            setFindListener {index,total,_-> if(n.view===current && n.document==null) {
                n.found=total;n.position=index.coerceAtLeast(0)
            }}
            val memory=n.locations.remove(id)
            if(memory==null || restoreState(memory)==null) webAddress(tab.url)?.let(::loadUrl)
        }
    },modifier=Modifier.fillMaxSize(),onRelease={page->
        chooser?.onReceiveValue(null);chooser=null
        if(renderer===page && n.data.tabs.firstOrNull {it.id==tab.id}?.desktop==tab.desktop) n.savePosition(page,tab.id)
        if(n.view===page) n.view=null
        if(renderer===page) renderer=null
        if(n.error.isBlank()) {
            page.webChromeClient=null
            page.setDownloadListener(null)
        }
        page.destroy()
    })
}

@Composable
private fun AddressBar(n:WebNavigator) {
    val c=C
    val tr=LocalWords.current
    val tab=n.tab
    Row(Modifier.fillMaxWidth().padding(horizontal=8.dp,vertical=5.dp),
        verticalAlignment=Alignment.CenterVertically) {
        Action(R.drawable.ic_closeoutline16,tr(R.string.extra_web_menu_backtoapp),16,c.sub,35) {n.exit(false)}
        Row(Modifier.weight(1f).height(41.dp).background(if(tab.incognito)c.soft else c.card,CircleShape)
            .clip(CircleShape).clickable {n.edit()},verticalAlignment=Alignment.CenterVertically) {
            val secure=tab.url.startsWith("https:")
            Action(if(secure) R.drawable.ic_lockoutline16 else R.drawable.ic_globeoutline18,
                tr(R.string.extra_web_page_connectioninfo),14,if(secure)c.sub else c.warn,36) {n.panel=WebPanel.Site}
            Label(tab.host,14,c.text,FontWeight.Medium,Modifier.weight(1f),1)
            if(n.document!=null) Action(R.drawable.ic_fileoutline16,tr(R.string.extra_web_reader_title),16,c.blue,33) {n.panel=WebPanel.Reader}
            if(n.progress in 1..99) Action(R.drawable.ic_closeoutline16,tr(R.string.extra_web_page_stop),14,c.sub,36) {
                n.view?.stopLoading();n.progress=100
            } else Action(R.drawable.ic_reloadoutline16,tr(R.string.extra_web_page_reload),16,c.sub,36) {n.reload()}
        }
    }
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
private fun BrowserToolbar(n:WebNavigator) {
    val c=C
    val tr=LocalWords.current
    val tab=n.tab
    Line()
    Row(Modifier.fillMaxWidth().height(53.dp).background(c.card),horizontalArrangement=Arrangement.SpaceEvenly,
        verticalAlignment=Alignment.CenterVertically) {
        Box(Modifier.size(45.dp).clip(CircleShape).combinedClickable(onClick={n.back()},
            onLongClick={n.show(WebList.History)}),contentAlignment=Alignment.Center) {
            Glyph(R.drawable.ic_arrowleftoutline18,19,c.text,tr(R.string.extra_web_toolbar_back))
        }
        Action(R.drawable.ic_arrowleftoutline18,tr(R.string.extra_web_toolbar_forward),19,
            if(n.canGoForward)c.text else c.divider,45,Modifier.rotate(180f)) {if(n.canGoForward)n.view?.goForward()}
        Box(Modifier.size(38.dp).clip(CircleShape).background(c.soft).combinedClickable(
            onLongClick={n.newTab(privateMode=true)},onClick={n.newTab(privateMode=tab.incognito)}),
            contentAlignment=Alignment.Center) {
            Glyph(R.drawable.ic_plusoutline16,18,c.text,tr(R.string.extra_web_toolbar_newtab))
        }
        val total=n.data.tabs.count {it.incognito==tab.incognito}
        val desc=tr(R.string.extra_web_toolbar_tabs).replace("{count}",total.toString())
        Box(Modifier.size(45.dp).clip(CircleShape).semantics {contentDescription=desc}
            .combinedClickable(onClick={n.multiple=false;n.panel=WebPanel.Tabs},
                onLongClick={n.multiple=true;n.panel=WebPanel.Tabs}),contentAlignment=Alignment.Center) {
            Box(Modifier.size(23.dp).border(1.6.dp,c.text,RoundedCornerShape(6.dp)),contentAlignment=Alignment.Center) {
                Label(if(total<=99) total.toString() else "99",11,c.text,FontWeight.SemiBold)
            }
        }
        Action(R.drawable.ic_ellipsisoutline16,tr(R.string.extra_web_toolbar_menu),20,c.text,45) {n.panel=WebPanel.Menu}
    }
}

@Composable
private fun WebStart(n:WebNavigator) {
    val tr=LocalWords.current
    val home=n.tab
    val c=C
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(horizontal=20.dp),
        horizontalAlignment=Alignment.CenterHorizontally) {
        Row(Modifier.fillMaxWidth(),verticalAlignment=Alignment.CenterVertically) {
            Action(R.drawable.ic_closeoutline16,tr(R.string.extra_web_menu_backtoapp),17) {n.exit(false)}
            Spacer(Modifier.weight(1f))
            if(home.incognito) Glyph(R.drawable.ic_eyeclosedoutline16,20,c.accent)
        }
        Spacer(Modifier.height(46.dp))
        Row(Modifier.fillMaxWidth().height(52.dp).background(c.card,CircleShape).clip(CircleShape)
            .clickable {n.edit()}.padding(horizontal=18.dp),verticalAlignment=Alignment.CenterVertically) {
            Glyph(R.drawable.ic_searchoutline14,18)
            Label(tr(R.string.extra_web_home_placeholder),16,c.sub,modifier=Modifier.padding(start=12.dp))
        }
        Row(Modifier.fillMaxWidth().padding(vertical=18.dp),horizontalArrangement=Arrangement.SpaceEvenly) {
            val icons=listOf(R.drawable.ic_bookmarkoutline16,R.drawable.ic_clockoutline16,R.drawable.ic_downloadoutline16,R.drawable.ic_eyeclosedoutline16)
            val captions=listOf(R.string.extra_web_home_shortcut_bookmarks,R.string.extra_web_home_shortcut_history,
                R.string.extra_web_home_shortcut_downloads,R.string.extra_web_home_shortcut_incognito)
            for(i in captions.indices) Column(Modifier.weight(1f).heightIn(min=52.dp).clickable {
                if(i==3) n.newTab(privateMode=true) else n.show(WebList.entries[i])
            },horizontalAlignment=Alignment.CenterHorizontally,verticalArrangement=Arrangement.spacedBy(4.dp)) {
                Glyph(icons[i],19,c.blue)
                Label(tr(captions[i]),11,c.sub,lines=1)
            }
        }
        if(home.incognito) Label(tr(R.string.extra_web_private_hint),13,c.sub)
        else {
            val sites=remember(n.data.records) {n.data.topSites()}
            if(sites.isNotEmpty()) {
                Label(tr(R.string.extra_web_home_topsites),13,c.sub,modifier=Modifier.align(Alignment.Start))
                for(row in sites.chunked(4)) Row(Modifier.fillMaxWidth().padding(top=12.dp)) {
                    for(record in row) Column(Modifier.weight(1f).clickable {n.navigate(record.url)},
                        horizontalAlignment=Alignment.CenterHorizontally) {
                        Box(Modifier.size(40.dp).background(c.card,CircleShape),contentAlignment=Alignment.Center) {
                            Label(record.host.take(1).uppercase(),16,c.accent,FontWeight.Bold)
                        }
                        Label(record.host,11,c.sub,modifier=Modifier.padding(top=6.dp),lines=1)
                    }
                    repeat(4-row.size) {Spacer(Modifier.weight(1f))}
                }
            }
            val recent=n.data.rows(WebList.History).take(6)
            if(recent.isNotEmpty()) Column(Modifier.fillMaxWidth().padding(vertical=15.dp)) {
                SectionTitle(tr(R.string.extra_web_home_recent))
                for(row in recent) LinkRow(row) {n.navigate(row.url)}
            }
        }
    }
}

@Composable
internal fun LinkRow(row:WebRecord,extra:@Composable RowScope.()->Unit={},open:()->Unit) {
    Row(Modifier.fillMaxWidth().clickable(onClick=open).padding(vertical=10.dp,horizontal=5.dp),
        verticalAlignment=Alignment.CenterVertically) {
        Glyph(R.drawable.ic_globeoutline18,18,C.accent)
        Column(Modifier.weight(1f).padding(horizontal=10.dp)) {
            Label(row.title.ifBlank {row.host},14,weight=FontWeight.Medium,lines=1)
            Label(row.url,11,C.muted,lines=1)
        }
        extra()
    }
}

@Composable
private fun EditAddress(n:WebNavigator) {
    val tr=LocalWords.current
    val focus=remember {FocusRequester()}
    LaunchedEffect(Unit) {focus.requestFocus()}
    fun open() {resolveAddress(n.address)?.let(n::navigate)}
    Column(Modifier.fillMaxSize().background(C.background).systemBarsPadding().imePadding().padding(horizontal=10.dp)) {
        Row(Modifier.fillMaxWidth().padding(vertical=6.dp),verticalAlignment=Alignment.CenterVertically) {
            Entry(n.address,tr(R.string.extra_web_home_placeholder),Modifier.weight(1f).focusRequester(focus),true,onDone=::open) {n.address=it}
            TextButton(onClick={n.back()}) {Text(tr(R.string.ui_common_cancel))}
        }
        if(n.address.isNotBlank()) RowItem(tr(R.string.extra_web_home_search).replace("{query}",n.address.take(100)),
            icon=R.drawable.ic_searchoutline14,onTap=::open)
        if(!n.tab.incognito) LazyColumn {
            items(n.data.suggest(n.address)) {entry->
                LinkRow(entry,extra={
                    Action(R.drawable.ic_arrowupleft16,tr(R.string.extra_web_suggestion_fill),15,C.accent,32) {n.address=entry.url}
                }) {n.navigate(entry.url)}
            }
        }
    }
}
