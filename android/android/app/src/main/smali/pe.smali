.class public final Lpe;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lko0;
.implements Lkl0;
.implements Ll2;
.implements Lb43;
.implements Ljavax/inject/Provider;
.implements Lbu3;


# static fields
.field public static a0:I


# instance fields
.field public W:Ljava/lang/Object;

.field public X:Ljava/lang/Object;

.field public Y:Ljava/lang/Object;

.field public Z:Ljava/lang/Object;


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 210
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 211
    new-instance v0, Lya;

    const/4 v1, 0x0

    .line 212
    invoke-direct {v0, v1}, Lsm2;-><init>(I)V

    .line 213
    iput-object v0, p0, Lpe;->W:Ljava/lang/Object;

    .line 214
    new-instance v0, Landroid/util/SparseArray;

    invoke-direct {v0}, Landroid/util/SparseArray;-><init>()V

    iput-object v0, p0, Lpe;->X:Ljava/lang/Object;

    .line 215
    new-instance v0, Lio1;

    invoke-direct {v0}, Lio1;-><init>()V

    iput-object v0, p0, Lpe;->Y:Ljava/lang/Object;

    .line 216
    new-instance v0, Lya;

    .line 217
    invoke-direct {v0, v1}, Lsm2;-><init>(I)V

    .line 218
    iput-object v0, p0, Lpe;->Z:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Landroid/graphics/Typeface;Lis1;)V
    .locals 7

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lpe;->Z:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p2, p0, Lpe;->W:Ljava/lang/Object;

    .line 7
    .line 8
    new-instance p1, Ljs1;

    .line 9
    .line 10
    const/16 v0, 0x400

    .line 11
    .line 12
    invoke-direct {p1, v0}, Ljs1;-><init>(I)V

    .line 13
    .line 14
    .line 15
    iput-object p1, p0, Lpe;->Y:Ljava/lang/Object;

    .line 16
    .line 17
    const/4 p1, 0x6

    .line 18
    invoke-virtual {p2, p1}, Lwo1;->b(I)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    const/4 v1, 0x0

    .line 23
    if-eqz v0, :cond_0

    .line 24
    .line 25
    iget v2, p2, Lwo1;->W:I

    .line 26
    .line 27
    add-int/2addr v0, v2

    .line 28
    iget-object v2, p2, Lwo1;->Z:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast v2, Ljava/nio/ByteBuffer;

    .line 31
    .line 32
    invoke-virtual {v2, v0}, Ljava/nio/ByteBuffer;->getInt(I)I

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    add-int/2addr v2, v0

    .line 37
    iget-object v0, p2, Lwo1;->Z:Ljava/lang/Object;

    .line 38
    .line 39
    check-cast v0, Ljava/nio/ByteBuffer;

    .line 40
    .line 41
    invoke-virtual {v0, v2}, Ljava/nio/ByteBuffer;->getInt(I)I

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    goto :goto_0

    .line 46
    :cond_0
    move v0, v1

    .line 47
    :goto_0
    const/4 v2, 0x1

    .line 48
    shl-int/2addr v0, v2

    .line 49
    new-array v0, v0, [C

    .line 50
    .line 51
    iput-object v0, p0, Lpe;->X:Ljava/lang/Object;

    .line 52
    .line 53
    invoke-virtual {p2, p1}, Lwo1;->b(I)I

    .line 54
    .line 55
    .line 56
    move-result p1

    .line 57
    if-eqz p1, :cond_1

    .line 58
    .line 59
    iget v0, p2, Lwo1;->W:I

    .line 60
    .line 61
    add-int/2addr p1, v0

    .line 62
    iget-object v0, p2, Lwo1;->Z:Ljava/lang/Object;

    .line 63
    .line 64
    check-cast v0, Ljava/nio/ByteBuffer;

    .line 65
    .line 66
    invoke-virtual {v0, p1}, Ljava/nio/ByteBuffer;->getInt(I)I

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    add-int/2addr v0, p1

    .line 71
    iget-object p1, p2, Lwo1;->Z:Ljava/lang/Object;

    .line 72
    .line 73
    check-cast p1, Ljava/nio/ByteBuffer;

    .line 74
    .line 75
    invoke-virtual {p1, v0}, Ljava/nio/ByteBuffer;->getInt(I)I

    .line 76
    .line 77
    .line 78
    move-result p1

    .line 79
    goto :goto_1

    .line 80
    :cond_1
    move p1, v1

    .line 81
    :goto_1
    move p2, v1

    .line 82
    :goto_2
    if-ge p2, p1, :cond_6

    .line 83
    .line 84
    new-instance v0, Lk03;

    .line 85
    .line 86
    invoke-direct {v0, p0, p2}, Lk03;-><init>(Lpe;I)V

    .line 87
    .line 88
    .line 89
    invoke-virtual {v0}, Lk03;->b()Lhs1;

    .line 90
    .line 91
    .line 92
    move-result-object v3

    .line 93
    const/4 v4, 0x4

    .line 94
    invoke-virtual {v3, v4}, Lwo1;->b(I)I

    .line 95
    .line 96
    .line 97
    move-result v4

    .line 98
    if-eqz v4, :cond_2

    .line 99
    .line 100
    iget-object v5, v3, Lwo1;->Z:Ljava/lang/Object;

    .line 101
    .line 102
    check-cast v5, Ljava/nio/ByteBuffer;

    .line 103
    .line 104
    iget v3, v3, Lwo1;->W:I

    .line 105
    .line 106
    add-int/2addr v4, v3

    .line 107
    invoke-virtual {v5, v4}, Ljava/nio/ByteBuffer;->getInt(I)I

    .line 108
    .line 109
    .line 110
    move-result v3

    .line 111
    goto :goto_3

    .line 112
    :cond_2
    move v3, v1

    .line 113
    :goto_3
    iget-object v4, p0, Lpe;->X:Ljava/lang/Object;

    .line 114
    .line 115
    check-cast v4, [C

    .line 116
    .line 117
    shl-int/lit8 v5, p2, 0x1

    .line 118
    .line 119
    invoke-static {v3, v4, v5}, Ljava/lang/Character;->toChars(I[CI)I

    .line 120
    .line 121
    .line 122
    invoke-virtual {v0}, Lk03;->b()Lhs1;

    .line 123
    .line 124
    .line 125
    move-result-object v3

    .line 126
    const/16 v4, 0x10

    .line 127
    .line 128
    invoke-virtual {v3, v4}, Lwo1;->b(I)I

    .line 129
    .line 130
    .line 131
    move-result v5

    .line 132
    if-eqz v5, :cond_3

    .line 133
    .line 134
    iget v6, v3, Lwo1;->W:I

    .line 135
    .line 136
    add-int/2addr v5, v6

    .line 137
    iget-object v6, v3, Lwo1;->Z:Ljava/lang/Object;

    .line 138
    .line 139
    check-cast v6, Ljava/nio/ByteBuffer;

    .line 140
    .line 141
    invoke-virtual {v6, v5}, Ljava/nio/ByteBuffer;->getInt(I)I

    .line 142
    .line 143
    .line 144
    move-result v6

    .line 145
    add-int/2addr v6, v5

    .line 146
    iget-object v3, v3, Lwo1;->Z:Ljava/lang/Object;

    .line 147
    .line 148
    check-cast v3, Ljava/nio/ByteBuffer;

    .line 149
    .line 150
    invoke-virtual {v3, v6}, Ljava/nio/ByteBuffer;->getInt(I)I

    .line 151
    .line 152
    .line 153
    move-result v3

    .line 154
    goto :goto_4

    .line 155
    :cond_3
    move v3, v1

    .line 156
    :goto_4
    if-lez v3, :cond_4

    .line 157
    .line 158
    move v3, v2

    .line 159
    goto :goto_5

    .line 160
    :cond_4
    move v3, v1

    .line 161
    :goto_5
    const-string v5, "invalid metadata codepoint length"

    .line 162
    .line 163
    invoke-static {v5, v3}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 164
    .line 165
    .line 166
    iget-object v3, p0, Lpe;->Y:Ljava/lang/Object;

    .line 167
    .line 168
    check-cast v3, Ljs1;

    .line 169
    .line 170
    invoke-virtual {v0}, Lk03;->b()Lhs1;

    .line 171
    .line 172
    .line 173
    move-result-object v5

    .line 174
    invoke-virtual {v5, v4}, Lwo1;->b(I)I

    .line 175
    .line 176
    .line 177
    move-result v4

    .line 178
    if-eqz v4, :cond_5

    .line 179
    .line 180
    iget v6, v5, Lwo1;->W:I

    .line 181
    .line 182
    add-int/2addr v4, v6

    .line 183
    iget-object v6, v5, Lwo1;->Z:Ljava/lang/Object;

    .line 184
    .line 185
    check-cast v6, Ljava/nio/ByteBuffer;

    .line 186
    .line 187
    invoke-virtual {v6, v4}, Ljava/nio/ByteBuffer;->getInt(I)I

    .line 188
    .line 189
    .line 190
    move-result v6

    .line 191
    add-int/2addr v6, v4

    .line 192
    iget-object v4, v5, Lwo1;->Z:Ljava/lang/Object;

    .line 193
    .line 194
    check-cast v4, Ljava/nio/ByteBuffer;

    .line 195
    .line 196
    invoke-virtual {v4, v6}, Ljava/nio/ByteBuffer;->getInt(I)I

    .line 197
    .line 198
    .line 199
    move-result v4

    .line 200
    goto :goto_6

    .line 201
    :cond_5
    move v4, v1

    .line 202
    :goto_6
    sub-int/2addr v4, v2

    .line 203
    invoke-virtual {v3, v0, v1, v4}, Ljs1;->a(Lk03;II)V

    .line 204
    .line 205
    .line 206
    add-int/lit8 p2, p2, 0x1

    .line 207
    .line 208
    goto :goto_2

    .line 209
    :cond_6
    return-void
.end method

.method public constructor <init>(Lgt;Lvc0;Ljava/lang/String;)V
    .locals 0

    .line 225
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 226
    iput-object p1, p0, Lpe;->Y:Ljava/lang/Object;

    .line 227
    iput-object p2, p0, Lpe;->X:Ljava/lang/Object;

    .line 228
    iput-object p3, p0, Lpe;->W:Ljava/lang/Object;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V
    .locals 0

    .line 224
    iput-object p1, p0, Lpe;->W:Ljava/lang/Object;

    iput-object p2, p0, Lpe;->X:Ljava/lang/Object;

    iput-object p3, p0, Lpe;->Y:Ljava/lang/Object;

    iput-object p4, p0, Lpe;->Z:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Lwu;Lvr;Lmw;Ltk2;)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 219
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 220
    iput-object p1, p0, Lpe;->W:Ljava/lang/Object;

    .line 221
    iput-object p2, p0, Lpe;->X:Ljava/lang/Object;

    .line 222
    iput-object p3, p0, Lpe;->Y:Ljava/lang/Object;

    .line 223
    iput-object p4, p0, Lpe;->Z:Ljava/lang/Object;

    return-void
.end method


# virtual methods
.method public final a(Landroid/os/IBinder;)Ljava/lang/Object;
    .locals 7

    .line 1
    iget-object v0, p0, Lpe;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroid/accounts/Account;

    .line 4
    .line 5
    iget-object v1, p0, Lpe;->W:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Ljava/lang/String;

    .line 8
    .line 9
    iget-object v2, p0, Lpe;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v2, Landroid/os/Bundle;

    .line 12
    .line 13
    iget-object p0, p0, Lpe;->Z:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast p0, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 16
    .line 17
    sget v3, Ltl3;->e:I

    .line 18
    .line 19
    const/4 v3, 0x0

    .line 20
    if-nez p1, :cond_0

    .line 21
    .line 22
    move-object v5, v3

    .line 23
    goto :goto_0

    .line 24
    :cond_0
    const-string v4, "com.google.android.auth.IAuthManagerService"

    .line 25
    .line 26
    invoke-interface {p1, v4}, Landroid/os/IBinder;->queryLocalInterface(Ljava/lang/String;)Landroid/os/IInterface;

    .line 27
    .line 28
    .line 29
    move-result-object v5

    .line 30
    instance-of v6, v5, Lcn3;

    .line 31
    .line 32
    if-eqz v6, :cond_1

    .line 33
    .line 34
    check-cast v5, Lcn3;

    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_1
    new-instance v5, Lek3;

    .line 38
    .line 39
    const/4 v6, 0x2

    .line 40
    invoke-direct {v5, p1, v4, v6}, Lmd3;-><init>(Landroid/os/IBinder;Ljava/lang/String;B)V

    .line 41
    .line 42
    .line 43
    :goto_0
    check-cast v5, Lek3;

    .line 44
    .line 45
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    invoke-static {}, Landroid/os/Parcel;->obtain()Landroid/os/Parcel;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    iget-object v4, v5, Lmd3;->f:Ljava/lang/String;

    .line 53
    .line 54
    invoke-virtual {p1, v4}, Landroid/os/Parcel;->writeInterfaceToken(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    invoke-static {p1, v0}, Lni3;->b(Landroid/os/Parcel;Landroid/os/Parcelable;)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {p1, v1}, Landroid/os/Parcel;->writeString(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    invoke-static {p1, v2}, Lni3;->b(Landroid/os/Parcel;Landroid/os/Parcelable;)V

    .line 64
    .line 65
    .line 66
    const/4 v0, 0x5

    .line 67
    invoke-virtual {v5, v0, p1}, Lmd3;->g(ILandroid/os/Parcel;)Landroid/os/Parcel;

    .line 68
    .line 69
    .line 70
    move-result-object p1

    .line 71
    sget-object v0, Landroid/os/Bundle;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 72
    .line 73
    invoke-static {p1, v0}, Lni3;->a(Landroid/os/Parcel;Landroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 74
    .line 75
    .line 76
    move-result-object v0

    .line 77
    check-cast v0, Landroid/os/Bundle;

    .line 78
    .line 79
    invoke-virtual {p1}, Landroid/os/Parcel;->recycle()V

    .line 80
    .line 81
    .line 82
    if-eqz v0, :cond_2

    .line 83
    .line 84
    invoke-static {p0, v0}, Lf11;->b(Lcom/facebook/react/bridge/ReactApplicationContext;Landroid/os/Bundle;)Lcom/google/android/gms/auth/TokenData;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    return-object p0

    .line 89
    :cond_2
    const-string p0, "Service call returned null"

    .line 90
    .line 91
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 92
    .line 93
    .line 94
    return-object v3
.end method

.method public final b(Lm2;Landroid/view/MenuItem;)Z
    .locals 2

    .line 1
    iget-object v0, p0, Lpe;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroid/view/ActionMode$Callback;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Lpe;->m(Lm2;)Llr2;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    new-instance v1, Lhr1;

    .line 10
    .line 11
    iget-object p0, p0, Lpe;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Landroid/content/Context;

    .line 14
    .line 15
    check-cast p2, Lqr2;

    .line 16
    .line 17
    invoke-direct {v1, p0, p2}, Lhr1;-><init>(Landroid/content/Context;Lqr2;)V

    .line 18
    .line 19
    .line 20
    invoke-interface {v0, p1, v1}, Landroid/view/ActionMode$Callback;->onActionItemClicked(Landroid/view/ActionMode;Landroid/view/MenuItem;)Z

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    return p0
.end method

.method public final c(Lpo;Lq60;)Ljava/lang/Object;
    .locals 7

    .line 1
    iget-object v0, p0, Lpe;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lxt2;

    .line 4
    .line 5
    instance-of v1, p2, Lc43;

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    move-object v1, p2

    .line 10
    check-cast v1, Lc43;

    .line 11
    .line 12
    iget v2, v1, Lc43;->Y:I

    .line 13
    .line 14
    const/high16 v3, -0x80000000

    .line 15
    .line 16
    and-int v4, v2, v3

    .line 17
    .line 18
    if-eqz v4, :cond_0

    .line 19
    .line 20
    sub-int/2addr v2, v3

    .line 21
    iput v2, v1, Lc43;->Y:I

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    new-instance v1, Lc43;

    .line 25
    .line 26
    check-cast p2, Ls60;

    .line 27
    .line 28
    invoke-direct {v1, p0, p2}, Lc43;-><init>(Lpe;Ls60;)V

    .line 29
    .line 30
    .line 31
    :goto_0
    iget-object p2, v1, Lc43;->W:Ljava/lang/Object;

    .line 32
    .line 33
    iget v2, v1, Lc43;->Y:I

    .line 34
    .line 35
    const/4 v3, 0x0

    .line 36
    const-string v4, "CXCP"

    .line 37
    .line 38
    const/4 v5, 0x1

    .line 39
    if-eqz v2, :cond_2

    .line 40
    .line 41
    if-ne v2, v5, :cond_1

    .line 42
    .line 43
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    goto :goto_1

    .line 47
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 48
    .line 49
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-object v3

    .line 53
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    move-result-object p2

    .line 60
    check-cast p2, Ljava/lang/Boolean;

    .line 61
    .line 62
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 63
    .line 64
    .line 65
    move-result p2

    .line 66
    new-instance v2, Ljava/lang/StringBuilder;

    .line 67
    .line 68
    const-string v6, "shouldUseTorchAsFlash: hasUwCameraUnderexposedFlashCaptureQuirk = "

    .line 69
    .line 70
    invoke-direct {v2, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    invoke-virtual {v2, p2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object p2

    .line 80
    invoke-static {v4, p2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 81
    .line 82
    .line 83
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object p2

    .line 87
    check-cast p2, Ljava/lang/Boolean;

    .line 88
    .line 89
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 90
    .line 91
    .line 92
    move-result p2

    .line 93
    if-nez p2, :cond_3

    .line 94
    .line 95
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 96
    .line 97
    return-object p0

    .line 98
    :cond_3
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 99
    .line 100
    const/16 v0, 0x1d

    .line 101
    .line 102
    if-ge p2, v0, :cond_4

    .line 103
    .line 104
    const-string p0, "shouldUseTorchAsFlash: API level is too low to know if it\'s ultra wide camera, defaulting to workaround for safety."

    .line 105
    .line 106
    invoke-static {v4, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 107
    .line 108
    .line 109
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 110
    .line 111
    return-object p0

    .line 112
    :cond_4
    iput v5, v1, Lc43;->Y:I

    .line 113
    .line 114
    invoke-virtual {p1, v1}, Lpo;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 115
    .line 116
    .line 117
    move-result-object p2

    .line 118
    sget-object p1, Lq70;->W:Lq70;

    .line 119
    .line 120
    if-ne p2, p1, :cond_5

    .line 121
    .line 122
    return-object p1

    .line 123
    :cond_5
    :goto_1
    check-cast p2, Ln5;

    .line 124
    .line 125
    if-nez p2, :cond_6

    .line 126
    .line 127
    const-string p0, "shouldUseTorchAsFlash: frameMetadata is null, defaulting to workaround for safety."

    .line 128
    .line 129
    invoke-static {v4, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 130
    .line 131
    .line 132
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 133
    .line 134
    return-object p0

    .line 135
    :cond_6
    invoke-static {}, Lu0;->d()Landroid/hardware/camera2/CaptureResult$Key;

    .line 136
    .line 137
    .line 138
    move-result-object p1

    .line 139
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 140
    .line 141
    .line 142
    iget-object p2, p2, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 143
    .line 144
    invoke-virtual {p2, p1}, Landroid/hardware/camera2/CaptureResult;->get(Landroid/hardware/camera2/CaptureResult$Key;)Ljava/lang/Object;

    .line 145
    .line 146
    .line 147
    move-result-object p1

    .line 148
    check-cast p1, Ljava/lang/String;

    .line 149
    .line 150
    if-nez p1, :cond_7

    .line 151
    .line 152
    const-string p0, "isUltraWideCamera: could not get active physical camera ID to identify if it\'s ultra wide camera."

    .line 153
    .line 154
    invoke-static {v4, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 155
    .line 156
    .line 157
    goto :goto_3

    .line 158
    :cond_7
    iget-object p2, p0, Lpe;->X:Ljava/lang/Object;

    .line 159
    .line 160
    check-cast p2, Las;

    .line 161
    .line 162
    invoke-static {p1}, Lws;->a(Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    invoke-virtual {p2, p1}, Las;->b(Ljava/lang/String;)Lot;

    .line 166
    .line 167
    .line 168
    move-result-object p2

    .line 169
    iget-object p0, p0, Lpe;->Y:Ljava/lang/Object;

    .line 170
    .line 171
    check-cast p0, Lzf1;

    .line 172
    .line 173
    invoke-virtual {p0, p2}, Lzf1;->a(Lot;)Ljava/lang/Float;

    .line 174
    .line 175
    .line 176
    move-result-object p0

    .line 177
    if-eqz p0, :cond_9

    .line 178
    .line 179
    invoke-virtual {p0}, Ljava/lang/Float;->floatValue()F

    .line 180
    .line 181
    .line 182
    move-result p0

    .line 183
    new-instance p2, Ljava/lang/StringBuilder;

    .line 184
    .line 185
    const-string v0, "isUltraWideCamera: cameraId = "

    .line 186
    .line 187
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 188
    .line 189
    .line 190
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 191
    .line 192
    .line 193
    const-string p1, ", intrinsicZoomRatio = "

    .line 194
    .line 195
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 196
    .line 197
    .line 198
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 199
    .line 200
    .line 201
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 202
    .line 203
    .line 204
    move-result-object p1

    .line 205
    invoke-static {v4, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 206
    .line 207
    .line 208
    const/high16 p1, 0x3f800000    # 1.0f

    .line 209
    .line 210
    cmpg-float p0, p0, p1

    .line 211
    .line 212
    if-gez p0, :cond_8

    .line 213
    .line 214
    move p0, v5

    .line 215
    goto :goto_2

    .line 216
    :cond_8
    const/4 p0, 0x0

    .line 217
    :goto_2
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 218
    .line 219
    .line 220
    move-result-object v3

    .line 221
    goto :goto_3

    .line 222
    :cond_9
    const-string p0, "isUltraWideCamera: could not calculate intrinsic zoom ratio."

    .line 223
    .line 224
    invoke-static {v4, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 225
    .line 226
    .line 227
    :goto_3
    if-eqz v3, :cond_a

    .line 228
    .line 229
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 230
    .line 231
    .line 232
    move-result v5

    .line 233
    :cond_a
    invoke-static {v5}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 234
    .line 235
    .line 236
    move-result-object p0

    .line 237
    return-object p0
.end method

.method public final d()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lpe;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lxt2;

    .line 4
    .line 5
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Ljava/lang/Boolean;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    xor-int/lit8 p0, p0, 0x1

    .line 16
    .line 17
    return p0
.end method

.method public final e(Lm2;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lpe;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroid/view/ActionMode$Callback;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Lpe;->m(Lm2;)Llr2;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-interface {v0, p0}, Landroid/view/ActionMode$Callback;->onDestroyActionMode(Landroid/view/ActionMode;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final f(Lm2;Lwq1;)Z
    .locals 3

    .line 1
    iget-object v0, p0, Lpe;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroid/view/ActionMode$Callback;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Lpe;->m(Lm2;)Llr2;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    iget-object v1, p0, Lpe;->Z:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v1, Lsm2;

    .line 12
    .line 13
    invoke-virtual {v1, p2}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    check-cast v2, Landroid/view/Menu;

    .line 18
    .line 19
    if-nez v2, :cond_0

    .line 20
    .line 21
    new-instance v2, Lur1;

    .line 22
    .line 23
    iget-object p0, p0, Lpe;->X:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast p0, Landroid/content/Context;

    .line 26
    .line 27
    invoke-direct {v2, p0, p2}, Lur1;-><init>(Landroid/content/Context;Lwq1;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v1, p2, v2}, Lsm2;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    :cond_0
    invoke-interface {v0, p1, v2}, Landroid/view/ActionMode$Callback;->onCreateActionMode(Landroid/view/ActionMode;Landroid/view/Menu;)Z

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    return p0
.end method

.method public final g([Landroid/util/Size;I)[Landroid/util/Size;
    .locals 29

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p2

    .line 4
    .line 5
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    new-instance v2, Ljava/util/ArrayList;

    .line 9
    .line 10
    new-instance v3, Lna;

    .line 11
    .line 12
    const/4 v4, 0x0

    .line 13
    move-object/from16 v5, p1

    .line 14
    .line 15
    invoke-direct {v3, v5, v4}, Lna;-><init>([Ljava/lang/Object;Z)V

    .line 16
    .line 17
    .line 18
    invoke-direct {v2, v3}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 19
    .line 20
    .line 21
    iget-object v3, v0, Lpe;->Y:Ljava/lang/Object;

    .line 22
    .line 23
    check-cast v3, Landroidx/camera/camera2/compat/quirk/ExtraSupportedOutputSizeQuirk;

    .line 24
    .line 25
    const/16 v5, 0x2d0

    .line 26
    .line 27
    const/16 v6, 0x438

    .line 28
    .line 29
    const/16 v7, 0x5a0

    .line 30
    .line 31
    const/16 v8, 0x22

    .line 32
    .line 33
    if-eqz v3, :cond_2

    .line 34
    .line 35
    if-ne v1, v8, :cond_1

    .line 36
    .line 37
    sget-object v3, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 38
    .line 39
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    const-string v9, "Motorola"

    .line 43
    .line 44
    invoke-virtual {v3, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 45
    .line 46
    .line 47
    move-result v3

    .line 48
    if-nez v3, :cond_0

    .line 49
    .line 50
    sget-object v3, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 51
    .line 52
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    invoke-virtual {v3, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 56
    .line 57
    .line 58
    move-result v3

    .line 59
    if-eqz v3, :cond_1

    .line 60
    .line 61
    :cond_0
    const-string v3, "moto e5 play"

    .line 62
    .line 63
    sget-object v9, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 64
    .line 65
    invoke-virtual {v3, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 66
    .line 67
    .line 68
    move-result v3

    .line 69
    if-eqz v3, :cond_1

    .line 70
    .line 71
    new-instance v3, Landroid/util/Size;

    .line 72
    .line 73
    invoke-direct {v3, v7, v6}, Landroid/util/Size;-><init>(II)V

    .line 74
    .line 75
    .line 76
    new-instance v9, Landroid/util/Size;

    .line 77
    .line 78
    const/16 v10, 0x3c0

    .line 79
    .line 80
    invoke-direct {v9, v10, v5}, Landroid/util/Size;-><init>(II)V

    .line 81
    .line 82
    .line 83
    filled-new-array {v3, v9}, [Landroid/util/Size;

    .line 84
    .line 85
    .line 86
    move-result-object v3

    .line 87
    goto :goto_0

    .line 88
    :cond_1
    new-array v3, v4, [Landroid/util/Size;

    .line 89
    .line 90
    :goto_0
    array-length v9, v3

    .line 91
    if-eqz v9, :cond_2

    .line 92
    .line 93
    invoke-static {v2, v3}, Lv20;->p(Ljava/util/ArrayList;[Ljava/lang/Object;)V

    .line 94
    .line 95
    .line 96
    :cond_2
    iget-object v3, v0, Lpe;->W:Ljava/lang/Object;

    .line 97
    .line 98
    check-cast v3, Lot;

    .line 99
    .line 100
    if-eqz v3, :cond_14

    .line 101
    .line 102
    iget-object v9, v0, Lpe;->X:Ljava/lang/Object;

    .line 103
    .line 104
    check-cast v9, Landroidx/camera/camera2/compat/quirk/ExcludedSupportedSizesQuirk;

    .line 105
    .line 106
    if-eqz v9, :cond_14

    .line 107
    .line 108
    check-cast v3, Lio;

    .line 109
    .line 110
    iget-object v3, v3, Lio;->W:Ljava/lang/String;

    .line 111
    .line 112
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 113
    .line 114
    .line 115
    invoke-static {}, Lk04;->c()Z

    .line 116
    .line 117
    .line 118
    move-result v9

    .line 119
    const/16 v10, 0xc30

    .line 120
    .line 121
    const/16 v11, 0x1040

    .line 122
    .line 123
    const/16 v12, 0xbb8

    .line 124
    .line 125
    const/16 v13, 0xfa0

    .line 126
    .line 127
    const/16 v14, 0x100

    .line 128
    .line 129
    const-string v15, "0"

    .line 130
    .line 131
    sget-object v16, Lvk0;->W:Lvk0;

    .line 132
    .line 133
    if-eqz v9, :cond_4

    .line 134
    .line 135
    invoke-virtual {v3, v15}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 136
    .line 137
    .line 138
    move-result v3

    .line 139
    if-eqz v3, :cond_3

    .line 140
    .line 141
    if-ne v1, v14, :cond_3

    .line 142
    .line 143
    new-instance v3, Landroid/util/Size;

    .line 144
    .line 145
    invoke-direct {v3, v11, v10}, Landroid/util/Size;-><init>(II)V

    .line 146
    .line 147
    .line 148
    new-instance v5, Landroid/util/Size;

    .line 149
    .line 150
    invoke-direct {v5, v13, v12}, Landroid/util/Size;-><init>(II)V

    .line 151
    .line 152
    .line 153
    filled-new-array {v3, v5}, [Landroid/util/Size;

    .line 154
    .line 155
    .line 156
    move-result-object v3

    .line 157
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 158
    .line 159
    .line 160
    move-result-object v16

    .line 161
    :cond_3
    :goto_1
    move-object/from16 v3, v16

    .line 162
    .line 163
    goto/16 :goto_2

    .line 164
    .line 165
    :cond_4
    invoke-static {}, Lk04;->d()Z

    .line 166
    .line 167
    .line 168
    move-result v9

    .line 169
    if-eqz v9, :cond_5

    .line 170
    .line 171
    invoke-virtual {v3, v15}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 172
    .line 173
    .line 174
    move-result v3

    .line 175
    if-eqz v3, :cond_3

    .line 176
    .line 177
    if-ne v1, v14, :cond_3

    .line 178
    .line 179
    new-instance v3, Landroid/util/Size;

    .line 180
    .line 181
    invoke-direct {v3, v11, v10}, Landroid/util/Size;-><init>(II)V

    .line 182
    .line 183
    .line 184
    new-instance v5, Landroid/util/Size;

    .line 185
    .line 186
    invoke-direct {v5, v13, v12}, Landroid/util/Size;-><init>(II)V

    .line 187
    .line 188
    .line 189
    filled-new-array {v3, v5}, [Landroid/util/Size;

    .line 190
    .line 191
    .line 192
    move-result-object v3

    .line 193
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 194
    .line 195
    .line 196
    move-result-object v16

    .line 197
    goto :goto_1

    .line 198
    :cond_5
    invoke-static {}, Lk04;->a()Z

    .line 199
    .line 200
    .line 201
    move-result v9

    .line 202
    const/16 v10, 0x23

    .line 203
    .line 204
    if-eqz v9, :cond_7

    .line 205
    .line 206
    invoke-virtual {v3, v15}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 207
    .line 208
    .line 209
    move-result v3

    .line 210
    if-eqz v3, :cond_3

    .line 211
    .line 212
    if-eq v1, v8, :cond_6

    .line 213
    .line 214
    if-ne v1, v10, :cond_3

    .line 215
    .line 216
    :cond_6
    new-instance v3, Landroid/util/Size;

    .line 217
    .line 218
    invoke-direct {v3, v5, v5}, Landroid/util/Size;-><init>(II)V

    .line 219
    .line 220
    .line 221
    new-instance v5, Landroid/util/Size;

    .line 222
    .line 223
    const/16 v6, 0x190

    .line 224
    .line 225
    invoke-direct {v5, v6, v6}, Landroid/util/Size;-><init>(II)V

    .line 226
    .line 227
    .line 228
    filled-new-array {v3, v5}, [Landroid/util/Size;

    .line 229
    .line 230
    .line 231
    move-result-object v3

    .line 232
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 233
    .line 234
    .line 235
    move-result-object v16

    .line 236
    goto :goto_1

    .line 237
    :cond_7
    invoke-static {}, Lk04;->h()Z

    .line 238
    .line 239
    .line 240
    move-result v9

    .line 241
    const/16 v5, 0xc10

    .line 242
    .line 243
    const/16 v12, 0x1020

    .line 244
    .line 245
    const/16 v13, 0x72c

    .line 246
    .line 247
    const/16 v11, 0x912

    .line 248
    .line 249
    const-string v6, "1"

    .line 250
    .line 251
    const/16 v7, 0xcc0

    .line 252
    .line 253
    const/16 v4, 0x990

    .line 254
    .line 255
    const/16 v14, 0x780

    .line 256
    .line 257
    if-eqz v9, :cond_b

    .line 258
    .line 259
    invoke-virtual {v3, v15}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 260
    .line 261
    .line 262
    move-result v9

    .line 263
    if-eqz v9, :cond_9

    .line 264
    .line 265
    if-eq v1, v8, :cond_8

    .line 266
    .line 267
    if-ne v1, v10, :cond_3

    .line 268
    .line 269
    new-instance v3, Landroid/util/Size;

    .line 270
    .line 271
    invoke-direct {v3, v12, v11}, Landroid/util/Size;-><init>(II)V

    .line 272
    .line 273
    .line 274
    new-instance v6, Landroid/util/Size;

    .line 275
    .line 276
    invoke-direct {v6, v5, v5}, Landroid/util/Size;-><init>(II)V

    .line 277
    .line 278
    .line 279
    new-instance v5, Landroid/util/Size;

    .line 280
    .line 281
    invoke-direct {v5, v7, v4}, Landroid/util/Size;-><init>(II)V

    .line 282
    .line 283
    .line 284
    new-instance v4, Landroid/util/Size;

    .line 285
    .line 286
    invoke-direct {v4, v7, v13}, Landroid/util/Size;-><init>(II)V

    .line 287
    .line 288
    .line 289
    new-instance v7, Landroid/util/Size;

    .line 290
    .line 291
    const/16 v8, 0x800

    .line 292
    .line 293
    const/16 v9, 0x600

    .line 294
    .line 295
    invoke-direct {v7, v8, v9}, Landroid/util/Size;-><init>(II)V

    .line 296
    .line 297
    .line 298
    new-instance v9, Landroid/util/Size;

    .line 299
    .line 300
    const/16 v10, 0x480

    .line 301
    .line 302
    invoke-direct {v9, v8, v10}, Landroid/util/Size;-><init>(II)V

    .line 303
    .line 304
    .line 305
    new-instance v8, Landroid/util/Size;

    .line 306
    .line 307
    const/16 v10, 0x438

    .line 308
    .line 309
    invoke-direct {v8, v14, v10}, Landroid/util/Size;-><init>(II)V

    .line 310
    .line 311
    .line 312
    move-object/from16 v20, v3

    .line 313
    .line 314
    move-object/from16 v23, v4

    .line 315
    .line 316
    move-object/from16 v22, v5

    .line 317
    .line 318
    move-object/from16 v21, v6

    .line 319
    .line 320
    move-object/from16 v24, v7

    .line 321
    .line 322
    move-object/from16 v26, v8

    .line 323
    .line 324
    move-object/from16 v25, v9

    .line 325
    .line 326
    filled-new-array/range {v20 .. v26}, [Landroid/util/Size;

    .line 327
    .line 328
    .line 329
    move-result-object v3

    .line 330
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 331
    .line 332
    .line 333
    move-result-object v16

    .line 334
    goto/16 :goto_1

    .line 335
    .line 336
    :cond_8
    new-instance v3, Landroid/util/Size;

    .line 337
    .line 338
    const/16 v6, 0xc18

    .line 339
    .line 340
    invoke-direct {v3, v12, v6}, Landroid/util/Size;-><init>(II)V

    .line 341
    .line 342
    .line 343
    new-instance v6, Landroid/util/Size;

    .line 344
    .line 345
    invoke-direct {v6, v12, v11}, Landroid/util/Size;-><init>(II)V

    .line 346
    .line 347
    .line 348
    new-instance v8, Landroid/util/Size;

    .line 349
    .line 350
    invoke-direct {v8, v5, v5}, Landroid/util/Size;-><init>(II)V

    .line 351
    .line 352
    .line 353
    move-object v5, v6

    .line 354
    new-instance v6, Landroid/util/Size;

    .line 355
    .line 356
    invoke-direct {v6, v7, v4}, Landroid/util/Size;-><init>(II)V

    .line 357
    .line 358
    .line 359
    new-instance v4, Landroid/util/Size;

    .line 360
    .line 361
    invoke-direct {v4, v7, v13}, Landroid/util/Size;-><init>(II)V

    .line 362
    .line 363
    .line 364
    move-object v7, v4

    .line 365
    move-object v4, v5

    .line 366
    move-object v5, v8

    .line 367
    new-instance v8, Landroid/util/Size;

    .line 368
    .line 369
    const/16 v9, 0x800

    .line 370
    .line 371
    const/16 v10, 0x600

    .line 372
    .line 373
    invoke-direct {v8, v9, v10}, Landroid/util/Size;-><init>(II)V

    .line 374
    .line 375
    .line 376
    new-instance v10, Landroid/util/Size;

    .line 377
    .line 378
    const/16 v11, 0x480

    .line 379
    .line 380
    invoke-direct {v10, v9, v11}, Landroid/util/Size;-><init>(II)V

    .line 381
    .line 382
    .line 383
    move-object v9, v10

    .line 384
    new-instance v10, Landroid/util/Size;

    .line 385
    .line 386
    const/16 v11, 0x438

    .line 387
    .line 388
    invoke-direct {v10, v14, v11}, Landroid/util/Size;-><init>(II)V

    .line 389
    .line 390
    .line 391
    filled-new-array/range {v3 .. v10}, [Landroid/util/Size;

    .line 392
    .line 393
    .line 394
    move-result-object v3

    .line 395
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 396
    .line 397
    .line 398
    move-result-object v16

    .line 399
    goto/16 :goto_1

    .line 400
    .line 401
    :cond_9
    invoke-virtual {v3, v6}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 402
    .line 403
    .line 404
    move-result v3

    .line 405
    if-eqz v3, :cond_3

    .line 406
    .line 407
    if-eq v1, v8, :cond_a

    .line 408
    .line 409
    if-ne v1, v10, :cond_3

    .line 410
    .line 411
    :cond_a
    new-instance v3, Landroid/util/Size;

    .line 412
    .line 413
    invoke-direct {v3, v7, v4}, Landroid/util/Size;-><init>(II)V

    .line 414
    .line 415
    .line 416
    new-instance v5, Landroid/util/Size;

    .line 417
    .line 418
    invoke-direct {v5, v7, v13}, Landroid/util/Size;-><init>(II)V

    .line 419
    .line 420
    .line 421
    new-instance v6, Landroid/util/Size;

    .line 422
    .line 423
    invoke-direct {v6, v4, v4}, Landroid/util/Size;-><init>(II)V

    .line 424
    .line 425
    .line 426
    new-instance v4, Landroid/util/Size;

    .line 427
    .line 428
    invoke-direct {v4, v14, v14}, Landroid/util/Size;-><init>(II)V

    .line 429
    .line 430
    .line 431
    new-instance v7, Landroid/util/Size;

    .line 432
    .line 433
    const/16 v8, 0x800

    .line 434
    .line 435
    const/16 v9, 0x600

    .line 436
    .line 437
    invoke-direct {v7, v8, v9}, Landroid/util/Size;-><init>(II)V

    .line 438
    .line 439
    .line 440
    new-instance v9, Landroid/util/Size;

    .line 441
    .line 442
    const/16 v10, 0x480

    .line 443
    .line 444
    invoke-direct {v9, v8, v10}, Landroid/util/Size;-><init>(II)V

    .line 445
    .line 446
    .line 447
    new-instance v8, Landroid/util/Size;

    .line 448
    .line 449
    const/16 v10, 0x438

    .line 450
    .line 451
    invoke-direct {v8, v14, v10}, Landroid/util/Size;-><init>(II)V

    .line 452
    .line 453
    .line 454
    move-object/from16 v20, v3

    .line 455
    .line 456
    move-object/from16 v23, v4

    .line 457
    .line 458
    move-object/from16 v21, v5

    .line 459
    .line 460
    move-object/from16 v22, v6

    .line 461
    .line 462
    move-object/from16 v24, v7

    .line 463
    .line 464
    move-object/from16 v26, v8

    .line 465
    .line 466
    move-object/from16 v25, v9

    .line 467
    .line 468
    filled-new-array/range {v20 .. v26}, [Landroid/util/Size;

    .line 469
    .line 470
    .line 471
    move-result-object v3

    .line 472
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 473
    .line 474
    .line 475
    move-result-object v16

    .line 476
    goto/16 :goto_1

    .line 477
    .line 478
    :cond_b
    invoke-static {}, Lk04;->g()Z

    .line 479
    .line 480
    .line 481
    move-result v9

    .line 482
    if-eqz v9, :cond_f

    .line 483
    .line 484
    invoke-virtual {v3, v15}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 485
    .line 486
    .line 487
    move-result v9

    .line 488
    if-eqz v9, :cond_d

    .line 489
    .line 490
    if-eq v1, v8, :cond_c

    .line 491
    .line 492
    if-ne v1, v10, :cond_3

    .line 493
    .line 494
    new-instance v3, Landroid/util/Size;

    .line 495
    .line 496
    const/16 v8, 0x800

    .line 497
    .line 498
    const/16 v9, 0x600

    .line 499
    .line 500
    invoke-direct {v3, v8, v9}, Landroid/util/Size;-><init>(II)V

    .line 501
    .line 502
    .line 503
    new-instance v4, Landroid/util/Size;

    .line 504
    .line 505
    const/16 v10, 0x480

    .line 506
    .line 507
    invoke-direct {v4, v8, v10}, Landroid/util/Size;-><init>(II)V

    .line 508
    .line 509
    .line 510
    new-instance v5, Landroid/util/Size;

    .line 511
    .line 512
    const/16 v10, 0x438

    .line 513
    .line 514
    invoke-direct {v5, v14, v10}, Landroid/util/Size;-><init>(II)V

    .line 515
    .line 516
    .line 517
    filled-new-array {v3, v4, v5}, [Landroid/util/Size;

    .line 518
    .line 519
    .line 520
    move-result-object v3

    .line 521
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 522
    .line 523
    .line 524
    move-result-object v16

    .line 525
    goto/16 :goto_1

    .line 526
    .line 527
    :cond_c
    new-instance v3, Landroid/util/Size;

    .line 528
    .line 529
    const/16 v6, 0xc18

    .line 530
    .line 531
    invoke-direct {v3, v12, v6}, Landroid/util/Size;-><init>(II)V

    .line 532
    .line 533
    .line 534
    new-instance v6, Landroid/util/Size;

    .line 535
    .line 536
    invoke-direct {v6, v12, v11}, Landroid/util/Size;-><init>(II)V

    .line 537
    .line 538
    .line 539
    new-instance v8, Landroid/util/Size;

    .line 540
    .line 541
    invoke-direct {v8, v5, v5}, Landroid/util/Size;-><init>(II)V

    .line 542
    .line 543
    .line 544
    move-object v5, v6

    .line 545
    new-instance v6, Landroid/util/Size;

    .line 546
    .line 547
    invoke-direct {v6, v7, v4}, Landroid/util/Size;-><init>(II)V

    .line 548
    .line 549
    .line 550
    new-instance v4, Landroid/util/Size;

    .line 551
    .line 552
    invoke-direct {v4, v7, v13}, Landroid/util/Size;-><init>(II)V

    .line 553
    .line 554
    .line 555
    move-object v7, v4

    .line 556
    move-object v4, v5

    .line 557
    move-object v5, v8

    .line 558
    new-instance v8, Landroid/util/Size;

    .line 559
    .line 560
    const/16 v9, 0x800

    .line 561
    .line 562
    const/16 v10, 0x600

    .line 563
    .line 564
    invoke-direct {v8, v9, v10}, Landroid/util/Size;-><init>(II)V

    .line 565
    .line 566
    .line 567
    new-instance v10, Landroid/util/Size;

    .line 568
    .line 569
    const/16 v11, 0x480

    .line 570
    .line 571
    invoke-direct {v10, v9, v11}, Landroid/util/Size;-><init>(II)V

    .line 572
    .line 573
    .line 574
    move-object v9, v10

    .line 575
    new-instance v10, Landroid/util/Size;

    .line 576
    .line 577
    const/16 v11, 0x438

    .line 578
    .line 579
    invoke-direct {v10, v14, v11}, Landroid/util/Size;-><init>(II)V

    .line 580
    .line 581
    .line 582
    filled-new-array/range {v3 .. v10}, [Landroid/util/Size;

    .line 583
    .line 584
    .line 585
    move-result-object v3

    .line 586
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 587
    .line 588
    .line 589
    move-result-object v16

    .line 590
    goto/16 :goto_1

    .line 591
    .line 592
    :cond_d
    invoke-virtual {v3, v6}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 593
    .line 594
    .line 595
    move-result v3

    .line 596
    if-eqz v3, :cond_3

    .line 597
    .line 598
    if-eq v1, v8, :cond_e

    .line 599
    .line 600
    if-ne v1, v10, :cond_3

    .line 601
    .line 602
    :cond_e
    new-instance v3, Landroid/util/Size;

    .line 603
    .line 604
    const/16 v4, 0xa10

    .line 605
    .line 606
    const/16 v5, 0x78c

    .line 607
    .line 608
    invoke-direct {v3, v4, v5}, Landroid/util/Size;-><init>(II)V

    .line 609
    .line 610
    .line 611
    new-instance v4, Landroid/util/Size;

    .line 612
    .line 613
    const/16 v5, 0xa00

    .line 614
    .line 615
    const/16 v6, 0x5a0

    .line 616
    .line 617
    invoke-direct {v4, v5, v6}, Landroid/util/Size;-><init>(II)V

    .line 618
    .line 619
    .line 620
    new-instance v5, Landroid/util/Size;

    .line 621
    .line 622
    invoke-direct {v5, v14, v14}, Landroid/util/Size;-><init>(II)V

    .line 623
    .line 624
    .line 625
    new-instance v6, Landroid/util/Size;

    .line 626
    .line 627
    const/16 v8, 0x800

    .line 628
    .line 629
    const/16 v9, 0x600

    .line 630
    .line 631
    invoke-direct {v6, v8, v9}, Landroid/util/Size;-><init>(II)V

    .line 632
    .line 633
    .line 634
    new-instance v7, Landroid/util/Size;

    .line 635
    .line 636
    const/16 v10, 0x480

    .line 637
    .line 638
    invoke-direct {v7, v8, v10}, Landroid/util/Size;-><init>(II)V

    .line 639
    .line 640
    .line 641
    new-instance v8, Landroid/util/Size;

    .line 642
    .line 643
    const/16 v10, 0x438

    .line 644
    .line 645
    invoke-direct {v8, v14, v10}, Landroid/util/Size;-><init>(II)V

    .line 646
    .line 647
    .line 648
    move-object/from16 v20, v3

    .line 649
    .line 650
    move-object/from16 v21, v4

    .line 651
    .line 652
    move-object/from16 v22, v5

    .line 653
    .line 654
    move-object/from16 v23, v6

    .line 655
    .line 656
    move-object/from16 v24, v7

    .line 657
    .line 658
    move-object/from16 v25, v8

    .line 659
    .line 660
    filled-new-array/range {v20 .. v25}, [Landroid/util/Size;

    .line 661
    .line 662
    .line 663
    move-result-object v3

    .line 664
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 665
    .line 666
    .line 667
    move-result-object v16

    .line 668
    goto/16 :goto_1

    .line 669
    .line 670
    :cond_f
    invoke-static {}, Lk04;->e()Z

    .line 671
    .line 672
    .line 673
    move-result v5

    .line 674
    if-eqz v5, :cond_10

    .line 675
    .line 676
    invoke-virtual {v3, v15}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 677
    .line 678
    .line 679
    move-result v3

    .line 680
    if-eqz v3, :cond_3

    .line 681
    .line 682
    const/16 v3, 0x100

    .line 683
    .line 684
    if-ne v1, v3, :cond_3

    .line 685
    .line 686
    new-instance v3, Landroid/util/Size;

    .line 687
    .line 688
    const/16 v4, 0x2440

    .line 689
    .line 690
    const/16 v5, 0x1b20

    .line 691
    .line 692
    invoke-direct {v3, v4, v5}, Landroid/util/Size;-><init>(II)V

    .line 693
    .line 694
    .line 695
    invoke-static {v3}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 696
    .line 697
    .line 698
    move-result-object v16

    .line 699
    goto/16 :goto_1

    .line 700
    .line 701
    :cond_10
    invoke-static {}, Lk04;->f()Z

    .line 702
    .line 703
    .line 704
    move-result v5

    .line 705
    const/16 v8, 0xc80

    .line 706
    .line 707
    const/16 v9, 0x960

    .line 708
    .line 709
    if-eqz v5, :cond_11

    .line 710
    .line 711
    if-ne v1, v10, :cond_3

    .line 712
    .line 713
    new-instance v3, Landroid/util/Size;

    .line 714
    .line 715
    const/16 v5, 0xf00

    .line 716
    .line 717
    const/16 v6, 0x870

    .line 718
    .line 719
    invoke-direct {v3, v5, v6}, Landroid/util/Size;-><init>(II)V

    .line 720
    .line 721
    .line 722
    new-instance v5, Landroid/util/Size;

    .line 723
    .line 724
    invoke-direct {v5, v7, v4}, Landroid/util/Size;-><init>(II)V

    .line 725
    .line 726
    .line 727
    new-instance v4, Landroid/util/Size;

    .line 728
    .line 729
    invoke-direct {v4, v8, v9}, Landroid/util/Size;-><init>(II)V

    .line 730
    .line 731
    .line 732
    new-instance v6, Landroid/util/Size;

    .line 733
    .line 734
    const/16 v7, 0xa80

    .line 735
    .line 736
    const/16 v8, 0x5e8

    .line 737
    .line 738
    invoke-direct {v6, v7, v8}, Landroid/util/Size;-><init>(II)V

    .line 739
    .line 740
    .line 741
    new-instance v7, Landroid/util/Size;

    .line 742
    .line 743
    const/16 v8, 0x798

    .line 744
    .line 745
    const/16 v9, 0xa20

    .line 746
    .line 747
    invoke-direct {v7, v9, v8}, Landroid/util/Size;-><init>(II)V

    .line 748
    .line 749
    .line 750
    new-instance v8, Landroid/util/Size;

    .line 751
    .line 752
    const/16 v10, 0x794

    .line 753
    .line 754
    invoke-direct {v8, v9, v10}, Landroid/util/Size;-><init>(II)V

    .line 755
    .line 756
    .line 757
    new-instance v9, Landroid/util/Size;

    .line 758
    .line 759
    const/16 v10, 0x5a0

    .line 760
    .line 761
    invoke-direct {v9, v14, v10}, Landroid/util/Size;-><init>(II)V

    .line 762
    .line 763
    .line 764
    move-object/from16 v17, v3

    .line 765
    .line 766
    move-object/from16 v19, v4

    .line 767
    .line 768
    move-object/from16 v18, v5

    .line 769
    .line 770
    move-object/from16 v20, v6

    .line 771
    .line 772
    move-object/from16 v21, v7

    .line 773
    .line 774
    move-object/from16 v22, v8

    .line 775
    .line 776
    move-object/from16 v23, v9

    .line 777
    .line 778
    filled-new-array/range {v17 .. v23}, [Landroid/util/Size;

    .line 779
    .line 780
    .line 781
    move-result-object v3

    .line 782
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 783
    .line 784
    .line 785
    move-result-object v16

    .line 786
    goto/16 :goto_1

    .line 787
    .line 788
    :cond_11
    invoke-static {}, Lk04;->b()Z

    .line 789
    .line 790
    .line 791
    move-result v5

    .line 792
    if-eqz v5, :cond_12

    .line 793
    .line 794
    if-ne v1, v10, :cond_3

    .line 795
    .line 796
    new-instance v3, Landroid/util/Size;

    .line 797
    .line 798
    const/16 v5, 0xfc0

    .line 799
    .line 800
    const/16 v6, 0xbd0

    .line 801
    .line 802
    invoke-direct {v3, v5, v6}, Landroid/util/Size;-><init>(II)V

    .line 803
    .line 804
    .line 805
    new-instance v5, Landroid/util/Size;

    .line 806
    .line 807
    const/16 v10, 0xbb8

    .line 808
    .line 809
    const/16 v11, 0xfa0

    .line 810
    .line 811
    invoke-direct {v5, v11, v10}, Landroid/util/Size;-><init>(II)V

    .line 812
    .line 813
    .line 814
    new-instance v10, Landroid/util/Size;

    .line 815
    .line 816
    invoke-direct {v10, v7, v4}, Landroid/util/Size;-><init>(II)V

    .line 817
    .line 818
    .line 819
    new-instance v7, Landroid/util/Size;

    .line 820
    .line 821
    invoke-direct {v7, v8, v9}, Landroid/util/Size;-><init>(II)V

    .line 822
    .line 823
    .line 824
    new-instance v8, Landroid/util/Size;

    .line 825
    .line 826
    invoke-direct {v8, v6, v6}, Landroid/util/Size;-><init>(II)V

    .line 827
    .line 828
    .line 829
    new-instance v6, Landroid/util/Size;

    .line 830
    .line 831
    const/16 v9, 0xba0

    .line 832
    .line 833
    invoke-direct {v6, v9, v9}, Landroid/util/Size;-><init>(II)V

    .line 834
    .line 835
    .line 836
    new-instance v9, Landroid/util/Size;

    .line 837
    .line 838
    invoke-direct {v9, v4, v4}, Landroid/util/Size;-><init>(II)V

    .line 839
    .line 840
    .line 841
    move-object/from16 v17, v3

    .line 842
    .line 843
    move-object/from16 v18, v5

    .line 844
    .line 845
    move-object/from16 v22, v6

    .line 846
    .line 847
    move-object/from16 v20, v7

    .line 848
    .line 849
    move-object/from16 v21, v8

    .line 850
    .line 851
    move-object/from16 v23, v9

    .line 852
    .line 853
    move-object/from16 v19, v10

    .line 854
    .line 855
    filled-new-array/range {v17 .. v23}, [Landroid/util/Size;

    .line 856
    .line 857
    .line 858
    move-result-object v3

    .line 859
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 860
    .line 861
    .line 862
    move-result-object v16

    .line 863
    goto/16 :goto_1

    .line 864
    .line 865
    :cond_12
    invoke-static {}, Lk04;->i()Z

    .line 866
    .line 867
    .line 868
    move-result v4

    .line 869
    if-eqz v4, :cond_13

    .line 870
    .line 871
    invoke-virtual {v3, v6}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 872
    .line 873
    .line 874
    move-result v3

    .line 875
    if-eqz v3, :cond_3

    .line 876
    .line 877
    if-ne v1, v10, :cond_3

    .line 878
    .line 879
    new-instance v3, Landroid/util/Size;

    .line 880
    .line 881
    const/16 v4, 0x500

    .line 882
    .line 883
    const/16 v5, 0x2d0

    .line 884
    .line 885
    invoke-direct {v3, v4, v5}, Landroid/util/Size;-><init>(II)V

    .line 886
    .line 887
    .line 888
    new-instance v4, Landroid/util/Size;

    .line 889
    .line 890
    const/16 v10, 0x438

    .line 891
    .line 892
    invoke-direct {v4, v14, v10}, Landroid/util/Size;-><init>(II)V

    .line 893
    .line 894
    .line 895
    new-instance v5, Landroid/util/Size;

    .line 896
    .line 897
    const/16 v6, 0x900

    .line 898
    .line 899
    const/16 v7, 0x510

    .line 900
    .line 901
    invoke-direct {v5, v6, v7}, Landroid/util/Size;-><init>(II)V

    .line 902
    .line 903
    .line 904
    new-instance v6, Landroid/util/Size;

    .line 905
    .line 906
    const/16 v7, 0x280

    .line 907
    .line 908
    const/16 v8, 0x168

    .line 909
    .line 910
    invoke-direct {v6, v7, v8}, Landroid/util/Size;-><init>(II)V

    .line 911
    .line 912
    .line 913
    new-instance v7, Landroid/util/Size;

    .line 914
    .line 915
    const/16 v8, 0xb1

    .line 916
    .line 917
    const/16 v10, 0x90

    .line 918
    .line 919
    invoke-direct {v7, v8, v10}, Landroid/util/Size;-><init>(II)V

    .line 920
    .line 921
    .line 922
    new-instance v8, Landroid/util/Size;

    .line 923
    .line 924
    const/16 v10, 0x920

    .line 925
    .line 926
    const/16 v11, 0x438

    .line 927
    .line 928
    invoke-direct {v8, v10, v11}, Landroid/util/Size;-><init>(II)V

    .line 929
    .line 930
    .line 931
    new-instance v10, Landroid/util/Size;

    .line 932
    .line 933
    invoke-direct {v10, v9, v11}, Landroid/util/Size;-><init>(II)V

    .line 934
    .line 935
    .line 936
    new-instance v9, Landroid/util/Size;

    .line 937
    .line 938
    const/16 v11, 0x338

    .line 939
    .line 940
    invoke-direct {v9, v14, v11}, Landroid/util/Size;-><init>(II)V

    .line 941
    .line 942
    .line 943
    new-instance v11, Landroid/util/Size;

    .line 944
    .line 945
    const/16 v12, 0x440

    .line 946
    .line 947
    invoke-direct {v11, v12, v12}, Landroid/util/Size;-><init>(II)V

    .line 948
    .line 949
    .line 950
    new-instance v12, Landroid/util/Size;

    .line 951
    .line 952
    const/16 v13, 0x6c0

    .line 953
    .line 954
    invoke-direct {v12, v13, v13}, Landroid/util/Size;-><init>(II)V

    .line 955
    .line 956
    .line 957
    new-instance v13, Landroid/util/Size;

    .line 958
    .line 959
    const/16 v14, 0xab0

    .line 960
    .line 961
    invoke-direct {v13, v14, v14}, Landroid/util/Size;-><init>(II)V

    .line 962
    .line 963
    .line 964
    new-instance v14, Landroid/util/Size;

    .line 965
    .line 966
    const/16 v15, 0x720

    .line 967
    .line 968
    move-object/from16 v17, v3

    .line 969
    .line 970
    const/16 v3, 0x2c8

    .line 971
    .line 972
    invoke-direct {v14, v15, v3}, Landroid/util/Size;-><init>(II)V

    .line 973
    .line 974
    .line 975
    move-object/from16 v18, v4

    .line 976
    .line 977
    move-object/from16 v19, v5

    .line 978
    .line 979
    move-object/from16 v20, v6

    .line 980
    .line 981
    move-object/from16 v21, v7

    .line 982
    .line 983
    move-object/from16 v22, v8

    .line 984
    .line 985
    move-object/from16 v24, v9

    .line 986
    .line 987
    move-object/from16 v23, v10

    .line 988
    .line 989
    move-object/from16 v25, v11

    .line 990
    .line 991
    move-object/from16 v26, v12

    .line 992
    .line 993
    move-object/from16 v27, v13

    .line 994
    .line 995
    move-object/from16 v28, v14

    .line 996
    .line 997
    filled-new-array/range {v17 .. v28}, [Landroid/util/Size;

    .line 998
    .line 999
    .line 1000
    move-result-object v3

    .line 1001
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 1002
    .line 1003
    .line 1004
    move-result-object v16

    .line 1005
    goto/16 :goto_1

    .line 1006
    .line 1007
    :cond_13
    const-string v3, "ExcludedSupportedSizesQuirk"

    .line 1008
    .line 1009
    const-string v4, "Cannot retrieve list of supported sizes to exclude on this device."

    .line 1010
    .line 1011
    invoke-static {v3, v4}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 1012
    .line 1013
    .line 1014
    goto/16 :goto_1

    .line 1015
    .line 1016
    :goto_2
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    .line 1017
    .line 1018
    .line 1019
    move-result v4

    .line 1020
    if-nez v4, :cond_14

    .line 1021
    .line 1022
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->removeAll(Ljava/util/Collection;)Z

    .line 1023
    .line 1024
    .line 1025
    :cond_14
    iget-object v0, v0, Lpe;->Z:Ljava/lang/Object;

    .line 1026
    .line 1027
    check-cast v0, Lmj3;

    .line 1028
    .line 1029
    iget-object v3, v0, Lmj3;->X:Ljava/lang/Object;

    .line 1030
    .line 1031
    check-cast v3, Lot;

    .line 1032
    .line 1033
    iget-object v0, v0, Lmj3;->Y:Ljava/lang/Object;

    .line 1034
    .line 1035
    check-cast v0, Landroidx/camera/camera2/compat/quirk/DngCreatorSizeMismatchQuirk;

    .line 1036
    .line 1037
    if-eqz v0, :cond_1e

    .line 1038
    .line 1039
    const/16 v0, 0x20

    .line 1040
    .line 1041
    if-eq v1, v0, :cond_15

    .line 1042
    .line 1043
    const/16 v0, 0x25

    .line 1044
    .line 1045
    if-eq v1, v0, :cond_15

    .line 1046
    .line 1047
    const/16 v0, 0x26

    .line 1048
    .line 1049
    if-eq v1, v0, :cond_15

    .line 1050
    .line 1051
    const/16 v0, 0x24

    .line 1052
    .line 1053
    if-ne v1, v0, :cond_1e

    .line 1054
    .line 1055
    :cond_15
    if-eqz v3, :cond_1e

    .line 1056
    .line 1057
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->SENSOR_INFO_PIXEL_ARRAY_SIZE:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 1058
    .line 1059
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1060
    .line 1061
    .line 1062
    check-cast v3, Lio;

    .line 1063
    .line 1064
    invoke-virtual {v3, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 1065
    .line 1066
    .line 1067
    move-result-object v0

    .line 1068
    check-cast v0, Landroid/util/Size;

    .line 1069
    .line 1070
    sget-object v1, Landroid/hardware/camera2/CameraCharacteristics;->SENSOR_INFO_PRE_CORRECTION_ACTIVE_ARRAY_SIZE:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 1071
    .line 1072
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1073
    .line 1074
    .line 1075
    invoke-virtual {v3, v1}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 1076
    .line 1077
    .line 1078
    move-result-object v1

    .line 1079
    check-cast v1, Landroid/graphics/Rect;

    .line 1080
    .line 1081
    if-nez v0, :cond_16

    .line 1082
    .line 1083
    if-eqz v1, :cond_1e

    .line 1084
    .line 1085
    :cond_16
    invoke-virtual {v2}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 1086
    .line 1087
    .line 1088
    move-result-object v3

    .line 1089
    :cond_17
    :goto_3
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 1090
    .line 1091
    .line 1092
    move-result v4

    .line 1093
    if-eqz v4, :cond_1e

    .line 1094
    .line 1095
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1096
    .line 1097
    .line 1098
    move-result-object v4

    .line 1099
    check-cast v4, Landroid/util/Size;

    .line 1100
    .line 1101
    const/4 v5, 0x1

    .line 1102
    if-eqz v0, :cond_1a

    .line 1103
    .line 1104
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 1105
    .line 1106
    .line 1107
    move-result v6

    .line 1108
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 1109
    .line 1110
    .line 1111
    move-result v7

    .line 1112
    invoke-virtual {v4}, Landroid/util/Size;->getWidth()I

    .line 1113
    .line 1114
    .line 1115
    move-result v8

    .line 1116
    if-ne v8, v6, :cond_18

    .line 1117
    .line 1118
    invoke-virtual {v4}, Landroid/util/Size;->getHeight()I

    .line 1119
    .line 1120
    .line 1121
    move-result v8

    .line 1122
    if-eq v8, v7, :cond_19

    .line 1123
    .line 1124
    :cond_18
    invoke-virtual {v4}, Landroid/util/Size;->getWidth()I

    .line 1125
    .line 1126
    .line 1127
    move-result v8

    .line 1128
    if-ne v8, v7, :cond_1a

    .line 1129
    .line 1130
    invoke-virtual {v4}, Landroid/util/Size;->getHeight()I

    .line 1131
    .line 1132
    .line 1133
    move-result v7

    .line 1134
    if-ne v7, v6, :cond_1a

    .line 1135
    .line 1136
    :cond_19
    move v6, v5

    .line 1137
    goto :goto_4

    .line 1138
    :cond_1a
    const/4 v6, 0x0

    .line 1139
    :goto_4
    if-eqz v1, :cond_1c

    .line 1140
    .line 1141
    invoke-virtual {v1}, Landroid/graphics/Rect;->width()I

    .line 1142
    .line 1143
    .line 1144
    move-result v7

    .line 1145
    invoke-virtual {v1}, Landroid/graphics/Rect;->height()I

    .line 1146
    .line 1147
    .line 1148
    move-result v8

    .line 1149
    invoke-virtual {v4}, Landroid/util/Size;->getWidth()I

    .line 1150
    .line 1151
    .line 1152
    move-result v9

    .line 1153
    if-ne v9, v7, :cond_1b

    .line 1154
    .line 1155
    invoke-virtual {v4}, Landroid/util/Size;->getHeight()I

    .line 1156
    .line 1157
    .line 1158
    move-result v9

    .line 1159
    if-eq v9, v8, :cond_1d

    .line 1160
    .line 1161
    :cond_1b
    invoke-virtual {v4}, Landroid/util/Size;->getWidth()I

    .line 1162
    .line 1163
    .line 1164
    move-result v9

    .line 1165
    if-ne v9, v8, :cond_1c

    .line 1166
    .line 1167
    invoke-virtual {v4}, Landroid/util/Size;->getHeight()I

    .line 1168
    .line 1169
    .line 1170
    move-result v8

    .line 1171
    if-eq v8, v7, :cond_1d

    .line 1172
    .line 1173
    :cond_1c
    const/4 v5, 0x0

    .line 1174
    :cond_1d
    if-nez v6, :cond_17

    .line 1175
    .line 1176
    if-nez v5, :cond_17

    .line 1177
    .line 1178
    new-instance v5, Ljava/lang/StringBuilder;

    .line 1179
    .line 1180
    const-string v6, "Excluding RAW size "

    .line 1181
    .line 1182
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 1183
    .line 1184
    .line 1185
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 1186
    .line 1187
    .line 1188
    const-string v4, " because it does not match sensor pixel array size "

    .line 1189
    .line 1190
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1191
    .line 1192
    .line 1193
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 1194
    .line 1195
    .line 1196
    const-string v4, " or pre-correction active array size "

    .line 1197
    .line 1198
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1199
    .line 1200
    .line 1201
    invoke-virtual {v5, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 1202
    .line 1203
    .line 1204
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1205
    .line 1206
    .line 1207
    move-result-object v4

    .line 1208
    const-string v5, "DngCreatorSizeMismatch"

    .line 1209
    .line 1210
    invoke-static {v5, v4}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 1211
    .line 1212
    .line 1213
    invoke-interface {v3}, Ljava/util/Iterator;->remove()V

    .line 1214
    .line 1215
    .line 1216
    goto :goto_3

    .line 1217
    :cond_1e
    invoke-virtual {v2}, Ljava/util/ArrayList;->isEmpty()Z

    .line 1218
    .line 1219
    .line 1220
    move-result v0

    .line 1221
    if-eqz v0, :cond_1f

    .line 1222
    .line 1223
    const-string v0, "OutputSizesCorrector"

    .line 1224
    .line 1225
    const-string v1, "Sizes array becomes empty after excluding problematic output sizes."

    .line 1226
    .line 1227
    invoke-static {v0, v1}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 1228
    .line 1229
    .line 1230
    :cond_1f
    const/4 v0, 0x0

    .line 1231
    new-array v0, v0, [Landroid/util/Size;

    .line 1232
    .line 1233
    invoke-virtual {v2, v0}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 1234
    .line 1235
    .line 1236
    move-result-object v0

    .line 1237
    check-cast v0, [Landroid/util/Size;

    .line 1238
    .line 1239
    return-object v0
.end method

.method public final get()Ljava/lang/Object;
    .locals 4

    .line 1
    iget-object v0, p0, Lpe;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljavax/inject/Provider;

    .line 4
    .line 5
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    check-cast v0, Ljava/util/concurrent/Executor;

    .line 10
    .line 11
    iget-object v1, p0, Lpe;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v1, Ljavax/inject/Provider;

    .line 14
    .line 15
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    check-cast v1, Lah2;

    .line 20
    .line 21
    iget-object v2, p0, Lpe;->Y:Ljava/lang/Object;

    .line 22
    .line 23
    check-cast v2, Lhi2;

    .line 24
    .line 25
    invoke-virtual {v2}, Lhi2;->get()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    check-cast v2, Lag3;

    .line 30
    .line 31
    iget-object p0, p0, Lpe;->Z:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast p0, Ljavax/inject/Provider;

    .line 34
    .line 35
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    check-cast p0, Lah2;

    .line 40
    .line 41
    new-instance v3, Lpe;

    .line 42
    .line 43
    invoke-direct {v3, v0, v1, v2, p0}, Lpe;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    return-object v3
.end method

.method public final h(Lb70;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lpe;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Ldc2;

    .line 4
    .line 5
    iput-object p1, p0, Ldc2;->M:Lb70;

    .line 6
    .line 7
    return-void
.end method

.method public final i(Lm2;Lwq1;)Z
    .locals 3

    .line 1
    iget-object v0, p0, Lpe;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroid/view/ActionMode$Callback;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Lpe;->m(Lm2;)Llr2;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    iget-object v1, p0, Lpe;->Z:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v1, Lsm2;

    .line 12
    .line 13
    invoke-virtual {v1, p2}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    check-cast v2, Landroid/view/Menu;

    .line 18
    .line 19
    if-nez v2, :cond_0

    .line 20
    .line 21
    new-instance v2, Lur1;

    .line 22
    .line 23
    iget-object p0, p0, Lpe;->X:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast p0, Landroid/content/Context;

    .line 26
    .line 27
    invoke-direct {v2, p0, p2}, Lur1;-><init>(Landroid/content/Context;Lwq1;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v1, p2, v2}, Lsm2;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    :cond_0
    invoke-interface {v0, p1, v2}, Landroid/view/ActionMode$Callback;->onPrepareActionMode(Landroid/view/ActionMode;Landroid/view/Menu;)Z

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    return p0
.end method

.method public final j()V
    .locals 5

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lpe;->Y:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast p0, Ll8;

    .line 7
    .line 8
    invoke-static {}, Lny3;->a()V

    .line 9
    .line 10
    .line 11
    iget-object v0, p0, Ll8;->a0:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v0, Lae;

    .line 14
    .line 15
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    iget-object v1, p0, Ll8;->X:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast v1, Lbh2;

    .line 21
    .line 22
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    iget-object p0, p0, Ll8;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast p0, Lbh2;

    .line 28
    .line 29
    iget-object v2, v0, Lae;->c:Lvd1;

    .line 30
    .line 31
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v2}, Lzc0;->a()V

    .line 35
    .line 36
    .line 37
    iget-object v2, v0, Lae;->c:Lvd1;

    .line 38
    .line 39
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    iget-object v2, v2, Lzc0;->e:Lfn;

    .line 43
    .line 44
    invoke-static {v2}, Lxf2;->f(Lom1;)Lom1;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    new-instance v3, Lox;

    .line 49
    .line 50
    const/4 v4, 0x0

    .line 51
    invoke-direct {v3, v1, v4}, Lox;-><init>(Lbh2;B)V

    .line 52
    .line 53
    .line 54
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 55
    .line 56
    .line 57
    move-result-object v1

    .line 58
    invoke-interface {v2, v3, v1}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 59
    .line 60
    .line 61
    iget-object v1, v0, Lae;->e:Lvd1;

    .line 62
    .line 63
    const/4 v2, 0x1

    .line 64
    if-eqz v1, :cond_0

    .line 65
    .line 66
    invoke-virtual {v1}, Lzc0;->a()V

    .line 67
    .line 68
    .line 69
    iget-object v1, v0, Lae;->e:Lvd1;

    .line 70
    .line 71
    iget-object v1, v1, Lzc0;->e:Lfn;

    .line 72
    .line 73
    invoke-static {v1}, Lxf2;->f(Lom1;)Lom1;

    .line 74
    .line 75
    .line 76
    move-result-object v1

    .line 77
    new-instance v3, Lox;

    .line 78
    .line 79
    const/4 v4, 0x0

    .line 80
    invoke-direct {v3, v4, v2}, Lox;-><init>(Lbh2;B)V

    .line 81
    .line 82
    .line 83
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 84
    .line 85
    .line 86
    move-result-object v4

    .line 87
    invoke-interface {v1, v3, v4}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 88
    .line 89
    .line 90
    :cond_0
    iget-object v1, v0, Lae;->h:Ljava/util/ArrayList;

    .line 91
    .line 92
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 93
    .line 94
    .line 95
    move-result v1

    .line 96
    if-le v1, v2, :cond_1

    .line 97
    .line 98
    iget-object v1, v0, Lae;->d:Lvd1;

    .line 99
    .line 100
    if-eqz v1, :cond_1

    .line 101
    .line 102
    invoke-virtual {v1}, Lzc0;->a()V

    .line 103
    .line 104
    .line 105
    iget-object v0, v0, Lae;->d:Lvd1;

    .line 106
    .line 107
    iget-object v0, v0, Lzc0;->e:Lfn;

    .line 108
    .line 109
    invoke-static {v0}, Lxf2;->f(Lom1;)Lom1;

    .line 110
    .line 111
    .line 112
    move-result-object v0

    .line 113
    new-instance v1, Lox;

    .line 114
    .line 115
    const/4 v2, 0x2

    .line 116
    invoke-direct {v1, p0, v2}, Lox;-><init>(Lbh2;B)V

    .line 117
    .line 118
    .line 119
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 120
    .line 121
    .line 122
    move-result-object p0

    .line 123
    invoke-interface {v0, v1, p0}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 124
    .line 125
    .line 126
    :cond_1
    return-void
.end method

.method public final k(Lts2;Ljava/util/Map$Entry;)V
    .locals 9

    .line 1
    invoke-interface {p2}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    move-object v2, v0

    .line 6
    check-cast v2, Lts2;

    .line 7
    .line 8
    new-instance v0, Ljava/lang/StringBuilder;

    .line 9
    .line 10
    const-string v1, "     -> outputEdge = "

    .line 11
    .line 12
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    const-string v1, "SurfaceProcessorNode"

    .line 23
    .line 24
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    iget-object v0, p1, Lts2;->g:Lqf;

    .line 28
    .line 29
    iget-object v4, v0, Lqf;->a:Landroid/util/Size;

    .line 30
    .line 31
    invoke-interface {p2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    check-cast v0, Lze;

    .line 36
    .line 37
    iget-object v5, v0, Lze;->d:Landroid/graphics/Rect;

    .line 38
    .line 39
    iget-boolean p1, p1, Lts2;->c:Z

    .line 40
    .line 41
    const/4 v0, 0x0

    .line 42
    if-eqz p1, :cond_0

    .line 43
    .line 44
    iget-object p1, p0, Lpe;->Y:Ljava/lang/Object;

    .line 45
    .line 46
    check-cast p1, Lgt;

    .line 47
    .line 48
    move-object v6, p1

    .line 49
    goto :goto_0

    .line 50
    :cond_0
    move-object v6, v0

    .line 51
    :goto_0
    invoke-interface {p2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object p1

    .line 55
    check-cast p1, Lze;

    .line 56
    .line 57
    iget v7, p1, Lze;->f:I

    .line 58
    .line 59
    invoke-interface {p2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object p1

    .line 63
    check-cast p1, Lze;

    .line 64
    .line 65
    iget-boolean v8, p1, Lze;->g:Z

    .line 66
    .line 67
    new-instance v3, Lrf;

    .line 68
    .line 69
    invoke-direct/range {v3 .. v8}, Lrf;-><init>(Landroid/util/Size;Landroid/graphics/Rect;Lgt;IZ)V

    .line 70
    .line 71
    .line 72
    invoke-interface {p2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    check-cast p1, Lze;

    .line 77
    .line 78
    iget-short v4, p1, Lze;->c:S

    .line 79
    .line 80
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 81
    .line 82
    .line 83
    invoke-static {}, Lny3;->a()V

    .line 84
    .line 85
    .line 86
    invoke-virtual {v2}, Lts2;->b()V

    .line 87
    .line 88
    .line 89
    iget-boolean p1, v2, Lts2;->j:Z

    .line 90
    .line 91
    const/4 p2, 0x1

    .line 92
    xor-int/2addr p1, p2

    .line 93
    const-string v1, "Consumer can only be linked once."

    .line 94
    .line 95
    invoke-static {v1, p1}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 96
    .line 97
    .line 98
    iput-boolean p2, v2, Lts2;->j:Z

    .line 99
    .line 100
    move-object v5, v3

    .line 101
    iget-object v3, v2, Lts2;->l:Lss2;

    .line 102
    .line 103
    invoke-virtual {v3}, Lzc0;->c()Lom1;

    .line 104
    .line 105
    .line 106
    move-result-object p1

    .line 107
    new-instance v1, Lrs2;

    .line 108
    .line 109
    move-object v6, v0

    .line 110
    invoke-direct/range {v1 .. v6}, Lrs2;-><init>(Lts2;Lss2;ILrf;Lrf;)V

    .line 111
    .line 112
    .line 113
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 114
    .line 115
    .line 116
    move-result-object p2

    .line 117
    invoke-static {p1, v1, p2}, Lxf2;->h(Lom1;Lmb;Ljava/util/concurrent/Executor;)Lrz;

    .line 118
    .line 119
    .line 120
    move-result-object p1

    .line 121
    new-instance p2, Ltk2;

    .line 122
    .line 123
    const/4 v0, 0x3

    .line 124
    invoke-direct {p2, p0, v2, v0}, Ltk2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 125
    .line 126
    .line 127
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 128
    .line 129
    .line 130
    move-result-object p0

    .line 131
    invoke-static {p1, p2, p0}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 132
    .line 133
    .line 134
    return-void
.end method

.method public final l(Ls60;)Ljava/lang/Object;
    .locals 6

    .line 1
    iget-object v0, p0, Lpe;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lma0;

    .line 4
    .line 5
    instance-of v1, p1, Lt90;

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    move-object v1, p1

    .line 10
    check-cast v1, Lt90;

    .line 11
    .line 12
    iget v2, v1, Lt90;->Y:I

    .line 13
    .line 14
    const/high16 v3, -0x80000000

    .line 15
    .line 16
    and-int v4, v2, v3

    .line 17
    .line 18
    if-eqz v4, :cond_0

    .line 19
    .line 20
    sub-int/2addr v2, v3

    .line 21
    iput v2, v1, Lt90;->Y:I

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    new-instance v1, Lt90;

    .line 25
    .line 26
    invoke-direct {v1, p0, p1}, Lt90;-><init>(Lpe;Ls60;)V

    .line 27
    .line 28
    .line 29
    :goto_0
    iget-object p1, v1, Lt90;->W:Ljava/lang/Object;

    .line 30
    .line 31
    iget v2, v1, Lt90;->Y:I

    .line 32
    .line 33
    const/4 v3, 0x0

    .line 34
    const/4 v4, 0x2

    .line 35
    const/4 v5, 0x1

    .line 36
    if-eqz v2, :cond_3

    .line 37
    .line 38
    if-eq v2, v5, :cond_2

    .line 39
    .line 40
    if-ne v2, v4, :cond_1

    .line 41
    .line 42
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    goto :goto_1

    .line 46
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 47
    .line 48
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    return-object v3

    .line 52
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    goto :goto_2

    .line 56
    :cond_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    iget-object p1, p0, Lpe;->Y:Ljava/lang/Object;

    .line 60
    .line 61
    check-cast p1, Ljava/util/List;

    .line 62
    .line 63
    sget-object v2, Lq70;->W:Lq70;

    .line 64
    .line 65
    if-eqz p1, :cond_4

    .line 66
    .line 67
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    .line 68
    .line 69
    .line 70
    move-result p1

    .line 71
    if-nez p1, :cond_4

    .line 72
    .line 73
    invoke-virtual {v0}, Lma0;->c()Lan2;

    .line 74
    .line 75
    .line 76
    move-result-object p1

    .line 77
    new-instance v5, Lw90;

    .line 78
    .line 79
    invoke-direct {v5, v0, p0, v3}, Lw90;-><init>(Lma0;Lpe;Lq60;)V

    .line 80
    .line 81
    .line 82
    iput v4, v1, Lt90;->Y:I

    .line 83
    .line 84
    invoke-virtual {p1, v5, v1}, Lan2;->b(Lkotlin/jvm/functions/Function1;Lq60;)Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move-result-object p1

    .line 88
    if-eq p1, v2, :cond_5

    .line 89
    .line 90
    :goto_1
    check-cast p1, Ll90;

    .line 91
    .line 92
    goto :goto_3

    .line 93
    :cond_4
    iput v5, v1, Lt90;->Y:I

    .line 94
    .line 95
    const/4 p0, 0x0

    .line 96
    invoke-virtual {v0, p0, v1}, Lma0;->h(ZLs60;)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object p1

    .line 100
    if-ne p1, v2, :cond_6

    .line 101
    .line 102
    :cond_5
    return-object v2

    .line 103
    :cond_6
    :goto_2
    check-cast p1, Ll90;

    .line 104
    .line 105
    :goto_3
    iget-object p0, v0, Lma0;->g:Lna0;

    .line 106
    .line 107
    invoke-virtual {p0, p1}, Lna0;->b(Lpo2;)V

    .line 108
    .line 109
    .line 110
    sget-object p0, Ln13;->a:Ln13;

    .line 111
    .line 112
    return-object p0
.end method

.method public final m(Lm2;)Llr2;
    .locals 5

    .line 1
    iget-object v0, p0, Lpe;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/util/ArrayList;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const/4 v2, 0x0

    .line 10
    :goto_0
    if-ge v2, v1, :cond_1

    .line 11
    .line 12
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    check-cast v3, Llr2;

    .line 17
    .line 18
    if-eqz v3, :cond_0

    .line 19
    .line 20
    iget-object v4, v3, Llr2;->b:Lm2;

    .line 21
    .line 22
    if-ne v4, p1, :cond_0

    .line 23
    .line 24
    return-object v3

    .line 25
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_1
    new-instance v1, Llr2;

    .line 29
    .line 30
    iget-object p0, p0, Lpe;->X:Ljava/lang/Object;

    .line 31
    .line 32
    check-cast p0, Landroid/content/Context;

    .line 33
    .line 34
    invoke-direct {v1, p0, p1}, Llr2;-><init>(Landroid/content/Context;Lm2;)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    return-object v1
.end method

.method public final n()V
    .locals 1

    .line 1
    iget-object p0, p0, Lpe;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lcn;

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    invoke-virtual {p0, v0}, Lcn;->b(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final o(Lbl0;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lpe;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lhf;

    .line 4
    .line 5
    iget-object p0, p0, Lpe;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Ldc2;

    .line 8
    .line 9
    iget v1, p0, Ldc2;->q0:I

    .line 10
    .line 11
    const/4 v2, 0x3

    .line 12
    if-eq v1, v2, :cond_4

    .line 13
    .line 14
    iget-object v1, v0, Lhf;->Y:Lu12;

    .line 15
    .line 16
    const/4 v2, 0x0

    .line 17
    invoke-virtual {v1, p1, v2}, Lu12;->b(Lbl0;Z)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_0

    .line 22
    .line 23
    invoke-interface {p1}, Ljava/lang/AutoCloseable;->close()V

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :cond_0
    iget-object v1, p0, Ldc2;->G:Lcc;

    .line 28
    .line 29
    if-nez v1, :cond_3

    .line 30
    .line 31
    iget-boolean v1, p0, Ldc2;->v:Z

    .line 32
    .line 33
    const-string v2, "Recorder"

    .line 34
    .line 35
    if-nez v1, :cond_2

    .line 36
    .line 37
    iget-object v1, p0, Ldc2;->a0:Lza;

    .line 38
    .line 39
    new-instance v3, Lvk;

    .line 40
    .line 41
    invoke-direct {v3, p1}, Lvk;-><init>(Lbl0;)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {v1, v3}, Lza;->b(Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    iget-object v1, p0, Ldc2;->Z:Lbl0;

    .line 48
    .line 49
    if-eqz v1, :cond_1

    .line 50
    .line 51
    const-string v1, "Received audio data. Starting muxer..."

    .line 52
    .line 53
    invoke-static {v2, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    invoke-virtual {p0, v0}, Ldc2;->K(Lhf;)V

    .line 57
    .line 58
    .line 59
    goto :goto_0

    .line 60
    :cond_1
    const-string p0, "Cached audio data while we wait for video keyframe before starting muxer."

    .line 61
    .line 62
    invoke-static {v2, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    goto :goto_0

    .line 66
    :cond_2
    const-string p0, "Drop audio data since recording is stopping."

    .line 67
    .line 68
    invoke-static {v2, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    :goto_0
    invoke-interface {p1}, Ljava/lang/AutoCloseable;->close()V

    .line 72
    .line 73
    .line 74
    return-void

    .line 75
    :cond_3
    :try_start_0
    invoke-virtual {p0, p1, v0}, Ldc2;->S(Lbl0;Lhf;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 76
    .line 77
    .line 78
    invoke-interface {p1}, Ljava/lang/AutoCloseable;->close()V

    .line 79
    .line 80
    .line 81
    return-void

    .line 82
    :catchall_0
    move-exception p0

    .line 83
    :try_start_1
    invoke-interface {p1}, Ljava/lang/AutoCloseable;->close()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 84
    .line 85
    .line 86
    goto :goto_1

    .line 87
    :catchall_1
    move-exception p1

    .line 88
    invoke-virtual {p0, p1}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 89
    .line 90
    .line 91
    :goto_1
    throw p0

    .line 92
    :cond_4
    invoke-interface {p1}, Ljava/lang/AutoCloseable;->close()V

    .line 93
    .line 94
    .line 95
    const-string p0, "Audio is not enabled but audio encoded data is being produced."

    .line 96
    .line 97
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 98
    .line 99
    .line 100
    return-void
.end method

.method public final p()V
    .locals 2

    .line 1
    iget-object v0, p0, Lpe;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lvc0;

    .line 4
    .line 5
    invoke-virtual {v0}, Lvc0;->f()V

    .line 6
    .line 7
    .line 8
    new-instance v0, Lpm2;

    .line 9
    .line 10
    const/4 v1, 0x7

    .line 11
    invoke-direct {v0, p0, v1}, Lpm2;-><init>(Ljava/lang/Object;B)V

    .line 12
    .line 13
    .line 14
    invoke-static {v0}, Lny3;->c(Ljava/lang/Runnable;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public final q(Ls60;)Ljava/lang/Object;
    .locals 9

    .line 1
    iget-object v0, p0, Lpe;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lp30;

    .line 4
    .line 5
    instance-of v1, p1, Lvg2;

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    move-object v1, p1

    .line 10
    check-cast v1, Lvg2;

    .line 11
    .line 12
    iget v2, v1, Lvg2;->Z:I

    .line 13
    .line 14
    const/high16 v3, -0x80000000

    .line 15
    .line 16
    and-int v4, v2, v3

    .line 17
    .line 18
    if-eqz v4, :cond_0

    .line 19
    .line 20
    sub-int/2addr v2, v3

    .line 21
    iput v2, v1, Lvg2;->Z:I

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    new-instance v1, Lvg2;

    .line 25
    .line 26
    invoke-direct {v1, p0, p1}, Lvg2;-><init>(Lpe;Ls60;)V

    .line 27
    .line 28
    .line 29
    :goto_0
    iget-object p1, v1, Lvg2;->X:Ljava/lang/Object;

    .line 30
    .line 31
    iget v2, v1, Lvg2;->Z:I

    .line 32
    .line 33
    const/4 v3, 0x2

    .line 34
    const/4 v4, 0x1

    .line 35
    sget-object v5, Ln13;->a:Ln13;

    .line 36
    .line 37
    const/4 v6, 0x0

    .line 38
    sget-object v7, Lq70;->W:Lq70;

    .line 39
    .line 40
    if-eqz v2, :cond_3

    .line 41
    .line 42
    if-eq v2, v4, :cond_2

    .line 43
    .line 44
    if-ne v2, v3, :cond_1

    .line 45
    .line 46
    iget-object p0, v1, Lvg2;->W:Lju1;

    .line 47
    .line 48
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 49
    .line 50
    .line 51
    goto :goto_2

    .line 52
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 53
    .line 54
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    return-object v6

    .line 58
    :cond_2
    iget-object v2, v1, Lvg2;->W:Lju1;

    .line 59
    .line 60
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    move-object p1, v2

    .line 64
    goto :goto_1

    .line 65
    :cond_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {v0}, Loh1;->R()Z

    .line 69
    .line 70
    .line 71
    move-result p1

    .line 72
    if-eqz p1, :cond_4

    .line 73
    .line 74
    return-object v5

    .line 75
    :cond_4
    iget-object p1, p0, Lpe;->W:Ljava/lang/Object;

    .line 76
    .line 77
    check-cast p1, Lju1;

    .line 78
    .line 79
    iput-object p1, v1, Lvg2;->W:Lju1;

    .line 80
    .line 81
    iput v4, v1, Lvg2;->Z:I

    .line 82
    .line 83
    invoke-virtual {p1, v1}, Lju1;->a(Lq60;)Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object v2

    .line 87
    if-eq v2, v7, :cond_6

    .line 88
    .line 89
    :goto_1
    :try_start_1
    invoke-virtual {v0}, Loh1;->R()Z

    .line 90
    .line 91
    .line 92
    move-result v2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 93
    if-eqz v2, :cond_5

    .line 94
    .line 95
    invoke-interface {p1, v6}, Lhu1;->b(Ljava/lang/Object;)V

    .line 96
    .line 97
    .line 98
    return-object v5

    .line 99
    :cond_5
    :try_start_2
    iput-object p1, v1, Lvg2;->W:Lju1;

    .line 100
    .line 101
    iput v3, v1, Lvg2;->Z:I

    .line 102
    .line 103
    invoke-virtual {p0, v1}, Lpe;->l(Ls60;)Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    move-result-object p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 107
    if-ne p0, v7, :cond_7

    .line 108
    .line 109
    :cond_6
    return-object v7

    .line 110
    :cond_7
    move-object p0, p1

    .line 111
    :goto_2
    :try_start_3
    invoke-virtual {v0, v5}, Loh1;->T(Ljava/lang/Object;)Z
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 112
    .line 113
    .line 114
    invoke-interface {p0, v6}, Lhu1;->b(Ljava/lang/Object;)V

    .line 115
    .line 116
    .line 117
    return-object v5

    .line 118
    :catchall_0
    move-exception p1

    .line 119
    goto :goto_3

    .line 120
    :catchall_1
    move-exception p0

    .line 121
    move-object v8, p1

    .line 122
    move-object p1, p0

    .line 123
    move-object p0, v8

    .line 124
    :goto_3
    invoke-interface {p0, v6}, Lhu1;->b(Ljava/lang/Object;)V

    .line 125
    .line 126
    .line 127
    throw p1
.end method

.method public final r(Ltf;)Lri0;
    .locals 21

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    iget-object v2, v0, Lpe;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v2, Lvc0;

    .line 8
    .line 9
    invoke-static {}, Lny3;->a()V

    .line 10
    .line 11
    .line 12
    iget-object v3, v0, Lpe;->W:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v3, Ljava/lang/String;

    .line 15
    .line 16
    const-string v4, "["

    .line 17
    .line 18
    const-string v5, "] "

    .line 19
    .line 20
    invoke-static {v4, v3, v5}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    new-instance v4, Ljava/lang/StringBuilder;

    .line 25
    .line 26
    invoke-direct {v4, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    const-string v3, "SurfaceProcessorNode Transform (Processor="

    .line 30
    .line 31
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string v3, "\n   inputEdge = "

    .line 38
    .line 39
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    iget-object v3, v1, Ltf;->a:Lts2;

    .line 43
    .line 44
    iget-object v1, v1, Ltf;->b:Ljava/util/List;

    .line 45
    .line 46
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v4

    .line 53
    const-string v5, "SurfaceProcessorNode"

    .line 54
    .line 55
    invoke-static {v5, v4}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    invoke-interface {v1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 59
    .line 60
    .line 61
    move-result-object v4

    .line 62
    :goto_0
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 63
    .line 64
    .line 65
    move-result v6

    .line 66
    if-eqz v6, :cond_0

    .line 67
    .line 68
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object v6

    .line 72
    check-cast v6, Lze;

    .line 73
    .line 74
    new-instance v7, Ljava/lang/StringBuilder;

    .line 75
    .line 76
    const-string v8, "   outputConfig = "

    .line 77
    .line 78
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 79
    .line 80
    .line 81
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 82
    .line 83
    .line 84
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v6

    .line 88
    invoke-static {v5, v6}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    goto :goto_0

    .line 92
    :cond_0
    new-instance v4, Lri0;

    .line 93
    .line 94
    invoke-direct {v4}, Ljava/util/HashMap;-><init>()V

    .line 95
    .line 96
    .line 97
    iput-object v4, v0, Lpe;->Z:Ljava/lang/Object;

    .line 98
    .line 99
    invoke-interface {v1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 100
    .line 101
    .line 102
    move-result-object v1

    .line 103
    :goto_1
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 104
    .line 105
    .line 106
    move-result v4

    .line 107
    const/4 v5, 0x0

    .line 108
    const/4 v6, 0x1

    .line 109
    if-eqz v4, :cond_2

    .line 110
    .line 111
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 112
    .line 113
    .line 114
    move-result-object v4

    .line 115
    check-cast v4, Lze;

    .line 116
    .line 117
    iget-object v7, v0, Lpe;->Z:Ljava/lang/Object;

    .line 118
    .line 119
    check-cast v7, Lri0;

    .line 120
    .line 121
    iget-object v8, v4, Lze;->d:Landroid/graphics/Rect;

    .line 122
    .line 123
    iget v9, v4, Lze;->f:I

    .line 124
    .line 125
    iget-boolean v10, v4, Lze;->g:Z

    .line 126
    .line 127
    new-instance v15, Landroid/graphics/Matrix;

    .line 128
    .line 129
    iget-object v11, v3, Lts2;->b:Landroid/graphics/Matrix;

    .line 130
    .line 131
    invoke-direct {v15, v11}, Landroid/graphics/Matrix;-><init>(Landroid/graphics/Matrix;)V

    .line 132
    .line 133
    .line 134
    new-instance v11, Landroid/graphics/RectF;

    .line 135
    .line 136
    invoke-direct {v11, v8}, Landroid/graphics/RectF;-><init>(Landroid/graphics/Rect;)V

    .line 137
    .line 138
    .line 139
    iget-object v12, v4, Lze;->e:Landroid/util/Size;

    .line 140
    .line 141
    invoke-static {v12}, Lwy2;->j(Landroid/util/Size;)Landroid/graphics/RectF;

    .line 142
    .line 143
    .line 144
    move-result-object v13

    .line 145
    invoke-static {v11, v13, v9, v10}, Lwy2;->a(Landroid/graphics/RectF;Landroid/graphics/RectF;IZ)Landroid/graphics/Matrix;

    .line 146
    .line 147
    .line 148
    move-result-object v11

    .line 149
    invoke-virtual {v15, v11}, Landroid/graphics/Matrix;->postConcat(Landroid/graphics/Matrix;)Z

    .line 150
    .line 151
    .line 152
    invoke-static {v8}, Lwy2;->g(Landroid/graphics/Rect;)Landroid/util/Size;

    .line 153
    .line 154
    .line 155
    move-result-object v8

    .line 156
    invoke-static {v9, v8}, Lwy2;->i(ILandroid/util/Size;)Landroid/util/Size;

    .line 157
    .line 158
    .line 159
    move-result-object v8

    .line 160
    invoke-static {v8, v5, v12}, Lwy2;->e(Landroid/util/Size;ZLandroid/util/Size;)Z

    .line 161
    .line 162
    .line 163
    move-result v8

    .line 164
    invoke-static {v8}, Lsv3;->b(Z)V

    .line 165
    .line 166
    .line 167
    new-instance v8, Landroid/graphics/Rect;

    .line 168
    .line 169
    invoke-virtual {v12}, Landroid/util/Size;->getWidth()I

    .line 170
    .line 171
    .line 172
    move-result v11

    .line 173
    invoke-virtual {v12}, Landroid/util/Size;->getHeight()I

    .line 174
    .line 175
    .line 176
    move-result v13

    .line 177
    invoke-direct {v8, v5, v5, v11, v13}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 178
    .line 179
    .line 180
    iget-object v11, v3, Lts2;->g:Lqf;

    .line 181
    .line 182
    invoke-virtual {v11}, Lqf;->b()Ljy2;

    .line 183
    .line 184
    .line 185
    move-result-object v11

    .line 186
    iput-object v12, v11, Ljy2;->W:Ljava/lang/Object;

    .line 187
    .line 188
    invoke-virtual {v11}, Ljy2;->b()Lqf;

    .line 189
    .line 190
    .line 191
    move-result-object v14

    .line 192
    new-instance v11, Lts2;

    .line 193
    .line 194
    iget-byte v12, v4, Lze;->b:B

    .line 195
    .line 196
    iget-short v13, v4, Lze;->c:S

    .line 197
    .line 198
    iget v5, v3, Lts2;->i:I

    .line 199
    .line 200
    sub-int v18, v5, v9

    .line 201
    .line 202
    iget-boolean v5, v3, Lts2;->e:Z

    .line 203
    .line 204
    if-eq v5, v10, :cond_1

    .line 205
    .line 206
    move/from16 v20, v6

    .line 207
    .line 208
    goto :goto_2

    .line 209
    :cond_1
    const/16 v20, 0x0

    .line 210
    .line 211
    :goto_2
    const/16 v16, 0x0

    .line 212
    .line 213
    const/16 v19, -0x1

    .line 214
    .line 215
    move-object/from16 v17, v8

    .line 216
    .line 217
    invoke-direct/range {v11 .. v20}, Lts2;-><init>(IILqf;Landroid/graphics/Matrix;ZLandroid/graphics/Rect;IIZ)V

    .line 218
    .line 219
    .line 220
    invoke-virtual {v7, v4, v11}, Ljava/util/AbstractMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 221
    .line 222
    .line 223
    goto :goto_1

    .line 224
    :cond_2
    iget-object v1, v0, Lpe;->Y:Ljava/lang/Object;

    .line 225
    .line 226
    check-cast v1, Lgt;

    .line 227
    .line 228
    invoke-virtual {v3, v1, v6}, Lts2;->d(Lgt;Z)Lct2;

    .line 229
    .line 230
    .line 231
    move-result-object v1

    .line 232
    iget-object v4, v2, Lvc0;->e:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 233
    .line 234
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 235
    .line 236
    .line 237
    move-result v4

    .line 238
    if-eqz v4, :cond_3

    .line 239
    .line 240
    invoke-virtual {v1}, Lct2;->c()Z

    .line 241
    .line 242
    .line 243
    goto :goto_3

    .line 244
    :cond_3
    new-instance v4, Lv5;

    .line 245
    .line 246
    const/16 v5, 0x14

    .line 247
    .line 248
    invoke-direct {v4, v2, v1, v5}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 249
    .line 250
    .line 251
    new-instance v5, Ltc0;

    .line 252
    .line 253
    const/4 v7, 0x0

    .line 254
    invoke-direct {v5, v1, v7}, Ltc0;-><init>(Lct2;B)V

    .line 255
    .line 256
    .line 257
    invoke-virtual {v2, v4, v5}, Lvc0;->b(Ljava/lang/Runnable;Ljava/lang/Runnable;)V

    .line 258
    .line 259
    .line 260
    :goto_3
    iget-object v1, v0, Lpe;->Z:Ljava/lang/Object;

    .line 261
    .line 262
    check-cast v1, Lri0;

    .line 263
    .line 264
    invoke-virtual {v1}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 265
    .line 266
    .line 267
    move-result-object v1

    .line 268
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 269
    .line 270
    .line 271
    move-result-object v1

    .line 272
    :goto_4
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 273
    .line 274
    .line 275
    move-result v2

    .line 276
    if-eqz v2, :cond_4

    .line 277
    .line 278
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 279
    .line 280
    .line 281
    move-result-object v2

    .line 282
    check-cast v2, Ljava/util/Map$Entry;

    .line 283
    .line 284
    invoke-virtual {v0, v3, v2}, Lpe;->k(Lts2;Ljava/util/Map$Entry;)V

    .line 285
    .line 286
    .line 287
    invoke-interface {v2}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 288
    .line 289
    .line 290
    move-result-object v4

    .line 291
    check-cast v4, Lts2;

    .line 292
    .line 293
    new-instance v5, Li72;

    .line 294
    .line 295
    const/4 v7, 0x6

    .line 296
    invoke-direct {v5, v0, v3, v2, v7}, Li72;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 297
    .line 298
    .line 299
    invoke-virtual {v4, v5}, Lts2;->a(Ljava/lang/Runnable;)V

    .line 300
    .line 301
    .line 302
    goto :goto_4

    .line 303
    :cond_4
    iget-object v1, v0, Lpe;->Z:Ljava/lang/Object;

    .line 304
    .line 305
    check-cast v1, Lri0;

    .line 306
    .line 307
    new-instance v2, Lwb2;

    .line 308
    .line 309
    invoke-direct {v2, v1, v6}, Lwb2;-><init>(Ljava/lang/Object;B)V

    .line 310
    .line 311
    .line 312
    iget-object v1, v3, Lts2;->o:Ljava/util/ArrayList;

    .line 313
    .line 314
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 315
    .line 316
    .line 317
    iget-object v0, v0, Lpe;->Z:Ljava/lang/Object;

    .line 318
    .line 319
    check-cast v0, Lri0;

    .line 320
    .line 321
    return-object v0
.end method

.method public final v(Lzk0;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lpe;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ldc2;

    .line 4
    .line 5
    iget-object v0, v0, Ldc2;->b0:Ljava/lang/Throwable;

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-object p0, p0, Lpe;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Lew;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lew;->accept(Ljava/lang/Object;)V

    .line 14
    .line 15
    .line 16
    :cond_0
    return-void
.end method
