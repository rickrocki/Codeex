.class public Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerDelegate;
.super Lcom/facebook/react/uimanager/BaseViewManagerDelegate;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "<T:",
        "Landroid/view/View;",
        "U:",
        "Lcom/facebook/react/uimanager/BaseViewManager<",
        "TT;+",
        "Lcom/facebook/react/uimanager/LayoutShadowNode;",
        ">;:",
        "Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface<",
        "TT;>;>",
        "Lcom/facebook/react/uimanager/BaseViewManagerDelegate<",
        "TT;TU;>;"
    }
.end annotation


# direct methods
.method public constructor <init>(Lcom/facebook/react/uimanager/BaseViewManager;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TU;)V"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;-><init>(Lcom/facebook/react/uimanager/BaseViewManager;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TT;",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/String;->hashCode()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, -0x1

    .line 9
    sparse-switch v0, :sswitch_data_0

    .line 10
    .line 11
    .line 12
    goto/16 :goto_0

    .line 13
    .line 14
    :sswitch_0
    const-string v0, "operator1"

    .line 15
    .line 16
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    const/16 v1, 0xb

    .line 23
    .line 24
    goto/16 :goto_0

    .line 25
    .line 26
    :sswitch_1
    const-string v0, "width"

    .line 27
    .line 28
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    if-eqz v0, :cond_0

    .line 33
    .line 34
    const/16 v1, 0xa

    .line 35
    .line 36
    goto/16 :goto_0

    .line 37
    .line 38
    :sswitch_2
    const-string v0, "in2"

    .line 39
    .line 40
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    move-result v0

    .line 44
    if-eqz v0, :cond_0

    .line 45
    .line 46
    const/16 v1, 0x9

    .line 47
    .line 48
    goto :goto_0

    .line 49
    :sswitch_3
    const-string v0, "in1"

    .line 50
    .line 51
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 52
    .line 53
    .line 54
    move-result v0

    .line 55
    if-eqz v0, :cond_0

    .line 56
    .line 57
    const/16 v1, 0x8

    .line 58
    .line 59
    goto :goto_0

    .line 60
    :sswitch_4
    const-string v0, "k4"

    .line 61
    .line 62
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    move-result v0

    .line 66
    if-eqz v0, :cond_0

    .line 67
    .line 68
    const/4 v1, 0x7

    .line 69
    goto :goto_0

    .line 70
    :sswitch_5
    const-string v0, "k3"

    .line 71
    .line 72
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 73
    .line 74
    .line 75
    move-result v0

    .line 76
    if-eqz v0, :cond_0

    .line 77
    .line 78
    const/4 v1, 0x6

    .line 79
    goto :goto_0

    .line 80
    :sswitch_6
    const-string v0, "k2"

    .line 81
    .line 82
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 83
    .line 84
    .line 85
    move-result v0

    .line 86
    if-eqz v0, :cond_0

    .line 87
    .line 88
    const/4 v1, 0x5

    .line 89
    goto :goto_0

    .line 90
    :sswitch_7
    const-string v0, "k1"

    .line 91
    .line 92
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 93
    .line 94
    .line 95
    move-result v0

    .line 96
    if-eqz v0, :cond_0

    .line 97
    .line 98
    const/4 v1, 0x4

    .line 99
    goto :goto_0

    .line 100
    :sswitch_8
    const-string v0, "y"

    .line 101
    .line 102
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 103
    .line 104
    .line 105
    move-result v0

    .line 106
    if-eqz v0, :cond_0

    .line 107
    .line 108
    const/4 v1, 0x3

    .line 109
    goto :goto_0

    .line 110
    :sswitch_9
    const-string v0, "x"

    .line 111
    .line 112
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 113
    .line 114
    .line 115
    move-result v0

    .line 116
    if-eqz v0, :cond_0

    .line 117
    .line 118
    const/4 v1, 0x2

    .line 119
    goto :goto_0

    .line 120
    :sswitch_a
    const-string v0, "result"

    .line 121
    .line 122
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 123
    .line 124
    .line 125
    move-result v0

    .line 126
    if-eqz v0, :cond_0

    .line 127
    .line 128
    const/4 v1, 0x1

    .line 129
    goto :goto_0

    .line 130
    :sswitch_b
    const-string v0, "height"

    .line 131
    .line 132
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 133
    .line 134
    .line 135
    move-result v0

    .line 136
    if-eqz v0, :cond_0

    .line 137
    .line 138
    const/4 v1, 0x0

    .line 139
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 140
    const/4 v2, 0x0

    .line 141
    packed-switch v1, :pswitch_data_0

    .line 142
    .line 143
    .line 144
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 145
    .line 146
    .line 147
    return-void

    .line 148
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 149
    .line 150
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;

    .line 151
    .line 152
    check-cast p3, Ljava/lang/String;

    .line 153
    .line 154
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;->setOperator1(Landroid/view/View;Ljava/lang/String;)V

    .line 155
    .line 156
    .line 157
    return-void

    .line 158
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 159
    .line 160
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;

    .line 161
    .line 162
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 163
    .line 164
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 165
    .line 166
    .line 167
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;->setWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 168
    .line 169
    .line 170
    return-void

    .line 171
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 172
    .line 173
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;

    .line 174
    .line 175
    if-eqz p3, :cond_1

    .line 176
    .line 177
    move-object v0, p3

    .line 178
    check-cast v0, Ljava/lang/String;

    .line 179
    .line 180
    :cond_1
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;->setIn2(Landroid/view/View;Ljava/lang/String;)V

    .line 181
    .line 182
    .line 183
    return-void

    .line 184
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 185
    .line 186
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;

    .line 187
    .line 188
    if-eqz p3, :cond_2

    .line 189
    .line 190
    move-object v0, p3

    .line 191
    check-cast v0, Ljava/lang/String;

    .line 192
    .line 193
    :cond_2
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;->setIn1(Landroid/view/View;Ljava/lang/String;)V

    .line 194
    .line 195
    .line 196
    return-void

    .line 197
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 198
    .line 199
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;

    .line 200
    .line 201
    if-eqz p3, :cond_3

    .line 202
    .line 203
    check-cast p3, Ljava/lang/Double;

    .line 204
    .line 205
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 206
    .line 207
    .line 208
    move-result v2

    .line 209
    :cond_3
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;->setK4(Landroid/view/View;F)V

    .line 210
    .line 211
    .line 212
    return-void

    .line 213
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 214
    .line 215
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;

    .line 216
    .line 217
    if-eqz p3, :cond_4

    .line 218
    .line 219
    check-cast p3, Ljava/lang/Double;

    .line 220
    .line 221
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 222
    .line 223
    .line 224
    move-result v2

    .line 225
    :cond_4
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;->setK3(Landroid/view/View;F)V

    .line 226
    .line 227
    .line 228
    return-void

    .line 229
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 230
    .line 231
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;

    .line 232
    .line 233
    if-eqz p3, :cond_5

    .line 234
    .line 235
    check-cast p3, Ljava/lang/Double;

    .line 236
    .line 237
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 238
    .line 239
    .line 240
    move-result v2

    .line 241
    :cond_5
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;->setK2(Landroid/view/View;F)V

    .line 242
    .line 243
    .line 244
    return-void

    .line 245
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 246
    .line 247
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;

    .line 248
    .line 249
    if-eqz p3, :cond_6

    .line 250
    .line 251
    check-cast p3, Ljava/lang/Double;

    .line 252
    .line 253
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 254
    .line 255
    .line 256
    move-result v2

    .line 257
    :cond_6
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;->setK1(Landroid/view/View;F)V

    .line 258
    .line 259
    .line 260
    return-void

    .line 261
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 262
    .line 263
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;

    .line 264
    .line 265
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 266
    .line 267
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 268
    .line 269
    .line 270
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;->setY(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 271
    .line 272
    .line 273
    return-void

    .line 274
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 275
    .line 276
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;

    .line 277
    .line 278
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 279
    .line 280
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 281
    .line 282
    .line 283
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;->setX(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 284
    .line 285
    .line 286
    return-void

    .line 287
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 288
    .line 289
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;

    .line 290
    .line 291
    if-eqz p3, :cond_7

    .line 292
    .line 293
    move-object v0, p3

    .line 294
    check-cast v0, Ljava/lang/String;

    .line 295
    .line 296
    :cond_7
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;->setResult(Landroid/view/View;Ljava/lang/String;)V

    .line 297
    .line 298
    .line 299
    return-void

    .line 300
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 301
    .line 302
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;

    .line 303
    .line 304
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 305
    .line 306
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 307
    .line 308
    .line 309
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGFeCompositeManagerInterface;->setHeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 310
    .line 311
    .line 312
    return-void

    .line 313
    :sswitch_data_0
    .sparse-switch
        -0x48c76ed9 -> :sswitch_b
        -0x37b237e3 -> :sswitch_a
        0x78 -> :sswitch_9
        0x79 -> :sswitch_8
        0xd26 -> :sswitch_7
        0xd27 -> :sswitch_6
        0xd28 -> :sswitch_5
        0xd29 -> :sswitch_4
        0x197ac -> :sswitch_3
        0x197ad -> :sswitch_2
        0x6be2dc6 -> :sswitch_1
        0x631aec0d -> :sswitch_0
    .end sparse-switch

    .line 314
    .line 315
    .line 316
    .line 317
    .line 318
    .line 319
    .line 320
    .line 321
    .line 322
    .line 323
    .line 324
    .line 325
    .line 326
    .line 327
    .line 328
    .line 329
    .line 330
    .line 331
    .line 332
    .line 333
    .line 334
    .line 335
    .line 336
    .line 337
    .line 338
    .line 339
    .line 340
    .line 341
    .line 342
    .line 343
    .line 344
    .line 345
    .line 346
    .line 347
    .line 348
    .line 349
    .line 350
    .line 351
    .line 352
    .line 353
    .line 354
    .line 355
    .line 356
    .line 357
    .line 358
    .line 359
    .line 360
    .line 361
    .line 362
    .line 363
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
