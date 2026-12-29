.class public abstract Lcom/facebook/react/uimanager/BaseViewManagerDelegate;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/uimanager/ViewManagerDelegate;


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "<T:",
        "Landroid/view/View;",
        "U:",
        "Lcom/facebook/react/uimanager/BaseViewManager<",
        "TT;+",
        "Lcom/facebook/react/uimanager/LayoutShadowNode;",
        ">;>",
        "Ljava/lang/Object;",
        "Lcom/facebook/react/uimanager/ViewManagerDelegate<",
        "TT;>;"
    }
.end annotation


# instance fields
.field protected final mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "TU;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lcom/facebook/react/uimanager/BaseViewManager;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TU;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public bridge synthetic kotlinCompat$receiveCommand(Landroid/view/View;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0

    .line 1
    invoke-virtual {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->receiveCommand(Landroid/view/View;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public bridge synthetic kotlinCompat$setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V
    .locals 0

    .line 1
    invoke-virtual {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public receiveCommand(Landroid/view/View;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TT;",
            "Ljava/lang/String;",
            "Lcom/facebook/react/bridge/ReadableArray;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TT;",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p2}, Ljava/lang/String;->hashCode()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    const/high16 v1, 0x3f800000    # 1.0f

    .line 12
    .line 13
    const/high16 v2, 0x7fc00000    # Float.NaN

    .line 14
    .line 15
    const/4 v3, 0x0

    .line 16
    const/4 v4, 0x0

    .line 17
    sparse-switch v0, :sswitch_data_0

    .line 18
    .line 19
    .line 20
    goto/16 :goto_0

    .line 21
    .line 22
    :sswitch_0
    const-string v0, "nativeID"

    .line 23
    .line 24
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result p2

    .line 28
    if-eqz p2, :cond_1e

    .line 29
    .line 30
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 31
    .line 32
    check-cast p3, Ljava/lang/String;

    .line 33
    .line 34
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setNativeId(Landroid/view/View;Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    return-void

    .line 38
    :sswitch_1
    const-string v0, "accessibilityCollectionItem"

    .line 39
    .line 40
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    move-result p2

    .line 44
    if-eqz p2, :cond_1e

    .line 45
    .line 46
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 47
    .line 48
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 49
    .line 50
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setAccessibilityCollectionItem(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 51
    .line 52
    .line 53
    return-void

    .line 54
    :sswitch_2
    const-string v0, "accessibilityLabelledBy"

    .line 55
    .line 56
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    move-result p2

    .line 60
    if-eqz p2, :cond_1e

    .line 61
    .line 62
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 63
    .line 64
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 68
    .line 69
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/BaseViewManager;->setAccessibilityLabelledBy(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 70
    .line 71
    .line 72
    return-void

    .line 73
    :sswitch_3
    const-string v0, "accessibilityCollection"

    .line 74
    .line 75
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    move-result p2

    .line 79
    if-eqz p2, :cond_1e

    .line 80
    .line 81
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 82
    .line 83
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 84
    .line 85
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setAccessibilityCollection(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 86
    .line 87
    .line 88
    return-void

    .line 89
    :sswitch_4
    const-string v0, "accessibilityActions"

    .line 90
    .line 91
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 92
    .line 93
    .line 94
    move-result p2

    .line 95
    if-eqz p2, :cond_1e

    .line 96
    .line 97
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 98
    .line 99
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 100
    .line 101
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setAccessibilityActions(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 102
    .line 103
    .line 104
    return-void

    .line 105
    :sswitch_5
    const-string v0, "outlineOffset"

    .line 106
    .line 107
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 108
    .line 109
    .line 110
    move-result p2

    .line 111
    if-eqz p2, :cond_1e

    .line 112
    .line 113
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 114
    .line 115
    check-cast p3, Ljava/lang/Double;

    .line 116
    .line 117
    if-eqz p3, :cond_0

    .line 118
    .line 119
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 120
    .line 121
    .line 122
    move-result-wide p2

    .line 123
    double-to-float v3, p2

    .line 124
    :cond_0
    invoke-virtual {p0, p1, v3}, Lcom/facebook/react/uimanager/BaseViewManager;->setOutlineOffset(Landroid/view/View;F)V

    .line 125
    .line 126
    .line 127
    return-void

    .line 128
    :sswitch_6
    const-string v0, "borderRadius"

    .line 129
    .line 130
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 131
    .line 132
    .line 133
    move-result p2

    .line 134
    if-eqz p2, :cond_1e

    .line 135
    .line 136
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 137
    .line 138
    check-cast p3, Ljava/lang/Double;

    .line 139
    .line 140
    if-eqz p3, :cond_1

    .line 141
    .line 142
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 143
    .line 144
    .line 145
    move-result-wide p2

    .line 146
    double-to-float v2, p2

    .line 147
    :cond_1
    invoke-virtual {p0, p1, v2}, Lcom/facebook/react/uimanager/BaseViewManager;->setBorderRadius(Landroid/view/View;F)V

    .line 148
    .line 149
    .line 150
    return-void

    .line 151
    :sswitch_7
    const-string v0, "backgroundColor"

    .line 152
    .line 153
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 154
    .line 155
    .line 156
    move-result p2

    .line 157
    if-eqz p2, :cond_1e

    .line 158
    .line 159
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 160
    .line 161
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 162
    .line 163
    .line 164
    move-result-object p2

    .line 165
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 166
    .line 167
    .line 168
    invoke-static {p3, p2, v4}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;I)I

    .line 169
    .line 170
    .line 171
    move-result p2

    .line 172
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/BaseViewManager;->setBackgroundColor(Landroid/view/View;I)V

    .line 173
    .line 174
    .line 175
    return-void

    .line 176
    :sswitch_8
    const-string v0, "onPointerOver"

    .line 177
    .line 178
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 179
    .line 180
    .line 181
    move-result p2

    .line 182
    if-eqz p2, :cond_1e

    .line 183
    .line 184
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 185
    .line 186
    check-cast p3, Ljava/lang/Boolean;

    .line 187
    .line 188
    if-eqz p3, :cond_2

    .line 189
    .line 190
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 191
    .line 192
    .line 193
    move-result v4

    .line 194
    :cond_2
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setPointerOver(Landroid/view/View;Z)V

    .line 195
    .line 196
    .line 197
    return-void

    .line 198
    :sswitch_9
    const-string v0, "onPointerMove"

    .line 199
    .line 200
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 201
    .line 202
    .line 203
    move-result p2

    .line 204
    if-eqz p2, :cond_1e

    .line 205
    .line 206
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 207
    .line 208
    check-cast p3, Ljava/lang/Boolean;

    .line 209
    .line 210
    if-eqz p3, :cond_3

    .line 211
    .line 212
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 213
    .line 214
    .line 215
    move-result v4

    .line 216
    :cond_3
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setPointerMove(Landroid/view/View;Z)V

    .line 217
    .line 218
    .line 219
    return-void

    .line 220
    :sswitch_a
    const-string v0, "accessibilityValue"

    .line 221
    .line 222
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 223
    .line 224
    .line 225
    move-result p2

    .line 226
    if-eqz p2, :cond_1e

    .line 227
    .line 228
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 229
    .line 230
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 231
    .line 232
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setAccessibilityValue(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 233
    .line 234
    .line 235
    return-void

    .line 236
    :sswitch_b
    const-string v0, "accessibilityState"

    .line 237
    .line 238
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 239
    .line 240
    .line 241
    move-result p2

    .line 242
    if-eqz p2, :cond_1e

    .line 243
    .line 244
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 245
    .line 246
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 247
    .line 248
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setViewState(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 249
    .line 250
    .line 251
    return-void

    .line 252
    :sswitch_c
    const-string v0, "accessibilityLabel"

    .line 253
    .line 254
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 255
    .line 256
    .line 257
    move-result p2

    .line 258
    if-eqz p2, :cond_1e

    .line 259
    .line 260
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 261
    .line 262
    check-cast p3, Ljava/lang/String;

    .line 263
    .line 264
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setAccessibilityLabel(Landroid/view/View;Ljava/lang/String;)V

    .line 265
    .line 266
    .line 267
    return-void

    .line 268
    :sswitch_d
    const-string v0, "transform"

    .line 269
    .line 270
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 271
    .line 272
    .line 273
    move-result p2

    .line 274
    if-eqz p2, :cond_1e

    .line 275
    .line 276
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 277
    .line 278
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 279
    .line 280
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setTransform(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 281
    .line 282
    .line 283
    return-void

    .line 284
    :sswitch_e
    const-string v0, "importantForAccessibility"

    .line 285
    .line 286
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 287
    .line 288
    .line 289
    move-result p2

    .line 290
    if-eqz p2, :cond_1e

    .line 291
    .line 292
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 293
    .line 294
    check-cast p3, Ljava/lang/String;

    .line 295
    .line 296
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setImportantForAccessibility(Landroid/view/View;Ljava/lang/String;)V

    .line 297
    .line 298
    .line 299
    return-void

    .line 300
    :sswitch_f
    const-string v0, "boxShadow"

    .line 301
    .line 302
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 303
    .line 304
    .line 305
    move-result p2

    .line 306
    if-eqz p2, :cond_1e

    .line 307
    .line 308
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 309
    .line 310
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 311
    .line 312
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setBoxShadow(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 313
    .line 314
    .line 315
    return-void

    .line 316
    :sswitch_10
    const-string v0, "borderBottomRightRadius"

    .line 317
    .line 318
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 319
    .line 320
    .line 321
    move-result p2

    .line 322
    if-eqz p2, :cond_1e

    .line 323
    .line 324
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 325
    .line 326
    check-cast p3, Ljava/lang/Double;

    .line 327
    .line 328
    if-eqz p3, :cond_4

    .line 329
    .line 330
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 331
    .line 332
    .line 333
    move-result-wide p2

    .line 334
    double-to-float v2, p2

    .line 335
    :cond_4
    invoke-virtual {p0, p1, v2}, Lcom/facebook/react/uimanager/BaseViewManager;->setBorderBottomRightRadius(Landroid/view/View;F)V

    .line 336
    .line 337
    .line 338
    return-void

    .line 339
    :sswitch_11
    const-string v0, "borderBottomLeftRadius"

    .line 340
    .line 341
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 342
    .line 343
    .line 344
    move-result p2

    .line 345
    if-eqz p2, :cond_1e

    .line 346
    .line 347
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 348
    .line 349
    check-cast p3, Ljava/lang/Double;

    .line 350
    .line 351
    if-eqz p3, :cond_5

    .line 352
    .line 353
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 354
    .line 355
    .line 356
    move-result-wide p2

    .line 357
    double-to-float v2, p2

    .line 358
    :cond_5
    invoke-virtual {p0, p1, v2}, Lcom/facebook/react/uimanager/BaseViewManager;->setBorderBottomLeftRadius(Landroid/view/View;F)V

    .line 359
    .line 360
    .line 361
    return-void

    .line 362
    :sswitch_12
    const-string v0, "borderTopRightRadius"

    .line 363
    .line 364
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 365
    .line 366
    .line 367
    move-result p2

    .line 368
    if-eqz p2, :cond_1e

    .line 369
    .line 370
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 371
    .line 372
    check-cast p3, Ljava/lang/Double;

    .line 373
    .line 374
    if-eqz p3, :cond_6

    .line 375
    .line 376
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 377
    .line 378
    .line 379
    move-result-wide p2

    .line 380
    double-to-float v2, p2

    .line 381
    :cond_6
    invoke-virtual {p0, p1, v2}, Lcom/facebook/react/uimanager/BaseViewManager;->setBorderTopRightRadius(Landroid/view/View;F)V

    .line 382
    .line 383
    .line 384
    return-void

    .line 385
    :sswitch_13
    const-string v0, "onPointerOut"

    .line 386
    .line 387
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 388
    .line 389
    .line 390
    move-result p2

    .line 391
    if-eqz p2, :cond_1e

    .line 392
    .line 393
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 394
    .line 395
    check-cast p3, Ljava/lang/Boolean;

    .line 396
    .line 397
    if-eqz p3, :cond_7

    .line 398
    .line 399
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 400
    .line 401
    .line 402
    move-result v4

    .line 403
    :cond_7
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setPointerOut(Landroid/view/View;Z)V

    .line 404
    .line 405
    .line 406
    return-void

    .line 407
    :sswitch_14
    const-string v0, "onPointerOverCapture"

    .line 408
    .line 409
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 410
    .line 411
    .line 412
    move-result p2

    .line 413
    if-eqz p2, :cond_1e

    .line 414
    .line 415
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 416
    .line 417
    check-cast p3, Ljava/lang/Boolean;

    .line 418
    .line 419
    if-eqz p3, :cond_8

    .line 420
    .line 421
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 422
    .line 423
    .line 424
    move-result v4

    .line 425
    :cond_8
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setPointerOverCapture(Landroid/view/View;Z)V

    .line 426
    .line 427
    .line 428
    return-void

    .line 429
    :sswitch_15
    const-string v0, "accessibilityLiveRegion"

    .line 430
    .line 431
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 432
    .line 433
    .line 434
    move-result p2

    .line 435
    if-eqz p2, :cond_1e

    .line 436
    .line 437
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 438
    .line 439
    check-cast p3, Ljava/lang/String;

    .line 440
    .line 441
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setAccessibilityLiveRegion(Landroid/view/View;Ljava/lang/String;)V

    .line 442
    .line 443
    .line 444
    return-void

    .line 445
    :sswitch_16
    const-string v0, "onPointerLeave"

    .line 446
    .line 447
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 448
    .line 449
    .line 450
    move-result p2

    .line 451
    if-eqz p2, :cond_1e

    .line 452
    .line 453
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 454
    .line 455
    check-cast p3, Ljava/lang/Boolean;

    .line 456
    .line 457
    if-eqz p3, :cond_9

    .line 458
    .line 459
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 460
    .line 461
    .line 462
    move-result v4

    .line 463
    :cond_9
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setPointerLeave(Landroid/view/View;Z)V

    .line 464
    .line 465
    .line 466
    return-void

    .line 467
    :sswitch_17
    const-string v0, "onPointerEnter"

    .line 468
    .line 469
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 470
    .line 471
    .line 472
    move-result p2

    .line 473
    if-eqz p2, :cond_1e

    .line 474
    .line 475
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 476
    .line 477
    check-cast p3, Ljava/lang/Boolean;

    .line 478
    .line 479
    if-eqz p3, :cond_a

    .line 480
    .line 481
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 482
    .line 483
    .line 484
    move-result v4

    .line 485
    :cond_a
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setPointerEnter(Landroid/view/View;Z)V

    .line 486
    .line 487
    .line 488
    return-void

    .line 489
    :sswitch_18
    const-string v0, "role"

    .line 490
    .line 491
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 492
    .line 493
    .line 494
    move-result p2

    .line 495
    if-eqz p2, :cond_1e

    .line 496
    .line 497
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 498
    .line 499
    check-cast p3, Ljava/lang/String;

    .line 500
    .line 501
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setRole(Landroid/view/View;Ljava/lang/String;)V

    .line 502
    .line 503
    .line 504
    return-void

    .line 505
    :sswitch_19
    const-string v0, "experimental_onSafeAreaInsetsChange"

    .line 506
    .line 507
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 508
    .line 509
    .line 510
    move-result p2

    .line 511
    if-eqz p2, :cond_1e

    .line 512
    .line 513
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 514
    .line 515
    check-cast p3, Ljava/lang/Boolean;

    .line 516
    .line 517
    if-eqz p3, :cond_b

    .line 518
    .line 519
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 520
    .line 521
    .line 522
    move-result v4

    .line 523
    :cond_b
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setOnSafeAreaInsetsChange(Landroid/view/View;Z)V

    .line 524
    .line 525
    .line 526
    return-void

    .line 527
    :sswitch_1a
    const-string v0, "elevation"

    .line 528
    .line 529
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 530
    .line 531
    .line 532
    move-result p2

    .line 533
    if-eqz p2, :cond_1e

    .line 534
    .line 535
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 536
    .line 537
    check-cast p3, Ljava/lang/Double;

    .line 538
    .line 539
    if-eqz p3, :cond_c

    .line 540
    .line 541
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 542
    .line 543
    .line 544
    move-result-wide p2

    .line 545
    double-to-float v3, p2

    .line 546
    :cond_c
    invoke-virtual {p0, p1, v3}, Lcom/facebook/react/uimanager/BaseViewManager;->setElevation(Landroid/view/View;F)V

    .line 547
    .line 548
    .line 549
    return-void

    .line 550
    :sswitch_1b
    const-string v0, "rotation"

    .line 551
    .line 552
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 553
    .line 554
    .line 555
    move-result p2

    .line 556
    if-eqz p2, :cond_1e

    .line 557
    .line 558
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 559
    .line 560
    check-cast p3, Ljava/lang/Double;

    .line 561
    .line 562
    if-eqz p3, :cond_d

    .line 563
    .line 564
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 565
    .line 566
    .line 567
    move-result-wide p2

    .line 568
    double-to-float v3, p2

    .line 569
    :cond_d
    invoke-virtual {p0, p1, v3}, Lcom/facebook/react/uimanager/BaseViewManager;->setRotation(Landroid/view/View;F)V

    .line 570
    .line 571
    .line 572
    return-void

    .line 573
    :sswitch_1c
    const-string v0, "renderToHardwareTextureAndroid"

    .line 574
    .line 575
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 576
    .line 577
    .line 578
    move-result p2

    .line 579
    if-eqz p2, :cond_1e

    .line 580
    .line 581
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 582
    .line 583
    check-cast p3, Ljava/lang/Boolean;

    .line 584
    .line 585
    if-eqz p3, :cond_e

    .line 586
    .line 587
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 588
    .line 589
    .line 590
    move-result v4

    .line 591
    :cond_e
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setRenderToHardwareTexture(Landroid/view/View;Z)V

    .line 592
    .line 593
    .line 594
    return-void

    .line 595
    :sswitch_1d
    const-string v0, "accessibilityRole"

    .line 596
    .line 597
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 598
    .line 599
    .line 600
    move-result p2

    .line 601
    if-eqz p2, :cond_1e

    .line 602
    .line 603
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 604
    .line 605
    check-cast p3, Ljava/lang/String;

    .line 606
    .line 607
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setAccessibilityRole(Landroid/view/View;Ljava/lang/String;)V

    .line 608
    .line 609
    .line 610
    return-void

    .line 611
    :sswitch_1e
    const-string v0, "accessibilityHint"

    .line 612
    .line 613
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 614
    .line 615
    .line 616
    move-result p2

    .line 617
    if-eqz p2, :cond_1e

    .line 618
    .line 619
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 620
    .line 621
    check-cast p3, Ljava/lang/String;

    .line 622
    .line 623
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setAccessibilityHint(Landroid/view/View;Ljava/lang/String;)V

    .line 624
    .line 625
    .line 626
    return-void

    .line 627
    :sswitch_1f
    const-string v0, "onPointerLeaveCapture"

    .line 628
    .line 629
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 630
    .line 631
    .line 632
    move-result p2

    .line 633
    if-eqz p2, :cond_1e

    .line 634
    .line 635
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 636
    .line 637
    check-cast p3, Ljava/lang/Boolean;

    .line 638
    .line 639
    if-eqz p3, :cond_f

    .line 640
    .line 641
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 642
    .line 643
    .line 644
    move-result v4

    .line 645
    :cond_f
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setPointerLeaveCapture(Landroid/view/View;Z)V

    .line 646
    .line 647
    .line 648
    return-void

    .line 649
    :sswitch_20
    const-string v0, "zIndex"

    .line 650
    .line 651
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 652
    .line 653
    .line 654
    move-result p2

    .line 655
    if-eqz p2, :cond_1e

    .line 656
    .line 657
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 658
    .line 659
    check-cast p3, Ljava/lang/Double;

    .line 660
    .line 661
    if-eqz p3, :cond_10

    .line 662
    .line 663
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 664
    .line 665
    .line 666
    move-result-wide p2

    .line 667
    double-to-float v3, p2

    .line 668
    :cond_10
    invoke-virtual {p0, p1, v3}, Lcom/facebook/react/uimanager/BaseViewManager;->setZIndex(Landroid/view/View;F)V

    .line 669
    .line 670
    .line 671
    return-void

    .line 672
    :sswitch_21
    const-string v0, "transformOrigin"

    .line 673
    .line 674
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 675
    .line 676
    .line 677
    move-result p2

    .line 678
    if-eqz p2, :cond_1e

    .line 679
    .line 680
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 681
    .line 682
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 683
    .line 684
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setTransformOrigin(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 685
    .line 686
    .line 687
    return-void

    .line 688
    :sswitch_22
    const-string v0, "testID"

    .line 689
    .line 690
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 691
    .line 692
    .line 693
    move-result p2

    .line 694
    if-eqz p2, :cond_1e

    .line 695
    .line 696
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 697
    .line 698
    check-cast p3, Ljava/lang/String;

    .line 699
    .line 700
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setTestId(Landroid/view/View;Ljava/lang/String;)V

    .line 701
    .line 702
    .line 703
    return-void

    .line 704
    :sswitch_23
    const-string v0, "scaleY"

    .line 705
    .line 706
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 707
    .line 708
    .line 709
    move-result p2

    .line 710
    if-eqz p2, :cond_1e

    .line 711
    .line 712
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 713
    .line 714
    check-cast p3, Ljava/lang/Double;

    .line 715
    .line 716
    if-eqz p3, :cond_11

    .line 717
    .line 718
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 719
    .line 720
    .line 721
    move-result-wide p2

    .line 722
    double-to-float v1, p2

    .line 723
    :cond_11
    invoke-virtual {p0, p1, v1}, Lcom/facebook/react/uimanager/BaseViewManager;->setScaleY(Landroid/view/View;F)V

    .line 724
    .line 725
    .line 726
    return-void

    .line 727
    :sswitch_24
    const-string v0, "scaleX"

    .line 728
    .line 729
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 730
    .line 731
    .line 732
    move-result p2

    .line 733
    if-eqz p2, :cond_1e

    .line 734
    .line 735
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 736
    .line 737
    check-cast p3, Ljava/lang/Double;

    .line 738
    .line 739
    if-eqz p3, :cond_12

    .line 740
    .line 741
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 742
    .line 743
    .line 744
    move-result-wide p2

    .line 745
    double-to-float v1, p2

    .line 746
    :cond_12
    invoke-virtual {p0, p1, v1}, Lcom/facebook/react/uimanager/BaseViewManager;->setScaleX(Landroid/view/View;F)V

    .line 747
    .line 748
    .line 749
    return-void

    .line 750
    :sswitch_25
    const-string v0, "screenReaderFocusable"

    .line 751
    .line 752
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 753
    .line 754
    .line 755
    move-result p2

    .line 756
    if-eqz p2, :cond_1e

    .line 757
    .line 758
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 759
    .line 760
    check-cast p3, Ljava/lang/Boolean;

    .line 761
    .line 762
    if-eqz p3, :cond_13

    .line 763
    .line 764
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 765
    .line 766
    .line 767
    move-result v4

    .line 768
    :cond_13
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setScreenReaderFocusable(Landroid/view/View;Z)V

    .line 769
    .line 770
    .line 771
    return-void

    .line 772
    :sswitch_26
    const-string v0, "onPointerMoveCapture"

    .line 773
    .line 774
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 775
    .line 776
    .line 777
    move-result p2

    .line 778
    if-eqz p2, :cond_1e

    .line 779
    .line 780
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 781
    .line 782
    check-cast p3, Ljava/lang/Boolean;

    .line 783
    .line 784
    if-eqz p3, :cond_14

    .line 785
    .line 786
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 787
    .line 788
    .line 789
    move-result v4

    .line 790
    :cond_14
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setPointerMoveCapture(Landroid/view/View;Z)V

    .line 791
    .line 792
    .line 793
    return-void

    .line 794
    :sswitch_27
    const-string v0, "onClickCapture"

    .line 795
    .line 796
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 797
    .line 798
    .line 799
    move-result p2

    .line 800
    if-eqz p2, :cond_1e

    .line 801
    .line 802
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 803
    .line 804
    check-cast p3, Ljava/lang/Boolean;

    .line 805
    .line 806
    if-eqz p3, :cond_15

    .line 807
    .line 808
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 809
    .line 810
    .line 811
    move-result v4

    .line 812
    :cond_15
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setClickCapture(Landroid/view/View;Z)V

    .line 813
    .line 814
    .line 815
    return-void

    .line 816
    :sswitch_28
    const-string v0, "borderTopLeftRadius"

    .line 817
    .line 818
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 819
    .line 820
    .line 821
    move-result p2

    .line 822
    if-eqz p2, :cond_1e

    .line 823
    .line 824
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 825
    .line 826
    check-cast p3, Ljava/lang/Double;

    .line 827
    .line 828
    if-eqz p3, :cond_16

    .line 829
    .line 830
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 831
    .line 832
    .line 833
    move-result-wide p2

    .line 834
    double-to-float v2, p2

    .line 835
    :cond_16
    invoke-virtual {p0, p1, v2}, Lcom/facebook/react/uimanager/BaseViewManager;->setBorderTopLeftRadius(Landroid/view/View;F)V

    .line 836
    .line 837
    .line 838
    return-void

    .line 839
    :sswitch_29
    const-string v0, "onPointerOutCapture"

    .line 840
    .line 841
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 842
    .line 843
    .line 844
    move-result p2

    .line 845
    if-eqz p2, :cond_1e

    .line 846
    .line 847
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 848
    .line 849
    check-cast p3, Ljava/lang/Boolean;

    .line 850
    .line 851
    if-eqz p3, :cond_17

    .line 852
    .line 853
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 854
    .line 855
    .line 856
    move-result v4

    .line 857
    :cond_17
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setPointerOutCapture(Landroid/view/View;Z)V

    .line 858
    .line 859
    .line 860
    return-void

    .line 861
    :sswitch_2a
    const-string v0, "opacity"

    .line 862
    .line 863
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 864
    .line 865
    .line 866
    move-result p2

    .line 867
    if-eqz p2, :cond_1e

    .line 868
    .line 869
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 870
    .line 871
    check-cast p3, Ljava/lang/Double;

    .line 872
    .line 873
    if-eqz p3, :cond_18

    .line 874
    .line 875
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 876
    .line 877
    .line 878
    move-result-wide p2

    .line 879
    double-to-float v1, p2

    .line 880
    :cond_18
    invoke-virtual {p0, p1, v1}, Lcom/facebook/react/uimanager/BaseViewManager;->setOpacity(Landroid/view/View;F)V

    .line 881
    .line 882
    .line 883
    return-void

    .line 884
    :sswitch_2b
    const-string v0, "filter"

    .line 885
    .line 886
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 887
    .line 888
    .line 889
    move-result p2

    .line 890
    if-eqz p2, :cond_1e

    .line 891
    .line 892
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 893
    .line 894
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 895
    .line 896
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setFilter(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 897
    .line 898
    .line 899
    return-void

    .line 900
    :sswitch_2c
    const-string v0, "onClick"

    .line 901
    .line 902
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 903
    .line 904
    .line 905
    move-result p2

    .line 906
    if-eqz p2, :cond_1e

    .line 907
    .line 908
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 909
    .line 910
    check-cast p3, Ljava/lang/Boolean;

    .line 911
    .line 912
    if-eqz p3, :cond_19

    .line 913
    .line 914
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 915
    .line 916
    .line 917
    move-result v4

    .line 918
    :cond_19
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setClick(Landroid/view/View;Z)V

    .line 919
    .line 920
    .line 921
    return-void

    .line 922
    :sswitch_2d
    const-string v0, "outlineWidth"

    .line 923
    .line 924
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 925
    .line 926
    .line 927
    move-result p2

    .line 928
    if-eqz p2, :cond_1e

    .line 929
    .line 930
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 931
    .line 932
    check-cast p3, Ljava/lang/Double;

    .line 933
    .line 934
    if-eqz p3, :cond_1a

    .line 935
    .line 936
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 937
    .line 938
    .line 939
    move-result-wide p2

    .line 940
    double-to-float v3, p2

    .line 941
    :cond_1a
    invoke-virtual {p0, p1, v3}, Lcom/facebook/react/uimanager/BaseViewManager;->setOutlineWidth(Landroid/view/View;F)V

    .line 942
    .line 943
    .line 944
    return-void

    .line 945
    :sswitch_2e
    const-string v0, "outlineStyle"

    .line 946
    .line 947
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 948
    .line 949
    .line 950
    move-result p2

    .line 951
    if-eqz p2, :cond_1e

    .line 952
    .line 953
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 954
    .line 955
    check-cast p3, Ljava/lang/String;

    .line 956
    .line 957
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setOutlineStyle(Landroid/view/View;Ljava/lang/String;)V

    .line 958
    .line 959
    .line 960
    return-void

    .line 961
    :sswitch_2f
    const-string v0, "outlineColor"

    .line 962
    .line 963
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 964
    .line 965
    .line 966
    move-result p2

    .line 967
    if-eqz p2, :cond_1e

    .line 968
    .line 969
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 970
    .line 971
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 972
    .line 973
    .line 974
    move-result-object p2

    .line 975
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 976
    .line 977
    .line 978
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 979
    .line 980
    .line 981
    move-result-object p2

    .line 982
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/BaseViewManager;->setOutlineColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 983
    .line 984
    .line 985
    return-void

    .line 986
    :sswitch_30
    const-string v0, "shadowColor"

    .line 987
    .line 988
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 989
    .line 990
    .line 991
    move-result p2

    .line 992
    if-eqz p2, :cond_1e

    .line 993
    .line 994
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 995
    .line 996
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 997
    .line 998
    .line 999
    move-result-object p2

    .line 1000
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1001
    .line 1002
    .line 1003
    const/high16 v0, -0x1000000

    .line 1004
    .line 1005
    invoke-static {p3, p2, v0}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;I)I

    .line 1006
    .line 1007
    .line 1008
    move-result p2

    .line 1009
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/BaseViewManager;->setShadowColor(Landroid/view/View;I)V

    .line 1010
    .line 1011
    .line 1012
    return-void

    .line 1013
    :sswitch_31
    const-string v0, "translateY"

    .line 1014
    .line 1015
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 1016
    .line 1017
    .line 1018
    move-result p2

    .line 1019
    if-eqz p2, :cond_1e

    .line 1020
    .line 1021
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1022
    .line 1023
    check-cast p3, Ljava/lang/Double;

    .line 1024
    .line 1025
    if-eqz p3, :cond_1b

    .line 1026
    .line 1027
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 1028
    .line 1029
    .line 1030
    move-result-wide p2

    .line 1031
    double-to-float v3, p2

    .line 1032
    :cond_1b
    invoke-virtual {p0, p1, v3}, Lcom/facebook/react/uimanager/BaseViewManager;->setTranslateY(Landroid/view/View;F)V

    .line 1033
    .line 1034
    .line 1035
    return-void

    .line 1036
    :sswitch_32
    const-string v0, "translateX"

    .line 1037
    .line 1038
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 1039
    .line 1040
    .line 1041
    move-result p2

    .line 1042
    if-eqz p2, :cond_1e

    .line 1043
    .line 1044
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1045
    .line 1046
    check-cast p3, Ljava/lang/Double;

    .line 1047
    .line 1048
    if-eqz p3, :cond_1c

    .line 1049
    .line 1050
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 1051
    .line 1052
    .line 1053
    move-result-wide p2

    .line 1054
    double-to-float v3, p2

    .line 1055
    :cond_1c
    invoke-virtual {p0, p1, v3}, Lcom/facebook/react/uimanager/BaseViewManager;->setTranslateX(Landroid/view/View;F)V

    .line 1056
    .line 1057
    .line 1058
    return-void

    .line 1059
    :sswitch_33
    const-string v0, "onPointerEnterCapture"

    .line 1060
    .line 1061
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 1062
    .line 1063
    .line 1064
    move-result p2

    .line 1065
    if-eqz p2, :cond_1e

    .line 1066
    .line 1067
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1068
    .line 1069
    check-cast p3, Ljava/lang/Boolean;

    .line 1070
    .line 1071
    if-eqz p3, :cond_1d

    .line 1072
    .line 1073
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1074
    .line 1075
    .line 1076
    move-result v4

    .line 1077
    :cond_1d
    invoke-virtual {p0, p1, v4}, Lcom/facebook/react/uimanager/BaseViewManager;->setPointerEnterCapture(Landroid/view/View;Z)V

    .line 1078
    .line 1079
    .line 1080
    return-void

    .line 1081
    :sswitch_34
    const-string v0, "mixBlendMode"

    .line 1082
    .line 1083
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 1084
    .line 1085
    .line 1086
    move-result p2

    .line 1087
    if-nez p2, :cond_1f

    .line 1088
    .line 1089
    :cond_1e
    :goto_0
    return-void

    .line 1090
    :cond_1f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1091
    .line 1092
    check-cast p3, Ljava/lang/String;

    .line 1093
    .line 1094
    invoke-virtual {p0, p1, p3}, Lcom/facebook/react/uimanager/BaseViewManager;->setMixBlendMode(Landroid/view/View;Ljava/lang/String;)V

    .line 1095
    .line 1096
    .line 1097
    return-void

    .line 1098
    nop

    .line 1099
    :sswitch_data_0
    .sparse-switch
        -0x784e6168 -> :sswitch_34
        -0x71291434 -> :sswitch_33
        -0x66a2c736 -> :sswitch_32
        -0x66a2c735 -> :sswitch_31
        -0x5ec185dd -> :sswitch_30
        -0x58c6efbf -> :sswitch_2f
        -0x57e30171 -> :sswitch_2e
        -0x57aff15c -> :sswitch_2d
        -0x50946517 -> :sswitch_2c
        -0x4bf73488 -> :sswitch_2b
        -0x4b8807f5 -> :sswitch_2a
        -0x4a6285ea -> :sswitch_29
        -0x4932ce1e -> :sswitch_28
        -0x48b2a3e3 -> :sswitch_27
        -0x3dcbd809 -> :sswitch_26
        -0x3b47bd5d -> :sswitch_25
        -0x3621dfb2 -> :sswitch_24
        -0x3621dfb1 -> :sswitch_23
        -0x34488ed3 -> :sswitch_22
        -0x2e963a4e -> :sswitch_21
        -0x2b988b88 -> :sswitch_20
        -0x6af24f3 -> :sswitch_1f
        -0x60f430b -> :sswitch_1e
        -0x60aa11c -> :sswitch_1d
        -0x4d24f13 -> :sswitch_1c
        -0x266f082 -> :sswitch_1b
        -0x42d1a3 -> :sswitch_1a
        -0x27312a -> :sswitch_19
        0x358076 -> :sswitch_18
        0x111c21a -> :sswitch_17
        0x17009f9 -> :sswitch_16
        0x22936ee -> :sswitch_15
        0x7e38d94 -> :sswitch_14
        0x12ea5310 -> :sswitch_13
        0x13dfc885 -> :sswitch_12
        0x22a57450 -> :sswitch_11
        0x230fd3d7 -> :sswitch_10
        0x2c4a1ecb -> :sswitch_f
        0x2c861b47 -> :sswitch_e
        0x3ebe6b6c -> :sswitch_d
        0x445b6e46 -> :sswitch_c
        0x44c6b3e3 -> :sswitch_b
        0x44e880c3 -> :sswitch_a
        0x4a5f104f -> :sswitch_9
        0x4a601152 -> :sswitch_8
        0x4cb7f6d5 -> :sswitch_7
        0x506afbde -> :sswitch_6
        0x53e19f75 -> :sswitch_5
        0x59bdabcf -> :sswitch_4
        0x6904828c -> :sswitch_3
        0x6f2de13c -> :sswitch_2
        0x76cb4bbf -> :sswitch_1
        0x79eeaf72 -> :sswitch_0
    .end sparse-switch
.end method
