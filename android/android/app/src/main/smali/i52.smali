.class public abstract Li52;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:Landroid/util/Size;

.field public final b:Landroid/widget/FrameLayout;

.field public final c:Ld52;

.field public d:Z


# direct methods
.method public constructor <init>(Landroid/widget/FrameLayout;Ld52;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-boolean v0, p0, Li52;->d:Z

    .line 6
    .line 7
    iput-object p1, p0, Li52;->b:Landroid/widget/FrameLayout;

    .line 8
    .line 9
    iput-object p2, p0, Li52;->c:Ld52;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public abstract a()Landroid/view/View;
.end method

.method public abstract b()Landroid/graphics/Bitmap;
.end method

.method public c()V
    .locals 0

    .line 1
    return-void
.end method

.method public d()V
    .locals 0

    .line 1
    return-void
.end method

.method public abstract e(Lct2;Lu80;)V
.end method

.method public final f()V
    .locals 8

    .line 1
    invoke-virtual {p0}, Li52;->a()Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_7

    .line 6
    .line 7
    iget-boolean v1, p0, Li52;->d:Z

    .line 8
    .line 9
    if-eqz v1, :cond_7

    .line 10
    .line 11
    new-instance v1, Landroid/util/Size;

    .line 12
    .line 13
    iget-object v2, p0, Li52;->b:Landroid/widget/FrameLayout;

    .line 14
    .line 15
    invoke-virtual {v2}, Landroid/view/View;->getWidth()I

    .line 16
    .line 17
    .line 18
    move-result v3

    .line 19
    invoke-virtual {v2}, Landroid/view/View;->getHeight()I

    .line 20
    .line 21
    .line 22
    move-result v4

    .line 23
    invoke-direct {v1, v3, v4}, Landroid/util/Size;-><init>(II)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {v2}, Landroid/view/View;->getLayoutDirection()I

    .line 27
    .line 28
    .line 29
    move-result v2

    .line 30
    iget-object p0, p0, Li52;->c:Ld52;

    .line 31
    .line 32
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    invoke-virtual {v1}, Landroid/util/Size;->getHeight()I

    .line 36
    .line 37
    .line 38
    move-result v3

    .line 39
    const-string v4, "PreviewTransform"

    .line 40
    .line 41
    if-eqz v3, :cond_6

    .line 42
    .line 43
    invoke-virtual {v1}, Landroid/util/Size;->getWidth()I

    .line 44
    .line 45
    .line 46
    move-result v3

    .line 47
    if-eqz v3, :cond_6

    .line 48
    .line 49
    invoke-virtual {p0}, Ld52;->f()Z

    .line 50
    .line 51
    .line 52
    move-result v3

    .line 53
    if-eqz v3, :cond_7

    .line 54
    .line 55
    instance-of v3, v0, Landroid/view/TextureView;

    .line 56
    .line 57
    if-eqz v3, :cond_0

    .line 58
    .line 59
    move-object v3, v0

    .line 60
    check-cast v3, Landroid/view/TextureView;

    .line 61
    .line 62
    invoke-virtual {p0}, Ld52;->d()Landroid/graphics/Matrix;

    .line 63
    .line 64
    .line 65
    move-result-object v4

    .line 66
    invoke-virtual {v3, v4}, Landroid/view/TextureView;->setTransform(Landroid/graphics/Matrix;)V

    .line 67
    .line 68
    .line 69
    goto :goto_2

    .line 70
    :cond_0
    invoke-virtual {v0}, Landroid/view/View;->getDisplay()Landroid/view/Display;

    .line 71
    .line 72
    .line 73
    move-result-object v3

    .line 74
    iget-boolean v5, p0, Ld52;->g:Z

    .line 75
    .line 76
    const/4 v6, 0x0

    .line 77
    const/4 v7, 0x1

    .line 78
    if-eqz v5, :cond_1

    .line 79
    .line 80
    if-eqz v3, :cond_1

    .line 81
    .line 82
    invoke-virtual {v3}, Landroid/view/Display;->getRotation()I

    .line 83
    .line 84
    .line 85
    move-result v3

    .line 86
    iget v5, p0, Ld52;->e:I

    .line 87
    .line 88
    if-eq v3, v5, :cond_1

    .line 89
    .line 90
    move v3, v7

    .line 91
    goto :goto_0

    .line 92
    :cond_1
    move v3, v6

    .line 93
    :goto_0
    iget-boolean v5, p0, Ld52;->g:Z

    .line 94
    .line 95
    if-nez v5, :cond_3

    .line 96
    .line 97
    if-nez v5, :cond_2

    .line 98
    .line 99
    iget v5, p0, Ld52;->c:I

    .line 100
    .line 101
    goto :goto_1

    .line 102
    :cond_2
    iget v5, p0, Ld52;->e:I

    .line 103
    .line 104
    invoke-static {v5}, Lnx3;->b(I)I

    .line 105
    .line 106
    .line 107
    move-result v5

    .line 108
    neg-int v5, v5

    .line 109
    :goto_1
    if-eqz v5, :cond_3

    .line 110
    .line 111
    move v6, v7

    .line 112
    :cond_3
    if-nez v3, :cond_4

    .line 113
    .line 114
    if-eqz v6, :cond_5

    .line 115
    .line 116
    :cond_4
    const-string v3, "Custom rotation not supported with SurfaceView/PERFORMANCE mode."

    .line 117
    .line 118
    invoke-static {v4, v3}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 119
    .line 120
    .line 121
    :cond_5
    :goto_2
    invoke-virtual {p0, v2, v1}, Ld52;->e(ILandroid/util/Size;)Landroid/graphics/RectF;

    .line 122
    .line 123
    .line 124
    move-result-object v1

    .line 125
    const/4 v2, 0x0

    .line 126
    invoke-virtual {v0, v2}, Landroid/view/View;->setPivotX(F)V

    .line 127
    .line 128
    .line 129
    invoke-virtual {v0, v2}, Landroid/view/View;->setPivotY(F)V

    .line 130
    .line 131
    .line 132
    invoke-virtual {v1}, Landroid/graphics/RectF;->width()F

    .line 133
    .line 134
    .line 135
    move-result v2

    .line 136
    iget-object v3, p0, Ld52;->a:Landroid/util/Size;

    .line 137
    .line 138
    invoke-virtual {v3}, Landroid/util/Size;->getWidth()I

    .line 139
    .line 140
    .line 141
    move-result v3

    .line 142
    int-to-float v3, v3

    .line 143
    div-float/2addr v2, v3

    .line 144
    invoke-virtual {v0, v2}, Landroid/view/View;->setScaleX(F)V

    .line 145
    .line 146
    .line 147
    invoke-virtual {v1}, Landroid/graphics/RectF;->height()F

    .line 148
    .line 149
    .line 150
    move-result v2

    .line 151
    iget-object p0, p0, Ld52;->a:Landroid/util/Size;

    .line 152
    .line 153
    invoke-virtual {p0}, Landroid/util/Size;->getHeight()I

    .line 154
    .line 155
    .line 156
    move-result p0

    .line 157
    int-to-float p0, p0

    .line 158
    div-float/2addr v2, p0

    .line 159
    invoke-virtual {v0, v2}, Landroid/view/View;->setScaleY(F)V

    .line 160
    .line 161
    .line 162
    iget p0, v1, Landroid/graphics/RectF;->left:F

    .line 163
    .line 164
    invoke-virtual {v0}, Landroid/view/View;->getLeft()I

    .line 165
    .line 166
    .line 167
    move-result v2

    .line 168
    int-to-float v2, v2

    .line 169
    sub-float/2addr p0, v2

    .line 170
    invoke-virtual {v0, p0}, Landroid/view/View;->setTranslationX(F)V

    .line 171
    .line 172
    .line 173
    iget p0, v1, Landroid/graphics/RectF;->top:F

    .line 174
    .line 175
    invoke-virtual {v0}, Landroid/view/View;->getTop()I

    .line 176
    .line 177
    .line 178
    move-result v1

    .line 179
    int-to-float v1, v1

    .line 180
    sub-float/2addr p0, v1

    .line 181
    invoke-virtual {v0, p0}, Landroid/view/View;->setTranslationY(F)V

    .line 182
    .line 183
    .line 184
    return-void

    .line 185
    :cond_6
    new-instance p0, Ljava/lang/StringBuilder;

    .line 186
    .line 187
    const-string v0, "Transform not applied due to PreviewView size: "

    .line 188
    .line 189
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 190
    .line 191
    .line 192
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 193
    .line 194
    .line 195
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 196
    .line 197
    .line 198
    move-result-object p0

    .line 199
    invoke-static {v4, p0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 200
    .line 201
    .line 202
    :cond_7
    return-void
.end method

.method public g()Lom1;
    .locals 0

    .line 1
    sget-object p0, Lud1;->Y:Lud1;

    .line 2
    .line 3
    return-object p0
.end method
