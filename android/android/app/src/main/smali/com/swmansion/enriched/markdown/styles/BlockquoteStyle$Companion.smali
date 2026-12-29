.class public final Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;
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
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final parseAdmonitions(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Ljava/util/Map;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/ReadableMap;",
            "Lcom/swmansion/enriched/markdown/styles/StyleParser;",
            ")",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;",
            ">;"
        }
    .end annotation

    .line 1
    const-string p0, "admonitions"

    .line 2
    .line 3
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-nez p0, :cond_0

    .line 8
    .line 9
    sget-object p0, Lwk0;->W:Lwk0;

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 13
    .line 14
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 15
    .line 16
    .line 17
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;

    .line 18
    .line 19
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->getTYPES()Ljava/util/Set;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    :cond_1
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    check-cast v1, Ljava/lang/String;

    .line 38
    .line 39
    invoke-interface {p0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    if-eqz v2, :cond_1

    .line 44
    .line 45
    new-instance v3, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;

    .line 46
    .line 47
    const-string v4, "color"

    .line 48
    .line 49
    invoke-virtual {p2, v2, v4}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 50
    .line 51
    .line 52
    move-result v4

    .line 53
    const-string v5, "backgroundColor"

    .line 54
    .line 55
    invoke-virtual {p2, v2, v5}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseOptionalColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/Integer;

    .line 56
    .line 57
    .line 58
    move-result-object v2

    .line 59
    invoke-direct {v3, v4, v2}, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;-><init>(ILjava/lang/Integer;)V

    .line 60
    .line 61
    .line 62
    invoke-interface {p1, v1, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 63
    .line 64
    .line 65
    goto :goto_0

    .line 66
    :cond_2
    return-object p1
.end method


# virtual methods
.method public final fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;
    .locals 18

    .line 1
    move-object/from16 v1, p1

    .line 2
    .line 3
    move-object/from16 v0, p2

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    const-string v2, "fontSize"

    .line 12
    .line 13
    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 14
    .line 15
    .line 16
    move-result-wide v2

    .line 17
    double-to-float v2, v2

    .line 18
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromSP(F)F

    .line 19
    .line 20
    .line 21
    move-result v6

    .line 22
    const/4 v4, 0x4

    .line 23
    const/4 v5, 0x0

    .line 24
    const-string v2, "fontFamily"

    .line 25
    .line 26
    const/4 v3, 0x0

    .line 27
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseString$default(Lcom/swmansion/enriched/markdown/styles/StyleParser;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v5

    .line 31
    const-string v2, "fontWeight"

    .line 32
    .line 33
    const-string v3, "normal"

    .line 34
    .line 35
    invoke-virtual {v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseString(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    const-string v3, "color"

    .line 40
    .line 41
    invoke-virtual {v0, v1, v3}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 42
    .line 43
    .line 44
    move-result v7

    .line 45
    const-string v3, "marginTop"

    .line 46
    .line 47
    invoke-interface {v1, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 48
    .line 49
    .line 50
    move-result-wide v3

    .line 51
    double-to-float v3, v3

    .line 52
    invoke-virtual {v0, v3}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 53
    .line 54
    .line 55
    move-result v8

    .line 56
    const-string v3, "marginBottom"

    .line 57
    .line 58
    invoke-interface {v1, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 59
    .line 60
    .line 61
    move-result-wide v3

    .line 62
    double-to-float v3, v3

    .line 63
    invoke-virtual {v0, v3}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 64
    .line 65
    .line 66
    move-result v9

    .line 67
    const-string v3, "lineHeight"

    .line 68
    .line 69
    invoke-interface {v1, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 70
    .line 71
    .line 72
    move-result-wide v3

    .line 73
    double-to-float v3, v3

    .line 74
    invoke-virtual {v0, v3}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromSP(F)F

    .line 75
    .line 76
    .line 77
    move-result v10

    .line 78
    const-string v3, "borderColor"

    .line 79
    .line 80
    invoke-virtual {v0, v1, v3}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 81
    .line 82
    .line 83
    move-result v11

    .line 84
    const-string v3, "borderWidth"

    .line 85
    .line 86
    invoke-interface {v1, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 87
    .line 88
    .line 89
    move-result-wide v3

    .line 90
    double-to-float v3, v3

    .line 91
    invoke-virtual {v0, v3}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 92
    .line 93
    .line 94
    move-result v12

    .line 95
    const-string v3, "gapWidth"

    .line 96
    .line 97
    invoke-interface {v1, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 98
    .line 99
    .line 100
    move-result-wide v3

    .line 101
    double-to-float v3, v3

    .line 102
    invoke-virtual {v0, v3}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 103
    .line 104
    .line 105
    move-result v13

    .line 106
    const-string v3, "backgroundColor"

    .line 107
    .line 108
    invoke-virtual {v0, v1, v3}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseOptionalColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/Integer;

    .line 109
    .line 110
    .line 111
    move-result-object v14

    .line 112
    const-string v3, "borderRadius"

    .line 113
    .line 114
    invoke-interface {v1, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 115
    .line 116
    .line 117
    move-result-wide v3

    .line 118
    double-to-float v3, v3

    .line 119
    invoke-virtual {v0, v3}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 120
    .line 121
    .line 122
    move-result v15

    .line 123
    const-string v3, "padding"

    .line 124
    .line 125
    invoke-interface {v1, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 126
    .line 127
    .line 128
    move-result-wide v3

    .line 129
    double-to-float v3, v3

    .line 130
    invoke-virtual {v0, v3}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 131
    .line 132
    .line 133
    move-result v16

    .line 134
    invoke-direct/range {p0 .. p2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle$Companion;->parseAdmonitions(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Ljava/util/Map;

    .line 135
    .line 136
    .line 137
    move-result-object v17

    .line 138
    new-instance v3, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 139
    .line 140
    move v4, v6

    .line 141
    move-object v6, v2

    .line 142
    invoke-direct/range {v3 .. v17}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;-><init>(FLjava/lang/String;Ljava/lang/String;IFFFIFFLjava/lang/Integer;FFLjava/util/Map;)V

    .line 143
    .line 144
    .line 145
    return-object v3
.end method
