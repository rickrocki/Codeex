.class public final Lcom/swmansion/enriched/markdown/styles/MathStyle$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/styles/MathStyle;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/styles/MathStyle$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/MathStyle;
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const-string p0, "fontSize"

    .line 8
    .line 9
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 10
    .line 11
    .line 12
    move-result-wide v0

    .line 13
    double-to-float p0, v0

    .line 14
    invoke-virtual {p2, p0}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromSP(F)F

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    const-string p0, "color"

    .line 19
    .line 20
    invoke-virtual {p2, p1, p0}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 21
    .line 22
    .line 23
    move-result v2

    .line 24
    const-string p0, "backgroundColor"

    .line 25
    .line 26
    invoke-virtual {p2, p1, p0}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    const-string p0, "padding"

    .line 31
    .line 32
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 33
    .line 34
    .line 35
    move-result-wide v4

    .line 36
    double-to-float p0, v4

    .line 37
    invoke-virtual {p2, p0}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 38
    .line 39
    .line 40
    move-result v4

    .line 41
    const-string p0, "marginTop"

    .line 42
    .line 43
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 44
    .line 45
    .line 46
    move-result-wide v5

    .line 47
    double-to-float p0, v5

    .line 48
    invoke-virtual {p2, p0}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 49
    .line 50
    .line 51
    move-result v5

    .line 52
    const-string p0, "marginBottom"

    .line 53
    .line 54
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 55
    .line 56
    .line 57
    move-result-wide v6

    .line 58
    double-to-float p0, v6

    .line 59
    invoke-virtual {p2, p0}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 60
    .line 61
    .line 62
    move-result v6

    .line 63
    const-string p0, "textAlign"

    .line 64
    .line 65
    const-string v0, "center"

    .line 66
    .line 67
    invoke-virtual {p2, p1, p0, v0}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseString(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object v7

    .line 71
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 72
    .line 73
    invoke-direct/range {v0 .. v7}, Lcom/swmansion/enriched/markdown/styles/MathStyle;-><init>(FIIFFFLjava/lang/String;)V

    .line 74
    .line 75
    .line 76
    return-object v0
.end method
