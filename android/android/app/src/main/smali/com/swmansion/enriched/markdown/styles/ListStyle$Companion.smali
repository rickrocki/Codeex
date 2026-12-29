.class public final Lcom/swmansion/enriched/markdown/styles/ListStyle$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/styles/ListStyle;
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
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/styles/ListStyle$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/ListStyle;
    .locals 19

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
    const-string v4, "color"

    .line 40
    .line 41
    invoke-virtual {v0, v1, v4}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 42
    .line 43
    .line 44
    move-result v7

    .line 45
    const-string v4, "marginTop"

    .line 46
    .line 47
    invoke-interface {v1, v4}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 48
    .line 49
    .line 50
    move-result-wide v8

    .line 51
    double-to-float v4, v8

    .line 52
    invoke-virtual {v0, v4}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 53
    .line 54
    .line 55
    move-result v8

    .line 56
    const-string v4, "marginBottom"

    .line 57
    .line 58
    invoke-interface {v1, v4}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 59
    .line 60
    .line 61
    move-result-wide v9

    .line 62
    double-to-float v4, v9

    .line 63
    invoke-virtual {v0, v4}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 64
    .line 65
    .line 66
    move-result v9

    .line 67
    const-string v4, "lineHeight"

    .line 68
    .line 69
    invoke-interface {v1, v4}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 70
    .line 71
    .line 72
    move-result-wide v10

    .line 73
    double-to-float v4, v10

    .line 74
    invoke-virtual {v0, v4}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromSP(F)F

    .line 75
    .line 76
    .line 77
    move-result v10

    .line 78
    const-string v4, "bulletColor"

    .line 79
    .line 80
    invoke-virtual {v0, v1, v4}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 81
    .line 82
    .line 83
    move-result v11

    .line 84
    const-string v4, "bulletSize"

    .line 85
    .line 86
    invoke-interface {v1, v4}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 87
    .line 88
    .line 89
    move-result-wide v12

    .line 90
    double-to-float v4, v12

    .line 91
    invoke-virtual {v0, v4}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromSP(F)F

    .line 92
    .line 93
    .line 94
    move-result v12

    .line 95
    const-string v4, "markerMinWidth"

    .line 96
    .line 97
    invoke-interface {v1, v4}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 98
    .line 99
    .line 100
    move-result-wide v13

    .line 101
    double-to-float v4, v13

    .line 102
    const/4 v13, 0x0

    .line 103
    cmpg-float v14, v4, v13

    .line 104
    .line 105
    if-gez v14, :cond_0

    .line 106
    .line 107
    move v4, v13

    .line 108
    :cond_0
    invoke-virtual {v0, v4}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 109
    .line 110
    .line 111
    move-result v4

    .line 112
    const-string v14, "markerColor"

    .line 113
    .line 114
    invoke-virtual {v0, v1, v14}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 115
    .line 116
    .line 117
    move-result v14

    .line 118
    const-string v15, "markerFontWeight"

    .line 119
    .line 120
    invoke-virtual {v0, v1, v15, v3}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseString(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object v15

    .line 124
    const-string v3, "gapWidth"

    .line 125
    .line 126
    move/from16 p0, v13

    .line 127
    .line 128
    move/from16 v16, v14

    .line 129
    .line 130
    invoke-interface {v1, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 131
    .line 132
    .line 133
    move-result-wide v13

    .line 134
    double-to-float v3, v13

    .line 135
    invoke-virtual {v0, v3}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 136
    .line 137
    .line 138
    move-result v3

    .line 139
    const-string v13, "marginLeft"

    .line 140
    .line 141
    invoke-interface {v1, v13}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 142
    .line 143
    .line 144
    move-result-wide v13

    .line 145
    double-to-float v13, v13

    .line 146
    invoke-virtual {v0, v13}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 147
    .line 148
    .line 149
    move-result v17

    .line 150
    const-string v13, "itemSpacing"

    .line 151
    .line 152
    invoke-interface {v1, v13}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 153
    .line 154
    .line 155
    move-result-wide v13

    .line 156
    double-to-float v1, v13

    .line 157
    cmpg-float v13, v1, p0

    .line 158
    .line 159
    if-gez v13, :cond_1

    .line 160
    .line 161
    move/from16 v13, p0

    .line 162
    .line 163
    goto :goto_0

    .line 164
    :cond_1
    move v13, v1

    .line 165
    :goto_0
    invoke-virtual {v0, v13}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 166
    .line 167
    .line 168
    move-result v18

    .line 169
    move/from16 v14, v16

    .line 170
    .line 171
    move/from16 v16, v3

    .line 172
    .line 173
    new-instance v3, Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 174
    .line 175
    move v13, v4

    .line 176
    move v4, v6

    .line 177
    move-object v6, v2

    .line 178
    invoke-direct/range {v3 .. v18}, Lcom/swmansion/enriched/markdown/styles/ListStyle;-><init>(FLjava/lang/String;Ljava/lang/String;IFFFIFFILjava/lang/String;FFF)V

    .line 179
    .line 180
    .line 181
    return-object v3
.end method
