package app.codeex.mobile.ui

import android.app.DownloadManager
import android.content.Context
import android.net.Uri
import android.os.Bundle
import android.os.Environment
import android.webkit.URLUtil
import android.webkit.WebView
import androidx.compose.runtime.*
import app.codeex.mobile.R
import app.codeex.mobile.state.Pilot
import app.codeex.mobile.web.*
import java.io.File
import kotlinx.coroutines.*

internal enum class WebPanel { None, Menu, Tabs, List, Address, Site, Link, Reader }
internal data class WebDownload(val url:String,val name:String,val mime:String)

internal class WebNavigator(val pilot:Pilot,start:BrowserData,val scope:CoroutineScope) {
    var data by mutableStateOf(start)
        private set
    val tab get()=checkNotNull(data.current)
    var panel by mutableStateOf(WebPanel.None)
    var list by mutableStateOf(WebList.History)
    var multiple by mutableStateOf(false)
    var address by mutableStateOf("")
    var link by mutableStateOf("")
    var linkedImage by mutableStateOf(false)
    var view:WebView?=null
    var locations=LinkedHashMap<String,Bundle>()
    var error by mutableStateOf("")
    var progress by mutableIntStateOf(0)
    var edition by mutableIntStateOf(0)
    var found by mutableIntStateOf(0)
    var position by mutableIntStateOf(0)
    var find by mutableStateOf<String?>(null)
    var matchCase by mutableStateOf(false)
    var wholeWord by mutableStateOf(false)
    var canGoBack by mutableStateOf(false)
    var canGoForward by mutableStateOf(false)
    var document by mutableStateOf<Article?>(null)
    var reading by mutableStateOf(false)
    var pending by mutableStateOf<WebDownload?>(null)
    val selected get()=tab.id

    fun store(next:BrowserData) {
        val old=data.current
        val incoming=next.current
        if(old?.id!=incoming?.id) resetPage()
        data=if(incoming==null) next.add() else next
        pilot.keepBrowser(data)
    }

    fun record(next:WebTab)=store(data.update(next))
    fun show(type:WebList) {list=type;panel=WebPanel.List}
    fun edit() {address=tab.url;panel=WebPanel.Address}
    fun newTab(url:String="",privateMode:Boolean=false) {
        panel=WebPanel.None
        store(data.add(url,privateMode))
    }
    fun select(id:String) {
        if(data.tabs.none {it.id==id}) return
        panel=WebPanel.None
        store(data.copy(activeId=id))
    }
    fun close(ids:Set<String>) {
        ids.forEach {locations.remove(it)}
        store(data.close(ids))
    }
    fun navigate(url:String) {
        val target=webAddress(url) ?:return
        panel=WebPanel.None
        document=null;error="";progress=1
        clearFind()
        val current=view
        if(current!=null) current.loadUrl(target)
        else {
            locations.remove(selected)
            record(tab.copy(url=target,title="",scroll=0))
            edition++
        }
    }
    fun reload() {
        panel=WebPanel.None
        document=null
        error=""
        if(view==null) {locations.remove(selected);edition++} else view?.reload()
    }
    fun resetPage() {
        clearFind()
        document=null
        reading=false
        error="";progress=0
        canGoBack=false;canGoForward=false
        view=null
    }
    fun savePosition(browser:WebView,tabId:String) {
        val current=data.tabs.firstOrNull {it.id==tabId} ?:return
        val y=browser.scrollY
        if(y>=0 && y!=current.scroll) record(current.copy(scroll=y))
        if(!current.incognito) {
            if(locations.size>=8) locations.remove(locations.keys.first())
            val state=Bundle()
            if(runCatching {browser.saveState(state)}.getOrNull()!=null) locations[tabId]=state
        }
    }
    fun clearFind() {
        view?.clearMatches()
        find=null;found=0;position=0
        matchCase=false;wholeWord=false
    }
    fun back() {
        when {
            panel!=WebPanel.None -> panel=WebPanel.None
            find!=null -> clearFind()
            document!=null -> document=null
            view?.canGoBack()==true -> view?.goBack()
            else -> exit(false)
        }
    }
    fun exit(close:Boolean) {
        if(close) {
            store(data.close(data.tabs.map {it.id}.toSet()))
            locations.clear()
        }
        pilot.keepBrowser(data,true)
        pilot.back()
    }

    fun updatePage(browser:WebView,id:String,complete:Boolean=false) {
        if(id!=selected || browser!==view) return
        val url=webAddress(browser.url.orEmpty())?:return
        canGoBack=browser.canGoBack()
        canGoForward=browser.canGoForward()
        val title=browser.title?.take(500).orEmpty()
        val current=tab.copy(url=url,title=title,scroll=if(url!=tab.url)0 else tab.scroll)
        val updated=data.update(current)
        store(if(complete && error.isBlank()) updated.record(WebList.History,current) else updated)
    }

    fun changeDesktop() {
        val saved=tab.copy(desktop=!tab.desktop,scroll=view?.scrollY?:0)
        panel=WebPanel.None
        record(saved);locations.remove(selected);resetPage();edition++
    }
    fun zoom(value:Int) {
        val target=value.coerceIn(50,200)
        record(tab.copy(zoom=target))
        view?.settings?.textZoom=target
    }

    fun requestDownload(url:String,name:String?,mime:String?) {
        val checked=webAddress(url)?:return
        val filename=URLUtil.guessFileName(checked,name,mime).substringAfterLast('/').substringAfterLast('\\')
            .replace(Regex("""[\u0000-\u001f:*?"<>|]"""),"_").trim('.').take(150).ifEmpty {"Pilot"}
        pending=WebDownload(checked,filename,mime.orEmpty())
        panel=WebPanel.None
    }
    fun download(context:Context,request:WebDownload,words:Words) {
        pending=null
        val source=tab
        scope.launch {
            try {
                val receipt=withContext(Dispatchers.IO) {
                    val target=DownloadManager.Request(Uri.parse(request.url)).setTitle(request.name)
                        .setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
                        .setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS,request.name)
                    if(request.mime.contains('/')) target.setMimeType(request.mime)
                    context.getSystemService(DownloadManager::class.java).enqueue(target)
                }
                store(data.record(WebList.Downloads,source.copy(url=request.url,title=request.name),receipt=receipt))
                pilot.toast(words(R.string.extra_web_download_started))
            } catch(e:CancellationException) {throw e}
            catch(_:Exception) {pilot.toast(words(R.string.extra_web_download_failed))}
        }
    }

    fun reader(context:Context,words:Words) {
        panel=WebPanel.None
        val active=view ?:return
        if(document!=null || reading) return
        reading=true
        val url=tab.url
        val file=try {File.createTempFile("article-",".mht",context.cacheDir)} catch(_:Exception) {
            reading=false
            pilot.toast(words(R.string.extra_file_failed))
            return
        }
        try {
            active.saveWebArchive(file.absolutePath,false) {saved->
                if(!scope.isActive) {
                    file.delete()
                    return@saveWebArchive
                }
                scope.launch {
                    val article=withContext(Dispatchers.IO) {
                        try { if(saved==null) null else runCatching {Article.fromArchive(file)}.getOrNull() }
                        finally {file.delete()}
                    }
                    if(view===active && tab.url==url) {
                        reading=false
                        if(article==null) pilot.toast(words(R.string.extra_file_failed))
                        else {document=article;active.onPause()}
                    }
                }
            }
        } catch(_:Exception) {
            file.delete();reading=false;pilot.toast(words(R.string.extra_file_failed))
        }
    }
}
