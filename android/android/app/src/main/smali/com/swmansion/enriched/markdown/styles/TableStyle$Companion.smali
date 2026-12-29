.class public final Lcom/swmansion/enriched/markdown/styles/TableStyle$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/styles/TableStyle;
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
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/styles/TableStyle$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/TableStyle;
    .locals 24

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
    move-result-object v7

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
    move-result-object v8

    .line 39
    const-string v2, "color"

    .line 40
    .line 41
    invoke-virtual {v0, v1, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 42
    .line 43
    .line 44
    move-result v9

    .line 45
    const-string v2, "marginTop"

    .line 46
    .line 47
    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 48
    .line 49
    .line 50
    move-result-wide v2

    .line 51
    double-to-float v2, v2

    .line 52
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 53
    .line 54
    .line 55
    move-result v10

    .line 56
    const-string v2, "marginBottom"

    .line 57
    .line 58
    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 59
    .line 60
    .line 61
    move-result-wide v2

    .line 62
    double-to-float v2, v2

    .line 63
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 64
    .line 65
    .line 66
    move-result v11

    .line 67
    const-string v2, "lineHeight"

    .line 68
    .line 69
    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 70
    .line 71
    .line 72
    move-result-wide v2

    .line 73
    double-to-float v2, v2

    .line 74
    const/4 v3, 0x0

    .line 75
    cmpl-float v4, v2, v3

    .line 76
    .line 77
    if-lez v4, :cond_0

    .line 78
    .line 79
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromSP(F)F

    .line 80
    .line 81
    .line 82
    move-result v3

    .line 83
    :cond_0
    move v12, v3

    .line 84
    const/4 v4, 0x4

    .line 85
    const/4 v5, 0x0

    .line 86
    const-string v2, "headerFontFamily"

    .line 87
    .line 88
    const/4 v3, 0x0

    .line 89
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseString$default(Lcom/swmansion/enriched/markdown/styles/StyleParser;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object v13

    .line 93
    const-string v2, "headerBackgroundColor"

    .line 94
    .line 95
    invoke-virtual {v0, v1, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 96
    .line 97
    .line 98
    move-result v14

    .line 99
    const-string v2, "headerTextColor"

    .line 100
    .line 101
    invoke-virtual {v0, v1, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 102
    .line 103
    .line 104
    move-result v15

    .line 105
    const-string v2, "rowEvenBackgroundColor"

    .line 106
    .line 107
    invoke-virtual {v0, v1, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 108
    .line 109
    .line 110
    move-result v16

    .line 111
    const-string v2, "rowOddBackgroundColor"

    .line 112
    .line 113
    invoke-virtual {v0, v1, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 114
    .line 115
    .line 116
    move-result v17

    .line 117
    const-string v2, "borderColor"

    .line 118
    .line 119
    invoke-virtual {v0, v1, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseColor(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 120
    .line 121
    .line 122
    move-result v18

    .line 123
    const-string v2, "borderWidth"

    .line 124
    .line 125
    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 126
    .line 127
    .line 128
    move-result-wide v2

    .line 129
    double-to-float v2, v2

    .line 130
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 131
    .line 132
    .line 133
    move-result v19

    .line 134
    const-string v2, "borderRadius"

    .line 135
    .line 136
    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 137
    .line 138
    .line 139
    move-result-wide v2

    .line 140
    double-to-float v2, v2

    .line 141
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 142
    .line 143
    .line 144
    move-result v20

    .line 145
    const-string v2, "cellPaddingHorizontal"

    .line 146
    .line 147
    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 148
    .line 149
    .line 150
    move-result-wide v2

    .line 151
    double-to-float v2, v2

    .line 152
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 153
    .line 154
    .line 155
    move-result v21

    .line 156
    const-string v2, "cellPaddingVertical"

    .line 157
    .line 158
    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 159
    .line 160
    .line 161
    move-result-wide v2

    .line 162
    double-to-float v2, v2

    .line 163
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 164
    .line 165
    .line 166
    move-result v22

    .line 167
    const-string v2, "horizontalOverflow"

    .line 168
    .line 169
    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 170
    .line 171
    .line 172
    move-result-wide v2

    .line 173
    double-to-float v2, v2

    .line 174
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->toPixelFromDIP(F)F

    .line 175
    .line 176
    .line 177
    move-result v23

    .line 178
    const-string v2, "align"

    .line 179
    .line 180
    const/4 v3, 0x0

    .line 181
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/styles/StyleParser;->parseString$default(Lcom/swmansion/enriched/markdown/styles/StyleParser;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Ljava/lang/String;

    .line 182
    .line 183
    .line 184
    move-result-object v0

    .line 185
    new-instance v3, Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 186
    .line 187
    move v4, v6

    .line 188
    move-object v5, v7

    .line 189
    move-object v6, v8

    .line 190
    move v7, v9

    .line 191
    move v8, v10

    .line 192
    move v9, v11

    .line 193
    move v10, v12

    .line 194
    move-object v11, v13

    .line 195
    move v12, v14

    .line 196
    move v13, v15

    .line 197
    move/from16 v14, v16

    .line 198
    .line 199
    move/from16 v15, v17

    .line 200
    .line 201
    move/from16 v16, v18

    .line 202
    .line 203
    move/from16 v17, v19

    .line 204
    .line 205
    move/from16 v18, v20

    .line 206
    .line 207
    move/from16 v19, v21

    .line 208
    .line 209
    move/from16 v20, v22

    .line 210
    .line 211
    move/from16 v21, v23

    .line 212
    .line 213
    move-object/from16 v22, v0

    .line 214
    .line 215
    invoke-direct/range {v3 .. v22}, Lcom/swmansion/enriched/markdown/styles/TableStyle;-><init>(FLjava/lang/String;Ljava/lang/String;IFFFLjava/lang/String;IIIIIFFFFFLjava/lang/String;)V

    .line 216
    .line 217
    .line 218
    return-object v3
.end method
