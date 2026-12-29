.class public Lcom/facebook/react/viewmanagers/RNCWebViewManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface<",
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
.method public receiveCommand(Landroid/view/View;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TT;",
            "Ljava/lang/String;",
            "Lcom/facebook/react/bridge/ReadableArray;",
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
    const/4 v1, 0x0

    .line 9
    const/4 v2, -0x1

    .line 10
    sparse-switch v0, :sswitch_data_0

    .line 11
    .line 12
    .line 13
    goto/16 :goto_0

    .line 14
    .line 15
    :sswitch_0
    const-string v0, "injectJavaScript"

    .line 16
    .line 17
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result p2

    .line 21
    if-eqz p2, :cond_0

    .line 22
    .line 23
    const/16 v2, 0xc

    .line 24
    .line 25
    goto/16 :goto_0

    .line 26
    .line 27
    :sswitch_1
    const-string v0, "postMessage"

    .line 28
    .line 29
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 30
    .line 31
    .line 32
    move-result p2

    .line 33
    if-eqz p2, :cond_0

    .line 34
    .line 35
    const/16 v2, 0xb

    .line 36
    .line 37
    goto/16 :goto_0

    .line 38
    .line 39
    :sswitch_2
    const-string v0, "requestFocus"

    .line 40
    .line 41
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    move-result p2

    .line 45
    if-eqz p2, :cond_0

    .line 46
    .line 47
    const/16 v2, 0xa

    .line 48
    .line 49
    goto/16 :goto_0

    .line 50
    .line 51
    :sswitch_3
    const-string v0, "clearHistory"

    .line 52
    .line 53
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result p2

    .line 57
    if-eqz p2, :cond_0

    .line 58
    .line 59
    const/16 v2, 0x9

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :sswitch_4
    const-string v0, "loadUrl"

    .line 63
    .line 64
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    move-result p2

    .line 68
    if-eqz p2, :cond_0

    .line 69
    .line 70
    const/16 v2, 0x8

    .line 71
    .line 72
    goto :goto_0

    .line 73
    :sswitch_5
    const-string v0, "zoomOut"

    .line 74
    .line 75
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    move-result p2

    .line 79
    if-eqz p2, :cond_0

    .line 80
    .line 81
    const/4 v2, 0x7

    .line 82
    goto :goto_0

    .line 83
    :sswitch_6
    const-string v0, "clearFormData"

    .line 84
    .line 85
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    move-result p2

    .line 89
    if-eqz p2, :cond_0

    .line 90
    .line 91
    const/4 v2, 0x6

    .line 92
    goto :goto_0

    .line 93
    :sswitch_7
    const-string v0, "goForward"

    .line 94
    .line 95
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 96
    .line 97
    .line 98
    move-result p2

    .line 99
    if-eqz p2, :cond_0

    .line 100
    .line 101
    const/4 v2, 0x5

    .line 102
    goto :goto_0

    .line 103
    :sswitch_8
    const-string v0, "zoomIn"

    .line 104
    .line 105
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    move-result p2

    .line 109
    if-eqz p2, :cond_0

    .line 110
    .line 111
    const/4 v2, 0x4

    .line 112
    goto :goto_0

    .line 113
    :sswitch_9
    const-string v0, "clearCache"

    .line 114
    .line 115
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 116
    .line 117
    .line 118
    move-result p2

    .line 119
    if-eqz p2, :cond_0

    .line 120
    .line 121
    const/4 v2, 0x3

    .line 122
    goto :goto_0

    .line 123
    :sswitch_a
    const-string v0, "reload"

    .line 124
    .line 125
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 126
    .line 127
    .line 128
    move-result p2

    .line 129
    if-eqz p2, :cond_0

    .line 130
    .line 131
    const/4 v2, 0x2

    .line 132
    goto :goto_0

    .line 133
    :sswitch_b
    const-string v0, "stopLoading"

    .line 134
    .line 135
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 136
    .line 137
    .line 138
    move-result p2

    .line 139
    if-eqz p2, :cond_0

    .line 140
    .line 141
    const/4 v2, 0x1

    .line 142
    goto :goto_0

    .line 143
    :sswitch_c
    const-string v0, "goBack"

    .line 144
    .line 145
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 146
    .line 147
    .line 148
    move-result p2

    .line 149
    if-eqz p2, :cond_0

    .line 150
    .line 151
    move v2, v1

    .line 152
    :cond_0
    :goto_0
    packed-switch v2, :pswitch_data_0

    .line 153
    .line 154
    .line 155
    return-void

    .line 156
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 157
    .line 158
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 159
    .line 160
    invoke-interface {p3, v1}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 161
    .line 162
    .line 163
    move-result-object p2

    .line 164
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->injectJavaScript(Landroid/view/View;Ljava/lang/String;)V

    .line 165
    .line 166
    .line 167
    return-void

    .line 168
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 169
    .line 170
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 171
    .line 172
    invoke-interface {p3, v1}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 173
    .line 174
    .line 175
    move-result-object p2

    .line 176
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->postMessage(Landroid/view/View;Ljava/lang/String;)V

    .line 177
    .line 178
    .line 179
    return-void

    .line 180
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 181
    .line 182
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 183
    .line 184
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->requestFocus(Landroid/view/View;)V

    .line 185
    .line 186
    .line 187
    return-void

    .line 188
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 189
    .line 190
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 191
    .line 192
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->clearHistory(Landroid/view/View;)V

    .line 193
    .line 194
    .line 195
    return-void

    .line 196
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 197
    .line 198
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 199
    .line 200
    invoke-interface {p3, v1}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 201
    .line 202
    .line 203
    move-result-object p2

    .line 204
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->loadUrl(Landroid/view/View;Ljava/lang/String;)V

    .line 205
    .line 206
    .line 207
    return-void

    .line 208
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 209
    .line 210
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 211
    .line 212
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->zoomOut(Landroid/view/View;)V

    .line 213
    .line 214
    .line 215
    return-void

    .line 216
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 217
    .line 218
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 219
    .line 220
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->clearFormData(Landroid/view/View;)V

    .line 221
    .line 222
    .line 223
    return-void

    .line 224
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 225
    .line 226
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 227
    .line 228
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->goForward(Landroid/view/View;)V

    .line 229
    .line 230
    .line 231
    return-void

    .line 232
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 233
    .line 234
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 235
    .line 236
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->zoomIn(Landroid/view/View;)V

    .line 237
    .line 238
    .line 239
    return-void

    .line 240
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 241
    .line 242
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 243
    .line 244
    invoke-interface {p3, v1}, Lcom/facebook/react/bridge/ReadableArray;->getBoolean(I)Z

    .line 245
    .line 246
    .line 247
    move-result p2

    .line 248
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->clearCache(Landroid/view/View;Z)V

    .line 249
    .line 250
    .line 251
    return-void

    .line 252
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 253
    .line 254
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 255
    .line 256
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->reload(Landroid/view/View;)V

    .line 257
    .line 258
    .line 259
    return-void

    .line 260
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 261
    .line 262
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 263
    .line 264
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->stopLoading(Landroid/view/View;)V

    .line 265
    .line 266
    .line 267
    return-void

    .line 268
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 269
    .line 270
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 271
    .line 272
    invoke-interface {p0, p1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->goBack(Landroid/view/View;)V

    .line 273
    .line 274
    .line 275
    return-void

    .line 276
    nop

    .line 277
    :sswitch_data_0
    .sparse-switch
        -0x4a012e11 -> :sswitch_c
        -0x38833526 -> :sswitch_b
        -0x37b57e67 -> :sswitch_a
        -0x2d410ecb -> :sswitch_9
        -0x29807ba8 -> :sswitch_8
        -0x12f8b743 -> :sswitch_7
        -0xfcc1405 -> :sswitch_6
        -0x68ee185 -> :sswitch_5
        0x141096a9 -> :sswitch_4
        0x35d48587 -> :sswitch_3
        0x4c4bb389 -> :sswitch_2
        0x58d00b47 -> :sswitch_1
        0x7d7149fe -> :sswitch_0
    .end sparse-switch

    .line 278
    .line 279
    .line 280
    .line 281
    .line 282
    .line 283
    .line 284
    .line 285
    .line 286
    .line 287
    .line 288
    .line 289
    .line 290
    .line 291
    .line 292
    .line 293
    .line 294
    .line 295
    .line 296
    .line 297
    .line 298
    .line 299
    .line 300
    .line 301
    .line 302
    .line 303
    .line 304
    .line 305
    .line 306
    .line 307
    .line 308
    .line 309
    .line 310
    .line 311
    .line 312
    .line 313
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
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_c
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

.method public setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V
    .locals 6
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
    const/4 v1, 0x1

    .line 9
    const/4 v2, 0x0

    .line 10
    const/4 v3, -0x1

    .line 11
    sparse-switch v0, :sswitch_data_0

    .line 12
    .line 13
    .line 14
    goto/16 :goto_0

    .line 15
    .line 16
    :sswitch_0
    const-string v0, "contentInsetAdjustmentBehavior"

    .line 17
    .line 18
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-eqz v0, :cond_0

    .line 23
    .line 24
    const/16 v3, 0x4e

    .line 25
    .line 26
    goto/16 :goto_0

    .line 27
    .line 28
    :sswitch_1
    const-string v0, "decelerationRate"

    .line 29
    .line 30
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    if-eqz v0, :cond_0

    .line 35
    .line 36
    const/16 v3, 0x4d

    .line 37
    .line 38
    goto/16 :goto_0

    .line 39
    .line 40
    :sswitch_2
    const-string v0, "scalesPageToFit"

    .line 41
    .line 42
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    if-eqz v0, :cond_0

    .line 47
    .line 48
    const/16 v3, 0x4c

    .line 49
    .line 50
    goto/16 :goto_0

    .line 51
    .line 52
    :sswitch_3
    const-string v0, "showsHorizontalScrollIndicator"

    .line 53
    .line 54
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    if-eqz v0, :cond_0

    .line 59
    .line 60
    const/16 v3, 0x4b

    .line 61
    .line 62
    goto/16 :goto_0

    .line 63
    .line 64
    :sswitch_4
    const-string v0, "suppressMenuItems"

    .line 65
    .line 66
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    if-eqz v0, :cond_0

    .line 71
    .line 72
    const/16 v3, 0x4a

    .line 73
    .line 74
    goto/16 :goto_0

    .line 75
    .line 76
    :sswitch_5
    const-string v0, "androidLayerType"

    .line 77
    .line 78
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 79
    .line 80
    .line 81
    move-result v0

    .line 82
    if-eqz v0, :cond_0

    .line 83
    .line 84
    const/16 v3, 0x49

    .line 85
    .line 86
    goto/16 :goto_0

    .line 87
    .line 88
    :sswitch_6
    const-string v0, "autoManageStatusBarEnabled"

    .line 89
    .line 90
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 91
    .line 92
    .line 93
    move-result v0

    .line 94
    if-eqz v0, :cond_0

    .line 95
    .line 96
    const/16 v3, 0x48

    .line 97
    .line 98
    goto/16 :goto_0

    .line 99
    .line 100
    :sswitch_7
    const-string v0, "thirdPartyCookiesEnabled"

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
    const/16 v3, 0x47

    .line 109
    .line 110
    goto/16 :goto_0

    .line 111
    .line 112
    :sswitch_8
    const-string v0, "mediaPlaybackRequiresUserAction"

    .line 113
    .line 114
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 115
    .line 116
    .line 117
    move-result v0

    .line 118
    if-eqz v0, :cond_0

    .line 119
    .line 120
    const/16 v3, 0x46

    .line 121
    .line 122
    goto/16 :goto_0

    .line 123
    .line 124
    :sswitch_9
    const-string v0, "enableApplePay"

    .line 125
    .line 126
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 127
    .line 128
    .line 129
    move-result v0

    .line 130
    if-eqz v0, :cond_0

    .line 131
    .line 132
    const/16 v3, 0x45

    .line 133
    .line 134
    goto/16 :goto_0

    .line 135
    .line 136
    :sswitch_a
    const-string v0, "basicAuthCredential"

    .line 137
    .line 138
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 139
    .line 140
    .line 141
    move-result v0

    .line 142
    if-eqz v0, :cond_0

    .line 143
    .line 144
    const/16 v3, 0x44

    .line 145
    .line 146
    goto/16 :goto_0

    .line 147
    .line 148
    :sswitch_b
    const-string v0, "downloadingMessage"

    .line 149
    .line 150
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 151
    .line 152
    .line 153
    move-result v0

    .line 154
    if-eqz v0, :cond_0

    .line 155
    .line 156
    const/16 v3, 0x43

    .line 157
    .line 158
    goto/16 :goto_0

    .line 159
    .line 160
    :sswitch_c
    const-string v0, "geolocationEnabled"

    .line 161
    .line 162
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 163
    .line 164
    .line 165
    move-result v0

    .line 166
    if-eqz v0, :cond_0

    .line 167
    .line 168
    const/16 v3, 0x42

    .line 169
    .line 170
    goto/16 :goto_0

    .line 171
    .line 172
    :sswitch_d
    const-string v0, "fraudulentWebsiteWarningEnabled"

    .line 173
    .line 174
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 175
    .line 176
    .line 177
    move-result v0

    .line 178
    if-eqz v0, :cond_0

    .line 179
    .line 180
    const/16 v3, 0x41

    .line 181
    .line 182
    goto/16 :goto_0

    .line 183
    .line 184
    :sswitch_e
    const-string v0, "refreshControlLightMode"

    .line 185
    .line 186
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 187
    .line 188
    .line 189
    move-result v0

    .line 190
    if-eqz v0, :cond_0

    .line 191
    .line 192
    const/16 v3, 0x40

    .line 193
    .line 194
    goto/16 :goto_0

    .line 195
    .line 196
    :sswitch_f
    const-string v0, "pullToRefreshEnabled"

    .line 197
    .line 198
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 199
    .line 200
    .line 201
    move-result v0

    .line 202
    if-eqz v0, :cond_0

    .line 203
    .line 204
    const/16 v3, 0x3f

    .line 205
    .line 206
    goto/16 :goto_0

    .line 207
    .line 208
    :sswitch_10
    const-string v0, "setBuiltInZoomControls"

    .line 209
    .line 210
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 211
    .line 212
    .line 213
    move-result v0

    .line 214
    if-eqz v0, :cond_0

    .line 215
    .line 216
    const/16 v3, 0x3e

    .line 217
    .line 218
    goto/16 :goto_0

    .line 219
    .line 220
    :sswitch_11
    const-string v0, "limitsNavigationsToAppBoundDomains"

    .line 221
    .line 222
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 223
    .line 224
    .line 225
    move-result v0

    .line 226
    if-eqz v0, :cond_0

    .line 227
    .line 228
    const/16 v3, 0x3d

    .line 229
    .line 230
    goto/16 :goto_0

    .line 231
    .line 232
    :sswitch_12
    const-string v0, "allowFileAccess"

    .line 233
    .line 234
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 235
    .line 236
    .line 237
    move-result v0

    .line 238
    if-eqz v0, :cond_0

    .line 239
    .line 240
    const/16 v3, 0x3c

    .line 241
    .line 242
    goto/16 :goto_0

    .line 243
    .line 244
    :sswitch_13
    const-string v0, "allowsAirPlayForMediaPlayback"

    .line 245
    .line 246
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 247
    .line 248
    .line 249
    move-result v0

    .line 250
    if-eqz v0, :cond_0

    .line 251
    .line 252
    const/16 v3, 0x3b

    .line 253
    .line 254
    goto/16 :goto_0

    .line 255
    .line 256
    :sswitch_14
    const-string v0, "pageZoom"

    .line 257
    .line 258
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 259
    .line 260
    .line 261
    move-result v0

    .line 262
    if-eqz v0, :cond_0

    .line 263
    .line 264
    const/16 v3, 0x3a

    .line 265
    .line 266
    goto/16 :goto_0

    .line 267
    .line 268
    :sswitch_15
    const-string v0, "allowsBackForwardNavigationGestures"

    .line 269
    .line 270
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 271
    .line 272
    .line 273
    move-result v0

    .line 274
    if-eqz v0, :cond_0

    .line 275
    .line 276
    const/16 v3, 0x39

    .line 277
    .line 278
    goto/16 :goto_0

    .line 279
    .line 280
    :sswitch_16
    const-string v0, "contentInset"

    .line 281
    .line 282
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 283
    .line 284
    .line 285
    move-result v0

    .line 286
    if-eqz v0, :cond_0

    .line 287
    .line 288
    const/16 v3, 0x38

    .line 289
    .line 290
    goto/16 :goto_0

    .line 291
    .line 292
    :sswitch_17
    const-string v0, "mixedContentMode"

    .line 293
    .line 294
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 295
    .line 296
    .line 297
    move-result v0

    .line 298
    if-eqz v0, :cond_0

    .line 299
    .line 300
    const/16 v3, 0x37

    .line 301
    .line 302
    goto/16 :goto_0

    .line 303
    .line 304
    :sswitch_18
    const-string v0, "applicationNameForUserAgent"

    .line 305
    .line 306
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 307
    .line 308
    .line 309
    move-result v0

    .line 310
    if-eqz v0, :cond_0

    .line 311
    .line 312
    const/16 v3, 0x36

    .line 313
    .line 314
    goto/16 :goto_0

    .line 315
    .line 316
    :sswitch_19
    const-string v0, "injectedJavaScriptObject"

    .line 317
    .line 318
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 319
    .line 320
    .line 321
    move-result v0

    .line 322
    if-eqz v0, :cond_0

    .line 323
    .line 324
    const/16 v3, 0x35

    .line 325
    .line 326
    goto/16 :goto_0

    .line 327
    .line 328
    :sswitch_1a
    const-string v0, "webviewDebuggingEnabled"

    .line 329
    .line 330
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 331
    .line 332
    .line 333
    move-result v0

    .line 334
    if-eqz v0, :cond_0

    .line 335
    .line 336
    const/16 v3, 0x34

    .line 337
    .line 338
    goto/16 :goto_0

    .line 339
    .line 340
    :sswitch_1b
    const-string v0, "injectedJavaScriptForMainFrameOnly"

    .line 341
    .line 342
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 343
    .line 344
    .line 345
    move-result v0

    .line 346
    if-eqz v0, :cond_0

    .line 347
    .line 348
    const/16 v3, 0x33

    .line 349
    .line 350
    goto/16 :goto_0

    .line 351
    .line 352
    :sswitch_1c
    const-string v0, "cacheEnabled"

    .line 353
    .line 354
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 355
    .line 356
    .line 357
    move-result v0

    .line 358
    if-eqz v0, :cond_0

    .line 359
    .line 360
    const/16 v3, 0x32

    .line 361
    .line 362
    goto/16 :goto_0

    .line 363
    .line 364
    :sswitch_1d
    const-string v0, "allowsInlineMediaPlayback"

    .line 365
    .line 366
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 367
    .line 368
    .line 369
    move-result v0

    .line 370
    if-eqz v0, :cond_0

    .line 371
    .line 372
    const/16 v3, 0x31

    .line 373
    .line 374
    goto/16 :goto_0

    .line 375
    .line 376
    :sswitch_1e
    const-string v0, "userAgent"

    .line 377
    .line 378
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 379
    .line 380
    .line 381
    move-result v0

    .line 382
    if-eqz v0, :cond_0

    .line 383
    .line 384
    const/16 v3, 0x30

    .line 385
    .line 386
    goto/16 :goto_0

    .line 387
    .line 388
    :sswitch_1f
    const-string v0, "automaticallyAdjustContentInsets"

    .line 389
    .line 390
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 391
    .line 392
    .line 393
    move-result v0

    .line 394
    if-eqz v0, :cond_0

    .line 395
    .line 396
    const/16 v3, 0x2f

    .line 397
    .line 398
    goto/16 :goto_0

    .line 399
    .line 400
    :sswitch_20
    const-string v0, "injectedJavaScript"

    .line 401
    .line 402
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 403
    .line 404
    .line 405
    move-result v0

    .line 406
    if-eqz v0, :cond_0

    .line 407
    .line 408
    const/16 v3, 0x2e

    .line 409
    .line 410
    goto/16 :goto_0

    .line 411
    .line 412
    :sswitch_21
    const-string v0, "lackPermissionToDownloadMessage"

    .line 413
    .line 414
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 415
    .line 416
    .line 417
    move-result v0

    .line 418
    if-eqz v0, :cond_0

    .line 419
    .line 420
    const/16 v3, 0x2d

    .line 421
    .line 422
    goto/16 :goto_0

    .line 423
    .line 424
    :sswitch_22
    const-string v0, "setSupportMultipleWindows"

    .line 425
    .line 426
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 427
    .line 428
    .line 429
    move-result v0

    .line 430
    if-eqz v0, :cond_0

    .line 431
    .line 432
    const/16 v3, 0x2c

    .line 433
    .line 434
    goto/16 :goto_0

    .line 435
    .line 436
    :sswitch_23
    const-string v0, "bounces"

    .line 437
    .line 438
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 439
    .line 440
    .line 441
    move-result v0

    .line 442
    if-eqz v0, :cond_0

    .line 443
    .line 444
    const/16 v3, 0x2b

    .line 445
    .line 446
    goto/16 :goto_0

    .line 447
    .line 448
    :sswitch_24
    const-string v0, "hasOnScroll"

    .line 449
    .line 450
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 451
    .line 452
    .line 453
    move-result v0

    .line 454
    if-eqz v0, :cond_0

    .line 455
    .line 456
    const/16 v3, 0x2a

    .line 457
    .line 458
    goto/16 :goto_0

    .line 459
    .line 460
    :sswitch_25
    const-string v0, "injectedJavaScriptBeforeContentLoadedForMainFrameOnly"

    .line 461
    .line 462
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 463
    .line 464
    .line 465
    move-result v0

    .line 466
    if-eqz v0, :cond_0

    .line 467
    .line 468
    const/16 v3, 0x29

    .line 469
    .line 470
    goto/16 :goto_0

    .line 471
    .line 472
    :sswitch_26
    const-string v0, "nestedScrollEnabled"

    .line 473
    .line 474
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 475
    .line 476
    .line 477
    move-result v0

    .line 478
    if-eqz v0, :cond_0

    .line 479
    .line 480
    const/16 v3, 0x28

    .line 481
    .line 482
    goto/16 :goto_0

    .line 483
    .line 484
    :sswitch_27
    const-string v0, "allowsFullscreenVideo"

    .line 485
    .line 486
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 487
    .line 488
    .line 489
    move-result v0

    .line 490
    if-eqz v0, :cond_0

    .line 491
    .line 492
    const/16 v3, 0x27

    .line 493
    .line 494
    goto/16 :goto_0

    .line 495
    .line 496
    :sswitch_28
    const-string v0, "setDisplayZoomControls"

    .line 497
    .line 498
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 499
    .line 500
    .line 501
    move-result v0

    .line 502
    if-eqz v0, :cond_0

    .line 503
    .line 504
    const/16 v3, 0x26

    .line 505
    .line 506
    goto/16 :goto_0

    .line 507
    .line 508
    :sswitch_29
    const-string v0, "javaScriptCanOpenWindowsAutomatically"

    .line 509
    .line 510
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 511
    .line 512
    .line 513
    move-result v0

    .line 514
    if-eqz v0, :cond_0

    .line 515
    .line 516
    const/16 v3, 0x25

    .line 517
    .line 518
    goto/16 :goto_0

    .line 519
    .line 520
    :sswitch_2a
    const-string v0, "hasOnOpenWindowEvent"

    .line 521
    .line 522
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 523
    .line 524
    .line 525
    move-result v0

    .line 526
    if-eqz v0, :cond_0

    .line 527
    .line 528
    const/16 v3, 0x24

    .line 529
    .line 530
    goto/16 :goto_0

    .line 531
    .line 532
    :sswitch_2b
    const-string v0, "messagingModuleName"

    .line 533
    .line 534
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 535
    .line 536
    .line 537
    move-result v0

    .line 538
    if-eqz v0, :cond_0

    .line 539
    .line 540
    const/16 v3, 0x23

    .line 541
    .line 542
    goto/16 :goto_0

    .line 543
    .line 544
    :sswitch_2c
    const-string v0, "contentMode"

    .line 545
    .line 546
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 547
    .line 548
    .line 549
    move-result v0

    .line 550
    if-eqz v0, :cond_0

    .line 551
    .line 552
    const/16 v3, 0x22

    .line 553
    .line 554
    goto/16 :goto_0

    .line 555
    .line 556
    :sswitch_2d
    const-string v0, "pagingEnabled"

    .line 557
    .line 558
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 559
    .line 560
    .line 561
    move-result v0

    .line 562
    if-eqz v0, :cond_0

    .line 563
    .line 564
    const/16 v3, 0x21

    .line 565
    .line 566
    goto/16 :goto_0

    .line 567
    .line 568
    :sswitch_2e
    const-string v0, "cacheMode"

    .line 569
    .line 570
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 571
    .line 572
    .line 573
    move-result v0

    .line 574
    if-eqz v0, :cond_0

    .line 575
    .line 576
    const/16 v3, 0x20

    .line 577
    .line 578
    goto/16 :goto_0

    .line 579
    .line 580
    :sswitch_2f
    const-string v0, "hasOnFileDownload"

    .line 581
    .line 582
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 583
    .line 584
    .line 585
    move-result v0

    .line 586
    if-eqz v0, :cond_0

    .line 587
    .line 588
    const/16 v3, 0x1f

    .line 589
    .line 590
    goto/16 :goto_0

    .line 591
    .line 592
    :sswitch_30
    const-string v0, "newSource"

    .line 593
    .line 594
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 595
    .line 596
    .line 597
    move-result v0

    .line 598
    if-eqz v0, :cond_0

    .line 599
    .line 600
    const/16 v3, 0x1e

    .line 601
    .line 602
    goto/16 :goto_0

    .line 603
    .line 604
    :sswitch_31
    const-string v0, "mediaCapturePermissionGrantType"

    .line 605
    .line 606
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 607
    .line 608
    .line 609
    move-result v0

    .line 610
    if-eqz v0, :cond_0

    .line 611
    .line 612
    const/16 v3, 0x1d

    .line 613
    .line 614
    goto/16 :goto_0

    .line 615
    .line 616
    :sswitch_32
    const-string v0, "allowUniversalAccessFromFileURLs"

    .line 617
    .line 618
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 619
    .line 620
    .line 621
    move-result v0

    .line 622
    if-eqz v0, :cond_0

    .line 623
    .line 624
    const/16 v3, 0x1c

    .line 625
    .line 626
    goto/16 :goto_0

    .line 627
    .line 628
    :sswitch_33
    const-string v0, "hideKeyboardAccessoryView"

    .line 629
    .line 630
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 631
    .line 632
    .line 633
    move-result v0

    .line 634
    if-eqz v0, :cond_0

    .line 635
    .line 636
    const/16 v3, 0x1b

    .line 637
    .line 638
    goto/16 :goto_0

    .line 639
    .line 640
    :sswitch_34
    const-string v0, "minimumFontSize"

    .line 641
    .line 642
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 643
    .line 644
    .line 645
    move-result v0

    .line 646
    if-eqz v0, :cond_0

    .line 647
    .line 648
    const/16 v3, 0x1a

    .line 649
    .line 650
    goto/16 :goto_0

    .line 651
    .line 652
    :sswitch_35
    const-string v0, "forceDarkOn"

    .line 653
    .line 654
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 655
    .line 656
    .line 657
    move-result v0

    .line 658
    if-eqz v0, :cond_0

    .line 659
    .line 660
    const/16 v3, 0x19

    .line 661
    .line 662
    goto/16 :goto_0

    .line 663
    .line 664
    :sswitch_36
    const-string v0, "showsVerticalScrollIndicator"

    .line 665
    .line 666
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 667
    .line 668
    .line 669
    move-result v0

    .line 670
    if-eqz v0, :cond_0

    .line 671
    .line 672
    const/16 v3, 0x18

    .line 673
    .line 674
    goto/16 :goto_0

    .line 675
    .line 676
    :sswitch_37
    const-string v0, "textZoom"

    .line 677
    .line 678
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 679
    .line 680
    .line 681
    move-result v0

    .line 682
    if-eqz v0, :cond_0

    .line 683
    .line 684
    const/16 v3, 0x17

    .line 685
    .line 686
    goto/16 :goto_0

    .line 687
    .line 688
    :sswitch_38
    const-string v0, "useSharedProcessPool"

    .line 689
    .line 690
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 691
    .line 692
    .line 693
    move-result v0

    .line 694
    if-eqz v0, :cond_0

    .line 695
    .line 696
    const/16 v3, 0x16

    .line 697
    .line 698
    goto/16 :goto_0

    .line 699
    .line 700
    :sswitch_39
    const-string v0, "allowsLinkPreview"

    .line 701
    .line 702
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 703
    .line 704
    .line 705
    move-result v0

    .line 706
    if-eqz v0, :cond_0

    .line 707
    .line 708
    const/16 v3, 0x15

    .line 709
    .line 710
    goto/16 :goto_0

    .line 711
    .line 712
    :sswitch_3a
    const-string v0, "domStorageEnabled"

    .line 713
    .line 714
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 715
    .line 716
    .line 717
    move-result v0

    .line 718
    if-eqz v0, :cond_0

    .line 719
    .line 720
    const/16 v3, 0x14

    .line 721
    .line 722
    goto/16 :goto_0

    .line 723
    .line 724
    :sswitch_3b
    const-string v0, "keyboardDisplayRequiresUserAction"

    .line 725
    .line 726
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 727
    .line 728
    .line 729
    move-result v0

    .line 730
    if-eqz v0, :cond_0

    .line 731
    .line 732
    const/16 v3, 0x13

    .line 733
    .line 734
    goto/16 :goto_0

    .line 735
    .line 736
    :sswitch_3c
    const-string v0, "scrollEnabled"

    .line 737
    .line 738
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 739
    .line 740
    .line 741
    move-result v0

    .line 742
    if-eqz v0, :cond_0

    .line 743
    .line 744
    const/16 v3, 0x12

    .line 745
    .line 746
    goto/16 :goto_0

    .line 747
    .line 748
    :sswitch_3d
    const-string v0, "overScrollMode"

    .line 749
    .line 750
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 751
    .line 752
    .line 753
    move-result v0

    .line 754
    if-eqz v0, :cond_0

    .line 755
    .line 756
    const/16 v3, 0x11

    .line 757
    .line 758
    goto/16 :goto_0

    .line 759
    .line 760
    :sswitch_3e
    const-string v0, "allowingReadAccessToURL"

    .line 761
    .line 762
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 763
    .line 764
    .line 765
    move-result v0

    .line 766
    if-eqz v0, :cond_0

    .line 767
    .line 768
    const/16 v3, 0x10

    .line 769
    .line 770
    goto/16 :goto_0

    .line 771
    .line 772
    :sswitch_3f
    const-string v0, "incognito"

    .line 773
    .line 774
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 775
    .line 776
    .line 777
    move-result v0

    .line 778
    if-eqz v0, :cond_0

    .line 779
    .line 780
    const/16 v3, 0xf

    .line 781
    .line 782
    goto/16 :goto_0

    .line 783
    .line 784
    :sswitch_40
    const-string v0, "removeIosKeyboardObserver"

    .line 785
    .line 786
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 787
    .line 788
    .line 789
    move-result v0

    .line 790
    if-eqz v0, :cond_0

    .line 791
    .line 792
    const/16 v3, 0xe

    .line 793
    .line 794
    goto/16 :goto_0

    .line 795
    .line 796
    :sswitch_41
    const-string v0, "menuItems"

    .line 797
    .line 798
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 799
    .line 800
    .line 801
    move-result v0

    .line 802
    if-eqz v0, :cond_0

    .line 803
    .line 804
    const/16 v3, 0xd

    .line 805
    .line 806
    goto/16 :goto_0

    .line 807
    .line 808
    :sswitch_42
    const-string v0, "dataDetectorTypes"

    .line 809
    .line 810
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 811
    .line 812
    .line 813
    move-result v0

    .line 814
    if-eqz v0, :cond_0

    .line 815
    .line 816
    const/16 v3, 0xc

    .line 817
    .line 818
    goto/16 :goto_0

    .line 819
    .line 820
    :sswitch_43
    const-string v0, "indicatorStyle"

    .line 821
    .line 822
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 823
    .line 824
    .line 825
    move-result v0

    .line 826
    if-eqz v0, :cond_0

    .line 827
    .line 828
    const/16 v3, 0xb

    .line 829
    .line 830
    goto/16 :goto_0

    .line 831
    .line 832
    :sswitch_44
    const-string v0, "messagingEnabled"

    .line 833
    .line 834
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 835
    .line 836
    .line 837
    move-result v0

    .line 838
    if-eqz v0, :cond_0

    .line 839
    .line 840
    const/16 v3, 0xa

    .line 841
    .line 842
    goto/16 :goto_0

    .line 843
    .line 844
    :sswitch_45
    const-string v0, "javaScriptEnabled"

    .line 845
    .line 846
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 847
    .line 848
    .line 849
    move-result v0

    .line 850
    if-eqz v0, :cond_0

    .line 851
    .line 852
    const/16 v3, 0x9

    .line 853
    .line 854
    goto :goto_0

    .line 855
    :sswitch_46
    const-string v0, "directionalLockEnabled"

    .line 856
    .line 857
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 858
    .line 859
    .line 860
    move-result v0

    .line 861
    if-eqz v0, :cond_0

    .line 862
    .line 863
    const/16 v3, 0x8

    .line 864
    .line 865
    goto :goto_0

    .line 866
    :sswitch_47
    const-string v0, "injectedJavaScriptBeforeContentLoaded"

    .line 867
    .line 868
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 869
    .line 870
    .line 871
    move-result v0

    .line 872
    if-eqz v0, :cond_0

    .line 873
    .line 874
    const/4 v3, 0x7

    .line 875
    goto :goto_0

    .line 876
    :sswitch_48
    const-string v0, "paymentRequestEnabled"

    .line 877
    .line 878
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 879
    .line 880
    .line 881
    move-result v0

    .line 882
    if-eqz v0, :cond_0

    .line 883
    .line 884
    const/4 v3, 0x6

    .line 885
    goto :goto_0

    .line 886
    :sswitch_49
    const-string v0, "textInteractionEnabled"

    .line 887
    .line 888
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 889
    .line 890
    .line 891
    move-result v0

    .line 892
    if-eqz v0, :cond_0

    .line 893
    .line 894
    const/4 v3, 0x5

    .line 895
    goto :goto_0

    .line 896
    :sswitch_4a
    const-string v0, "saveFormDataDisabled"

    .line 897
    .line 898
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 899
    .line 900
    .line 901
    move-result v0

    .line 902
    if-eqz v0, :cond_0

    .line 903
    .line 904
    const/4 v3, 0x4

    .line 905
    goto :goto_0

    .line 906
    :sswitch_4b
    const-string v0, "allowsProtectedMedia"

    .line 907
    .line 908
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 909
    .line 910
    .line 911
    move-result v0

    .line 912
    if-eqz v0, :cond_0

    .line 913
    .line 914
    const/4 v3, 0x3

    .line 915
    goto :goto_0

    .line 916
    :sswitch_4c
    const-string v0, "allowsPictureInPictureMediaPlayback"

    .line 917
    .line 918
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 919
    .line 920
    .line 921
    move-result v0

    .line 922
    if-eqz v0, :cond_0

    .line 923
    .line 924
    const/4 v3, 0x2

    .line 925
    goto :goto_0

    .line 926
    :sswitch_4d
    const-string v0, "sharedCookiesEnabled"

    .line 927
    .line 928
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 929
    .line 930
    .line 931
    move-result v0

    .line 932
    if-eqz v0, :cond_0

    .line 933
    .line 934
    move v3, v1

    .line 935
    goto :goto_0

    .line 936
    :sswitch_4e
    const-string v0, "allowFileAccessFromFileURLs"

    .line 937
    .line 938
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 939
    .line 940
    .line 941
    move-result v0

    .line 942
    if-eqz v0, :cond_0

    .line 943
    .line 944
    move v3, v2

    .line 945
    :cond_0
    :goto_0
    const-wide/16 v4, 0x0

    .line 946
    .line 947
    const/4 v0, 0x0

    .line 948
    packed-switch v3, :pswitch_data_0

    .line 949
    .line 950
    .line 951
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 952
    .line 953
    .line 954
    return-void

    .line 955
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 956
    .line 957
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 958
    .line 959
    check-cast p3, Ljava/lang/String;

    .line 960
    .line 961
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setContentInsetAdjustmentBehavior(Landroid/view/View;Ljava/lang/String;)V

    .line 962
    .line 963
    .line 964
    return-void

    .line 965
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 966
    .line 967
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 968
    .line 969
    if-eqz p3, :cond_1

    .line 970
    .line 971
    check-cast p3, Ljava/lang/Double;

    .line 972
    .line 973
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 974
    .line 975
    .line 976
    move-result-wide v4

    .line 977
    :cond_1
    invoke-interface {p0, p1, v4, v5}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setDecelerationRate(Landroid/view/View;D)V

    .line 978
    .line 979
    .line 980
    return-void

    .line 981
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 982
    .line 983
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 984
    .line 985
    if-eqz p3, :cond_2

    .line 986
    .line 987
    check-cast p3, Ljava/lang/Boolean;

    .line 988
    .line 989
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 990
    .line 991
    .line 992
    move-result v1

    .line 993
    :cond_2
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setScalesPageToFit(Landroid/view/View;Z)V

    .line 994
    .line 995
    .line 996
    return-void

    .line 997
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 998
    .line 999
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1000
    .line 1001
    if-eqz p3, :cond_3

    .line 1002
    .line 1003
    check-cast p3, Ljava/lang/Boolean;

    .line 1004
    .line 1005
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1006
    .line 1007
    .line 1008
    move-result v1

    .line 1009
    :cond_3
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setShowsHorizontalScrollIndicator(Landroid/view/View;Z)V

    .line 1010
    .line 1011
    .line 1012
    return-void

    .line 1013
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1014
    .line 1015
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1016
    .line 1017
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 1018
    .line 1019
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setSuppressMenuItems(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 1020
    .line 1021
    .line 1022
    return-void

    .line 1023
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1024
    .line 1025
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1026
    .line 1027
    check-cast p3, Ljava/lang/String;

    .line 1028
    .line 1029
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setAndroidLayerType(Landroid/view/View;Ljava/lang/String;)V

    .line 1030
    .line 1031
    .line 1032
    return-void

    .line 1033
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1034
    .line 1035
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1036
    .line 1037
    if-eqz p3, :cond_4

    .line 1038
    .line 1039
    check-cast p3, Ljava/lang/Boolean;

    .line 1040
    .line 1041
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1042
    .line 1043
    .line 1044
    move-result v1

    .line 1045
    :cond_4
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setAutoManageStatusBarEnabled(Landroid/view/View;Z)V

    .line 1046
    .line 1047
    .line 1048
    return-void

    .line 1049
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1050
    .line 1051
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1052
    .line 1053
    if-eqz p3, :cond_5

    .line 1054
    .line 1055
    check-cast p3, Ljava/lang/Boolean;

    .line 1056
    .line 1057
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1058
    .line 1059
    .line 1060
    move-result v1

    .line 1061
    :cond_5
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setThirdPartyCookiesEnabled(Landroid/view/View;Z)V

    .line 1062
    .line 1063
    .line 1064
    return-void

    .line 1065
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1066
    .line 1067
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1068
    .line 1069
    if-eqz p3, :cond_6

    .line 1070
    .line 1071
    check-cast p3, Ljava/lang/Boolean;

    .line 1072
    .line 1073
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1074
    .line 1075
    .line 1076
    move-result v1

    .line 1077
    :cond_6
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setMediaPlaybackRequiresUserAction(Landroid/view/View;Z)V

    .line 1078
    .line 1079
    .line 1080
    return-void

    .line 1081
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1082
    .line 1083
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1084
    .line 1085
    if-eqz p3, :cond_7

    .line 1086
    .line 1087
    check-cast p3, Ljava/lang/Boolean;

    .line 1088
    .line 1089
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1090
    .line 1091
    .line 1092
    move-result v2

    .line 1093
    :cond_7
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setEnableApplePay(Landroid/view/View;Z)V

    .line 1094
    .line 1095
    .line 1096
    return-void

    .line 1097
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1098
    .line 1099
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1100
    .line 1101
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 1102
    .line 1103
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setBasicAuthCredential(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 1104
    .line 1105
    .line 1106
    return-void

    .line 1107
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1108
    .line 1109
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1110
    .line 1111
    if-eqz p3, :cond_8

    .line 1112
    .line 1113
    move-object v0, p3

    .line 1114
    check-cast v0, Ljava/lang/String;

    .line 1115
    .line 1116
    :cond_8
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setDownloadingMessage(Landroid/view/View;Ljava/lang/String;)V

    .line 1117
    .line 1118
    .line 1119
    return-void

    .line 1120
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1121
    .line 1122
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1123
    .line 1124
    if-eqz p3, :cond_9

    .line 1125
    .line 1126
    check-cast p3, Ljava/lang/Boolean;

    .line 1127
    .line 1128
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1129
    .line 1130
    .line 1131
    move-result v2

    .line 1132
    :cond_9
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setGeolocationEnabled(Landroid/view/View;Z)V

    .line 1133
    .line 1134
    .line 1135
    return-void

    .line 1136
    :pswitch_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1137
    .line 1138
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1139
    .line 1140
    if-eqz p3, :cond_a

    .line 1141
    .line 1142
    check-cast p3, Ljava/lang/Boolean;

    .line 1143
    .line 1144
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1145
    .line 1146
    .line 1147
    move-result v1

    .line 1148
    :cond_a
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setFraudulentWebsiteWarningEnabled(Landroid/view/View;Z)V

    .line 1149
    .line 1150
    .line 1151
    return-void

    .line 1152
    :pswitch_e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1153
    .line 1154
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1155
    .line 1156
    if-eqz p3, :cond_b

    .line 1157
    .line 1158
    check-cast p3, Ljava/lang/Boolean;

    .line 1159
    .line 1160
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1161
    .line 1162
    .line 1163
    move-result v2

    .line 1164
    :cond_b
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setRefreshControlLightMode(Landroid/view/View;Z)V

    .line 1165
    .line 1166
    .line 1167
    return-void

    .line 1168
    :pswitch_f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1169
    .line 1170
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1171
    .line 1172
    if-eqz p3, :cond_c

    .line 1173
    .line 1174
    check-cast p3, Ljava/lang/Boolean;

    .line 1175
    .line 1176
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1177
    .line 1178
    .line 1179
    move-result v2

    .line 1180
    :cond_c
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setPullToRefreshEnabled(Landroid/view/View;Z)V

    .line 1181
    .line 1182
    .line 1183
    return-void

    .line 1184
    :pswitch_10
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1185
    .line 1186
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1187
    .line 1188
    if-eqz p3, :cond_d

    .line 1189
    .line 1190
    check-cast p3, Ljava/lang/Boolean;

    .line 1191
    .line 1192
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1193
    .line 1194
    .line 1195
    move-result v1

    .line 1196
    :cond_d
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setSetBuiltInZoomControls(Landroid/view/View;Z)V

    .line 1197
    .line 1198
    .line 1199
    return-void

    .line 1200
    :pswitch_11
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1201
    .line 1202
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1203
    .line 1204
    if-eqz p3, :cond_e

    .line 1205
    .line 1206
    check-cast p3, Ljava/lang/Boolean;

    .line 1207
    .line 1208
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1209
    .line 1210
    .line 1211
    move-result v2

    .line 1212
    :cond_e
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setLimitsNavigationsToAppBoundDomains(Landroid/view/View;Z)V

    .line 1213
    .line 1214
    .line 1215
    return-void

    .line 1216
    :pswitch_12
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1217
    .line 1218
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1219
    .line 1220
    if-eqz p3, :cond_f

    .line 1221
    .line 1222
    check-cast p3, Ljava/lang/Boolean;

    .line 1223
    .line 1224
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1225
    .line 1226
    .line 1227
    move-result v2

    .line 1228
    :cond_f
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setAllowFileAccess(Landroid/view/View;Z)V

    .line 1229
    .line 1230
    .line 1231
    return-void

    .line 1232
    :pswitch_13
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1233
    .line 1234
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1235
    .line 1236
    if-eqz p3, :cond_10

    .line 1237
    .line 1238
    check-cast p3, Ljava/lang/Boolean;

    .line 1239
    .line 1240
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1241
    .line 1242
    .line 1243
    move-result v2

    .line 1244
    :cond_10
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setAllowsAirPlayForMediaPlayback(Landroid/view/View;Z)V

    .line 1245
    .line 1246
    .line 1247
    return-void

    .line 1248
    :pswitch_14
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1249
    .line 1250
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1251
    .line 1252
    if-eqz p3, :cond_11

    .line 1253
    .line 1254
    check-cast p3, Ljava/lang/Double;

    .line 1255
    .line 1256
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 1257
    .line 1258
    .line 1259
    move-result-wide v4

    .line 1260
    :cond_11
    invoke-interface {p0, p1, v4, v5}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setPageZoom(Landroid/view/View;D)V

    .line 1261
    .line 1262
    .line 1263
    return-void

    .line 1264
    :pswitch_15
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1265
    .line 1266
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1267
    .line 1268
    if-eqz p3, :cond_12

    .line 1269
    .line 1270
    check-cast p3, Ljava/lang/Boolean;

    .line 1271
    .line 1272
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1273
    .line 1274
    .line 1275
    move-result v2

    .line 1276
    :cond_12
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setAllowsBackForwardNavigationGestures(Landroid/view/View;Z)V

    .line 1277
    .line 1278
    .line 1279
    return-void

    .line 1280
    :pswitch_16
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1281
    .line 1282
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1283
    .line 1284
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 1285
    .line 1286
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setContentInset(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 1287
    .line 1288
    .line 1289
    return-void

    .line 1290
    :pswitch_17
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1291
    .line 1292
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1293
    .line 1294
    check-cast p3, Ljava/lang/String;

    .line 1295
    .line 1296
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setMixedContentMode(Landroid/view/View;Ljava/lang/String;)V

    .line 1297
    .line 1298
    .line 1299
    return-void

    .line 1300
    :pswitch_18
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1301
    .line 1302
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1303
    .line 1304
    if-eqz p3, :cond_13

    .line 1305
    .line 1306
    move-object v0, p3

    .line 1307
    check-cast v0, Ljava/lang/String;

    .line 1308
    .line 1309
    :cond_13
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setApplicationNameForUserAgent(Landroid/view/View;Ljava/lang/String;)V

    .line 1310
    .line 1311
    .line 1312
    return-void

    .line 1313
    :pswitch_19
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1314
    .line 1315
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1316
    .line 1317
    if-eqz p3, :cond_14

    .line 1318
    .line 1319
    move-object v0, p3

    .line 1320
    check-cast v0, Ljava/lang/String;

    .line 1321
    .line 1322
    :cond_14
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setInjectedJavaScriptObject(Landroid/view/View;Ljava/lang/String;)V

    .line 1323
    .line 1324
    .line 1325
    return-void

    .line 1326
    :pswitch_1a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1327
    .line 1328
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1329
    .line 1330
    if-eqz p3, :cond_15

    .line 1331
    .line 1332
    check-cast p3, Ljava/lang/Boolean;

    .line 1333
    .line 1334
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1335
    .line 1336
    .line 1337
    move-result v2

    .line 1338
    :cond_15
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setWebviewDebuggingEnabled(Landroid/view/View;Z)V

    .line 1339
    .line 1340
    .line 1341
    return-void

    .line 1342
    :pswitch_1b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1343
    .line 1344
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1345
    .line 1346
    if-eqz p3, :cond_16

    .line 1347
    .line 1348
    check-cast p3, Ljava/lang/Boolean;

    .line 1349
    .line 1350
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1351
    .line 1352
    .line 1353
    move-result v1

    .line 1354
    :cond_16
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setInjectedJavaScriptForMainFrameOnly(Landroid/view/View;Z)V

    .line 1355
    .line 1356
    .line 1357
    return-void

    .line 1358
    :pswitch_1c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1359
    .line 1360
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1361
    .line 1362
    if-eqz p3, :cond_17

    .line 1363
    .line 1364
    check-cast p3, Ljava/lang/Boolean;

    .line 1365
    .line 1366
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1367
    .line 1368
    .line 1369
    move-result v1

    .line 1370
    :cond_17
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setCacheEnabled(Landroid/view/View;Z)V

    .line 1371
    .line 1372
    .line 1373
    return-void

    .line 1374
    :pswitch_1d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1375
    .line 1376
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1377
    .line 1378
    if-eqz p3, :cond_18

    .line 1379
    .line 1380
    check-cast p3, Ljava/lang/Boolean;

    .line 1381
    .line 1382
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1383
    .line 1384
    .line 1385
    move-result v2

    .line 1386
    :cond_18
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setAllowsInlineMediaPlayback(Landroid/view/View;Z)V

    .line 1387
    .line 1388
    .line 1389
    return-void

    .line 1390
    :pswitch_1e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1391
    .line 1392
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1393
    .line 1394
    if-eqz p3, :cond_19

    .line 1395
    .line 1396
    move-object v0, p3

    .line 1397
    check-cast v0, Ljava/lang/String;

    .line 1398
    .line 1399
    :cond_19
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setUserAgent(Landroid/view/View;Ljava/lang/String;)V

    .line 1400
    .line 1401
    .line 1402
    return-void

    .line 1403
    :pswitch_1f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1404
    .line 1405
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1406
    .line 1407
    if-eqz p3, :cond_1a

    .line 1408
    .line 1409
    check-cast p3, Ljava/lang/Boolean;

    .line 1410
    .line 1411
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1412
    .line 1413
    .line 1414
    move-result v1

    .line 1415
    :cond_1a
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setAutomaticallyAdjustContentInsets(Landroid/view/View;Z)V

    .line 1416
    .line 1417
    .line 1418
    return-void

    .line 1419
    :pswitch_20
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1420
    .line 1421
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1422
    .line 1423
    if-eqz p3, :cond_1b

    .line 1424
    .line 1425
    move-object v0, p3

    .line 1426
    check-cast v0, Ljava/lang/String;

    .line 1427
    .line 1428
    :cond_1b
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setInjectedJavaScript(Landroid/view/View;Ljava/lang/String;)V

    .line 1429
    .line 1430
    .line 1431
    return-void

    .line 1432
    :pswitch_21
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1433
    .line 1434
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1435
    .line 1436
    if-eqz p3, :cond_1c

    .line 1437
    .line 1438
    move-object v0, p3

    .line 1439
    check-cast v0, Ljava/lang/String;

    .line 1440
    .line 1441
    :cond_1c
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setLackPermissionToDownloadMessage(Landroid/view/View;Ljava/lang/String;)V

    .line 1442
    .line 1443
    .line 1444
    return-void

    .line 1445
    :pswitch_22
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1446
    .line 1447
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1448
    .line 1449
    if-eqz p3, :cond_1d

    .line 1450
    .line 1451
    check-cast p3, Ljava/lang/Boolean;

    .line 1452
    .line 1453
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1454
    .line 1455
    .line 1456
    move-result v1

    .line 1457
    :cond_1d
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setSetSupportMultipleWindows(Landroid/view/View;Z)V

    .line 1458
    .line 1459
    .line 1460
    return-void

    .line 1461
    :pswitch_23
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1462
    .line 1463
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1464
    .line 1465
    if-eqz p3, :cond_1e

    .line 1466
    .line 1467
    check-cast p3, Ljava/lang/Boolean;

    .line 1468
    .line 1469
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1470
    .line 1471
    .line 1472
    move-result v1

    .line 1473
    :cond_1e
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setBounces(Landroid/view/View;Z)V

    .line 1474
    .line 1475
    .line 1476
    return-void

    .line 1477
    :pswitch_24
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1478
    .line 1479
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1480
    .line 1481
    if-eqz p3, :cond_1f

    .line 1482
    .line 1483
    check-cast p3, Ljava/lang/Boolean;

    .line 1484
    .line 1485
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1486
    .line 1487
    .line 1488
    move-result v2

    .line 1489
    :cond_1f
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setHasOnScroll(Landroid/view/View;Z)V

    .line 1490
    .line 1491
    .line 1492
    return-void

    .line 1493
    :pswitch_25
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1494
    .line 1495
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1496
    .line 1497
    if-eqz p3, :cond_20

    .line 1498
    .line 1499
    check-cast p3, Ljava/lang/Boolean;

    .line 1500
    .line 1501
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1502
    .line 1503
    .line 1504
    move-result v1

    .line 1505
    :cond_20
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setInjectedJavaScriptBeforeContentLoadedForMainFrameOnly(Landroid/view/View;Z)V

    .line 1506
    .line 1507
    .line 1508
    return-void

    .line 1509
    :pswitch_26
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1510
    .line 1511
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1512
    .line 1513
    if-eqz p3, :cond_21

    .line 1514
    .line 1515
    check-cast p3, Ljava/lang/Boolean;

    .line 1516
    .line 1517
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1518
    .line 1519
    .line 1520
    move-result v2

    .line 1521
    :cond_21
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setNestedScrollEnabled(Landroid/view/View;Z)V

    .line 1522
    .line 1523
    .line 1524
    return-void

    .line 1525
    :pswitch_27
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1526
    .line 1527
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1528
    .line 1529
    if-eqz p3, :cond_22

    .line 1530
    .line 1531
    check-cast p3, Ljava/lang/Boolean;

    .line 1532
    .line 1533
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1534
    .line 1535
    .line 1536
    move-result v2

    .line 1537
    :cond_22
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setAllowsFullscreenVideo(Landroid/view/View;Z)V

    .line 1538
    .line 1539
    .line 1540
    return-void

    .line 1541
    :pswitch_28
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1542
    .line 1543
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1544
    .line 1545
    if-eqz p3, :cond_23

    .line 1546
    .line 1547
    check-cast p3, Ljava/lang/Boolean;

    .line 1548
    .line 1549
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1550
    .line 1551
    .line 1552
    move-result v2

    .line 1553
    :cond_23
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setSetDisplayZoomControls(Landroid/view/View;Z)V

    .line 1554
    .line 1555
    .line 1556
    return-void

    .line 1557
    :pswitch_29
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1558
    .line 1559
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1560
    .line 1561
    if-eqz p3, :cond_24

    .line 1562
    .line 1563
    check-cast p3, Ljava/lang/Boolean;

    .line 1564
    .line 1565
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1566
    .line 1567
    .line 1568
    move-result v2

    .line 1569
    :cond_24
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setJavaScriptCanOpenWindowsAutomatically(Landroid/view/View;Z)V

    .line 1570
    .line 1571
    .line 1572
    return-void

    .line 1573
    :pswitch_2a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1574
    .line 1575
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1576
    .line 1577
    if-eqz p3, :cond_25

    .line 1578
    .line 1579
    check-cast p3, Ljava/lang/Boolean;

    .line 1580
    .line 1581
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1582
    .line 1583
    .line 1584
    move-result v2

    .line 1585
    :cond_25
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setHasOnOpenWindowEvent(Landroid/view/View;Z)V

    .line 1586
    .line 1587
    .line 1588
    return-void

    .line 1589
    :pswitch_2b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1590
    .line 1591
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1592
    .line 1593
    if-eqz p3, :cond_26

    .line 1594
    .line 1595
    move-object v0, p3

    .line 1596
    check-cast v0, Ljava/lang/String;

    .line 1597
    .line 1598
    :cond_26
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setMessagingModuleName(Landroid/view/View;Ljava/lang/String;)V

    .line 1599
    .line 1600
    .line 1601
    return-void

    .line 1602
    :pswitch_2c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1603
    .line 1604
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1605
    .line 1606
    check-cast p3, Ljava/lang/String;

    .line 1607
    .line 1608
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setContentMode(Landroid/view/View;Ljava/lang/String;)V

    .line 1609
    .line 1610
    .line 1611
    return-void

    .line 1612
    :pswitch_2d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1613
    .line 1614
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1615
    .line 1616
    if-eqz p3, :cond_27

    .line 1617
    .line 1618
    check-cast p3, Ljava/lang/Boolean;

    .line 1619
    .line 1620
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1621
    .line 1622
    .line 1623
    move-result v2

    .line 1624
    :cond_27
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setPagingEnabled(Landroid/view/View;Z)V

    .line 1625
    .line 1626
    .line 1627
    return-void

    .line 1628
    :pswitch_2e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1629
    .line 1630
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1631
    .line 1632
    check-cast p3, Ljava/lang/String;

    .line 1633
    .line 1634
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setCacheMode(Landroid/view/View;Ljava/lang/String;)V

    .line 1635
    .line 1636
    .line 1637
    return-void

    .line 1638
    :pswitch_2f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1639
    .line 1640
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1641
    .line 1642
    if-eqz p3, :cond_28

    .line 1643
    .line 1644
    check-cast p3, Ljava/lang/Boolean;

    .line 1645
    .line 1646
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1647
    .line 1648
    .line 1649
    move-result v2

    .line 1650
    :cond_28
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setHasOnFileDownload(Landroid/view/View;Z)V

    .line 1651
    .line 1652
    .line 1653
    return-void

    .line 1654
    :pswitch_30
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1655
    .line 1656
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1657
    .line 1658
    check-cast p3, Lcom/facebook/react/bridge/ReadableMap;

    .line 1659
    .line 1660
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setNewSource(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 1661
    .line 1662
    .line 1663
    return-void

    .line 1664
    :pswitch_31
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1665
    .line 1666
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1667
    .line 1668
    check-cast p3, Ljava/lang/String;

    .line 1669
    .line 1670
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setMediaCapturePermissionGrantType(Landroid/view/View;Ljava/lang/String;)V

    .line 1671
    .line 1672
    .line 1673
    return-void

    .line 1674
    :pswitch_32
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1675
    .line 1676
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1677
    .line 1678
    if-eqz p3, :cond_29

    .line 1679
    .line 1680
    check-cast p3, Ljava/lang/Boolean;

    .line 1681
    .line 1682
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1683
    .line 1684
    .line 1685
    move-result v2

    .line 1686
    :cond_29
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setAllowUniversalAccessFromFileURLs(Landroid/view/View;Z)V

    .line 1687
    .line 1688
    .line 1689
    return-void

    .line 1690
    :pswitch_33
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1691
    .line 1692
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1693
    .line 1694
    if-eqz p3, :cond_2a

    .line 1695
    .line 1696
    check-cast p3, Ljava/lang/Boolean;

    .line 1697
    .line 1698
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1699
    .line 1700
    .line 1701
    move-result v2

    .line 1702
    :cond_2a
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setHideKeyboardAccessoryView(Landroid/view/View;Z)V

    .line 1703
    .line 1704
    .line 1705
    return-void

    .line 1706
    :pswitch_34
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1707
    .line 1708
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1709
    .line 1710
    if-eqz p3, :cond_2b

    .line 1711
    .line 1712
    check-cast p3, Ljava/lang/Double;

    .line 1713
    .line 1714
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 1715
    .line 1716
    .line 1717
    move-result v2

    .line 1718
    :cond_2b
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setMinimumFontSize(Landroid/view/View;I)V

    .line 1719
    .line 1720
    .line 1721
    return-void

    .line 1722
    :pswitch_35
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1723
    .line 1724
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1725
    .line 1726
    if-eqz p3, :cond_2c

    .line 1727
    .line 1728
    check-cast p3, Ljava/lang/Boolean;

    .line 1729
    .line 1730
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1731
    .line 1732
    .line 1733
    move-result v2

    .line 1734
    :cond_2c
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setForceDarkOn(Landroid/view/View;Z)V

    .line 1735
    .line 1736
    .line 1737
    return-void

    .line 1738
    :pswitch_36
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1739
    .line 1740
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1741
    .line 1742
    if-eqz p3, :cond_2d

    .line 1743
    .line 1744
    check-cast p3, Ljava/lang/Boolean;

    .line 1745
    .line 1746
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1747
    .line 1748
    .line 1749
    move-result v1

    .line 1750
    :cond_2d
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setShowsVerticalScrollIndicator(Landroid/view/View;Z)V

    .line 1751
    .line 1752
    .line 1753
    return-void

    .line 1754
    :pswitch_37
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1755
    .line 1756
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1757
    .line 1758
    if-eqz p3, :cond_2e

    .line 1759
    .line 1760
    check-cast p3, Ljava/lang/Double;

    .line 1761
    .line 1762
    invoke-virtual {p3}, Ljava/lang/Double;->intValue()I

    .line 1763
    .line 1764
    .line 1765
    move-result v2

    .line 1766
    :cond_2e
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setTextZoom(Landroid/view/View;I)V

    .line 1767
    .line 1768
    .line 1769
    return-void

    .line 1770
    :pswitch_38
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1771
    .line 1772
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1773
    .line 1774
    if-eqz p3, :cond_2f

    .line 1775
    .line 1776
    check-cast p3, Ljava/lang/Boolean;

    .line 1777
    .line 1778
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1779
    .line 1780
    .line 1781
    move-result v1

    .line 1782
    :cond_2f
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setUseSharedProcessPool(Landroid/view/View;Z)V

    .line 1783
    .line 1784
    .line 1785
    return-void

    .line 1786
    :pswitch_39
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1787
    .line 1788
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1789
    .line 1790
    if-eqz p3, :cond_30

    .line 1791
    .line 1792
    check-cast p3, Ljava/lang/Boolean;

    .line 1793
    .line 1794
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1795
    .line 1796
    .line 1797
    move-result v1

    .line 1798
    :cond_30
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setAllowsLinkPreview(Landroid/view/View;Z)V

    .line 1799
    .line 1800
    .line 1801
    return-void

    .line 1802
    :pswitch_3a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1803
    .line 1804
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1805
    .line 1806
    if-eqz p3, :cond_31

    .line 1807
    .line 1808
    check-cast p3, Ljava/lang/Boolean;

    .line 1809
    .line 1810
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1811
    .line 1812
    .line 1813
    move-result v2

    .line 1814
    :cond_31
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setDomStorageEnabled(Landroid/view/View;Z)V

    .line 1815
    .line 1816
    .line 1817
    return-void

    .line 1818
    :pswitch_3b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1819
    .line 1820
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1821
    .line 1822
    if-eqz p3, :cond_32

    .line 1823
    .line 1824
    check-cast p3, Ljava/lang/Boolean;

    .line 1825
    .line 1826
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1827
    .line 1828
    .line 1829
    move-result v1

    .line 1830
    :cond_32
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setKeyboardDisplayRequiresUserAction(Landroid/view/View;Z)V

    .line 1831
    .line 1832
    .line 1833
    return-void

    .line 1834
    :pswitch_3c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1835
    .line 1836
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1837
    .line 1838
    if-eqz p3, :cond_33

    .line 1839
    .line 1840
    check-cast p3, Ljava/lang/Boolean;

    .line 1841
    .line 1842
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1843
    .line 1844
    .line 1845
    move-result v1

    .line 1846
    :cond_33
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setScrollEnabled(Landroid/view/View;Z)V

    .line 1847
    .line 1848
    .line 1849
    return-void

    .line 1850
    :pswitch_3d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1851
    .line 1852
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1853
    .line 1854
    if-eqz p3, :cond_34

    .line 1855
    .line 1856
    move-object v0, p3

    .line 1857
    check-cast v0, Ljava/lang/String;

    .line 1858
    .line 1859
    :cond_34
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setOverScrollMode(Landroid/view/View;Ljava/lang/String;)V

    .line 1860
    .line 1861
    .line 1862
    return-void

    .line 1863
    :pswitch_3e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1864
    .line 1865
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1866
    .line 1867
    if-eqz p3, :cond_35

    .line 1868
    .line 1869
    move-object v0, p3

    .line 1870
    check-cast v0, Ljava/lang/String;

    .line 1871
    .line 1872
    :cond_35
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setAllowingReadAccessToURL(Landroid/view/View;Ljava/lang/String;)V

    .line 1873
    .line 1874
    .line 1875
    return-void

    .line 1876
    :pswitch_3f
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1877
    .line 1878
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1879
    .line 1880
    if-eqz p3, :cond_36

    .line 1881
    .line 1882
    check-cast p3, Ljava/lang/Boolean;

    .line 1883
    .line 1884
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1885
    .line 1886
    .line 1887
    move-result v2

    .line 1888
    :cond_36
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setIncognito(Landroid/view/View;Z)V

    .line 1889
    .line 1890
    .line 1891
    return-void

    .line 1892
    :pswitch_40
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1893
    .line 1894
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1895
    .line 1896
    if-eqz p3, :cond_37

    .line 1897
    .line 1898
    check-cast p3, Ljava/lang/Boolean;

    .line 1899
    .line 1900
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1901
    .line 1902
    .line 1903
    move-result v2

    .line 1904
    :cond_37
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setRemoveIosKeyboardObserver(Landroid/view/View;Z)V

    .line 1905
    .line 1906
    .line 1907
    return-void

    .line 1908
    :pswitch_41
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1909
    .line 1910
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1911
    .line 1912
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 1913
    .line 1914
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setMenuItems(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 1915
    .line 1916
    .line 1917
    return-void

    .line 1918
    :pswitch_42
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1919
    .line 1920
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1921
    .line 1922
    check-cast p3, Lcom/facebook/react/bridge/ReadableArray;

    .line 1923
    .line 1924
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setDataDetectorTypes(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 1925
    .line 1926
    .line 1927
    return-void

    .line 1928
    :pswitch_43
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1929
    .line 1930
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1931
    .line 1932
    check-cast p3, Ljava/lang/String;

    .line 1933
    .line 1934
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setIndicatorStyle(Landroid/view/View;Ljava/lang/String;)V

    .line 1935
    .line 1936
    .line 1937
    return-void

    .line 1938
    :pswitch_44
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1939
    .line 1940
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1941
    .line 1942
    if-eqz p3, :cond_38

    .line 1943
    .line 1944
    check-cast p3, Ljava/lang/Boolean;

    .line 1945
    .line 1946
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1947
    .line 1948
    .line 1949
    move-result v2

    .line 1950
    :cond_38
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setMessagingEnabled(Landroid/view/View;Z)V

    .line 1951
    .line 1952
    .line 1953
    return-void

    .line 1954
    :pswitch_45
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1955
    .line 1956
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1957
    .line 1958
    if-eqz p3, :cond_39

    .line 1959
    .line 1960
    check-cast p3, Ljava/lang/Boolean;

    .line 1961
    .line 1962
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1963
    .line 1964
    .line 1965
    move-result v1

    .line 1966
    :cond_39
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setJavaScriptEnabled(Landroid/view/View;Z)V

    .line 1967
    .line 1968
    .line 1969
    return-void

    .line 1970
    :pswitch_46
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1971
    .line 1972
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1973
    .line 1974
    if-eqz p3, :cond_3a

    .line 1975
    .line 1976
    check-cast p3, Ljava/lang/Boolean;

    .line 1977
    .line 1978
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1979
    .line 1980
    .line 1981
    move-result v1

    .line 1982
    :cond_3a
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setDirectionalLockEnabled(Landroid/view/View;Z)V

    .line 1983
    .line 1984
    .line 1985
    return-void

    .line 1986
    :pswitch_47
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 1987
    .line 1988
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 1989
    .line 1990
    if-eqz p3, :cond_3b

    .line 1991
    .line 1992
    move-object v0, p3

    .line 1993
    check-cast v0, Ljava/lang/String;

    .line 1994
    .line 1995
    :cond_3b
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setInjectedJavaScriptBeforeContentLoaded(Landroid/view/View;Ljava/lang/String;)V

    .line 1996
    .line 1997
    .line 1998
    return-void

    .line 1999
    :pswitch_48
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 2000
    .line 2001
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 2002
    .line 2003
    if-eqz p3, :cond_3c

    .line 2004
    .line 2005
    check-cast p3, Ljava/lang/Boolean;

    .line 2006
    .line 2007
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 2008
    .line 2009
    .line 2010
    move-result v2

    .line 2011
    :cond_3c
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setPaymentRequestEnabled(Landroid/view/View;Z)V

    .line 2012
    .line 2013
    .line 2014
    return-void

    .line 2015
    :pswitch_49
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 2016
    .line 2017
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 2018
    .line 2019
    if-eqz p3, :cond_3d

    .line 2020
    .line 2021
    check-cast p3, Ljava/lang/Boolean;

    .line 2022
    .line 2023
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 2024
    .line 2025
    .line 2026
    move-result v1

    .line 2027
    :cond_3d
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setTextInteractionEnabled(Landroid/view/View;Z)V

    .line 2028
    .line 2029
    .line 2030
    return-void

    .line 2031
    :pswitch_4a
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 2032
    .line 2033
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 2034
    .line 2035
    if-eqz p3, :cond_3e

    .line 2036
    .line 2037
    check-cast p3, Ljava/lang/Boolean;

    .line 2038
    .line 2039
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 2040
    .line 2041
    .line 2042
    move-result v2

    .line 2043
    :cond_3e
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setSaveFormDataDisabled(Landroid/view/View;Z)V

    .line 2044
    .line 2045
    .line 2046
    return-void

    .line 2047
    :pswitch_4b
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 2048
    .line 2049
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 2050
    .line 2051
    if-eqz p3, :cond_3f

    .line 2052
    .line 2053
    check-cast p3, Ljava/lang/Boolean;

    .line 2054
    .line 2055
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 2056
    .line 2057
    .line 2058
    move-result v2

    .line 2059
    :cond_3f
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setAllowsProtectedMedia(Landroid/view/View;Z)V

    .line 2060
    .line 2061
    .line 2062
    return-void

    .line 2063
    :pswitch_4c
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 2064
    .line 2065
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 2066
    .line 2067
    if-eqz p3, :cond_40

    .line 2068
    .line 2069
    check-cast p3, Ljava/lang/Boolean;

    .line 2070
    .line 2071
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 2072
    .line 2073
    .line 2074
    move-result v2

    .line 2075
    :cond_40
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setAllowsPictureInPictureMediaPlayback(Landroid/view/View;Z)V

    .line 2076
    .line 2077
    .line 2078
    return-void

    .line 2079
    :pswitch_4d
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 2080
    .line 2081
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 2082
    .line 2083
    if-eqz p3, :cond_41

    .line 2084
    .line 2085
    check-cast p3, Ljava/lang/Boolean;

    .line 2086
    .line 2087
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 2088
    .line 2089
    .line 2090
    move-result v2

    .line 2091
    :cond_41
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setSharedCookiesEnabled(Landroid/view/View;Z)V

    .line 2092
    .line 2093
    .line 2094
    return-void

    .line 2095
    :pswitch_4e
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 2096
    .line 2097
    check-cast p0, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;

    .line 2098
    .line 2099
    if-eqz p3, :cond_42

    .line 2100
    .line 2101
    check-cast p3, Ljava/lang/Boolean;

    .line 2102
    .line 2103
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 2104
    .line 2105
    .line 2106
    move-result v2

    .line 2107
    :cond_42
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNCWebViewManagerInterface;->setAllowFileAccessFromFileURLs(Landroid/view/View;Z)V

    .line 2108
    .line 2109
    .line 2110
    return-void

    .line 2111
    :sswitch_data_0
    .sparse-switch
        -0x781574ed -> :sswitch_4e
        -0x6ddfea89 -> :sswitch_4d
        -0x6c93c106 -> :sswitch_4c
        -0x678c0640 -> :sswitch_4b
        -0x66d9f539 -> :sswitch_4a
        -0x662b5324 -> :sswitch_49
        -0x644b02a8 -> :sswitch_48
        -0x6223823e -> :sswitch_47
        -0x61e476b4 -> :sswitch_46
        -0x5fd28b0c -> :sswitch_45
        -0x5d1a4063 -> :sswitch_44
        -0x5d081f1e -> :sswitch_43
        -0x5cb83f37 -> :sswitch_42
        -0x5c369a5f -> :sswitch_41
        -0x563c311a -> :sswitch_40
        -0x54db4b54 -> :sswitch_3f
        -0x534a0abf -> :sswitch_3e
        -0x4ec079fc -> :sswitch_3d
        -0x449b944c -> :sswitch_3c
        -0x4492f196 -> :sswitch_3b
        -0x4458d9d8 -> :sswitch_3a
        -0x43dd523c -> :sswitch_39
        -0x3c249141 -> :sswitch_38
        -0x3bcf8160 -> :sswitch_37
        -0x36f6028a -> :sswitch_36
        -0x360fb140 -> :sswitch_35
        -0x2fb958e2 -> :sswitch_34
        -0x2bd69ff2 -> :sswitch_33
        -0x2b64a590 -> :sswitch_32
        -0x2b5440bb -> :sswitch_31
        -0x23c6ba25 -> :sswitch_30
        -0x2218c523 -> :sswitch_2f
        -0x210233bb -> :sswitch_2e
        -0x1df149eb -> :sswitch_2d
        -0x17350244 -> :sswitch_2c
        -0x16a962c5 -> :sswitch_2b
        -0x122e8f79 -> :sswitch_2a
        -0xd908e93 -> :sswitch_29
        -0xad6be37 -> :sswitch_28
        -0x7a5e62a -> :sswitch_27
        -0x79d3c03 -> :sswitch_26
        -0x6375767 -> :sswitch_25
        0x42f7a46 -> :sswitch_24
        0x430daeb -> :sswitch_23
        0x5d27586 -> :sswitch_22
        0x83bf978 -> :sswitch_21
        0xcd48b9d -> :sswitch_20
        0xd7ae4dd -> :sswitch_1f
        0x12900dfa -> :sswitch_1e
        0x15f50d5c -> :sswitch_1d
        0x17ad5d5f -> :sswitch_1c
        0x1a57a074 -> :sswitch_1b
        0x1c5cea8c -> :sswitch_1a
        0x1d98313c -> :sswitch_19
        0x2337f2cc -> :sswitch_18
        0x2d5b5ec1 -> :sswitch_17
        0x305c2024 -> :sswitch_16
        0x318750d2 -> :sswitch_15
        0x333d1b02 -> :sswitch_14
        0x4025a1ea -> :sswitch_13
        0x43d84229 -> :sswitch_12
        0x45c8eeb0 -> :sswitch_11
        0x463017ca -> :sswitch_10
        0x48b6e3a6 -> :sswitch_f
        0x4a299bf7 -> :sswitch_e
        0x4e103450 -> :sswitch_d
        0x5022225b -> :sswitch_c
        0x51037c4d -> :sswitch_b
        0x5a2c67ed -> :sswitch_a
        0x5acb1591 -> :sswitch_9
        0x69ca70ae -> :sswitch_8
        0x6c08f151 -> :sswitch_7
        0x6c176554 -> :sswitch_6
        0x6e497e7c -> :sswitch_5
        0x6f649a6c -> :sswitch_4
        0x7232cc88 -> :sswitch_3
        0x7ba883de -> :sswitch_2
        0x7ee6439f -> :sswitch_1
        0x7ff4e223 -> :sswitch_0
    .end sparse-switch

    .line 2112
    .line 2113
    .line 2114
    .line 2115
    .line 2116
    .line 2117
    .line 2118
    .line 2119
    .line 2120
    .line 2121
    .line 2122
    .line 2123
    .line 2124
    .line 2125
    .line 2126
    .line 2127
    .line 2128
    .line 2129
    .line 2130
    .line 2131
    .line 2132
    .line 2133
    .line 2134
    .line 2135
    .line 2136
    .line 2137
    .line 2138
    .line 2139
    .line 2140
    .line 2141
    .line 2142
    .line 2143
    .line 2144
    .line 2145
    .line 2146
    .line 2147
    .line 2148
    .line 2149
    .line 2150
    .line 2151
    .line 2152
    .line 2153
    .line 2154
    .line 2155
    .line 2156
    .line 2157
    .line 2158
    .line 2159
    .line 2160
    .line 2161
    .line 2162
    .line 2163
    .line 2164
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_4e
        :pswitch_4d
        :pswitch_4c
        :pswitch_4b
        :pswitch_4a
        :pswitch_49
        :pswitch_48
        :pswitch_47
        :pswitch_46
        :pswitch_45
        :pswitch_44
        :pswitch_43
        :pswitch_42
        :pswitch_41
        :pswitch_40
        :pswitch_3f
        :pswitch_3e
        :pswitch_3d
        :pswitch_3c
        :pswitch_3b
        :pswitch_3a
        :pswitch_39
        :pswitch_38
        :pswitch_37
        :pswitch_36
        :pswitch_35
        :pswitch_34
        :pswitch_33
        :pswitch_32
        :pswitch_31
        :pswitch_30
        :pswitch_2f
        :pswitch_2e
        :pswitch_2d
        :pswitch_2c
        :pswitch_2b
        :pswitch_2a
        :pswitch_29
        :pswitch_28
        :pswitch_27
        :pswitch_26
        :pswitch_25
        :pswitch_24
        :pswitch_23
        :pswitch_22
        :pswitch_21
        :pswitch_20
        :pswitch_1f
        :pswitch_1e
        :pswitch_1d
        :pswitch_1c
        :pswitch_1b
        :pswitch_1a
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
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
