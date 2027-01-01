package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.graphics.*
import androidx.compose.ui.platform.*
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.*
import androidx.compose.ui.unit.*
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.state.*
import kotlinx.coroutines.*

import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.waitForUpOrCancellation
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics

@Composable
fun QuestionDock(card:Json) {
    val p=P
    val key=p.selected ?: return
    val rpc=card.str("rpcId")
    val signed=card.toString()
    key(key,rpc) {
        RespondPanel(key,card,p.isAnswering(key,rpc),p.foreground) {data->
            if(p.selected==key && p.foreground && p.pendingCard?.toString()==signed) p.answer(card,data)
        }
    }
}

@Composable
internal fun RespondPanel(key:ThreadKey,card:Json,busy:Boolean,foreground:Boolean,submit:(Json)->Unit) {
    val tr=LocalWords.current
    val p=P
    val locale=p.options.text("lang","zh-Hans").let {
        if(it=="system") LocalConfiguration.current.locales[0].toLanguageTag() else it
    }
    val prompts=card.rows("questions")
    val active=!busy && foreground && LocalWindowInfo.current.isWindowFocused
    val screen=pilotWindowHeight()
    var collapsed by remember {mutableStateOf(false)}
    val enabled=active && card.str("rpcId").isNotBlank()
    CardBox(Modifier.border(1.dp,C.divider,RoundedCornerShape(20.dp)),20) {
        Column(Modifier.heightIn(max=maxOf(160,(screen*.62f).toInt()).dp)) {
            if(busy) LinearProgressIndicator(Modifier.fillMaxWidth())
            if(card.isToolRequest()) {
                ToolApproval(card,enabled,submit)
            } else if(prompts.isEmpty()) {
                RowItem(tr(R.string.extra_question_submitting),icon=R.drawable.ic_reloadoutline16) {p.reconnect(key.device)}
            } else key(prompts.map {it.str("id")}) {
                val answers=remember {mutableStateMapOf<String,Json>()}
                var index by remember {mutableIntStateOf(0)}
                val row=prompts[index]
                val prompt=remember(row,locale) {HostPrompt(row,locale)}
                val id=prompt.id
                val selected=answers[id]?.strings("selected").orEmpty()
                val custom=answers[id]?.str("custom").orEmpty()
                val multiple=!key.codex && !prompt.access && !prompt.plan &&
                    row.optBoolean("multiSelect",row.optBoolean("multiple"))
                val single=prompts.size==1
                val title=when {
                    prompt.plan -> tr(R.string.extra_plan_pending)
                    prompt.access -> prompt.subject.str("name",fallback=tr(R.string.extra_approval_waiting))
                    else -> row.str("header",fallback=prompt.title)
                }
                fun finish(answer:Json?) {
                    if(!enabled || answer==null) return
                    answers[id]=answer
                    if(index<prompts.lastIndex) {index++;return}
                    val values=prompts.mapNotNull {answers[it.str("id")]}
                    val payload=json("answer" to json("answers" to values))
                    if(card.acceptsResponse(key,payload)) submit(payload)
                    else p.toast(tr(R.string.extra_question_incomplete))
                }
                Row(Modifier.fillMaxWidth().clickable {collapsed=!collapsed}.padding(horizontal=16.dp,vertical=9.dp),
                    verticalAlignment=Alignment.CenterVertically) {
                    Label(title,15,C.text,FontWeight.SemiBold,Modifier.weight(1f),if(collapsed)1 else 4)
                    if(!single) Label("${index+1}/${prompts.size}",12,C.sub,modifier=Modifier.padding(horizontal=5.dp))
                    Glyph(R.drawable.ic_chevrondownoutline14,14,C.sub,
                        tr(if(collapsed) R.string.extra_question_expand else R.string.extra_question_collapse),
                        Modifier.rotate(if(collapsed) 180f else 0f))
                }
                if(!collapsed) {
                    Line()
                    key(id) {
                        Column(Modifier.weight(1f,false).verticalScroll(rememberScrollState()).padding(horizontal=16.dp,vertical=10.dp),
                            verticalArrangement=Arrangement.spacedBy(8.dp)) {
                            if(prompt.title.isNotEmpty() && title!=prompt.title && !prompt.plan)
                                Label(prompt.title,15,weight=FontWeight.Medium)
                            if(prompt.detail.isNotEmpty()) SelectionContainer {
                                when(row.str("detailFormat")) {
                                    "code","diff" -> CodeBox(row.str("detailFormat"),prompt.detail)
                                    else -> if(prompt.plan) Markdown(prompt.detail,key) else Label(prompt.detail,13,C.sub,height=20)
                                }
                            }
                            for(link in row.rows("links")) {
                                val url=link.str("url","href")
                                if(url.startsWith("https://") || url.startsWith("http://"))
                                    Label(link.str("title","label",fallback=url),13,C.accent,
                                        modifier=Modifier.clickable {p.visit(RemoteFile.link(key,url))}.padding(vertical=5.dp))
                            }
                            if(!prompt.direct || !single) {
                                for(option in prompt.options) {
                                    val label=option.str("label","name")
                                    val chosen=label in selected
                                    Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(10.dp))
                                        .background(if(chosen) C.bubble else C.soft).clickable(enabled) {
                                            val values=if(multiple) {
                                                if(chosen) selected-label else selected+label
                                            } else listOf(label)
                                            answers[id]=json("id" to id,"selected" to values,
                                                "custom" to custom.takeIf {multiple && it.isNotBlank() && it!=SKIP_MARKER})
                                        }.padding(12.dp),verticalAlignment=Alignment.CenterVertically) {
                                        Column(Modifier.weight(1f)) {
                                            Label(label,14,if(chosen) C.accent else C.text)
                                            if(option.has("description")) Label(option.str("description"),12,C.sub)
                                        }
                                        if(chosen) Glyph(R.drawable.ic_checkoutline16,16,C.accent)
                                    }
                                }
                                if(!prompt.access && !prompt.plan)
                                    Entry(if(answers[id]?.optBoolean("skipConfirmed")==true) "" else custom,
                                        tr(R.string.extra_question_placeholder),Modifier.fillMaxWidth()) {
                                        answers[id]=json("id" to id,"selected" to if(multiple) selected else emptyList<String>(),
                                            "custom" to if(key.codex) it.take(16000) else it)
                                    }
                            }
                        }
                    }
                    if(prompt.direct && single) {
                        DirectResponse(prompt,enabled) {finish(prompt.select(it))}
                    } else Row(Modifier.fillMaxWidth().padding(horizontal=10.dp,vertical=4.dp),verticalAlignment=Alignment.CenterVertically) {
                        if(index>0) TextButton(onClick={index--},enabled=enabled) {Text(tr(R.string.extra_question_prev))}
                        Spacer(Modifier.weight(1f))
                        if(!prompt.plan && !prompt.access) Label(tr(R.string.pilot_hold_skip),
                            13,C.sub,modifier=Modifier.weight(1f,fill=false).padding(horizontal=8.dp).pointerInput(index,key,enabled,id,card.str("rpcId"),custom,selected) {
                                awaitEachGesture {
                                    val first=awaitFirstDown()
                                    if(!enabled || !p.foreground || currentEvent.changes.size!=1) return@awaitEachGesture
                                    val epoch=p.gestureEpoch
                                    val up=waitForUpOrCancellation()
                                    if(up!=null && up.id==first.id && p.foreground && epoch==p.gestureEpoch &&
                                        up.uptimeMillis-first.uptimeMillis>=800L)
                                        finish(skippedAnswer(id))
                                }
                            }.padding(vertical=14.dp))
                        TextButton(onClick={finish(answers[id])},enabled=enabled && (selected.isNotEmpty() || custom.isNotBlank())) {
                            Text(tr(if(index<prompts.lastIndex) R.string.extra_question_next else R.string.ui_chat_question_submit))
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun DirectResponse(prompt:HostPrompt,enabled:Boolean,choose:(String)->Unit) {
    val tr=LocalWords.current
    val p=P
    var more by remember(prompt) {mutableStateOf(false)}
    Row(Modifier.fillMaxWidth().padding(horizontal=12.dp,vertical=8.dp),
        horizontalArrangement=Arrangement.spacedBy(6.dp),verticalAlignment=Alignment.CenterVertically) {
        if(prompt.alternatives.isNotEmpty()) Box {
            Action(R.drawable.ic_ellipsisoutline16,tr(R.string.ui_edgerail_more),17,C.sub,32) {if(enabled) more=true}
            DropdownMenu(expanded=more,onDismissRequest={more=false}) {
                for(label in prompt.alternatives) DropdownMenuItem(text={Label(label,14)},enabled=enabled,
                    onClick={more=false;choose(label)})
            }
        }
        OutlinedButton(onClick={
            prompt.reject?.let(choose)?:p.toast(tr(R.string.extra_plan_norevise))
        },enabled=enabled,modifier=Modifier.weight(1f)) {
            Label(if(prompt.plan) tr(R.string.extra_plan_revise) else prompt.reject.orEmpty(),14,C.text,lines=2)
        }
        Button(onClick={prompt.approve?.let(choose)},enabled=enabled,modifier=Modifier.weight(1f),
            colors=ButtonDefaults.buttonColors(containerColor=C.blue)) {
            Label(if(prompt.plan) tr(R.string.extra_plan_approve) else prompt.approve.orEmpty(),14,C.onBlue,lines=2)
        }
    }
}

@Composable
private fun ColumnScope.ToolApproval(card:Json,enabled:Boolean,submit:(Json)->Unit) {
    val tr=LocalWords.current
    val id=card.str("approvalId")
    var denial by remember(id) {mutableStateOf(false)}
    var reason by remember(id) {mutableStateOf("")}
    fun answer(allow:Boolean) {
        if(!enabled) return
        val response=json("approvalId" to id,"outcome" to if(allow) "allowed-once" else "rejected")
        if(!allow && reason.isNotBlank()) response.put("reason",reason.trim())
        submit(response)
    }
    Label(tr(R.string.extra_approval_waiting),13,C.sub,modifier=Modifier.padding(horizontal=16.dp,vertical=10.dp))
    Line()
    Column(Modifier.weight(1f,false).verticalScroll(rememberScrollState()).padding(horizontal=16.dp,vertical=12.dp),
        verticalArrangement=Arrangement.spacedBy(6.dp)) {
        val tool=card.str("toolName",fallback=tr(R.string.extra_approval_unknowntool))
        val heading=card.str("title","reason","message","description",fallback=tr(R.string.extra_approval_escalate).replace("{tool}",tool))
        Label(heading,15,C.text,FontWeight.Medium,height=24)
        for(text in listOf(card.str("reason"),card.str("description","message"),card.str("fact")).distinct()) {
            if(text.isNotBlank() && text!=heading) Label(text,13,if(card.optBoolean("factHighlight")) C.warn else C.sub,height=20)
        }
        if(card.str("command").isNotBlank()) SelectionContainer { CodeBox("shell",card.str("command")) }
        if(denial) Entry(reason,tr(R.string.extra_approval_reasonplaceholder),Modifier.fillMaxWidth()) {reason=it.take(2000)}
    }
    Row(Modifier.fillMaxWidth().padding(horizontal=16.dp,vertical=8.dp),horizontalArrangement=Arrangement.spacedBy(8.dp,Alignment.End)) {
        if(denial) TextButton(onClick={denial=false},enabled=enabled) {Text(tr(R.string.ui_common_cancel))}
        OutlinedButton(onClick={if(denial) answer(false) else denial=true},enabled=enabled) {
            Label(tr(R.string.ui_chat_approval_deny),14,C.warn)
        }
        if(!denial) Button(onClick={answer(true)},enabled=enabled,colors=ButtonDefaults.buttonColors(containerColor=C.blue)) {
            Label(tr(R.string.ui_chat_approval_allowonce),14,C.onBlue)
        }
    }
}
