.class public final Lj63;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:I

.field public final b:Ljava/lang/Class;

.field public final c:B

.field public final d:B

.field public final synthetic e:B


# direct methods
.method public constructor <init>(ILjava/lang/Class;IIB)V
    .locals 0

    .line 1
    iput-byte p5, p0, Lj63;->e:B

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    iput p1, p0, Lj63;->a:I

    .line 7
    .line 8
    iput-object p2, p0, Lj63;->b:Ljava/lang/Class;

    .line 9
    .line 10
    iput-byte p3, p0, Lj63;->d:B

    .line 11
    .line 12
    iput-byte p4, p0, Lj63;->c:B

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final a(Landroid/view/View;Ljava/lang/Object;)V
    .locals 5

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    iget-byte v1, p0, Lj63;->e:B

    .line 4
    .line 5
    iget-byte v2, p0, Lj63;->c:B

    .line 6
    .line 7
    if-lt v0, v2, :cond_0

    .line 8
    .line 9
    packed-switch v1, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p2, Ljava/lang/Boolean;

    .line 13
    .line 14
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    invoke-static {p1, p0}, Lp63;->d(Landroid/view/View;Z)V

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :pswitch_0
    check-cast p2, Ljava/lang/CharSequence;

    .line 23
    .line 24
    invoke-static {p1, p2}, Lr63;->c(Landroid/view/View;Ljava/lang/CharSequence;)V

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :pswitch_1
    check-cast p2, Ljava/lang/CharSequence;

    .line 29
    .line 30
    invoke-static {p1, p2}, Lp63;->e(Landroid/view/View;Ljava/lang/CharSequence;)V

    .line 31
    .line 32
    .line 33
    goto :goto_0

    .line 34
    :pswitch_2
    check-cast p2, Ljava/lang/Boolean;

    .line 35
    .line 36
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    invoke-static {p1, p0}, Lp63;->f(Landroid/view/View;Z)V

    .line 41
    .line 42
    .line 43
    :goto_0
    return-void

    .line 44
    :cond_0
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 45
    .line 46
    iget v3, p0, Lj63;->a:I

    .line 47
    .line 48
    if-lt v0, v2, :cond_1

    .line 49
    .line 50
    packed-switch v1, :pswitch_data_1

    .line 51
    .line 52
    .line 53
    invoke-static {p1}, Lp63;->b(Landroid/view/View;)Z

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    goto :goto_1

    .line 62
    :pswitch_3
    invoke-static {p1}, Lr63;->b(Landroid/view/View;)Ljava/lang/CharSequence;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    goto :goto_1

    .line 67
    :pswitch_4
    invoke-static {p1}, Lp63;->a(Landroid/view/View;)Ljava/lang/CharSequence;

    .line 68
    .line 69
    .line 70
    move-result-object v0

    .line 71
    goto :goto_1

    .line 72
    :pswitch_5
    invoke-static {p1}, Lp63;->c(Landroid/view/View;)Z

    .line 73
    .line 74
    .line 75
    move-result v0

    .line 76
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 77
    .line 78
    .line 79
    move-result-object v0

    .line 80
    goto :goto_1

    .line 81
    :cond_1
    invoke-virtual {p1, v3}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object v0

    .line 85
    iget-object v2, p0, Lj63;->b:Ljava/lang/Class;

    .line 86
    .line 87
    invoke-virtual {v2, v0}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 88
    .line 89
    .line 90
    move-result v2

    .line 91
    if-nez v2, :cond_2

    .line 92
    .line 93
    const/4 v0, 0x0

    .line 94
    :cond_2
    :goto_1
    const/4 v2, 0x0

    .line 95
    const/4 v4, 0x1

    .line 96
    packed-switch v1, :pswitch_data_2

    .line 97
    .line 98
    .line 99
    check-cast v0, Ljava/lang/Boolean;

    .line 100
    .line 101
    move-object v1, p2

    .line 102
    check-cast v1, Ljava/lang/Boolean;

    .line 103
    .line 104
    if-eqz v0, :cond_3

    .line 105
    .line 106
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 107
    .line 108
    .line 109
    move-result v0

    .line 110
    if-eqz v0, :cond_3

    .line 111
    .line 112
    move v0, v4

    .line 113
    goto :goto_2

    .line 114
    :cond_3
    move v0, v2

    .line 115
    :goto_2
    if-eqz v1, :cond_4

    .line 116
    .line 117
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 118
    .line 119
    .line 120
    move-result v1

    .line 121
    if-eqz v1, :cond_4

    .line 122
    .line 123
    move v1, v4

    .line 124
    goto :goto_3

    .line 125
    :cond_4
    move v1, v2

    .line 126
    :goto_3
    if-ne v0, v1, :cond_7

    .line 127
    .line 128
    goto :goto_7

    .line 129
    :pswitch_6
    check-cast v0, Ljava/lang/CharSequence;

    .line 130
    .line 131
    move-object v1, p2

    .line 132
    check-cast v1, Ljava/lang/CharSequence;

    .line 133
    .line 134
    invoke-static {v0, v1}, Landroid/text/TextUtils;->equals(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Z

    .line 135
    .line 136
    .line 137
    move-result v0

    .line 138
    :goto_4
    xor-int/lit8 v2, v0, 0x1

    .line 139
    .line 140
    goto :goto_8

    .line 141
    :pswitch_7
    check-cast v0, Ljava/lang/CharSequence;

    .line 142
    .line 143
    move-object v1, p2

    .line 144
    check-cast v1, Ljava/lang/CharSequence;

    .line 145
    .line 146
    invoke-static {v0, v1}, Landroid/text/TextUtils;->equals(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Z

    .line 147
    .line 148
    .line 149
    move-result v0

    .line 150
    goto :goto_4

    .line 151
    :pswitch_8
    check-cast v0, Ljava/lang/Boolean;

    .line 152
    .line 153
    move-object v1, p2

    .line 154
    check-cast v1, Ljava/lang/Boolean;

    .line 155
    .line 156
    if-eqz v0, :cond_5

    .line 157
    .line 158
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 159
    .line 160
    .line 161
    move-result v0

    .line 162
    if-eqz v0, :cond_5

    .line 163
    .line 164
    move v0, v4

    .line 165
    goto :goto_5

    .line 166
    :cond_5
    move v0, v2

    .line 167
    :goto_5
    if-eqz v1, :cond_6

    .line 168
    .line 169
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 170
    .line 171
    .line 172
    move-result v1

    .line 173
    if-eqz v1, :cond_6

    .line 174
    .line 175
    move v1, v4

    .line 176
    goto :goto_6

    .line 177
    :cond_6
    move v1, v2

    .line 178
    :goto_6
    if-ne v0, v1, :cond_7

    .line 179
    .line 180
    :goto_7
    move v2, v4

    .line 181
    :cond_7
    xor-int/2addr v2, v4

    .line 182
    :goto_8
    if-eqz v2, :cond_9

    .line 183
    .line 184
    invoke-static {p1}, Lu63;->f(Landroid/view/View;)Lt0;

    .line 185
    .line 186
    .line 187
    move-result-object v0

    .line 188
    if-nez v0, :cond_8

    .line 189
    .line 190
    new-instance v0, Lt0;

    .line 191
    .line 192
    invoke-direct {v0}, Lt0;-><init>()V

    .line 193
    .line 194
    .line 195
    :cond_8
    invoke-static {p1, v0}, Lu63;->m(Landroid/view/View;Lt0;)V

    .line 196
    .line 197
    .line 198
    invoke-virtual {p1, v3, p2}, Landroid/view/View;->setTag(ILjava/lang/Object;)V

    .line 199
    .line 200
    .line 201
    iget-byte p0, p0, Lj63;->d:B

    .line 202
    .line 203
    invoke-static {p1, p0}, Lu63;->i(Landroid/view/View;I)V

    .line 204
    .line 205
    .line 206
    :cond_9
    return-void

    .line 207
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch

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
    :pswitch_data_1
    .packed-switch 0x0
        :pswitch_5
        :pswitch_4
        :pswitch_3
    .end packed-switch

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
    :pswitch_data_2
    .packed-switch 0x0
        :pswitch_8
        :pswitch_7
        :pswitch_6
    .end packed-switch
.end method
