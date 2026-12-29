.class public Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface<",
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
    goto :goto_0

    .line 13
    :sswitch_0
    const-string v0, "stdDeviationY"

    .line 14
    .line 15
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    const/16 v1, 0x8

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :sswitch_1
    const-string v0, "stdDeviationX"

    .line 25
    .line 26
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    if-eqz v0, :cond_0

    .line 31
    .line 32
    const/4 v1, 0x7

    .line 33
    goto :goto_0

    .line 34
    :sswitch_2
    const-string v0, "edgeMode"

    .line 35
    .line 36
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    if-eqz v0, :cond_0

    .line 41
    .line 42
    const/4 v1, 0x6

    .line 43
    goto :goto_0

    .line 44
    :sswitch_3
    const-string v0, "width"

    .line 45
    .line 46
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    if-eqz v0, :cond_0

    .line 51
    .line 52
    const/4 v1, 0x5

    .line 53
    goto :goto_0

    .line 54
    :sswitch_4
    const-string v0, "in1"

    .line 55
    .line 56
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    move-result v0

    .line 60
    if-eqz v0, :cond_0

    .line 61
    .line 62
    const/4 v1, 0x4

    .line 63
    goto :goto_0

    .line 64
    :sswitch_5
    const-string v0, "y"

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
    const/4 v1, 0x3

    .line 73
    goto :goto_0

    .line 74
    :sswitch_6
    const-string v0, "x"

    .line 75
    .line 76
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    move-result v0

    .line 80
    if-eqz v0, :cond_0

    .line 81
    .line 82
    const/4 v1, 0x2

    .line 83
    goto :goto_0

    .line 84
    :sswitch_7
    const-string v0, "result"

    .line 85
    .line 86
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 87
    .line 88
    .line 89
    move-result v0

    .line 90
    if-eqz v0, :cond_0

    .line 91
    .line 92
    const/4 v1, 0x1

    .line 93
    goto :goto_0

    .line 94
    :sswitch_8
    const-string v0, "height"

    .line 95
    .line 96
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 97
    .line 98
    .line 99
    move-result v0

    .line 100
    if-eqz v0, :cond_0

    .line 101
    .line 102
    const/4 v1, 0x0

    .line 103
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 104
    const/4 v2, 0x0

    .line 105
    packed-switch v1, :pswitch_data_0

    .line 106
    .line 107
    .line 108
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 109
    .line 110
    .line 111
    return-void

    .line 112
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 113
    .line 114
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;

    .line 115
    .line 116
    if-eqz p3, :cond_1

    .line 117
    .line 118
    check-cast p3, Ljava/lang/Double;

    .line 119
    .line 120
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 121
    .line 122
    .line 123
    move-result v2

    .line 124
    :cond_1
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;->setStdDeviationY(Landroid/view/View;F)V

    .line 125
    .line 126
    .line 127
    return-void

    .line 128
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 129
    .line 130
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;

    .line 131
    .line 132
    if-eqz p3, :cond_2

    .line 133
    .line 134
    check-cast p3, Ljava/lang/Double;

    .line 135
    .line 136
    invoke-virtual {p3}, Ljava/lang/Double;->floatValue()F

    .line 137
    .line 138
    .line 139
    move-result v2

    .line 140
    :cond_2
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;->setStdDeviationX(Landroid/view/View;F)V

    .line 141
    .line 142
    .line 143
    return-void

    .line 144
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 145
    .line 146
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;

    .line 147
    .line 148
    check-cast p3, Ljava/lang/String;

    .line 149
    .line 150
    invoke-interface {p0, p1, p3}, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;->setEdgeMode(Landroid/view/View;Ljava/lang/String;)V

    .line 151
    .line 152
    .line 153
    return-void

    .line 154
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 155
    .line 156
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;

    .line 157
    .line 158
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 159
    .line 160
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 161
    .line 162
    .line 163
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;->setWidth(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 164
    .line 165
    .line 166
    return-void

    .line 167
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 168
    .line 169
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;

    .line 170
    .line 171
    if-eqz p3, :cond_3

    .line 172
    .line 173
    move-object v0, p3

    .line 174
    check-cast v0, Ljava/lang/String;

    .line 175
    .line 176
    :cond_3
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;->setIn1(Landroid/view/View;Ljava/lang/String;)V

    .line 177
    .line 178
    .line 179
    return-void

    .line 180
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 181
    .line 182
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;

    .line 183
    .line 184
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 185
    .line 186
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 187
    .line 188
    .line 189
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;->setY(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 190
    .line 191
    .line 192
    return-void

    .line 193
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 194
    .line 195
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;

    .line 196
    .line 197
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 198
    .line 199
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 200
    .line 201
    .line 202
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;->setX(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 203
    .line 204
    .line 205
    return-void

    .line 206
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 207
    .line 208
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;

    .line 209
    .line 210
    if-eqz p3, :cond_4

    .line 211
    .line 212
    move-object v0, p3

    .line 213
    check-cast v0, Ljava/lang/String;

    .line 214
    .line 215
    :cond_4
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;->setResult(Landroid/view/View;Ljava/lang/String;)V

    .line 216
    .line 217
    .line 218
    return-void

    .line 219
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 220
    .line 221
    check-cast p0, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;

    .line 222
    .line 223
    new-instance p2, Lcom/facebook/react/bridge/DynamicFromObject;

    .line 224
    .line 225
    invoke-direct {p2, p3}, Lcom/facebook/react/bridge/DynamicFromObject;-><init>(Ljava/lang/Object;)V

    .line 226
    .line 227
    .line 228
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/RNSVGFeGaussianBlurManagerInterface;->setHeight(Landroid/view/View;Lcom/facebook/react/bridge/Dynamic;)V

    .line 229
    .line 230
    .line 231
    return-void

    .line 232
    nop

    .line 233
    :sswitch_data_0
    .sparse-switch
        -0x48c76ed9 -> :sswitch_8
        -0x37b237e3 -> :sswitch_7
        0x78 -> :sswitch_6
        0x79 -> :sswitch_5
        0x197ac -> :sswitch_4
        0x6be2dc6 -> :sswitch_3
        0x5b3cf500 -> :sswitch_2
        0x6d85a67a -> :sswitch_1
        0x6d85a67b -> :sswitch_0
    .end sparse-switch

    .line 234
    .line 235
    .line 236
    .line 237
    .line 238
    .line 239
    .line 240
    .line 241
    .line 242
    .line 243
    .line 244
    .line 245
    .line 246
    .line 247
    .line 248
    .line 249
    .line 250
    .line 251
    .line 252
    .line 253
    .line 254
    .line 255
    .line 256
    .line 257
    .line 258
    .line 259
    .line 260
    .line 261
    .line 262
    .line 263
    .line 264
    .line 265
    .line 266
    .line 267
    .line 268
    .line 269
    .line 270
    .line 271
    :pswitch_data_0
    .packed-switch 0x0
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
