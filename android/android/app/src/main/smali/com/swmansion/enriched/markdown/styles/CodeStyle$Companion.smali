.class public final Lcom/swmansion/enriched/markdown/styles/CodeStyle$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/styles/CodeStyle;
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
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/styles/CodeStyle$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/CodeStyle;
    .locals 12

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/4 v4, 0x4

    .line 8
    const/4 v5, 0x0

    .line 9
    const-string v2, "fontFamily"

    .line 10
    .line 11
    const/4 v3, 0x0

    .line 12
    move-object v1, p1

    .line 13
    move-object v0, p2

    .line 14
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseString$default(Lcom/swmansion/enriched/markdown/styles/StyleParser;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v7

    .line 18
    const/4 v5, 0x4

    .line 19
    const/4 v6, 0x0

    .line 20
    const-string v2, "fontSize"

    .line 21
    .line 22
    const-wide/16 v3, 0x0

    .line 23
    .line 24
    invoke-static/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseOptionalDouble$default(Lcom/swmansion/enriched/markdown/styles/StyleParser;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;DILjava/lang/Object;)D

    .line 25
    .line 26
    .line 27
    move-result-wide p0

    .line 28
    double-to-float p0, p0

    .line 29
    const/4 p1, 0x0

    .line 30
    cmpl-float p2, p0, p1

    .line 31
    .line 32
    if-lez p2, :cond_0

    .line 33
    .line 34
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromSP(F)F

    .line 35
    .line 36
    .line 37
    move-result p1

    .line 38
    :cond_0
    move v8, p1

    .line 39
    const-string p0, "color"

    .line 40
    .line 41
    invoke-virtual {v0, v1, p0}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 42
    .line 43
    .line 44
    move-result v9

    .line 45
    const-string p0, "backgroundColor"

    .line 46
    .line 47
    invoke-virtual {v0, v1, p0}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 48
    .line 49
    .line 50
    move-result v10

    .line 51
    const-string p0, "borderColor"

    .line 52
    .line 53
    invoke-virtual {v0, v1, p0}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 54
    .line 55
    .line 56
    move-result v11

    .line 57
    new-instance v6, Lcom/swmansion/enriched/markdown/styles/CodeStyle;

    .line 58
    .line 59
    invoke-direct/range {v6 .. v11}, Lcom/swmansion/enriched/markdown/styles/CodeStyle;-><init>(Ljava/lang/String;FIII)V

    .line 60
    .line 61
    .line 62
    return-object v6
.end method
