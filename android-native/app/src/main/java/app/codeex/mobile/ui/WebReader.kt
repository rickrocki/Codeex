package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.text.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.*
import app.codeex.mobile.R
import app.codeex.mobile.web.*
import kotlinx.coroutines.*

@Composable
internal fun ReaderStyle(n:WebNavigator) {
    val tr=LocalWords.current
    val tab=n.tab
    Bottom(tr(R.string.extra_web_reader_title),{n.back()}) {
        Column(Modifier.verticalScroll(rememberScrollState()).padding(bottom=12.dp)) {
            SectionTitle(tr(R.string.extra_web_reader_fontsize))
            val levels=listOf(15,18,23)
            Segments(listOf(tr(R.string.extra_web_reader_fontsize_small),tr(R.string.extra_web_reader_fontsize_medium),
                tr(R.string.extra_web_reader_fontsize_large)),levels.indexOf(tab.readerSize)) {n.record(tab.copy(readerSize=levels[it]))}
            SectionTitle(tr(R.string.extra_web_reader_theme))
            val themes=listOf("light","sepia","dark")
            Segments(listOf(tr(R.string.extra_web_reader_theme_light),tr(R.string.extra_web_reader_theme_sepia),
                tr(R.string.extra_web_reader_theme_dark)),themes.indexOf(tab.readerTheme)) {n.record(tab.copy(readerTheme=themes[it]))}
            SectionTitle(tr(R.string.extra_web_reader_width))
            Segments(listOf(tr(R.string.extra_web_reader_width_narrow),tr(R.string.extra_web_reader_width_normal),
                tr(R.string.extra_web_reader_width_wide)),tab.readerWidth) {n.record(tab.copy(readerWidth=it))}
            Spacer(Modifier.height(14.dp))
            Primary(tr(R.string.extra_web_action_done)) {n.back()}
        }
    }
}

@Composable
internal fun FindOnPage(n:WebNavigator) {
    val tr=LocalWords.current
    val query=n.find ?:return
    val focus=remember {FocusRequester()}
    val manager=LocalFocusManager.current
    LaunchedEffect(Unit) {focus.requestFocus()}
    LaunchedEffect(query,n.document) {
        if(n.document==null) {
            if(query.isNotEmpty()) {delay(110);n.view?.findAllAsync(query)}
            else {n.view?.clearMatches();n.found=0;n.position=0}
        }
    }
    fun step(delta:Int) {
        if(n.found<=0) return
        if(n.document==null) n.view?.findNext(delta>0)
        else n.position=(n.position+n.found+delta)%n.found
    }
    Row(Modifier.fillMaxWidth().padding(horizontal=8.dp,vertical=3.dp),verticalAlignment=Alignment.CenterVertically) {
        Entry(query,tr(R.string.extra_web_find_placeholder),Modifier.weight(1f).focusRequester(focus),
            onDone={manager.clearFocus();step(1)}) {n.position=0;n.find=it.take(500)}
        if(query.isNotBlank()) Label(if(n.found>0)"${n.position+1}/${n.found}" else "0/0",11,C.sub,
            modifier=Modifier.padding(horizontal=5.dp))
        Action(R.drawable.ic_chevrondownoutline14,tr(R.string.extra_web_find_prev),15,C.accent,32,Modifier.rotate(180f)) {step(-1)}
        Action(R.drawable.ic_chevrondownoutline14,tr(R.string.extra_web_find_next),15,C.accent,32) {step(1)}
        Action(R.drawable.ic_closeoutline16,tr(R.string.extra_web_find_close),15,C.sub,32) {n.clearFind()}
    }
    if(n.document!=null) Row(Modifier.padding(horizontal=8.dp,vertical=4.dp),horizontalArrangement=Arrangement.spacedBy(6.dp)) {
        for((i,id) in listOf(R.string.extra_web_find_casesensitive,R.string.extra_web_find_wholeword).withIndex()) {
            val enabled=if(i==0)n.matchCase else n.wholeWord
            Label(tr(id),12,if(enabled) C.accent else C.sub,modifier=Modifier.background(if(enabled)C.bubble else C.card,CircleShape)
                .flatTap {if(i==0)n.matchCase=!n.matchCase else n.wholeWord=!n.wholeWord}.padding(8.dp))
        }
    }
}

@Composable
internal fun ArticleView(n:WebNavigator,article:Article) {
    val tab=n.tab
    val background=when(tab.readerTheme) {
        "dark" -> Color(0xff16171a)
        "sepia" -> Color(0xfff4ecd9)
        else -> Color.White
    }
    val ink=when(tab.readerTheme) {
        "dark" -> Color(0xffe4e5ea)
        "sepia" -> Color(0xff493c2b)
        else -> Color(0xff222329)
    }
    val query=n.find.orEmpty()
    val match=n.matchCase
    val whole=n.wholeWord
    val hits by produceState(emptyList<ArticleHit>(),article,query,match,whole) {
        value=emptyList()
        if(query.isNotBlank()) {
            delay(100)
            value=withContext(Dispatchers.Default) {article.find(query,match,whole)}
        }
    }
    val rows=remember(hits) {hits.groupBy {it.paragraph}}
    LaunchedEffect(hits) {n.found=hits.size;n.position=0}
    val chosen=hits.getOrNull(n.position)
    val list=rememberLazyListState()
    LaunchedEffect(chosen) {chosen?.let {list.scrollToItem(it.paragraph+1)}}
    val width=listOf(460,640,860)[tab.readerWidth]
    Box(Modifier.fillMaxSize().background(background),contentAlignment=Alignment.TopCenter) {
        SelectionContainer {
            LazyColumn(Modifier.widthIn(max=width.dp).fillMaxHeight(),state=list,verticalArrangement=Arrangement.spacedBy(15.dp),
                contentPadding=PaddingValues(horizontal=listOf(28,19,12)[tab.readerWidth].dp,vertical=24.dp)) {
                item {Text(article.title.ifBlank {tab.display},fontSize=(tab.readerSize+9).sp,color=ink,
                    fontWeight=FontWeight.Bold,lineHeight=(tab.readerSize+18).sp)}
                itemsIndexed(article.paragraphs) {index,row->
                    val marked=rows[index].orEmpty()
                    val target=chosen?.takeIf {it.paragraph==index}
                    val styled=remember(row,marked,target) {buildAnnotatedString {
                        append(row.text)
                        for(hit in marked) addStyle(SpanStyle(color=Color.Black,background=if(hit==target)Color(0xffffa940) else Color(0xffffed8b)),
                            hit.offset,hit.end)
                    }}
                    val size=tab.readerSize+if(row.level>0) (7-row.level).coerceIn(1,6) else 0
                    Text(styled,fontSize=size.sp,lineHeight=(size*1.62f).sp,color=ink,
                        fontWeight=if(row.level>0) FontWeight.SemiBold else FontWeight.Normal)
                }
            }
        }
    }
}
