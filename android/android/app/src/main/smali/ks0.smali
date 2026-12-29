.class public final Lks0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lnx1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Landroidx/fragment/app/i;


# direct methods
.method public synthetic constructor <init>(Landroidx/fragment/app/i;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lks0;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lks0;->X:Landroidx/fragment/app/i;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final i(Ljava/lang/Object;)V
    .locals 12

    .line 1
    iget-byte v0, p0, Lks0;->W:B

    .line 2
    .line 3
    const-wide/16 v1, 0x7d0

    .line 4
    .line 5
    const/4 v3, 0x3

    .line 6
    iget-object v4, p0, Lks0;->X:Landroidx/fragment/app/i;

    .line 7
    .line 8
    packed-switch v0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    check-cast p1, Ljl1;

    .line 12
    .line 13
    if-eqz p1, :cond_2

    .line 14
    .line 15
    invoke-static {v4}, Landroidx/fragment/app/i;->access$200(Landroidx/fragment/app/i;)Z

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    if-eqz p1, :cond_2

    .line 20
    .line 21
    invoke-virtual {v4}, Landroidx/fragment/app/Fragment;->requireView()Landroid/view/View;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    if-nez v0, :cond_1

    .line 30
    .line 31
    invoke-static {v4}, Landroidx/fragment/app/i;->access$000(Landroidx/fragment/app/i;)Landroid/app/Dialog;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    if-eqz v0, :cond_2

    .line 36
    .line 37
    invoke-static {v3}, Landroidx/fragment/app/x;->K(I)Z

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    if-eqz v0, :cond_0

    .line 42
    .line 43
    new-instance v0, Ljava/lang/StringBuilder;

    .line 44
    .line 45
    const-string v1, "DialogFragment "

    .line 46
    .line 47
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string p0, " setting the content view on "

    .line 54
    .line 55
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-static {v4}, Landroidx/fragment/app/i;->access$000(Landroidx/fragment/app/i;)Landroid/app/Dialog;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    const-string v0, "FragmentManager"

    .line 70
    .line 71
    invoke-static {v0, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 72
    .line 73
    .line 74
    :cond_0
    invoke-static {v4}, Landroidx/fragment/app/i;->access$000(Landroidx/fragment/app/i;)Landroid/app/Dialog;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    invoke-virtual {p0, p1}, Landroid/app/Dialog;->setContentView(Landroid/view/View;)V

    .line 79
    .line 80
    .line 81
    goto :goto_0

    .line 82
    :cond_1
    const-string p0, "DialogFragment can not be attached to a container view"

    .line 83
    .line 84
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    :cond_2
    :goto_0
    return-void

    .line 88
    :pswitch_0
    check-cast p1, Ljava/lang/CharSequence;

    .line 89
    .line 90
    check-cast v4, Lns0;

    .line 91
    .line 92
    iget-object p0, v4, Lns0;->W:Landroid/os/Handler;

    .line 93
    .line 94
    iget-object v0, v4, Lns0;->X:Ln4;

    .line 95
    .line 96
    invoke-virtual {p0, v0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 97
    .line 98
    .line 99
    iget-object v3, v4, Lns0;->c0:Landroid/widget/TextView;

    .line 100
    .line 101
    if-eqz v3, :cond_3

    .line 102
    .line 103
    invoke-virtual {v3, p1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 104
    .line 105
    .line 106
    :cond_3
    invoke-virtual {p0, v0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 107
    .line 108
    .line 109
    return-void

    .line 110
    :pswitch_1
    check-cast p1, Ljava/lang/Integer;

    .line 111
    .line 112
    check-cast v4, Lns0;

    .line 113
    .line 114
    iget-object p0, v4, Lns0;->W:Landroid/os/Handler;

    .line 115
    .line 116
    iget-object v0, v4, Lns0;->X:Ln4;

    .line 117
    .line 118
    invoke-virtual {p0, v0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 119
    .line 120
    .line 121
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 122
    .line 123
    .line 124
    move-result v5

    .line 125
    iget-object v6, v4, Lns0;->b0:Landroid/widget/ImageView;

    .line 126
    .line 127
    const/4 v7, 0x2

    .line 128
    if-eqz v6, :cond_e

    .line 129
    .line 130
    iget-object v6, v4, Lns0;->Y:Lyi;

    .line 131
    .line 132
    iget v6, v6, Lyi;->y:I

    .line 133
    .line 134
    invoke-virtual {v4}, Landroidx/fragment/app/Fragment;->getContext()Landroid/content/Context;

    .line 135
    .line 136
    .line 137
    move-result-object v8

    .line 138
    const/4 v9, 0x1

    .line 139
    const/4 v10, 0x0

    .line 140
    if-nez v8, :cond_4

    .line 141
    .line 142
    const-string v3, "FingerprintFragment"

    .line 143
    .line 144
    const-string v8, "Unable to get asset. Context is null."

    .line 145
    .line 146
    invoke-static {v3, v8}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 147
    .line 148
    .line 149
    goto :goto_2

    .line 150
    :cond_4
    const v11, 0x7f080073

    .line 151
    .line 152
    .line 153
    if-nez v6, :cond_5

    .line 154
    .line 155
    if-eq v5, v9, :cond_8

    .line 156
    .line 157
    :cond_5
    if-ne v6, v9, :cond_6

    .line 158
    .line 159
    if-ne v5, v7, :cond_6

    .line 160
    .line 161
    const v11, 0x7f080072

    .line 162
    .line 163
    .line 164
    goto :goto_1

    .line 165
    :cond_6
    if-ne v6, v7, :cond_7

    .line 166
    .line 167
    if-eq v5, v9, :cond_8

    .line 168
    .line 169
    :cond_7
    if-ne v6, v9, :cond_9

    .line 170
    .line 171
    if-ne v5, v3, :cond_9

    .line 172
    .line 173
    :cond_8
    :goto_1
    invoke-virtual {v8, v11}, Landroid/content/Context;->getDrawable(I)Landroid/graphics/drawable/Drawable;

    .line 174
    .line 175
    .line 176
    move-result-object v10

    .line 177
    :cond_9
    :goto_2
    if-eqz v10, :cond_e

    .line 178
    .line 179
    iget-object v3, v4, Lns0;->b0:Landroid/widget/ImageView;

    .line 180
    .line 181
    invoke-virtual {v3, v10}, Landroid/widget/ImageView;->setImageDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 182
    .line 183
    .line 184
    if-nez v6, :cond_a

    .line 185
    .line 186
    if-eq v5, v9, :cond_d

    .line 187
    .line 188
    :cond_a
    if-ne v6, v9, :cond_b

    .line 189
    .line 190
    if-eq v5, v7, :cond_c

    .line 191
    .line 192
    :cond_b
    if-ne v6, v7, :cond_d

    .line 193
    .line 194
    if-ne v5, v9, :cond_d

    .line 195
    .line 196
    :cond_c
    invoke-static {v10}, Lls0;->a(Landroid/graphics/drawable/Drawable;)V

    .line 197
    .line 198
    .line 199
    :cond_d
    iget-object v3, v4, Lns0;->Y:Lyi;

    .line 200
    .line 201
    iput v5, v3, Lyi;->y:I

    .line 202
    .line 203
    :cond_e
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 204
    .line 205
    .line 206
    move-result p1

    .line 207
    iget-object v3, v4, Lns0;->c0:Landroid/widget/TextView;

    .line 208
    .line 209
    if-eqz v3, :cond_10

    .line 210
    .line 211
    if-ne p1, v7, :cond_f

    .line 212
    .line 213
    iget p1, v4, Lns0;->Z:I

    .line 214
    .line 215
    goto :goto_3

    .line 216
    :cond_f
    iget p1, v4, Lns0;->a0:I

    .line 217
    .line 218
    :goto_3
    invoke-virtual {v3, p1}, Landroid/widget/TextView;->setTextColor(I)V

    .line 219
    .line 220
    .line 221
    :cond_10
    invoke-virtual {p0, v0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 222
    .line 223
    .line 224
    return-void

    .line 225
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
