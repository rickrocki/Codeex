package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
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

import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.core.*
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.window.Dialog
import androidx.core.view.WindowCompat
import kotlin.math.cos
import kotlin.math.sin

@Immutable
class Colors(val dark: Boolean) {
    val background = if (dark) Color.Black else Color(0xFFEDF4FD)
    val sidebar = if (dark) Color(0xFF111113) else Color(0xFFE6F0FD)
    val card = if (dark) Color(0xFF1C1C1E) else Color.White
    val menu = if (dark) Color(0xF026282F) else Color(0xF9FAFCFF)
    val surface = if (dark) Color(0xFF2C2C2E) else Color(0xFFE5EFFB)
    val soft = if (dark) Color(0xFF2C2C2E) else Color(0xFFF0F0F3)
    val text = if (dark) Color(0xFFF5F5F7) else Color(0xFF1C1C1E)
    val sub = if (dark) Color(0xFFC2C2C9) else Color(0xFF56565D)
    val muted = if (dark) Color(0xFFADADB5) else Color(0xFF686870)
    val divider = if (dark) Color(0xff38383a) else Color(0xffdadae0)
    val border = if (dark) Color(0x3DFFFFFF) else Color(0xEBFFFFFF)
    val accent = if (dark) Color(0xff54acff) else Color(0xff0064d2)
    val blue = if (dark) Color(0xff54acff) else Color(0xff326ff2)
    val onBlue = Color.White
    val bubble = if (dark) Color(0xff143455) else Color(0xffd8e9ff)
    val warn = if (dark) Color(0xffff746d) else Color(0xffdf3731)
    val success = if (dark) Color(0xff63dc95) else Color(0xff008634)
    val shadow = if (dark) Color.Black else Color(0xFF415A79)
}

private val LocalPilotPalette = staticCompositionLocalOf { Colors(false) }

@Composable
internal fun pilotWindowWidth(): Int {
    val pixels = LocalWindowInfo.current.containerSize.width
    return with(LocalDensity.current) { pixels.toDp().value.toInt().coerceAtLeast(1) }
}

@Composable
internal fun pilotWindowHeight(): Int {
    val pixels = LocalWindowInfo.current.containerSize.height
    return with(LocalDensity.current) { pixels.toDp().value.toInt().coerceAtLeast(1) }
}
val C @Composable @ReadOnlyComposable get() = LocalPilotPalette.current
val LocalPilot = staticCompositionLocalOf<Pilot> { error("Pilot is not initialized") }
val P @Composable @ReadOnlyComposable get() = LocalPilot.current

@Composable
fun PilotTheme(vm: Pilot, content: @Composable () -> Unit) {
    val dark = when (vm.options.text("theme")) {
        "dark" -> true
        "light" -> false
        else -> isSystemInDarkTheme()
    }
    val c = remember(dark) { Colors(dark) }
    val activity = androidx.activity.compose.LocalActivity.current as? ComponentActivity
    LaunchedEffect(activity, dark) {
        val style = if (dark) SystemBarStyle.dark(0) else SystemBarStyle.light(0, 0)
        activity?.enableEdgeToEdge(style, style)
    }
    val colors = if (dark) darkColorScheme(primary = c.accent, surface = c.card, background = c.background)
        else lightColorScheme(primary = c.accent, surface = c.card, background = c.background)
    val context = LocalContext.current
    val language = vm.options.text("lang", "zh-Hans")
    val words = remember(context, language, LocalConfiguration.current) { Words(context, language) }
    CompositionLocalProvider(LocalPilotPalette provides c, LocalPilot provides vm, LocalWords provides words) {
        MaterialTheme(colorScheme = colors) { content() }
    }
}

@Composable
fun Scale(amount: Float, content: @Composable () -> Unit) {
    val base = LocalDensity.current
    CompositionLocalProvider(LocalDensity provides Density(base.density, base.fontScale * amount), content = content)
}

@Composable
fun Label(
    text: String, size: Number = 15, color: Color = C.text, weight: FontWeight = FontWeight.Normal,
    modifier: Modifier = Modifier, lines: Int = Int.MAX_VALUE, height: Number = size.toFloat() * 1.36f,
    align: TextAlign? = null, decoration: TextDecoration? = null
) {
    Text(text, modifier, color, fontSize = size.toFloat().sp, fontWeight = weight, textAlign = align,
        lineHeight = height.toFloat().sp, maxLines = lines, overflow = TextOverflow.Ellipsis,
        textDecoration = decoration, style = TextStyle(platformStyle = PlatformTextStyle(includeFontPadding = false)))
}

@Composable
fun Glyph(id: Int, size: Number = 18, tint: Color = C.sub, label: String? = null, modifier: Modifier = Modifier) {
    Icon(painterResource(id), label, modifier.size(size.toFloat().dp), tint)
}

@Composable
fun Action(id: Int, label: String, size: Number = 19, color: Color = C.sub,
           box: Number = 40, modifier: Modifier = Modifier, onTap: () -> Unit) {
    Box(modifier.size(box.toFloat().dp).clip(CircleShape).clickable(role = Role.Button, onClick = onTap),
        contentAlignment = Alignment.Center) { Glyph(id, size, color, label) }
}

@Composable
fun Modifier.flatTap(enabled: Boolean = true, click: () -> Unit): Modifier {
    val source = remember { MutableInteractionSource() }
    return clickable(source, null, enabled, role = Role.Button, onClick = click)
}

@Composable
fun Line(start: Number = 0, end: Number = 0, color: Color = C.divider) {
    HorizontalDivider(Modifier.padding(start = start.toFloat().dp, end = end.toFloat().dp), Dp.Hairline, color)
}

@Composable
fun Primary(text: String, enabled: Boolean = true, onTap: () -> Unit) {
    Box(Modifier.fillMaxWidth().heightIn(min = 48.dp).clip(RoundedCornerShape(12.dp))
        .background(C.blue.copy(alpha = if (enabled) 1f else .45f))
        .clickable(enabled = enabled, role = Role.Button, onClick = onTap).padding(12.dp), contentAlignment = Alignment.Center) {
        Label(text, 16, Color.White, FontWeight.SemiBold)
    }
}

@Composable
fun Toggle(value: Boolean, width: Number = 44, onTap: () -> Unit) {
    val fraction by animateFloatAsState(if (value) 1f else 0f, tween(150), label = "Switch")
    val length = width.toFloat().dp
    Box(Modifier.size(length, length * .59f).clip(CircleShape)
        .background(if (value) Color(0xff65ba69) else Color(0xff878c94))
        .clickable(role = Role.Switch, onClick = onTap).padding(3.dp)) {
        Box(Modifier.offset { IntOffset(((length * .41f) * fraction).roundToPx(),0) }.fillMaxHeight().aspectRatio(1f).background(Color.White, CircleShape))
    }
}

@Composable
fun Entry(text: String, hint: String, modifier: Modifier = Modifier, search: Boolean = false,
          onDone: (() -> Unit)? = null, changed: (String) -> Unit) {
    val tr = LocalWords.current
    Row(modifier.heightIn(min = 46.dp).background(C.soft, RoundedCornerShape(13.dp))
        .padding(horizontal = 14.dp, vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
        if (search) {
            Glyph(R.drawable.ic_searchoutline14, 19)
            Spacer(Modifier.width(11.dp))
        }
        val color = C.text
        BasicTextField(text, changed, Modifier.weight(1f), singleLine = true,
            keyboardOptions = KeyboardOptions(imeAction = if (search) ImeAction.Search else ImeAction.Done),
            keyboardActions = KeyboardActions(onDone = { onDone?.invoke() }, onSearch = { onDone?.invoke() }),
            textStyle = TextStyle(color = color, fontSize = 16.sp), cursorBrush = SolidColor(C.accent),
            decorationBox = { field ->
                Box { if (text.isEmpty()) Label(hint, 16, C.sub)
                    field() }
            })
        if (search && text.isNotEmpty()) Action(R.drawable.ic_closeoutline16, tr(R.string.ui_chat_goal_clear), 14, box = 22) { changed("") }
    }
}

@Composable
fun Confirm(title: String, detail: String, yes: String, dismiss: () -> Unit, accept: () -> Unit) {
    val tr = LocalWords.current
    AlertDialog(onDismissRequest = dismiss, title = { Label(title, 19, weight = FontWeight.Bold) },
        text = { Label(detail, 15, C.sub) }, containerColor = C.card,
        confirmButton = { TextButton(onClick = accept) { Label(yes, 16, C.accent) } },
        dismissButton = { TextButton(onClick = dismiss) { Label(tr(R.string.ui_common_cancel), 16, C.sub) } })
}

@Composable
fun AskText(title: String, initial: String, hint: String, confirm: String, close: () -> Unit, submit: (String) -> Unit) {
    val tr = LocalWords.current
    var value by remember(initial) { mutableStateOf(initial) }
    val finish = { if (value.isNotBlank()) submit(value.trim()) }
    AlertDialog(onDismissRequest = close, containerColor = C.card,
        title = { Label(title, 18, weight = FontWeight.Bold) },
        text = { Entry(value, hint, Modifier.fillMaxWidth(), onDone = finish) { value = it } },
        confirmButton = { TextButton(onClick = finish, enabled = value.isNotBlank()) { Text(confirm) } },
        dismissButton = { TextButton(onClick = close) { Text(tr(R.string.ui_common_cancel)) } })
}

@Composable
fun CardBox(modifier: Modifier = Modifier, radius: Int = 16, content: @Composable ColumnScope.() -> Unit) {
    Column(modifier.fillMaxWidth().clip(RoundedCornerShape(radius.dp)).background(C.card), content = content)
}

@Composable
fun SectionTitle(title: String) {
    Label(title, 13, C.sub, FontWeight.SemiBold, Modifier.padding(start = 4.dp, top = 23.dp, bottom = 10.dp))
}

@Composable
fun Top(title: String, trailing: @Composable RowScope.() -> Unit = {}, back: (() -> Unit)? = null) {
    val tr = LocalWords.current
    val p = P
    Box(Modifier.fillMaxWidth().height(48.dp).padding(horizontal = 10.dp), contentAlignment = Alignment.Center) {
        Action(R.drawable.ic_arrowleftoutline18, tr(R.string.ui_common_backa11y), 18, C.blue, modifier = Modifier.align(Alignment.CenterStart)) {
            if (back == null) p.back() else back()
        }
        Label(title, 14, C.text, FontWeight.Medium, Modifier.padding(horizontal = 52.dp), 1)
        Row(Modifier.align(Alignment.CenterEnd), verticalAlignment = Alignment.CenterVertically, content = trailing)
    }
}

// The existing top bar leaves the lower part of the status bar inset for touch padding.
@Composable
fun Modifier.pilotInsets(bottom: Boolean = true): Modifier {
    val top = with(LocalDensity.current) { WindowInsets.statusBars.getTop(this).toDp() }
    val vertical = if (bottom) WindowInsetsSides.Horizontal + WindowInsetsSides.Bottom else WindowInsetsSides.Horizontal
    return windowInsetsPadding(WindowInsets.systemBars.union(WindowInsets.displayCutout).only(vertical))
        .padding(top = (top - 12.dp).coerceAtLeast(0.dp))
}

@Composable
fun PageLayout(title: String, trailing: @Composable RowScope.() -> Unit = {}, back: (() -> Unit)? = null,
               content: @Composable ColumnScope.() -> Unit) {
    Column(Modifier.fillMaxSize().background(C.background).pilotInsets().imePadding(),
        horizontalAlignment = Alignment.CenterHorizontally) {
        Top(title, trailing, back)
        Column(Modifier.widthIn(max = 700.dp).fillMaxWidth().weight(1f)
            .verticalScroll(rememberScrollState()).padding(horizontal = 16.dp).padding(bottom = 32.dp), content = content)
    }
}

@Composable
fun RowItem(label: String, subtitle: String = "", icon: Int? = null, color: Color = C.text,
            trailing: @Composable (() -> Unit)? = null, subtitleLines:Int=3, onTap: (() -> Unit)? = null) {
    Row(Modifier.fillMaxWidth().then(if (onTap == null) Modifier else Modifier.clickable(onClick = onTap))
        .heightIn(min = 57.dp).padding(horizontal = 16.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
        if (icon != null) {
            Box(Modifier.size(34.dp).background(C.soft, RoundedCornerShape(9.dp)), contentAlignment = Alignment.Center) {
                Glyph(icon, 17, C.blue)
            }
            Spacer(Modifier.width(12.dp))
        }
        Column(Modifier.weight(1f)) {
            Label(label, 15, color, FontWeight.SemiBold)
            if (subtitle.isNotEmpty()) Label(subtitle, 12, C.muted, modifier = Modifier.padding(top = 3.dp), lines = subtitleLines)
        }
        if (trailing != null) trailing() else if (onTap != null) Glyph(R.drawable.ic_chevronrightoutline14, 12)
    }
}

@Composable
fun BoardLight(modifier: Modifier = Modifier) {
    val colors = C
    val vm = P
    val phase = if (vm.foreground && vm.options.enabled("motion")) {
        rememberInfiniteTransition(label = "Board").animateFloat(0f,1f,
            infiniteRepeatable(tween(25000, easing = LinearEasing)), label = "Light")
    } else remember { mutableFloatStateOf(0f) }
    val stops = remember { arrayOf(0f to Color(0xFFC0F5FF), .14f to Color(0xFF9CD3FF), .34f to Color(0xFFC5CEFF),
        .50f to Color(0xFFFFC9E1), .64f to Color(0xFFCFBFFF), .82f to Color(0xFF91E9FF), 1f to Color(0xFFD9E5FF)) }
    BoxWithConstraints(modifier.fillMaxWidth().fillMaxHeight(.85f).clipToBounds()) {
        val w = maxWidth
        Box(Modifier.wrapContentWidth(Alignment.Start, unbounded = true).width(w * 2).fillMaxHeight()
            .graphicsLayer {
                translationX = -size.width * .225f * (1f - cos(phase.value * 6.2831855f))
                alpha = if (colors.dark) .27f else .85f
            }.drawWithCache {
                val angle = Math.toRadians(20.0)
                val x = cos(angle).toFloat()
                val y = sin(angle).toFloat()
                val half = (size.width * x + size.height * y) / 2f
                val delta = Offset(x * half, y * half)
                val middle = Offset(size.width / 2f, size.height / 2f)
                val brush = Brush.linearGradient(*stops, start = middle - delta, end = middle + delta)
                onDrawBehind { drawRect(brush) }
            })
        Box(Modifier.matchParentSize().background(Brush.verticalGradient(
            listOf(colors.background.copy(alpha = if (colors.dark) .06f else .02f), colors.background))))
    }
}
