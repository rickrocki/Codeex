.class public final Lcom/swmansion/enriched/markdown/styles/LinkPillStyle$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;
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
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;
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
    const-string v2, "enabled"

    .line 10
    .line 11
    const/4 v3, 0x0

    .line 12
    move-object v1, p1

    .line 13
    move-object v0, p2

    .line 14
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseBoolean$default(Lcom/swmansion/enriched/markdown/styles/StyleParser;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;ZILjava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    if-nez p0, :cond_0

    .line 19
    .line 20
    const/4 p0, 0x0

    .line 21
    return-object p0

    .line 22
    :cond_0
    new-instance p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 23
    .line 24
    sget-object p1, Lcom/swmansion/enriched/markdown/styles/LinkPillContent;->Companion:Lcom/swmansion/enriched/markdown/styles/LinkPillContent$Companion;

    .line 25
    .line 26
    invoke-virtual {p1, v1}, Lcom/swmansion/enriched/markdown/styles/LinkPillContent$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    const-string p1, "iconTintColor"

    .line 31
    .line 32
    invoke-virtual {v0, v1, p1}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseOptionalColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/Integer;

    .line 33
    .line 34
    .line 35
    move-result-object v5

    .line 36
    const/4 v6, 0x3

    .line 37
    const/4 v7, 0x0

    .line 38
    const/4 v3, 0x0

    .line 39
    const/4 v4, 0x0

    .line 40
    invoke-static/range {v2 .. v7}, Lcom/swmansion/enriched/markdown/styles/LinkPillContent;->copy$default(Lcom/swmansion/enriched/markdown/styles/LinkPillContent;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Integer;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    const-string p2, "borderRadius"

    .line 45
    .line 46
    const-wide/high16 v2, 0x4020000000000000L    # 8.0

    .line 47
    .line 48
    invoke-virtual {v0, v1, p2, v2, v3}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseOptionalDouble(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;D)D

    .line 49
    .line 50
    .line 51
    move-result-wide v2

    .line 52
    double-to-float p2, v2

    .line 53
    invoke-virtual {v0, p2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 54
    .line 55
    .line 56
    move-result p2

    .line 57
    const-string v2, "paddingHorizontal"

    .line 58
    .line 59
    const-wide/high16 v3, 0x4018000000000000L    # 6.0

    .line 60
    .line 61
    invoke-virtual {v0, v1, v2, v3, v4}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseOptionalDouble(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;D)D

    .line 62
    .line 63
    .line 64
    move-result-wide v2

    .line 65
    double-to-float v2, v2

    .line 66
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 67
    .line 68
    .line 69
    move-result v7

    .line 70
    const-string v2, "paddingVertical"

    .line 71
    .line 72
    const-wide/high16 v3, 0x4000000000000000L    # 2.0

    .line 73
    .line 74
    invoke-virtual {v0, v1, v2, v3, v4}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseOptionalDouble(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;D)D

    .line 75
    .line 76
    .line 77
    move-result-wide v2

    .line 78
    double-to-float v2, v2

    .line 79
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 80
    .line 81
    .line 82
    move-result v8

    .line 83
    const/4 v5, 0x4

    .line 84
    const/4 v6, 0x0

    .line 85
    const-string v2, "lineHeight"

    .line 86
    .line 87
    const-wide/16 v3, 0x0

    .line 88
    .line 89
    invoke-static/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseOptionalDouble$default(Lcom/swmansion/enriched/markdown/styles/StyleParser;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;DILjava/lang/Object;)D

    .line 90
    .line 91
    .line 92
    move-result-wide v2

    .line 93
    double-to-float v2, v2

    .line 94
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromSP(F)F

    .line 95
    .line 96
    .line 97
    move-result v9

    .line 98
    const-string v2, "borderWidth"

    .line 99
    .line 100
    const-wide/16 v3, 0x0

    .line 101
    .line 102
    invoke-static/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseOptionalDouble$default(Lcom/swmansion/enriched/markdown/styles/StyleParser;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;DILjava/lang/Object;)D

    .line 103
    .line 104
    .line 105
    move-result-wide v2

    .line 106
    double-to-float v2, v2

    .line 107
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 108
    .line 109
    .line 110
    move-result v10

    .line 111
    const-string v2, "borderColor"

    .line 112
    .line 113
    invoke-virtual {v0, v1, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseOptionalColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/Integer;

    .line 114
    .line 115
    .line 116
    move-result-object v2

    .line 117
    if-eqz v2, :cond_1

    .line 118
    .line 119
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 120
    .line 121
    .line 122
    move-result v2

    .line 123
    :goto_0
    move v11, v2

    .line 124
    goto :goto_1

    .line 125
    :cond_1
    const/4 v2, 0x0

    .line 126
    goto :goto_0

    .line 127
    :goto_1
    const/4 v5, 0x4

    .line 128
    const/4 v6, 0x0

    .line 129
    const-string v2, "maxWidth"

    .line 130
    .line 131
    const-wide/16 v3, 0x0

    .line 132
    .line 133
    invoke-static/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseOptionalDouble$default(Lcom/swmansion/enriched/markdown/styles/StyleParser;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;DILjava/lang/Object;)D

    .line 134
    .line 135
    .line 136
    move-result-wide v1

    .line 137
    double-to-float v1, v1

    .line 138
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 139
    .line 140
    .line 141
    move-result v0

    .line 142
    move-object v1, p1

    .line 143
    move v2, p2

    .line 144
    move v3, v7

    .line 145
    move v4, v8

    .line 146
    move v5, v9

    .line 147
    move v6, v10

    .line 148
    move v7, v11

    .line 149
    move v8, v0

    .line 150
    move-object v0, p0

    .line 151
    invoke-direct/range {v0 .. v8}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;-><init>(Lcom/swmansion/enriched/markdown/styles/LinkPillContent;FFFFFIF)V

    .line 152
    .line 153
    .line 154
    return-object v0
.end method
