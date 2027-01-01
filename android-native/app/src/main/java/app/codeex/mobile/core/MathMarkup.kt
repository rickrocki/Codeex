package app.codeex.mobile.core

private val safeCommands = """
alpha beta gamma delta epsilon varepsilon zeta eta theta vartheta iota kappa lambda mu nu xi omicron pi varpi rho varrho sigma varsigma tau upsilon phi varphi chi psi omega
Gamma Delta Theta Lambda Xi Pi Sigma Upsilon Phi Psi Omega
frac dfrac tfrac cfrac sqrt binom dbinom tbinom sum prod coprod int iint iiint oint limits nolimits lim limsup liminf
exp log ln lg sin cos tan cot sec csc arcsin arccos arctan sinh cosh tanh coth min max sup inf mod pmod bmod gcd det dim
ker arg deg Pr hom emptyset varnothing infty partial nabla hbar forall exists nexists neg lnot land lor wedge vee cap cup bigcap bigcup in notin ni
subset subseteq supset supseteq properapprox approx equiv propto le ge leq geq lt gt ll gg leqslant geqslant ne neq sim simeq cong asymp
pm mp times div cdot cdots ldots vdots ddots dots dotsb dotsc star ast circ bullet otimes oplus odot bigoplus bigotimes
left right middle lvert rvert lVert rVert vert Vert langle rangle lfloor rfloor lceil rceil lbrace rbrace
to mapsto rightarrow leftarrow Leftarrow Rightarrow Leftrightarrow leftrightarrow longrightarrow longleftarrow Longrightarrow
implies iff uparrow downarrow Updownarrow nearrow searrow hookrightarrow xrightarrow xleftarrow
mathcal mathbb mathbf mathrm mathit mathsf mathtt mathfrak boldsymbol bm text textrm textbf textit operatorname rm bf it
quad qquad enspace smallskip displaystyle textstyle scriptstyle scriptscriptstyle widehat widetilde hat tilde bar dot ddot vec overline underline
overbrace underbrace overset underset stackrel substack begin end matrix pmatrix bmatrix Bmatrix vmatrix Vmatrix cases aligned align array gathered split
big Big bigg Bigg bigl bigr Bigl Bigr biggl biggr Biggl Biggr backslash because therefore aleph imath jmath
perp parallel angle triangle square prime Re Im ell top bot check breve acute grave circledast degree
""".trim().split(Regex("\\s+")).toSet()

// Render arithmetic and typesetting only. No macro definitions, external resources
// or expansion commands are accepted from a message.
fun renderableMath(text: String): Boolean {
    if (text.isBlank() || text.length > 4096) return false
    var depth = 0
    var commands = 0
    var i = 0
    while (i < text.length) {
        when (text[i++]) {
            '{' -> if (++depth > 32) return false
            '}' -> if (--depth < 0) return false
            '\\' -> {
                if (i == text.length || ++commands > 384) return false
                val start = i
                while (i < text.length && text[i].isLetter()) i++
                if (i == start) {
                    if (text[i++] !in "\\,;: %{}#_&!|$") return false
                } else if (text.substring(start,i) !in safeCommands) return false
            }
        }
    }
    return depth == 0
}

private val codeFence = Regex("""^\s{0,3}([\x60]{3,}|~{3,}).*""")
private val externalDelimiters = Regex("""\\\((.+?)\\\)""")
val inlineFormula = Regex("""(?<![\\$])\$(?![\s$])([^\n$]{1,512}?)(?<!\s)\$(?![$0-9])""")

/** Parse display math before Markdown consumes backslash escapes. Preserve fenced code verbatim. */
fun mathBlocks(source: String): String {
    if ("$$" !in source && "\\[" !in source && "\\(" !in source) return source
    val lines = source.split('\n')
    val result = ArrayList<String>(lines.size)
    var fence = ""
    var i = 0
    while (i < lines.size) {
        val line = lines[i++]
        val token = codeFence.matchEntire(line)?.groupValues?.get(1)
        if (fence.isNotEmpty() || token != null) {
            if (fence.isEmpty()) fence = token!!
            else if (token != null && token.startsWith(fence) && line.trim() == token) fence = ""
            result += line
            continue
        }
        val trimmed = line.trim()
        val end = when {
            trimmed.startsWith("$$") -> "$$"
            trimmed.startsWith("\\[") -> "\\]"
            else -> ""
        }
        if (end.isNotEmpty()) {
            val start = i
            var contents = trimmed.drop(2)
            while (!contents.endsWith(end) && contents.length <= 4096 && i < lines.size && i - start < 100 &&
                !codeFence.matches(lines[i])) contents += "\n" + lines[i++].trimEnd()
            if (contents.endsWith(end)) {
                val expression = contents.dropLast(2).trim()
                if (renderableMath(expression)) {
                    result += "~~~math"
                    result += expression
                    result += "~~~"
                    continue
                }
            }
            i = start
        }
        result += if ('\u0060' in line) line else externalDelimiters.replace(line) {
            "\$" + it.groupValues[1] + "\$"
        }
    }
    return result.joinToString("\n")
}
