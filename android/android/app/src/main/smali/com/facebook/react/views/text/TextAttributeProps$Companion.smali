.class public final Lcom/facebook/react/views/text/TextAttributeProps$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/views/text/TextAttributeProps;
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
    invoke-direct {p0}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final getArrayProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;
    .locals 0

    .line 1
    invoke-virtual {p1, p2}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p1, p2}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0

    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    return-object p0
.end method

.method private final getBooleanProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;Z)Z
    .locals 0

    .line 1
    invoke-virtual {p1, p2}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p1, p2, p3}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->getBoolean(Ljava/lang/String;Z)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0

    .line 12
    :cond_0
    return p3
.end method

.method private final getFloatProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;F)F
    .locals 0

    .line 1
    invoke-virtual {p1, p2}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p1, p2, p3}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->getFloat(Ljava/lang/String;F)F

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0

    .line 12
    :cond_0
    return p3
.end method

.method private final getIntProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;I)I
    .locals 0

    .line 1
    invoke-virtual {p1, p2}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p1, p2, p3}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->getInt(Ljava/lang/String;I)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0

    .line 12
    :cond_0
    return p3
.end method

.method private final getStringProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-virtual {p1, p2}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p1, p2}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0

    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    return-object p0
.end method


# virtual methods
.method public final fromMapBuffer(Lcom/facebook/react/common/mapbuffer/MapBuffer;)Lcom/facebook/react/views/text/TextAttributeProps;
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/facebook/react/views/text/TextAttributeProps;

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    invoke-direct {p0, v0}, Lcom/facebook/react/views/text/TextAttributeProps;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 8
    .line 9
    .line 10
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-eqz v1, :cond_2

    .line 19
    .line 20
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    check-cast v1, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;

    .line 25
    .line 26
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getKey()I

    .line 27
    .line 28
    .line 29
    move-result v2

    .line 30
    packed-switch v2, :pswitch_data_0

    .line 31
    .line 32
    .line 33
    :pswitch_0
    goto :goto_0

    .line 34
    :pswitch_1
    sget-object v2, Lcom/facebook/react/views/text/ReactTypefaceUtils;->INSTANCE:Lcom/facebook/react/views/text/ReactTypefaceUtils;

    .line 35
    .line 36
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getStringValue()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    invoke-virtual {v2, v1}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->parseFontVariationSettings$ReactAndroid(Ljava/lang/String;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setFontVariationSettings$p(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    goto :goto_0

    .line 48
    :pswitch_2
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getMapBufferValue()Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    new-instance v2, Ljava/util/ArrayList;

    .line 53
    .line 54
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 55
    .line 56
    .line 57
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getCount()I

    .line 58
    .line 59
    .line 60
    move-result v3

    .line 61
    const/4 v4, 0x0

    .line 62
    move v5, v4

    .line 63
    :goto_1
    if-ge v5, v3, :cond_1

    .line 64
    .line 65
    invoke-interface {v1, v5}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 66
    .line 67
    .line 68
    move-result-object v6

    .line 69
    new-instance v7, Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;

    .line 70
    .line 71
    invoke-interface {v6, v4}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getString(I)Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v8

    .line 75
    const/4 v9, 0x1

    .line 76
    invoke-interface {v6, v9}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 77
    .line 78
    .line 79
    move-result v10

    .line 80
    if-eqz v10, :cond_0

    .line 81
    .line 82
    invoke-interface {v6, v9}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getString(I)Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v6

    .line 86
    goto :goto_2

    .line 87
    :cond_0
    move-object v6, v0

    .line 88
    :goto_2
    invoke-direct {v7, v8, v6}, Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    invoke-interface {v2, v7}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 92
    .line 93
    .line 94
    add-int/lit8 v5, v5, 0x1

    .line 95
    .line 96
    goto :goto_1

    .line 97
    :cond_1
    invoke-static {p0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextEffects$p(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/util/List;)V

    .line 98
    .line 99
    .line 100
    goto :goto_0

    .line 101
    :pswitch_3
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getDoubleValue()D

    .line 102
    .line 103
    .line 104
    move-result-wide v1

    .line 105
    double-to-float v1, v1

    .line 106
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setMaxFontSizeMultiplier(Lcom/facebook/react/views/text/TextAttributeProps;F)V

    .line 107
    .line 108
    .line 109
    goto :goto_0

    .line 110
    :pswitch_4
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getStringValue()Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object v1

    .line 114
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextTransform(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 115
    .line 116
    .line 117
    goto :goto_0

    .line 118
    :pswitch_5
    invoke-static {}, Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;->getEntries()Lkotlin/enums/EnumEntries;

    .line 119
    .line 120
    .line 121
    move-result-object v2

    .line 122
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getIntValue()I

    .line 123
    .line 124
    .line 125
    move-result v1

    .line 126
    invoke-interface {v2, v1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 127
    .line 128
    .line 129
    move-result-object v1

    .line 130
    check-cast v1, Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;

    .line 131
    .line 132
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setRole(Lcom/facebook/react/views/text/TextAttributeProps;Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;)V

    .line 133
    .line 134
    .line 135
    goto :goto_0

    .line 136
    :pswitch_6
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getStringValue()Ljava/lang/String;

    .line 137
    .line 138
    .line 139
    move-result-object v1

    .line 140
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setAccessibilityRole(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 141
    .line 142
    .line 143
    goto/16 :goto_0

    .line 144
    .line 145
    :pswitch_7
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getStringValue()Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object v1

    .line 149
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setLayoutDirection(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    goto/16 :goto_0

    .line 153
    .line 154
    :pswitch_8
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getDoubleValue()D

    .line 155
    .line 156
    .line 157
    move-result-wide v1

    .line 158
    double-to-float v1, v1

    .line 159
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextShadowOffsetDy(Lcom/facebook/react/views/text/TextAttributeProps;F)V

    .line 160
    .line 161
    .line 162
    goto/16 :goto_0

    .line 163
    .line 164
    :pswitch_9
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getDoubleValue()D

    .line 165
    .line 166
    .line 167
    move-result-wide v1

    .line 168
    double-to-float v1, v1

    .line 169
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextShadowOffsetDx(Lcom/facebook/react/views/text/TextAttributeProps;F)V

    .line 170
    .line 171
    .line 172
    goto/16 :goto_0

    .line 173
    .line 174
    :pswitch_a
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getIntValue()I

    .line 175
    .line 176
    .line 177
    move-result v1

    .line 178
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextShadowColor(Lcom/facebook/react/views/text/TextAttributeProps;I)V

    .line 179
    .line 180
    .line 181
    goto/16 :goto_0

    .line 182
    .line 183
    :pswitch_b
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getDoubleValue()D

    .line 184
    .line 185
    .line 186
    move-result-wide v1

    .line 187
    double-to-float v1, v1

    .line 188
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextShadowRadius(Lcom/facebook/react/views/text/TextAttributeProps;F)V

    .line 189
    .line 190
    .line 191
    goto/16 :goto_0

    .line 192
    .line 193
    :pswitch_c
    sget-object v2, Lcom/facebook/react/views/text/TextDecorationStyle;->Companion:Lcom/facebook/react/views/text/TextDecorationStyle$Companion;

    .line 194
    .line 195
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getStringValue()Ljava/lang/String;

    .line 196
    .line 197
    .line 198
    move-result-object v1

    .line 199
    invoke-virtual {v2, v1}, Lcom/facebook/react/views/text/TextDecorationStyle$Companion;->fromString(Ljava/lang/String;)Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 200
    .line 201
    .line 202
    move-result-object v1

    .line 203
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextDecorationStyle$p(Lcom/facebook/react/views/text/TextAttributeProps;Lcom/facebook/react/views/text/TextDecorationStyle;)V

    .line 204
    .line 205
    .line 206
    goto/16 :goto_0

    .line 207
    .line 208
    :pswitch_d
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getStringValue()Ljava/lang/String;

    .line 209
    .line 210
    .line 211
    move-result-object v1

    .line 212
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextDecorationLine(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 213
    .line 214
    .line 215
    goto/16 :goto_0

    .line 216
    .line 217
    :pswitch_e
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getIntValue()I

    .line 218
    .line 219
    .line 220
    move-result v1

    .line 221
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextDecorationColor$p(Lcom/facebook/react/views/text/TextAttributeProps;I)V

    .line 222
    .line 223
    .line 224
    goto/16 :goto_0

    .line 225
    .line 226
    :pswitch_f
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getDoubleValue()D

    .line 227
    .line 228
    .line 229
    move-result-wide v1

    .line 230
    double-to-float v1, v1

    .line 231
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setLineHeight(Lcom/facebook/react/views/text/TextAttributeProps;F)V

    .line 232
    .line 233
    .line 234
    goto/16 :goto_0

    .line 235
    .line 236
    :pswitch_10
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getDoubleValue()D

    .line 237
    .line 238
    .line 239
    move-result-wide v1

    .line 240
    double-to-float v1, v1

    .line 241
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setLetterSpacing(Lcom/facebook/react/views/text/TextAttributeProps;F)V

    .line 242
    .line 243
    .line 244
    goto/16 :goto_0

    .line 245
    .line 246
    :pswitch_11
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getBooleanValue()Z

    .line 247
    .line 248
    .line 249
    move-result v1

    .line 250
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setAllowFontScaling(Lcom/facebook/react/views/text/TextAttributeProps;Z)V

    .line 251
    .line 252
    .line 253
    goto/16 :goto_0

    .line 254
    .line 255
    :pswitch_12
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getMapBufferValue()Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 256
    .line 257
    .line 258
    move-result-object v1

    .line 259
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setFontVariant(Lcom/facebook/react/views/text/TextAttributeProps;Lcom/facebook/react/common/mapbuffer/MapBuffer;)V

    .line 260
    .line 261
    .line 262
    goto/16 :goto_0

    .line 263
    .line 264
    :pswitch_13
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getStringValue()Ljava/lang/String;

    .line 265
    .line 266
    .line 267
    move-result-object v1

    .line 268
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setFontStyle(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 269
    .line 270
    .line 271
    goto/16 :goto_0

    .line 272
    .line 273
    :pswitch_14
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getStringValue()Ljava/lang/String;

    .line 274
    .line 275
    .line 276
    move-result-object v1

    .line 277
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setFontWeight(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 278
    .line 279
    .line 280
    goto/16 :goto_0

    .line 281
    .line 282
    :pswitch_15
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getDoubleValue()D

    .line 283
    .line 284
    .line 285
    move-result-wide v1

    .line 286
    double-to-float v1, v1

    .line 287
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setFontSize(Lcom/facebook/react/views/text/TextAttributeProps;F)V

    .line 288
    .line 289
    .line 290
    goto/16 :goto_0

    .line 291
    .line 292
    :pswitch_16
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getStringValue()Ljava/lang/String;

    .line 293
    .line 294
    .line 295
    move-result-object v1

    .line 296
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setFontFamily$p(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 297
    .line 298
    .line 299
    goto/16 :goto_0

    .line 300
    .line 301
    :pswitch_17
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getDoubleValue()D

    .line 302
    .line 303
    .line 304
    move-result-wide v1

    .line 305
    double-to-float v1, v1

    .line 306
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setOpacity$p(Lcom/facebook/react/views/text/TextAttributeProps;F)V

    .line 307
    .line 308
    .line 309
    goto/16 :goto_0

    .line 310
    .line 311
    :pswitch_18
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getIntValue()I

    .line 312
    .line 313
    .line 314
    move-result v1

    .line 315
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 316
    .line 317
    .line 318
    move-result-object v1

    .line 319
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setBackgroundColor(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/Integer;)V

    .line 320
    .line 321
    .line 322
    goto/16 :goto_0

    .line 323
    .line 324
    :pswitch_19
    invoke-interface {v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getIntValue()I

    .line 325
    .line 326
    .line 327
    move-result v1

    .line 328
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 329
    .line 330
    .line 331
    move-result-object v1

    .line 332
    invoke-static {p0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setColor(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/Integer;)V

    .line 333
    .line 334
    .line 335
    goto/16 :goto_0

    .line 336
    .line 337
    :cond_2
    return-object p0

    .line 338
    nop

    .line 339
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_0
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_0
        :pswitch_0
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_0
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_0
        :pswitch_7
        :pswitch_6
        :pswitch_0
        :pswitch_5
        :pswitch_4
        :pswitch_0
        :pswitch_3
        :pswitch_2
        :pswitch_1
    .end packed-switch
.end method

.method public final fromReadableMap(Lcom/facebook/react/uimanager/ReactStylesDiffMap;)Lcom/facebook/react/views/text/TextAttributeProps;
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/facebook/react/views/text/TextAttributeProps;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-direct {v0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 8
    .line 9
    .line 10
    const-string v2, "numberOfLines"

    .line 11
    .line 12
    const/4 v3, -0x1

    .line 13
    invoke-direct {p0, p1, v2, v3}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getIntProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;I)I

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setNumberOfLines(Lcom/facebook/react/views/text/TextAttributeProps;I)V

    .line 18
    .line 19
    .line 20
    const-string v2, "lineHeight"

    .line 21
    .line 22
    const/high16 v3, -0x40800000    # -1.0f

    .line 23
    .line 24
    invoke-direct {p0, p1, v2, v3}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getFloatProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;F)F

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setLineHeight(Lcom/facebook/react/views/text/TextAttributeProps;F)V

    .line 29
    .line 30
    .line 31
    const-string v2, "letterSpacing"

    .line 32
    .line 33
    const/high16 v4, 0x7fc00000    # Float.NaN

    .line 34
    .line 35
    invoke-direct {p0, p1, v2, v4}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getFloatProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;F)F

    .line 36
    .line 37
    .line 38
    move-result v2

    .line 39
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setLetterSpacing(Lcom/facebook/react/views/text/TextAttributeProps;F)V

    .line 40
    .line 41
    .line 42
    const-string v2, "allowFontScaling"

    .line 43
    .line 44
    const/4 v5, 0x1

    .line 45
    invoke-direct {p0, p1, v2, v5}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getBooleanProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;Z)Z

    .line 46
    .line 47
    .line 48
    move-result v2

    .line 49
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setAllowFontScaling(Lcom/facebook/react/views/text/TextAttributeProps;Z)V

    .line 50
    .line 51
    .line 52
    const-string v2, "maxFontSizeMultiplier"

    .line 53
    .line 54
    invoke-direct {p0, p1, v2, v4}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getFloatProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;F)F

    .line 55
    .line 56
    .line 57
    move-result v2

    .line 58
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setMaxFontSizeMultiplier(Lcom/facebook/react/views/text/TextAttributeProps;F)V

    .line 59
    .line 60
    .line 61
    const-string v2, "fontSize"

    .line 62
    .line 63
    invoke-direct {p0, p1, v2, v3}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getFloatProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;F)F

    .line 64
    .line 65
    .line 66
    move-result v2

    .line 67
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setFontSize(Lcom/facebook/react/views/text/TextAttributeProps;F)V

    .line 68
    .line 69
    .line 70
    const-string v2, "color"

    .line 71
    .line 72
    invoke-virtual {p1, v2}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 73
    .line 74
    .line 75
    move-result v3

    .line 76
    const/4 v6, 0x0

    .line 77
    if-eqz v3, :cond_0

    .line 78
    .line 79
    invoke-virtual {p1, v2, v6}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->getInt(Ljava/lang/String;I)I

    .line 80
    .line 81
    .line 82
    move-result v2

    .line 83
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 84
    .line 85
    .line 86
    move-result-object v2

    .line 87
    goto :goto_0

    .line 88
    :cond_0
    move-object v2, v1

    .line 89
    :goto_0
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setColor(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/Integer;)V

    .line 90
    .line 91
    .line 92
    const-string v2, "foregroundColor"

    .line 93
    .line 94
    invoke-virtual {p1, v2}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 95
    .line 96
    .line 97
    move-result v3

    .line 98
    if-eqz v3, :cond_1

    .line 99
    .line 100
    invoke-virtual {p1, v2, v6}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->getInt(Ljava/lang/String;I)I

    .line 101
    .line 102
    .line 103
    move-result v2

    .line 104
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 105
    .line 106
    .line 107
    move-result-object v2

    .line 108
    goto :goto_1

    .line 109
    :cond_1
    move-object v2, v1

    .line 110
    :goto_1
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setColor(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/Integer;)V

    .line 111
    .line 112
    .line 113
    const-string v2, "backgroundColor"

    .line 114
    .line 115
    invoke-virtual {p1, v2}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 116
    .line 117
    .line 118
    move-result v3

    .line 119
    if-eqz v3, :cond_2

    .line 120
    .line 121
    invoke-virtual {p1, v2, v6}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->getInt(Ljava/lang/String;I)I

    .line 122
    .line 123
    .line 124
    move-result v2

    .line 125
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 126
    .line 127
    .line 128
    move-result-object v2

    .line 129
    goto :goto_2

    .line 130
    :cond_2
    move-object v2, v1

    .line 131
    :goto_2
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setBackgroundColor(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/Integer;)V

    .line 132
    .line 133
    .line 134
    const-string v2, "opacity"

    .line 135
    .line 136
    invoke-direct {p0, p1, v2, v4}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getFloatProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;F)F

    .line 137
    .line 138
    .line 139
    move-result v2

    .line 140
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setOpacity$p(Lcom/facebook/react/views/text/TextAttributeProps;F)V

    .line 141
    .line 142
    .line 143
    const-string v2, "fontFamily"

    .line 144
    .line 145
    invoke-direct {p0, p1, v2}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getStringProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;)Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object v2

    .line 149
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setFontFamily$p(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    const-string v2, "fontWeight"

    .line 153
    .line 154
    invoke-direct {p0, p1, v2}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getStringProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;)Ljava/lang/String;

    .line 155
    .line 156
    .line 157
    move-result-object v2

    .line 158
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setFontWeight(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 159
    .line 160
    .line 161
    const-string v2, "fontStyle"

    .line 162
    .line 163
    invoke-direct {p0, p1, v2}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getStringProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;)Ljava/lang/String;

    .line 164
    .line 165
    .line 166
    move-result-object v2

    .line 167
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setFontStyle(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 168
    .line 169
    .line 170
    const-string v2, "fontVariant"

    .line 171
    .line 172
    invoke-direct {p0, p1, v2}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getArrayProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 173
    .line 174
    .line 175
    move-result-object v2

    .line 176
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setFontVariant(Lcom/facebook/react/views/text/TextAttributeProps;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 177
    .line 178
    .line 179
    sget-object v2, Lcom/facebook/react/views/text/ReactTypefaceUtils;->INSTANCE:Lcom/facebook/react/views/text/ReactTypefaceUtils;

    .line 180
    .line 181
    const-string v3, "fontVariationSettings"

    .line 182
    .line 183
    invoke-direct {p0, p1, v3}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getStringProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;)Ljava/lang/String;

    .line 184
    .line 185
    .line 186
    move-result-object v3

    .line 187
    invoke-virtual {v2, v3}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->parseFontVariationSettings$ReactAndroid(Ljava/lang/String;)Ljava/lang/String;

    .line 188
    .line 189
    .line 190
    move-result-object v2

    .line 191
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setFontVariationSettings$p(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 192
    .line 193
    .line 194
    const-string v2, "includeFontPadding"

    .line 195
    .line 196
    invoke-direct {p0, p1, v2, v5}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getBooleanProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;Z)Z

    .line 197
    .line 198
    .line 199
    move-result v2

    .line 200
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setIncludeFontPadding$p(Lcom/facebook/react/views/text/TextAttributeProps;Z)V

    .line 201
    .line 202
    .line 203
    const-string v2, "textDecorationLine"

    .line 204
    .line 205
    invoke-direct {p0, p1, v2}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getStringProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;)Ljava/lang/String;

    .line 206
    .line 207
    .line 208
    move-result-object v2

    .line 209
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextDecorationLine(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 210
    .line 211
    .line 212
    const-string v2, "textDecorationColor"

    .line 213
    .line 214
    invoke-direct {p0, p1, v2, v6}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getIntProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;I)I

    .line 215
    .line 216
    .line 217
    move-result v2

    .line 218
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextDecorationColor$p(Lcom/facebook/react/views/text/TextAttributeProps;I)V

    .line 219
    .line 220
    .line 221
    sget-object v2, Lcom/facebook/react/views/text/TextDecorationStyle;->Companion:Lcom/facebook/react/views/text/TextDecorationStyle$Companion;

    .line 222
    .line 223
    const-string v3, "textDecorationStyle"

    .line 224
    .line 225
    invoke-direct {p0, p1, v3}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getStringProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;)Ljava/lang/String;

    .line 226
    .line 227
    .line 228
    move-result-object v3

    .line 229
    invoke-virtual {v2, v3}, Lcom/facebook/react/views/text/TextDecorationStyle$Companion;->fromString(Ljava/lang/String;)Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 230
    .line 231
    .line 232
    move-result-object v2

    .line 233
    invoke-static {v0, v2}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextDecorationStyle$p(Lcom/facebook/react/views/text/TextAttributeProps;Lcom/facebook/react/views/text/TextDecorationStyle;)V

    .line 234
    .line 235
    .line 236
    const-string v2, "textShadowOffset"

    .line 237
    .line 238
    invoke-virtual {p1, v2}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 239
    .line 240
    .line 241
    move-result v3

    .line 242
    if-eqz v3, :cond_3

    .line 243
    .line 244
    invoke-virtual {p1, v2}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 245
    .line 246
    .line 247
    move-result-object v1

    .line 248
    :cond_3
    invoke-static {v0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextShadowOffset(Lcom/facebook/react/views/text/TextAttributeProps;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 249
    .line 250
    .line 251
    const-string v1, "textShadowRadius"

    .line 252
    .line 253
    const/high16 v2, 0x3f800000    # 1.0f

    .line 254
    .line 255
    invoke-direct {p0, p1, v1, v2}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getFloatProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;F)F

    .line 256
    .line 257
    .line 258
    move-result v1

    .line 259
    invoke-static {v0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextShadowRadius(Lcom/facebook/react/views/text/TextAttributeProps;F)V

    .line 260
    .line 261
    .line 262
    const-string v1, "textShadowColor"

    .line 263
    .line 264
    const/high16 v2, 0x55000000

    .line 265
    .line 266
    invoke-direct {p0, p1, v1, v2}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getIntProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;I)I

    .line 267
    .line 268
    .line 269
    move-result v1

    .line 270
    invoke-static {v0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextShadowColor(Lcom/facebook/react/views/text/TextAttributeProps;I)V

    .line 271
    .line 272
    .line 273
    const-string v1, "textTransform"

    .line 274
    .line 275
    invoke-direct {p0, p1, v1}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getStringProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;)Ljava/lang/String;

    .line 276
    .line 277
    .line 278
    move-result-object v1

    .line 279
    invoke-static {v0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setTextTransform(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 280
    .line 281
    .line 282
    const-string v1, "layoutDirection"

    .line 283
    .line 284
    invoke-direct {p0, p1, v1}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getStringProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;)Ljava/lang/String;

    .line 285
    .line 286
    .line 287
    move-result-object v1

    .line 288
    invoke-static {v0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setLayoutDirection(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 289
    .line 290
    .line 291
    const-string v1, "accessibilityRole"

    .line 292
    .line 293
    invoke-direct {p0, p1, v1}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getStringProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;)Ljava/lang/String;

    .line 294
    .line 295
    .line 296
    move-result-object v1

    .line 297
    invoke-static {v0, v1}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setAccessibilityRole(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 298
    .line 299
    .line 300
    const-string v1, "role"

    .line 301
    .line 302
    invoke-direct {p0, p1, v1}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getStringProp(Lcom/facebook/react/uimanager/ReactStylesDiffMap;Ljava/lang/String;)Ljava/lang/String;

    .line 303
    .line 304
    .line 305
    move-result-object p0

    .line 306
    invoke-static {v0, p0}, Lcom/facebook/react/views/text/TextAttributeProps;->access$setRole(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V

    .line 307
    .line 308
    .line 309
    return-object v0
.end method

.method public final getEllipsizeMode(Ljava/lang/String;)Landroid/text/TextUtils$TruncateAt;
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    sparse-switch p0, :sswitch_data_0

    .line 8
    .line 9
    .line 10
    goto :goto_0

    .line 11
    :sswitch_0
    const-string p0, "tail"

    .line 12
    .line 13
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    sget-object p0, Landroid/text/TextUtils$TruncateAt;->END:Landroid/text/TextUtils$TruncateAt;

    .line 20
    .line 21
    return-object p0

    .line 22
    :sswitch_1
    const-string p0, "head"

    .line 23
    .line 24
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    if-eqz p0, :cond_0

    .line 29
    .line 30
    sget-object p0, Landroid/text/TextUtils$TruncateAt;->START:Landroid/text/TextUtils$TruncateAt;

    .line 31
    .line 32
    return-object p0

    .line 33
    :sswitch_2
    const-string p0, "clip"

    .line 34
    .line 35
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    goto :goto_0

    .line 39
    :sswitch_3
    const-string p0, "middle"

    .line 40
    .line 41
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    if-eqz p0, :cond_0

    .line 46
    .line 47
    sget-object p0, Landroid/text/TextUtils$TruncateAt;->MIDDLE:Landroid/text/TextUtils$TruncateAt;

    .line 48
    .line 49
    return-object p0

    .line 50
    :cond_0
    :goto_0
    const/4 p0, 0x0

    .line 51
    return-object p0

    .line 52
    nop

    .line 53
    :sswitch_data_0
    .sparse-switch
        -0x4009266b -> :sswitch_3
        0x2ea350 -> :sswitch_2
        0x30cde0 -> :sswitch_1
        0x363450 -> :sswitch_0
    .end sparse-switch
.end method

.method public final getHyphenationFrequency(Ljava/lang/String;)I
    .locals 1

    .line 1
    const/4 p0, 0x0

    .line 2
    if-nez p1, :cond_0

    .line 3
    .line 4
    return p0

    .line 5
    :cond_0
    const-string v0, "none"

    .line 6
    .line 7
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    return p0

    .line 14
    :cond_1
    const-string p0, "normal"

    .line 15
    .line 16
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    if-eqz p0, :cond_2

    .line 21
    .line 22
    const/4 p0, 0x1

    .line 23
    return p0

    .line 24
    :cond_2
    const/4 p0, 0x2

    .line 25
    return p0
.end method

.method public final getJustificationMode(Lcom/facebook/react/uimanager/ReactStylesDiffMap;I)I
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string p0, "textAlign"

    .line 5
    .line 6
    invoke-virtual {p1, p0}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    return p2

    .line 13
    :cond_0
    invoke-virtual {p1, p0}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    const-string p1, "justify"

    .line 18
    .line 19
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    if-eqz p0, :cond_1

    .line 24
    .line 25
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 26
    .line 27
    const/16 p1, 0x1a

    .line 28
    .line 29
    if-lt p0, p1, :cond_1

    .line 30
    .line 31
    const/4 p0, 0x1

    .line 32
    return p0

    .line 33
    :cond_1
    invoke-static {}, Lcom/facebook/react/views/text/TextAttributeProps;->access$getDEFAULT_JUSTIFICATION_MODE$cp()I

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    return p0
.end method

.method public final getLayoutDirection(Ljava/lang/String;)I
    .locals 2

    .line 1
    const/4 p0, -0x1

    .line 2
    if-eqz p1, :cond_3

    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const v1, -0x3de09eb0

    .line 9
    .line 10
    .line 11
    if-eq v0, v1, :cond_1

    .line 12
    .line 13
    const v1, 0x1a3ea

    .line 14
    .line 15
    .line 16
    if-eq v0, v1, :cond_0

    .line 17
    .line 18
    const v1, 0x1ba6a

    .line 19
    .line 20
    .line 21
    if-ne v0, v1, :cond_2

    .line 22
    .line 23
    const-string v0, "rtl"

    .line 24
    .line 25
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-eqz v0, :cond_2

    .line 30
    .line 31
    const/4 p0, 0x1

    .line 32
    return p0

    .line 33
    :cond_0
    const-string v0, "ltr"

    .line 34
    .line 35
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    if-eqz v0, :cond_2

    .line 40
    .line 41
    const/4 p0, 0x0

    .line 42
    return p0

    .line 43
    :cond_1
    const-string v0, "undefined"

    .line 44
    .line 45
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    if-nez v0, :cond_3

    .line 50
    .line 51
    :cond_2
    const-string v0, "Invalid layoutDirection: "

    .line 52
    .line 53
    invoke-virtual {v0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object p1

    .line 57
    const-string v0, "ReactNative"

    .line 58
    .line 59
    invoke-static {v0, p1}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    :cond_3
    return p0
.end method

.method public final getLineBreakStyle$ReactAndroid(Ljava/lang/String;)I
    .locals 1

    .line 1
    const/4 p0, 0x0

    .line 2
    if-eqz p1, :cond_2

    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    sparse-switch v0, :sswitch_data_0

    .line 9
    .line 10
    .line 11
    goto :goto_0

    .line 12
    :sswitch_0
    const-string v0, "loose"

    .line 13
    .line 14
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    const/4 p0, 0x1

    .line 21
    return p0

    .line 22
    :sswitch_1
    const-string v0, "auto"

    .line 23
    .line 24
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    if-nez v0, :cond_2

    .line 29
    .line 30
    goto :goto_0

    .line 31
    :sswitch_2
    const-string v0, "strict"

    .line 32
    .line 33
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    if-eqz v0, :cond_0

    .line 38
    .line 39
    const/4 p0, 0x3

    .line 40
    return p0

    .line 41
    :sswitch_3
    const-string v0, "normal"

    .line 42
    .line 43
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    if-nez v0, :cond_1

    .line 48
    .line 49
    :cond_0
    :goto_0
    const-string v0, "Invalid lineBreak: "

    .line 50
    .line 51
    invoke-virtual {v0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object p1

    .line 55
    const-string v0, "ReactNative"

    .line 56
    .line 57
    invoke-static {v0, p1}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    return p0

    .line 61
    :cond_1
    const/4 p0, 0x2

    .line 62
    :cond_2
    return p0

    .line 63
    :sswitch_data_0
    .sparse-switch
        -0x3df94319 -> :sswitch_3
        -0x352aa137 -> :sswitch_2
        0x2dddaf -> :sswitch_1
        0x6260e9e -> :sswitch_0
    .end sparse-switch
.end method

.method public final getLineBreakWordStyle$ReactAndroid(Ljava/lang/String;)I
    .locals 1

    .line 1
    const/4 p0, 0x0

    .line 2
    if-eqz p1, :cond_1

    .line 3
    .line 4
    const-string v0, "normal"

    .line 5
    .line 6
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_1

    .line 11
    .line 12
    const-string v0, "auto-phrase"

    .line 13
    .line 14
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    const/4 p0, 0x1

    .line 21
    return p0

    .line 22
    :cond_0
    const-string v0, "Invalid wordBreak: "

    .line 23
    .line 24
    invoke-virtual {v0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    const-string v0, "ReactNative"

    .line 29
    .line 30
    invoke-static {v0, p1}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    :cond_1
    return p0
.end method

.method public final getTextAlignment(Lcom/facebook/react/uimanager/ReactStylesDiffMap;ZI)I
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string p0, "textAlign"

    .line 5
    .line 6
    invoke-virtual {p1, p0}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    return p3

    .line 13
    :cond_0
    invoke-virtual {p1, p0}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    const/4 p1, 0x0

    .line 18
    if-eqz p0, :cond_5

    .line 19
    .line 20
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 21
    .line 22
    .line 23
    move-result p3

    .line 24
    sparse-switch p3, :sswitch_data_0

    .line 25
    .line 26
    .line 27
    goto :goto_2

    .line 28
    :sswitch_0
    const-string p3, "start"

    .line 29
    .line 30
    invoke-virtual {p0, p3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result p3

    .line 34
    if-eqz p3, :cond_3

    .line 35
    .line 36
    if-eqz p2, :cond_2

    .line 37
    .line 38
    goto :goto_0

    .line 39
    :sswitch_1
    const-string p3, "right"

    .line 40
    .line 41
    invoke-virtual {p0, p3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    move-result p3

    .line 45
    if-eqz p3, :cond_3

    .line 46
    .line 47
    if-eqz p2, :cond_1

    .line 48
    .line 49
    goto :goto_1

    .line 50
    :sswitch_2
    const-string p3, "left"

    .line 51
    .line 52
    invoke-virtual {p0, p3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 53
    .line 54
    .line 55
    move-result p3

    .line 56
    if-eqz p3, :cond_3

    .line 57
    .line 58
    if-eqz p2, :cond_2

    .line 59
    .line 60
    goto :goto_0

    .line 61
    :sswitch_3
    const-string p2, "auto"

    .line 62
    .line 63
    invoke-virtual {p0, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    move-result p2

    .line 67
    if-nez p2, :cond_5

    .line 68
    .line 69
    goto :goto_2

    .line 70
    :sswitch_4
    const-string p3, "end"

    .line 71
    .line 72
    invoke-virtual {p0, p3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 73
    .line 74
    .line 75
    move-result p3

    .line 76
    if-eqz p3, :cond_3

    .line 77
    .line 78
    if-nez p2, :cond_2

    .line 79
    .line 80
    :cond_1
    :goto_0
    const/4 p0, 0x5

    .line 81
    return p0

    .line 82
    :sswitch_5
    const-string p2, "justify"

    .line 83
    .line 84
    invoke-virtual {p0, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 85
    .line 86
    .line 87
    move-result p2

    .line 88
    if-eqz p2, :cond_3

    .line 89
    .line 90
    :cond_2
    :goto_1
    const/4 p0, 0x3

    .line 91
    return p0

    .line 92
    :sswitch_6
    const-string p2, "center"

    .line 93
    .line 94
    invoke-virtual {p0, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    move-result p2

    .line 98
    if-nez p2, :cond_4

    .line 99
    .line 100
    :cond_3
    :goto_2
    const-string p2, "Invalid textAlign: "

    .line 101
    .line 102
    invoke-virtual {p2, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    const-string p2, "ReactNative"

    .line 107
    .line 108
    invoke-static {p2, p0}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 109
    .line 110
    .line 111
    return p1

    .line 112
    :cond_4
    const/4 p0, 0x1

    .line 113
    return p0

    .line 114
    :cond_5
    return p1

    .line 115
    :sswitch_data_0
    .sparse-switch
        -0x514d33ab -> :sswitch_6
        -0x4a799570 -> :sswitch_5
        0x188db -> :sswitch_4
        0x2dddaf -> :sswitch_3
        0x32a007 -> :sswitch_2
        0x677c21c -> :sswitch_1
        0x68ac462 -> :sswitch_0
    .end sparse-switch
.end method

.method public final getTextBreakStrategy(Ljava/lang/String;)I
    .locals 1

    .line 1
    const/4 p0, 0x1

    .line 2
    if-nez p1, :cond_0

    .line 3
    .line 4
    return p0

    .line 5
    :cond_0
    const-string v0, "simple"

    .line 6
    .line 7
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    const/4 p0, 0x0

    .line 14
    return p0

    .line 15
    :cond_1
    const-string v0, "balanced"

    .line 16
    .line 17
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    if-eqz p1, :cond_2

    .line 22
    .line 23
    const/4 p0, 0x2

    .line 24
    :cond_2
    return p0
.end method
