.class public final Ls73;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/uimanager/UIBlock;
.implements Lcom/facebook/react/fabric/interop/UIBlock;


# static fields
.field public static final n:Lra0;

.field public static final o:Ljava/lang/Object;

.field public static final p:Ljava/util/Set;


# instance fields
.field public final a:I

.field public final b:Ljava/lang/String;

.field public final c:I

.field public final d:D

.field public final e:Ljava/lang/Integer;

.field public final f:Ljava/lang/Integer;

.field public final g:Ljava/io/File;

.field public final h:Ljava/lang/String;

.field public final i:Lcom/facebook/react/bridge/Promise;

.field public final j:Ljava/lang/Boolean;

.field public final k:Z

.field public final l:Landroid/app/Activity;

.field public final m:Ljava/util/concurrent/Executor;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lra0;

    .line 2
    .line 3
    const/16 v1, 0x9

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lra0;-><init>(B)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Ls73;->n:Lra0;

    .line 9
    .line 10
    new-instance v0, Ljava/lang/Object;

    .line 11
    .line 12
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 13
    .line 14
    .line 15
    sput-object v0, Ls73;->o:Ljava/lang/Object;

    .line 16
    .line 17
    new-instance v0, Ljava/util/WeakHashMap;

    .line 18
    .line 19
    invoke-direct {v0}, Ljava/util/WeakHashMap;-><init>()V

    .line 20
    .line 21
    .line 22
    invoke-static {v0}, Ljava/util/Collections;->newSetFromMap(Ljava/util/Map;)Ljava/util/Set;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    sput-object v0, Ls73;->p:Ljava/util/Set;

    .line 27
    .line 28
    return-void
.end method

.method public constructor <init>(ILjava/lang/String;IDLjava/lang/Integer;Ljava/lang/Integer;Ljava/io/File;Ljava/lang/String;Ljava/lang/Boolean;Landroid/app/Activity;ZLcom/facebook/react/bridge/Promise;Ljava/util/concurrent/Executor;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Ls73;->a:I

    .line 5
    .line 6
    iput-object p2, p0, Ls73;->b:Ljava/lang/String;

    .line 7
    .line 8
    iput p3, p0, Ls73;->c:I

    .line 9
    .line 10
    iput-wide p4, p0, Ls73;->d:D

    .line 11
    .line 12
    iput-object p6, p0, Ls73;->e:Ljava/lang/Integer;

    .line 13
    .line 14
    iput-object p7, p0, Ls73;->f:Ljava/lang/Integer;

    .line 15
    .line 16
    iput-object p8, p0, Ls73;->g:Ljava/io/File;

    .line 17
    .line 18
    iput-object p9, p0, Ls73;->h:Ljava/lang/String;

    .line 19
    .line 20
    iput-object p10, p0, Ls73;->j:Ljava/lang/Boolean;

    .line 21
    .line 22
    iput-object p11, p0, Ls73;->l:Landroid/app/Activity;

    .line 23
    .line 24
    iput-boolean p12, p0, Ls73;->k:Z

    .line 25
    .line 26
    iput-object p13, p0, Ls73;->i:Lcom/facebook/react/bridge/Promise;

    .line 27
    .line 28
    iput-object p14, p0, Ls73;->m:Ljava/util/concurrent/Executor;

    .line 29
    .line 30
    return-void
.end method

.method public static a(Landroid/view/SurfaceView;)Landroid/graphics/Bitmap;
    .locals 14

    .line 1
    const-string v1, "s73"

    .line 2
    .line 3
    const-string v2, "Interrupted PixelCopy for "

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    const/4 v3, 0x0

    .line 10
    if-lez v0, :cond_3

    .line 11
    .line 12
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-lez v0, :cond_3

    .line 17
    .line 18
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 23
    .line 24
    .line 25
    move-result v4

    .line 26
    invoke-static {v0, v4}, Ls73;->k(II)Landroid/graphics/Bitmap;

    .line 27
    .line 28
    .line 29
    move-result-object v4

    .line 30
    new-instance v9, Ljava/util/concurrent/atomic/AtomicReference;

    .line 31
    .line 32
    invoke-direct {v9, v4}, Ljava/util/concurrent/atomic/AtomicReference;-><init>(Ljava/lang/Object;)V

    .line 33
    .line 34
    .line 35
    new-instance v8, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 36
    .line 37
    const/4 v0, 0x0

    .line 38
    invoke-direct {v8, v0}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 39
    .line 40
    .line 41
    new-instance v6, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 42
    .line 43
    const/4 v0, -0x1

    .line 44
    invoke-direct {v6, v0}, Ljava/util/concurrent/atomic/AtomicInteger;-><init>(I)V

    .line 45
    .line 46
    .line 47
    new-instance v7, Ljava/util/concurrent/CountDownLatch;

    .line 48
    .line 49
    const/4 v11, 0x1

    .line 50
    invoke-direct {v7, v11}, Ljava/util/concurrent/CountDownLatch;-><init>(I)V

    .line 51
    .line 52
    .line 53
    :try_start_0
    new-instance v5, Lo73;

    .line 54
    .line 55
    const/4 v10, 0x1

    .line 56
    invoke-direct/range {v5 .. v10}, Lo73;-><init>(Ljava/util/concurrent/atomic/AtomicInteger;Ljava/util/concurrent/CountDownLatch;Ljava/util/concurrent/atomic/AtomicBoolean;Ljava/util/concurrent/atomic/AtomicReference;B)V

    .line 57
    .line 58
    .line 59
    new-instance v0, Landroid/os/Handler;

    .line 60
    .line 61
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 62
    .line 63
    .line 64
    move-result-object v10

    .line 65
    invoke-direct {v0, v10}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 66
    .line 67
    .line 68
    invoke-static {p0, v4, v5, v0}, Landroid/view/PixelCopy;->request(Landroid/view/SurfaceView;Landroid/graphics/Bitmap;Landroid/view/PixelCopy$OnPixelCopyFinishedListener;Landroid/os/Handler;)V
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_1

    .line 69
    .line 70
    .line 71
    const-wide/16 v4, 0x0

    .line 72
    .line 73
    :try_start_1
    sget-object v0, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 74
    .line 75
    const-wide/16 v12, 0x5

    .line 76
    .line 77
    invoke-virtual {v7, v12, v13, v0}, Ljava/util/concurrent/CountDownLatch;->await(JLjava/util/concurrent/TimeUnit;)Z

    .line 78
    .line 79
    .line 80
    move-result v0

    .line 81
    if-eqz v0, :cond_1

    .line 82
    .line 83
    invoke-virtual {v6}, Ljava/util/concurrent/atomic/AtomicInteger;->get()I

    .line 84
    .line 85
    .line 86
    move-result v0

    .line 87
    if-nez v0, :cond_1

    .line 88
    .line 89
    invoke-virtual {v9, v3}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object v0

    .line 93
    check-cast v0, Landroid/graphics/Bitmap;
    :try_end_1
    .catch Ljava/lang/InterruptedException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 94
    .line 95
    invoke-virtual {v8, v11}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {v7}, Ljava/util/concurrent/CountDownLatch;->getCount()J

    .line 99
    .line 100
    .line 101
    move-result-wide v1

    .line 102
    cmp-long p0, v1, v4

    .line 103
    .line 104
    if-nez p0, :cond_0

    .line 105
    .line 106
    invoke-virtual {v9, v3}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    move-result-object p0

    .line 110
    check-cast p0, Landroid/graphics/Bitmap;

    .line 111
    .line 112
    if-eqz p0, :cond_0

    .line 113
    .line 114
    invoke-static {p0}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 115
    .line 116
    .line 117
    :cond_0
    return-object v0

    .line 118
    :cond_1
    invoke-virtual {v8, v11}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 119
    .line 120
    .line 121
    invoke-virtual {v7}, Ljava/util/concurrent/CountDownLatch;->getCount()J

    .line 122
    .line 123
    .line 124
    move-result-wide v0

    .line 125
    cmp-long p0, v0, v4

    .line 126
    .line 127
    if-nez p0, :cond_3

    .line 128
    .line 129
    invoke-virtual {v9, v3}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object p0

    .line 133
    check-cast p0, Landroid/graphics/Bitmap;

    .line 134
    .line 135
    if-eqz p0, :cond_3

    .line 136
    .line 137
    invoke-static {p0}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 138
    .line 139
    .line 140
    return-object v3

    .line 141
    :catch_0
    move-exception v0

    .line 142
    :try_start_2
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 143
    .line 144
    .line 145
    move-result-object v6

    .line 146
    invoke-virtual {v6}, Ljava/lang/Thread;->interrupt()V

    .line 147
    .line 148
    .line 149
    new-instance v6, Ljava/lang/StringBuilder;

    .line 150
    .line 151
    invoke-direct {v6, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 152
    .line 153
    .line 154
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 155
    .line 156
    .line 157
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 158
    .line 159
    .line 160
    move-result-object p0

    .line 161
    invoke-static {v1, p0, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 162
    .line 163
    .line 164
    invoke-virtual {v8, v11}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 165
    .line 166
    .line 167
    invoke-virtual {v7}, Ljava/util/concurrent/CountDownLatch;->getCount()J

    .line 168
    .line 169
    .line 170
    move-result-wide v0

    .line 171
    cmp-long p0, v0, v4

    .line 172
    .line 173
    if-nez p0, :cond_3

    .line 174
    .line 175
    invoke-virtual {v9, v3}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 176
    .line 177
    .line 178
    move-result-object p0

    .line 179
    check-cast p0, Landroid/graphics/Bitmap;

    .line 180
    .line 181
    if-eqz p0, :cond_3

    .line 182
    .line 183
    invoke-static {p0}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 184
    .line 185
    .line 186
    goto :goto_0

    .line 187
    :catchall_0
    move-exception v0

    .line 188
    move-object p0, v0

    .line 189
    invoke-virtual {v8, v11}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 190
    .line 191
    .line 192
    invoke-virtual {v7}, Ljava/util/concurrent/CountDownLatch;->getCount()J

    .line 193
    .line 194
    .line 195
    move-result-wide v0

    .line 196
    cmp-long v0, v0, v4

    .line 197
    .line 198
    if-nez v0, :cond_2

    .line 199
    .line 200
    invoke-virtual {v9, v3}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 201
    .line 202
    .line 203
    move-result-object v0

    .line 204
    check-cast v0, Landroid/graphics/Bitmap;

    .line 205
    .line 206
    if-eqz v0, :cond_2

    .line 207
    .line 208
    invoke-static {v0}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 209
    .line 210
    .line 211
    :cond_2
    throw p0

    .line 212
    :catch_1
    move-exception v0

    .line 213
    invoke-static {v4}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 214
    .line 215
    .line 216
    new-instance v2, Ljava/lang/StringBuilder;

    .line 217
    .line 218
    const-string v4, "Cannot PixelCopy for "

    .line 219
    .line 220
    invoke-direct {v2, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 221
    .line 222
    .line 223
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 224
    .line 225
    .line 226
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 227
    .line 228
    .line 229
    move-result-object p0

    .line 230
    invoke-static {v1, p0, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 231
    .line 232
    .line 233
    :cond_3
    :goto_0
    return-object v3
.end method

.method public static c(Landroid/view/View;Ljava/util/ArrayList;Ljava/util/Set;)V
    .locals 2

    .line 1
    invoke-interface {p2, p0}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_1

    .line 6
    .line 7
    instance-of v0, p0, Landroid/view/ViewGroup;

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p1, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    check-cast p0, Landroid/view/ViewGroup;

    .line 16
    .line 17
    const/4 v0, 0x0

    .line 18
    :goto_0
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-ge v0, v1, :cond_1

    .line 23
    .line 24
    invoke-virtual {p0, v0}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-static {v1, p1, p2}, Ls73;->c(Landroid/view/View;Ljava/util/ArrayList;Ljava/util/Set;)V

    .line 29
    .line 30
    .line 31
    add-int/lit8 v0, v0, 0x1

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_1
    return-void
.end method

.method public static d(Landroid/view/View;Landroid/view/View;Ljava/util/ArrayList;Ljava/util/HashSet;)V
    .locals 12

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getVisibility()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_9

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/view/View;->getAlpha()F

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    const v1, 0x3c23d70a    # 0.01f

    .line 12
    .line 13
    .line 14
    cmpg-float v0, v0, v1

    .line 15
    .line 16
    if-ltz v0, :cond_9

    .line 17
    .line 18
    sget v0, Lcom/facebook/react/R$id;->view_tag_native_id:I

    .line 19
    .line 20
    invoke-virtual {p0, v0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    instance-of v1, v0, Ljava/lang/String;

    .line 25
    .line 26
    const/4 v2, 0x0

    .line 27
    if-eqz v1, :cond_8

    .line 28
    .line 29
    check-cast v0, Ljava/lang/String;

    .line 30
    .line 31
    const-string v1, "rn-view-shot-mask:"

    .line 32
    .line 33
    invoke-virtual {v0, v1}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    .line 34
    .line 35
    .line 36
    move-result v1

    .line 37
    if-eqz v1, :cond_8

    .line 38
    .line 39
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-lez v1, :cond_7

    .line 44
    .line 45
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 46
    .line 47
    .line 48
    move-result v1

    .line 49
    if-lez v1, :cond_7

    .line 50
    .line 51
    const/16 v1, 0x12

    .line 52
    .line 53
    :try_start_0
    invoke-virtual {v0, v1}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    invoke-virtual {v0}, Ljava/lang/String;->trim()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    const/16 v1, 0x10

    .line 62
    .line 63
    invoke-static {v0, v1}, Ljava/lang/Long;->parseLong(Ljava/lang/String;I)J

    .line 64
    .line 65
    .line 66
    move-result-wide v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 67
    long-to-int v0, v0

    .line 68
    :goto_0
    move v4, v0

    .line 69
    goto :goto_1

    .line 70
    :catchall_0
    const/high16 v0, -0x1000000

    .line 71
    .line 72
    goto :goto_0

    .line 73
    :goto_1
    invoke-static {p0, p1}, Ls73;->f(Landroid/view/View;Landroid/view/View;)Landroid/graphics/Matrix;

    .line 74
    .line 75
    .line 76
    move-result-object v5

    .line 77
    invoke-virtual {p1}, Landroid/view/View;->getWidth()I

    .line 78
    .line 79
    .line 80
    move-result v0

    .line 81
    const/4 v1, 0x0

    .line 82
    const/4 v3, 0x0

    .line 83
    if-lez v0, :cond_0

    .line 84
    .line 85
    invoke-virtual {p1}, Landroid/view/View;->getHeight()I

    .line 86
    .line 87
    .line 88
    move-result v0

    .line 89
    if-lez v0, :cond_0

    .line 90
    .line 91
    new-instance v0, Landroid/graphics/RectF;

    .line 92
    .line 93
    invoke-virtual {p1}, Landroid/view/View;->getWidth()I

    .line 94
    .line 95
    .line 96
    move-result v6

    .line 97
    int-to-float v6, v6

    .line 98
    invoke-virtual {p1}, Landroid/view/View;->getHeight()I

    .line 99
    .line 100
    .line 101
    move-result v7

    .line 102
    int-to-float v7, v7

    .line 103
    invoke-direct {v0, v3, v3, v6, v7}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 104
    .line 105
    .line 106
    goto :goto_2

    .line 107
    :cond_0
    move-object v0, v1

    .line 108
    :goto_2
    invoke-static {p0, p1}, Ls73;->s(Landroid/view/View;Landroid/view/View;)Ljava/util/ArrayList;

    .line 109
    .line 110
    .line 111
    move-result-object v6

    .line 112
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 113
    .line 114
    .line 115
    move-result v7

    .line 116
    move-object v8, v0

    .line 117
    :cond_1
    :goto_3
    if-ge v2, v7, :cond_6

    .line 118
    .line 119
    invoke-virtual {v6, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    move-result-object v0

    .line 123
    add-int/lit8 v2, v2, 0x1

    .line 124
    .line 125
    check-cast v0, Landroid/view/View;

    .line 126
    .line 127
    if-eq v0, p0, :cond_1

    .line 128
    .line 129
    instance-of v9, v0, Lcom/facebook/react/uimanager/ReactOverflowView;

    .line 130
    .line 131
    if-eqz v9, :cond_2

    .line 132
    .line 133
    move-object v9, v0

    .line 134
    check-cast v9, Lcom/facebook/react/uimanager/ReactOverflowView;

    .line 135
    .line 136
    invoke-interface {v9}, Lcom/facebook/react/uimanager/ReactOverflowView;->getOverflow()Ljava/lang/String;

    .line 137
    .line 138
    .line 139
    move-result-object v9

    .line 140
    const-string v10, "hidden"

    .line 141
    .line 142
    invoke-virtual {v10, v9}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 143
    .line 144
    .line 145
    move-result v10

    .line 146
    if-nez v10, :cond_4

    .line 147
    .line 148
    const-string v10, "scroll"

    .line 149
    .line 150
    invoke-virtual {v10, v9}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 151
    .line 152
    .line 153
    move-result v9

    .line 154
    if-nez v9, :cond_4

    .line 155
    .line 156
    :cond_2
    invoke-virtual {v0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 157
    .line 158
    .line 159
    move-result-object v9

    .line 160
    instance-of v10, v9, Landroid/view/View;

    .line 161
    .line 162
    if-eqz v10, :cond_3

    .line 163
    .line 164
    check-cast v9, Landroid/view/View;

    .line 165
    .line 166
    goto :goto_4

    .line 167
    :cond_3
    move-object v9, v1

    .line 168
    :goto_4
    instance-of v10, v9, Landroid/view/ViewGroup;

    .line 169
    .line 170
    if-eqz v10, :cond_1

    .line 171
    .line 172
    check-cast v9, Landroid/view/ViewGroup;

    .line 173
    .line 174
    invoke-virtual {v9}, Landroid/view/ViewGroup;->getClipChildren()Z

    .line 175
    .line 176
    .line 177
    move-result v9

    .line 178
    if-eqz v9, :cond_1

    .line 179
    .line 180
    :cond_4
    invoke-virtual {v0}, Landroid/view/View;->getWidth()I

    .line 181
    .line 182
    .line 183
    move-result v9

    .line 184
    if-lez v9, :cond_1

    .line 185
    .line 186
    invoke-virtual {v0}, Landroid/view/View;->getHeight()I

    .line 187
    .line 188
    .line 189
    move-result v9

    .line 190
    if-lez v9, :cond_1

    .line 191
    .line 192
    new-instance v9, Landroid/graphics/RectF;

    .line 193
    .line 194
    invoke-virtual {v0}, Landroid/view/View;->getWidth()I

    .line 195
    .line 196
    .line 197
    move-result v10

    .line 198
    int-to-float v10, v10

    .line 199
    invoke-virtual {v0}, Landroid/view/View;->getHeight()I

    .line 200
    .line 201
    .line 202
    move-result v11

    .line 203
    int-to-float v11, v11

    .line 204
    invoke-direct {v9, v3, v3, v10, v11}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 205
    .line 206
    .line 207
    invoke-static {v0, p1}, Ls73;->f(Landroid/view/View;Landroid/view/View;)Landroid/graphics/Matrix;

    .line 208
    .line 209
    .line 210
    move-result-object v0

    .line 211
    invoke-virtual {v0, v9}, Landroid/graphics/Matrix;->mapRect(Landroid/graphics/RectF;)Z

    .line 212
    .line 213
    .line 214
    if-nez v8, :cond_5

    .line 215
    .line 216
    move-object v8, v9

    .line 217
    goto :goto_3

    .line 218
    :cond_5
    invoke-virtual {v8, v9}, Landroid/graphics/RectF;->intersect(Landroid/graphics/RectF;)Z

    .line 219
    .line 220
    .line 221
    move-result v0

    .line 222
    if-nez v0, :cond_1

    .line 223
    .line 224
    invoke-virtual {v8}, Landroid/graphics/RectF;->setEmpty()V

    .line 225
    .line 226
    .line 227
    :cond_6
    new-instance v3, Lq73;

    .line 228
    .line 229
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 230
    .line 231
    .line 232
    move-result v6

    .line 233
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 234
    .line 235
    .line 236
    move-result v7

    .line 237
    invoke-direct/range {v3 .. v8}, Lq73;-><init>(ILandroid/graphics/Matrix;IILandroid/graphics/RectF;)V

    .line 238
    .line 239
    .line 240
    invoke-virtual {p2, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 241
    .line 242
    .line 243
    :cond_7
    invoke-virtual {p3, p0}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 244
    .line 245
    .line 246
    return-void

    .line 247
    :cond_8
    instance-of v0, p0, Landroid/view/ViewGroup;

    .line 248
    .line 249
    if-eqz v0, :cond_9

    .line 250
    .line 251
    check-cast p0, Landroid/view/ViewGroup;

    .line 252
    .line 253
    :goto_5
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 254
    .line 255
    .line 256
    move-result v0

    .line 257
    if-ge v2, v0, :cond_9

    .line 258
    .line 259
    invoke-virtual {p0, v2}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 260
    .line 261
    .line 262
    move-result-object v0

    .line 263
    invoke-static {v0, p1, p2, p3}, Ls73;->d(Landroid/view/View;Landroid/view/View;Ljava/util/ArrayList;Ljava/util/HashSet;)V

    .line 264
    .line 265
    .line 266
    add-int/lit8 v2, v2, 0x1

    .line 267
    .line 268
    goto :goto_5

    .line 269
    :cond_9
    return-void
.end method

.method public static e(II)Landroid/graphics/Bitmap$CompressFormat;
    .locals 1

    .line 1
    const/4 v0, -0x1

    .line 2
    if-eq p0, v0, :cond_4

    .line 3
    .line 4
    if-eqz p0, :cond_3

    .line 5
    .line 6
    const/4 v0, 0x2

    .line 7
    if-eq p0, v0, :cond_0

    .line 8
    .line 9
    sget-object p0, Landroid/graphics/Bitmap$CompressFormat;->PNG:Landroid/graphics/Bitmap$CompressFormat;

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 13
    .line 14
    const/16 v0, 0x1e

    .line 15
    .line 16
    if-lt p0, v0, :cond_2

    .line 17
    .line 18
    const/16 p0, 0x64

    .line 19
    .line 20
    if-lt p1, p0, :cond_1

    .line 21
    .line 22
    invoke-static {}, Lpn2;->e()Landroid/graphics/Bitmap$CompressFormat;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    return-object p0

    .line 27
    :cond_1
    invoke-static {}, Lx0;->g()Landroid/graphics/Bitmap$CompressFormat;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    :cond_2
    sget-object p0, Landroid/graphics/Bitmap$CompressFormat;->WEBP:Landroid/graphics/Bitmap$CompressFormat;

    .line 33
    .line 34
    return-object p0

    .line 35
    :cond_3
    sget-object p0, Landroid/graphics/Bitmap$CompressFormat;->JPEG:Landroid/graphics/Bitmap$CompressFormat;

    .line 36
    .line 37
    return-object p0

    .line 38
    :cond_4
    const-string p0, "RAW captures are not compressed"

    .line 39
    .line 40
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    const/4 p0, 0x0

    .line 44
    return-object p0
.end method

.method public static f(Landroid/view/View;Landroid/view/View;)Landroid/graphics/Matrix;
    .locals 6

    .line 1
    new-instance v0, Landroid/graphics/Matrix;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/graphics/Matrix;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-static {p0, p1}, Ls73;->s(Landroid/view/View;Landroid/view/View;)Ljava/util/ArrayList;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    add-int/lit8 v1, v1, -0x1

    .line 15
    .line 16
    :goto_0
    if-ltz v1, :cond_3

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    check-cast v2, Landroid/view/View;

    .line 23
    .line 24
    invoke-virtual {v2}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 25
    .line 26
    .line 27
    move-result-object v3

    .line 28
    instance-of v4, v3, Landroid/view/View;

    .line 29
    .line 30
    if-eqz v4, :cond_0

    .line 31
    .line 32
    check-cast v3, Landroid/view/View;

    .line 33
    .line 34
    goto :goto_1

    .line 35
    :cond_0
    const/4 v3, 0x0

    .line 36
    :goto_1
    if-eqz v3, :cond_1

    .line 37
    .line 38
    if-eq v3, p1, :cond_1

    .line 39
    .line 40
    invoke-virtual {v3}, Landroid/view/View;->getScrollX()I

    .line 41
    .line 42
    .line 43
    move-result v4

    .line 44
    invoke-virtual {v3}, Landroid/view/View;->getScrollY()I

    .line 45
    .line 46
    .line 47
    move-result v3

    .line 48
    goto :goto_2

    .line 49
    :cond_1
    const/4 v4, 0x0

    .line 50
    move v3, v4

    .line 51
    :goto_2
    invoke-virtual {v2}, Landroid/view/View;->getLeft()I

    .line 52
    .line 53
    .line 54
    move-result v5

    .line 55
    sub-int/2addr v5, v4

    .line 56
    int-to-float v4, v5

    .line 57
    invoke-virtual {v2}, Landroid/view/View;->getTop()I

    .line 58
    .line 59
    .line 60
    move-result v5

    .line 61
    sub-int/2addr v5, v3

    .line 62
    int-to-float v3, v5

    .line 63
    invoke-virtual {v0, v4, v3}, Landroid/graphics/Matrix;->preTranslate(FF)Z

    .line 64
    .line 65
    .line 66
    invoke-virtual {v2}, Landroid/view/View;->getMatrix()Landroid/graphics/Matrix;

    .line 67
    .line 68
    .line 69
    move-result-object v3

    .line 70
    invoke-virtual {v3}, Landroid/graphics/Matrix;->isIdentity()Z

    .line 71
    .line 72
    .line 73
    move-result v3

    .line 74
    if-nez v3, :cond_2

    .line 75
    .line 76
    invoke-virtual {v2}, Landroid/view/View;->getMatrix()Landroid/graphics/Matrix;

    .line 77
    .line 78
    .line 79
    move-result-object v2

    .line 80
    invoke-virtual {v0, v2}, Landroid/graphics/Matrix;->preConcat(Landroid/graphics/Matrix;)Z

    .line 81
    .line 82
    .line 83
    :cond_2
    add-int/lit8 v1, v1, -0x1

    .line 84
    .line 85
    goto :goto_0

    .line 86
    :cond_3
    return-object v0
.end method

.method public static g(Landroid/graphics/Canvas;Ljava/util/List;)V
    .locals 8

    .line 1
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_3

    .line 6
    .line 7
    new-instance v6, Landroid/graphics/Paint;

    .line 8
    .line 9
    invoke-direct {v6}, Landroid/graphics/Paint;-><init>()V

    .line 10
    .line 11
    .line 12
    sget-object v0, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 13
    .line 14
    invoke-virtual {v6, v0}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 15
    .line 16
    .line 17
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    if-eqz v0, :cond_3

    .line 26
    .line 27
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    check-cast v0, Lq73;

    .line 32
    .line 33
    iget-object v1, v0, Lq73;->e:Landroid/graphics/RectF;

    .line 34
    .line 35
    if-eqz v1, :cond_1

    .line 36
    .line 37
    invoke-virtual {v1}, Landroid/graphics/RectF;->isEmpty()Z

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-nez v1, :cond_0

    .line 42
    .line 43
    :cond_1
    invoke-virtual {p0}, Landroid/graphics/Canvas;->save()I

    .line 44
    .line 45
    .line 46
    move-result v7

    .line 47
    :try_start_0
    iget-object v1, v0, Lq73;->e:Landroid/graphics/RectF;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 48
    .line 49
    if-eqz v1, :cond_2

    .line 50
    .line 51
    :try_start_1
    invoke-virtual {p0, v1}, Landroid/graphics/Canvas;->clipRect(Landroid/graphics/RectF;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 52
    .line 53
    .line 54
    goto :goto_1

    .line 55
    :catchall_0
    move-exception v0

    .line 56
    move-object p1, v0

    .line 57
    move-object v1, p0

    .line 58
    goto :goto_3

    .line 59
    :cond_2
    :goto_1
    :try_start_2
    iget-object v1, v0, Lq73;->b:Landroid/graphics/Matrix;

    .line 60
    .line 61
    invoke-virtual {p0, v1}, Landroid/graphics/Canvas;->concat(Landroid/graphics/Matrix;)V

    .line 62
    .line 63
    .line 64
    iget v1, v0, Lq73;->a:I

    .line 65
    .line 66
    invoke-virtual {v6, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 67
    .line 68
    .line 69
    iget v1, v0, Lq73;->c:I

    .line 70
    .line 71
    int-to-float v4, v1

    .line 72
    iget v0, v0, Lq73;->d:I
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 73
    .line 74
    int-to-float v5, v0

    .line 75
    const/4 v2, 0x0

    .line 76
    const/4 v3, 0x0

    .line 77
    move-object v1, p0

    .line 78
    :try_start_3
    invoke-virtual/range {v1 .. v6}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 79
    .line 80
    .line 81
    invoke-virtual {v1, v7}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 82
    .line 83
    .line 84
    move-object p0, v1

    .line 85
    goto :goto_0

    .line 86
    :catchall_1
    move-exception v0

    .line 87
    :goto_2
    move-object p1, v0

    .line 88
    goto :goto_3

    .line 89
    :catchall_2
    move-exception v0

    .line 90
    move-object v1, p0

    .line 91
    goto :goto_2

    .line 92
    :goto_3
    invoke-virtual {v1, v7}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 93
    .line 94
    .line 95
    throw p1

    .line 96
    :cond_3
    return-void
.end method

.method public static i(Landroid/widget/ScrollView;II)V
    .locals 3

    .line 1
    const/high16 v0, 0x40000000    # 2.0f

    .line 2
    .line 3
    invoke-static {p1, v0}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    invoke-static {p2, v0}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    invoke-virtual {p0, v1, v0}, Landroid/view/View;->measure(II)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0}, Landroid/view/View;->getLeft()I

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    invoke-virtual {p0}, Landroid/view/View;->getTop()I

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    invoke-virtual {p0}, Landroid/view/View;->getLeft()I

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    add-int/2addr v2, p1

    .line 27
    invoke-virtual {p0}, Landroid/view/View;->getTop()I

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    add-int/2addr p1, p2

    .line 32
    invoke-virtual {p0, v0, v1, v2, p1}, Landroid/view/View;->layout(IIII)V

    .line 33
    .line 34
    .line 35
    return-void
.end method

.method public static j(II)Landroid/graphics/Bitmap;
    .locals 4

    .line 1
    sget-object v0, Ls73;->o:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    sget-object v1, Ls73;->p:Ljava/util/Set;

    .line 5
    .line 6
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    :cond_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    if-eqz v2, :cond_1

    .line 15
    .line 16
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    check-cast v2, Landroid/graphics/Bitmap;

    .line 21
    .line 22
    invoke-virtual {v2}, Landroid/graphics/Bitmap;->getWidth()I

    .line 23
    .line 24
    .line 25
    move-result v3

    .line 26
    if-ne v3, p0, :cond_0

    .line 27
    .line 28
    invoke-virtual {v2}, Landroid/graphics/Bitmap;->getHeight()I

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    if-ne v3, p1, :cond_0

    .line 33
    .line 34
    sget-object p0, Ls73;->p:Ljava/util/Set;

    .line 35
    .line 36
    invoke-interface {p0, v2}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    const/4 p0, 0x0

    .line 40
    invoke-virtual {v2, p0}, Landroid/graphics/Bitmap;->eraseColor(I)V

    .line 41
    .line 42
    .line 43
    monitor-exit v0

    .line 44
    return-object v2

    .line 45
    :cond_1
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 46
    sget-object v0, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 47
    .line 48
    invoke-static {p0, p1, v0}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0

    .line 53
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 54
    throw p0

    .line 55
    :catchall_0
    move-exception p0

    .line 56
    goto :goto_0
.end method

.method public static k(II)Landroid/graphics/Bitmap;
    .locals 4

    .line 1
    sget-object v0, Ls73;->o:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    sget-object v1, Ls73;->p:Ljava/util/Set;

    .line 5
    .line 6
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    :cond_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    if-eqz v2, :cond_1

    .line 15
    .line 16
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    check-cast v2, Landroid/graphics/Bitmap;

    .line 21
    .line 22
    invoke-virtual {v2}, Landroid/graphics/Bitmap;->getWidth()I

    .line 23
    .line 24
    .line 25
    move-result v3

    .line 26
    if-ne v3, p0, :cond_0

    .line 27
    .line 28
    invoke-virtual {v2}, Landroid/graphics/Bitmap;->getHeight()I

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    if-ne v3, p1, :cond_0

    .line 33
    .line 34
    sget-object p0, Ls73;->p:Ljava/util/Set;

    .line 35
    .line 36
    invoke-interface {p0, v2}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    const/4 p0, 0x0

    .line 40
    invoke-virtual {v2, p0}, Landroid/graphics/Bitmap;->eraseColor(I)V

    .line 41
    .line 42
    .line 43
    monitor-exit v0

    .line 44
    return-object v2

    .line 45
    :cond_1
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 46
    sget-object v0, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 47
    .line 48
    invoke-static {p0, p1, v0}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0

    .line 53
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 54
    throw p0

    .line 55
    :catchall_0
    move-exception p0

    .line 56
    goto :goto_0
.end method

.method public static l(Landroid/view/View;Ljava/util/ArrayList;)V
    .locals 3

    .line 1
    instance-of v0, p0, Landroid/view/ViewGroup;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    move-object v0, p0

    .line 6
    check-cast v0, Landroid/view/ViewGroup;

    .line 7
    .line 8
    invoke-virtual {p0}, Landroid/view/View;->getAlpha()F

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    const/4 v2, 0x0

    .line 13
    cmpl-float v2, v1, v2

    .line 14
    .line 15
    if-lez v2, :cond_0

    .line 16
    .line 17
    const/high16 v2, 0x3f800000    # 1.0f

    .line 18
    .line 19
    cmpg-float v1, v1, v2

    .line 20
    .line 21
    if-gez v1, :cond_0

    .line 22
    .line 23
    invoke-virtual {v0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 24
    .line 25
    .line 26
    move-result v1

    .line 27
    const/4 v2, 0x1

    .line 28
    if-le v1, v2, :cond_0

    .line 29
    .line 30
    invoke-virtual {p0}, Landroid/view/View;->hasOverlappingRendering()Z

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    if-eqz v1, :cond_0

    .line 35
    .line 36
    invoke-virtual {p0}, Landroid/view/View;->getLayerType()I

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    if-nez v1, :cond_0

    .line 41
    .line 42
    invoke-virtual {p1, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    const/4 v1, 0x0

    .line 46
    invoke-virtual {p0, v2, v1}, Landroid/view/View;->setLayerType(ILandroid/graphics/Paint;)V

    .line 47
    .line 48
    .line 49
    :cond_0
    const/4 p0, 0x0

    .line 50
    :goto_0
    invoke-virtual {v0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-ge p0, v1, :cond_1

    .line 55
    .line 56
    invoke-virtual {v0, p0}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    invoke-static {v1, p1}, Ls73;->l(Landroid/view/View;Ljava/util/ArrayList;)V

    .line 61
    .line 62
    .line 63
    add-int/lit8 p0, p0, 0x1

    .line 64
    .line 65
    goto :goto_0

    .line 66
    :cond_1
    return-void
.end method

.method public static m(Landroid/graphics/Bitmap;)V
    .locals 2

    .line 1
    sget-object v0, Ls73;->o:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    sget-object v1, Ls73;->p:Ljava/util/Set;

    .line 5
    .line 6
    invoke-interface {v1, p0}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    monitor-exit v0

    .line 10
    return-void

    .line 11
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 12
    throw p0

    .line 13
    :catchall_0
    move-exception p0

    .line 14
    goto :goto_0
.end method

.method public static o(Lp73;Ljava/util/concurrent/atomic/AtomicBoolean;)V
    .locals 17

    .line 1
    move-object/from16 v6, p1

    .line 2
    .line 3
    const-string v7, "Timed out waiting for UI thread after 5s"

    .line 4
    .line 5
    new-instance v4, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 6
    .line 7
    const/4 v8, 0x0

    .line 8
    invoke-direct {v4, v8}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 9
    .line 10
    .line 11
    invoke-static {}, Landroid/os/Looper;->myLooper()Landroid/os/Looper;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    const/4 v9, 0x1

    .line 20
    if-ne v0, v1, :cond_0

    .line 21
    .line 22
    move-object/from16 v3, p0

    .line 23
    .line 24
    :try_start_0
    invoke-interface {v3, v4}, Lp73;->a(Ljava/util/concurrent/atomic/AtomicBoolean;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 25
    .line 26
    .line 27
    invoke-virtual {v6, v9}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 28
    .line 29
    .line 30
    return-void

    .line 31
    :catchall_0
    move-exception v0

    .line 32
    invoke-virtual {v6, v9}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 33
    .line 34
    .line 35
    throw v0

    .line 36
    :cond_0
    move-object/from16 v3, p0

    .line 37
    .line 38
    new-instance v1, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 39
    .line 40
    invoke-direct {v1, v8}, Ljava/util/concurrent/atomic/AtomicInteger;-><init>(I)V

    .line 41
    .line 42
    .line 43
    new-instance v5, Ljava/util/concurrent/atomic/AtomicReference;

    .line 44
    .line 45
    invoke-direct {v5}, Ljava/util/concurrent/atomic/AtomicReference;-><init>()V

    .line 46
    .line 47
    .line 48
    new-instance v10, Landroid/os/Handler;

    .line 49
    .line 50
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    invoke-direct {v10, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 55
    .line 56
    .line 57
    new-instance v2, Ljava/util/concurrent/CountDownLatch;

    .line 58
    .line 59
    invoke-direct {v2, v9}, Ljava/util/concurrent/CountDownLatch;-><init>(I)V

    .line 60
    .line 61
    .line 62
    new-instance v0, Lm73;

    .line 63
    .line 64
    invoke-direct/range {v0 .. v6}, Lm73;-><init>(Ljava/util/concurrent/atomic/AtomicInteger;Ljava/util/concurrent/CountDownLatch;Lp73;Ljava/util/concurrent/atomic/AtomicBoolean;Ljava/util/concurrent/atomic/AtomicReference;Ljava/util/concurrent/atomic/AtomicBoolean;)V

    .line 65
    .line 66
    .line 67
    invoke-virtual {v10, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 68
    .line 69
    .line 70
    move-result v3

    .line 71
    if-eqz v3, :cond_9

    .line 72
    .line 73
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 74
    .line 75
    .line 76
    move-result-wide v11

    .line 77
    const-wide v13, 0x12a05f200L

    .line 78
    .line 79
    .line 80
    .line 81
    .line 82
    add-long/2addr v11, v13

    .line 83
    move v3, v8

    .line 84
    :cond_1
    :goto_0
    :try_start_1
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 85
    .line 86
    .line 87
    move-result-wide v13

    .line 88
    sub-long v13, v11, v13

    .line 89
    .line 90
    const-wide/16 v15, 0x0

    .line 91
    .line 92
    cmp-long v15, v13, v15

    .line 93
    .line 94
    if-gtz v15, :cond_3

    .line 95
    .line 96
    invoke-virtual {v4, v9}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 97
    .line 98
    .line 99
    invoke-virtual {v10, v0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 100
    .line 101
    .line 102
    const/4 v0, 0x2

    .line 103
    invoke-virtual {v1, v8, v0}, Ljava/util/concurrent/atomic/AtomicInteger;->compareAndSet(II)Z

    .line 104
    .line 105
    .line 106
    move-result v0

    .line 107
    if-eqz v0, :cond_2

    .line 108
    .line 109
    invoke-virtual {v6, v9}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 110
    .line 111
    .line 112
    :cond_2
    const-string v0, "s73"

    .line 113
    .line 114
    invoke-static {v0, v7}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 115
    .line 116
    .line 117
    new-instance v0, Lqh;

    .line 118
    .line 119
    invoke-direct {v0, v7}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 120
    .line 121
    .line 122
    throw v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 123
    :cond_3
    :try_start_2
    sget-object v15, Ljava/util/concurrent/TimeUnit;->NANOSECONDS:Ljava/util/concurrent/TimeUnit;

    .line 124
    .line 125
    invoke-virtual {v2, v13, v14, v15}, Ljava/util/concurrent/CountDownLatch;->await(JLjava/util/concurrent/TimeUnit;)Z

    .line 126
    .line 127
    .line 128
    move-result v13

    .line 129
    if-eqz v13, :cond_1

    .line 130
    .line 131
    invoke-virtual {v5}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 132
    .line 133
    .line 134
    move-result-object v13

    .line 135
    check-cast v13, Ljava/lang/Throwable;

    .line 136
    .line 137
    if-eqz v13, :cond_6

    .line 138
    .line 139
    instance-of v14, v13, Ljava/lang/RuntimeException;

    .line 140
    .line 141
    if-nez v14, :cond_5

    .line 142
    .line 143
    instance-of v14, v13, Ljava/lang/Error;

    .line 144
    .line 145
    if-eqz v14, :cond_4

    .line 146
    .line 147
    check-cast v13, Ljava/lang/Error;

    .line 148
    .line 149
    throw v13

    .line 150
    :cond_4
    new-instance v14, Ljava/lang/RuntimeException;

    .line 151
    .line 152
    invoke-direct {v14, v13}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/Throwable;)V

    .line 153
    .line 154
    .line 155
    throw v14

    .line 156
    :cond_5
    check-cast v13, Ljava/lang/RuntimeException;

    .line 157
    .line 158
    throw v13
    :try_end_2
    .catch Ljava/lang/InterruptedException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 159
    :cond_6
    if-eqz v3, :cond_7

    .line 160
    .line 161
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 162
    .line 163
    .line 164
    move-result-object v0

    .line 165
    invoke-virtual {v0}, Ljava/lang/Thread;->interrupt()V

    .line 166
    .line 167
    .line 168
    :cond_7
    return-void

    .line 169
    :catch_0
    move v3, v9

    .line 170
    goto :goto_0

    .line 171
    :catchall_1
    move-exception v0

    .line 172
    if-eqz v3, :cond_8

    .line 173
    .line 174
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 175
    .line 176
    .line 177
    move-result-object v1

    .line 178
    invoke-virtual {v1}, Ljava/lang/Thread;->interrupt()V

    .line 179
    .line 180
    .line 181
    :cond_8
    throw v0

    .line 182
    :cond_9
    invoke-virtual {v6, v9}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 183
    .line 184
    .line 185
    const-string v0, "Failed to post task to UI thread (looper exiting?)"

    .line 186
    .line 187
    invoke-static {v0}, Lp42;->m(Ljava/lang/String;)V

    .line 188
    .line 189
    .line 190
    return-void
.end method

.method public static s(Landroid/view/View;Landroid/view/View;)Ljava/util/ArrayList;
    .locals 2

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    if-eq p0, p1, :cond_1

    .line 7
    .line 8
    :goto_0
    if-eqz p0, :cond_1

    .line 9
    .line 10
    if-eq p0, p1, :cond_1

    .line 11
    .line 12
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 13
    .line 14
    .line 15
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    instance-of v1, p0, Landroid/view/View;

    .line 20
    .line 21
    if-eqz v1, :cond_0

    .line 22
    .line 23
    check-cast p0, Landroid/view/View;

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    const/4 p0, 0x0

    .line 27
    goto :goto_0

    .line 28
    :cond_1
    return-object v0
.end method


# virtual methods
.method public final b(Landroid/view/View;Ljava/io/OutputStream;)Landroid/graphics/Point;
    .locals 29

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p1

    .line 4
    .line 5
    move-object/from16 v10, p2

    .line 6
    .line 7
    const-string v11, "Failed to encode snapshot bitmap"

    .line 8
    .line 9
    iget-wide v12, v1, Ls73;->d:D

    .line 10
    .line 11
    iget v3, v1, Ls73;->c:I

    .line 12
    .line 13
    iget-boolean v4, v1, Ls73;->k:Z

    .line 14
    .line 15
    iget-object v5, v1, Ls73;->e:Ljava/lang/Integer;

    .line 16
    .line 17
    iget-object v6, v1, Ls73;->f:Ljava/lang/Integer;

    .line 18
    .line 19
    const/4 v7, 0x0

    .line 20
    iget v0, v1, Ls73;->a:I

    .line 21
    .line 22
    const-wide/high16 v16, 0x4059000000000000L    # 100.0

    .line 23
    .line 24
    const/4 v14, -0x1

    .line 25
    if-ne v0, v14, :cond_f

    .line 26
    .line 27
    if-nez v4, :cond_f

    .line 28
    .line 29
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 30
    .line 31
    const/16 v15, 0x1a

    .line 32
    .line 33
    if-lt v0, v15, :cond_f

    .line 34
    .line 35
    new-instance v15, Ljava/util/ArrayList;

    .line 36
    .line 37
    invoke-direct {v15}, Ljava/util/ArrayList;-><init>()V

    .line 38
    .line 39
    .line 40
    const-string v8, "s73"

    .line 41
    .line 42
    iget-object v0, v1, Ls73;->l:Landroid/app/Activity;

    .line 43
    .line 44
    if-eqz v0, :cond_0

    .line 45
    .line 46
    :try_start_0
    invoke-virtual {v0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 47
    .line 48
    .line 49
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_8

    .line 50
    if-nez v0, :cond_1

    .line 51
    .line 52
    :cond_0
    move/from16 v26, v4

    .line 53
    .line 54
    move-object/from16 v20, v5

    .line 55
    .line 56
    move-object/from16 v22, v6

    .line 57
    .line 58
    :goto_0
    const/4 v1, 0x0

    .line 59
    const/4 v2, 0x0

    .line 60
    goto/16 :goto_b

    .line 61
    .line 62
    :cond_1
    new-instance v9, Ljava/util/concurrent/atomic/AtomicReference;

    .line 63
    .line 64
    invoke-direct {v9}, Ljava/util/concurrent/atomic/AtomicReference;-><init>()V

    .line 65
    .line 66
    .line 67
    new-instance v14, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 68
    .line 69
    invoke-direct {v14, v7}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 70
    .line 71
    .line 72
    :try_start_1
    new-instance v7, Lhi2;

    .line 73
    .line 74
    const/16 v1, 0xa

    .line 75
    .line 76
    invoke-direct {v7, v2, v15, v9, v1}, Lhi2;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 77
    .line 78
    .line 79
    invoke-static {v7, v14}, Ls73;->o(Lp73;Ljava/util/concurrent/atomic/AtomicBoolean;)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {v9}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object v1

    .line 86
    check-cast v1, Landroid/graphics/Rect;

    .line 87
    .line 88
    if-eqz v1, :cond_7

    .line 89
    .line 90
    invoke-virtual {v1}, Landroid/graphics/Rect;->isEmpty()Z

    .line 91
    .line 92
    .line 93
    move-result v7
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_7

    .line 94
    if-nez v7, :cond_7

    .line 95
    .line 96
    :try_start_2
    invoke-virtual {v1}, Landroid/graphics/Rect;->width()I

    .line 97
    .line 98
    .line 99
    move-result v7

    .line 100
    invoke-virtual {v1}, Landroid/graphics/Rect;->height()I

    .line 101
    .line 102
    .line 103
    move-result v9

    .line 104
    invoke-static {v7, v9}, Ls73;->j(II)Landroid/graphics/Bitmap;

    .line 105
    .line 106
    .line 107
    move-result-object v7
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_5

    .line 108
    new-instance v9, Ljava/util/concurrent/atomic/AtomicReference;

    .line 109
    .line 110
    invoke-direct {v9, v7}, Ljava/util/concurrent/atomic/AtomicReference;-><init>(Ljava/lang/Object;)V

    .line 111
    .line 112
    .line 113
    new-instance v14, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 114
    .line 115
    const/4 v2, 0x0

    .line 116
    invoke-direct {v14, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 117
    .line 118
    .line 119
    new-instance v2, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 120
    .line 121
    move/from16 v26, v4

    .line 122
    .line 123
    const/4 v4, -0x1

    .line 124
    invoke-direct {v2, v4}, Ljava/util/concurrent/atomic/AtomicInteger;-><init>(I)V

    .line 125
    .line 126
    .line 127
    new-instance v4, Ljava/util/concurrent/CountDownLatch;

    .line 128
    .line 129
    move-object/from16 v21, v2

    .line 130
    .line 131
    const/4 v2, 0x1

    .line 132
    invoke-direct {v4, v2}, Ljava/util/concurrent/CountDownLatch;-><init>(I)V

    .line 133
    .line 134
    .line 135
    :try_start_3
    new-instance v20, Lo73;

    .line 136
    .line 137
    const/16 v25, 0x0

    .line 138
    .line 139
    move-object/from16 v22, v4

    .line 140
    .line 141
    move-object/from16 v24, v9

    .line 142
    .line 143
    move-object/from16 v23, v14

    .line 144
    .line 145
    invoke-direct/range {v20 .. v25}, Lo73;-><init>(Ljava/util/concurrent/atomic/AtomicInteger;Ljava/util/concurrent/CountDownLatch;Ljava/util/concurrent/atomic/AtomicBoolean;Ljava/util/concurrent/atomic/AtomicReference;B)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_4

    .line 146
    .line 147
    .line 148
    move-object/from16 v14, v20

    .line 149
    .line 150
    move-object/from16 v9, v22

    .line 151
    .line 152
    move-object/from16 v4, v23

    .line 153
    .line 154
    move-object/from16 v2, v24

    .line 155
    .line 156
    move-object/from16 v20, v5

    .line 157
    .line 158
    :try_start_4
    new-instance v5, Landroid/os/Handler;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_3

    .line 159
    .line 160
    move-object/from16 v22, v6

    .line 161
    .line 162
    :try_start_5
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 163
    .line 164
    .line 165
    move-result-object v6

    .line 166
    invoke-direct {v5, v6}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 167
    .line 168
    .line 169
    invoke-static {v0, v1, v7, v14, v5}, Lzv2;->k(Landroid/view/Window;Landroid/graphics/Rect;Landroid/graphics/Bitmap;Lo73;Landroid/os/Handler;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 170
    .line 171
    .line 172
    :try_start_6
    sget-object v0, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;
    :try_end_6
    .catch Ljava/lang/InterruptedException; {:try_start_6 .. :try_end_6} :catch_1
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 173
    .line 174
    const-wide/16 v23, 0x0

    .line 175
    .line 176
    const-wide/16 v5, 0x2

    .line 177
    .line 178
    :try_start_7
    invoke-virtual {v9, v5, v6, v0}, Ljava/util/concurrent/CountDownLatch;->await(JLjava/util/concurrent/TimeUnit;)Z

    .line 179
    .line 180
    .line 181
    move-result v0

    .line 182
    if-eqz v0, :cond_3

    .line 183
    .line 184
    invoke-virtual/range {v21 .. v21}, Ljava/util/concurrent/atomic/AtomicInteger;->get()I

    .line 185
    .line 186
    .line 187
    move-result v0

    .line 188
    if-nez v0, :cond_3

    .line 189
    .line 190
    const/4 v1, 0x0

    .line 191
    invoke-virtual {v2, v1}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 192
    .line 193
    .line 194
    move-result-object v0

    .line 195
    check-cast v0, Landroid/graphics/Bitmap;
    :try_end_7
    .catch Ljava/lang/InterruptedException; {:try_start_7 .. :try_end_7} :catch_0
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 196
    .line 197
    const/4 v5, 0x1

    .line 198
    invoke-virtual {v4, v5}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 199
    .line 200
    .line 201
    invoke-virtual {v9}, Ljava/util/concurrent/CountDownLatch;->getCount()J

    .line 202
    .line 203
    .line 204
    move-result-wide v4

    .line 205
    cmp-long v4, v4, v23

    .line 206
    .line 207
    if-nez v4, :cond_2

    .line 208
    .line 209
    invoke-virtual {v2, v1}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 210
    .line 211
    .line 212
    move-result-object v2

    .line 213
    check-cast v2, Landroid/graphics/Bitmap;

    .line 214
    .line 215
    if-eqz v2, :cond_2

    .line 216
    .line 217
    invoke-static {v2}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 218
    .line 219
    .line 220
    :cond_2
    move-object v2, v0

    .line 221
    const/4 v1, 0x0

    .line 222
    goto/16 :goto_b

    .line 223
    .line 224
    :cond_3
    const/4 v5, 0x1

    .line 225
    invoke-virtual {v4, v5}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 226
    .line 227
    .line 228
    invoke-virtual {v9}, Ljava/util/concurrent/CountDownLatch;->getCount()J

    .line 229
    .line 230
    .line 231
    move-result-wide v0

    .line 232
    cmp-long v0, v0, v23

    .line 233
    .line 234
    if-nez v0, :cond_4

    .line 235
    .line 236
    const/4 v1, 0x0

    .line 237
    invoke-virtual {v2, v1}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 238
    .line 239
    .line 240
    move-result-object v0

    .line 241
    check-cast v0, Landroid/graphics/Bitmap;

    .line 242
    .line 243
    if-eqz v0, :cond_4

    .line 244
    .line 245
    goto :goto_3

    .line 246
    :catch_0
    move-exception v0

    .line 247
    goto :goto_2

    .line 248
    :catchall_0
    move-exception v0

    .line 249
    const-wide/16 v23, 0x0

    .line 250
    .line 251
    :goto_1
    const/4 v5, 0x1

    .line 252
    goto :goto_5

    .line 253
    :catch_1
    move-exception v0

    .line 254
    const-wide/16 v23, 0x0

    .line 255
    .line 256
    :goto_2
    :try_start_8
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 257
    .line 258
    .line 259
    move-result-object v1

    .line 260
    invoke-virtual {v1}, Ljava/lang/Thread;->interrupt()V

    .line 261
    .line 262
    .line 263
    const-string v1, "PixelCopy captureScreen: interrupted, falling back to view.draw"

    .line 264
    .line 265
    invoke-static {v8, v1, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_1

    .line 266
    .line 267
    .line 268
    const/4 v5, 0x1

    .line 269
    invoke-virtual {v4, v5}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 270
    .line 271
    .line 272
    invoke-virtual {v9}, Ljava/util/concurrent/CountDownLatch;->getCount()J

    .line 273
    .line 274
    .line 275
    move-result-wide v0

    .line 276
    cmp-long v0, v0, v23

    .line 277
    .line 278
    if-nez v0, :cond_4

    .line 279
    .line 280
    const/4 v1, 0x0

    .line 281
    invoke-virtual {v2, v1}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 282
    .line 283
    .line 284
    move-result-object v0

    .line 285
    check-cast v0, Landroid/graphics/Bitmap;

    .line 286
    .line 287
    if-eqz v0, :cond_4

    .line 288
    .line 289
    :goto_3
    invoke-static {v0}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 290
    .line 291
    .line 292
    :cond_4
    invoke-virtual {v15}, Ljava/util/ArrayList;->clear()V

    .line 293
    .line 294
    .line 295
    new-instance v0, Ljava/lang/StringBuilder;

    .line 296
    .line 297
    const-string v1, "PixelCopy captureScreen: copy "

    .line 298
    .line 299
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 300
    .line 301
    .line 302
    invoke-virtual {v9}, Ljava/util/concurrent/CountDownLatch;->getCount()J

    .line 303
    .line 304
    .line 305
    move-result-wide v1

    .line 306
    cmp-long v1, v1, v23

    .line 307
    .line 308
    if-nez v1, :cond_5

    .line 309
    .line 310
    new-instance v1, Ljava/lang/StringBuilder;

    .line 311
    .line 312
    const-string v2, "failed ("

    .line 313
    .line 314
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 315
    .line 316
    .line 317
    invoke-virtual/range {v21 .. v21}, Ljava/util/concurrent/atomic/AtomicInteger;->get()I

    .line 318
    .line 319
    .line 320
    move-result v2

    .line 321
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 322
    .line 323
    .line 324
    const-string v2, ")"

    .line 325
    .line 326
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 327
    .line 328
    .line 329
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 330
    .line 331
    .line 332
    move-result-object v1

    .line 333
    goto :goto_4

    .line 334
    :cond_5
    const-string v1, "timed out"

    .line 335
    .line 336
    :goto_4
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 337
    .line 338
    .line 339
    const-string v1, ", falling back to view.draw"

    .line 340
    .line 341
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 342
    .line 343
    .line 344
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 345
    .line 346
    .line 347
    move-result-object v0

    .line 348
    invoke-static {v8, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 349
    .line 350
    .line 351
    goto/16 :goto_0

    .line 352
    .line 353
    :catchall_1
    move-exception v0

    .line 354
    goto :goto_1

    .line 355
    :goto_5
    invoke-virtual {v4, v5}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 356
    .line 357
    .line 358
    invoke-virtual {v9}, Ljava/util/concurrent/CountDownLatch;->getCount()J

    .line 359
    .line 360
    .line 361
    move-result-wide v3

    .line 362
    cmp-long v1, v3, v23

    .line 363
    .line 364
    if-nez v1, :cond_6

    .line 365
    .line 366
    const/4 v1, 0x0

    .line 367
    invoke-virtual {v2, v1}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 368
    .line 369
    .line 370
    move-result-object v1

    .line 371
    check-cast v1, Landroid/graphics/Bitmap;

    .line 372
    .line 373
    if-eqz v1, :cond_6

    .line 374
    .line 375
    invoke-static {v1}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 376
    .line 377
    .line 378
    :cond_6
    throw v0

    .line 379
    :catchall_2
    move-exception v0

    .line 380
    :goto_6
    const/4 v1, 0x0

    .line 381
    goto :goto_8

    .line 382
    :catchall_3
    move-exception v0

    .line 383
    :goto_7
    move-object/from16 v22, v6

    .line 384
    .line 385
    goto :goto_6

    .line 386
    :catchall_4
    move-exception v0

    .line 387
    move-object/from16 v20, v5

    .line 388
    .line 389
    goto :goto_7

    .line 390
    :goto_8
    invoke-virtual {v15}, Ljava/util/ArrayList;->clear()V

    .line 391
    .line 392
    .line 393
    invoke-static {v7}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 394
    .line 395
    .line 396
    const-string v2, "PixelCopy captureScreen: request failed, falling back to view.draw"

    .line 397
    .line 398
    invoke-static {v8, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 399
    .line 400
    .line 401
    :goto_9
    move-object v2, v1

    .line 402
    goto :goto_b

    .line 403
    :catchall_5
    move-exception v0

    .line 404
    move/from16 v26, v4

    .line 405
    .line 406
    move-object/from16 v20, v5

    .line 407
    .line 408
    move-object/from16 v22, v6

    .line 409
    .line 410
    const/4 v1, 0x0

    .line 411
    invoke-virtual {v15}, Ljava/util/ArrayList;->clear()V

    .line 412
    .line 413
    .line 414
    const-string v2, "PixelCopy captureScreen: no bitmap, falling back to view.draw"

    .line 415
    .line 416
    invoke-static {v8, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 417
    .line 418
    .line 419
    goto :goto_9

    .line 420
    :cond_7
    move/from16 v26, v4

    .line 421
    .line 422
    move-object/from16 v20, v5

    .line 423
    .line 424
    move-object/from16 v22, v6

    .line 425
    .line 426
    const/4 v1, 0x0

    .line 427
    :try_start_9
    invoke-virtual {v15}, Ljava/util/ArrayList;->clear()V
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_6

    .line 428
    .line 429
    .line 430
    goto :goto_9

    .line 431
    :catchall_6
    move-exception v0

    .line 432
    goto :goto_a

    .line 433
    :catchall_7
    move-exception v0

    .line 434
    move/from16 v26, v4

    .line 435
    .line 436
    move-object/from16 v20, v5

    .line 437
    .line 438
    move-object/from16 v22, v6

    .line 439
    .line 440
    const/4 v1, 0x0

    .line 441
    :goto_a
    invoke-virtual {v15}, Ljava/util/ArrayList;->clear()V

    .line 442
    .line 443
    .line 444
    const-string v2, "PixelCopy captureScreen: no content rect, falling back to view.draw"

    .line 445
    .line 446
    invoke-static {v8, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 447
    .line 448
    .line 449
    goto :goto_9

    .line 450
    :catchall_8
    move-exception v0

    .line 451
    move/from16 v26, v4

    .line 452
    .line 453
    move-object/from16 v20, v5

    .line 454
    .line 455
    move-object/from16 v22, v6

    .line 456
    .line 457
    const/4 v1, 0x0

    .line 458
    const-string v2, "PixelCopy captureScreen: no window, falling back to view.draw"

    .line 459
    .line 460
    invoke-static {v8, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 461
    .line 462
    .line 463
    goto :goto_9

    .line 464
    :goto_b
    if-eqz v2, :cond_10

    .line 465
    .line 466
    new-instance v0, Landroid/graphics/Point;

    .line 467
    .line 468
    invoke-virtual {v2}, Landroid/graphics/Bitmap;->getWidth()I

    .line 469
    .line 470
    .line 471
    move-result v1

    .line 472
    invoke-virtual {v2}, Landroid/graphics/Bitmap;->getHeight()I

    .line 473
    .line 474
    .line 475
    move-result v4

    .line 476
    invoke-direct {v0, v1, v4}, Landroid/graphics/Point;-><init>(II)V

    .line 477
    .line 478
    .line 479
    :try_start_a
    invoke-virtual {v15}, Ljava/util/ArrayList;->isEmpty()Z

    .line 480
    .line 481
    .line 482
    move-result v1

    .line 483
    if-nez v1, :cond_8

    .line 484
    .line 485
    new-instance v1, Landroid/graphics/Canvas;

    .line 486
    .line 487
    invoke-direct {v1, v2}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 488
    .line 489
    .line 490
    invoke-static {v1, v15}, Ls73;->g(Landroid/graphics/Canvas;Ljava/util/List;)V

    .line 491
    .line 492
    .line 493
    :cond_8
    if-eqz v20, :cond_a

    .line 494
    .line 495
    if-eqz v22, :cond_a

    .line 496
    .line 497
    invoke-virtual/range {v20 .. v20}, Ljava/lang/Integer;->intValue()I

    .line 498
    .line 499
    .line 500
    move-result v1

    .line 501
    iget v4, v0, Landroid/graphics/Point;->x:I

    .line 502
    .line 503
    if-ne v1, v4, :cond_9

    .line 504
    .line 505
    invoke-virtual/range {v22 .. v22}, Ljava/lang/Integer;->intValue()I

    .line 506
    .line 507
    .line 508
    move-result v1

    .line 509
    iget v4, v0, Landroid/graphics/Point;->y:I

    .line 510
    .line 511
    if-eq v1, v4, :cond_a

    .line 512
    .line 513
    :cond_9
    invoke-virtual/range {v20 .. v20}, Ljava/lang/Integer;->intValue()I

    .line 514
    .line 515
    .line 516
    move-result v1

    .line 517
    invoke-virtual/range {v22 .. v22}, Ljava/lang/Integer;->intValue()I

    .line 518
    .line 519
    .line 520
    move-result v4

    .line 521
    const/4 v5, 0x1

    .line 522
    invoke-static {v2, v1, v4, v5}, Landroid/graphics/Bitmap;->createScaledBitmap(Landroid/graphics/Bitmap;IIZ)Landroid/graphics/Bitmap;

    .line 523
    .line 524
    .line 525
    move-result-object v1
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_a

    .line 526
    :try_start_b
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 527
    .line 528
    .line 529
    move-result v4

    .line 530
    iput v4, v0, Landroid/graphics/Point;->x:I

    .line 531
    .line 532
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 533
    .line 534
    .line 535
    move-result v4

    .line 536
    iput v4, v0, Landroid/graphics/Point;->y:I

    .line 537
    .line 538
    :goto_c
    const/4 v4, -0x1

    .line 539
    goto :goto_d

    .line 540
    :cond_a
    move-object v1, v2

    .line 541
    goto :goto_c

    .line 542
    :goto_d
    if-ne v4, v3, :cond_b

    .line 543
    .line 544
    instance-of v4, v10, Lr73;

    .line 545
    .line 546
    if-eqz v4, :cond_b

    .line 547
    .line 548
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getByteCount()I

    .line 549
    .line 550
    .line 551
    move-result v3

    .line 552
    move-object v4, v10

    .line 553
    check-cast v4, Lr73;

    .line 554
    .line 555
    invoke-virtual {v4, v3}, Lr73;->d(I)Ljava/nio/ByteBuffer;

    .line 556
    .line 557
    .line 558
    move-result-object v5

    .line 559
    invoke-virtual {v1, v5}, Landroid/graphics/Bitmap;->copyPixelsToBuffer(Ljava/nio/Buffer;)V

    .line 560
    .line 561
    .line 562
    invoke-virtual {v4, v3}, Lr73;->h(I)V

    .line 563
    .line 564
    .line 565
    goto :goto_e

    .line 566
    :cond_b
    mul-double v12, v12, v16

    .line 567
    .line 568
    double-to-int v4, v12

    .line 569
    invoke-static {v3, v4}, Ls73;->e(II)Landroid/graphics/Bitmap$CompressFormat;

    .line 570
    .line 571
    .line 572
    move-result-object v3

    .line 573
    invoke-virtual {v1, v3, v4, v10}, Landroid/graphics/Bitmap;->compress(Landroid/graphics/Bitmap$CompressFormat;ILjava/io/OutputStream;)Z

    .line 574
    .line 575
    .line 576
    move-result v3
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_9

    .line 577
    if-eqz v3, :cond_d

    .line 578
    .line 579
    :goto_e
    invoke-static {v2}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 580
    .line 581
    .line 582
    if-eq v1, v2, :cond_c

    .line 583
    .line 584
    invoke-static {v1}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 585
    .line 586
    .line 587
    :cond_c
    return-object v0

    .line 588
    :cond_d
    :try_start_c
    new-instance v0, Ljava/lang/RuntimeException;

    .line 589
    .line 590
    invoke-direct {v0, v11}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 591
    .line 592
    .line 593
    throw v0
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_9

    .line 594
    :catchall_9
    move-exception v0

    .line 595
    goto :goto_f

    .line 596
    :catchall_a
    move-exception v0

    .line 597
    move-object v1, v2

    .line 598
    :goto_f
    invoke-static {v2}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 599
    .line 600
    .line 601
    if-eq v1, v2, :cond_e

    .line 602
    .line 603
    invoke-static {v1}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 604
    .line 605
    .line 606
    :cond_e
    throw v0

    .line 607
    :cond_f
    move/from16 v26, v4

    .line 608
    .line 609
    move-object/from16 v20, v5

    .line 610
    .line 611
    move-object/from16 v22, v6

    .line 612
    .line 613
    const/4 v1, 0x0

    .line 614
    :cond_10
    new-instance v4, Ljava/util/concurrent/atomic/AtomicReference;

    .line 615
    .line 616
    invoke-direct {v4}, Ljava/util/concurrent/atomic/AtomicReference;-><init>()V

    .line 617
    .line 618
    .line 619
    new-instance v6, Ljava/util/concurrent/atomic/AtomicReference;

    .line 620
    .line 621
    invoke-direct {v6}, Ljava/util/concurrent/atomic/AtomicReference;-><init>()V

    .line 622
    .line 623
    .line 624
    move v2, v3

    .line 625
    new-instance v3, Ljava/util/concurrent/atomic/AtomicReference;

    .line 626
    .line 627
    invoke-direct {v3}, Ljava/util/concurrent/atomic/AtomicReference;-><init>()V

    .line 628
    .line 629
    .line 630
    new-instance v7, Ljava/util/concurrent/atomic/AtomicReference;

    .line 631
    .line 632
    sget-object v0, Ljava/util/Collections;->EMPTY_LIST:Ljava/util/List;

    .line 633
    .line 634
    invoke-direct {v7, v0}, Ljava/util/concurrent/atomic/AtomicReference;-><init>(Ljava/lang/Object;)V

    .line 635
    .line 636
    .line 637
    new-instance v8, Ljava/util/concurrent/atomic/AtomicReference;

    .line 638
    .line 639
    sget-object v14, Ljava/util/Collections;->EMPTY_SET:Ljava/util/Set;

    .line 640
    .line 641
    invoke-direct {v8, v14}, Ljava/util/concurrent/atomic/AtomicReference;-><init>(Ljava/lang/Object;)V

    .line 642
    .line 643
    .line 644
    new-instance v5, Ljava/util/concurrent/atomic/AtomicReference;

    .line 645
    .line 646
    invoke-direct {v5}, Ljava/util/concurrent/atomic/AtomicReference;-><init>()V

    .line 647
    .line 648
    .line 649
    new-instance v9, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 650
    .line 651
    const/4 v15, 0x0

    .line 652
    invoke-direct {v9, v15}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 653
    .line 654
    .line 655
    :try_start_d
    new-instance v0, Landroid/graphics/Paint;

    .line 656
    .line 657
    invoke-direct {v0}, Landroid/graphics/Paint;-><init>()V
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_14

    .line 658
    .line 659
    .line 660
    const/4 v1, 0x1

    .line 661
    :try_start_e
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setAntiAlias(Z)V

    .line 662
    .line 663
    .line 664
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setFilterBitmap(Z)V

    .line 665
    .line 666
    .line 667
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setDither(Z)V

    .line 668
    .line 669
    .line 670
    move-object/from16 v19, v0

    .line 671
    .line 672
    new-instance v0, Ln73;

    .line 673
    .line 674
    move-object/from16 v1, p0

    .line 675
    .line 676
    move/from16 v28, v2

    .line 677
    .line 678
    move-object/from16 v27, v19

    .line 679
    .line 680
    move-object/from16 v2, p1

    .line 681
    .line 682
    invoke-direct/range {v0 .. v9}, Ln73;-><init>(Ls73;Landroid/view/View;Ljava/util/concurrent/atomic/AtomicReference;Ljava/util/concurrent/atomic/AtomicReference;Ljava/util/concurrent/atomic/AtomicReference;Ljava/util/concurrent/atomic/AtomicReference;Ljava/util/concurrent/atomic/AtomicReference;Ljava/util/concurrent/atomic/AtomicReference;Ljava/util/concurrent/atomic/AtomicBoolean;)V

    .line 683
    .line 684
    .line 685
    invoke-static {v0, v9}, Ls73;->o(Lp73;Ljava/util/concurrent/atomic/AtomicBoolean;)V

    .line 686
    .line 687
    .line 688
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 689
    .line 690
    .line 691
    move-result-object v0

    .line 692
    move-object v1, v0

    .line 693
    check-cast v1, Landroid/graphics/Bitmap;
    :try_end_e
    .catchall {:try_start_e .. :try_end_e} :catchall_13

    .line 694
    .line 695
    :try_start_f
    invoke-virtual {v6}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 696
    .line 697
    .line 698
    move-result-object v0

    .line 699
    move-object v4, v0

    .line 700
    check-cast v4, Landroid/graphics/Canvas;

    .line 701
    .line 702
    invoke-virtual {v3}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 703
    .line 704
    .line 705
    move-result-object v0

    .line 706
    check-cast v0, Landroid/graphics/Point;

    .line 707
    .line 708
    if-eqz v1, :cond_1d

    .line 709
    .line 710
    if-eqz v4, :cond_1d

    .line 711
    .line 712
    if-eqz v0, :cond_1d

    .line 713
    .line 714
    iget v3, v0, Landroid/graphics/Point;->x:I

    .line 715
    .line 716
    iget v6, v0, Landroid/graphics/Point;->y:I

    .line 717
    .line 718
    invoke-virtual {v8}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 719
    .line 720
    .line 721
    move-result-object v8

    .line 722
    check-cast v8, Ljava/util/Set;

    .line 723
    .line 724
    if-eqz v8, :cond_11

    .line 725
    .line 726
    move-object v14, v8

    .line 727
    :cond_11
    new-instance v8, Ljava/util/ArrayList;

    .line 728
    .line 729
    invoke-direct {v8}, Ljava/util/ArrayList;-><init>()V

    .line 730
    .line 731
    .line 732
    invoke-static {v2, v8, v14}, Ls73;->c(Landroid/view/View;Ljava/util/ArrayList;Ljava/util/Set;)V

    .line 733
    .line 734
    .line 735
    invoke-virtual {v8}, Ljava/util/ArrayList;->size()I

    .line 736
    .line 737
    .line 738
    move-result v14
    :try_end_f
    .catchall {:try_start_f .. :try_end_f} :catchall_12

    .line 739
    :goto_10
    if-ge v15, v14, :cond_15

    .line 740
    .line 741
    :try_start_10
    invoke-virtual {v8, v15}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 742
    .line 743
    .line 744
    move-result-object v18

    .line 745
    add-int/lit8 v15, v15, 0x1

    .line 746
    .line 747
    move-object/from16 p0, v7

    .line 748
    .line 749
    move-object/from16 v7, v18

    .line 750
    .line 751
    check-cast v7, Landroid/view/View;

    .line 752
    .line 753
    move-object/from16 v18, v8

    .line 754
    .line 755
    instance-of v8, v7, Landroid/view/TextureView;

    .line 756
    .line 757
    move/from16 v19, v8

    .line 758
    .line 759
    if-eqz v19, :cond_13

    .line 760
    .line 761
    invoke-virtual {v7}, Landroid/view/View;->getVisibility()I

    .line 762
    .line 763
    .line 764
    move-result v19

    .line 765
    if-eqz v19, :cond_12

    .line 766
    .line 767
    move-object/from16 v7, p0

    .line 768
    .line 769
    move-object/from16 v8, v18

    .line 770
    .line 771
    goto :goto_10

    .line 772
    :cond_12
    move-object v8, v7

    .line 773
    check-cast v8, Landroid/view/TextureView;
    :try_end_10
    .catchall {:try_start_10 .. :try_end_10} :catchall_d

    .line 774
    .line 775
    move-object/from16 v21, v9

    .line 776
    .line 777
    :try_start_11
    invoke-virtual {v8}, Landroid/view/TextureView;->isOpaque()Z

    .line 778
    .line 779
    .line 780
    move-result v9

    .line 781
    move-wide/from16 v23, v12

    .line 782
    .line 783
    invoke-virtual {v7}, Landroid/view/View;->getWidth()I

    .line 784
    .line 785
    .line 786
    move-result v12

    .line 787
    invoke-virtual {v7}, Landroid/view/View;->getHeight()I

    .line 788
    .line 789
    .line 790
    move-result v13

    .line 791
    invoke-static {v12, v13}, Ls73;->k(II)Landroid/graphics/Bitmap;

    .line 792
    .line 793
    .line 794
    move-result-object v12

    .line 795
    invoke-virtual {v4}, Landroid/graphics/Canvas;->save()I

    .line 796
    .line 797
    .line 798
    move-result v13
    :try_end_11
    .catchall {:try_start_11 .. :try_end_11} :catchall_e

    .line 799
    move/from16 v25, v14

    .line 800
    .line 801
    const/4 v14, 0x0

    .line 802
    :try_start_12
    invoke-virtual {v8, v14}, Landroid/view/TextureView;->setOpaque(Z)V

    .line 803
    .line 804
    .line 805
    invoke-virtual {v8, v12}, Landroid/view/TextureView;->getBitmap(Landroid/graphics/Bitmap;)Landroid/graphics/Bitmap;

    .line 806
    .line 807
    .line 808
    invoke-static {v7, v2}, Ls73;->f(Landroid/view/View;Landroid/view/View;)Landroid/graphics/Matrix;

    .line 809
    .line 810
    .line 811
    move-result-object v7

    .line 812
    invoke-virtual {v4, v7}, Landroid/graphics/Canvas;->concat(Landroid/graphics/Matrix;)V

    .line 813
    .line 814
    .line 815
    move-object/from16 v7, v27

    .line 816
    .line 817
    const/4 v14, 0x0

    .line 818
    invoke-virtual {v4, v12, v14, v14, v7}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;FFLandroid/graphics/Paint;)V
    :try_end_12
    .catchall {:try_start_12 .. :try_end_12} :catchall_b

    .line 819
    .line 820
    .line 821
    :try_start_13
    invoke-virtual {v8, v9}, Landroid/view/TextureView;->setOpaque(Z)V

    .line 822
    .line 823
    .line 824
    invoke-virtual {v4, v13}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 825
    .line 826
    .line 827
    invoke-static {v12}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 828
    .line 829
    .line 830
    move-object v8, v7

    .line 831
    goto :goto_11

    .line 832
    :catchall_b
    move-exception v0

    .line 833
    invoke-virtual {v8, v9}, Landroid/view/TextureView;->setOpaque(Z)V

    .line 834
    .line 835
    .line 836
    invoke-virtual {v4, v13}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 837
    .line 838
    .line 839
    invoke-static {v12}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 840
    .line 841
    .line 842
    throw v0

    .line 843
    :cond_13
    move-object/from16 v21, v9

    .line 844
    .line 845
    move-wide/from16 v23, v12

    .line 846
    .line 847
    move/from16 v25, v14

    .line 848
    .line 849
    move-object/from16 v8, v27

    .line 850
    .line 851
    instance-of v9, v7, Landroid/view/SurfaceView;

    .line 852
    .line 853
    if-eqz v9, :cond_14

    .line 854
    .line 855
    if-eqz v26, :cond_14

    .line 856
    .line 857
    move-object v9, v7

    .line 858
    check-cast v9, Landroid/view/SurfaceView;

    .line 859
    .line 860
    invoke-static {v9}, Ls73;->a(Landroid/view/SurfaceView;)Landroid/graphics/Bitmap;

    .line 861
    .line 862
    .line 863
    move-result-object v9

    .line 864
    if-eqz v9, :cond_14

    .line 865
    .line 866
    invoke-virtual {v4}, Landroid/graphics/Canvas;->save()I

    .line 867
    .line 868
    .line 869
    move-result v12
    :try_end_13
    .catchall {:try_start_13 .. :try_end_13} :catchall_e

    .line 870
    :try_start_14
    invoke-static {v7, v2}, Ls73;->f(Landroid/view/View;Landroid/view/View;)Landroid/graphics/Matrix;

    .line 871
    .line 872
    .line 873
    move-result-object v7

    .line 874
    invoke-virtual {v4, v7}, Landroid/graphics/Canvas;->concat(Landroid/graphics/Matrix;)V

    .line 875
    .line 876
    .line 877
    const/4 v14, 0x0

    .line 878
    invoke-virtual {v4, v9, v14, v14, v8}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;FFLandroid/graphics/Paint;)V
    :try_end_14
    .catchall {:try_start_14 .. :try_end_14} :catchall_c

    .line 879
    .line 880
    .line 881
    :try_start_15
    invoke-virtual {v4, v12}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 882
    .line 883
    .line 884
    invoke-static {v9}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 885
    .line 886
    .line 887
    goto :goto_11

    .line 888
    :catchall_c
    move-exception v0

    .line 889
    invoke-virtual {v4, v12}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 890
    .line 891
    .line 892
    invoke-static {v9}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 893
    .line 894
    .line 895
    throw v0
    :try_end_15
    .catchall {:try_start_15 .. :try_end_15} :catchall_e

    .line 896
    :cond_14
    :goto_11
    move-object/from16 v7, p0

    .line 897
    .line 898
    move-object/from16 v27, v8

    .line 899
    .line 900
    move-object/from16 v8, v18

    .line 901
    .line 902
    move-object/from16 v9, v21

    .line 903
    .line 904
    move-wide/from16 v12, v23

    .line 905
    .line 906
    move/from16 v14, v25

    .line 907
    .line 908
    goto/16 :goto_10

    .line 909
    .line 910
    :catchall_d
    move-exception v0

    .line 911
    move-object/from16 v21, v9

    .line 912
    .line 913
    :goto_12
    move-object v8, v1

    .line 914
    const/4 v2, 0x0

    .line 915
    goto/16 :goto_19

    .line 916
    .line 917
    :cond_15
    move-object/from16 p0, v7

    .line 918
    .line 919
    move-object/from16 v21, v9

    .line 920
    .line 921
    move-wide/from16 v23, v12

    .line 922
    .line 923
    :try_start_16
    invoke-virtual/range {p0 .. p0}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 924
    .line 925
    .line 926
    move-result-object v2

    .line 927
    check-cast v2, Ljava/util/List;

    .line 928
    .line 929
    invoke-static {v4, v2}, Ls73;->g(Landroid/graphics/Canvas;Ljava/util/List;)V

    .line 930
    .line 931
    .line 932
    if-eqz v20, :cond_18

    .line 933
    .line 934
    if-eqz v22, :cond_18

    .line 935
    .line 936
    invoke-virtual/range {v20 .. v20}, Ljava/lang/Integer;->intValue()I

    .line 937
    .line 938
    .line 939
    move-result v2
    :try_end_16
    .catchall {:try_start_16 .. :try_end_16} :catchall_10

    .line 940
    if-ne v2, v3, :cond_16

    .line 941
    .line 942
    :try_start_17
    invoke-virtual/range {v22 .. v22}, Ljava/lang/Integer;->intValue()I

    .line 943
    .line 944
    .line 945
    move-result v2
    :try_end_17
    .catchall {:try_start_17 .. :try_end_17} :catchall_e

    .line 946
    if-eq v2, v6, :cond_18

    .line 947
    .line 948
    goto :goto_13

    .line 949
    :catchall_e
    move-exception v0

    .line 950
    goto :goto_12

    .line 951
    :cond_16
    :goto_13
    :try_start_18
    invoke-virtual/range {v20 .. v20}, Ljava/lang/Integer;->intValue()I

    .line 952
    .line 953
    .line 954
    move-result v2

    .line 955
    invoke-virtual/range {v22 .. v22}, Ljava/lang/Integer;->intValue()I

    .line 956
    .line 957
    .line 958
    move-result v3

    .line 959
    const/4 v4, 0x1

    .line 960
    invoke-static {v1, v2, v3, v4}, Landroid/graphics/Bitmap;->createScaledBitmap(Landroid/graphics/Bitmap;IIZ)Landroid/graphics/Bitmap;

    .line 961
    .line 962
    .line 963
    move-result-object v8
    :try_end_18
    .catchall {:try_start_18 .. :try_end_18} :catchall_10

    .line 964
    const/4 v2, 0x0

    .line 965
    :try_start_19
    invoke-virtual {v5, v2}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 966
    .line 967
    .line 968
    move-result-object v3

    .line 969
    check-cast v3, Landroid/graphics/Bitmap;

    .line 970
    .line 971
    if-eqz v3, :cond_17

    .line 972
    .line 973
    invoke-static {v3}, Ls73;->m(Landroid/graphics/Bitmap;)V
    :try_end_19
    .catchall {:try_start_19 .. :try_end_19} :catchall_11

    .line 974
    .line 975
    .line 976
    :cond_17
    :try_start_1a
    invoke-virtual {v8}, Landroid/graphics/Bitmap;->getWidth()I

    .line 977
    .line 978
    .line 979
    move-result v3

    .line 980
    iput v3, v0, Landroid/graphics/Point;->x:I

    .line 981
    .line 982
    invoke-virtual {v8}, Landroid/graphics/Bitmap;->getHeight()I

    .line 983
    .line 984
    .line 985
    move-result v3

    .line 986
    iput v3, v0, Landroid/graphics/Point;->y:I

    .line 987
    .line 988
    :goto_14
    move/from16 v3, v28

    .line 989
    .line 990
    const/4 v4, -0x1

    .line 991
    goto :goto_15

    .line 992
    :cond_18
    const/4 v2, 0x0

    .line 993
    move-object v8, v1

    .line 994
    goto :goto_14

    .line 995
    :goto_15
    if-ne v4, v3, :cond_19

    .line 996
    .line 997
    instance-of v4, v10, Lr73;

    .line 998
    .line 999
    if-eqz v4, :cond_19

    .line 1000
    .line 1001
    invoke-virtual {v8}, Landroid/graphics/Bitmap;->getByteCount()I

    .line 1002
    .line 1003
    .line 1004
    move-result v3

    .line 1005
    move-object v4, v10

    .line 1006
    check-cast v4, Lr73;

    .line 1007
    .line 1008
    invoke-virtual {v4, v3}, Lr73;->d(I)Ljava/nio/ByteBuffer;

    .line 1009
    .line 1010
    .line 1011
    move-result-object v6

    .line 1012
    invoke-virtual {v8, v6}, Landroid/graphics/Bitmap;->copyPixelsToBuffer(Ljava/nio/Buffer;)V

    .line 1013
    .line 1014
    .line 1015
    invoke-virtual {v4, v3}, Lr73;->h(I)V

    .line 1016
    .line 1017
    .line 1018
    goto :goto_16

    .line 1019
    :cond_19
    mul-double v12, v23, v16

    .line 1020
    .line 1021
    double-to-int v4, v12

    .line 1022
    invoke-static {v3, v4}, Ls73;->e(II)Landroid/graphics/Bitmap$CompressFormat;

    .line 1023
    .line 1024
    .line 1025
    move-result-object v3

    .line 1026
    invoke-virtual {v8, v3, v4, v10}, Landroid/graphics/Bitmap;->compress(Landroid/graphics/Bitmap$CompressFormat;ILjava/io/OutputStream;)Z

    .line 1027
    .line 1028
    .line 1029
    move-result v3
    :try_end_1a
    .catchall {:try_start_1a .. :try_end_1a} :catchall_f

    .line 1030
    if-eqz v3, :cond_1c

    .line 1031
    .line 1032
    :goto_16
    invoke-virtual/range {v21 .. v21}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 1033
    .line 1034
    .line 1035
    move-result v3

    .line 1036
    if-eqz v3, :cond_1a

    .line 1037
    .line 1038
    invoke-virtual {v5, v2}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1039
    .line 1040
    .line 1041
    move-result-object v2

    .line 1042
    check-cast v2, Landroid/graphics/Bitmap;

    .line 1043
    .line 1044
    if-eqz v2, :cond_1a

    .line 1045
    .line 1046
    invoke-static {v2}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 1047
    .line 1048
    .line 1049
    :cond_1a
    if-eq v8, v1, :cond_1b

    .line 1050
    .line 1051
    invoke-static {v8}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 1052
    .line 1053
    .line 1054
    :cond_1b
    return-object v0

    .line 1055
    :cond_1c
    :try_start_1b
    new-instance v0, Ljava/lang/RuntimeException;

    .line 1056
    .line 1057
    invoke-direct {v0, v11}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 1058
    .line 1059
    .line 1060
    throw v0
    :try_end_1b
    .catchall {:try_start_1b .. :try_end_1b} :catchall_f

    .line 1061
    :catchall_f
    move-exception v0

    .line 1062
    goto :goto_19

    .line 1063
    :catchall_10
    move-exception v0

    .line 1064
    :goto_17
    const/4 v2, 0x0

    .line 1065
    :goto_18
    move-object v8, v1

    .line 1066
    goto :goto_19

    .line 1067
    :cond_1d
    move-object/from16 v21, v9

    .line 1068
    .line 1069
    const/4 v2, 0x0

    .line 1070
    :try_start_1c
    new-instance v0, Ljava/lang/RuntimeException;

    .line 1071
    .line 1072
    const-string v3, "Impossible to snapshot the view: capture aborted"

    .line 1073
    .line 1074
    invoke-direct {v0, v3}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 1075
    .line 1076
    .line 1077
    throw v0
    :try_end_1c
    .catchall {:try_start_1c .. :try_end_1c} :catchall_11

    .line 1078
    :catchall_11
    move-exception v0

    .line 1079
    goto :goto_18

    .line 1080
    :catchall_12
    move-exception v0

    .line 1081
    move-object/from16 v21, v9

    .line 1082
    .line 1083
    goto :goto_17

    .line 1084
    :catchall_13
    move-exception v0

    .line 1085
    move-object/from16 v21, v9

    .line 1086
    .line 1087
    const/4 v2, 0x0

    .line 1088
    move-object v1, v2

    .line 1089
    goto :goto_18

    .line 1090
    :catchall_14
    move-exception v0

    .line 1091
    move-object v2, v1

    .line 1092
    move-object/from16 v21, v9

    .line 1093
    .line 1094
    goto :goto_18

    .line 1095
    :goto_19
    invoke-virtual/range {v21 .. v21}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 1096
    .line 1097
    .line 1098
    move-result v3

    .line 1099
    if-eqz v3, :cond_1e

    .line 1100
    .line 1101
    invoke-virtual {v5, v2}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1102
    .line 1103
    .line 1104
    move-result-object v2

    .line 1105
    check-cast v2, Landroid/graphics/Bitmap;

    .line 1106
    .line 1107
    if-eqz v2, :cond_1e

    .line 1108
    .line 1109
    invoke-static {v2}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 1110
    .line 1111
    .line 1112
    :cond_1e
    if-eq v8, v1, :cond_1f

    .line 1113
    .line 1114
    invoke-static {v8}, Ls73;->m(Landroid/graphics/Bitmap;)V

    .line 1115
    .line 1116
    .line 1117
    :cond_1f
    throw v0
.end method

.method public final execute(Lcom/facebook/react/fabric/interop/UIBlockViewResolver;)V
    .locals 1

    const/4 v0, 0x0

    .line 6
    invoke-virtual {p0, v0, p1}, Ls73;->h(Lcom/facebook/react/uimanager/NativeViewHierarchyManager;Lcom/facebook/react/fabric/interop/UIBlockViewResolver;)V

    return-void
.end method

.method public final execute(Lcom/facebook/react/uimanager/NativeViewHierarchyManager;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-virtual {p0, p1, v0}, Ls73;->h(Lcom/facebook/react/uimanager/NativeViewHierarchyManager;Lcom/facebook/react/fabric/interop/UIBlockViewResolver;)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method public final h(Lcom/facebook/react/uimanager/NativeViewHierarchyManager;Lcom/facebook/react/fabric/interop/UIBlockViewResolver;)V
    .locals 3

    .line 1
    const/4 v0, -0x1

    .line 2
    const-string v1, "s73"

    .line 3
    .line 4
    iget v2, p0, Ls73;->a:I

    .line 5
    .line 6
    if-ne v2, v0, :cond_0

    .line 7
    .line 8
    :try_start_0
    iget-object p1, p0, Ls73;->l:Landroid/app/Activity;

    .line 9
    .line 10
    invoke-virtual {p1}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    invoke-virtual {p1}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    const p2, 0x1020002

    .line 19
    .line 20
    .line 21
    invoke-virtual {p1, p2}, Landroid/view/View;->findViewById(I)Landroid/view/View;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    goto :goto_0

    .line 26
    :cond_0
    if-eqz p2, :cond_1

    .line 27
    .line 28
    invoke-interface {p2, v2}, Lcom/facebook/react/fabric/interop/UIBlockViewResolver;->resolveView(I)Landroid/view/View;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    goto :goto_0

    .line 33
    :cond_1
    invoke-virtual {p1, v2}, Lcom/facebook/react/uimanager/NativeViewHierarchyManager;->resolveView(I)Landroid/view/View;

    .line 34
    .line 35
    .line 36
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 37
    :goto_0
    if-nez p1, :cond_2

    .line 38
    .line 39
    const-string p1, "No view found with reactTag: "

    .line 40
    .line 41
    invoke-static {v2, p1}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p2

    .line 45
    new-instance v0, Ljava/lang/AssertionError;

    .line 46
    .line 47
    invoke-direct {v0}, Ljava/lang/AssertionError;-><init>()V

    .line 48
    .line 49
    .line 50
    invoke-static {v1, p2, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 51
    .line 52
    .line 53
    new-instance p2, Ljava/lang/StringBuilder;

    .line 54
    .line 55
    invoke-direct {p2, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {p2, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object p1

    .line 65
    const/4 p2, 0x0

    .line 66
    invoke-virtual {p0, p1, p2}, Ls73;->n(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 67
    .line 68
    .line 69
    return-void

    .line 70
    :cond_2
    new-instance p2, Lyz0;

    .line 71
    .line 72
    const/16 v0, 0x13

    .line 73
    .line 74
    const/4 v1, 0x0

    .line 75
    invoke-direct {p2, p0, p1, v0, v1}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 76
    .line 77
    .line 78
    :try_start_1
    iget-object p1, p0, Ls73;->m:Ljava/util/concurrent/Executor;

    .line 79
    .line 80
    invoke-interface {p1, p2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V
    :try_end_1
    .catch Ljava/util/concurrent/RejectedExecutionException; {:try_start_1 .. :try_end_1} :catch_0

    .line 81
    .line 82
    .line 83
    return-void

    .line 84
    :catch_0
    move-exception p1

    .line 85
    const-string p2, "Capture executor rejected the snapshot"

    .line 86
    .line 87
    invoke-virtual {p0, p2, p1}, Ls73;->n(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 88
    .line 89
    .line 90
    return-void

    .line 91
    :catchall_0
    move-exception p1

    .line 92
    const-string p2, "Failed to resolve view for snapshot"

    .line 93
    .line 94
    invoke-static {v1, p2, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 95
    .line 96
    .line 97
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object p2

    .line 101
    if-eqz p2, :cond_3

    .line 102
    .line 103
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 104
    .line 105
    .line 106
    move-result-object p2

    .line 107
    goto :goto_1

    .line 108
    :cond_3
    invoke-virtual {p1}, Ljava/lang/Throwable;->toString()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object p2

    .line 112
    :goto_1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 113
    .line 114
    const-string v1, "Failed to resolve view for snapshot: "

    .line 115
    .line 116
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 117
    .line 118
    .line 119
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 120
    .line 121
    .line 122
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object p2

    .line 126
    invoke-virtual {p0, p2, p1}, Ls73;->n(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 127
    .line 128
    .line 129
    return-void
.end method

.method public final n(Ljava/lang/String;Ljava/lang/Throwable;)V
    .locals 1

    .line 1
    iget-object v0, p0, Ls73;->g:Ljava/io/File;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/io/File;->delete()Z

    .line 6
    .line 7
    .line 8
    :cond_0
    const-string v0, "E_UNABLE_TO_SNAPSHOT"

    .line 9
    .line 10
    iget-object p0, p0, Ls73;->i:Lcom/facebook/react/bridge/Promise;

    .line 11
    .line 12
    if-nez p2, :cond_1

    .line 13
    .line 14
    invoke-interface {p0, v0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :cond_1
    invoke-interface {p0, v0, p1, p2}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final p(Landroid/view/View;)V
    .locals 7

    .line 1
    const/4 v0, -0x1

    .line 2
    iget v1, p0, Ls73;->c:I

    .line 3
    .line 4
    const/4 v2, 0x0

    .line 5
    if-ne v0, v1, :cond_0

    .line 6
    .line 7
    const/4 v0, 0x1

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    move v0, v2

    .line 10
    :goto_0
    const-string v1, "zip-base64"

    .line 11
    .line 12
    iget-object v3, p0, Ls73;->h:Ljava/lang/String;

    .line 13
    .line 14
    invoke-virtual {v1, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    new-instance v3, Lr73;

    .line 19
    .line 20
    sget-object v4, Ls73;->n:Lra0;

    .line 21
    .line 22
    invoke-virtual {v4}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v5

    .line 26
    check-cast v5, [B

    .line 27
    .line 28
    invoke-direct {v3, v5}, Lr73;-><init>([B)V

    .line 29
    .line 30
    .line 31
    :try_start_0
    invoke-virtual {p0, p1, v3}, Ls73;->b(Landroid/view/View;Ljava/io/OutputStream;)Landroid/graphics/Point;

    .line 32
    .line 33
    .line 34
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 35
    invoke-virtual {v3}, Ljava/io/OutputStream;->close()V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v3}, Lr73;->e()[B

    .line 39
    .line 40
    .line 41
    move-result-object v5

    .line 42
    invoke-virtual {v4, v5}, Ljava/lang/ThreadLocal;->set(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    invoke-virtual {v3}, Ljava/io/ByteArrayOutputStream;->size()I

    .line 46
    .line 47
    .line 48
    move-result v4

    .line 49
    sget-object v5, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 50
    .line 51
    iget v5, p1, Landroid/graphics/Point;->x:I

    .line 52
    .line 53
    iget p1, p1, Landroid/graphics/Point;->y:I

    .line 54
    .line 55
    new-instance v6, Ljava/lang/StringBuilder;

    .line 56
    .line 57
    invoke-direct {v6}, Ljava/lang/StringBuilder;-><init>()V

    .line 58
    .line 59
    .line 60
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    const-string v5, ":"

    .line 64
    .line 65
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    invoke-virtual {v6, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    const-string p1, "|"

    .line 72
    .line 73
    invoke-virtual {v6, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object p1

    .line 80
    if-nez v0, :cond_1

    .line 81
    .line 82
    const-string p1, ""

    .line 83
    .line 84
    :cond_1
    const/4 v0, 0x2

    .line 85
    if-eqz v1, :cond_3

    .line 86
    .line 87
    new-instance v1, Ljava/util/zip/Deflater;

    .line 88
    .line 89
    invoke-direct {v1}, Ljava/util/zip/Deflater;-><init>()V

    .line 90
    .line 91
    .line 92
    :try_start_1
    invoke-virtual {v3}, Lr73;->e()[B

    .line 93
    .line 94
    .line 95
    move-result-object v3

    .line 96
    invoke-virtual {v1, v3, v2, v4}, Ljava/util/zip/Deflater;->setInput([BII)V

    .line 97
    .line 98
    .line 99
    invoke-virtual {v1}, Ljava/util/zip/Deflater;->finish()V

    .line 100
    .line 101
    .line 102
    new-instance v3, Lr73;

    .line 103
    .line 104
    const/16 v4, 0x20

    .line 105
    .line 106
    new-array v4, v4, [B

    .line 107
    .line 108
    invoke-direct {v3, v4}, Lr73;-><init>([B)V

    .line 109
    .line 110
    .line 111
    const/16 v4, 0x400

    .line 112
    .line 113
    new-array v4, v4, [B

    .line 114
    .line 115
    :goto_1
    invoke-virtual {v1}, Ljava/util/zip/Deflater;->finished()Z

    .line 116
    .line 117
    .line 118
    move-result v5

    .line 119
    if-nez v5, :cond_2

    .line 120
    .line 121
    invoke-virtual {v1, v4}, Ljava/util/zip/Deflater;->deflate([B)I

    .line 122
    .line 123
    .line 124
    move-result v5

    .line 125
    invoke-virtual {v3, v4, v2, v5}, Ljava/io/OutputStream;->write([BII)V

    .line 126
    .line 127
    .line 128
    goto :goto_1

    .line 129
    :cond_2
    new-instance v4, Ljava/lang/StringBuilder;

    .line 130
    .line 131
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 132
    .line 133
    .line 134
    invoke-virtual {v4, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 135
    .line 136
    .line 137
    invoke-virtual {v3}, Lr73;->e()[B

    .line 138
    .line 139
    .line 140
    move-result-object p1

    .line 141
    invoke-virtual {v3}, Ljava/io/ByteArrayOutputStream;->size()I

    .line 142
    .line 143
    .line 144
    move-result v3

    .line 145
    invoke-static {p1, v2, v3, v0}, Landroid/util/Base64;->encodeToString([BIII)Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object p1

    .line 149
    invoke-virtual {v4, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 150
    .line 151
    .line 152
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 153
    .line 154
    .line 155
    move-result-object p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 156
    invoke-virtual {v1}, Ljava/util/zip/Deflater;->end()V

    .line 157
    .line 158
    .line 159
    goto :goto_2

    .line 160
    :catchall_0
    move-exception p0

    .line 161
    invoke-virtual {v1}, Ljava/util/zip/Deflater;->end()V

    .line 162
    .line 163
    .line 164
    throw p0

    .line 165
    :cond_3
    new-instance v1, Ljava/lang/StringBuilder;

    .line 166
    .line 167
    invoke-direct {v1, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 168
    .line 169
    .line 170
    invoke-virtual {v3}, Lr73;->e()[B

    .line 171
    .line 172
    .line 173
    move-result-object p1

    .line 174
    invoke-static {p1, v2, v4, v0}, Landroid/util/Base64;->encodeToString([BIII)Ljava/lang/String;

    .line 175
    .line 176
    .line 177
    move-result-object p1

    .line 178
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 179
    .line 180
    .line 181
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 182
    .line 183
    .line 184
    move-result-object p1

    .line 185
    :goto_2
    iget-object p0, p0, Ls73;->i:Lcom/facebook/react/bridge/Promise;

    .line 186
    .line 187
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 188
    .line 189
    .line 190
    return-void

    .line 191
    :catchall_1
    move-exception p0

    .line 192
    invoke-virtual {v3}, Ljava/io/OutputStream;->close()V

    .line 193
    .line 194
    .line 195
    throw p0
.end method

.method public final q(Landroid/view/View;)V
    .locals 3

    .line 1
    new-instance v0, Lr73;

    .line 2
    .line 3
    sget-object v1, Ls73;->n:Lra0;

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    check-cast v2, [B

    .line 10
    .line 11
    invoke-direct {v0, v2}, Lr73;-><init>([B)V

    .line 12
    .line 13
    .line 14
    :try_start_0
    invoke-virtual {p0, p1, v0}, Ls73;->b(Landroid/view/View;Ljava/io/OutputStream;)Landroid/graphics/Point;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    .line 16
    .line 17
    invoke-virtual {v0}, Ljava/io/OutputStream;->close()V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0}, Lr73;->e()[B

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    invoke-virtual {v1, p1}, Ljava/lang/ThreadLocal;->set(Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {v0}, Ljava/io/ByteArrayOutputStream;->size()I

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    invoke-virtual {v0}, Lr73;->e()[B

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    const/4 v1, 0x0

    .line 36
    const/4 v2, 0x2

    .line 37
    invoke-static {v0, v1, p1, v2}, Landroid/util/Base64;->encodeToString([BIII)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    const-string v0, "jpg"

    .line 42
    .line 43
    iget-object v1, p0, Ls73;->b:Ljava/lang/String;

    .line 44
    .line 45
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    if-eqz v0, :cond_0

    .line 50
    .line 51
    const-string v1, "jpeg"

    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_0
    const-string v0, "webm"

    .line 55
    .line 56
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    move-result v0

    .line 60
    if-eqz v0, :cond_1

    .line 61
    .line 62
    const-string v1, "webp"

    .line 63
    .line 64
    :cond_1
    :goto_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 65
    .line 66
    const-string v2, "data:image/"

    .line 67
    .line 68
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    const-string v1, ";base64,"

    .line 75
    .line 76
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object p1

    .line 86
    iget-object p0, p0, Ls73;->i:Lcom/facebook/react/bridge/Promise;

    .line 87
    .line 88
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 89
    .line 90
    .line 91
    return-void

    .line 92
    :catchall_0
    move-exception p0

    .line 93
    invoke-virtual {v0}, Ljava/io/OutputStream;->close()V

    .line 94
    .line 95
    .line 96
    throw p0
.end method

.method public final r(Landroid/view/View;)V
    .locals 6

    .line 1
    iget-object v0, p0, Ls73;->g:Ljava/io/File;

    .line 2
    .line 3
    invoke-static {v0}, Landroid/net/Uri;->fromFile(Ljava/io/File;)Landroid/net/Uri;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v1}, Landroid/net/Uri;->toString()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    new-instance v2, Ljava/io/FileOutputStream;

    .line 12
    .line 13
    invoke-direct {v2, v0}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    .line 14
    .line 15
    .line 16
    :try_start_0
    new-instance v0, Lr73;

    .line 17
    .line 18
    sget-object v3, Ls73;->n:Lra0;

    .line 19
    .line 20
    invoke-virtual {v3}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v4

    .line 24
    check-cast v4, [B

    .line 25
    .line 26
    invoke-direct {v0, v4}, Lr73;-><init>([B)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 27
    .line 28
    .line 29
    :try_start_1
    invoke-virtual {p0, p1, v0}, Ls73;->b(Landroid/view/View;Ljava/io/OutputStream;)Landroid/graphics/Point;

    .line 30
    .line 31
    .line 32
    move-result-object p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 33
    :try_start_2
    invoke-virtual {v0}, Ljava/io/OutputStream;->close()V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v0}, Lr73;->e()[B

    .line 37
    .line 38
    .line 39
    move-result-object v4

    .line 40
    invoke-virtual {v3, v4}, Ljava/lang/ThreadLocal;->set(Ljava/lang/Object;)V

    .line 41
    .line 42
    .line 43
    invoke-virtual {v0}, Ljava/io/ByteArrayOutputStream;->size()I

    .line 44
    .line 45
    .line 46
    move-result v3

    .line 47
    sget-object v4, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 48
    .line 49
    iget v4, p1, Landroid/graphics/Point;->x:I

    .line 50
    .line 51
    iget p1, p1, Landroid/graphics/Point;->y:I

    .line 52
    .line 53
    new-instance v5, Ljava/lang/StringBuilder;

    .line 54
    .line 55
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 56
    .line 57
    .line 58
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    const-string v4, ":"

    .line 62
    .line 63
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {v5, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    const-string p1, "|"

    .line 70
    .line 71
    invoke-virtual {v5, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object p1

    .line 78
    const-string v4, "US-ASCII"

    .line 79
    .line 80
    invoke-static {v4}, Ljava/nio/charset/Charset;->forName(Ljava/lang/String;)Ljava/nio/charset/Charset;

    .line 81
    .line 82
    .line 83
    move-result-object v4

    .line 84
    invoke-virtual {p1, v4}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 85
    .line 86
    .line 87
    move-result-object p1

    .line 88
    invoke-virtual {v2, p1}, Ljava/io/FileOutputStream;->write([B)V

    .line 89
    .line 90
    .line 91
    invoke-virtual {v0}, Lr73;->e()[B

    .line 92
    .line 93
    .line 94
    move-result-object p1

    .line 95
    const/4 v0, 0x0

    .line 96
    invoke-virtual {v2, p1, v0, v3}, Ljava/io/FileOutputStream;->write([BII)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 97
    .line 98
    .line 99
    invoke-virtual {v2}, Ljava/io/FileOutputStream;->close()V

    .line 100
    .line 101
    .line 102
    iget-object p0, p0, Ls73;->i:Lcom/facebook/react/bridge/Promise;

    .line 103
    .line 104
    invoke-interface {p0, v1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 105
    .line 106
    .line 107
    return-void

    .line 108
    :catchall_0
    move-exception p0

    .line 109
    :try_start_3
    invoke-virtual {v0}, Ljava/io/OutputStream;->close()V

    .line 110
    .line 111
    .line 112
    throw p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 113
    :catchall_1
    move-exception p0

    .line 114
    :try_start_4
    invoke-virtual {v2}, Ljava/io/FileOutputStream;->close()V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 115
    .line 116
    .line 117
    goto :goto_0

    .line 118
    :catchall_2
    move-exception p1

    .line 119
    invoke-virtual {p0, p1}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 120
    .line 121
    .line 122
    :goto_0
    throw p0
.end method
