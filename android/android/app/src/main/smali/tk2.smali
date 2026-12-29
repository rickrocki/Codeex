.class public final Ltk2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ltz0;
.implements Lwt2;
.implements Lcz1;
.implements Lbu3;


# instance fields
.field public final synthetic W:B

.field public X:Ljava/lang/Object;

.field public Y:Ljava/lang/Object;


# direct methods
.method public constructor <init>(B)V
    .locals 1

    .line 1
    iput-byte p1, p0, Ltk2;->W:B

    .line 2
    .line 3
    packed-switch p1, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    :pswitch_0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    const-class p1, Landroidx/camera/core/internal/compat/quirk/ImageCaptureFailedForSpecificCombinationQuirk;

    .line 10
    .line 11
    sget-object v0, Lte0;->a:Lf82;

    .line 12
    .line 13
    invoke-virtual {v0, p1}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    check-cast p1, Landroidx/camera/core/internal/compat/quirk/ImageCaptureFailedForSpecificCombinationQuirk;

    .line 18
    .line 19
    iput-object p1, p0, Ltk2;->X:Ljava/lang/Object;

    .line 20
    .line 21
    const-class p1, Landroidx/camera/core/internal/compat/quirk/PreviewGreenTintQuirk;

    .line 22
    .line 23
    sget-object v0, Lte0;->a:Lf82;

    .line 24
    .line 25
    invoke-virtual {v0, p1}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    check-cast p1, Landroidx/camera/core/internal/compat/quirk/PreviewGreenTintQuirk;

    .line 30
    .line 31
    iput-object p1, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 32
    .line 33
    return-void

    .line 34
    :pswitch_1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 35
    .line 36
    .line 37
    return-void

    .line 38
    :pswitch_2
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 39
    .line 40
    .line 41
    new-instance p1, Ljava/util/WeakHashMap;

    .line 42
    .line 43
    invoke-direct {p1}, Ljava/util/WeakHashMap;-><init>()V

    .line 44
    .line 45
    .line 46
    invoke-static {p1}, Ljava/util/Collections;->synchronizedMap(Ljava/util/Map;)Ljava/util/Map;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    iput-object p1, p0, Ltk2;->X:Ljava/lang/Object;

    .line 51
    .line 52
    new-instance p1, Ljava/util/WeakHashMap;

    .line 53
    .line 54
    invoke-direct {p1}, Ljava/util/WeakHashMap;-><init>()V

    .line 55
    .line 56
    .line 57
    invoke-static {p1}, Ljava/util/Collections;->synchronizedMap(Ljava/util/Map;)Ljava/util/Map;

    .line 58
    .line 59
    .line 60
    move-result-object p1

    .line 61
    iput-object p1, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 62
    .line 63
    return-void

    .line 64
    nop

    .line 65
    :pswitch_data_0
    .packed-switch 0xc
        :pswitch_2
        :pswitch_0
        :pswitch_1
    .end packed-switch
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 71
    iput-byte p3, p0, Ltk2;->W:B

    iput-object p1, p0, Ltk2;->Y:Ljava/lang/Object;

    iput-object p2, p0, Ltk2;->X:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V
    .locals 0

    .line 65
    iput-byte p3, p0, Ltk2;->W:B

    iput-object p1, p0, Ltk2;->X:Ljava/lang/Object;

    iput-object p2, p0, Ltk2;->Y:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Ljava/util/concurrent/ExecutorService;)V
    .locals 1

    const/16 v0, 0x8

    iput-byte v0, p0, Ltk2;->W:B

    .line 69
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Ltk2;->X:Ljava/lang/Object;

    .line 70
    new-instance p1, Ljava/util/ArrayDeque;

    invoke-direct {p1}, Ljava/util/ArrayDeque;-><init>()V

    iput-object p1, p0, Ltk2;->Y:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ll8;)V
    .locals 1

    const/16 v0, 0x11

    iput-byte v0, p0, Ltk2;->W:B

    .line 66
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    new-instance v0, Lp04;

    .line 67
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 68
    iput-object v0, p0, Ltk2;->Y:Ljava/lang/Object;

    iput-object p1, p0, Ltk2;->X:Ljava/lang/Object;

    invoke-static {}, La24;->l()V

    return-void
.end method

.method public constructor <init>(Lmw;)V
    .locals 1

    const/4 v0, 0x2

    iput-byte v0, p0, Ltk2;->W:B

    .line 74
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 75
    iput-object p1, p0, Ltk2;->X:Ljava/lang/Object;

    const/4 p1, 0x0

    .line 76
    iput-object p1, p0, Ltk2;->Y:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ly40;)V
    .locals 1

    const/4 v0, 0x0

    iput-byte v0, p0, Ltk2;->W:B

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 72
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Ltk2;->X:Ljava/lang/Object;

    .line 73
    sget-object p1, Lrk2;->W:Lrk2;

    invoke-static {p1}, Lfv3;->d(Ljava/lang/Object;)Lyb;

    move-result-object p1

    iput-object p1, p0, Ltk2;->Y:Ljava/lang/Object;

    return-void
.end method

.method public static h()Ltk2;
    .locals 2

    .line 1
    new-instance v0, Ltk2;

    .line 2
    .line 3
    new-instance v1, Ll8;

    .line 4
    .line 5
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    invoke-direct {v0, v1}, Ltk2;-><init>(Ll8;)V

    .line 9
    .line 10
    .line 11
    return-object v0
.end method


# virtual methods
.method public final A(Ljava/lang/Throwable;)V
    .locals 5

    .line 1
    iget-byte v0, p0, Ltk2;->W:B

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    const/4 v2, 0x0

    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 9
    .line 10
    const-string v0, "SurfaceReleaseFuture did not complete nicely."

    .line 11
    .line 12
    invoke-direct {p0, v0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 13
    .line 14
    .line 15
    throw p0

    .line 16
    :pswitch_0
    iget-object v0, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast v0, Lru2;

    .line 19
    .line 20
    iget-object p0, p0, Ltk2;->X:Ljava/lang/Object;

    .line 21
    .line 22
    check-cast p0, Lmj3;

    .line 23
    .line 24
    iget-object v3, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast v3, Lxd2;

    .line 27
    .line 28
    iget-boolean v3, v3, Lxd2;->g:Z

    .line 29
    .line 30
    if-nez v3, :cond_2

    .line 31
    .line 32
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 33
    .line 34
    check-cast p0, Ljava/util/ArrayList;

    .line 35
    .line 36
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    check-cast p0, Lix;

    .line 41
    .line 42
    iget-object p0, p0, Lix;->e:Lmu2;

    .line 43
    .line 44
    const-string v2, "CAPTURE_CONFIG_ID_KEY"

    .line 45
    .line 46
    iget-object p0, p0, Lmu2;->a:Landroid/util/ArrayMap;

    .line 47
    .line 48
    invoke-virtual {p0, v2}, Landroid/util/ArrayMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    if-nez p0, :cond_0

    .line 53
    .line 54
    const/4 p0, -0x1

    .line 55
    goto :goto_0

    .line 56
    :cond_0
    check-cast p0, Ljava/lang/Integer;

    .line 57
    .line 58
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 59
    .line 60
    .line 61
    move-result p0

    .line 62
    :goto_0
    instance-of v2, p1, Lcc1;

    .line 63
    .line 64
    iget-object v3, v0, Lru2;->Y:Lpe;

    .line 65
    .line 66
    if-eqz v2, :cond_1

    .line 67
    .line 68
    check-cast p1, Lcc1;

    .line 69
    .line 70
    new-instance v1, Lxf;

    .line 71
    .line 72
    invoke-direct {v1, p0, p1}, Lxf;-><init>(ILcc1;)V

    .line 73
    .line 74
    .line 75
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 76
    .line 77
    .line 78
    invoke-static {}, Lny3;->a()V

    .line 79
    .line 80
    .line 81
    iget-object p0, v3, Lpe;->Z:Ljava/lang/Object;

    .line 82
    .line 83
    check-cast p0, Lae;

    .line 84
    .line 85
    iget-object p0, p0, Lae;->l:Lpj0;

    .line 86
    .line 87
    invoke-virtual {p0, v1}, Lpj0;->accept(Ljava/lang/Object;)V

    .line 88
    .line 89
    .line 90
    goto :goto_1

    .line 91
    :cond_1
    new-instance v2, Lcc1;

    .line 92
    .line 93
    const-string v4, "Failed to submit capture request"

    .line 94
    .line 95
    invoke-direct {v2, v4, v1, p1}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 96
    .line 97
    .line 98
    new-instance p1, Lxf;

    .line 99
    .line 100
    invoke-direct {p1, p0, v2}, Lxf;-><init>(ILcc1;)V

    .line 101
    .line 102
    .line 103
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 104
    .line 105
    .line 106
    invoke-static {}, Lny3;->a()V

    .line 107
    .line 108
    .line 109
    iget-object p0, v3, Lpe;->Z:Ljava/lang/Object;

    .line 110
    .line 111
    check-cast p0, Lae;

    .line 112
    .line 113
    iget-object p0, p0, Lae;->l:Lpj0;

    .line 114
    .line 115
    invoke-virtual {p0, p1}, Lpj0;->accept(Ljava/lang/Object;)V

    .line 116
    .line 117
    .line 118
    :goto_1
    iget-object p0, v0, Lru2;->X:Lnu0;

    .line 119
    .line 120
    invoke-virtual {p0}, Lnu0;->r()V

    .line 121
    .line 122
    .line 123
    :cond_2
    return-void

    .line 124
    :pswitch_1
    instance-of v0, p1, Lat2;

    .line 125
    .line 126
    new-instance v1, Ljava/lang/StringBuilder;

    .line 127
    .line 128
    const-string v2, "Camera surface session should only fail with request cancellation. Instead failed due to:\n"

    .line 129
    .line 130
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 131
    .line 132
    .line 133
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 134
    .line 135
    .line 136
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 137
    .line 138
    .line 139
    move-result-object p1

    .line 140
    invoke-static {p1, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 141
    .line 142
    .line 143
    iget-object p1, p0, Ltk2;->X:Ljava/lang/Object;

    .line 144
    .line 145
    check-cast p1, Lz50;

    .line 146
    .line 147
    iget-object p0, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 148
    .line 149
    check-cast p0, Landroid/view/Surface;

    .line 150
    .line 151
    new-instance v0, Luf;

    .line 152
    .line 153
    const/4 v1, 0x1

    .line 154
    invoke-direct {v0, v1, p0}, Luf;-><init>(ILandroid/view/Surface;)V

    .line 155
    .line 156
    .line 157
    invoke-interface {p1, v0}, Lz50;->accept(Ljava/lang/Object;)V

    .line 158
    .line 159
    .line 160
    return-void

    .line 161
    :pswitch_2
    instance-of p1, p1, Lat2;

    .line 162
    .line 163
    const/4 v0, 0x0

    .line 164
    if-eqz p1, :cond_3

    .line 165
    .line 166
    iget-object p0, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 167
    .line 168
    check-cast p0, Lfn;

    .line 169
    .line 170
    invoke-virtual {p0, v2}, Lfn;->cancel(Z)Z

    .line 171
    .line 172
    .line 173
    move-result p0

    .line 174
    invoke-static {v0, p0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 175
    .line 176
    .line 177
    goto :goto_2

    .line 178
    :cond_3
    iget-object p0, p0, Ltk2;->X:Ljava/lang/Object;

    .line 179
    .line 180
    check-cast p0, Lcn;

    .line 181
    .line 182
    invoke-virtual {p0, v0}, Lcn;->b(Ljava/lang/Object;)Z

    .line 183
    .line 184
    .line 185
    move-result p0

    .line 186
    invoke-static {v0, p0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 187
    .line 188
    .line 189
    :goto_2
    return-void

    .line 190
    :pswitch_3
    iget-object p0, p0, Ltk2;->X:Ljava/lang/Object;

    .line 191
    .line 192
    check-cast p0, Lts2;

    .line 193
    .line 194
    iget-byte p0, p0, Lts2;->f:B

    .line 195
    .line 196
    const-string v0, "SurfaceProcessorNode"

    .line 197
    .line 198
    if-ne p0, v1, :cond_4

    .line 199
    .line 200
    instance-of v1, p1, Ljava/util/concurrent/CancellationException;

    .line 201
    .line 202
    if-eqz v1, :cond_4

    .line 203
    .line 204
    const-string p0, "Downstream VideoCapture failed to provide Surface."

    .line 205
    .line 206
    invoke-static {v0, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 207
    .line 208
    .line 209
    goto :goto_3

    .line 210
    :cond_4
    invoke-static {p0}, Lq20;->d(I)Ljava/lang/String;

    .line 211
    .line 212
    .line 213
    move-result-object p0

    .line 214
    const-string v1, "Downstream node failed to provide Surface. Target: "

    .line 215
    .line 216
    invoke-virtual {v1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 217
    .line 218
    .line 219
    move-result-object p0

    .line 220
    invoke-static {v0, p0, p1}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 221
    .line 222
    .line 223
    :goto_3
    return-void

    .line 224
    nop

    .line 225
    :pswitch_data_0
    .packed-switch 0x3
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final a(Landroid/os/IBinder;)Ljava/lang/Object;
    .locals 5

    .line 1
    sget v0, Ltl3;->e:I

    .line 2
    .line 3
    const/4 v0, 0x2

    .line 4
    const/4 v1, 0x0

    .line 5
    if-nez p1, :cond_0

    .line 6
    .line 7
    move-object v3, v1

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    const-string v2, "com.google.android.auth.IAuthManagerService"

    .line 10
    .line 11
    invoke-interface {p1, v2}, Landroid/os/IBinder;->queryLocalInterface(Ljava/lang/String;)Landroid/os/IInterface;

    .line 12
    .line 13
    .line 14
    move-result-object v3

    .line 15
    instance-of v4, v3, Lcn3;

    .line 16
    .line 17
    if-eqz v4, :cond_1

    .line 18
    .line 19
    check-cast v3, Lcn3;

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_1
    new-instance v3, Lek3;

    .line 23
    .line 24
    invoke-direct {v3, p1, v2, v0}, Lmd3;-><init>(Landroid/os/IBinder;Ljava/lang/String;B)V

    .line 25
    .line 26
    .line 27
    :goto_0
    iget-object p1, p0, Ltk2;->X:Ljava/lang/Object;

    .line 28
    .line 29
    check-cast p1, Ljava/lang/String;

    .line 30
    .line 31
    iget-object p0, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast p0, Landroid/os/Bundle;

    .line 34
    .line 35
    check-cast v3, Lek3;

    .line 36
    .line 37
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    invoke-static {}, Landroid/os/Parcel;->obtain()Landroid/os/Parcel;

    .line 41
    .line 42
    .line 43
    move-result-object v2

    .line 44
    iget-object v4, v3, Lmd3;->f:Ljava/lang/String;

    .line 45
    .line 46
    invoke-virtual {v2, v4}, Landroid/os/Parcel;->writeInterfaceToken(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v2, p1}, Landroid/os/Parcel;->writeString(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    invoke-static {v2, p0}, Lni3;->b(Landroid/os/Parcel;Landroid/os/Parcelable;)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {v3, v0, v2}, Lmd3;->g(ILandroid/os/Parcel;)Landroid/os/Parcel;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    sget-object p1, Landroid/os/Bundle;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 60
    .line 61
    invoke-static {p0, p1}, Lni3;->a(Landroid/os/Parcel;Landroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 62
    .line 63
    .line 64
    move-result-object p1

    .line 65
    check-cast p1, Landroid/os/Bundle;

    .line 66
    .line 67
    invoke-virtual {p0}, Landroid/os/Parcel;->recycle()V

    .line 68
    .line 69
    .line 70
    if-eqz p1, :cond_3

    .line 71
    .line 72
    const-string p0, "Error"

    .line 73
    .line 74
    invoke-virtual {p1, p0}, Landroid/os/BaseBundle;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    const-string v0, "booleanResult"

    .line 79
    .line 80
    invoke-virtual {p1, v0}, Landroid/os/BaseBundle;->getBoolean(Ljava/lang/String;)Z

    .line 81
    .line 82
    .line 83
    move-result p1

    .line 84
    if-eqz p1, :cond_2

    .line 85
    .line 86
    return-object v1

    .line 87
    :cond_2
    new-instance p1, Ljr;

    .line 88
    .line 89
    const/4 v0, 0x4

    .line 90
    invoke-direct {p1, p0, v0}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 91
    .line 92
    .line 93
    throw p1

    .line 94
    :cond_3
    sget-object p0, Lf11;->c:Lcc;

    .line 95
    .line 96
    const/4 p1, 0x0

    .line 97
    new-array p1, p1, [Ljava/lang/Object;

    .line 98
    .line 99
    const-string v0, "Service call returned null."

    .line 100
    .line 101
    invoke-virtual {p0, v0, p1}, Lcc;->q(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 102
    .line 103
    .line 104
    const-string p0, "Service unavailable."

    .line 105
    .line 106
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    return-object v1
.end method

.method public final b(Ls60;)Ljava/lang/Object;
    .locals 5

    .line 1
    iget-object v0, p0, Ltk2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ly40;

    .line 4
    .line 5
    instance-of v1, p1, Lsk2;

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    move-object v1, p1

    .line 10
    check-cast v1, Lsk2;

    .line 11
    .line 12
    iget v2, v1, Lsk2;->Y:I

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
    iput v2, v1, Lsk2;->Y:I

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    new-instance v1, Lsk2;

    .line 25
    .line 26
    invoke-direct {v1, p0, p1}, Lsk2;-><init>(Ltk2;Ls60;)V

    .line 27
    .line 28
    .line 29
    :goto_0
    iget-object p1, v1, Lsk2;->W:Ljava/lang/Object;

    .line 30
    .line 31
    iget v2, v1, Lsk2;->Y:I

    .line 32
    .line 33
    const/4 v3, 0x0

    .line 34
    const/4 v4, 0x1

    .line 35
    if-eqz v2, :cond_2

    .line 36
    .line 37
    if-ne v2, v4, :cond_1

    .line 38
    .line 39
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    goto :goto_1

    .line 43
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 44
    .line 45
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    return-object v3

    .line 49
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    iget-object p1, v0, Ly40;->a:Lju1;

    .line 53
    .line 54
    iput v4, v1, Lsk2;->Y:I

    .line 55
    .line 56
    invoke-virtual {p1, v1}, Lju1;->a(Lq60;)Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    sget-object v1, Lq70;->W:Lq70;

    .line 61
    .line 62
    if-ne p1, v1, :cond_3

    .line 63
    .line 64
    return-object v1

    .line 65
    :cond_3
    :goto_1
    iget-object p0, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 66
    .line 67
    check-cast p0, Lyb;

    .line 68
    .line 69
    sget-object p1, Lrk2;->W:Lrk2;

    .line 70
    .line 71
    sget-object v1, Lrk2;->X:Lrk2;

    .line 72
    .line 73
    invoke-virtual {p0, p1, v1}, Lyb;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    move-result p0

    .line 77
    if-nez p0, :cond_4

    .line 78
    .line 79
    iget-object p0, v0, Ly40;->a:Lju1;

    .line 80
    .line 81
    invoke-virtual {p0, v3}, Lju1;->b(Ljava/lang/Object;)V

    .line 82
    .line 83
    .line 84
    :cond_4
    sget-object p0, Ln13;->a:Ln13;

    .line 85
    .line 86
    return-object p0
.end method

.method public final c(ILdt;Ljava/util/ArrayList;Ljava/util/ArrayList;Lhr;ILandroid/util/Range;ZZ)Liq2;
    .locals 30

    move-object/from16 v0, p0

    move-object/from16 v1, p2

    move/from16 v8, p8

    const/4 v12, 0x0

    .line 1
    invoke-static {v12}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v9

    .line 2
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p7 .. p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 3
    new-instance v2, Ljava/util/ArrayList;

    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 4
    invoke-interface {v1}, Ldt;->r()Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    new-instance v4, Ljava/util/LinkedHashMap;

    invoke-direct {v4}, Ljava/util/LinkedHashMap;-><init>()V

    .line 6
    new-instance v5, Ljava/util/LinkedHashMap;

    invoke-direct {v5}, Ljava/util/LinkedHashMap;-><init>()V

    .line 7
    invoke-virtual/range {p4 .. p4}, Ljava/util/ArrayList;->size()I

    move-result v6

    move v7, v12

    :goto_0
    if-ge v7, v6, :cond_7

    move-object/from16 v10, p4

    invoke-virtual {v10, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v11

    add-int/lit8 v7, v7, 0x1

    check-cast v11, Lk23;

    .line 8
    iget-object v14, v11, Lk23;->j:Lqf;

    if-eqz v14, :cond_6

    .line 9
    iget-object v15, v0, Ltk2;->Y:Ljava/lang/Object;

    check-cast v15, Lzv;

    if-eqz v15, :cond_5

    .line 10
    iget-object v12, v11, Lk23;->i:Lm33;

    invoke-interface {v12}, Lpc1;->q()I

    move-result v12

    const/16 v16, 0x0

    .line 11
    invoke-virtual {v11}, Lk23;->d()Landroid/util/Size;

    move-result-object v13

    if-eqz v13, :cond_4

    move/from16 v17, v6

    .line 12
    iget-object v6, v11, Lk23;->i:Lm33;

    .line 13
    invoke-interface {v6}, Lm33;->u()Ljq2;

    move-result-object v6

    move/from16 v18, v7

    .line 14
    iget-object v7, v15, Lzv;->e:Ljava/util/Map;

    invoke-interface {v7, v3}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    move-result v7

    .line 15
    const-string v10, "No such camera id in supported combination list: "

    invoke-virtual {v10, v3}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v10

    .line 16
    invoke-static {v10, v7}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 17
    iget-object v7, v15, Lzv;->c:Ljava/lang/Object;

    monitor-enter v7

    :try_start_0
    iget-object v10, v15, Lzv;->e:Ljava/util/Map;

    invoke-interface {v10, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v10

    check-cast v10, Lis2;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    monitor-exit v7

    if-eqz v10, :cond_3

    move/from16 v15, p1

    .line 18
    invoke-virtual {v10, v15, v12, v13, v6}, Lis2;->p(IILandroid/util/Size;Ljq2;)Lns2;

    move-result-object v20

    .line 19
    iget-object v6, v11, Lk23;->i:Lm33;

    invoke-interface {v6}, Lpc1;->q()I

    move-result v21

    .line 20
    invoke-virtual {v11}, Lk23;->d()Landroid/util/Size;

    move-result-object v22

    invoke-virtual/range {v22 .. v22}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    iget-object v6, v14, Lqf;->c:Lzi0;

    .line 22
    new-instance v7, Ljava/util/ArrayList;

    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 23
    instance-of v10, v11, Lgq2;

    if-eqz v10, :cond_0

    .line 24
    move-object v10, v11

    check-cast v10, Lgq2;

    .line 25
    iget-object v10, v10, Lgq2;->w:Lf83;

    .line 26
    iget-object v10, v10, Lf83;->W:Ljava/util/HashSet;

    .line 27
    invoke-virtual {v10}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    move-result-object v10

    :goto_1
    invoke-interface {v10}, Ljava/util/Iterator;->hasNext()Z

    move-result v12

    if-eqz v12, :cond_1

    invoke-interface {v10}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v12

    check-cast v12, Lk23;

    .line 28
    iget-object v12, v12, Lk23;->i:Lm33;

    .line 29
    invoke-interface {v12}, Lm33;->w()Lo33;

    move-result-object v12

    invoke-virtual {v7, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    goto :goto_1

    .line 30
    :cond_0
    iget-object v10, v11, Lk23;->i:Lm33;

    .line 31
    invoke-interface {v10}, Lm33;->w()Lo33;

    move-result-object v10

    invoke-virtual {v7, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 32
    :cond_1
    iget-object v10, v14, Lqf;->f:Lyp;

    .line 33
    iget-object v12, v11, Lk23;->i:Lm33;

    .line 34
    sget-object v13, Lm33;->J:Lce;

    invoke-interface {v12, v13, v9}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v12

    check-cast v12, Ljava/lang/Integer;

    invoke-virtual {v12}, Ljava/lang/Integer;->intValue()I

    move-result v26

    .line 35
    iget-object v12, v11, Lk23;->i:Lm33;

    .line 36
    sget-object v13, Lqf;->h:Landroid/util/Range;

    move-object/from16 v23, v6

    .line 37
    sget-object v6, Lm33;->K:Lce;

    invoke-interface {v12, v6, v13}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v6

    move-object/from16 v27, v6

    check-cast v27, Landroid/util/Range;

    if-eqz v27, :cond_2

    .line 38
    iget-object v6, v11, Lk23;->i:Lm33;

    .line 39
    sget-object v12, Lm33;->L:Lce;

    sget-object v13, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    invoke-interface {v6, v12, v13}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v6

    check-cast v6, Ljava/lang/Boolean;

    invoke-static {v6}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    invoke-virtual {v6}, Ljava/lang/Boolean;->booleanValue()Z

    move-result v28

    .line 40
    iget-object v6, v11, Lk23;->i:Lm33;

    .line 41
    invoke-virtual {v11}, Lk23;->d()Landroid/util/Size;

    move-result-object v12

    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    invoke-interface {v6, v12}, Lm33;->z(Landroid/util/Size;)I

    move-result v29

    .line 43
    new-instance v19, Lqd;

    move-object/from16 v24, v7

    move-object/from16 v25, v10

    invoke-direct/range {v19 .. v29}, Lqd;-><init>(Lns2;ILandroid/util/Size;Lzi0;Ljava/util/List;Lb50;ILandroid/util/Range;ZI)V

    move-object/from16 v6, v19

    .line 44
    invoke-virtual {v2, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 45
    invoke-interface {v5, v6, v11}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 46
    invoke-interface {v4, v11, v14}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    move/from16 v6, v17

    move/from16 v7, v18

    goto/16 :goto_0

    .line 47
    :cond_2
    const-string v0, "Required value was null."

    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    return-object v16

    .line 48
    :cond_3
    const-string v0, "No such camera id in supported combination list: "

    invoke-virtual {v0, v3}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    .line 49
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    return-object v16

    :catchall_0
    move-exception v0

    .line 50
    monitor-exit v7

    throw v0

    .line 51
    :cond_4
    const-string v0, "Attached surface resolution cannot be null for already attached use cases."

    .line 52
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    return-object v16

    :cond_5
    const/16 v16, 0x0

    .line 53
    const-string v0, "Required value was null."

    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    return-object v16

    :cond_6
    const/16 v16, 0x0

    .line 54
    const-string v0, "Attached stream spec cannot be null for already attached use cases."

    .line 55
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    return-object v16

    :cond_7
    const/16 v16, 0x0

    .line 56
    new-instance v12, Landroid/util/Pair;

    invoke-direct {v12, v4, v5}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 57
    iget-object v2, v12, Landroid/util/Pair;->second:Ljava/lang/Object;

    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    move-object v13, v2

    check-cast v13, Ljava/util/Map;

    .line 58
    sget-object v2, Lfr;->c:Lce;

    sget-object v3, Lp33;->a:Ln33;

    move-object/from16 v4, p5

    invoke-interface {v4, v2, v3}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v2

    move-object v3, v2

    check-cast v3, Lp33;

    .line 59
    iget-object v2, v0, Ltk2;->X:Ljava/lang/Object;

    move-object v4, v2

    check-cast v4, Lmw;

    const/4 v7, 0x0

    move-object/from16 v2, p3

    move/from16 v5, p6

    move-object/from16 v6, p7

    .line 60
    invoke-static/range {v2 .. v7}, Llw;->y(Ljava/util/ArrayList;Lp33;Lmw;ILandroid/util/Range;Lb50;)Ljava/util/HashMap;

    move-result-object v3

    .line 61
    invoke-interface {v1}, Ldt;->r()Ljava/lang/String;

    move-result-object v4

    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 62
    new-instance v14, Ljava/util/LinkedHashMap;

    invoke-direct {v14}, Ljava/util/LinkedHashMap;-><init>()V

    .line 63
    invoke-virtual {v2}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v5

    if-nez v5, :cond_49

    .line 64
    new-instance v5, Ljava/util/LinkedHashMap;

    invoke-direct {v5}, Ljava/util/LinkedHashMap;-><init>()V

    .line 65
    new-instance v6, Ljava/util/LinkedHashMap;

    invoke-direct {v6}, Ljava/util/LinkedHashMap;-><init>()V

    .line 66
    :try_start_1
    invoke-interface {v1}, Ldt;->H()Landroid/graphics/Rect;

    move-result-object v7
    :try_end_1
    .catch Ljava/lang/NullPointerException; {:try_start_1 .. :try_end_1} :catch_0

    goto :goto_2

    :catch_0
    move-object/from16 v7, v16

    .line 67
    :goto_2
    new-instance v10, Las2;

    if-eqz v7, :cond_8

    .line 68
    invoke-static {v7}, Lwy2;->g(Landroid/graphics/Rect;)Landroid/util/Size;

    move-result-object v7

    goto :goto_3

    :cond_8
    move-object/from16 v7, v16

    .line 69
    :goto_3
    invoke-direct {v10, v1, v7}, Las2;-><init>(Ldt;Landroid/util/Size;)V

    .line 70
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    move-result v7

    const/4 v11, 0x0

    :goto_4
    if-ge v11, v7, :cond_a

    invoke-virtual {v2, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v17

    add-int/lit8 v11, v11, 0x1

    move/from16 p4, v7

    move-object/from16 v7, v17

    check-cast v7, Lk23;

    .line 71
    invoke-virtual {v3, v7}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v17

    if-eqz v17, :cond_9

    move/from16 p5, v11

    move-object/from16 v11, v17

    check-cast v11, Lhw;

    .line 72
    iget-object v15, v11, Lhw;->a:Lm33;

    .line 73
    iget-object v11, v11, Lhw;->b:Lm33;

    .line 74
    invoke-virtual {v7, v1, v15, v11}, Lk23;->r(Ldt;Lm33;Lm33;)Lm33;

    move-result-object v11

    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 75
    invoke-interface {v5, v11, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 76
    invoke-virtual {v10, v11}, Las2;->b(Lm33;)Ljava/util/List;

    move-result-object v7

    invoke-interface {v6, v11, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    move/from16 v7, p4

    move/from16 v11, p5

    goto :goto_4

    .line 77
    :cond_9
    const-string v0, "Required value was null."

    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    return-object v16

    .line 78
    :cond_a
    new-instance v7, Lpj;

    const/16 v10, 0x12

    invoke-direct {v7, v3, v1, v10}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    invoke-static {v2, v7}, Lgz3;->b(Ljava/util/ArrayList;Lkotlin/jvm/functions/Function1;)Le63;

    move-result-object v1

    .line 79
    iget-object v0, v0, Ltk2;->Y:Ljava/lang/Object;

    check-cast v0, Lzv;

    if-eqz v0, :cond_48

    .line 80
    new-instance v15, Ljava/util/ArrayList;

    invoke-interface {v13}, Ljava/util/Map;->keySet()Ljava/util/Set;

    move-result-object v3

    invoke-direct {v15, v3}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 81
    invoke-static {v2}, Lgz3;->a(Ljava/util/AbstractCollection;)Z

    move-result v2

    .line 82
    iget-object v3, v0, Lzv;->e:Ljava/util/Map;

    invoke-interface {v3, v4}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    move-result v3

    .line 83
    const-string v7, "No such camera id in supported combination list: "

    invoke-virtual {v7, v4}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v7

    .line 84
    invoke-static {v7, v3}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 85
    iget-object v3, v0, Lzv;->c:Ljava/lang/Object;

    monitor-enter v3

    :try_start_2
    iget-object v0, v0, Lzv;->e:Ljava/util/Map;

    invoke-interface {v0, v4}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v0

    move-object v7, v0

    check-cast v7, Lis2;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    monitor-exit v3

    if-eqz v7, :cond_47

    .line 86
    iget-object v0, v7, Lis2;->y:Lkg0;

    .line 87
    iget-object v3, v0, Lkg0;->d:Ljava/lang/Object;

    .line 88
    monitor-enter v3

    :try_start_3
    invoke-virtual {v0}, Lkg0;->a()Landroid/util/Size;

    move-result-object v4

    iput-object v4, v0, Lkg0;->g:Landroid/util/Size;
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    monitor-exit v3

    .line 89
    iget-object v0, v7, Lis2;->v:Lwf;

    if-nez v0, :cond_b

    .line 90
    invoke-virtual {v7}, Lis2;->b()V

    goto :goto_5

    .line 91
    :cond_b
    iget-object v0, v7, Lis2;->y:Lkg0;

    invoke-virtual {v0}, Lkg0;->c()Landroid/util/Size;

    move-result-object v20

    .line 92
    invoke-virtual {v7}, Lis2;->l()Lwf;

    move-result-object v0

    .line 93
    iget-object v0, v0, Lwf;->a:Landroid/util/Size;

    .line 94
    invoke-virtual {v7}, Lis2;->l()Lwf;

    move-result-object v3

    .line 95
    iget-object v3, v3, Lwf;->b:Ljava/util/LinkedHashMap;

    .line 96
    invoke-virtual {v7}, Lis2;->l()Lwf;

    move-result-object v4

    .line 97
    iget-object v4, v4, Lwf;->d:Ljava/util/LinkedHashMap;

    .line 98
    invoke-virtual {v7}, Lis2;->l()Lwf;

    move-result-object v10

    .line 99
    iget-object v10, v10, Lwf;->e:Landroid/util/Size;

    .line 100
    invoke-virtual {v7}, Lis2;->l()Lwf;

    move-result-object v11

    .line 101
    iget-object v11, v11, Lwf;->f:Ljava/util/LinkedHashMap;

    move-object/from16 v18, v0

    .line 102
    invoke-virtual {v7}, Lis2;->l()Lwf;

    move-result-object v0

    .line 103
    iget-object v0, v0, Lwf;->g:Ljava/util/LinkedHashMap;

    move-object/from16 v24, v0

    .line 104
    invoke-virtual {v7}, Lis2;->l()Lwf;

    move-result-object v0

    .line 105
    iget-object v0, v0, Lwf;->h:Ljava/util/LinkedHashMap;

    move-object/from16 v25, v0

    .line 106
    invoke-virtual {v7}, Lis2;->l()Lwf;

    move-result-object v0

    .line 107
    iget-object v0, v0, Lwf;->i:Ljava/util/LinkedHashMap;

    .line 108
    new-instance v17, Lwf;

    move-object/from16 v26, v0

    move-object/from16 v19, v3

    move-object/from16 v21, v4

    move-object/from16 v22, v10

    move-object/from16 v23, v11

    invoke-direct/range {v17 .. v26}, Lwf;-><init>(Landroid/util/Size;Ljava/util/LinkedHashMap;Landroid/util/Size;Ljava/util/LinkedHashMap;Landroid/util/Size;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;)V

    move-object/from16 v0, v17

    .line 109
    iput-object v0, v7, Lis2;->v:Lwf;

    .line 110
    :goto_5
    sget-object v0, Lp31;->f:Landroid/util/Range;

    .line 111
    invoke-virtual {v6}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    move-result-object v0

    .line 112
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 113
    new-instance v3, Ljava/util/ArrayList;

    const/16 v4, 0xa

    invoke-static {v15, v4}, Lr20;->m(Ljava/lang/Iterable;I)I

    move-result v10

    invoke-direct {v3, v10}, Ljava/util/ArrayList;-><init>(I)V

    .line 114
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    move-result v10

    const/4 v11, 0x0

    :goto_6
    if-ge v11, v10, :cond_c

    invoke-virtual {v15, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v17

    add-int/lit8 v11, v11, 0x1

    .line 115
    move-object/from16 v4, v17

    check-cast v4, Lqd;

    .line 116
    iget v4, v4, Lqd;->g:I

    .line 117
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v4

    .line 118
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    goto :goto_6

    .line 119
    :cond_c
    new-instance v4, Ljava/util/ArrayList;

    const/16 v10, 0xa

    invoke-static {v0, v10}, Lr20;->m(Ljava/lang/Iterable;I)I

    move-result v11

    invoke-direct {v4, v11}, Ljava/util/ArrayList;-><init>(I)V

    .line 120
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v0

    :goto_7
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    move-result v10

    if-eqz v10, :cond_d

    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v10

    .line 121
    check-cast v10, Lm33;

    .line 122
    sget-object v11, Lm33;->J:Lce;

    invoke-interface {v10, v11, v9}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v10

    check-cast v10, Ljava/lang/Integer;

    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 123
    invoke-virtual {v4, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    goto :goto_7

    .line 124
    :cond_d
    invoke-static {v3, v4}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    move-result-object v0

    .line 125
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v3

    const/4 v4, 0x1

    if-nez v3, :cond_f

    .line 126
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    move-result v3

    const/4 v10, 0x0

    :cond_e
    if-ge v10, v3, :cond_f

    invoke-virtual {v0, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v11

    add-int/lit8 v10, v10, 0x1

    check-cast v11, Ljava/lang/Number;

    invoke-virtual {v11}, Ljava/lang/Number;->intValue()I

    move-result v11

    if-ne v11, v4, :cond_e

    move v3, v4

    goto :goto_8

    :cond_f
    const/4 v3, 0x0

    :goto_8
    if-eqz v3, :cond_11

    .line 127
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v10

    if-nez v10, :cond_11

    .line 128
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    move-result v10

    const/4 v11, 0x0

    :goto_9
    if-ge v11, v10, :cond_11

    invoke-virtual {v0, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v17

    add-int/lit8 v11, v11, 0x1

    check-cast v17, Ljava/lang/Number;

    move-object/from16 p2, v0

    invoke-virtual/range {v17 .. v17}, Ljava/lang/Number;->intValue()I

    move-result v0

    if-ne v0, v4, :cond_10

    move-object/from16 v0, p2

    goto :goto_9

    .line 129
    :cond_10
    const-string v0, "All sessionTypes should be high-speed when any of them is high-speed"

    .line 130
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    return-object v16

    :cond_11
    if-eqz v3, :cond_16

    .line 131
    iget-object v0, v7, Lis2;->C:Lp31;

    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 132
    invoke-virtual {v6}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    move-result-object v10

    invoke-static {v10}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    move-result-object v10

    invoke-static {v10}, Lp31;->a(Ljava/util/List;)Ljava/util/List;

    move-result-object v10

    .line 133
    new-instance v11, Ljava/util/ArrayList;

    invoke-direct {v11}, Ljava/util/ArrayList;-><init>()V

    .line 134
    invoke-interface {v10}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v10

    :goto_a
    invoke-interface {v10}, Ljava/util/Iterator;->hasNext()Z

    move-result v17

    if-eqz v17, :cond_13

    invoke-interface {v10}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v4

    move/from16 p3, v2

    move-object v2, v4

    check-cast v2, Landroid/util/Size;

    move/from16 p4, v3

    .line 135
    iget-object v3, v0, Lp31;->e:Lxt2;

    invoke-virtual {v3}, Lxt2;->getValue()Ljava/lang/Object;

    move-result-object v3

    check-cast v3, Ljava/util/List;

    .line 136
    invoke-interface {v3, v2}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    move-result v2

    if-eqz v2, :cond_12

    .line 137
    invoke-virtual {v11, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    :cond_12
    move/from16 v2, p3

    move/from16 v3, p4

    goto :goto_a

    :cond_13
    move/from16 p3, v2

    move/from16 p4, v3

    .line 138
    new-instance v0, Ljava/util/LinkedHashMap;

    invoke-interface {v6}, Ljava/util/Map;->size()I

    move-result v2

    invoke-static {v2}, Lfp1;->d(I)I

    move-result v2

    invoke-direct {v0, v2}, Ljava/util/LinkedHashMap;-><init>(I)V

    .line 139
    invoke-virtual {v6}, Ljava/util/LinkedHashMap;->entrySet()Ljava/util/Set;

    move-result-object v2

    .line 140
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v2

    :goto_b
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    move-result v3

    if-eqz v3, :cond_17

    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v3

    .line 141
    check-cast v3, Ljava/util/Map$Entry;

    .line 142
    invoke-interface {v3}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v4

    .line 143
    invoke-interface {v3}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    move-result-object v3

    check-cast v3, Ljava/util/List;

    .line 144
    new-instance v10, Ljava/util/ArrayList;

    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 145
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v3

    :goto_c
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    move-result v17

    if-eqz v17, :cond_15

    move-object/from16 p5, v2

    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v2

    move-object/from16 p6, v3

    move-object v3, v2

    check-cast v3, Landroid/util/Size;

    .line 146
    invoke-virtual {v11, v3}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    move-result v3

    if-eqz v3, :cond_14

    .line 147
    invoke-virtual {v10, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    :cond_14
    move-object/from16 v2, p5

    move-object/from16 v3, p6

    goto :goto_c

    .line 148
    :cond_15
    invoke-interface {v0, v4, v10}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    goto :goto_b

    :cond_16
    move/from16 p3, v2

    move/from16 p4, v3

    move-object v0, v6

    .line 149
    :cond_17
    sget-object v2, Lkq2;->a:Lce;

    .line 150
    invoke-virtual {v6}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    move-result-object v2

    invoke-static {v2}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    move-result-object v2

    .line 151
    invoke-static {v15, v2}, Lkq2;->a(Ljava/util/ArrayList;Ljava/util/List;)Z

    move-result v2

    .line 152
    iget-object v3, v7, Lis2;->D:Ljava/util/List;

    .line 153
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    move-result v4

    if-nez v4, :cond_1d

    if-eqz v2, :cond_1d

    .line 154
    new-instance v2, Ljava/util/LinkedHashMap;

    invoke-interface {v0}, Ljava/util/Map;->size()I

    move-result v4

    invoke-static {v4}, Lfp1;->d(I)I

    move-result v4

    invoke-direct {v2, v4}, Ljava/util/LinkedHashMap;-><init>(I)V

    .line 155
    invoke-interface {v0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    move-result-object v0

    .line 156
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v0

    :goto_d
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    move-result v4

    if-eqz v4, :cond_1c

    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v4

    .line 157
    check-cast v4, Ljava/util/Map$Entry;

    .line 158
    invoke-interface {v4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v10

    .line 159
    invoke-interface {v4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v11

    check-cast v11, Lm33;

    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    move-result-object v4

    check-cast v4, Ljava/util/List;

    .line 160
    instance-of v6, v11, Lbc1;

    if-eqz v6, :cond_1a

    .line 161
    check-cast v11, Lbc1;

    .line 162
    sget-object v6, Lbc1;->X:Lce;

    invoke-interface {v11, v6}, Lab2;->h(Lce;)Z

    move-result v17

    if-eqz v17, :cond_1a

    .line 163
    invoke-interface {v11, v6}, Lab2;->e(Lce;)Ljava/lang/Object;

    move-result-object v6

    check-cast v6, Ljava/lang/Integer;

    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    move-result v6

    move-object/from16 p6, v0

    const/4 v0, 0x2

    if-ne v6, v0, :cond_1b

    .line 164
    sget-object v6, Lm33;->N:Lce;

    sget-object v0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    invoke-interface {v11, v6, v0}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Ljava/lang/Boolean;

    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    move-result v0

    if-nez v0, :cond_1b

    .line 165
    new-instance v0, Ljava/util/ArrayList;

    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 166
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v4

    :cond_18
    :goto_e
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    move-result v6

    if-eqz v6, :cond_19

    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v6

    move-object v11, v6

    check-cast v11, Landroid/util/Size;

    .line 167
    invoke-interface {v3, v11}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    move-result v11

    if-eqz v11, :cond_18

    .line 168
    invoke-virtual {v0, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    goto :goto_e

    :cond_19
    move-object v4, v0

    goto :goto_f

    :cond_1a
    move-object/from16 p6, v0

    .line 169
    :cond_1b
    :goto_f
    invoke-interface {v2, v10, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    move-object/from16 v0, p6

    goto :goto_d

    :cond_1c
    move-object/from16 v17, v2

    goto :goto_10

    :cond_1d
    move-object v6, v0

    move-object/from16 v17, v6

    .line 170
    :goto_10
    invoke-interface/range {v17 .. v17}, Ljava/util/Map;->keySet()Ljava/util/Set;

    move-result-object v0

    invoke-static {v0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    move-result-object v2

    .line 171
    new-instance v3, Ljava/util/ArrayList;

    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 172
    new-instance v0, Ljava/util/ArrayList;

    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 173
    invoke-interface {v2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object v4

    :cond_1e
    :goto_11
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    move-result v6

    if-eqz v6, :cond_1f

    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v6

    check-cast v6, Lm33;

    .line 174
    sget-object v10, Lm33;->I:Lce;

    invoke-interface {v6, v10, v9}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v6

    check-cast v6, Ljava/lang/Integer;

    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 175
    invoke-virtual {v0, v6}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    move-result v10

    if-nez v10, :cond_1e

    .line 176
    invoke-virtual {v0, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    goto :goto_11

    .line 177
    :cond_1f
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    move-result v4

    const/4 v6, 0x1

    if-le v4, v6, :cond_20

    invoke-static {v0}, Ljava/util/Collections;->sort(Ljava/util/List;)V

    .line 178
    :cond_20
    invoke-static {v0}, Ljava/util/Collections;->reverse(Ljava/util/List;)V

    .line 179
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    move-result v4

    const/4 v10, 0x0

    :cond_21
    if-ge v10, v4, :cond_23

    invoke-virtual {v0, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v11

    add-int/lit8 v10, v10, 0x1

    check-cast v11, Ljava/lang/Number;

    invoke-virtual {v11}, Ljava/lang/Number;->intValue()I

    move-result v11

    .line 180
    invoke-interface {v2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object v18

    :goto_12
    invoke-interface/range {v18 .. v18}, Ljava/util/Iterator;->hasNext()Z

    move-result v19

    if-eqz v19, :cond_21

    invoke-interface/range {v18 .. v18}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v19

    move-object/from16 v6, v19

    check-cast v6, Lm33;

    move-object/from16 p6, v0

    .line 181
    sget-object v0, Lm33;->I:Lce;

    invoke-interface {v6, v0, v9}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Ljava/lang/Integer;

    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    move-result v0

    if-ne v11, v0, :cond_22

    .line 182
    invoke-interface {v2, v6}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    move-result v0

    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v0

    invoke-virtual {v3, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    :cond_22
    move-object/from16 v0, p6

    goto :goto_12

    .line 183
    :cond_23
    iget-object v0, v7, Lis2;->B:Lw5;

    invoke-virtual {v0, v15, v2, v3}, Lw5;->k(Ljava/util/ArrayList;Ljava/util/List;Ljava/util/List;)Ljava/util/LinkedHashMap;

    move-result-object v4

    .line 184
    const-string v0, "CXCP"

    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_24

    .line 185
    const-string v0, "CXCP"

    .line 186
    new-instance v6, Ljava/lang/StringBuilder;

    const-string v9, "resolvedDynamicRanges = "

    invoke-direct {v6, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v6

    .line 187
    invoke-static {v0, v6}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 188
    :cond_24
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    move-result v0

    const/4 v6, 0x0

    :cond_25
    const/16 v9, 0x1005

    if-ge v6, v0, :cond_26

    invoke-virtual {v15, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v10

    add-int/lit8 v6, v6, 0x1

    check-cast v10, Lqd;

    .line 189
    iget v10, v10, Lqd;->b:I

    if-ne v10, v9, :cond_25

    goto :goto_13

    .line 190
    :cond_26
    invoke-interface/range {v17 .. v17}, Ljava/util/Map;->keySet()Ljava/util/Set;

    move-result-object v0

    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    move-result-object v0

    :cond_27
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    move-result v6

    if-eqz v6, :cond_28

    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v6

    check-cast v6, Lm33;

    .line 191
    invoke-interface {v6}, Lpc1;->q()I

    move-result v6

    if-ne v6, v9, :cond_27

    :goto_13
    const/4 v6, 0x1

    goto :goto_14

    :cond_28
    const/4 v6, 0x0

    :goto_14
    if-eqz p9, :cond_29

    .line 192
    sget-object v0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    sget-object v9, Lqf;->h:Landroid/util/Range;

    .line 193
    new-instance v10, Li12;

    invoke-direct {v10, v0, v9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    move-object/from16 p7, v2

    move-object/from16 v18, v3

    move-object/from16 p6, v4

    goto/16 :goto_1a

    .line 194
    :cond_29
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    move-result v0

    move-object/from16 v9, v16

    const/4 v10, 0x0

    :goto_15
    if-ge v10, v0, :cond_2b

    invoke-virtual {v15, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v11

    add-int/lit8 v10, v10, 0x1

    check-cast v11, Lqd;

    .line 195
    iget-boolean v11, v11, Lqd;->i:Z

    move/from16 p6, v0

    if-eqz v9, :cond_2a

    .line 196
    invoke-static {v11}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v0

    .line 197
    invoke-virtual {v9, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-nez v0, :cond_2a

    .line 198
    const-string v0, "All isStrictFpsRequired should be the same"

    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    return-object v16

    .line 199
    :cond_2a
    invoke-static {v11}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v9

    move/from16 v0, p6

    goto :goto_15

    .line 200
    :cond_2b
    invoke-interface {v2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object v0

    :goto_16
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    move-result v10

    if-eqz v10, :cond_2d

    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v10

    check-cast v10, Lm33;

    .line 201
    sget-object v11, Lm33;->L:Lce;

    move-object/from16 p6, v0

    sget-object v0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    invoke-interface {v10, v11, v0}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Ljava/lang/Boolean;

    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    if-eqz v9, :cond_2c

    .line 202
    invoke-virtual {v9, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    move-result v9

    if-nez v9, :cond_2c

    .line 203
    const-string v0, "All isStrictFpsRequired should be the same"

    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    return-object v16

    :cond_2c
    move-object v9, v0

    move-object/from16 v0, p6

    goto :goto_16

    :cond_2d
    if-eqz v9, :cond_2e

    .line 204
    invoke-virtual {v9}, Ljava/lang/Boolean;->booleanValue()Z

    move-result v0

    goto :goto_17

    :cond_2e
    const/4 v0, 0x0

    .line 205
    :goto_17
    sget-object v9, Lqf;->h:Landroid/util/Range;

    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 206
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    move-result v10

    const/4 v11, 0x0

    :goto_18
    if-ge v11, v10, :cond_2f

    invoke-virtual {v15, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v18

    add-int/lit8 v11, v11, 0x1

    move-object/from16 p6, v4

    move-object/from16 v4, v18

    check-cast v4, Lqd;

    .line 207
    iget-object v4, v4, Lqd;->h:Landroid/util/Range;

    .line 208
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 209
    invoke-static {v4, v9, v0}, Lis2;->n(Landroid/util/Range;Landroid/util/Range;Z)Landroid/util/Range;

    move-result-object v9

    move-object/from16 v4, p6

    goto :goto_18

    :cond_2f
    move-object/from16 p6, v4

    .line 210
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    move-result v4

    const/4 v10, 0x0

    :goto_19
    if-ge v10, v4, :cond_30

    invoke-virtual {v3, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v11

    add-int/lit8 v10, v10, 0x1

    check-cast v11, Ljava/lang/Number;

    invoke-virtual {v11}, Ljava/lang/Number;->intValue()I

    move-result v11

    .line 211
    invoke-interface {v2, v11}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v11

    check-cast v11, Lm33;

    move-object/from16 p7, v2

    sget-object v2, Lqf;->h:Landroid/util/Range;

    move-object/from16 v18, v3

    .line 212
    sget-object v3, Lm33;->K:Lce;

    invoke-interface {v11, v3, v2}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Landroid/util/Range;

    .line 213
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 214
    invoke-static {v2, v9, v0}, Lis2;->n(Landroid/util/Range;Landroid/util/Range;Z)Landroid/util/Range;

    move-result-object v9

    move-object/from16 v2, p7

    move-object/from16 v3, v18

    goto :goto_19

    :cond_30
    move-object/from16 p7, v2

    move-object/from16 v18, v3

    .line 215
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v0

    .line 216
    new-instance v10, Li12;

    invoke-direct {v10, v0, v9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 217
    :goto_1a
    iget-object v0, v10, Li12;->W:Ljava/lang/Object;

    .line 218
    check-cast v0, Ljava/lang/Boolean;

    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    move-result v11

    .line 219
    iget-object v0, v10, Li12;->X:Ljava/lang/Object;

    .line 220
    move-object v10, v0

    check-cast v10, Landroid/util/Range;

    .line 221
    sget-object v0, Le63;->a0:Le63;

    if-ne v1, v0, :cond_31

    const/4 v0, 0x1

    goto :goto_1b

    :cond_31
    const/4 v0, 0x0

    .line 222
    :goto_1b
    const-string v2, "CXCP"

    invoke-static {v2}, Lzi3;->f(Ljava/lang/String;)Z

    move-result v2

    if-eqz v2, :cond_32

    .line 223
    const-string v2, "CXCP"

    .line 224
    iget-boolean v3, v7, Lis2;->t:Z

    .line 225
    new-instance v4, Ljava/lang/StringBuilder;

    const-string v9, "getSuggestedStreamSpecifications: isPreviewStabilizationSupported = "

    invoke-direct {v4, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    const-string v3, ", isFeatureComboInvocation = "

    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4, v8}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    .line 226
    invoke-static {v2, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    :cond_32
    if-eqz v0, :cond_33

    .line 227
    iget-boolean v0, v7, Lis2;->t:Z

    if-nez v0, :cond_33

    if-eqz v8, :cond_33

    .line 228
    const-string v0, "Preview stabilization is not supported by the camera."

    .line 229
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    return-object v16

    .line 230
    :cond_33
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 231
    invoke-virtual/range {p6 .. p6}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    move-result-object v0

    invoke-interface {v0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    move-result-object v0

    :cond_34
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    move-result v2

    if-eqz v2, :cond_35

    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Lzi0;

    .line 232
    iget v2, v2, Lzi0;->b:I

    const/16 v3, 0xa

    if-ne v2, v3, :cond_34

    :goto_1c
    move-object v2, v5

    move-object v5, v1

    goto :goto_1d

    :cond_35
    const/16 v4, 0x8

    move v3, v4

    goto :goto_1c

    .line 233
    :goto_1d
    new-instance v1, Lhs2;

    const/4 v9, 0x0

    move/from16 v4, p3

    move-object/from16 v21, p6

    move-object/from16 v19, p7

    move-object/from16 v22, v12

    move-object/from16 p2, v15

    move-object/from16 v20, v18

    const/4 v0, 0x2

    const/4 v12, 0x1

    move-object/from16 v18, v2

    move-object v15, v7

    move/from16 v2, p1

    move/from16 v7, p4

    invoke-direct/range {v1 .. v11}, Lhs2;-><init>(IIZLe63;ZZZZLandroid/util/Range;Z)V

    .line 234
    invoke-virtual {v15, v1}, Lis2;->s(Lhs2;)V

    .line 235
    invoke-virtual/range {v21 .. v21}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    move-result-object v2

    if-nez p8, :cond_36

    .line 236
    sget-object v2, Lgs2;->W:Lgs2;

    goto :goto_1e

    .line 237
    :cond_36
    sget-object v3, Lzi0;->f:Lzi0;

    invoke-interface {v2, v3}, Ljava/util/Collection;->contains(Ljava/lang/Object;)Z

    move-result v2

    .line 238
    invoke-virtual {v10}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    move-result-object v3

    check-cast v3, Ljava/lang/Integer;

    if-eqz v3, :cond_37

    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    move-result v3

    const/16 v4, 0x3c

    if-ne v3, v4, :cond_37

    add-int/lit8 v2, v2, 0x1

    .line 239
    :cond_37
    sget-object v3, Le63;->Z:Le63;

    if-eq v5, v3, :cond_38

    .line 240
    sget-object v3, Le63;->a0:Le63;

    if-ne v5, v3, :cond_39

    :cond_38
    add-int/lit8 v2, v2, 0x1

    :cond_39
    if-eqz v6, :cond_3a

    add-int/lit8 v2, v2, 0x1

    :cond_3a
    if-le v2, v12, :cond_3b

    .line 241
    sget-object v2, Lgs2;->X:Lgs2;

    goto :goto_1e

    :cond_3b
    if-ne v2, v12, :cond_3c

    .line 242
    sget-object v2, Lgs2;->Y:Lgs2;

    goto :goto_1e

    .line 243
    :cond_3c
    sget-object v2, Lgs2;->W:Lgs2;

    .line 244
    :goto_1e
    const-string v3, "CXCP"

    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    move-result v4

    if-eqz v4, :cond_3d

    .line 245
    new-instance v4, Ljava/lang/StringBuilder;

    const-string v5, "resolveSpecsByCheckingMethod: checkingMethod = "

    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v4

    .line 246
    invoke-static {v3, v4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 247
    :cond_3d
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    move-result v2

    const/16 v4, 0x37f

    if-eqz v2, :cond_42

    if-eq v2, v12, :cond_40

    if-ne v2, v0, :cond_3f

    move-object/from16 v2, v16

    const/4 v0, 0x0

    .line 248
    :try_start_4
    invoke-static {v1, v0, v2, v4}, Lhs2;->a(Lhs2;ZLandroid/util/Range;I)Lhs2;

    move-result-object v0

    invoke-virtual {v15, v0}, Lis2;->s(Lhs2;)V
    :try_end_4
    .catch Ljava/lang/IllegalArgumentException; {:try_start_4 .. :try_end_4} :catch_2

    move/from16 p7, p9

    move-object/from16 p1, v0

    move-object/from16 p0, v15

    move-object/from16 p3, v17

    move-object/from16 p4, v19

    move-object/from16 p5, v20

    move-object/from16 p6, v21

    .line 249
    :try_start_5
    invoke-virtual/range {p0 .. p7}, Lis2;->o(Lhs2;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/List;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Z)Ldt2;

    move-result-object v0
    :try_end_5
    .catch Ljava/lang/IllegalArgumentException; {:try_start_5 .. :try_end_5} :catch_1

    goto/16 :goto_20

    :catch_1
    move-exception v0

    move-object/from16 v15, p0

    move-object/from16 v2, p2

    move-object/from16 v6, p3

    move-object/from16 v19, p4

    move-object/from16 v20, p5

    move-object/from16 v21, p6

    goto :goto_1f

    :catch_2
    move-exception v0

    move-object/from16 v2, p2

    move-object/from16 v6, v17

    .line 250
    :goto_1f
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    move-result v5

    if-eqz v5, :cond_3e

    .line 251
    const-string v5, "Failed to find a supported combination without feature combo, trying again with feature combo"

    .line 252
    invoke-static {v3, v5, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    :cond_3e
    const/4 v3, 0x0

    .line 253
    invoke-static {v1, v12, v3, v4}, Lhs2;->a(Lhs2;ZLandroid/util/Range;I)Lhs2;

    move-result-object v0

    invoke-virtual {v15, v0}, Lis2;->s(Lhs2;)V

    move/from16 p7, p9

    move-object/from16 p1, v0

    move-object/from16 p2, v2

    move-object/from16 p3, v6

    move-object/from16 p0, v15

    move-object/from16 p4, v19

    move-object/from16 p5, v20

    move-object/from16 p6, v21

    .line 254
    invoke-virtual/range {p0 .. p7}, Lis2;->o(Lhs2;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/List;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Z)Ldt2;

    move-result-object v0

    goto :goto_20

    :cond_3f
    move-object/from16 v3, v16

    .line 255
    invoke-static {}, Lw41;->a()V

    return-object v3

    :cond_40
    move-object/from16 v2, p2

    move-object/from16 v6, v17

    if-eqz p8, :cond_41

    .line 256
    sget-object v0, Lqf;->h:Landroid/util/Range;

    :cond_41
    const/16 v0, 0x27f

    .line 257
    invoke-static {v1, v12, v10, v0}, Lhs2;->a(Lhs2;ZLandroid/util/Range;I)Lhs2;

    move-result-object v0

    .line 258
    invoke-virtual {v15, v0}, Lis2;->s(Lhs2;)V

    move/from16 p7, p9

    move-object/from16 p1, v0

    move-object/from16 p2, v2

    move-object/from16 p3, v6

    move-object/from16 p0, v15

    move-object/from16 p4, v19

    move-object/from16 p5, v20

    move-object/from16 p6, v21

    .line 259
    invoke-virtual/range {p0 .. p7}, Lis2;->o(Lhs2;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/List;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Z)Ldt2;

    move-result-object v0

    goto :goto_20

    :cond_42
    move-object/from16 v3, v16

    move-object/from16 v6, v17

    const/4 v0, 0x0

    .line 260
    invoke-static {v1, v0, v3, v4}, Lhs2;->a(Lhs2;ZLandroid/util/Range;I)Lhs2;

    move-result-object v0

    invoke-virtual {v15, v0}, Lis2;->s(Lhs2;)V

    move/from16 p7, p9

    move-object/from16 p1, v0

    move-object/from16 p3, v6

    move-object/from16 p0, v15

    move-object/from16 p4, v19

    move-object/from16 p5, v20

    move-object/from16 p6, v21

    .line 261
    invoke-virtual/range {p0 .. p7}, Lis2;->o(Lhs2;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/List;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Z)Ldt2;

    move-result-object v0

    .line 262
    :goto_20
    iget-object v1, v0, Ldt2;->a:Ljava/util/LinkedHashMap;

    .line 263
    iget-object v2, v0, Ldt2;->b:Ljava/util/LinkedHashMap;

    .line 264
    iget v0, v0, Ldt2;->c:I

    .line 265
    invoke-virtual/range {v18 .. v18}, Ljava/util/LinkedHashMap;->entrySet()Ljava/util/Set;

    move-result-object v3

    invoke-interface {v3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    move-result-object v3

    :goto_21
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    move-result v4

    if-eqz v4, :cond_44

    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v4

    check-cast v4, Ljava/util/Map$Entry;

    .line 266
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    move-result-object v5

    .line 267
    invoke-interface {v4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v4

    invoke-virtual {v1, v4}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v4

    if-eqz v4, :cond_43

    .line 268
    invoke-interface {v14, v5, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    goto :goto_21

    .line 269
    :cond_43
    const-string v0, "Required value was null."

    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    const/16 v16, 0x0

    return-object v16

    .line 270
    :cond_44
    invoke-virtual {v2}, Ljava/util/LinkedHashMap;->entrySet()Ljava/util/Set;

    move-result-object v1

    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    move-result-object v1

    :cond_45
    :goto_22
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    move-result v2

    if-eqz v2, :cond_4a

    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Ljava/util/Map$Entry;

    .line 271
    invoke-interface {v2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v3

    invoke-interface {v13, v3}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    move-result v3

    if-eqz v3, :cond_45

    .line 272
    invoke-interface {v2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v3

    invoke-interface {v13, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v3

    if-eqz v3, :cond_46

    .line 273
    invoke-interface {v2}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    move-result-object v2

    .line 274
    invoke-interface {v14, v3, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    goto :goto_22

    .line 275
    :cond_46
    const-string v0, "Required value was null."

    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    const/16 v16, 0x0

    return-object v16

    :catchall_1
    move-exception v0

    .line 276
    monitor-exit v3

    throw v0

    .line 277
    :cond_47
    const-string v0, "No such camera id in supported combination list: "

    invoke-virtual {v0, v4}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    .line 278
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    const/16 v16, 0x0

    return-object v16

    :catchall_2
    move-exception v0

    .line 279
    monitor-exit v3

    throw v0

    .line 280
    :cond_48
    const-string v0, "Required value was null."

    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    return-object v16

    :cond_49
    move-object/from16 v22, v12

    const v0, 0x7fffffff

    .line 281
    :cond_4a
    new-instance v1, Liq2;

    move-object/from16 v2, v22

    .line 282
    iget-object v2, v2, Landroid/util/Pair;->first:Ljava/lang/Object;

    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    check-cast v2, Ljava/util/Map;

    invoke-static {v2, v14}, Lfp1;->g(Ljava/util/Map;Ljava/util/Map;)Ljava/util/LinkedHashMap;

    move-result-object v2

    .line 283
    invoke-direct {v1, v0, v2}, Liq2;-><init>(ILjava/util/Map;)V

    return-object v1
.end method

.method public final d(Ljava/lang/Object;)V
    .locals 3

    .line 1
    iget-byte v0, p0, Ltk2;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x0

    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p1, Luf;

    .line 9
    .line 10
    iget-byte p1, p1, Luf;->a:B

    .line 11
    .line 12
    const/4 v0, 0x3

    .line 13
    if-eq p1, v0, :cond_0

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    :cond_0
    const-string p1, "Unexpected result from SurfaceRequest. Surface was provided twice."

    .line 17
    .line 18
    invoke-static {p1, v2}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 19
    .line 20
    .line 21
    const-string p1, "TextureViewImpl"

    .line 22
    .line 23
    const-string v0, "SurfaceTexture about to manually be destroyed"

    .line 24
    .line 25
    invoke-static {p1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    iget-object p1, p0, Ltk2;->X:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast p1, Landroid/graphics/SurfaceTexture;

    .line 31
    .line 32
    invoke-virtual {p1}, Landroid/graphics/SurfaceTexture;->release()V

    .line 33
    .line 34
    .line 35
    iget-object p0, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 36
    .line 37
    check-cast p0, Lpw2;

    .line 38
    .line 39
    iget-object p0, p0, Lpw2;->a:Lqw2;

    .line 40
    .line 41
    iget-object p1, p0, Lqw2;->j:Landroid/graphics/SurfaceTexture;

    .line 42
    .line 43
    if-eqz p1, :cond_1

    .line 44
    .line 45
    iput-object v1, p0, Lqw2;->j:Landroid/graphics/SurfaceTexture;

    .line 46
    .line 47
    :cond_1
    return-void

    .line 48
    :pswitch_0
    check-cast p1, Ljava/lang/Void;

    .line 49
    .line 50
    iget-object p0, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast p0, Lru2;

    .line 53
    .line 54
    iget-object p0, p0, Lru2;->X:Lnu0;

    .line 55
    .line 56
    invoke-virtual {p0}, Lnu0;->r()V

    .line 57
    .line 58
    .line 59
    return-void

    .line 60
    :pswitch_1
    check-cast p1, Ljava/lang/Void;

    .line 61
    .line 62
    iget-object p1, p0, Ltk2;->X:Ljava/lang/Object;

    .line 63
    .line 64
    check-cast p1, Lz50;

    .line 65
    .line 66
    iget-object p0, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 67
    .line 68
    check-cast p0, Landroid/view/Surface;

    .line 69
    .line 70
    new-instance v0, Luf;

    .line 71
    .line 72
    invoke-direct {v0, v2, p0}, Luf;-><init>(ILandroid/view/Surface;)V

    .line 73
    .line 74
    .line 75
    invoke-interface {p1, v0}, Lz50;->accept(Ljava/lang/Object;)V

    .line 76
    .line 77
    .line 78
    return-void

    .line 79
    :pswitch_2
    check-cast p1, Ljava/lang/Void;

    .line 80
    .line 81
    iget-object p0, p0, Ltk2;->X:Ljava/lang/Object;

    .line 82
    .line 83
    check-cast p0, Lcn;

    .line 84
    .line 85
    invoke-virtual {p0, v1}, Lcn;->b(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    move-result p0

    .line 89
    invoke-static {v1, p0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 90
    .line 91
    .line 92
    return-void

    .line 93
    :pswitch_3
    check-cast p1, Lxs2;

    .line 94
    .line 95
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 96
    .line 97
    .line 98
    iget-object p0, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 99
    .line 100
    check-cast p0, Lpe;

    .line 101
    .line 102
    iget-object p0, p0, Lpe;->X:Ljava/lang/Object;

    .line 103
    .line 104
    check-cast p0, Lvc0;

    .line 105
    .line 106
    iget-object v0, p0, Lvc0;->e:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 107
    .line 108
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 109
    .line 110
    .line 111
    move-result v0

    .line 112
    if-eqz v0, :cond_2

    .line 113
    .line 114
    invoke-virtual {p1}, Lxs2;->close()V

    .line 115
    .line 116
    .line 117
    goto :goto_0

    .line 118
    :cond_2
    new-instance v0, Lv5;

    .line 119
    .line 120
    const/16 v1, 0x13

    .line 121
    .line 122
    invoke-direct {v0, p0, p1, v1}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 123
    .line 124
    .line 125
    new-instance v1, Lm6;

    .line 126
    .line 127
    const/16 v2, 0x10

    .line 128
    .line 129
    invoke-direct {v1, p1, v2}, Lm6;-><init>(Ljava/lang/Object;B)V

    .line 130
    .line 131
    .line 132
    invoke-virtual {p0, v0, v1}, Lvc0;->b(Ljava/lang/Runnable;Ljava/lang/Runnable;)V

    .line 133
    .line 134
    .line 135
    :goto_0
    return-void

    .line 136
    nop

    .line 137
    :pswitch_data_0
    .packed-switch 0x3
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final e()V
    .locals 3

    .line 1
    iget-object v0, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lyb;

    .line 4
    .line 5
    sget-object v1, Lrk2;->Y:Lrk2;

    .line 6
    .line 7
    sget-object v2, Lyb;->b:Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;

    .line 8
    .line 9
    invoke-virtual {v2, v0, v1}, Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;->getAndSet(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    sget-object v1, Lrk2;->X:Lrk2;

    .line 14
    .line 15
    if-ne v0, v1, :cond_0

    .line 16
    .line 17
    iget-object p0, p0, Ltk2;->X:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast p0, Ly40;

    .line 20
    .line 21
    iget-object p0, p0, Ly40;->a:Lju1;

    .line 22
    .line 23
    const/4 v0, 0x0

    .line 24
    invoke-virtual {p0, v0}, Lju1;->b(Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    :cond_0
    return-void
.end method

.method public final execute()Ljava/lang/Object;
    .locals 3

    .line 1
    iget-object v0, p0, Ltk2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljy2;

    .line 4
    .line 5
    iget-object p0, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Lzf;

    .line 8
    .line 9
    iget-object v0, v0, Ljy2;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v0, Lah2;

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    new-instance v1, Ltl0;

    .line 17
    .line 18
    const/16 v2, 0x1c

    .line 19
    .line 20
    invoke-direct {v1, v0, p0, v2}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0, v1}, Lah2;->h(Lyg2;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Ljava/lang/Iterable;

    .line 28
    .line 29
    return-object p0
.end method

.method public final f(ZLcom/google/android/gms/common/api/Status;)V
    .locals 3

    .line 1
    iget-object v0, p0, Ltk2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/util/Map;

    .line 4
    .line 5
    monitor-enter v0

    .line 6
    :try_start_0
    new-instance v1, Ljava/util/HashMap;

    .line 7
    .line 8
    iget-object v2, p0, Ltk2;->X:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v2, Ljava/util/Map;

    .line 11
    .line 12
    invoke-direct {v1, v2}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 13
    .line 14
    .line 15
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 16
    iget-object v0, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 17
    .line 18
    move-object v2, v0

    .line 19
    check-cast v2, Ljava/util/Map;

    .line 20
    .line 21
    monitor-enter v2

    .line 22
    :try_start_1
    new-instance v0, Ljava/util/HashMap;

    .line 23
    .line 24
    iget-object p0, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast p0, Ljava/util/Map;

    .line 27
    .line 28
    invoke-direct {v0, p0}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 29
    .line 30
    .line 31
    monitor-exit v2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 32
    invoke-virtual {v1}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 41
    .line 42
    .line 43
    move-result v1

    .line 44
    if-eqz v1, :cond_2

    .line 45
    .line 46
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    check-cast v1, Ljava/util/Map$Entry;

    .line 51
    .line 52
    if-nez p1, :cond_1

    .line 53
    .line 54
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object v2

    .line 58
    check-cast v2, Ljava/lang/Boolean;

    .line 59
    .line 60
    invoke-virtual {v2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 61
    .line 62
    .line 63
    move-result v2

    .line 64
    if-eqz v2, :cond_0

    .line 65
    .line 66
    :cond_1
    invoke-interface {v1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v1

    .line 70
    check-cast v1, Lcom/google/android/gms/common/api/internal/BasePendingResult;

    .line 71
    .line 72
    invoke-virtual {v1, p2}, Lcom/google/android/gms/common/api/internal/BasePendingResult;->f(Lcom/google/android/gms/common/api/Status;)V

    .line 73
    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_2
    invoke-virtual {v0}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    :cond_3
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    if-eqz v0, :cond_5

    .line 89
    .line 90
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    move-result-object v0

    .line 94
    check-cast v0, Ljava/util/Map$Entry;

    .line 95
    .line 96
    if-nez p1, :cond_4

    .line 97
    .line 98
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object v1

    .line 102
    check-cast v1, Ljava/lang/Boolean;

    .line 103
    .line 104
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 105
    .line 106
    .line 107
    move-result v1

    .line 108
    if-eqz v1, :cond_3

    .line 109
    .line 110
    :cond_4
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 111
    .line 112
    .line 113
    move-result-object v0

    .line 114
    check-cast v0, Lov2;

    .line 115
    .line 116
    new-instance v1, Lc7;

    .line 117
    .line 118
    invoke-direct {v1, p2}, Lc7;-><init>(Lcom/google/android/gms/common/api/Status;)V

    .line 119
    .line 120
    .line 121
    invoke-virtual {v0, v1}, Lov2;->c(Ljava/lang/Exception;)Z

    .line 122
    .line 123
    .line 124
    goto :goto_1

    .line 125
    :cond_5
    return-void

    .line 126
    :goto_2
    :try_start_2
    monitor-exit v2
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 127
    throw p0

    .line 128
    :catchall_0
    move-exception p0

    .line 129
    goto :goto_2

    .line 130
    :goto_3
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 131
    throw p0

    .line 132
    :catchall_1
    move-exception p0

    .line 133
    goto :goto_3
.end method

.method public final g()Ljava/lang/Object;
    .locals 10

    .line 1
    iget-object v0, p0, Ltk2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lmj3;

    .line 4
    .line 5
    iget-object p0, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Ljava/lang/String;

    .line 8
    .line 9
    iget-object v0, v0, Lmj3;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v0, Landroid/content/Context;

    .line 12
    .line 13
    invoke-virtual {v0}, Landroid/content/Context;->getContentResolver()Landroid/content/ContentResolver;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    sget-object v0, Lui3;->a:Landroid/net/Uri;

    .line 18
    .line 19
    const-class v7, Lui3;

    .line 20
    .line 21
    monitor-enter v7

    .line 22
    :try_start_0
    sget-object v0, Lui3;->e:Ljava/util/HashMap;

    .line 23
    .line 24
    sget-object v2, Lui3;->d:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 25
    .line 26
    const/4 v8, 0x1

    .line 27
    const/4 v3, 0x0

    .line 28
    const/4 v9, 0x0

    .line 29
    if-nez v0, :cond_0

    .line 30
    .line 31
    invoke-virtual {v2, v3}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 32
    .line 33
    .line 34
    new-instance v0, Ljava/util/HashMap;

    .line 35
    .line 36
    const/16 v2, 0x10

    .line 37
    .line 38
    const/high16 v4, 0x3f800000    # 1.0f

    .line 39
    .line 40
    invoke-direct {v0, v2, v4}, Ljava/util/HashMap;-><init>(IF)V

    .line 41
    .line 42
    .line 43
    sput-object v0, Lui3;->e:Ljava/util/HashMap;

    .line 44
    .line 45
    new-instance v0, Ljava/lang/Object;

    .line 46
    .line 47
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 48
    .line 49
    .line 50
    sput-object v0, Lui3;->j:Ljava/lang/Object;

    .line 51
    .line 52
    sget-object v0, Lui3;->a:Landroid/net/Uri;

    .line 53
    .line 54
    new-instance v2, Lsi3;

    .line 55
    .line 56
    invoke-direct {v2, v9, v3}, Lsi3;-><init>(Landroid/os/Handler;B)V

    .line 57
    .line 58
    .line 59
    invoke-virtual {v1, v0, v8, v2}, Landroid/content/ContentResolver;->registerContentObserver(Landroid/net/Uri;ZLandroid/database/ContentObserver;)V

    .line 60
    .line 61
    .line 62
    goto :goto_0

    .line 63
    :cond_0
    invoke-virtual {v2, v3}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 64
    .line 65
    .line 66
    move-result v0

    .line 67
    if-eqz v0, :cond_1

    .line 68
    .line 69
    sget-object v0, Lui3;->e:Ljava/util/HashMap;

    .line 70
    .line 71
    invoke-virtual {v0}, Ljava/util/HashMap;->clear()V

    .line 72
    .line 73
    .line 74
    sget-object v0, Lui3;->f:Ljava/util/HashMap;

    .line 75
    .line 76
    invoke-virtual {v0}, Ljava/util/HashMap;->clear()V

    .line 77
    .line 78
    .line 79
    sget-object v0, Lui3;->g:Ljava/util/HashMap;

    .line 80
    .line 81
    invoke-virtual {v0}, Ljava/util/HashMap;->clear()V

    .line 82
    .line 83
    .line 84
    sget-object v0, Lui3;->h:Ljava/util/HashMap;

    .line 85
    .line 86
    invoke-virtual {v0}, Ljava/util/HashMap;->clear()V

    .line 87
    .line 88
    .line 89
    sget-object v0, Lui3;->i:Ljava/util/HashMap;

    .line 90
    .line 91
    invoke-virtual {v0}, Ljava/util/HashMap;->clear()V

    .line 92
    .line 93
    .line 94
    new-instance v0, Ljava/lang/Object;

    .line 95
    .line 96
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 97
    .line 98
    .line 99
    sput-object v0, Lui3;->j:Ljava/lang/Object;

    .line 100
    .line 101
    :cond_1
    :goto_0
    sget-object v0, Lui3;->j:Ljava/lang/Object;

    .line 102
    .line 103
    sget-object v2, Lui3;->e:Ljava/util/HashMap;

    .line 104
    .line 105
    invoke-virtual {v2, p0}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    move-result v2

    .line 109
    if-eqz v2, :cond_3

    .line 110
    .line 111
    sget-object v0, Lui3;->e:Ljava/util/HashMap;

    .line 112
    .line 113
    invoke-virtual {v0, p0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 114
    .line 115
    .line 116
    move-result-object p0

    .line 117
    check-cast p0, Ljava/lang/String;

    .line 118
    .line 119
    if-eqz p0, :cond_2

    .line 120
    .line 121
    move-object v9, p0

    .line 122
    :cond_2
    monitor-exit v7

    .line 123
    return-object v9

    .line 124
    :cond_3
    sget-object v2, Lui3;->k:[Ljava/lang/String;

    .line 125
    .line 126
    array-length v2, v2

    .line 127
    monitor-exit v7
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 128
    sget-object v2, Lui3;->a:Landroid/net/Uri;

    .line 129
    .line 130
    filled-new-array {p0}, [Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object v5

    .line 134
    const/4 v6, 0x0

    .line 135
    const/4 v3, 0x0

    .line 136
    const/4 v4, 0x0

    .line 137
    invoke-virtual/range {v1 .. v6}, Landroid/content/ContentResolver;->query(Landroid/net/Uri;[Ljava/lang/String;Ljava/lang/String;[Ljava/lang/String;Ljava/lang/String;)Landroid/database/Cursor;

    .line 138
    .line 139
    .line 140
    move-result-object v1

    .line 141
    if-eqz v1, :cond_8

    .line 142
    .line 143
    :try_start_1
    invoke-interface {v1}, Landroid/database/Cursor;->moveToFirst()Z

    .line 144
    .line 145
    .line 146
    move-result v2

    .line 147
    if-nez v2, :cond_5

    .line 148
    .line 149
    monitor-enter v7
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 150
    :try_start_2
    sget-object v2, Lui3;->j:Ljava/lang/Object;

    .line 151
    .line 152
    if-ne v0, v2, :cond_4

    .line 153
    .line 154
    sget-object v0, Lui3;->e:Ljava/util/HashMap;

    .line 155
    .line 156
    invoke-virtual {v0, p0, v9}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 157
    .line 158
    .line 159
    :cond_4
    monitor-exit v7
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 160
    invoke-interface {v1}, Landroid/database/Cursor;->close()V

    .line 161
    .line 162
    .line 163
    return-object v9

    .line 164
    :goto_1
    :try_start_3
    monitor-exit v7
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 165
    :try_start_4
    throw p0

    .line 166
    :catchall_0
    move-exception v0

    .line 167
    move-object p0, v0

    .line 168
    goto :goto_1

    .line 169
    :cond_5
    invoke-interface {v1, v8}, Landroid/database/Cursor;->getString(I)Ljava/lang/String;

    .line 170
    .line 171
    .line 172
    move-result-object v2
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 173
    invoke-interface {v1}, Landroid/database/Cursor;->close()V

    .line 174
    .line 175
    .line 176
    if-eqz v2, :cond_6

    .line 177
    .line 178
    invoke-virtual {v2, v9}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 179
    .line 180
    .line 181
    move-result v1

    .line 182
    if-eqz v1, :cond_6

    .line 183
    .line 184
    move-object v2, v9

    .line 185
    :cond_6
    monitor-enter v7

    .line 186
    :try_start_5
    sget-object v1, Lui3;->j:Ljava/lang/Object;

    .line 187
    .line 188
    if-ne v0, v1, :cond_7

    .line 189
    .line 190
    sget-object v0, Lui3;->e:Ljava/util/HashMap;

    .line 191
    .line 192
    invoke-virtual {v0, p0, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 193
    .line 194
    .line 195
    :cond_7
    monitor-exit v7

    .line 196
    if-eqz v2, :cond_8

    .line 197
    .line 198
    return-object v2

    .line 199
    :cond_8
    return-object v9

    .line 200
    :goto_2
    monitor-exit v7
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 201
    throw p0

    .line 202
    :catchall_1
    move-exception v0

    .line 203
    move-object p0, v0

    .line 204
    goto :goto_2

    .line 205
    :catchall_2
    move-exception v0

    .line 206
    move-object p0, v0

    .line 207
    invoke-interface {v1}, Landroid/database/Cursor;->close()V

    .line 208
    .line 209
    .line 210
    throw p0

    .line 211
    :goto_3
    :try_start_6
    monitor-exit v7
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_3

    .line 212
    throw p0

    .line 213
    :catchall_3
    move-exception v0

    .line 214
    move-object p0, v0

    .line 215
    goto :goto_3
.end method

.method public final onComplete(Ljv2;)V
    .locals 0

    .line 1
    iget-object p1, p0, Ltk2;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p1, Ltk2;

    .line 4
    .line 5
    iget-object p1, p1, Ltk2;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p1, Ljava/util/Map;

    .line 8
    .line 9
    iget-object p0, p0, Ltk2;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Lov2;

    .line 12
    .line 13
    invoke-interface {p1, p0}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    return-void
.end method
