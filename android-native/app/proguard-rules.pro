# The app uses explicit component names and JSON keys, no reflective model lookup.
# JLaTeXMath looks up bundled macro handlers and font definitions by name.
-keep class org.scilab.forge.jlatexmath.** { *; }
-keep class ru.noties.jlatexmath.** { *; }
