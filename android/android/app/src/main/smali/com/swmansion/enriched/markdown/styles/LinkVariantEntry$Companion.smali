.class public final Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;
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
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const-string p0, "pattern"

    .line 8
    .line 9
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    if-nez p0, :cond_0

    .line 14
    .line 15
    const-string p0, ""

    .line 16
    .line 17
    :cond_0
    move-object v1, p0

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
    const/4 v7, 0x4

    .line 25
    const/4 v8, 0x0

    .line 26
    const-string v5, "underline"

    .line 27
    .line 28
    const/4 v6, 0x0

    .line 29
    move-object v4, p1

    .line 30
    move-object v3, p2

    .line 31
    invoke-static/range {v3 .. v8}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseBoolean$default(Lcom/swmansion/enriched/markdown/styles/StyleParser;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;ZILjava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    const-string p1, "backgroundColor"

    .line 36
    .line 37
    invoke-virtual {v3, v4, p1}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 38
    .line 39
    .line 40
    move-result p1

    .line 41
    const-string v5, "fontFamily"

    .line 42
    .line 43
    const/4 v6, 0x0

    .line 44
    invoke-static/range {v3 .. v8}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseString$default(Lcom/swmansion/enriched/markdown/styles/StyleParser;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v5

    .line 48
    const-string p2, "pill"

    .line 49
    .line 50
    invoke-interface {v4, p2}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 51
    .line 52
    .line 53
    move-result-object p2

    .line 54
    if-eqz p2, :cond_1

    .line 55
    .line 56
    sget-object v0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle$Companion;

    .line 57
    .line 58
    invoke-virtual {v0, p2, v3}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 59
    .line 60
    .line 61
    move-result-object p2

    .line 62
    :goto_0
    move-object v6, p2

    .line 63
    goto :goto_1

    .line 64
    :cond_1
    const/4 p2, 0x0

    .line 65
    goto :goto_0

    .line 66
    :goto_1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 67
    .line 68
    move v3, p0

    .line 69
    move v4, p1

    .line 70
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;-><init>(Ljava/lang/String;IZILjava/lang/String;Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;)V

    .line 71
    .line 72
    .line 73
    return-object v0
.end method
