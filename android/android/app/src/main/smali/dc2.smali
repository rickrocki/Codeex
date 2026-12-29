.class public final Ldc2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lv53;


# static fields
.field public static final A0:Lq53;

.field public static final B0:Lp42;

.field public static final C0:Lp42;

.field public static final D0:Lp42;

.field public static final E0:Lzj2;

.field public static final F0:B

.field public static final G0:S

.field public static final s0:Ljava/util/Set;

.field public static final t0:Ljava/util/Set;

.field public static final u0:Ljava/util/List;

.field public static final v0:Ljava/util/List;

.field public static final w0:La82;

.field public static final x0:Lfq1;

.field public static final y0:Ljava/lang/RuntimeException;

.field public static final z0:Lp42;


# instance fields
.field public A:Ljava/lang/Integer;

.field public B:Ljava/lang/Integer;

.field public C:Lct2;

.field public D:Ljx2;

.field public E:Landroid/view/Surface;

.field public F:Landroid/view/Surface;

.field public G:Lcc;

.field public final H:Lfu1;

.field public I:Lqc;

.field public J:Lbm0;

.field public K:Lb70;

.field public L:Lbm0;

.field public M:Lb70;

.field public N:Landroid/net/Uri;

.field public O:J

.field public P:J

.field public Q:J

.field public R:J

.field public S:J

.field public T:J

.field public U:J

.field public V:J

.field public W:J

.field public X:B

.field public Y:Ljava/lang/Exception;

.field public Z:Lbl0;

.field public final a:Lfu1;

.field public final a0:Lza;

.field public final b:Lfu1;

.field public b0:Ljava/lang/Throwable;

.field public final c:Ljava/util/concurrent/Executor;

.field public c0:Z

.field public final d:Lzj2;

.field public d0:Ljava/util/concurrent/ScheduledFuture;

.field public final e:Lp42;

.field public e0:Z

.field public final f:Lp42;

.field public f0:Z

.field public final g:Lp42;

.field public g0:Lt53;

.field public final h:Lp42;

.field public h0:Lbg;

.field public final i:Lp42;

.field public i0:Lt53;

.field public final j:Ljava/lang/Object;

.field public j0:D

.field public final k:I

.field public k0:Z

.field public final l:J

.field public l0:Lbc2;

.field public final m:Lfu1;

.field public m0:Lnu0;

.field public final n:Lew1;

.field public n0:J

.field public o:Lcc2;

.field public o0:Z

.field public p:Lcc2;

.field public final p0:Ljava/util/List;

.field public q:I

.field public q0:I

.field public r:Lhf;

.field public r0:I

.field public s:Lhf;

.field public t:J

.field public u:Lhf;

.field public v:Z

.field public w:Lvf;

.field public x:Lvf;

.field public y:Lqp1;

.field public final z:Ljava/util/ArrayList;


# direct methods
.method static constructor <clinit>()V
    .locals 10

    .line 1
    sget-object v0, Lcc2;->X:Lcc2;

    .line 2
    .line 3
    sget-object v1, Lcc2;->Y:Lcc2;

    .line 4
    .line 5
    invoke-static {v0, v1}, Ljava/util/EnumSet;->of(Ljava/lang/Enum;Ljava/lang/Enum;)Ljava/util/EnumSet;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableSet(Ljava/util/Set;)Ljava/util/Set;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    sput-object v0, Ldc2;->s0:Ljava/util/Set;

    .line 14
    .line 15
    sget-object v0, Lcc2;->c0:Lcc2;

    .line 16
    .line 17
    sget-object v1, Lcc2;->e0:Lcc2;

    .line 18
    .line 19
    sget-object v2, Lcc2;->W:Lcc2;

    .line 20
    .line 21
    sget-object v3, Lcc2;->Z:Lcc2;

    .line 22
    .line 23
    sget-object v4, Lcc2;->d0:Lcc2;

    .line 24
    .line 25
    invoke-static {v2, v3, v4, v0, v1}, Ljava/util/EnumSet;->of(Ljava/lang/Enum;Ljava/lang/Enum;Ljava/lang/Enum;Ljava/lang/Enum;Ljava/lang/Enum;)Ljava/util/EnumSet;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableSet(Ljava/util/Set;)Ljava/util/Set;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    sput-object v0, Ldc2;->t0:Ljava/util/Set;

    .line 34
    .line 35
    const-string v8, "video/apv"

    .line 36
    .line 37
    const-string v9, "video/dolby-vision"

    .line 38
    .line 39
    const-string v1, "video/av01"

    .line 40
    .line 41
    const-string v2, "video/mp4v-es"

    .line 42
    .line 43
    const-string v3, "video/3gpp"

    .line 44
    .line 45
    const-string v4, "video/avc"

    .line 46
    .line 47
    const-string v5, "video/hevc"

    .line 48
    .line 49
    const-string v6, "video/x-vnd.on2.vp8"

    .line 50
    .line 51
    const-string v7, "video/x-vnd.on2.vp9"

    .line 52
    .line 53
    filled-new-array/range {v1 .. v9}, [Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    invoke-static {v0}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    sput-object v0, Ldc2;->u0:Ljava/util/List;

    .line 62
    .line 63
    const-string v0, "audio/opus"

    .line 64
    .line 65
    const-string v1, "audio/vorbis"

    .line 66
    .line 67
    const-string v2, "audio/mp4a-latm"

    .line 68
    .line 69
    const-string v3, "audio/3gpp"

    .line 70
    .line 71
    const-string v4, "audio/amr-wb"

    .line 72
    .line 73
    filled-new-array {v2, v3, v4, v0, v1}, [Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v0

    .line 77
    invoke-static {v0}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 78
    .line 79
    .line 80
    move-result-object v0

    .line 81
    sput-object v0, Ldc2;->v0:Ljava/util/List;

    .line 82
    .line 83
    sget-object v0, Lgf;->g:Lgf;

    .line 84
    .line 85
    sget-object v1, Lgf;->f:Lgf;

    .line 86
    .line 87
    sget-object v2, Lgf;->e:Lgf;

    .line 88
    .line 89
    filled-new-array {v0, v1, v2}, [Lgf;

    .line 90
    .line 91
    .line 92
    move-result-object v1

    .line 93
    invoke-static {v1}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 94
    .line 95
    .line 96
    move-result-object v1

    .line 97
    sget-object v2, Lne;->c:Lne;

    .line 98
    .line 99
    new-instance v2, Lne;

    .line 100
    .line 101
    const/4 v3, 0x1

    .line 102
    invoke-direct {v2, v0, v3}, Lne;-><init>(Lgf;I)V

    .line 103
    .line 104
    .line 105
    invoke-static {v1, v2}, La82;->a(Ljava/util/List;Lne;)La82;

    .line 106
    .line 107
    .line 108
    move-result-object v0

    .line 109
    sput-object v0, Ldc2;->w0:La82;

    .line 110
    .line 111
    new-instance v1, Ld63;

    .line 112
    .line 113
    const/4 v2, 0x0

    .line 114
    invoke-direct {v1, v0, v2}, Ld63;-><init>(La82;I)V

    .line 115
    .line 116
    .line 117
    sget-object v0, Lfq1;->c:Lfq1;

    .line 118
    .line 119
    new-instance v0, Lfq1;

    .line 120
    .line 121
    sget-object v2, Lsc;->a:Lsc;

    .line 122
    .line 123
    invoke-direct {v0, v1, v2}, Lfq1;-><init>(Ld63;Lsc;)V

    .line 124
    .line 125
    .line 126
    sput-object v0, Ldc2;->x0:Lfq1;

    .line 127
    .line 128
    new-instance v0, Ljava/lang/RuntimeException;

    .line 129
    .line 130
    const-string v1, "The video frame producer became inactive before any data was received."

    .line 131
    .line 132
    invoke-direct {v0, v1}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 133
    .line 134
    .line 135
    sput-object v0, Ldc2;->y0:Ljava/lang/RuntimeException;

    .line 136
    .line 137
    new-instance v0, Lp42;

    .line 138
    .line 139
    const/16 v1, 0xf

    .line 140
    .line 141
    invoke-direct {v0, v1}, Lp42;-><init>(B)V

    .line 142
    .line 143
    .line 144
    sput-object v0, Ldc2;->z0:Lp42;

    .line 145
    .line 146
    sget-object v0, Lr53;->d:Lq53;

    .line 147
    .line 148
    sput-object v0, Ldc2;->A0:Lq53;

    .line 149
    .line 150
    new-instance v0, Lp42;

    .line 151
    .line 152
    const/16 v1, 0x10

    .line 153
    .line 154
    invoke-direct {v0, v1}, Lp42;-><init>(B)V

    .line 155
    .line 156
    .line 157
    sput-object v0, Ldc2;->B0:Lp42;

    .line 158
    .line 159
    new-instance v0, Lp42;

    .line 160
    .line 161
    const/16 v1, 0x11

    .line 162
    .line 163
    invoke-direct {v0, v1}, Lp42;-><init>(B)V

    .line 164
    .line 165
    .line 166
    sput-object v0, Ldc2;->C0:Lp42;

    .line 167
    .line 168
    new-instance v0, Lp42;

    .line 169
    .line 170
    const/16 v1, 0x12

    .line 171
    .line 172
    invoke-direct {v0, v1}, Lp42;-><init>(B)V

    .line 173
    .line 174
    .line 175
    sput-object v0, Ldc2;->D0:Lp42;

    .line 176
    .line 177
    invoke-static {}, Llg1;->b()Ljava/util/concurrent/Executor;

    .line 178
    .line 179
    .line 180
    move-result-object v0

    .line 181
    new-instance v1, Lzj2;

    .line 182
    .line 183
    invoke-direct {v1, v0}, Lzj2;-><init>(Ljava/util/concurrent/Executor;)V

    .line 184
    .line 185
    .line 186
    sput-object v1, Ldc2;->E0:Lzj2;

    .line 187
    .line 188
    const/4 v0, 0x3

    .line 189
    sput-byte v0, Ldc2;->F0:B

    .line 190
    .line 191
    const/16 v0, 0x3e8

    .line 192
    .line 193
    sput-short v0, Ldc2;->G0:S

    .line 194
    .line 195
    return-void
.end method

.method public constructor <init>(Lfq1;ILp42;Lp42;Lp42;Lp42;Lp42;)V
    .locals 8

    .line 1
    sget-object v0, Ljava/util/Collections;->EMPTY_LIST:Ljava/util/List;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v1, Ljava/lang/Object;

    .line 7
    .line 8
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 9
    .line 10
    .line 11
    iput-object v1, p0, Ldc2;->j:Ljava/lang/Object;

    .line 12
    .line 13
    new-instance v1, Lfu1;

    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    invoke-direct {v1, v2}, Lfu1;-><init>(Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    iput-object v1, p0, Ldc2;->m:Lfu1;

    .line 20
    .line 21
    new-instance v1, Lew1;

    .line 22
    .line 23
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 24
    .line 25
    .line 26
    iput-object v1, p0, Ldc2;->n:Lew1;

    .line 27
    .line 28
    sget-object v1, Lcc2;->W:Lcc2;

    .line 29
    .line 30
    iput-object v1, p0, Ldc2;->o:Lcc2;

    .line 31
    .line 32
    iput-object v2, p0, Ldc2;->p:Lcc2;

    .line 33
    .line 34
    const/4 v1, 0x0

    .line 35
    iput v1, p0, Ldc2;->q:I

    .line 36
    .line 37
    iput-object v2, p0, Ldc2;->r:Lhf;

    .line 38
    .line 39
    iput-object v2, p0, Ldc2;->s:Lhf;

    .line 40
    .line 41
    const-wide/16 v3, 0x0

    .line 42
    .line 43
    iput-wide v3, p0, Ldc2;->t:J

    .line 44
    .line 45
    iput-object v2, p0, Ldc2;->u:Lhf;

    .line 46
    .line 47
    iput-boolean v1, p0, Ldc2;->v:Z

    .line 48
    .line 49
    iput-object v2, p0, Ldc2;->w:Lvf;

    .line 50
    .line 51
    iput-object v2, p0, Ldc2;->x:Lvf;

    .line 52
    .line 53
    iput-object v2, p0, Ldc2;->y:Lqp1;

    .line 54
    .line 55
    new-instance v5, Ljava/util/ArrayList;

    .line 56
    .line 57
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 58
    .line 59
    .line 60
    iput-object v5, p0, Ldc2;->z:Ljava/util/ArrayList;

    .line 61
    .line 62
    iput-object v2, p0, Ldc2;->A:Ljava/lang/Integer;

    .line 63
    .line 64
    iput-object v2, p0, Ldc2;->B:Ljava/lang/Integer;

    .line 65
    .line 66
    iput-object v2, p0, Ldc2;->E:Landroid/view/Surface;

    .line 67
    .line 68
    iput-object v2, p0, Ldc2;->F:Landroid/view/Surface;

    .line 69
    .line 70
    iput-object v2, p0, Ldc2;->G:Lcc;

    .line 71
    .line 72
    iput-object v2, p0, Ldc2;->I:Lqc;

    .line 73
    .line 74
    iput-object v2, p0, Ldc2;->J:Lbm0;

    .line 75
    .line 76
    iput-object v2, p0, Ldc2;->K:Lb70;

    .line 77
    .line 78
    iput-object v2, p0, Ldc2;->L:Lbm0;

    .line 79
    .line 80
    iput-object v2, p0, Ldc2;->M:Lb70;

    .line 81
    .line 82
    const/4 v5, 0x1

    .line 83
    iput v5, p0, Ldc2;->q0:I

    .line 84
    .line 85
    sget-object v6, Landroid/net/Uri;->EMPTY:Landroid/net/Uri;

    .line 86
    .line 87
    iput-object v6, p0, Ldc2;->N:Landroid/net/Uri;

    .line 88
    .line 89
    iput-wide v3, p0, Ldc2;->O:J

    .line 90
    .line 91
    iput-wide v3, p0, Ldc2;->P:J

    .line 92
    .line 93
    iput-wide v3, p0, Ldc2;->Q:J

    .line 94
    .line 95
    const-wide v6, 0x7fffffffffffffffL

    .line 96
    .line 97
    .line 98
    .line 99
    .line 100
    iput-wide v6, p0, Ldc2;->R:J

    .line 101
    .line 102
    iput-wide v6, p0, Ldc2;->S:J

    .line 103
    .line 104
    iput-wide v6, p0, Ldc2;->T:J

    .line 105
    .line 106
    iput-wide v6, p0, Ldc2;->U:J

    .line 107
    .line 108
    iput-wide v3, p0, Ldc2;->V:J

    .line 109
    .line 110
    iput-wide v3, p0, Ldc2;->W:J

    .line 111
    .line 112
    iput-byte v5, p0, Ldc2;->X:B

    .line 113
    .line 114
    iput-object v2, p0, Ldc2;->Y:Ljava/lang/Exception;

    .line 115
    .line 116
    iput-object v2, p0, Ldc2;->Z:Lbl0;

    .line 117
    .line 118
    new-instance v3, Lza;

    .line 119
    .line 120
    const/16 v4, 0x3c

    .line 121
    .line 122
    invoke-direct {v3, v4, v2}, Lza;-><init>(ILyt2;)V

    .line 123
    .line 124
    .line 125
    iput-object v3, p0, Ldc2;->a0:Lza;

    .line 126
    .line 127
    iput-object v2, p0, Ldc2;->b0:Ljava/lang/Throwable;

    .line 128
    .line 129
    iput-boolean v1, p0, Ldc2;->c0:Z

    .line 130
    .line 131
    const/4 v3, 0x3

    .line 132
    iput v3, p0, Ldc2;->r0:I

    .line 133
    .line 134
    iput-object v2, p0, Ldc2;->d0:Ljava/util/concurrent/ScheduledFuture;

    .line 135
    .line 136
    iput-boolean v1, p0, Ldc2;->e0:Z

    .line 137
    .line 138
    iput-boolean v1, p0, Ldc2;->f0:Z

    .line 139
    .line 140
    iput-object v2, p0, Ldc2;->h0:Lbg;

    .line 141
    .line 142
    iput-object v2, p0, Ldc2;->i0:Lt53;

    .line 143
    .line 144
    const-wide/16 v3, 0x0

    .line 145
    .line 146
    iput-wide v3, p0, Ldc2;->j0:D

    .line 147
    .line 148
    iput-boolean v1, p0, Ldc2;->k0:Z

    .line 149
    .line 150
    iput-object v2, p0, Ldc2;->l0:Lbc2;

    .line 151
    .line 152
    iput-object v2, p0, Ldc2;->m0:Lnu0;

    .line 153
    .line 154
    iput-wide v6, p0, Ldc2;->n0:J

    .line 155
    .line 156
    iput-boolean v1, p0, Ldc2;->o0:Z

    .line 157
    .line 158
    invoke-static {}, Llg1;->b()Ljava/util/concurrent/Executor;

    .line 159
    .line 160
    .line 161
    move-result-object v1

    .line 162
    iput-object v1, p0, Ldc2;->c:Ljava/util/concurrent/Executor;

    .line 163
    .line 164
    new-instance v3, Lzj2;

    .line 165
    .line 166
    invoke-direct {v3, v1}, Lzj2;-><init>(Ljava/util/concurrent/Executor;)V

    .line 167
    .line 168
    .line 169
    iput-object v3, p0, Ldc2;->d:Lzj2;

    .line 170
    .line 171
    new-instance v4, Lfu1;

    .line 172
    .line 173
    invoke-direct {v4, p1}, Lfu1;-><init>(Ljava/lang/Object;)V

    .line 174
    .line 175
    .line 176
    iput-object v4, p0, Ldc2;->H:Lfu1;

    .line 177
    .line 178
    iput p2, p0, Ldc2;->k:I

    .line 179
    .line 180
    iget p2, p0, Ldc2;->q:I

    .line 181
    .line 182
    iget-object v4, p0, Ldc2;->o:Lcc2;

    .line 183
    .line 184
    invoke-static {v4}, Ldc2;->s(Lcc2;)I

    .line 185
    .line 186
    .line 187
    move-result v4

    .line 188
    new-instance v5, Lpf;

    .line 189
    .line 190
    invoke-direct {v5, p2, v4, v2}, Lpf;-><init>(IILvf;)V

    .line 191
    .line 192
    .line 193
    new-instance p2, Lfu1;

    .line 194
    .line 195
    invoke-direct {p2, v5}, Lfu1;-><init>(Ljava/lang/Object;)V

    .line 196
    .line 197
    .line 198
    iput-object p2, p0, Ldc2;->a:Lfu1;

    .line 199
    .line 200
    sget-object p2, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 201
    .line 202
    new-instance v2, Lfu1;

    .line 203
    .line 204
    invoke-direct {v2, p2}, Lfu1;-><init>(Ljava/lang/Object;)V

    .line 205
    .line 206
    .line 207
    iput-object v2, p0, Ldc2;->b:Lfu1;

    .line 208
    .line 209
    iput-object p3, p0, Ldc2;->e:Lp42;

    .line 210
    .line 211
    iput-object p4, p0, Ldc2;->f:Lp42;

    .line 212
    .line 213
    iput-object p5, p0, Ldc2;->g:Lp42;

    .line 214
    .line 215
    iput-object p6, p0, Ldc2;->h:Lp42;

    .line 216
    .line 217
    iput-object p7, p0, Ldc2;->i:Lp42;

    .line 218
    .line 219
    new-instance p2, Lt53;

    .line 220
    .line 221
    invoke-direct {p2, p3, v3, v1}, Lt53;-><init>(Lp42;Lzj2;Ljava/util/concurrent/Executor;)V

    .line 222
    .line 223
    .line 224
    iput-object p2, p0, Ldc2;->g0:Lt53;

    .line 225
    .line 226
    const-wide/32 p2, 0x3200000

    .line 227
    .line 228
    .line 229
    iput-wide p2, p0, Ldc2;->l:J

    .line 230
    .line 231
    iput-object v0, p0, Ldc2;->p0:Ljava/util/List;

    .line 232
    .line 233
    new-instance p0, Ljava/lang/StringBuilder;

    .line 234
    .line 235
    const-string p4, "mediaSpec = "

    .line 236
    .line 237
    invoke-direct {p0, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 238
    .line 239
    .line 240
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 241
    .line 242
    .line 243
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 244
    .line 245
    .line 246
    move-result-object p0

    .line 247
    const-string p1, "Recorder"

    .line 248
    .line 249
    invoke-static {p1, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 250
    .line 251
    .line 252
    new-instance p0, Ljava/lang/StringBuilder;

    .line 253
    .line 254
    const-string p4, "mRequiredFreeStorageBytes = "

    .line 255
    .line 256
    invoke-direct {p0, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 257
    .line 258
    .line 259
    invoke-static {p2, p3}, Lvx3;->a(J)Ljava/lang/String;

    .line 260
    .line 261
    .line 262
    move-result-object p2

    .line 263
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 264
    .line 265
    .line 266
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 267
    .line 268
    .line 269
    move-result-object p0

    .line 270
    invoke-static {p1, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 271
    .line 272
    .line 273
    return-void
.end method

.method public static n(ILzs;I)Lgm0;
    .locals 7

    .line 1
    sget-object v5, Ldc2;->A0:Lq53;

    .line 2
    .line 3
    sget-object v0, Ljm0;->a:Landroid/util/LruCache;

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    new-instance v0, Lhm0;

    .line 12
    .line 13
    invoke-direct {v0, p1, p0, p2, v5}, Lhm0;-><init>(Lzs;IILq53;)V

    .line 14
    .line 15
    .line 16
    new-instance v6, Lxt2;

    .line 17
    .line 18
    invoke-direct {v6, v0}, Lxt2;-><init>(Lsy0;)V

    .line 19
    .line 20
    .line 21
    instance-of v0, p1, Lu3;

    .line 22
    .line 23
    if-eqz v0, :cond_1

    .line 24
    .line 25
    check-cast p1, Lu3;

    .line 26
    .line 27
    iget-object v0, p1, Liv0;->W:Ldt;

    .line 28
    .line 29
    invoke-interface {v0}, Ldt;->n()Z

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    if-nez v0, :cond_1

    .line 34
    .line 35
    invoke-virtual {p1}, Lu3;->W()I

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    const/4 v1, -0x1

    .line 40
    if-eq v0, v1, :cond_1

    .line 41
    .line 42
    new-instance v0, Lim0;

    .line 43
    .line 44
    iget-object v1, p1, Liv0;->W:Ldt;

    .line 45
    .line 46
    invoke-interface {v1}, Ldt;->r()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    iget-object v2, p1, Lu3;->Z:Lhr;

    .line 54
    .line 55
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 56
    .line 57
    .line 58
    move v3, p0

    .line 59
    move v4, p2

    .line 60
    invoke-direct/range {v0 .. v5}, Lim0;-><init>(Ljava/lang/String;Lhr;IILq53;)V

    .line 61
    .line 62
    .line 63
    sget-object p0, Ljm0;->a:Landroid/util/LruCache;

    .line 64
    .line 65
    monitor-enter p0

    .line 66
    :try_start_0
    invoke-virtual {p0, v0}, Landroid/util/LruCache;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    check-cast p1, Lgm0;

    .line 71
    .line 72
    if-nez p1, :cond_0

    .line 73
    .line 74
    invoke-virtual {v6}, Lxt2;->getValue()Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object p1

    .line 78
    check-cast p1, Lgm0;

    .line 79
    .line 80
    invoke-virtual {p0, v0, p1}, Landroid/util/LruCache;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 81
    .line 82
    .line 83
    :cond_0
    monitor-exit p0

    .line 84
    return-object p1

    .line 85
    :catchall_0
    move-exception v0

    .line 86
    move-object p1, v0

    .line 87
    monitor-exit p0

    .line 88
    throw p1

    .line 89
    :cond_1
    invoke-virtual {v6}, Lxt2;->getValue()Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object p0

    .line 93
    check-cast p0, Lgm0;

    .line 94
    .line 95
    return-object p0
.end method

.method public static p(Lfu1;)Ljava/lang/Object;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lfu1;->p()Lom1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    :try_start_0
    invoke-interface {p0}, Ljava/util/concurrent/Future;->get()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0
    :try_end_0
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 9
    return-object p0

    .line 10
    :catch_0
    move-exception p0

    .line 11
    goto :goto_0

    .line 12
    :catch_1
    move-exception p0

    .line 13
    :goto_0
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 14
    .line 15
    invoke-direct {v0, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/Throwable;)V

    .line 16
    .line 17
    .line 18
    throw v0
.end method

.method public static q(ILzs;I)Lc53;
    .locals 1

    .line 1
    move-object v0, p1

    .line 2
    check-cast v0, Ldt;

    .line 3
    .line 4
    invoke-static {p0, p1, p2}, Ldc2;->n(ILzs;I)Lgm0;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    new-instance p1, Lfc2;

    .line 9
    .line 10
    invoke-direct {p1, p0, v0}, Lfc2;-><init>(Lgm0;Ldt;)V

    .line 11
    .line 12
    .line 13
    return-object p1
.end method

.method public static s(Lcc2;)I
    .locals 1

    .line 1
    sget-object v0, Lcc2;->a0:Lcc2;

    .line 2
    .line 3
    if-eq p0, v0, :cond_0

    .line 4
    .line 5
    sget-object v0, Lcc2;->c0:Lcc2;

    .line 6
    .line 7
    if-eq p0, v0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x2

    .line 10
    return p0

    .line 11
    :cond_0
    const/4 p0, 0x1

    .line 12
    return p0
.end method

.method public static u(Lgc2;Lhf;)Z
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    if-nez p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    iget-wide v1, p0, Lgc2;->Y:J

    .line 6
    .line 7
    iget-wide p0, p1, Lhf;->j0:J

    .line 8
    .line 9
    cmp-long p0, v1, p0

    .line 10
    .line 11
    if-nez p0, :cond_1

    .line 12
    .line 13
    const/4 p0, 0x1

    .line 14
    return p0

    .line 15
    :cond_1
    return v0
.end method

.method public static w(Lbm0;)V
    .locals 3

    .line 1
    if-eqz p0, :cond_0

    .line 2
    .line 3
    iget-object v0, p0, Lbm0;->a:Ljava/lang/String;

    .line 4
    .line 5
    const-string v1, "signalSourceStopped"

    .line 6
    .line 7
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lbm0;->h:Lzj2;

    .line 11
    .line 12
    new-instance v1, Lol0;

    .line 13
    .line 14
    const/4 v2, 0x5

    .line 15
    invoke-direct {v1, p0, v2}, Lol0;-><init>(Lbm0;B)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0, v1}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 19
    .line 20
    .line 21
    :cond_0
    return-void
.end method


# virtual methods
.method public final A(Z)V
    .locals 12

    .line 1
    const-string v0, "In-progress recording shouldn\'t be null when in state "

    .line 2
    .line 3
    iget-object v1, p0, Ldc2;->j:Ljava/lang/Object;

    .line 4
    .line 5
    monitor-enter v1

    .line 6
    :try_start_0
    iget-object v2, p0, Ldc2;->o:Lcc2;

    .line 7
    .line 8
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 9
    .line 10
    .line 11
    move-result v2

    .line 12
    const/4 v3, 0x1

    .line 13
    const/4 v4, 0x0

    .line 14
    packed-switch v2, :pswitch_data_0

    .line 15
    .line 16
    .line 17
    :pswitch_0
    goto :goto_0

    .line 18
    :pswitch_1
    sget-object v0, Lcc2;->d0:Lcc2;

    .line 19
    .line 20
    invoke-virtual {p0, v0}, Ldc2;->I(Lcc2;)V

    .line 21
    .line 22
    .line 23
    :goto_0
    move v3, v4

    .line 24
    goto :goto_2

    .line 25
    :pswitch_2
    iget-object v2, p0, Ldc2;->u:Lhf;

    .line 26
    .line 27
    if-eqz v2, :cond_0

    .line 28
    .line 29
    move v2, v3

    .line 30
    goto :goto_1

    .line 31
    :cond_0
    move v2, v4

    .line 32
    :goto_1
    new-instance v5, Ljava/lang/StringBuilder;

    .line 33
    .line 34
    invoke-direct {v5, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    iget-object v0, p0, Ldc2;->o:Lcc2;

    .line 38
    .line 39
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    invoke-static {v0, v2}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 47
    .line 48
    .line 49
    iget-object v0, p0, Ldc2;->r:Lhf;

    .line 50
    .line 51
    iget-object v2, p0, Ldc2;->u:Lhf;

    .line 52
    .line 53
    if-ne v0, v2, :cond_1

    .line 54
    .line 55
    invoke-virtual {p0}, Ldc2;->M()Z

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    if-nez v0, :cond_2

    .line 60
    .line 61
    sget-object v0, Lcc2;->d0:Lcc2;

    .line 62
    .line 63
    invoke-virtual {p0, v0}, Ldc2;->I(Lcc2;)V

    .line 64
    .line 65
    .line 66
    move v11, v4

    .line 67
    move v4, v3

    .line 68
    move v3, v11

    .line 69
    goto :goto_2

    .line 70
    :cond_1
    new-instance p0, Ljava/lang/AssertionError;

    .line 71
    .line 72
    const-string p1, "In-progress recording does not match the active recording. Unable to reset encoder."

    .line 73
    .line 74
    invoke-direct {p0, p1}, Ljava/lang/AssertionError;-><init>(Ljava/lang/Object;)V

    .line 75
    .line 76
    .line 77
    throw p0

    .line 78
    :pswitch_3
    sget-object v0, Lcc2;->d0:Lcc2;

    .line 79
    .line 80
    invoke-virtual {p0, v0}, Ldc2;->R(Lcc2;)V

    .line 81
    .line 82
    .line 83
    :cond_2
    :goto_2
    :pswitch_4
    monitor-exit v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 84
    if-eqz v3, :cond_4

    .line 85
    .line 86
    if-eqz p1, :cond_3

    .line 87
    .line 88
    invoke-virtual {p0}, Ldc2;->C()V

    .line 89
    .line 90
    .line 91
    return-void

    .line 92
    :cond_3
    invoke-virtual {p0}, Ldc2;->B()V

    .line 93
    .line 94
    .line 95
    return-void

    .line 96
    :cond_4
    if-eqz v4, :cond_5

    .line 97
    .line 98
    iget-object v6, p0, Ldc2;->u:Lhf;

    .line 99
    .line 100
    const-wide/16 v7, -0x1

    .line 101
    .line 102
    const/4 v9, 0x4

    .line 103
    const/4 v10, 0x0

    .line 104
    move-object v5, p0

    .line 105
    invoke-virtual/range {v5 .. v10}, Ldc2;->O(Lhf;JILjava/lang/Exception;)V

    .line 106
    .line 107
    .line 108
    :cond_5
    return-void

    .line 109
    :goto_3
    :try_start_1
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 110
    throw p0

    .line 111
    :catchall_0
    move-exception v0

    .line 112
    move-object p0, v0

    .line 113
    goto :goto_3

    .line 114
    nop

    .line 115
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_4
        :pswitch_3
        :pswitch_3
        :pswitch_4
        :pswitch_2
        :pswitch_2
        :pswitch_1
        :pswitch_0
        :pswitch_4
    .end packed-switch
.end method

.method public final B()V
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Ldc2;->f0:Z

    .line 3
    .line 4
    iget-object v0, p0, Ldc2;->L:Lbm0;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    const-string v0, "Recorder"

    .line 9
    .line 10
    const-string v1, "Releasing audio encoder."

    .line 11
    .line 12
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    iget-object v0, p0, Ldc2;->L:Lbm0;

    .line 16
    .line 17
    iget-object v1, v0, Lbm0;->h:Lzj2;

    .line 18
    .line 19
    new-instance v2, Lol0;

    .line 20
    .line 21
    const/4 v3, 0x4

    .line 22
    invoke-direct {v2, v0, v3}, Lol0;-><init>(Lbm0;B)V

    .line 23
    .line 24
    .line 25
    invoke-virtual {v1, v2}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 26
    .line 27
    .line 28
    const/4 v0, 0x0

    .line 29
    iput-object v0, p0, Ldc2;->L:Lbm0;

    .line 30
    .line 31
    iput-object v0, p0, Ldc2;->M:Lb70;

    .line 32
    .line 33
    :cond_0
    iget-object v0, p0, Ldc2;->I:Lqc;

    .line 34
    .line 35
    if-eqz v0, :cond_1

    .line 36
    .line 37
    invoke-virtual {p0}, Ldc2;->z()V

    .line 38
    .line 39
    .line 40
    :cond_1
    const/4 v0, 0x1

    .line 41
    invoke-virtual {p0, v0}, Ldc2;->F(I)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {p0}, Ldc2;->C()V

    .line 45
    .line 46
    .line 47
    return-void
.end method

.method public final C()V
    .locals 6

    .line 1
    iget-object v0, p0, Ldc2;->J:Lbm0;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    if-eqz v0, :cond_2

    .line 6
    .line 7
    const-string v0, "Recorder"

    .line 8
    .line 9
    const-string v3, "Releasing video encoder."

    .line 10
    .line 11
    invoke-static {v0, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    iget-object v0, p0, Ldc2;->i0:Lt53;

    .line 15
    .line 16
    if-eqz v0, :cond_1

    .line 17
    .line 18
    iget-object v0, v0, Lt53;->d:Lbm0;

    .line 19
    .line 20
    iget-object v3, p0, Ldc2;->J:Lbm0;

    .line 21
    .line 22
    if-ne v0, v3, :cond_0

    .line 23
    .line 24
    move v0, v2

    .line 25
    goto :goto_0

    .line 26
    :cond_0
    move v0, v1

    .line 27
    :goto_0
    const/4 v3, 0x0

    .line 28
    invoke-static {v3, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 29
    .line 30
    .line 31
    const-string v0, "Recorder"

    .line 32
    .line 33
    new-instance v4, Ljava/lang/StringBuilder;

    .line 34
    .line 35
    const-string v5, "Releasing video encoder: "

    .line 36
    .line 37
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    iget-object v5, p0, Ldc2;->J:Lbm0;

    .line 41
    .line 42
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v4

    .line 49
    invoke-static {v0, v4}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    iget-object v0, p0, Ldc2;->i0:Lt53;

    .line 53
    .line 54
    invoke-virtual {v0}, Lt53;->b()V

    .line 55
    .line 56
    .line 57
    iput-object v3, p0, Ldc2;->i0:Lt53;

    .line 58
    .line 59
    iput-object v3, p0, Ldc2;->J:Lbm0;

    .line 60
    .line 61
    iput-object v3, p0, Ldc2;->K:Lb70;

    .line 62
    .line 63
    invoke-virtual {p0, v3}, Ldc2;->H(Landroid/view/Surface;)V

    .line 64
    .line 65
    .line 66
    goto :goto_1

    .line 67
    :cond_1
    invoke-virtual {p0}, Ldc2;->E()Lom1;

    .line 68
    .line 69
    .line 70
    :cond_2
    :goto_1
    iget-object v0, p0, Ldc2;->j:Ljava/lang/Object;

    .line 71
    .line 72
    monitor-enter v0

    .line 73
    :try_start_0
    iget-object v3, p0, Ldc2;->o:Lcc2;

    .line 74
    .line 75
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 76
    .line 77
    .line 78
    move-result v3

    .line 79
    packed-switch v3, :pswitch_data_0

    .line 80
    .line 81
    .line 82
    goto :goto_2

    .line 83
    :pswitch_0
    invoke-virtual {p0}, Ldc2;->M()Z

    .line 84
    .line 85
    .line 86
    move-result v3

    .line 87
    if-eqz v3, :cond_3

    .line 88
    .line 89
    move v2, v1

    .line 90
    goto :goto_2

    .line 91
    :cond_3
    :pswitch_1
    sget-object v3, Lcc2;->W:Lcc2;

    .line 92
    .line 93
    invoke-virtual {p0, v3}, Ldc2;->I(Lcc2;)V

    .line 94
    .line 95
    .line 96
    goto :goto_2

    .line 97
    :pswitch_2
    sget-object v3, Lcc2;->W:Lcc2;

    .line 98
    .line 99
    invoke-virtual {p0, v3}, Ldc2;->R(Lcc2;)V

    .line 100
    .line 101
    .line 102
    :goto_2
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 103
    iput-boolean v1, p0, Ldc2;->e0:Z

    .line 104
    .line 105
    if-eqz v2, :cond_4

    .line 106
    .line 107
    iget-object v0, p0, Ldc2;->C:Lct2;

    .line 108
    .line 109
    if-eqz v0, :cond_4

    .line 110
    .line 111
    iget-object v0, v0, Lct2;->h:Lfn;

    .line 112
    .line 113
    iget-object v0, v0, Lfn;->X:Len;

    .line 114
    .line 115
    invoke-virtual {v0}, Ln0;->isDone()Z

    .line 116
    .line 117
    .line 118
    move-result v0

    .line 119
    if-nez v0, :cond_4

    .line 120
    .line 121
    iget-object v0, p0, Ldc2;->C:Lct2;

    .line 122
    .line 123
    iget-object v2, p0, Ldc2;->D:Ljx2;

    .line 124
    .line 125
    invoke-virtual {p0, v0, v2, v1}, Ldc2;->k(Lct2;Ljx2;Z)V

    .line 126
    .line 127
    .line 128
    :cond_4
    return-void

    .line 129
    :goto_3
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 130
    throw p0

    .line 131
    :catchall_0
    move-exception p0

    .line 132
    goto :goto_3

    .line 133
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_2
        :pswitch_2
        :pswitch_1
        :pswitch_0
        :pswitch_0
        :pswitch_1
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final D()V
    .locals 3

    .line 1
    sget-object v0, Ldc2;->s0:Ljava/util/Set;

    .line 2
    .line 3
    iget-object v1, p0, Ldc2;->o:Lcc2;

    .line 4
    .line 5
    invoke-interface {v0, v1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    iget-object v0, p0, Ldc2;->p:Lcc2;

    .line 12
    .line 13
    invoke-virtual {p0, v0}, Ldc2;->I(Lcc2;)V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    new-instance v0, Ljava/lang/AssertionError;

    .line 18
    .line 19
    iget-object p0, p0, Ldc2;->o:Lcc2;

    .line 20
    .line 21
    new-instance v1, Ljava/lang/StringBuilder;

    .line 22
    .line 23
    const-string v2, "Cannot restore non-pending state when in state "

    .line 24
    .line 25
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-direct {v0, p0}, Ljava/lang/AssertionError;-><init>(Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    throw v0
.end method

.method public final E()Lom1;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "Try to safely release video encoder: "

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Ldc2;->J:Lbm0;

    .line 9
    .line 10
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    const-string v1, "Recorder"

    .line 18
    .line 19
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    iget-object p0, p0, Ldc2;->g0:Lt53;

    .line 23
    .line 24
    invoke-virtual {p0}, Lt53;->a()V

    .line 25
    .line 26
    .line 27
    iget-object p0, p0, Lt53;->h:Lom1;

    .line 28
    .line 29
    invoke-static {p0}, Lxf2;->f(Lom1;)Lom1;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0
.end method

.method public final F(I)V
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "Transitioning audio state: "

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget v1, p0, Ldc2;->q0:I

    .line 9
    .line 10
    invoke-static {v1}, Lo50;->z(I)Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v1, " --> "

    .line 18
    .line 19
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-static {p1}, Lo50;->z(I)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    const-string v1, "Recorder"

    .line 34
    .line 35
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    iput p1, p0, Ldc2;->q0:I

    .line 39
    .line 40
    return-void
.end method

.method public final G(Lvf;)V
    .locals 4

    .line 1
    const-string v0, "Recorder"

    .line 2
    .line 3
    new-instance v1, Ljava/lang/StringBuilder;

    .line 4
    .line 5
    const-string v2, "Update stream transformation info: "

    .line 6
    .line 7
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    iput-object p1, p0, Ldc2;->w:Lvf;

    .line 21
    .line 22
    iget-object v0, p0, Ldc2;->j:Ljava/lang/Object;

    .line 23
    .line 24
    monitor-enter v0

    .line 25
    :try_start_0
    iget-object v1, p0, Ldc2;->a:Lfu1;

    .line 26
    .line 27
    iget v2, p0, Ldc2;->q:I

    .line 28
    .line 29
    iget-object p0, p0, Ldc2;->o:Lcc2;

    .line 30
    .line 31
    invoke-static {p0}, Ldc2;->s(Lcc2;)I

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    new-instance v3, Lpf;

    .line 36
    .line 37
    invoke-direct {v3, v2, p0, p1}, Lpf;-><init>(IILvf;)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {v1, v3}, Lfu1;->b(Ljava/lang/Object;)V

    .line 41
    .line 42
    .line 43
    monitor-exit v0

    .line 44
    return-void

    .line 45
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 46
    throw p0

    .line 47
    :catchall_0
    move-exception p0

    .line 48
    goto :goto_0
.end method

.method public final H(Landroid/view/Surface;)V
    .locals 1

    .line 1
    iget-object v0, p0, Ldc2;->E:Landroid/view/Surface;

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iput-object p1, p0, Ldc2;->E:Landroid/view/Surface;

    .line 7
    .line 8
    iget-object v0, p0, Ldc2;->j:Ljava/lang/Object;

    .line 9
    .line 10
    monitor-enter v0

    .line 11
    if-eqz p1, :cond_1

    .line 12
    .line 13
    :try_start_0
    invoke-virtual {p1}, Ljava/lang/Object;->hashCode()I

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    goto :goto_0

    .line 18
    :cond_1
    const/4 p1, 0x0

    .line 19
    :goto_0
    invoke-virtual {p0, p1}, Ldc2;->J(I)V

    .line 20
    .line 21
    .line 22
    monitor-exit v0

    .line 23
    return-void

    .line 24
    :goto_1
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 25
    throw p0

    .line 26
    :catchall_0
    move-exception p0

    .line 27
    goto :goto_1
.end method

.method public final I(Lcc2;)V
    .locals 3

    .line 1
    iget-object v0, p0, Ldc2;->o:Lcc2;

    .line 2
    .line 3
    if-eq v0, p1, :cond_4

    .line 4
    .line 5
    new-instance v0, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v1, "Transitioning Recorder internal state: "

    .line 8
    .line 9
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    iget-object v1, p0, Ldc2;->o:Lcc2;

    .line 13
    .line 14
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v1, " --> "

    .line 18
    .line 19
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    const-string v1, "Recorder"

    .line 30
    .line 31
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    sget-object v0, Ldc2;->s0:Ljava/util/Set;

    .line 35
    .line 36
    invoke-interface {v0, p1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    if-eqz v1, :cond_1

    .line 41
    .line 42
    iget-object v1, p0, Ldc2;->o:Lcc2;

    .line 43
    .line 44
    invoke-interface {v0, v1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    move-result v0

    .line 48
    if-nez v0, :cond_2

    .line 49
    .line 50
    sget-object v0, Ldc2;->t0:Ljava/util/Set;

    .line 51
    .line 52
    iget-object v1, p0, Ldc2;->o:Lcc2;

    .line 53
    .line 54
    invoke-interface {v0, v1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    iget-object v1, p0, Ldc2;->o:Lcc2;

    .line 59
    .line 60
    if-eqz v0, :cond_0

    .line 61
    .line 62
    iput-object v1, p0, Ldc2;->p:Lcc2;

    .line 63
    .line 64
    invoke-static {v1}, Ldc2;->s(Lcc2;)I

    .line 65
    .line 66
    .line 67
    move-result v0

    .line 68
    goto :goto_0

    .line 69
    :cond_0
    const-string p0, "Invalid state transition. Should not be transitioning to a PENDING state from state "

    .line 70
    .line 71
    invoke-static {v1, p0}, Lp42;->o(Ljava/lang/Object;Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    return-void

    .line 75
    :cond_1
    iget-object v0, p0, Ldc2;->p:Lcc2;

    .line 76
    .line 77
    if-eqz v0, :cond_2

    .line 78
    .line 79
    const/4 v0, 0x0

    .line 80
    iput-object v0, p0, Ldc2;->p:Lcc2;

    .line 81
    .line 82
    :cond_2
    const/4 v0, 0x0

    .line 83
    :goto_0
    iput-object p1, p0, Ldc2;->o:Lcc2;

    .line 84
    .line 85
    if-nez v0, :cond_3

    .line 86
    .line 87
    invoke-static {p1}, Ldc2;->s(Lcc2;)I

    .line 88
    .line 89
    .line 90
    move-result v0

    .line 91
    :cond_3
    iget p1, p0, Ldc2;->q:I

    .line 92
    .line 93
    iget-object v1, p0, Ldc2;->w:Lvf;

    .line 94
    .line 95
    new-instance v2, Lpf;

    .line 96
    .line 97
    invoke-direct {v2, p1, v0, v1}, Lpf;-><init>(IILvf;)V

    .line 98
    .line 99
    .line 100
    iget-object p0, p0, Ldc2;->a:Lfu1;

    .line 101
    .line 102
    invoke-virtual {p0, v2}, Lfu1;->b(Ljava/lang/Object;)V

    .line 103
    .line 104
    .line 105
    return-void

    .line 106
    :cond_4
    new-instance p0, Ljava/lang/AssertionError;

    .line 107
    .line 108
    new-instance v0, Ljava/lang/StringBuilder;

    .line 109
    .line 110
    const-string v1, "Attempted to transition to state "

    .line 111
    .line 112
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 113
    .line 114
    .line 115
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 116
    .line 117
    .line 118
    const-string v1, ", but Recorder is already in state "

    .line 119
    .line 120
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 121
    .line 122
    .line 123
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 124
    .line 125
    .line 126
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 127
    .line 128
    .line 129
    move-result-object p1

    .line 130
    invoke-direct {p0, p1}, Ljava/lang/AssertionError;-><init>(Ljava/lang/Object;)V

    .line 131
    .line 132
    .line 133
    throw p0
.end method

.method public final J(I)V
    .locals 3

    .line 1
    iget v0, p0, Ldc2;->q:I

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 7
    .line 8
    const-string v1, "Transitioning streamId: "

    .line 9
    .line 10
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    iget v1, p0, Ldc2;->q:I

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    const-string v1, " --> "

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    const-string v1, "Recorder"

    .line 31
    .line 32
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    iput p1, p0, Ldc2;->q:I

    .line 36
    .line 37
    iget-object v0, p0, Ldc2;->o:Lcc2;

    .line 38
    .line 39
    invoke-static {v0}, Ldc2;->s(Lcc2;)I

    .line 40
    .line 41
    .line 42
    move-result v0

    .line 43
    iget-object v1, p0, Ldc2;->w:Lvf;

    .line 44
    .line 45
    new-instance v2, Lpf;

    .line 46
    .line 47
    invoke-direct {v2, p1, v0, v1}, Lpf;-><init>(IILvf;)V

    .line 48
    .line 49
    .line 50
    iget-object p0, p0, Ldc2;->a:Lfu1;

    .line 51
    .line 52
    invoke-virtual {p0, v2}, Lfu1;->b(Ljava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    return-void
.end method

.method public final K(Lhf;)V
    .locals 11

    .line 1
    iget-object v0, p0, Ldc2;->G:Lcc;

    .line 2
    .line 3
    if-nez v0, :cond_e

    .line 4
    .line 5
    invoke-virtual {p0}, Ldc2;->t()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    iget-object v1, p0, Ldc2;->a0:Lza;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {v1}, Lza;->c()Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    const-string p0, "Audio is enabled but no audio sample is ready. Cannot start muxer."

    .line 20
    .line 21
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :cond_0
    iget-object v0, p0, Ldc2;->Z:Lbl0;

    .line 26
    .line 27
    if-eqz v0, :cond_d

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    :try_start_0
    iput-object v2, p0, Ldc2;->Z:Lbl0;

    .line 31
    .line 32
    invoke-interface {v0}, Lbl0;->Z()J

    .line 33
    .line 34
    .line 35
    move-result-wide v3

    .line 36
    new-instance v5, Ljava/util/ArrayList;

    .line 37
    .line 38
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 39
    .line 40
    .line 41
    :cond_1
    :goto_0
    invoke-virtual {v1}, Lza;->c()Z

    .line 42
    .line 43
    .line 44
    move-result v6

    .line 45
    if-nez v6, :cond_2

    .line 46
    .line 47
    invoke-virtual {v1}, Lza;->a()Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v6

    .line 51
    check-cast v6, Lbl0;

    .line 52
    .line 53
    invoke-interface {v6}, Lbl0;->Z()J

    .line 54
    .line 55
    .line 56
    move-result-wide v7

    .line 57
    cmp-long v7, v7, v3

    .line 58
    .line 59
    if-ltz v7, :cond_1

    .line 60
    .line 61
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    goto :goto_0

    .line 65
    :cond_2
    invoke-interface {v0}, Lbl0;->size()J

    .line 66
    .line 67
    .line 68
    move-result-wide v3

    .line 69
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 70
    .line 71
    .line 72
    move-result v1

    .line 73
    const/4 v6, 0x0

    .line 74
    move v7, v6

    .line 75
    :goto_1
    if-ge v7, v1, :cond_3

    .line 76
    .line 77
    invoke-virtual {v5, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object v8

    .line 81
    add-int/lit8 v7, v7, 0x1

    .line 82
    .line 83
    check-cast v8, Lbl0;

    .line 84
    .line 85
    invoke-interface {v8}, Lbl0;->size()J

    .line 86
    .line 87
    .line 88
    move-result-wide v8

    .line 89
    add-long/2addr v3, v8

    .line 90
    goto :goto_1

    .line 91
    :cond_3
    iget-wide v7, p0, Ldc2;->V:J
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 92
    .line 93
    const-wide/16 v9, 0x0

    .line 94
    .line 95
    cmp-long v1, v7, v9

    .line 96
    .line 97
    const-string v9, "Recorder"

    .line 98
    .line 99
    if-eqz v1, :cond_4

    .line 100
    .line 101
    cmp-long v1, v3, v7

    .line 102
    .line 103
    if-lez v1, :cond_4

    .line 104
    .line 105
    :try_start_1
    const-string v1, "Initial data exceeds file size limit %d > %d"

    .line 106
    .line 107
    invoke-static {v3, v4}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 108
    .line 109
    .line 110
    move-result-object v3

    .line 111
    iget-wide v4, p0, Ldc2;->V:J

    .line 112
    .line 113
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 114
    .line 115
    .line 116
    move-result-object v4

    .line 117
    filled-new-array {v3, v4}, [Ljava/lang/Object;

    .line 118
    .line 119
    .line 120
    move-result-object v3

    .line 121
    invoke-static {v1, v3}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 122
    .line 123
    .line 124
    move-result-object v1

    .line 125
    invoke-static {v9, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 126
    .line 127
    .line 128
    const/4 v1, 0x2

    .line 129
    invoke-virtual {p0, p1, v1, v2}, Ldc2;->x(Lhf;ILjava/lang/Exception;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 130
    .line 131
    .line 132
    goto/16 :goto_7

    .line 133
    .line 134
    :cond_4
    const/4 v1, 0x3

    .line 135
    const/4 v2, 0x5

    .line 136
    :try_start_2
    iget-object v3, p0, Ldc2;->y:Lqp1;

    .line 137
    .line 138
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 139
    .line 140
    .line 141
    iget-object v3, v3, Lqp1;->a:Lc60;

    .line 142
    .line 143
    iget v3, v3, Lc60;->a:I

    .line 144
    .line 145
    const/4 v4, 0x1

    .line 146
    if-ne v3, v4, :cond_5

    .line 147
    .line 148
    move v3, v4

    .line 149
    goto :goto_2

    .line 150
    :cond_5
    move v3, v6

    .line 151
    :goto_2
    new-instance v7, Lwb2;

    .line 152
    .line 153
    invoke-direct {v7, p0, v6}, Lwb2;-><init>(Ljava/lang/Object;B)V

    .line 154
    .line 155
    .line 156
    invoke-virtual {p1, v3, v7}, Lhf;->j(ILwb2;)Lcc;

    .line 157
    .line 158
    .line 159
    move-result-object v3
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_3
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 160
    :try_start_3
    iget-object v7, p0, Ldc2;->x:Lvf;

    .line 161
    .line 162
    if-eqz v7, :cond_6

    .line 163
    .line 164
    invoke-virtual {p0, v7}, Ldc2;->G(Lvf;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 165
    .line 166
    .line 167
    :try_start_4
    iget v7, v7, Lvf;->b:I

    .line 168
    .line 169
    invoke-virtual {v3, v7}, Lcc;->n(I)V
    :try_end_4
    .catch Ljava/lang/IllegalArgumentException; {:try_start_4 .. :try_end_4} :catch_0
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 170
    .line 171
    .line 172
    goto :goto_3

    .line 173
    :catch_0
    move-exception v1

    .line 174
    :try_start_5
    invoke-virtual {v3}, Lcc;->j()V

    .line 175
    .line 176
    .line 177
    invoke-virtual {p0, p1, v2, v1}, Ldc2;->x(Lhf;ILjava/lang/Exception;)V

    .line 178
    .line 179
    .line 180
    goto/16 :goto_7

    .line 181
    .line 182
    :cond_6
    :goto_3
    iget-object v7, p1, Lhf;->e0:Lir0;

    .line 183
    .line 184
    iget-object v7, v7, Lir0;->a:Loe;

    .line 185
    .line 186
    iget-object v7, p0, Ldc2;->h0:Lbg;

    .line 187
    .line 188
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 189
    .line 190
    .line 191
    iget v8, v7, Lbg;->g:I

    .line 192
    .line 193
    iget v7, v7, Lbg;->h:I
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 194
    .line 195
    if-le v8, v7, :cond_7

    .line 196
    .line 197
    move v7, v4

    .line 198
    goto :goto_4

    .line 199
    :cond_7
    move v7, v6

    .line 200
    :goto_4
    if-eqz v7, :cond_8

    .line 201
    .line 202
    :try_start_6
    invoke-virtual {v3, v8}, Lcc;->m(I)V
    :try_end_6
    .catch Ljava/lang/IllegalArgumentException; {:try_start_6 .. :try_end_6} :catch_1
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 203
    .line 204
    .line 205
    goto :goto_5

    .line 206
    :catch_1
    move-exception v1

    .line 207
    :try_start_7
    invoke-virtual {v3}, Lcc;->j()V

    .line 208
    .line 209
    .line 210
    invoke-virtual {p0, p1, v2, v1}, Ldc2;->x(Lhf;ILjava/lang/Exception;)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_0

    .line 211
    .line 212
    .line 213
    goto/16 :goto_7

    .line 214
    .line 215
    :cond_8
    :goto_5
    :try_start_8
    new-instance v2, Ljava/lang/StringBuilder;

    .line 216
    .line 217
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 218
    .line 219
    .line 220
    const-string v7, "Muxer.addTrack() for video "

    .line 221
    .line 222
    invoke-virtual {v2, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 223
    .line 224
    .line 225
    iget-object v7, p0, Ldc2;->K:Lb70;

    .line 226
    .line 227
    iget-object v7, v7, Lb70;->X:Ljava/lang/Object;

    .line 228
    .line 229
    check-cast v7, Landroid/media/MediaFormat;

    .line 230
    .line 231
    invoke-virtual {v2, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 232
    .line 233
    .line 234
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 235
    .line 236
    .line 237
    move-result-object v2

    .line 238
    invoke-static {v9, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 239
    .line 240
    .line 241
    iget-object v2, p0, Ldc2;->K:Lb70;

    .line 242
    .line 243
    iget-object v2, v2, Lb70;->X:Ljava/lang/Object;

    .line 244
    .line 245
    check-cast v2, Landroid/media/MediaFormat;

    .line 246
    .line 247
    invoke-virtual {v3, v2}, Lcc;->a(Landroid/media/MediaFormat;)I

    .line 248
    .line 249
    .line 250
    move-result v2

    .line 251
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 252
    .line 253
    .line 254
    move-result-object v2

    .line 255
    iput-object v2, p0, Ldc2;->B:Ljava/lang/Integer;

    .line 256
    .line 257
    invoke-virtual {p0}, Ldc2;->t()Z

    .line 258
    .line 259
    .line 260
    move-result v2

    .line 261
    if-eqz v2, :cond_9

    .line 262
    .line 263
    new-instance v2, Ljava/lang/StringBuilder;

    .line 264
    .line 265
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 266
    .line 267
    .line 268
    const-string v7, "Muxer.addTrack() for audio "

    .line 269
    .line 270
    invoke-virtual {v2, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 271
    .line 272
    .line 273
    iget-object v7, p0, Ldc2;->M:Lb70;

    .line 274
    .line 275
    iget-object v7, v7, Lb70;->X:Ljava/lang/Object;

    .line 276
    .line 277
    check-cast v7, Landroid/media/MediaFormat;

    .line 278
    .line 279
    invoke-virtual {v2, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 280
    .line 281
    .line 282
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 283
    .line 284
    .line 285
    move-result-object v2

    .line 286
    invoke-static {v9, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 287
    .line 288
    .line 289
    iget-object v2, p0, Ldc2;->M:Lb70;

    .line 290
    .line 291
    iget-object v2, v2, Lb70;->X:Ljava/lang/Object;

    .line 292
    .line 293
    check-cast v2, Landroid/media/MediaFormat;

    .line 294
    .line 295
    invoke-virtual {v3, v2}, Lcc;->a(Landroid/media/MediaFormat;)I

    .line 296
    .line 297
    .line 298
    move-result v2

    .line 299
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 300
    .line 301
    .line 302
    move-result-object v2

    .line 303
    iput-object v2, p0, Ldc2;->A:Ljava/lang/Integer;

    .line 304
    .line 305
    :cond_9
    const-string v2, "Muxer.start()"

    .line 306
    .line 307
    invoke-static {v9, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 308
    .line 309
    .line 310
    invoke-virtual {v3}, Lcc;->o()V
    :try_end_8
    .catch Lpu1; {:try_start_8 .. :try_end_8} :catch_2
    .catchall {:try_start_8 .. :try_end_8} :catchall_0

    .line 311
    .line 312
    .line 313
    :try_start_9
    iput-object v3, p0, Ldc2;->G:Lcc;

    .line 314
    .line 315
    invoke-virtual {p0, v0, p1}, Ldc2;->T(Lbl0;Lhf;)V

    .line 316
    .line 317
    .line 318
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 319
    .line 320
    .line 321
    move-result v1

    .line 322
    :goto_6
    if-ge v6, v1, :cond_c

    .line 323
    .line 324
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 325
    .line 326
    .line 327
    move-result-object v2

    .line 328
    add-int/lit8 v6, v6, 0x1

    .line 329
    .line 330
    check-cast v2, Lbl0;

    .line 331
    .line 332
    invoke-virtual {p0, v2, p1}, Ldc2;->S(Lbl0;Lhf;)V

    .line 333
    .line 334
    .line 335
    goto :goto_6

    .line 336
    :catch_2
    move-exception v2

    .line 337
    const-string v5, "Failed to setup and start muxer"

    .line 338
    .line 339
    invoke-static {v9, v5, v2}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 340
    .line 341
    .line 342
    invoke-virtual {v3}, Lcc;->j()V

    .line 343
    .line 344
    .line 345
    invoke-virtual {p0, v2}, Ldc2;->r(Ljava/lang/Exception;)Z

    .line 346
    .line 347
    .line 348
    move-result v3

    .line 349
    if-nez v3, :cond_a

    .line 350
    .line 351
    move v1, v4

    .line 352
    :cond_a
    invoke-virtual {p0, p1, v1, v2}, Ldc2;->x(Lhf;ILjava/lang/Exception;)V

    .line 353
    .line 354
    .line 355
    goto :goto_7

    .line 356
    :catch_3
    move-exception v3

    .line 357
    invoke-virtual {p0, v3}, Ldc2;->r(Ljava/lang/Exception;)Z

    .line 358
    .line 359
    .line 360
    move-result v4

    .line 361
    if-nez v4, :cond_b

    .line 362
    .line 363
    move v1, v2

    .line 364
    :cond_b
    invoke-virtual {p0, p1, v1, v3}, Ldc2;->x(Lhf;ILjava/lang/Exception;)V
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_0

    .line 365
    .line 366
    .line 367
    :cond_c
    :goto_7
    invoke-interface {v0}, Ljava/lang/AutoCloseable;->close()V

    .line 368
    .line 369
    .line 370
    return-void

    .line 371
    :catchall_0
    move-exception p0

    .line 372
    :try_start_a
    invoke-interface {v0}, Ljava/lang/AutoCloseable;->close()V
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_1

    .line 373
    .line 374
    .line 375
    goto :goto_8

    .line 376
    :catchall_1
    move-exception p1

    .line 377
    invoke-virtual {p0, p1}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 378
    .line 379
    .line 380
    :goto_8
    throw p0

    .line 381
    :cond_d
    const-string p0, "Muxer cannot be started without an encoded video frame."

    .line 382
    .line 383
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 384
    .line 385
    .line 386
    return-void

    .line 387
    :cond_e
    const-string p0, "Unable to set up muxer when one already exists."

    .line 388
    .line 389
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 390
    .line 391
    .line 392
    return-void
.end method

.method public final L(Lhf;)V
    .locals 14

    .line 1
    iget-object v0, p0, Ldc2;->H:Lfu1;

    .line 2
    .line 3
    invoke-static {v0}, Ldc2;->p(Lfu1;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Lfq1;

    .line 8
    .line 9
    iget-object v1, p0, Ldc2;->y:Lqp1;

    .line 10
    .line 11
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    iget-object v1, v1, Lqp1;->c:Lhc;

    .line 15
    .line 16
    if-eqz v1, :cond_9

    .line 17
    .line 18
    iget-object v7, v1, Lhc;->c:Lhe;

    .line 19
    .line 20
    iget-object v2, p0, Ldc2;->h0:Lbg;

    .line 21
    .line 22
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    iget v3, v2, Lbg;->h:I

    .line 26
    .line 27
    iget v2, v2, Lbg;->g:I

    .line 28
    .line 29
    const/4 v4, 0x0

    .line 30
    if-le v2, v3, :cond_0

    .line 31
    .line 32
    new-instance v5, Landroid/util/Rational;

    .line 33
    .line 34
    invoke-direct {v5, v2, v3}, Landroid/util/Rational;-><init>(II)V

    .line 35
    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_0
    move-object v5, v4

    .line 39
    :goto_0
    iget-object v2, v0, Lfq1;->b:Lsc;

    .line 40
    .line 41
    iget-object v3, v1, Lhc;->a:Ljava/lang/String;

    .line 42
    .line 43
    const/4 v6, 0x1

    .line 44
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 45
    .line 46
    .line 47
    move-result-object v8

    .line 48
    if-nez v3, :cond_1

    .line 49
    .line 50
    const-string v9, "<Unspecified>"

    .line 51
    .line 52
    goto :goto_1

    .line 53
    :cond_1
    move-object v9, v3

    .line 54
    :goto_1
    const-string v10, "audio/opus"

    .line 55
    .line 56
    invoke-virtual {v9, v10}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    move-result v9

    .line 60
    if-eqz v9, :cond_2

    .line 61
    .line 62
    const v9, 0xbb80

    .line 63
    .line 64
    .line 65
    goto :goto_2

    .line 66
    :cond_2
    const v9, 0xac44

    .line 67
    .line 68
    .line 69
    :goto_2
    if-eqz v7, :cond_3

    .line 70
    .line 71
    iget v6, v7, Lhe;->e:I

    .line 72
    .line 73
    iget v9, v7, Lhe;->d:I

    .line 74
    .line 75
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 76
    .line 77
    .line 78
    move-result-object v10

    .line 79
    filled-new-array {v10, v8}, [Ljava/lang/Integer;

    .line 80
    .line 81
    .line 82
    move-result-object v8

    .line 83
    invoke-static {v8}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 84
    .line 85
    .line 86
    move-result-object v8

    .line 87
    invoke-static {v2, v6, v9, v8, v5}, Lgv3;->b(Lsc;IILjava/util/List;Landroid/util/Rational;)Lsd;

    .line 88
    .line 89
    .line 90
    move-result-object v6

    .line 91
    :goto_3
    move-object v9, v6

    .line 92
    goto :goto_4

    .line 93
    :cond_3
    invoke-static {v8}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 94
    .line 95
    .line 96
    move-result-object v8

    .line 97
    invoke-static {v2, v6, v9, v8, v5}, Lgv3;->b(Lsc;IILjava/util/List;Landroid/util/Rational;)Lsd;

    .line 98
    .line 99
    .line 100
    move-result-object v6

    .line 101
    goto :goto_3

    .line 102
    :goto_4
    new-instance v6, Ljava/lang/StringBuilder;

    .line 103
    .line 104
    const-string v8, "Resolved AUDIO settings: "

    .line 105
    .line 106
    invoke-direct {v6, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    invoke-virtual {v6, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 110
    .line 111
    .line 112
    const-string v8, " [audioSpec: "

    .line 113
    .line 114
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 118
    .line 119
    .line 120
    const-string v2, ", compatibleAudioProfile: "

    .line 121
    .line 122
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 123
    .line 124
    .line 125
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 126
    .line 127
    .line 128
    const-string v2, ", captureToEncodeRatio: "

    .line 129
    .line 130
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 131
    .line 132
    .line 133
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 134
    .line 135
    .line 136
    const-string v2, ", audioMime: "

    .line 137
    .line 138
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 139
    .line 140
    .line 141
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 142
    .line 143
    .line 144
    const-string v2, "]"

    .line 145
    .line 146
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 147
    .line 148
    .line 149
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 150
    .line 151
    .line 152
    move-result-object v2

    .line 153
    const-string v3, "AudioConfigUtil"

    .line 154
    .line 155
    invoke-static {v3, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 156
    .line 157
    .line 158
    iget-object v2, p0, Ldc2;->I:Lqc;

    .line 159
    .line 160
    if-eqz v2, :cond_4

    .line 161
    .line 162
    invoke-virtual {p0}, Ldc2;->z()V

    .line 163
    .line 164
    .line 165
    :cond_4
    iget-boolean v2, p1, Lhf;->h0:Z

    .line 166
    .line 167
    if-eqz v2, :cond_8

    .line 168
    .line 169
    iget-object v2, p1, Lhf;->a0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 170
    .line 171
    invoke-virtual {v2, v4}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 172
    .line 173
    .line 174
    move-result-object v2

    .line 175
    check-cast v2, Lac2;

    .line 176
    .line 177
    if-eqz v2, :cond_7

    .line 178
    .line 179
    new-instance v8, Lqc;

    .line 180
    .line 181
    iget-object v11, v2, Lac2;->a:Landroid/content/Context;

    .line 182
    .line 183
    iget-object v13, v2, Lac2;->b:Lp42;

    .line 184
    .line 185
    sget-object v10, Ldc2;->E0:Lzj2;

    .line 186
    .line 187
    iget-object v12, p0, Ldc2;->p0:Ljava/util/List;

    .line 188
    .line 189
    invoke-direct/range {v8 .. v13}, Lqc;-><init>(Lsd;Lzj2;Landroid/content/Context;Ljava/util/List;Lp42;)V

    .line 190
    .line 191
    .line 192
    iput-object v8, p0, Ldc2;->I:Lqc;

    .line 193
    .line 194
    invoke-virtual {v8}, Ljava/lang/Object;->hashCode()I

    .line 195
    .line 196
    .line 197
    move-result p1

    .line 198
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 199
    .line 200
    .line 201
    move-result-object p1

    .line 202
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 203
    .line 204
    .line 205
    move-result-object p1

    .line 206
    const-string v2, "Set up new audio source: 0x%x"

    .line 207
    .line 208
    invoke-static {v2, p1}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 209
    .line 210
    .line 211
    move-result-object p1

    .line 212
    const-string v2, "Recorder"

    .line 213
    .line 214
    invoke-static {v2, p1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 215
    .line 216
    .line 217
    iget-object v5, v0, Lfq1;->b:Lsc;

    .line 218
    .line 219
    iget-object v6, v8, Lqc;->v:Lsd;

    .line 220
    .line 221
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 222
    .line 223
    .line 224
    iget-object v3, v1, Lhc;->a:Ljava/lang/String;

    .line 225
    .line 226
    iget v4, v1, Lhc;->b:I

    .line 227
    .line 228
    if-eqz v7, :cond_5

    .line 229
    .line 230
    new-instance v2, Lbc;

    .line 231
    .line 232
    invoke-direct/range {v2 .. v7}, Lbc;-><init>(Ljava/lang/String;ILsc;Lsd;Lhe;)V

    .line 233
    .line 234
    .line 235
    goto :goto_5

    .line 236
    :cond_5
    new-instance v2, Lcc;

    .line 237
    .line 238
    invoke-direct {v2, v3, v4, v5, v6}, Lcc;-><init>(Ljava/lang/String;ILsc;Lsd;)V

    .line 239
    .line 240
    .line 241
    :goto_5
    invoke-interface {v2}, Lkr2;->get()Ljava/lang/Object;

    .line 242
    .line 243
    .line 244
    move-result-object p1

    .line 245
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 246
    .line 247
    .line 248
    check-cast p1, Lrd;

    .line 249
    .line 250
    iget-object v0, p0, Ldc2;->C:Lct2;

    .line 251
    .line 252
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 253
    .line 254
    .line 255
    iget v0, v0, Lct2;->g:I

    .line 256
    .line 257
    iget-object v1, p0, Ldc2;->f:Lp42;

    .line 258
    .line 259
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 260
    .line 261
    .line 262
    new-instance v1, Lbm0;

    .line 263
    .line 264
    iget-object v2, p0, Ldc2;->c:Ljava/util/concurrent/Executor;

    .line 265
    .line 266
    invoke-direct {v1, v2, p1, v0}, Lbm0;-><init>(Ljava/util/concurrent/Executor;Lml0;I)V

    .line 267
    .line 268
    .line 269
    iput-object v1, p0, Ldc2;->L:Lbm0;

    .line 270
    .line 271
    iget-object p1, v1, Lbm0;->f:Lgl0;

    .line 272
    .line 273
    instance-of v0, p1, Lwl0;

    .line 274
    .line 275
    if-eqz v0, :cond_6

    .line 276
    .line 277
    iget-object p0, p0, Ldc2;->I:Lqc;

    .line 278
    .line 279
    check-cast p1, Lwl0;

    .line 280
    .line 281
    iget-object v0, p0, Lqc;->a:Lzj2;

    .line 282
    .line 283
    new-instance v1, Lv5;

    .line 284
    .line 285
    const/4 v2, 0x2

    .line 286
    invoke-direct {v1, p0, p1, v2}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 287
    .line 288
    .line 289
    invoke-virtual {v0, v1}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 290
    .line 291
    .line 292
    return-void

    .line 293
    :cond_6
    const-string p0, "The EncoderInput of audio isn\'t a ByteBufferInput."

    .line 294
    .line 295
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 296
    .line 297
    .line 298
    return-void

    .line 299
    :cond_7
    const-string p0, "One-time audio source creation has already occurred for recording "

    .line 300
    .line 301
    invoke-static {p1, p0}, Lp42;->o(Ljava/lang/Object;Ljava/lang/String;)V

    .line 302
    .line 303
    .line 304
    return-void

    .line 305
    :cond_8
    const-string p0, "Recording does not have audio enabled. Unable to create audio source for recording "

    .line 306
    .line 307
    invoke-static {p1, p0}, Lp42;->o(Ljava/lang/Object;Ljava/lang/String;)V

    .line 308
    .line 309
    .line 310
    return-void

    .line 311
    :cond_9
    new-instance p0, Ldg1;

    .line 312
    .line 313
    const-string p1, "Audio is required but no audio mime info was found"

    .line 314
    .line 315
    invoke-direct {p0, p1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 316
    .line 317
    .line 318
    throw p0
.end method

.method public final M()Z
    .locals 1

    .line 1
    iget-object v0, p0, Ldc2;->u:Lhf;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    iget-boolean v0, v0, Lhf;->i0:Z

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-boolean p0, p0, Ldc2;->f0:Z

    .line 10
    .line 11
    if-eqz p0, :cond_1

    .line 12
    .line 13
    :cond_0
    const/4 p0, 0x1

    .line 14
    return p0

    .line 15
    :cond_1
    const/4 p0, 0x0

    .line 16
    return p0
.end method

.method public final N(Lhf;Z)V
    .locals 13

    .line 1
    iget-object v0, p0, Ldc2;->u:Lhf;

    .line 2
    .line 3
    if-nez v0, :cond_e

    .line 4
    .line 5
    iput-object p1, p0, Ldc2;->u:Lhf;

    .line 6
    .line 7
    iget-object v0, p1, Lhf;->e0:Lir0;

    .line 8
    .line 9
    iget-boolean v1, p1, Lhf;->h0:Z

    .line 10
    .line 11
    iget-object v2, p0, Ldc2;->h:Lp42;

    .line 12
    .line 13
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    new-instance v2, Lnu0;

    .line 17
    .line 18
    invoke-direct {v2, v0}, Lnu0;-><init>(Lir0;)V

    .line 19
    .line 20
    .line 21
    iput-object v2, p0, Ldc2;->m0:Lnu0;

    .line 22
    .line 23
    invoke-virtual {v2}, Lnu0;->e()J

    .line 24
    .line 25
    .line 26
    move-result-wide v2

    .line 27
    new-instance v4, Ljava/lang/StringBuilder;

    .line 28
    .line 29
    const-string v5, "availableBytes = "

    .line 30
    .line 31
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    invoke-static {v2, v3}, Lvx3;->a(J)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v5

    .line 38
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v4

    .line 45
    const-string v5, "Recorder"

    .line 46
    .line 47
    invoke-static {v5, v4}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    iget-wide v6, p0, Ldc2;->l:J

    .line 51
    .line 52
    cmp-long v4, v2, v6

    .line 53
    .line 54
    const/4 v8, 0x0

    .line 55
    const/4 v9, 0x1

    .line 56
    if-gez v4, :cond_0

    .line 57
    .line 58
    move v4, v9

    .line 59
    goto :goto_0

    .line 60
    :cond_0
    move v4, v8

    .line 61
    :goto_0
    const/4 v10, 0x3

    .line 62
    if-eqz v4, :cond_1

    .line 63
    .line 64
    new-instance v0, Ljava/io/IOException;

    .line 65
    .line 66
    invoke-static {v2, v3}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 67
    .line 68
    .line 69
    move-result-object v1

    .line 70
    invoke-static {v6, v7}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 71
    .line 72
    .line 73
    move-result-object v2

    .line 74
    filled-new-array {v1, v2}, [Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v1

    .line 78
    const-string v2, "Insufficient storage space. The available storage (%d bytes) is below the required threshold of %d bytes."

    .line 79
    .line 80
    invoke-static {v2, v1}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 81
    .line 82
    .line 83
    move-result-object v1

    .line 84
    invoke-direct {v0, v1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    invoke-virtual {p0, v10, v0}, Ldc2;->l(ILjava/lang/Throwable;)V

    .line 88
    .line 89
    .line 90
    goto/16 :goto_5

    .line 91
    .line 92
    :cond_1
    sub-long/2addr v2, v6

    .line 93
    iput-wide v2, p0, Ldc2;->n0:J

    .line 94
    .line 95
    iget-object v2, v0, Lir0;->a:Loe;

    .line 96
    .line 97
    iget-wide v2, v2, Loe;->a:J

    .line 98
    .line 99
    const-wide/16 v6, 0x0

    .line 100
    .line 101
    cmp-long v4, v2, v6

    .line 102
    .line 103
    if-lez v4, :cond_2

    .line 104
    .line 105
    long-to-double v2, v2

    .line 106
    const-wide v11, 0x3fee666666666666L    # 0.95

    .line 107
    .line 108
    .line 109
    .line 110
    .line 111
    mul-double/2addr v2, v11

    .line 112
    invoke-static {v2, v3}, Ljava/lang/Math;->round(D)J

    .line 113
    .line 114
    .line 115
    move-result-wide v2

    .line 116
    iput-wide v2, p0, Ldc2;->V:J

    .line 117
    .line 118
    new-instance v2, Ljava/lang/StringBuilder;

    .line 119
    .line 120
    const-string v3, "File size limit in bytes: "

    .line 121
    .line 122
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 123
    .line 124
    .line 125
    iget-wide v3, p0, Ldc2;->V:J

    .line 126
    .line 127
    invoke-virtual {v2, v3, v4}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object v2

    .line 134
    invoke-static {v5, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 135
    .line 136
    .line 137
    goto :goto_1

    .line 138
    :cond_2
    iput-wide v6, p0, Ldc2;->V:J

    .line 139
    .line 140
    :goto_1
    iget-object v0, v0, Lir0;->a:Loe;

    .line 141
    .line 142
    iget-wide v2, v0, Loe;->b:J

    .line 143
    .line 144
    cmp-long v0, v2, v6

    .line 145
    .line 146
    if-lez v0, :cond_3

    .line 147
    .line 148
    sget-object v0, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 149
    .line 150
    invoke-virtual {v0, v2, v3}, Ljava/util/concurrent/TimeUnit;->toMicros(J)J

    .line 151
    .line 152
    .line 153
    move-result-wide v2

    .line 154
    iput-wide v2, p0, Ldc2;->W:J

    .line 155
    .line 156
    new-instance v0, Ljava/lang/StringBuilder;

    .line 157
    .line 158
    const-string v2, "Duration limit in microseconds: "

    .line 159
    .line 160
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 161
    .line 162
    .line 163
    iget-wide v2, p0, Ldc2;->W:J

    .line 164
    .line 165
    invoke-virtual {v0, v2, v3}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 166
    .line 167
    .line 168
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 169
    .line 170
    .line 171
    move-result-object v0

    .line 172
    invoke-static {v5, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 173
    .line 174
    .line 175
    goto :goto_2

    .line 176
    :cond_3
    iput-wide v6, p0, Ldc2;->W:J

    .line 177
    .line 178
    :goto_2
    iget v0, p0, Ldc2;->q0:I

    .line 179
    .line 180
    invoke-static {v0}, Lc70;->w(I)I

    .line 181
    .line 182
    .line 183
    move-result v0

    .line 184
    const/4 v2, 0x5

    .line 185
    const/4 v3, 0x4

    .line 186
    if-eqz v0, :cond_7

    .line 187
    .line 188
    if-eq v0, v9, :cond_5

    .line 189
    .line 190
    const/4 v1, 0x2

    .line 191
    if-eq v0, v1, :cond_4

    .line 192
    .line 193
    if-eq v0, v10, :cond_4

    .line 194
    .line 195
    if-eq v0, v3, :cond_4

    .line 196
    .line 197
    if-ne v0, v2, :cond_b

    .line 198
    .line 199
    :cond_4
    iget p0, p0, Ldc2;->q0:I

    .line 200
    .line 201
    invoke-static {p0}, Lo50;->z(I)Ljava/lang/String;

    .line 202
    .line 203
    .line 204
    move-result-object p0

    .line 205
    const-string p1, "Incorrectly invoke startInternal in audio state "

    .line 206
    .line 207
    invoke-virtual {p1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 208
    .line 209
    .line 210
    move-result-object p0

    .line 211
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 212
    .line 213
    .line 214
    return-void

    .line 215
    :cond_5
    if-eqz v1, :cond_6

    .line 216
    .line 217
    move v10, v3

    .line 218
    :cond_6
    invoke-virtual {p0, v10}, Ldc2;->F(I)V

    .line 219
    .line 220
    .line 221
    goto :goto_4

    .line 222
    :cond_7
    if-eqz v1, :cond_b

    .line 223
    .line 224
    iget-object v0, p0, Ldc2;->H:Lfu1;

    .line 225
    .line 226
    invoke-static {v0}, Ldc2;->p(Lfu1;)Ljava/lang/Object;

    .line 227
    .line 228
    .line 229
    move-result-object v0

    .line 230
    check-cast v0, Lfq1;

    .line 231
    .line 232
    iget-object v0, v0, Lfq1;->b:Lsc;

    .line 233
    .line 234
    :try_start_0
    invoke-virtual {p0}, Ldc2;->M()Z

    .line 235
    .line 236
    .line 237
    move-result v0

    .line 238
    if-eqz v0, :cond_8

    .line 239
    .line 240
    iget-object v0, p0, Ldc2;->L:Lbm0;

    .line 241
    .line 242
    if-nez v0, :cond_9

    .line 243
    .line 244
    :cond_8
    invoke-virtual {p0, p1}, Ldc2;->L(Lhf;)V

    .line 245
    .line 246
    .line 247
    :cond_9
    invoke-virtual {p0, v3}, Ldc2;->F(I)V
    :try_end_0
    .catch Lrc; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ldg1; {:try_start_0 .. :try_end_0} :catch_0

    .line 248
    .line 249
    .line 250
    goto :goto_4

    .line 251
    :catch_0
    move-exception v0

    .line 252
    goto :goto_3

    .line 253
    :catch_1
    move-exception v0

    .line 254
    :goto_3
    const-string v1, "Unable to create audio resource with error: "

    .line 255
    .line 256
    invoke-static {v5, v1, v0}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 257
    .line 258
    .line 259
    instance-of v1, v0, Ldg1;

    .line 260
    .line 261
    if-nez v1, :cond_a

    .line 262
    .line 263
    const/4 v2, 0x6

    .line 264
    :cond_a
    invoke-virtual {p0, v2}, Ldc2;->F(I)V

    .line 265
    .line 266
    .line 267
    iput-object v0, p0, Ldc2;->b0:Ljava/lang/Throwable;

    .line 268
    .line 269
    :cond_b
    :goto_4
    invoke-virtual {p0, p1, v8}, Ldc2;->P(Lhf;Z)V

    .line 270
    .line 271
    .line 272
    iget-object v0, p0, Ldc2;->n:Lew1;

    .line 273
    .line 274
    invoke-virtual {v0}, Lew1;->n()J

    .line 275
    .line 276
    .line 277
    move-result-wide v0

    .line 278
    invoke-virtual {p0}, Ldc2;->t()Z

    .line 279
    .line 280
    .line 281
    move-result v2

    .line 282
    if-eqz v2, :cond_c

    .line 283
    .line 284
    iget-object v2, p0, Ldc2;->I:Lqc;

    .line 285
    .line 286
    iget-object v3, p1, Lhf;->c0:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 287
    .line 288
    invoke-virtual {v3}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 289
    .line 290
    .line 291
    move-result v3

    .line 292
    iget-object v4, v2, Lqc;->a:Lzj2;

    .line 293
    .line 294
    new-instance v5, Loc;

    .line 295
    .line 296
    invoke-direct {v5, v2, v3, v8}, Loc;-><init>(Ljava/lang/Object;ZB)V

    .line 297
    .line 298
    .line 299
    invoke-virtual {v4, v5}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 300
    .line 301
    .line 302
    iget-object v2, p0, Ldc2;->L:Lbm0;

    .line 303
    .line 304
    invoke-virtual {v2, v0, v1}, Lbm0;->n(J)V

    .line 305
    .line 306
    .line 307
    :cond_c
    iget-object v2, p0, Ldc2;->J:Lbm0;

    .line 308
    .line 309
    invoke-virtual {v2, v0, v1}, Lbm0;->n(J)V

    .line 310
    .line 311
    .line 312
    iget-object v0, p0, Ldc2;->u:Lhf;

    .line 313
    .line 314
    iget-object v1, v0, Lhf;->e0:Lir0;

    .line 315
    .line 316
    invoke-virtual {p0}, Ldc2;->o()Ljf;

    .line 317
    .line 318
    .line 319
    move-result-object v2

    .line 320
    new-instance v3, Lz53;

    .line 321
    .line 322
    invoke-direct {v3, v1, v2}, Lb63;-><init>(Lir0;Ljf;)V

    .line 323
    .line 324
    .line 325
    invoke-virtual {v0, v3, v9}, Lhf;->o(Lb63;Z)V

    .line 326
    .line 327
    .line 328
    :goto_5
    if-eqz p2, :cond_d

    .line 329
    .line 330
    invoke-virtual {p0, p1}, Ldc2;->y(Lhf;)V

    .line 331
    .line 332
    .line 333
    :cond_d
    return-void

    .line 334
    :cond_e
    const-string p0, "Attempted to start a new recording while another was in progress."

    .line 335
    .line 336
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 337
    .line 338
    .line 339
    return-void
.end method

.method public final O(Lhf;JILjava/lang/Exception;)V
    .locals 12

    .line 1
    iget-object v0, p0, Ldc2;->u:Lhf;

    .line 2
    .line 3
    if-ne v0, p1, :cond_4

    .line 4
    .line 5
    iget-boolean p1, p0, Ldc2;->v:Z

    .line 6
    .line 7
    if-nez p1, :cond_4

    .line 8
    .line 9
    const/4 p1, 0x1

    .line 10
    iput-boolean p1, p0, Ldc2;->v:Z

    .line 11
    .line 12
    move/from16 p1, p4

    .line 13
    .line 14
    iput-byte p1, p0, Ldc2;->X:B

    .line 15
    .line 16
    move-object/from16 p1, p5

    .line 17
    .line 18
    iput-object p1, p0, Ldc2;->Y:Ljava/lang/Exception;

    .line 19
    .line 20
    invoke-virtual {p0}, Ldc2;->t()Z

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    if-eqz p1, :cond_1

    .line 25
    .line 26
    :goto_0
    iget-object p1, p0, Ldc2;->a0:Lza;

    .line 27
    .line 28
    invoke-virtual {p1}, Lza;->c()Z

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    if-nez v0, :cond_0

    .line 33
    .line 34
    invoke-virtual {p1}, Lza;->a()Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    check-cast p1, Lbl0;

    .line 39
    .line 40
    invoke-interface {p1}, Ljava/lang/AutoCloseable;->close()V

    .line 41
    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_0
    iget-object v1, p0, Ldc2;->L:Lbm0;

    .line 45
    .line 46
    iget-object p1, v1, Lbm0;->q:Ltl0;

    .line 47
    .line 48
    invoke-virtual {p1}, Ltl0;->Q()J

    .line 49
    .line 50
    .line 51
    move-result-wide v4

    .line 52
    iget-object p1, v1, Lbm0;->h:Lzj2;

    .line 53
    .line 54
    new-instance v0, Lrl0;

    .line 55
    .line 56
    move-wide v2, p2

    .line 57
    invoke-direct/range {v0 .. v5}, Lrl0;-><init>(Lbm0;JJ)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {p1, v0}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 61
    .line 62
    .line 63
    :cond_1
    iget-object p1, p0, Ldc2;->Z:Lbl0;

    .line 64
    .line 65
    if-eqz p1, :cond_2

    .line 66
    .line 67
    invoke-interface {p1}, Ljava/lang/AutoCloseable;->close()V

    .line 68
    .line 69
    .line 70
    const/4 p1, 0x0

    .line 71
    iput-object p1, p0, Ldc2;->Z:Lbl0;

    .line 72
    .line 73
    :cond_2
    iget p1, p0, Ldc2;->r0:I

    .line 74
    .line 75
    const/4 v0, 0x2

    .line 76
    if-eq p1, v0, :cond_3

    .line 77
    .line 78
    new-instance p1, Lsc0;

    .line 79
    .line 80
    const/4 v0, 0x6

    .line 81
    invoke-direct {p1, v0}, Lsc0;-><init>(B)V

    .line 82
    .line 83
    .line 84
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 85
    .line 86
    .line 87
    move-result-object v0

    .line 88
    new-instance v1, Lc62;

    .line 89
    .line 90
    const/16 v2, 0x12

    .line 91
    .line 92
    iget-object v3, p0, Ldc2;->d:Lzj2;

    .line 93
    .line 94
    invoke-direct {v1, v3, p1, v2}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 95
    .line 96
    .line 97
    check-cast v0, Ly21;

    .line 98
    .line 99
    const-wide/16 v2, 0x3e8

    .line 100
    .line 101
    sget-object p1, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 102
    .line 103
    invoke-virtual {v0, v1, v2, v3, p1}, Ly21;->schedule(Ljava/lang/Runnable;JLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;

    .line 104
    .line 105
    .line 106
    move-result-object p1

    .line 107
    iput-object p1, p0, Ldc2;->d0:Ljava/util/concurrent/ScheduledFuture;

    .line 108
    .line 109
    goto :goto_1

    .line 110
    :cond_3
    iget-object p1, p0, Ldc2;->J:Lbm0;

    .line 111
    .line 112
    invoke-static {p1}, Ldc2;->w(Lbm0;)V

    .line 113
    .line 114
    .line 115
    :goto_1
    iget-object v7, p0, Ldc2;->J:Lbm0;

    .line 116
    .line 117
    if-eqz v7, :cond_4

    .line 118
    .line 119
    iget-object p0, v7, Lbm0;->q:Ltl0;

    .line 120
    .line 121
    invoke-virtual {p0}, Ltl0;->Q()J

    .line 122
    .line 123
    .line 124
    move-result-wide v10

    .line 125
    iget-object p0, v7, Lbm0;->h:Lzj2;

    .line 126
    .line 127
    new-instance v6, Lrl0;

    .line 128
    .line 129
    move-wide v8, p2

    .line 130
    invoke-direct/range {v6 .. v11}, Lrl0;-><init>(Lbm0;JJ)V

    .line 131
    .line 132
    .line 133
    invoke-virtual {p0, v6}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 134
    .line 135
    .line 136
    :cond_4
    return-void
.end method

.method public final P(Lhf;Z)V
    .locals 11

    .line 1
    const-string v0, "videoEncodingFuture"

    .line 2
    .line 3
    iget-object v1, p0, Ldc2;->z:Ljava/util/ArrayList;

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    const/4 v3, 0x1

    .line 10
    if-nez v2, :cond_1

    .line 11
    .line 12
    new-instance v2, Lbm1;

    .line 13
    .line 14
    new-instance v4, Ljava/util/ArrayList;

    .line 15
    .line 16
    invoke-direct {v4, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 17
    .line 18
    .line 19
    invoke-static {}, Lif0;->a()Lif0;

    .line 20
    .line 21
    .line 22
    move-result-object v5

    .line 23
    invoke-direct {v2, v4, v3, v5}, Lbm1;-><init>(Ljava/util/ArrayList;ZLif0;)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {v2}, Lbm1;->isDone()Z

    .line 27
    .line 28
    .line 29
    move-result v4

    .line 30
    if-nez v4, :cond_0

    .line 31
    .line 32
    invoke-virtual {v2, v3}, Lbm1;->cancel(Z)Z

    .line 33
    .line 34
    .line 35
    :cond_0
    invoke-virtual {v1}, Ljava/util/ArrayList;->clear()V

    .line 36
    .line 37
    .line 38
    :cond_1
    new-instance v7, Lcn;

    .line 39
    .line 40
    invoke-direct {v7}, Ljava/lang/Object;-><init>()V

    .line 41
    .line 42
    .line 43
    new-instance v2, Lhe2;

    .line 44
    .line 45
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 46
    .line 47
    .line 48
    iput-object v2, v7, Lcn;->c:Lhe2;

    .line 49
    .line 50
    new-instance v2, Lfn;

    .line 51
    .line 52
    invoke-direct {v2, v7}, Lfn;-><init>(Lcn;)V

    .line 53
    .line 54
    .line 55
    iput-object v2, v7, Lcn;->b:Lfn;

    .line 56
    .line 57
    const-class v4, Lc70;

    .line 58
    .line 59
    iput-object v4, v7, Lcn;->a:Ljava/lang/Object;

    .line 60
    .line 61
    :try_start_0
    iget-object v4, p0, Ldc2;->J:Lbm0;

    .line 62
    .line 63
    new-instance v5, Lag3;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 64
    .line 65
    const/16 v9, 0x1a

    .line 66
    .line 67
    const/4 v10, 0x0

    .line 68
    move-object v6, p0

    .line 69
    move-object v8, p1

    .line 70
    :try_start_1
    invoke-direct/range {v5 .. v10}, Lag3;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 71
    .line 72
    .line 73
    iget-object p0, v6, Ldc2;->d:Lzj2;

    .line 74
    .line 75
    invoke-virtual {v4, v5, p0}, Lbm0;->j(Lkl0;Lzj2;)V

    .line 76
    .line 77
    .line 78
    iput-object v0, v7, Lcn;->a:Ljava/lang/Object;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 79
    .line 80
    goto :goto_2

    .line 81
    :catch_0
    move-exception v0

    .line 82
    :goto_0
    move-object p0, v0

    .line 83
    goto :goto_1

    .line 84
    :catch_1
    move-exception v0

    .line 85
    move-object v6, p0

    .line 86
    move-object v8, p1

    .line 87
    goto :goto_0

    .line 88
    :goto_1
    invoke-virtual {v2, p0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 89
    .line 90
    .line 91
    :goto_2
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 92
    .line 93
    .line 94
    invoke-virtual {v6}, Ldc2;->t()Z

    .line 95
    .line 96
    .line 97
    move-result p0

    .line 98
    if-eqz p0, :cond_2

    .line 99
    .line 100
    if-nez p2, :cond_2

    .line 101
    .line 102
    new-instance p0, Lql;

    .line 103
    .line 104
    const/16 p1, 0xc

    .line 105
    .line 106
    invoke-direct {p0, v6, v8, p1}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 107
    .line 108
    .line 109
    invoke-static {p0}, Lkw3;->a(Ldn;)Lfn;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    invoke-virtual {v1, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 114
    .line 115
    .line 116
    :cond_2
    new-instance p0, Lbm1;

    .line 117
    .line 118
    new-instance p1, Ljava/util/ArrayList;

    .line 119
    .line 120
    invoke-direct {p1, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 121
    .line 122
    .line 123
    invoke-static {}, Lif0;->a()Lif0;

    .line 124
    .line 125
    .line 126
    move-result-object p2

    .line 127
    invoke-direct {p0, p1, v3, p2}, Lbm1;-><init>(Ljava/util/ArrayList;ZLif0;)V

    .line 128
    .line 129
    .line 130
    new-instance p1, Leo2;

    .line 131
    .line 132
    const/16 p2, 0x16

    .line 133
    .line 134
    invoke-direct {p1, v6, p2}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 135
    .line 136
    .line 137
    invoke-static {}, Lif0;->a()Lif0;

    .line 138
    .line 139
    .line 140
    move-result-object p2

    .line 141
    invoke-static {p0, p1, p2}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 142
    .line 143
    .line 144
    return-void
.end method

.method public final Q(Z)V
    .locals 3

    .line 1
    iget-object v0, p0, Ldc2;->u:Lhf;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v1, v0, Lhf;->e0:Lir0;

    .line 6
    .line 7
    invoke-virtual {p0}, Ldc2;->o()Ljf;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    new-instance v2, La63;

    .line 12
    .line 13
    invoke-direct {v2, v1, p0}, Lb63;-><init>(Lir0;Ljf;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v0, v2, p1}, Lhf;->o(Lb63;Z)V

    .line 17
    .line 18
    .line 19
    :cond_0
    return-void
.end method

.method public final R(Lcc2;)V
    .locals 3

    .line 1
    sget-object v0, Ldc2;->s0:Ljava/util/Set;

    .line 2
    .line 3
    iget-object v1, p0, Ldc2;->o:Lcc2;

    .line 4
    .line 5
    invoke-interface {v0, v1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_2

    .line 10
    .line 11
    sget-object v0, Ldc2;->t0:Ljava/util/Set;

    .line 12
    .line 13
    invoke-interface {v0, p1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-eqz v0, :cond_1

    .line 18
    .line 19
    iget-object v0, p0, Ldc2;->p:Lcc2;

    .line 20
    .line 21
    if-eq v0, p1, :cond_0

    .line 22
    .line 23
    iput-object p1, p0, Ldc2;->p:Lcc2;

    .line 24
    .line 25
    iget v0, p0, Ldc2;->q:I

    .line 26
    .line 27
    invoke-static {p1}, Ldc2;->s(Lcc2;)I

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    iget-object v1, p0, Ldc2;->w:Lvf;

    .line 32
    .line 33
    new-instance v2, Lpf;

    .line 34
    .line 35
    invoke-direct {v2, v0, p1, v1}, Lpf;-><init>(IILvf;)V

    .line 36
    .line 37
    .line 38
    iget-object p0, p0, Ldc2;->a:Lfu1;

    .line 39
    .line 40
    invoke-virtual {p0, v2}, Lfu1;->b(Ljava/lang/Object;)V

    .line 41
    .line 42
    .line 43
    :cond_0
    return-void

    .line 44
    :cond_1
    const-string p0, "Invalid state transition. State is not a valid non-pending state while in a pending state: "

    .line 45
    .line 46
    invoke-static {p1, p0}, Lp42;->o(Ljava/lang/Object;Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    return-void

    .line 50
    :cond_2
    new-instance p1, Ljava/lang/AssertionError;

    .line 51
    .line 52
    iget-object p0, p0, Ldc2;->o:Lcc2;

    .line 53
    .line 54
    new-instance v0, Ljava/lang/StringBuilder;

    .line 55
    .line 56
    const-string v1, "Can only updated non-pending state from a pending state, but state is "

    .line 57
    .line 58
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    invoke-direct {p1, p0}, Ljava/lang/AssertionError;-><init>(Ljava/lang/Object;)V

    .line 69
    .line 70
    .line 71
    throw p1
.end method

.method public final S(Lbl0;Lhf;)V
    .locals 19

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p2

    .line 4
    .line 5
    iget-object v0, v1, Ldc2;->L:Lbm0;

    .line 6
    .line 7
    const-string v3, "Recorder"

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    const-string v0, "Ignore the audio data since the audio encoder has been released."

    .line 12
    .line 13
    invoke-static {v3, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    invoke-interface/range {p1 .. p1}, Lbl0;->Z()J

    .line 18
    .line 19
    .line 20
    move-result-wide v4

    .line 21
    iget-wide v6, v1, Ldc2;->R:J

    .line 22
    .line 23
    cmp-long v0, v4, v6

    .line 24
    .line 25
    if-gez v0, :cond_1

    .line 26
    .line 27
    const-string v0, "Skipping audio data: timestamp precedes first video frame."

    .line 28
    .line 29
    invoke-static {v3, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :cond_1
    iget-wide v4, v1, Ldc2;->O:J

    .line 34
    .line 35
    invoke-interface/range {p1 .. p1}, Lbl0;->size()J

    .line 36
    .line 37
    .line 38
    move-result-wide v6

    .line 39
    add-long/2addr v6, v4

    .line 40
    iget-wide v4, v1, Ldc2;->V:J

    .line 41
    .line 42
    const-wide/16 v8, 0x0

    .line 43
    .line 44
    cmp-long v0, v4, v8

    .line 45
    .line 46
    const/4 v10, 0x0

    .line 47
    if-eqz v0, :cond_2

    .line 48
    .line 49
    cmp-long v0, v6, v4

    .line 50
    .line 51
    if-lez v0, :cond_2

    .line 52
    .line 53
    invoke-static {v6, v7}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    iget-wide v4, v1, Ldc2;->V:J

    .line 58
    .line 59
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 60
    .line 61
    .line 62
    move-result-object v4

    .line 63
    filled-new-array {v0, v4}, [Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    const-string v4, "Reach file size limit %d > %d"

    .line 68
    .line 69
    invoke-static {v4, v0}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    invoke-static {v3, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    const/4 v0, 0x2

    .line 77
    invoke-virtual {v1, v2, v0, v10}, Ldc2;->x(Lhf;ILjava/lang/Exception;)V

    .line 78
    .line 79
    .line 80
    return-void

    .line 81
    :cond_2
    invoke-interface/range {p1 .. p1}, Lbl0;->Z()J

    .line 82
    .line 83
    .line 84
    move-result-wide v4

    .line 85
    iget-wide v11, v1, Ldc2;->R:J

    .line 86
    .line 87
    sub-long v11, v4, v11

    .line 88
    .line 89
    iget-wide v13, v1, Ldc2;->S:J

    .line 90
    .line 91
    const-wide v15, 0x7fffffffffffffffL

    .line 92
    .line 93
    .line 94
    .line 95
    .line 96
    cmp-long v0, v13, v15

    .line 97
    .line 98
    const/4 v13, 0x1

    .line 99
    if-nez v0, :cond_3

    .line 100
    .line 101
    iput-wide v4, v1, Ldc2;->S:J

    .line 102
    .line 103
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 104
    .line 105
    .line 106
    move-result-object v0

    .line 107
    iget-wide v8, v1, Ldc2;->S:J

    .line 108
    .line 109
    invoke-static {v8, v9}, Lez3;->b(J)Ljava/lang/String;

    .line 110
    .line 111
    .line 112
    move-result-object v8

    .line 113
    filled-new-array {v0, v8}, [Ljava/lang/Object;

    .line 114
    .line 115
    .line 116
    move-result-object v0

    .line 117
    const-string v8, "First audio time: %d (%s)"

    .line 118
    .line 119
    invoke-static {v8, v0}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 120
    .line 121
    .line 122
    move-result-object v0

    .line 123
    invoke-static {v3, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 124
    .line 125
    .line 126
    goto :goto_1

    .line 127
    :cond_3
    move-wide/from16 v17, v8

    .line 128
    .line 129
    iget-wide v8, v1, Ldc2;->W:J

    .line 130
    .line 131
    cmp-long v0, v8, v17

    .line 132
    .line 133
    if-eqz v0, :cond_5

    .line 134
    .line 135
    iget-wide v8, v1, Ldc2;->U:J

    .line 136
    .line 137
    cmp-long v0, v8, v15

    .line 138
    .line 139
    if-eqz v0, :cond_4

    .line 140
    .line 141
    move v0, v13

    .line 142
    goto :goto_0

    .line 143
    :cond_4
    const/4 v0, 0x0

    .line 144
    :goto_0
    const-string v8, "There should be a previous data for adjusting the duration."

    .line 145
    .line 146
    invoke-static {v8, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 147
    .line 148
    .line 149
    iget-wide v8, v1, Ldc2;->U:J

    .line 150
    .line 151
    sub-long v8, v4, v8

    .line 152
    .line 153
    add-long/2addr v8, v11

    .line 154
    iget-wide v14, v1, Ldc2;->W:J

    .line 155
    .line 156
    cmp-long v0, v8, v14

    .line 157
    .line 158
    if-lez v0, :cond_5

    .line 159
    .line 160
    invoke-static {v8, v9}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 161
    .line 162
    .line 163
    move-result-object v0

    .line 164
    iget-wide v4, v1, Ldc2;->W:J

    .line 165
    .line 166
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 167
    .line 168
    .line 169
    move-result-object v4

    .line 170
    filled-new-array {v0, v4}, [Ljava/lang/Object;

    .line 171
    .line 172
    .line 173
    move-result-object v0

    .line 174
    const-string v4, "Audio data reaches duration limit %d > %d"

    .line 175
    .line 176
    invoke-static {v4, v0}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 177
    .line 178
    .line 179
    move-result-object v0

    .line 180
    invoke-static {v3, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 181
    .line 182
    .line 183
    const/16 v0, 0x9

    .line 184
    .line 185
    invoke-virtual {v1, v2, v0, v10}, Ldc2;->x(Lhf;ILjava/lang/Exception;)V

    .line 186
    .line 187
    .line 188
    return-void

    .line 189
    :cond_5
    :goto_1
    invoke-interface/range {p1 .. p1}, Lbl0;->t()Landroid/media/MediaCodec$BufferInfo;

    .line 190
    .line 191
    .line 192
    move-result-object v0

    .line 193
    iput-wide v11, v0, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 194
    .line 195
    :try_start_0
    iget-object v0, v1, Ldc2;->G:Lcc;

    .line 196
    .line 197
    iget-object v8, v1, Ldc2;->A:Ljava/lang/Integer;

    .line 198
    .line 199
    invoke-virtual {v8}, Ljava/lang/Integer;->intValue()I

    .line 200
    .line 201
    .line 202
    move-result v8

    .line 203
    invoke-interface/range {p1 .. p1}, Lbl0;->S()Ljava/nio/ByteBuffer;

    .line 204
    .line 205
    .line 206
    move-result-object v9

    .line 207
    invoke-interface/range {p1 .. p1}, Lbl0;->t()Landroid/media/MediaCodec$BufferInfo;

    .line 208
    .line 209
    .line 210
    move-result-object v10

    .line 211
    invoke-virtual {v0, v8, v9, v10}, Lcc;->r(ILjava/nio/ByteBuffer;Landroid/media/MediaCodec$BufferInfo;)V
    :try_end_0
    .catch Lpu1; {:try_start_0 .. :try_end_0} :catch_0

    .line 212
    .line 213
    .line 214
    iput-wide v6, v1, Ldc2;->O:J

    .line 215
    .line 216
    iget-wide v2, v1, Ldc2;->P:J

    .line 217
    .line 218
    invoke-interface/range {p1 .. p1}, Lbl0;->size()J

    .line 219
    .line 220
    .line 221
    move-result-wide v6

    .line 222
    add-long/2addr v6, v2

    .line 223
    iput-wide v6, v1, Ldc2;->P:J

    .line 224
    .line 225
    iput-wide v4, v1, Ldc2;->U:J

    .line 226
    .line 227
    return-void

    .line 228
    :catch_0
    move-exception v0

    .line 229
    const-string v4, "writeAudioData failed"

    .line 230
    .line 231
    invoke-static {v3, v4, v0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 232
    .line 233
    .line 234
    invoke-virtual {v1, v0}, Ldc2;->r(Ljava/lang/Exception;)Z

    .line 235
    .line 236
    .line 237
    move-result v3

    .line 238
    if-eqz v3, :cond_6

    .line 239
    .line 240
    const/4 v13, 0x3

    .line 241
    :cond_6
    invoke-virtual {v1, v2, v13, v0}, Ldc2;->x(Lhf;ILjava/lang/Exception;)V

    .line 242
    .line 243
    .line 244
    return-void
.end method

.method public final T(Lbl0;Lhf;)V
    .locals 19

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p2

    .line 4
    .line 5
    iget-object v0, v1, Ldc2;->J:Lbm0;

    .line 6
    .line 7
    const-string v3, "Recorder"

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    const-string v0, "Ignore the video data since the video encoder has been released."

    .line 12
    .line 13
    invoke-static {v3, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    iget-object v0, v1, Ldc2;->B:Ljava/lang/Integer;

    .line 18
    .line 19
    if-eqz v0, :cond_9

    .line 20
    .line 21
    iget-wide v4, v1, Ldc2;->O:J

    .line 22
    .line 23
    invoke-interface/range {p1 .. p1}, Lbl0;->size()J

    .line 24
    .line 25
    .line 26
    move-result-wide v6

    .line 27
    add-long/2addr v6, v4

    .line 28
    iget-wide v4, v1, Ldc2;->V:J

    .line 29
    .line 30
    const-wide/16 v8, 0x0

    .line 31
    .line 32
    cmp-long v0, v4, v8

    .line 33
    .line 34
    const/4 v10, 0x0

    .line 35
    if-eqz v0, :cond_1

    .line 36
    .line 37
    cmp-long v0, v6, v4

    .line 38
    .line 39
    if-lez v0, :cond_1

    .line 40
    .line 41
    invoke-static {v6, v7}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    iget-wide v4, v1, Ldc2;->V:J

    .line 46
    .line 47
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 48
    .line 49
    .line 50
    move-result-object v4

    .line 51
    filled-new-array {v0, v4}, [Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    const-string v4, "Reach file size limit %d > %d"

    .line 56
    .line 57
    invoke-static {v4, v0}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    invoke-static {v3, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    const/4 v0, 0x2

    .line 65
    invoke-virtual {v1, v2, v0, v10}, Ldc2;->x(Lhf;ILjava/lang/Exception;)V

    .line 66
    .line 67
    .line 68
    return-void

    .line 69
    :cond_1
    invoke-interface/range {p1 .. p1}, Lbl0;->Z()J

    .line 70
    .line 71
    .line 72
    move-result-wide v4

    .line 73
    iget-wide v11, v1, Ldc2;->R:J

    .line 74
    .line 75
    const-wide v13, 0x7fffffffffffffffL

    .line 76
    .line 77
    .line 78
    .line 79
    .line 80
    cmp-long v0, v11, v13

    .line 81
    .line 82
    const/4 v15, 0x0

    .line 83
    const/16 v16, 0x1

    .line 84
    .line 85
    if-nez v0, :cond_2

    .line 86
    .line 87
    iput-wide v4, v1, Ldc2;->R:J

    .line 88
    .line 89
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 90
    .line 91
    .line 92
    move-result-object v0

    .line 93
    iget-wide v10, v1, Ldc2;->R:J

    .line 94
    .line 95
    invoke-static {v10, v11}, Lez3;->b(J)Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v10

    .line 99
    filled-new-array {v0, v10}, [Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    const-string v10, "First video time: %d (%s)"

    .line 104
    .line 105
    invoke-static {v10, v0}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object v0

    .line 109
    invoke-static {v3, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 110
    .line 111
    .line 112
    goto :goto_1

    .line 113
    :cond_2
    sub-long v11, v4, v11

    .line 114
    .line 115
    move-wide/from16 v17, v8

    .line 116
    .line 117
    iget-wide v8, v1, Ldc2;->W:J

    .line 118
    .line 119
    cmp-long v0, v8, v17

    .line 120
    .line 121
    if-eqz v0, :cond_4

    .line 122
    .line 123
    iget-wide v8, v1, Ldc2;->T:J

    .line 124
    .line 125
    cmp-long v0, v8, v13

    .line 126
    .line 127
    if-eqz v0, :cond_3

    .line 128
    .line 129
    move/from16 v0, v16

    .line 130
    .line 131
    goto :goto_0

    .line 132
    :cond_3
    move v0, v15

    .line 133
    :goto_0
    const-string v8, "There should be a previous data for adjusting the duration."

    .line 134
    .line 135
    invoke-static {v8, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 136
    .line 137
    .line 138
    iget-wide v8, v1, Ldc2;->T:J

    .line 139
    .line 140
    sub-long v8, v4, v8

    .line 141
    .line 142
    add-long/2addr v8, v11

    .line 143
    iget-wide v13, v1, Ldc2;->W:J

    .line 144
    .line 145
    cmp-long v0, v8, v13

    .line 146
    .line 147
    if-lez v0, :cond_4

    .line 148
    .line 149
    invoke-static {v8, v9}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 150
    .line 151
    .line 152
    move-result-object v0

    .line 153
    iget-wide v4, v1, Ldc2;->W:J

    .line 154
    .line 155
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 156
    .line 157
    .line 158
    move-result-object v4

    .line 159
    filled-new-array {v0, v4}, [Ljava/lang/Object;

    .line 160
    .line 161
    .line 162
    move-result-object v0

    .line 163
    const-string v4, "Video data reaches duration limit %d > %d"

    .line 164
    .line 165
    invoke-static {v4, v0}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 166
    .line 167
    .line 168
    move-result-object v0

    .line 169
    invoke-static {v3, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 170
    .line 171
    .line 172
    const/16 v0, 0x9

    .line 173
    .line 174
    invoke-virtual {v1, v2, v0, v10}, Ldc2;->x(Lhf;ILjava/lang/Exception;)V

    .line 175
    .line 176
    .line 177
    return-void

    .line 178
    :cond_4
    move-wide v8, v11

    .line 179
    :goto_1
    invoke-interface/range {p1 .. p1}, Lbl0;->t()Landroid/media/MediaCodec$BufferInfo;

    .line 180
    .line 181
    .line 182
    move-result-object v0

    .line 183
    iput-wide v8, v0, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 184
    .line 185
    const/4 v10, 0x3

    .line 186
    :try_start_0
    iget-object v0, v1, Ldc2;->G:Lcc;

    .line 187
    .line 188
    iget-object v11, v1, Ldc2;->B:Ljava/lang/Integer;

    .line 189
    .line 190
    invoke-virtual {v11}, Ljava/lang/Integer;->intValue()I

    .line 191
    .line 192
    .line 193
    move-result v11

    .line 194
    invoke-interface/range {p1 .. p1}, Lbl0;->S()Ljava/nio/ByteBuffer;

    .line 195
    .line 196
    .line 197
    move-result-object v12

    .line 198
    invoke-interface/range {p1 .. p1}, Lbl0;->t()Landroid/media/MediaCodec$BufferInfo;

    .line 199
    .line 200
    .line 201
    move-result-object v13

    .line 202
    invoke-virtual {v0, v11, v12, v13}, Lcc;->r(ILjava/nio/ByteBuffer;Landroid/media/MediaCodec$BufferInfo;)V
    :try_end_0
    .catch Lpu1; {:try_start_0 .. :try_end_0} :catch_0

    .line 203
    .line 204
    .line 205
    iput-wide v6, v1, Ldc2;->O:J

    .line 206
    .line 207
    iput-wide v8, v1, Ldc2;->Q:J

    .line 208
    .line 209
    iput-wide v4, v1, Ldc2;->T:J

    .line 210
    .line 211
    invoke-interface/range {p1 .. p1}, Lbl0;->y()Z

    .line 212
    .line 213
    .line 214
    move-result v0

    .line 215
    invoke-virtual {v1, v0}, Ldc2;->Q(Z)V

    .line 216
    .line 217
    .line 218
    iget-wide v4, v1, Ldc2;->n0:J

    .line 219
    .line 220
    cmp-long v0, v6, v4

    .line 221
    .line 222
    if-lez v0, :cond_7

    .line 223
    .line 224
    iget-object v0, v1, Ldc2;->m0:Lnu0;

    .line 225
    .line 226
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 227
    .line 228
    .line 229
    invoke-virtual {v0}, Lnu0;->e()J

    .line 230
    .line 231
    .line 232
    move-result-wide v4

    .line 233
    new-instance v0, Ljava/lang/StringBuilder;

    .line 234
    .line 235
    const-string v6, "availableBytes = "

    .line 236
    .line 237
    invoke-direct {v0, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 238
    .line 239
    .line 240
    invoke-static {v4, v5}, Lvx3;->a(J)Ljava/lang/String;

    .line 241
    .line 242
    .line 243
    move-result-object v6

    .line 244
    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 245
    .line 246
    .line 247
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 248
    .line 249
    .line 250
    move-result-object v0

    .line 251
    invoke-static {v3, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 252
    .line 253
    .line 254
    iget-wide v6, v1, Ldc2;->l:J

    .line 255
    .line 256
    cmp-long v0, v4, v6

    .line 257
    .line 258
    if-gez v0, :cond_5

    .line 259
    .line 260
    move/from16 v15, v16

    .line 261
    .line 262
    :cond_5
    if-eqz v15, :cond_6

    .line 263
    .line 264
    new-instance v0, Ljava/io/IOException;

    .line 265
    .line 266
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 267
    .line 268
    .line 269
    move-result-object v3

    .line 270
    invoke-static {v6, v7}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 271
    .line 272
    .line 273
    move-result-object v4

    .line 274
    filled-new-array {v3, v4}, [Ljava/lang/Object;

    .line 275
    .line 276
    .line 277
    move-result-object v3

    .line 278
    const-string v4, "Insufficient storage space. The available storage (%d bytes) is below the required threshold of %d bytes."

    .line 279
    .line 280
    invoke-static {v4, v3}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 281
    .line 282
    .line 283
    move-result-object v3

    .line 284
    invoke-direct {v0, v3}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 285
    .line 286
    .line 287
    invoke-virtual {v1, v2, v10, v0}, Ldc2;->x(Lhf;ILjava/lang/Exception;)V

    .line 288
    .line 289
    .line 290
    return-void

    .line 291
    :cond_6
    sub-long/2addr v4, v6

    .line 292
    iput-wide v4, v1, Ldc2;->n0:J

    .line 293
    .line 294
    :cond_7
    return-void

    .line 295
    :catch_0
    move-exception v0

    .line 296
    const-string v4, "writeVideoData failed"

    .line 297
    .line 298
    invoke-static {v3, v4, v0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 299
    .line 300
    .line 301
    invoke-virtual {v1, v0}, Ldc2;->r(Ljava/lang/Exception;)Z

    .line 302
    .line 303
    .line 304
    move-result v3

    .line 305
    if-nez v3, :cond_8

    .line 306
    .line 307
    move/from16 v10, v16

    .line 308
    .line 309
    :cond_8
    invoke-virtual {v1, v2, v10, v0}, Ldc2;->x(Lhf;ILjava/lang/Exception;)V

    .line 310
    .line 311
    .line 312
    return-void

    .line 313
    :cond_9
    const-string v0, "Video data comes before the track is added to Muxer."

    .line 314
    .line 315
    invoke-static {v0}, Lkk;->l(Ljava/lang/Object;)V

    .line 316
    .line 317
    .line 318
    return-void
.end method

.method public final a()Lix1;
    .locals 0

    .line 1
    iget-object p0, p0, Ldc2;->H:Lfu1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final b(Lct2;)V
    .locals 2

    .line 1
    sget-object v0, Ljx2;->W:Ljx2;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-virtual {p0, p1, v0, v1}, Ldc2;->i(Lct2;Ljx2;Z)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final c(I)V
    .locals 2

    .line 1
    new-instance v0, Lk6;

    .line 2
    .line 3
    const/16 v1, 0x9

    .line 4
    .line 5
    invoke-direct {v0, p0, p1, v1}, Lk6;-><init>(Ljava/lang/Object;IB)V

    .line 6
    .line 7
    .line 8
    iget-object p0, p0, Ldc2;->d:Lzj2;

    .line 9
    .line 10
    invoke-virtual {p0, v0}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final d()Lix1;
    .locals 0

    .line 1
    iget-object p0, p0, Ldc2;->a:Lfu1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final e(Lzs;I)Lgm0;
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p2, v0, :cond_0

    .line 3
    .line 4
    const/4 v0, 0x2

    .line 5
    :cond_0
    iget p0, p0, Ldc2;->k:I

    .line 6
    .line 7
    invoke-static {v0, p1, p0}, Ldc2;->n(ILzs;I)Lgm0;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method public final f()Lix1;
    .locals 0

    .line 1
    iget-object p0, p0, Ldc2;->b:Lfu1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final g()Z
    .locals 1

    .line 1
    iget-object p0, p0, Ldc2;->H:Lfu1;

    .line 2
    .line 3
    invoke-static {p0}, Ldc2;->p(Lfu1;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lfq1;

    .line 8
    .line 9
    iget-object p0, p0, Lfq1;->a:Ld63;

    .line 10
    .line 11
    iget-object p0, p0, Ld63;->a:La82;

    .line 12
    .line 13
    sget-object v0, Ldc2;->w0:La82;

    .line 14
    .line 15
    if-ne p0, v0, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x1

    .line 18
    return p0

    .line 19
    :cond_0
    const/4 p0, 0x0

    .line 20
    return p0
.end method

.method public final h()V
    .locals 2

    .line 1
    iget-object p0, p0, Ldc2;->H:Lfu1;

    .line 2
    .line 3
    invoke-static {p0}, Ldc2;->p(Lfu1;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lfq1;

    .line 8
    .line 9
    iget-object p0, p0, Lfq1;->a:Ld63;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    const-string p0, "<Unspecified>"

    .line 15
    .line 16
    invoke-virtual {p0, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-nez v0, :cond_0

    .line 21
    .line 22
    invoke-static {}, Lh20;->c()Ljava/util/ArrayList;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    new-instance v1, Ljava/util/ArrayList;

    .line 27
    .line 28
    invoke-direct {v1, v0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 29
    .line 30
    .line 31
    sget-object v0, Ldc2;->u0:Ljava/util/List;

    .line 32
    .line 33
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->retainAll(Ljava/util/Collection;)Z

    .line 34
    .line 35
    .line 36
    invoke-virtual {v1, p0}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    const-string v0, "The requested video MIME type <Unspecified> is not supported by this device."

    .line 41
    .line 42
    invoke-static {v0, p0}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 43
    .line 44
    .line 45
    :cond_0
    return-void
.end method

.method public final i(Lct2;Ljx2;Z)V
    .locals 4

    .line 1
    const-string v0, "Surface is requested in state: "

    .line 2
    .line 3
    iget-object v1, p0, Ldc2;->j:Ljava/lang/Object;

    .line 4
    .line 5
    monitor-enter v1

    .line 6
    :try_start_0
    const-string v2, "Recorder"

    .line 7
    .line 8
    new-instance v3, Ljava/lang/StringBuilder;

    .line 9
    .line 10
    invoke-direct {v3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    iget-object v0, p0, Ldc2;->o:Lcc2;

    .line 14
    .line 15
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    const-string v0, ", Current surface: "

    .line 19
    .line 20
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    iget v0, p0, Ldc2;->q:I

    .line 24
    .line 25
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-static {v2, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    iget-object v0, p0, Ldc2;->o:Lcc2;

    .line 36
    .line 37
    sget-object v2, Lcc2;->e0:Lcc2;

    .line 38
    .line 39
    if-ne v0, v2, :cond_0

    .line 40
    .line 41
    sget-object v0, Lcc2;->W:Lcc2;

    .line 42
    .line 43
    invoke-virtual {p0, v0}, Ldc2;->I(Lcc2;)V

    .line 44
    .line 45
    .line 46
    :cond_0
    monitor-exit v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 47
    iget-object v0, p0, Ldc2;->d:Lzj2;

    .line 48
    .line 49
    new-instance v1, Lql0;

    .line 50
    .line 51
    invoke-direct {v1, p0, p1, p2, p3}, Lql0;-><init>(Ldc2;Lct2;Ljx2;Z)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v0, v1}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 55
    .line 56
    .line 57
    return-void

    .line 58
    :goto_0
    :try_start_1
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 59
    throw p0

    .line 60
    :catchall_0
    move-exception p0

    .line 61
    goto :goto_0
.end method

.method public final j(Ldt;I)Lc53;
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p2, v0, :cond_0

    .line 3
    .line 4
    const/4 v0, 0x2

    .line 5
    :cond_0
    iget-object p2, p0, Ldc2;->H:Lfu1;

    .line 6
    .line 7
    invoke-static {p2}, Ldc2;->p(Lfu1;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p2

    .line 11
    check-cast p2, Lfq1;

    .line 12
    .line 13
    iget-object p2, p2, Lfq1;->a:Ld63;

    .line 14
    .line 15
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    iget p0, p0, Ldc2;->k:I

    .line 19
    .line 20
    invoke-static {v0, p1, p0}, Ldc2;->q(ILzs;I)Lc53;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0
.end method

.method public final k(Lct2;Ljx2;Z)V
    .locals 9

    .line 1
    iget-object v0, p1, Lct2;->h:Lfn;

    .line 2
    .line 3
    iget-object v0, v0, Lfn;->X:Len;

    .line 4
    .line 5
    invoke-virtual {v0}, Ln0;->isDone()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    const-string v3, "Recorder"

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    const-string v0, "Ignore the SurfaceRequest since it is already served."

    .line 14
    .line 15
    invoke-static {v3, v0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    new-instance v0, Lb70;

    .line 20
    .line 21
    const/16 v4, 0x1d

    .line 22
    .line 23
    invoke-direct {v0, p0, v4}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 24
    .line 25
    .line 26
    iget-object v7, p0, Ldc2;->d:Lzj2;

    .line 27
    .line 28
    invoke-virtual {p1, v7, v0}, Lct2;->b(Ljava/util/concurrent/Executor;Lbt2;)V

    .line 29
    .line 30
    .line 31
    iget-object v0, p1, Lct2;->b:Landroid/util/Size;

    .line 32
    .line 33
    iget-object v4, p1, Lct2;->c:Lzi0;

    .line 34
    .line 35
    iget-object v5, p1, Lct2;->e:Lgt;

    .line 36
    .line 37
    invoke-interface {v5}, Lgt;->a()Lzs;

    .line 38
    .line 39
    .line 40
    move-result-object v5

    .line 41
    iget v6, p1, Lct2;->g:I

    .line 42
    .line 43
    invoke-virtual {p0, v5, v6}, Ldc2;->e(Lzs;I)Lgm0;

    .line 44
    .line 45
    .line 46
    move-result-object v5

    .line 47
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    invoke-virtual {v5, v4}, Lgm0;->a(Lzi0;)Lfx;

    .line 57
    .line 58
    .line 59
    move-result-object v5

    .line 60
    const/4 v6, 0x0

    .line 61
    if-eqz v5, :cond_1

    .line 62
    .line 63
    invoke-virtual {v5, v0}, Lfx;->a(Landroid/util/Size;)Ldg;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    goto :goto_0

    .line 68
    :cond_1
    move-object v0, v6

    .line 69
    :goto_0
    new-instance v5, Ljava/lang/StringBuilder;

    .line 70
    .line 71
    const-string v8, "resolvedEncoderProfiles = "

    .line 72
    .line 73
    invoke-direct {v5, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object v5

    .line 83
    invoke-static {v3, v5}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    iget-object v5, p0, Ldc2;->H:Lfu1;

    .line 87
    .line 88
    invoke-static {v5}, Ldc2;->p(Lfu1;)Ljava/lang/Object;

    .line 89
    .line 90
    .line 91
    move-result-object v5

    .line 92
    check-cast v5, Lfq1;

    .line 93
    .line 94
    invoke-static {v5, v4, v0}, Lnj3;->E(Lfq1;Lzi0;Ldg;)Lqp1;

    .line 95
    .line 96
    .line 97
    move-result-object v4

    .line 98
    new-instance v0, Ljava/lang/StringBuilder;

    .line 99
    .line 100
    const-string v5, "resolvedMediaInfo = "

    .line 101
    .line 102
    invoke-direct {v0, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v0

    .line 112
    invoke-static {v3, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 113
    .line 114
    .line 115
    iput-object v4, p0, Ldc2;->y:Lqp1;

    .line 116
    .line 117
    iget-object v0, p0, Ldc2;->l0:Lbc2;

    .line 118
    .line 119
    const/4 v3, 0x0

    .line 120
    if-eqz v0, :cond_2

    .line 121
    .line 122
    iget-boolean v5, v0, Lbc2;->d:Z

    .line 123
    .line 124
    if-nez v5, :cond_2

    .line 125
    .line 126
    const/4 v5, 0x1

    .line 127
    iput-boolean v5, v0, Lbc2;->d:Z

    .line 128
    .line 129
    iget-object v5, v0, Lbc2;->f:Ljava/util/concurrent/ScheduledFuture;

    .line 130
    .line 131
    if-eqz v5, :cond_2

    .line 132
    .line 133
    invoke-interface {v5, v3}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 134
    .line 135
    .line 136
    iput-object v6, v0, Lbc2;->f:Ljava/util/concurrent/ScheduledFuture;

    .line 137
    .line 138
    :cond_2
    new-instance v0, Lbc2;

    .line 139
    .line 140
    iget-boolean v5, p0, Ldc2;->o0:Z

    .line 141
    .line 142
    if-eqz p3, :cond_3

    .line 143
    .line 144
    sget-byte v3, Ldc2;->F0:B

    .line 145
    .line 146
    :cond_3
    move-object v1, p0

    .line 147
    move-object v2, p1

    .line 148
    move v6, v3

    .line 149
    move-object v3, p2

    .line 150
    invoke-direct/range {v0 .. v6}, Lbc2;-><init>(Ldc2;Lct2;Ljx2;Lqp1;ZI)V

    .line 151
    .line 152
    .line 153
    move-object v3, v4

    .line 154
    iput-object v0, p0, Ldc2;->l0:Lbc2;

    .line 155
    .line 156
    invoke-virtual {p0}, Ldc2;->E()Lom1;

    .line 157
    .line 158
    .line 159
    move-result-object v6

    .line 160
    move-object v1, v0

    .line 161
    new-instance v0, Liq;

    .line 162
    .line 163
    const/16 v5, 0x8

    .line 164
    .line 165
    move-object v2, p1

    .line 166
    move-object v4, p2

    .line 167
    invoke-direct/range {v0 .. v5}, Liq;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 168
    .line 169
    .line 170
    invoke-interface {v6, v0, v7}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 171
    .line 172
    .line 173
    return-void
.end method

.method public final l(ILjava/lang/Throwable;)V
    .locals 12

    .line 1
    const-string v0, "Muxer failed to stop with error: "

    .line 2
    .line 3
    iget-object v1, p0, Ldc2;->u:Lhf;

    .line 4
    .line 5
    if-eqz v1, :cond_13

    .line 6
    .line 7
    iget-object v1, p0, Ldc2;->G:Lcc;

    .line 8
    .line 9
    const/16 v2, 0x8

    .line 10
    .line 11
    const/4 v3, 0x3

    .line 12
    const-wide/16 v4, 0x0

    .line 13
    .line 14
    const/4 v6, 0x1

    .line 15
    const/4 v7, 0x0

    .line 16
    if-eqz v1, :cond_4

    .line 17
    .line 18
    :try_start_0
    const-string v1, "Recorder"

    .line 19
    .line 20
    const-string v8, "Muxer.stop()"

    .line 21
    .line 22
    invoke-static {v1, v8}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    iget-object v1, p0, Ldc2;->G:Lcc;

    .line 26
    .line 27
    invoke-virtual {v1}, Lcc;->p()V
    :try_end_0
    .catch Lpu1; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 28
    .line 29
    .line 30
    goto :goto_1

    .line 31
    :catch_0
    move-exception v1

    .line 32
    :try_start_1
    const-string v8, "Recorder"

    .line 33
    .line 34
    new-instance v9, Ljava/lang/StringBuilder;

    .line 35
    .line 36
    invoke-direct {v9, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v9, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    invoke-static {v8, v0, v1}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 47
    .line 48
    .line 49
    if-nez p1, :cond_3

    .line 50
    .line 51
    invoke-virtual {p0, v1}, Ldc2;->r(Ljava/lang/Exception;)Z

    .line 52
    .line 53
    .line 54
    move-result p1

    .line 55
    if-eqz p1, :cond_0

    .line 56
    .line 57
    move p1, v3

    .line 58
    goto :goto_0

    .line 59
    :cond_0
    iget-wide p1, p0, Ldc2;->O:J

    .line 60
    .line 61
    cmp-long p1, p1, v4

    .line 62
    .line 63
    if-lez p1, :cond_2

    .line 64
    .line 65
    invoke-virtual {p0}, Ldc2;->t()Z

    .line 66
    .line 67
    .line 68
    move-result p1

    .line 69
    if-eqz p1, :cond_1

    .line 70
    .line 71
    iget-wide p1, p0, Ldc2;->P:J
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 72
    .line 73
    cmp-long p1, p1, v4

    .line 74
    .line 75
    if-lez p1, :cond_2

    .line 76
    .line 77
    :cond_1
    move p1, v6

    .line 78
    goto :goto_0

    .line 79
    :cond_2
    move p1, v2

    .line 80
    :goto_0
    move-object p2, v1

    .line 81
    :cond_3
    :goto_1
    const-string v0, "Recorder"

    .line 82
    .line 83
    const-string v1, "Muxer.release()"

    .line 84
    .line 85
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    iget-object v0, p0, Ldc2;->G:Lcc;

    .line 89
    .line 90
    invoke-virtual {v0}, Lcc;->j()V

    .line 91
    .line 92
    .line 93
    iput-object v7, p0, Ldc2;->G:Lcc;

    .line 94
    .line 95
    goto :goto_2

    .line 96
    :catchall_0
    move-exception p1

    .line 97
    const-string p2, "Recorder"

    .line 98
    .line 99
    const-string v0, "Muxer.release()"

    .line 100
    .line 101
    invoke-static {p2, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    iget-object p2, p0, Ldc2;->G:Lcc;

    .line 105
    .line 106
    invoke-virtual {p2}, Lcc;->j()V

    .line 107
    .line 108
    .line 109
    iput-object v7, p0, Ldc2;->G:Lcc;

    .line 110
    .line 111
    throw p1

    .line 112
    :cond_4
    if-nez p1, :cond_5

    .line 113
    .line 114
    move p1, v2

    .line 115
    :cond_5
    :goto_2
    iget-object v0, p0, Ldc2;->u:Lhf;

    .line 116
    .line 117
    iget-object v1, p0, Ldc2;->N:Landroid/net/Uri;

    .line 118
    .line 119
    invoke-virtual {v0, v1}, Lhf;->d(Landroid/net/Uri;)V

    .line 120
    .line 121
    .line 122
    iget-object v0, p0, Ldc2;->u:Lhf;

    .line 123
    .line 124
    iget-object v0, v0, Lhf;->e0:Lir0;

    .line 125
    .line 126
    invoke-virtual {p0}, Ldc2;->o()Ljf;

    .line 127
    .line 128
    .line 129
    move-result-object v1

    .line 130
    iget-object v2, p0, Ldc2;->N:Landroid/net/Uri;

    .line 131
    .line 132
    const-string v8, "OutputUri cannot be null."

    .line 133
    .line 134
    invoke-static {v2, v8}, Lsv3;->d(Ljava/lang/Object;Ljava/lang/String;)V

    .line 135
    .line 136
    .line 137
    iget-object v2, p0, Ldc2;->u:Lhf;

    .line 138
    .line 139
    const/4 v8, 0x0

    .line 140
    if-nez p1, :cond_6

    .line 141
    .line 142
    new-instance p1, Lw53;

    .line 143
    .line 144
    invoke-direct {p1, v0, v1, v8, v7}, Lw53;-><init>(Lir0;Ljf;ILjava/lang/Throwable;)V

    .line 145
    .line 146
    .line 147
    goto :goto_4

    .line 148
    :cond_6
    if-eqz p1, :cond_7

    .line 149
    .line 150
    move v9, v6

    .line 151
    goto :goto_3

    .line 152
    :cond_7
    move v9, v8

    .line 153
    :goto_3
    const-string v10, "An error type is required."

    .line 154
    .line 155
    invoke-static {v10, v9}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 156
    .line 157
    .line 158
    new-instance v9, Lw53;

    .line 159
    .line 160
    invoke-direct {v9, v0, v1, p1, p2}, Lw53;-><init>(Lir0;Ljf;ILjava/lang/Throwable;)V

    .line 161
    .line 162
    .line 163
    move-object p1, v9

    .line 164
    :goto_4
    invoke-virtual {v2, p1, v6}, Lhf;->o(Lb63;Z)V

    .line 165
    .line 166
    .line 167
    iget-object p1, p0, Ldc2;->u:Lhf;

    .line 168
    .line 169
    iput-object v7, p0, Ldc2;->u:Lhf;

    .line 170
    .line 171
    iput-boolean v8, p0, Ldc2;->v:Z

    .line 172
    .line 173
    iput-object v7, p0, Ldc2;->A:Ljava/lang/Integer;

    .line 174
    .line 175
    iput-object v7, p0, Ldc2;->B:Ljava/lang/Integer;

    .line 176
    .line 177
    iget-object p2, p0, Ldc2;->z:Ljava/util/ArrayList;

    .line 178
    .line 179
    invoke-virtual {p2}, Ljava/util/ArrayList;->clear()V

    .line 180
    .line 181
    .line 182
    sget-object p2, Landroid/net/Uri;->EMPTY:Landroid/net/Uri;

    .line 183
    .line 184
    iput-object p2, p0, Ldc2;->N:Landroid/net/Uri;

    .line 185
    .line 186
    iput-wide v4, p0, Ldc2;->O:J

    .line 187
    .line 188
    iput-wide v4, p0, Ldc2;->P:J

    .line 189
    .line 190
    iput-wide v4, p0, Ldc2;->Q:J

    .line 191
    .line 192
    const-wide v0, 0x7fffffffffffffffL

    .line 193
    .line 194
    .line 195
    .line 196
    .line 197
    iput-wide v0, p0, Ldc2;->R:J

    .line 198
    .line 199
    iput-wide v0, p0, Ldc2;->S:J

    .line 200
    .line 201
    iput-wide v0, p0, Ldc2;->T:J

    .line 202
    .line 203
    iput-wide v0, p0, Ldc2;->U:J

    .line 204
    .line 205
    iput-byte v6, p0, Ldc2;->X:B

    .line 206
    .line 207
    iput-object v7, p0, Ldc2;->Y:Ljava/lang/Exception;

    .line 208
    .line 209
    iput-object v7, p0, Ldc2;->b0:Ljava/lang/Throwable;

    .line 210
    .line 211
    const-wide/16 v4, 0x0

    .line 212
    .line 213
    iput-wide v4, p0, Ldc2;->j0:D

    .line 214
    .line 215
    iput-object v7, p0, Ldc2;->m0:Lnu0;

    .line 216
    .line 217
    iput-wide v0, p0, Ldc2;->n0:J

    .line 218
    .line 219
    iget-object p2, p0, Ldc2;->a0:Lza;

    .line 220
    .line 221
    :goto_5
    invoke-virtual {p2}, Lza;->c()Z

    .line 222
    .line 223
    .line 224
    move-result v0

    .line 225
    if-nez v0, :cond_8

    .line 226
    .line 227
    invoke-virtual {p2}, Lza;->a()Ljava/lang/Object;

    .line 228
    .line 229
    .line 230
    move-result-object v0

    .line 231
    check-cast v0, Lbl0;

    .line 232
    .line 233
    invoke-interface {v0}, Ljava/lang/AutoCloseable;->close()V

    .line 234
    .line 235
    .line 236
    goto :goto_5

    .line 237
    :cond_8
    invoke-virtual {p0, v7}, Ldc2;->G(Lvf;)V

    .line 238
    .line 239
    .line 240
    iget p2, p0, Ldc2;->q0:I

    .line 241
    .line 242
    invoke-static {p2}, Lc70;->w(I)I

    .line 243
    .line 244
    .line 245
    move-result p2

    .line 246
    const/4 v0, 0x2

    .line 247
    const/4 v1, 0x4

    .line 248
    if-eq p2, v0, :cond_a

    .line 249
    .line 250
    if-eq p2, v3, :cond_a

    .line 251
    .line 252
    if-eq p2, v1, :cond_9

    .line 253
    .line 254
    const/4 v2, 0x5

    .line 255
    if-ne p2, v2, :cond_b

    .line 256
    .line 257
    :cond_9
    invoke-virtual {p0, v6}, Ldc2;->F(I)V

    .line 258
    .line 259
    .line 260
    iget-object p2, p0, Ldc2;->I:Lqc;

    .line 261
    .line 262
    if-eqz p2, :cond_b

    .line 263
    .line 264
    iget-object v2, p2, Lqc;->a:Lzj2;

    .line 265
    .line 266
    new-instance v4, Lm6;

    .line 267
    .line 268
    invoke-direct {v4, p2, v0}, Lm6;-><init>(Ljava/lang/Object;B)V

    .line 269
    .line 270
    .line 271
    invoke-virtual {v2, v4}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 272
    .line 273
    .line 274
    goto :goto_6

    .line 275
    :cond_a
    invoke-virtual {p0, v0}, Ldc2;->F(I)V

    .line 276
    .line 277
    .line 278
    iget-object p2, p0, Ldc2;->I:Lqc;

    .line 279
    .line 280
    iget-object v2, p2, Lqc;->a:Lzj2;

    .line 281
    .line 282
    new-instance v4, Lm6;

    .line 283
    .line 284
    invoke-direct {v4, p2, v0}, Lm6;-><init>(Ljava/lang/Object;B)V

    .line 285
    .line 286
    .line 287
    invoke-virtual {v2, v4}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 288
    .line 289
    .line 290
    :cond_b
    :goto_6
    const-string p2, "Unexpected state on finalize of recording: "

    .line 291
    .line 292
    iput-boolean v8, p0, Ldc2;->f0:Z

    .line 293
    .line 294
    iget-object v0, p0, Ldc2;->j:Ljava/lang/Object;

    .line 295
    .line 296
    monitor-enter v0

    .line 297
    :try_start_2
    iget-object v2, p0, Ldc2;->r:Lhf;

    .line 298
    .line 299
    if-ne v2, p1, :cond_12

    .line 300
    .line 301
    iget-object p1, v2, Lhf;->d0:Lfu1;

    .line 302
    .line 303
    iget-object v2, p1, Lfu1;->W:Ljava/lang/Object;

    .line 304
    .line 305
    monitor-enter v2
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 306
    :try_start_3
    new-instance v4, Ljava/util/HashSet;

    .line 307
    .line 308
    iget-object v5, p1, Lfu1;->a0:Ljava/util/HashMap;

    .line 309
    .line 310
    invoke-virtual {v5}, Ljava/util/HashMap;->keySet()Ljava/util/Set;

    .line 311
    .line 312
    .line 313
    move-result-object v5

    .line 314
    invoke-direct {v4, v5}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 315
    .line 316
    .line 317
    invoke-virtual {v4}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 318
    .line 319
    .line 320
    move-result-object v4

    .line 321
    :goto_7
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 322
    .line 323
    .line 324
    move-result v5

    .line 325
    if-eqz v5, :cond_c

    .line 326
    .line 327
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 328
    .line 329
    .line 330
    move-result-object v5

    .line 331
    check-cast v5, Lhx1;

    .line 332
    .line 333
    invoke-virtual {p1, v5}, Lfu1;->a(Lhx1;)V

    .line 334
    .line 335
    .line 336
    goto :goto_7

    .line 337
    :cond_c
    monitor-exit v2
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 338
    :try_start_4
    iput-object v7, p0, Ldc2;->r:Lhf;

    .line 339
    .line 340
    iget-object p1, p0, Ldc2;->o:Lcc2;

    .line 341
    .line 342
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 343
    .line 344
    .line 345
    move-result p1

    .line 346
    packed-switch p1, :pswitch_data_0

    .line 347
    .line 348
    .line 349
    goto :goto_8

    .line 350
    :pswitch_0
    move-object p1, v7

    .line 351
    move-object p2, p1

    .line 352
    move v1, v8

    .line 353
    goto :goto_a

    .line 354
    :pswitch_1
    sget-object p1, Lcc2;->Z:Lcc2;

    .line 355
    .line 356
    invoke-virtual {p0, p1}, Ldc2;->I(Lcc2;)V

    .line 357
    .line 358
    .line 359
    :goto_8
    move-object p1, v7

    .line 360
    move-object p2, p1

    .line 361
    move v1, v8

    .line 362
    :goto_9
    move v6, v1

    .line 363
    goto :goto_a

    .line 364
    :pswitch_2
    new-instance p1, Ljava/lang/AssertionError;

    .line 365
    .line 366
    new-instance v1, Ljava/lang/StringBuilder;

    .line 367
    .line 368
    invoke-direct {v1, p2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 369
    .line 370
    .line 371
    iget-object p0, p0, Ldc2;->o:Lcc2;

    .line 372
    .line 373
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 374
    .line 375
    .line 376
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 377
    .line 378
    .line 379
    move-result-object p0

    .line 380
    invoke-direct {p1, p0}, Ljava/lang/AssertionError;-><init>(Ljava/lang/Object;)V

    .line 381
    .line 382
    .line 383
    throw p1

    .line 384
    :pswitch_3
    move v6, v8

    .line 385
    :pswitch_4
    iget p1, p0, Ldc2;->r0:I

    .line 386
    .line 387
    if-ne p1, v3, :cond_d

    .line 388
    .line 389
    iget-object p1, p0, Ldc2;->s:Lhf;

    .line 390
    .line 391
    iput-object v7, p0, Ldc2;->s:Lhf;

    .line 392
    .line 393
    sget-object p2, Lcc2;->W:Lcc2;

    .line 394
    .line 395
    invoke-virtual {p0, p2}, Ldc2;->I(Lcc2;)V

    .line 396
    .line 397
    .line 398
    sget-object p2, Ldc2;->y0:Ljava/lang/RuntimeException;

    .line 399
    .line 400
    move v11, v8

    .line 401
    move v8, v6

    .line 402
    move v6, v11

    .line 403
    goto :goto_a

    .line 404
    :cond_d
    iget-object p1, p0, Ldc2;->J:Lbm0;

    .line 405
    .line 406
    if-eqz p1, :cond_e

    .line 407
    .line 408
    iget-object p1, p0, Ldc2;->o:Lcc2;

    .line 409
    .line 410
    invoke-virtual {p0, p1}, Ldc2;->v(Lcc2;)Lhf;

    .line 411
    .line 412
    .line 413
    move-result-object p1

    .line 414
    move-object p2, v7

    .line 415
    move v1, v8

    .line 416
    move-object v7, p1

    .line 417
    move v8, v6

    .line 418
    move-object p1, p2

    .line 419
    goto :goto_9

    .line 420
    :cond_e
    move-object p1, v7

    .line 421
    move-object p2, p1

    .line 422
    move v1, v8

    .line 423
    move v8, v6

    .line 424
    goto :goto_9

    .line 425
    :goto_a
    monitor-exit v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 426
    if-eqz v6, :cond_f

    .line 427
    .line 428
    invoke-virtual {p0}, Ldc2;->B()V

    .line 429
    .line 430
    .line 431
    goto :goto_b

    .line 432
    :cond_f
    if-eqz v7, :cond_10

    .line 433
    .line 434
    invoke-virtual {p0, v7, v8}, Ldc2;->N(Lhf;Z)V

    .line 435
    .line 436
    .line 437
    goto :goto_b

    .line 438
    :cond_10
    if-eqz p1, :cond_11

    .line 439
    .line 440
    invoke-virtual {p0, p1, v1, p2}, Ldc2;->m(Lhf;ILjava/lang/Throwable;)V

    .line 441
    .line 442
    .line 443
    :cond_11
    :goto_b
    return-void

    .line 444
    :goto_c
    :try_start_5
    monitor-exit v2
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 445
    :try_start_6
    throw p0

    .line 446
    :catchall_1
    move-exception p0

    .line 447
    goto :goto_c

    .line 448
    :cond_12
    new-instance p0, Ljava/lang/AssertionError;

    .line 449
    .line 450
    const-string p1, "Active recording did not match finalized recording on finalize."

    .line 451
    .line 452
    invoke-direct {p0, p1}, Ljava/lang/AssertionError;-><init>(Ljava/lang/Object;)V

    .line 453
    .line 454
    .line 455
    throw p0

    .line 456
    :goto_d
    monitor-exit v0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 457
    throw p0

    .line 458
    :catchall_2
    move-exception p0

    .line 459
    goto :goto_d

    .line 460
    :cond_13
    const-string p0, "Attempted to finalize in-progress recording, but no recording is in progress."

    .line 461
    .line 462
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 463
    .line 464
    .line 465
    return-void

    .line 466
    nop

    .line 467
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_3
        :pswitch_4
        :pswitch_2
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final m(Lhf;ILjava/lang/Throwable;)V
    .locals 9

    .line 1
    sget-object v0, Landroid/net/Uri;->EMPTY:Landroid/net/Uri;

    .line 2
    .line 3
    invoke-virtual {p1, v0}, Lhf;->d(Landroid/net/Uri;)V

    .line 4
    .line 5
    .line 6
    iget-object v1, p1, Lhf;->e0:Lir0;

    .line 7
    .line 8
    iget-object v8, p0, Ldc2;->b0:Ljava/lang/Throwable;

    .line 9
    .line 10
    new-instance v2, Ltd;

    .line 11
    .line 12
    const/4 v3, 0x1

    .line 13
    const-wide/16 v4, 0x0

    .line 14
    .line 15
    const-wide/16 v6, 0x0

    .line 16
    .line 17
    invoke-direct/range {v2 .. v8}, Ltd;-><init>(IDJLjava/lang/Throwable;)V

    .line 18
    .line 19
    .line 20
    const-wide/16 v3, 0x0

    .line 21
    .line 22
    invoke-static {v3, v4, v3, v4, v2}, Ljf;->a(JJLtd;)Ljf;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    const-string v2, "OutputUri cannot be null."

    .line 27
    .line 28
    invoke-static {v0, v2}, Lsv3;->d(Ljava/lang/Object;Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    const/4 v0, 0x1

    .line 32
    if-eqz p2, :cond_0

    .line 33
    .line 34
    move v2, v0

    .line 35
    goto :goto_0

    .line 36
    :cond_0
    const/4 v2, 0x0

    .line 37
    :goto_0
    const-string v3, "An error type is required."

    .line 38
    .line 39
    invoke-static {v3, v2}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 40
    .line 41
    .line 42
    new-instance v2, Lw53;

    .line 43
    .line 44
    invoke-direct {v2, v1, p0, p2, p3}, Lw53;-><init>(Lir0;Ljf;ILjava/lang/Throwable;)V

    .line 45
    .line 46
    .line 47
    invoke-virtual {p1, v2, v0}, Lhf;->o(Lb63;Z)V

    .line 48
    .line 49
    .line 50
    return-void
.end method

.method public final o()Ljf;
    .locals 14

    .line 1
    sget-object v0, Ljava/util/concurrent/TimeUnit;->MICROSECONDS:Ljava/util/concurrent/TimeUnit;

    .line 2
    .line 3
    iget-wide v1, p0, Ldc2;->Q:J

    .line 4
    .line 5
    invoke-virtual {v0, v1, v2}, Ljava/util/concurrent/TimeUnit;->toNanos(J)J

    .line 6
    .line 7
    .line 8
    move-result-wide v0

    .line 9
    iget-wide v2, p0, Ldc2;->O:J

    .line 10
    .line 11
    iget v4, p0, Ldc2;->q0:I

    .line 12
    .line 13
    invoke-static {v4}, Lc70;->w(I)I

    .line 14
    .line 15
    .line 16
    move-result v5

    .line 17
    const/4 v6, 0x1

    .line 18
    if-eqz v5, :cond_4

    .line 19
    .line 20
    if-eq v5, v6, :cond_4

    .line 21
    .line 22
    const/4 v7, 0x2

    .line 23
    if-eq v5, v7, :cond_4

    .line 24
    .line 25
    const/4 v6, 0x5

    .line 26
    const/4 v8, 0x3

    .line 27
    if-eq v5, v8, :cond_0

    .line 28
    .line 29
    const/4 v7, 0x4

    .line 30
    if-eq v5, v7, :cond_5

    .line 31
    .line 32
    if-eq v5, v6, :cond_2

    .line 33
    .line 34
    invoke-static {v4}, Lo50;->z(I)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    const-string v0, "Invalid internal audio state: "

    .line 39
    .line 40
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    const/4 p0, 0x0

    .line 48
    return-object p0

    .line 49
    :cond_0
    iget-object v4, p0, Ldc2;->u:Lhf;

    .line 50
    .line 51
    if-eqz v4, :cond_1

    .line 52
    .line 53
    iget-object v4, v4, Lhf;->c0:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 54
    .line 55
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 56
    .line 57
    .line 58
    move-result v4

    .line 59
    if-nez v4, :cond_4

    .line 60
    .line 61
    :cond_1
    iget-boolean v4, p0, Ldc2;->c0:Z

    .line 62
    .line 63
    if-eqz v4, :cond_3

    .line 64
    .line 65
    :cond_2
    move v8, v7

    .line 66
    goto :goto_0

    .line 67
    :cond_3
    const/4 v6, 0x0

    .line 68
    :cond_4
    move v8, v6

    .line 69
    :cond_5
    :goto_0
    iget-object v13, p0, Ldc2;->b0:Ljava/lang/Throwable;

    .line 70
    .line 71
    iget-wide v9, p0, Ldc2;->j0:D

    .line 72
    .line 73
    iget-wide v11, p0, Ldc2;->P:J

    .line 74
    .line 75
    new-instance v7, Ltd;

    .line 76
    .line 77
    invoke-direct/range {v7 .. v13}, Ltd;-><init>(IDJLjava/lang/Throwable;)V

    .line 78
    .line 79
    .line 80
    invoke-static {v0, v1, v2, v3, v7}, Ljf;->a(JJLtd;)Ljf;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    return-object p0
.end method

.method public final r(Ljava/lang/Exception;)Z
    .locals 3

    .line 1
    invoke-static {p1}, Lvx3;->c(Ljava/lang/Throwable;)Z

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    const/4 v0, 0x1

    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    return v0

    .line 9
    :cond_0
    iget-object p1, p0, Ldc2;->m0:Lnu0;

    .line 10
    .line 11
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    invoke-virtual {p1}, Lnu0;->e()J

    .line 15
    .line 16
    .line 17
    move-result-wide v1

    .line 18
    iget-wide p0, p0, Ldc2;->l:J

    .line 19
    .line 20
    cmp-long p0, v1, p0

    .line 21
    .line 22
    if-gez p0, :cond_1

    .line 23
    .line 24
    return v0

    .line 25
    :cond_1
    const/4 p0, 0x0

    .line 26
    return p0
.end method

.method public final t()Z
    .locals 1

    .line 1
    iget p0, p0, Ldc2;->q0:I

    .line 2
    .line 3
    const/4 v0, 0x4

    .line 4
    if-ne p0, v0, :cond_0

    .line 5
    .line 6
    const/4 p0, 0x1

    .line 7
    return p0

    .line 8
    :cond_0
    const/4 p0, 0x0

    .line 9
    return p0
.end method

.method public final v(Lcc2;)Lhf;
    .locals 6

    .line 1
    sget-object v0, Lcc2;->Y:Lcc2;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-ne p1, v0, :cond_0

    .line 5
    .line 6
    const/4 p1, 0x1

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    sget-object v0, Lcc2;->X:Lcc2;

    .line 9
    .line 10
    if-ne p1, v0, :cond_4

    .line 11
    .line 12
    const/4 p1, 0x0

    .line 13
    :goto_0
    iget-object v0, p0, Ldc2;->r:Lhf;

    .line 14
    .line 15
    if-nez v0, :cond_3

    .line 16
    .line 17
    iget-object v0, p0, Ldc2;->s:Lhf;

    .line 18
    .line 19
    if-eqz v0, :cond_2

    .line 20
    .line 21
    iput-object v0, p0, Ldc2;->r:Lhf;

    .line 22
    .line 23
    iget-object v2, v0, Lhf;->d0:Lfu1;

    .line 24
    .line 25
    invoke-static {}, Lif0;->a()Lif0;

    .line 26
    .line 27
    .line 28
    move-result-object v3

    .line 29
    new-instance v4, Lpu;

    .line 30
    .line 31
    const/4 v5, 0x2

    .line 32
    invoke-direct {v4, p0, v5}, Lpu;-><init>(Ljava/lang/Object;B)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {v2, v3, v4}, Lfu1;->f(Ljava/util/concurrent/Executor;Lhx1;)V

    .line 36
    .line 37
    .line 38
    iput-object v1, p0, Ldc2;->s:Lhf;

    .line 39
    .line 40
    if-eqz p1, :cond_1

    .line 41
    .line 42
    sget-object p1, Lcc2;->b0:Lcc2;

    .line 43
    .line 44
    invoke-virtual {p0, p1}, Ldc2;->I(Lcc2;)V

    .line 45
    .line 46
    .line 47
    return-object v0

    .line 48
    :cond_1
    sget-object p1, Lcc2;->a0:Lcc2;

    .line 49
    .line 50
    invoke-virtual {p0, p1}, Ldc2;->I(Lcc2;)V

    .line 51
    .line 52
    .line 53
    return-object v0

    .line 54
    :cond_2
    const-string p0, "Pending recording should exist when in a PENDING state."

    .line 55
    .line 56
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    return-object v1

    .line 60
    :cond_3
    const-string p0, "Cannot make pending recording active because another recording is already active."

    .line 61
    .line 62
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 63
    .line 64
    .line 65
    return-object v1

    .line 66
    :cond_4
    const-string p0, "makePendingRecordingActiveLocked() can only be called from a pending state."

    .line 67
    .line 68
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 69
    .line 70
    .line 71
    return-object v1
.end method

.method public final x(Lhf;ILjava/lang/Exception;)V
    .locals 10

    .line 1
    const-string v0, "In-progress recording error occurred while in unexpected state: "

    .line 2
    .line 3
    iget-object v1, p0, Ldc2;->u:Lhf;

    .line 4
    .line 5
    if-ne p1, v1, :cond_2

    .line 6
    .line 7
    iget-object v1, p0, Ldc2;->j:Ljava/lang/Object;

    .line 8
    .line 9
    monitor-enter v1

    .line 10
    :try_start_0
    iget-object v2, p0, Ldc2;->o:Lcc2;

    .line 11
    .line 12
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    const/4 v3, 0x0

    .line 17
    packed-switch v2, :pswitch_data_0

    .line 18
    .line 19
    .line 20
    goto :goto_0

    .line 21
    :pswitch_0
    sget-object v0, Lcc2;->c0:Lcc2;

    .line 22
    .line 23
    invoke-virtual {p0, v0}, Ldc2;->I(Lcc2;)V

    .line 24
    .line 25
    .line 26
    const/4 v3, 0x1

    .line 27
    :pswitch_1
    iget-object v0, p0, Ldc2;->r:Lhf;

    .line 28
    .line 29
    if-ne p1, v0, :cond_1

    .line 30
    .line 31
    :goto_0
    monitor-exit v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 32
    if-eqz v3, :cond_0

    .line 33
    .line 34
    const-wide/16 v6, -0x1

    .line 35
    .line 36
    move-object v4, p0

    .line 37
    move-object v5, p1

    .line 38
    move v8, p2

    .line 39
    move-object v9, p3

    .line 40
    invoke-virtual/range {v4 .. v9}, Ldc2;->O(Lhf;JILjava/lang/Exception;)V

    .line 41
    .line 42
    .line 43
    :cond_0
    return-void

    .line 44
    :cond_1
    :try_start_1
    new-instance p0, Ljava/lang/AssertionError;

    .line 45
    .line 46
    const-string p1, "Internal error occurred for recording but it is not the active recording."

    .line 47
    .line 48
    invoke-direct {p0, p1}, Ljava/lang/AssertionError;-><init>(Ljava/lang/Object;)V

    .line 49
    .line 50
    .line 51
    throw p0

    .line 52
    :pswitch_2
    move-object v4, p0

    .line 53
    new-instance p0, Ljava/lang/AssertionError;

    .line 54
    .line 55
    new-instance p1, Ljava/lang/StringBuilder;

    .line 56
    .line 57
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    iget-object p2, v4, Ldc2;->o:Lcc2;

    .line 61
    .line 62
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object p1

    .line 69
    invoke-direct {p0, p1}, Ljava/lang/AssertionError;-><init>(Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    throw p0

    .line 73
    :goto_1
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 74
    throw p0

    .line 75
    :catchall_0
    move-exception v0

    .line 76
    move-object p0, v0

    .line 77
    goto :goto_1

    .line 78
    :cond_2
    const-string p0, "Internal error occurred on recording that is not the current in-progress recording."

    .line 79
    .line 80
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 81
    .line 82
    .line 83
    return-void

    .line 84
    nop

    .line 85
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_1
        :pswitch_2
        :pswitch_0
        :pswitch_0
        :pswitch_1
        :pswitch_1
        :pswitch_2
    .end packed-switch
.end method

.method public final y(Lhf;)V
    .locals 7

    .line 1
    iget-object v0, p0, Ldc2;->u:Lhf;

    .line 2
    .line 3
    if-ne v0, p1, :cond_1

    .line 4
    .line 5
    iget-boolean v0, p0, Ldc2;->v:Z

    .line 6
    .line 7
    if-nez v0, :cond_1

    .line 8
    .line 9
    iget-object v0, p0, Ldc2;->n:Lew1;

    .line 10
    .line 11
    invoke-virtual {v0}, Lew1;->n()J

    .line 12
    .line 13
    .line 14
    move-result-wide v0

    .line 15
    iget-object p1, p1, Lhf;->Y:Lu12;

    .line 16
    .line 17
    const-string v2, "Pause on "

    .line 18
    .line 19
    iget-object v3, p1, Lu12;->a:Ljava/lang/Object;

    .line 20
    .line 21
    monitor-enter v3

    .line 22
    :try_start_0
    iget-object p1, p1, Lu12;->b:Ljava/util/ArrayList;

    .line 23
    .line 24
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 25
    .line 26
    .line 27
    move-result-object v4

    .line 28
    const-wide v5, 0x7fffffffffffffffL

    .line 29
    .line 30
    .line 31
    .line 32
    .line 33
    invoke-static {v5, v6}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 34
    .line 35
    .line 36
    move-result-object v5

    .line 37
    invoke-static {v4, v5}, Landroid/util/Range;->create(Ljava/lang/Comparable;Ljava/lang/Comparable;)Landroid/util/Range;

    .line 38
    .line 39
    .line 40
    move-result-object v4

    .line 41
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    invoke-virtual {p1, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    const-string p1, "PauseResumeDataProc"

    .line 48
    .line 49
    new-instance v4, Ljava/lang/StringBuilder;

    .line 50
    .line 51
    invoke-direct {v4, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v4, v0, v1}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    const-string v2, " us"

    .line 58
    .line 59
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v2

    .line 66
    invoke-static {p1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 67
    .line 68
    .line 69
    monitor-exit v3

    .line 70
    invoke-virtual {p0}, Ldc2;->t()Z

    .line 71
    .line 72
    .line 73
    move-result p1

    .line 74
    if-eqz p1, :cond_0

    .line 75
    .line 76
    iget-object p1, p0, Ldc2;->L:Lbm0;

    .line 77
    .line 78
    invoke-virtual {p1, v0, v1}, Lbm0;->f(J)V

    .line 79
    .line 80
    .line 81
    :cond_0
    iget-object p1, p0, Ldc2;->J:Lbm0;

    .line 82
    .line 83
    invoke-virtual {p1, v0, v1}, Lbm0;->f(J)V

    .line 84
    .line 85
    .line 86
    iget-object p1, p0, Ldc2;->u:Lhf;

    .line 87
    .line 88
    iget-object v0, p1, Lhf;->e0:Lir0;

    .line 89
    .line 90
    invoke-virtual {p0}, Ldc2;->o()Ljf;

    .line 91
    .line 92
    .line 93
    move-result-object p0

    .line 94
    new-instance v1, Lx53;

    .line 95
    .line 96
    invoke-direct {v1, v0, p0}, Lb63;-><init>(Lir0;Ljf;)V

    .line 97
    .line 98
    .line 99
    const/4 p0, 0x1

    .line 100
    invoke-virtual {p1, v1, p0}, Lhf;->o(Lb63;Z)V

    .line 101
    .line 102
    .line 103
    return-void

    .line 104
    :catchall_0
    move-exception p0

    .line 105
    monitor-exit v3

    .line 106
    throw p0

    .line 107
    :cond_1
    return-void
.end method

.method public final z()V
    .locals 6

    .line 1
    iget-object v0, p0, Ldc2;->I:Lqc;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    iput-object v1, p0, Ldc2;->I:Lqc;

    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    filled-new-array {p0}, [Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    const-string v1, "Releasing audio source: 0x%x"

    .line 21
    .line 22
    invoke-static {v1, p0}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    const-string v1, "Recorder"

    .line 27
    .line 28
    invoke-static {v1, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    const-string p0, "AudioSource-release"

    .line 32
    .line 33
    new-instance v1, Lcn;

    .line 34
    .line 35
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 36
    .line 37
    .line 38
    new-instance v2, Lhe2;

    .line 39
    .line 40
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 41
    .line 42
    .line 43
    iput-object v2, v1, Lcn;->c:Lhe2;

    .line 44
    .line 45
    new-instance v2, Lfn;

    .line 46
    .line 47
    invoke-direct {v2, v1}, Lfn;-><init>(Lcn;)V

    .line 48
    .line 49
    .line 50
    iput-object v2, v1, Lcn;->b:Lfn;

    .line 51
    .line 52
    const-class v3, Lc70;

    .line 53
    .line 54
    iput-object v3, v1, Lcn;->a:Ljava/lang/Object;

    .line 55
    .line 56
    :try_start_0
    iget-object v3, v0, Lqc;->a:Lzj2;

    .line 57
    .line 58
    new-instance v4, Lv5;

    .line 59
    .line 60
    const/4 v5, 0x3

    .line 61
    invoke-direct {v4, v0, v1, v5}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 62
    .line 63
    .line 64
    invoke-virtual {v3, v4}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 65
    .line 66
    .line 67
    iput-object p0, v1, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 68
    .line 69
    goto :goto_0

    .line 70
    :catch_0
    move-exception p0

    .line 71
    invoke-virtual {v2, p0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 72
    .line 73
    .line 74
    :goto_0
    new-instance p0, Lnu0;

    .line 75
    .line 76
    const/16 v1, 0x15

    .line 77
    .line 78
    invoke-direct {p0, v0, v1}, Lnu0;-><init>(Ljava/lang/Object;B)V

    .line 79
    .line 80
    .line 81
    invoke-static {}, Lif0;->a()Lif0;

    .line 82
    .line 83
    .line 84
    move-result-object v0

    .line 85
    invoke-static {v2, p0, v0}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 86
    .line 87
    .line 88
    return-void

    .line 89
    :cond_0
    const-string p0, "Cannot release null audio source."

    .line 90
    .line 91
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 92
    .line 93
    .line 94
    return-void
.end method
