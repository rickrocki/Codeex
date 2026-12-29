.class public Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerDelegate;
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
        "Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface<",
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
    .locals 4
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
    goto :goto_0

    .line 15
    :sswitch_0
    const-string v0, "styleAttr"

    .line 16
    .line 17
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-eqz v0, :cond_0

    .line 22
    .line 23
    const/4 v3, 0x6

    .line 24
    goto :goto_0

    .line 25
    :sswitch_1
    const-string v0, "animating"

    .line 26
    .line 27
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    if-eqz v0, :cond_0

    .line 32
    .line 33
    const/4 v3, 0x5

    .line 34
    goto :goto_0

    .line 35
    :sswitch_2
    const-string v0, "indeterminate"

    .line 36
    .line 37
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    if-eqz v0, :cond_0

    .line 42
    .line 43
    const/4 v3, 0x4

    .line 44
    goto :goto_0

    .line 45
    :sswitch_3
    const-string v0, "color"

    .line 46
    .line 47
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    move-result v0

    .line 51
    if-eqz v0, :cond_0

    .line 52
    .line 53
    const/4 v3, 0x3

    .line 54
    goto :goto_0

    .line 55
    :sswitch_4
    const-string v0, "typeAttr"

    .line 56
    .line 57
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    move-result v0

    .line 61
    if-eqz v0, :cond_0

    .line 62
    .line 63
    const/4 v3, 0x2

    .line 64
    goto :goto_0

    .line 65
    :sswitch_5
    const-string v0, "testID"

    .line 66
    .line 67
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 68
    .line 69
    .line 70
    move-result v0

    .line 71
    if-eqz v0, :cond_0

    .line 72
    .line 73
    move v3, v1

    .line 74
    goto :goto_0

    .line 75
    :sswitch_6
    const-string v0, "progress"

    .line 76
    .line 77
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    move-result v0

    .line 81
    if-eqz v0, :cond_0

    .line 82
    .line 83
    move v3, v2

    .line 84
    :cond_0
    :goto_0
    const/4 v0, 0x0

    .line 85
    packed-switch v3, :pswitch_data_0

    .line 86
    .line 87
    .line 88
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->setProperty(Landroid/view/View;Ljava/lang/String;Ljava/lang/Object;)V

    .line 89
    .line 90
    .line 91
    return-void

    .line 92
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 93
    .line 94
    check-cast p0, Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface;

    .line 95
    .line 96
    if-eqz p3, :cond_1

    .line 97
    .line 98
    move-object v0, p3

    .line 99
    check-cast v0, Ljava/lang/String;

    .line 100
    .line 101
    :cond_1
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface;->setStyleAttr(Landroid/view/View;Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    return-void

    .line 105
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 106
    .line 107
    check-cast p0, Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface;

    .line 108
    .line 109
    if-eqz p3, :cond_2

    .line 110
    .line 111
    check-cast p3, Ljava/lang/Boolean;

    .line 112
    .line 113
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 114
    .line 115
    .line 116
    move-result v1

    .line 117
    :cond_2
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface;->setAnimating(Landroid/view/View;Z)V

    .line 118
    .line 119
    .line 120
    return-void

    .line 121
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 122
    .line 123
    check-cast p0, Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface;

    .line 124
    .line 125
    if-eqz p3, :cond_3

    .line 126
    .line 127
    check-cast p3, Ljava/lang/Boolean;

    .line 128
    .line 129
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 130
    .line 131
    .line 132
    move-result v2

    .line 133
    :cond_3
    invoke-interface {p0, p1, v2}, Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface;->setIndeterminate(Landroid/view/View;Z)V

    .line 134
    .line 135
    .line 136
    return-void

    .line 137
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 138
    .line 139
    check-cast p0, Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface;

    .line 140
    .line 141
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 142
    .line 143
    .line 144
    move-result-object p2

    .line 145
    invoke-static {p3, p2}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 146
    .line 147
    .line 148
    move-result-object p2

    .line 149
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface;->setColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 150
    .line 151
    .line 152
    return-void

    .line 153
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 154
    .line 155
    check-cast p0, Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface;

    .line 156
    .line 157
    if-eqz p3, :cond_4

    .line 158
    .line 159
    move-object v0, p3

    .line 160
    check-cast v0, Ljava/lang/String;

    .line 161
    .line 162
    :cond_4
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface;->setTypeAttr(Landroid/view/View;Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    return-void

    .line 166
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 167
    .line 168
    check-cast p0, Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface;

    .line 169
    .line 170
    if-nez p3, :cond_5

    .line 171
    .line 172
    const-string p2, ""

    .line 173
    .line 174
    goto :goto_1

    .line 175
    :cond_5
    move-object p2, p3

    .line 176
    check-cast p2, Ljava/lang/String;

    .line 177
    .line 178
    :goto_1
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface;->setTestID(Landroid/view/View;Ljava/lang/String;)V

    .line 179
    .line 180
    .line 181
    return-void

    .line 182
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/BaseViewManagerDelegate;->mViewManager:Lcom/facebook/react/uimanager/BaseViewManager;

    .line 183
    .line 184
    check-cast p0, Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface;

    .line 185
    .line 186
    if-nez p3, :cond_6

    .line 187
    .line 188
    const-wide/16 p2, 0x0

    .line 189
    .line 190
    goto :goto_2

    .line 191
    :cond_6
    check-cast p3, Ljava/lang/Double;

    .line 192
    .line 193
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 194
    .line 195
    .line 196
    move-result-wide p2

    .line 197
    :goto_2
    invoke-interface {p0, p1, p2, p3}, Lcom/facebook/react/viewmanagers/AndroidProgressBarManagerInterface;->setProgress(Landroid/view/View;D)V

    .line 198
    .line 199
    .line 200
    return-void

    .line 201
    :sswitch_data_0
    .sparse-switch
        -0x3bab3dd3 -> :sswitch_6
        -0x34488ed3 -> :sswitch_5
        -0x28584fb5 -> :sswitch_4
        0x5a72f63 -> :sswitch_3
        0x25bcecbb -> :sswitch_2
        0x42ab1b5e -> :sswitch_1
        0x6b922b42 -> :sswitch_0
    .end sparse-switch

    .line 202
    .line 203
    .line 204
    .line 205
    .line 206
    .line 207
    .line 208
    .line 209
    .line 210
    .line 211
    .line 212
    .line 213
    .line 214
    .line 215
    .line 216
    .line 217
    .line 218
    .line 219
    .line 220
    .line 221
    .line 222
    .line 223
    .line 224
    .line 225
    .line 226
    .line 227
    .line 228
    .line 229
    .line 230
    .line 231
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
