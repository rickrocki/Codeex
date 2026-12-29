.class public final Lcd0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljavax/inject/Provider;


# static fields
.field public static b0:Lcd0;

.field public static final c0:[B


# instance fields
.field public W:Ljava/lang/Object;

.field public X:Ljava/lang/Object;

.field public Y:Ljava/lang/Object;

.field public Z:Ljava/lang/Object;

.field public a0:Ljava/lang/Object;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    const/4 v0, 0x2

    .line 2
    new-array v0, v0, [B

    .line 3
    .line 4
    fill-array-data v0, :array_0

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcd0;->c0:[B

    .line 8
    .line 9
    return-void

    .line 10
    nop

    .line 11
    :array_0
    .array-data 1
        -0x1t
        -0x27t
    .end array-data
.end method

.method public constructor <init>()V
    .locals 2

    .line 52
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 53
    new-instance v0, Ljava/lang/Object;

    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    iput-object v0, p0, Lcd0;->W:Ljava/lang/Object;

    .line 54
    new-instance v0, Ln4;

    const/4 v1, 0x4

    invoke-direct {v0, p0, v1}, Ln4;-><init>(Ljava/lang/Object;B)V

    iput-object v0, p0, Lcd0;->a0:Ljava/lang/Object;

    .line 55
    new-instance v0, Ljava/util/ArrayList;

    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    iput-object v0, p0, Lcd0;->Y:Ljava/lang/Object;

    .line 56
    new-instance v0, Ljava/util/ArrayList;

    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    iput-object v0, p0, Lcd0;->Z:Ljava/lang/Object;

    .line 57
    new-instance v0, Landroid/os/Handler;

    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    move-result-object v1

    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    iput-object v0, p0, Lcd0;->X:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ljava/util/Set;Ljava/lang/String;Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    if-nez p1, :cond_0

    .line 5
    .line 6
    sget-object p1, Ljava/util/Collections;->EMPTY_SET:Ljava/util/Set;

    .line 7
    .line 8
    goto :goto_0

    .line 9
    :cond_0
    invoke-static {p1}, Ljava/util/Collections;->unmodifiableSet(Ljava/util/Set;)Ljava/util/Set;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    :goto_0
    iput-object p1, p0, Lcd0;->W:Ljava/lang/Object;

    .line 14
    .line 15
    sget-object v0, Ljava/util/Collections;->EMPTY_MAP:Ljava/util/Map;

    .line 16
    .line 17
    iput-object p2, p0, Lcd0;->Y:Ljava/lang/Object;

    .line 18
    .line 19
    iput-object p3, p0, Lcd0;->Z:Ljava/lang/Object;

    .line 20
    .line 21
    new-instance p2, Ljava/util/HashSet;

    .line 22
    .line 23
    invoke-direct {p2, p1}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 24
    .line 25
    .line 26
    invoke-interface {v0}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    invoke-interface {p1}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 35
    .line 36
    .line 37
    move-result p3

    .line 38
    if-nez p3, :cond_1

    .line 39
    .line 40
    invoke-static {p2}, Ljava/util/Collections;->unmodifiableSet(Ljava/util/Set;)Ljava/util/Set;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    iput-object p1, p0, Lcd0;->X:Ljava/lang/Object;

    .line 45
    .line 46
    return-void

    .line 47
    :cond_1
    invoke-static {p1}, Lo50;->k(Ljava/util/Iterator;)Ljava/lang/ClassCastException;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    throw p0
.end method

.method public constructor <init>(Lr32;Lfw1;Lgj;Lkotlin/jvm/functions/Function3;)V
    .locals 0

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 59
    iput-object p1, p0, Lcd0;->W:Ljava/lang/Object;

    .line 60
    iput-object p2, p0, Lcd0;->X:Ljava/lang/Object;

    .line 61
    iput-object p3, p0, Lcd0;->Y:Ljava/lang/Object;

    .line 62
    iput-object p4, p0, Lcd0;->Z:Ljava/lang/Object;

    .line 63
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 p2, 0x1a

    if-lt p1, p2, :cond_0

    new-instance p1, Lcom/facebook/imagepipeline/platform/PreverificationHelper;

    .line 64
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    goto :goto_0

    :cond_0
    const/4 p1, 0x0

    .line 65
    :goto_0
    iput-object p1, p0, Lcd0;->a0:Ljava/lang/Object;

    return-void
.end method


# virtual methods
.method public final a()Lsd;
    .locals 15

    .line 1
    iget-object v0, p0, Lcd0;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/lang/Integer;

    .line 4
    .line 5
    const-string v1, " audioSource"

    .line 6
    .line 7
    const-string v2, ""

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    move-object v0, v1

    .line 12
    goto :goto_0

    .line 13
    :cond_0
    move-object v0, v2

    .line 14
    :goto_0
    iget-object v3, p0, Lcd0;->X:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast v3, Ljava/lang/Integer;

    .line 17
    .line 18
    const-string v4, " captureSampleRate"

    .line 19
    .line 20
    if-nez v3, :cond_1

    .line 21
    .line 22
    invoke-virtual {v0, v4}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    :cond_1
    iget-object v3, p0, Lcd0;->Y:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast v3, Ljava/lang/Integer;

    .line 29
    .line 30
    const-string v5, " encodeSampleRate"

    .line 31
    .line 32
    if-nez v3, :cond_2

    .line 33
    .line 34
    invoke-virtual {v0, v5}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    :cond_2
    iget-object v3, p0, Lcd0;->Z:Ljava/lang/Object;

    .line 39
    .line 40
    check-cast v3, Ljava/lang/Integer;

    .line 41
    .line 42
    const-string v6, " channelCount"

    .line 43
    .line 44
    if-nez v3, :cond_3

    .line 45
    .line 46
    invoke-virtual {v0, v6}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    :cond_3
    iget-object v3, p0, Lcd0;->a0:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast v3, Ljava/lang/Integer;

    .line 53
    .line 54
    const-string v7, " audioFormat"

    .line 55
    .line 56
    if-nez v3, :cond_4

    .line 57
    .line 58
    invoke-virtual {v0, v7}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    :cond_4
    invoke-virtual {v0}, Ljava/lang/String;->isEmpty()Z

    .line 63
    .line 64
    .line 65
    move-result v3

    .line 66
    const/4 v8, 0x0

    .line 67
    if-eqz v3, :cond_b

    .line 68
    .line 69
    new-instance v9, Lsd;

    .line 70
    .line 71
    iget-object v0, p0, Lcd0;->W:Ljava/lang/Object;

    .line 72
    .line 73
    check-cast v0, Ljava/lang/Integer;

    .line 74
    .line 75
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 76
    .line 77
    .line 78
    move-result v10

    .line 79
    iget-object v0, p0, Lcd0;->X:Ljava/lang/Object;

    .line 80
    .line 81
    check-cast v0, Ljava/lang/Integer;

    .line 82
    .line 83
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 84
    .line 85
    .line 86
    move-result v11

    .line 87
    iget-object v0, p0, Lcd0;->Y:Ljava/lang/Object;

    .line 88
    .line 89
    check-cast v0, Ljava/lang/Integer;

    .line 90
    .line 91
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 92
    .line 93
    .line 94
    move-result v12

    .line 95
    iget-object v0, p0, Lcd0;->Z:Ljava/lang/Object;

    .line 96
    .line 97
    check-cast v0, Ljava/lang/Integer;

    .line 98
    .line 99
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 100
    .line 101
    .line 102
    move-result v13

    .line 103
    iget-object p0, p0, Lcd0;->a0:Ljava/lang/Object;

    .line 104
    .line 105
    check-cast p0, Ljava/lang/Integer;

    .line 106
    .line 107
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 108
    .line 109
    .line 110
    move-result v14

    .line 111
    invoke-direct/range {v9 .. v14}, Lsd;-><init>(IIIII)V

    .line 112
    .line 113
    .line 114
    const/4 p0, -0x1

    .line 115
    if-eq v10, p0, :cond_5

    .line 116
    .line 117
    move-object v1, v2

    .line 118
    :cond_5
    if-gtz v11, :cond_6

    .line 119
    .line 120
    invoke-virtual {v1, v4}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object v1

    .line 124
    :cond_6
    if-gtz v12, :cond_7

    .line 125
    .line 126
    invoke-virtual {v1, v5}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 127
    .line 128
    .line 129
    move-result-object v1

    .line 130
    :cond_7
    if-gtz v13, :cond_8

    .line 131
    .line 132
    invoke-virtual {v1, v6}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object v1

    .line 136
    :cond_8
    if-ne v14, p0, :cond_9

    .line 137
    .line 138
    invoke-virtual {v1, v7}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 139
    .line 140
    .line 141
    move-result-object v1

    .line 142
    :cond_9
    invoke-virtual {v1}, Ljava/lang/String;->isEmpty()Z

    .line 143
    .line 144
    .line 145
    move-result p0

    .line 146
    if-eqz p0, :cond_a

    .line 147
    .line 148
    return-object v9

    .line 149
    :cond_a
    const-string p0, "Required settings missing or non-positive:"

    .line 150
    .line 151
    invoke-virtual {p0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 152
    .line 153
    .line 154
    move-result-object p0

    .line 155
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 156
    .line 157
    .line 158
    return-object v8

    .line 159
    :cond_b
    const-string p0, "Missing required properties:"

    .line 160
    .line 161
    invoke-virtual {p0, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 162
    .line 163
    .line 164
    move-result-object p0

    .line 165
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 166
    .line 167
    .line 168
    return-object v8
.end method

.method public final b(ILjava/io/InputStream;Landroid/graphics/Bitmap$Config;)Landroid/graphics/BitmapFactory$Options;
    .locals 3

    .line 1
    new-instance v0, Landroid/graphics/BitmapFactory$Options;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/graphics/BitmapFactory$Options;-><init>()V

    .line 4
    .line 5
    .line 6
    iput p1, v0, Landroid/graphics/BitmapFactory$Options;->inSampleSize:I

    .line 7
    .line 8
    const/4 p1, 0x1

    .line 9
    iput-boolean p1, v0, Landroid/graphics/BitmapFactory$Options;->inJustDecodeBounds:Z

    .line 10
    .line 11
    iget-object p0, p0, Lcd0;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Lfw1;

    .line 14
    .line 15
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    iput-boolean p1, v0, Landroid/graphics/BitmapFactory$Options;->inDither:Z

    .line 19
    .line 20
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 21
    .line 22
    const/16 v1, 0x1a

    .line 23
    .line 24
    const/4 v2, 0x0

    .line 25
    if-lt p0, v1, :cond_0

    .line 26
    .line 27
    invoke-static {}, Lk90;->e()Landroid/graphics/Bitmap$Config;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    if-ne p3, p0, :cond_0

    .line 32
    .line 33
    move p0, p1

    .line 34
    goto :goto_0

    .line 35
    :cond_0
    move p0, v2

    .line 36
    :goto_0
    if-nez p0, :cond_1

    .line 37
    .line 38
    iput-object p3, v0, Landroid/graphics/BitmapFactory$Options;->inPreferredConfig:Landroid/graphics/Bitmap$Config;

    .line 39
    .line 40
    :cond_1
    iput-boolean p1, v0, Landroid/graphics/BitmapFactory$Options;->inMutable:Z

    .line 41
    .line 42
    if-eqz p0, :cond_2

    .line 43
    .line 44
    iput-boolean v2, v0, Landroid/graphics/BitmapFactory$Options;->inMutable:Z

    .line 45
    .line 46
    :cond_2
    if-eqz p2, :cond_4

    .line 47
    .line 48
    const/4 p1, 0x0

    .line 49
    invoke-static {p2, p1, v0}, Landroid/graphics/BitmapFactory;->decodeStream(Ljava/io/InputStream;Landroid/graphics/Rect;Landroid/graphics/BitmapFactory$Options;)Landroid/graphics/Bitmap;

    .line 50
    .line 51
    .line 52
    iget p2, v0, Landroid/graphics/BitmapFactory$Options;->outWidth:I

    .line 53
    .line 54
    const/4 v1, -0x1

    .line 55
    if-eq p2, v1, :cond_3

    .line 56
    .line 57
    iget p2, v0, Landroid/graphics/BitmapFactory$Options;->outHeight:I

    .line 58
    .line 59
    if-ne p2, v1, :cond_4

    .line 60
    .line 61
    :cond_3
    invoke-static {}, Lp42;->a()V

    .line 62
    .line 63
    .line 64
    return-object p1

    .line 65
    :cond_4
    if-eqz p0, :cond_5

    .line 66
    .line 67
    iput-object p3, v0, Landroid/graphics/BitmapFactory$Options;->inPreferredConfig:Landroid/graphics/Bitmap$Config;

    .line 68
    .line 69
    :cond_5
    iput-boolean v2, v0, Landroid/graphics/BitmapFactory$Options;->inJustDecodeBounds:Z

    .line 70
    .line 71
    return-object v0
.end method

.method public final c(Lr;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcd0;->W:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object p0, p0, Lcd0;->Y:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast p0, Ljava/util/ArrayList;

    .line 7
    .line 8
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 9
    .line 10
    .line 11
    monitor-exit v0

    .line 12
    return-void

    .line 13
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 14
    throw p0

    .line 15
    :catchall_0
    move-exception p0

    .line 16
    goto :goto_0
.end method

.method public final d(Lbr;Ljava/util/Map;Ljava/util/Map;)Lqo;
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance v0, Lqo;

    .line 11
    .line 12
    iget-object v1, p0, Lcd0;->W:Ljava/lang/Object;

    .line 13
    .line 14
    move-object v2, v1

    .line 15
    check-cast v2, Lbx2;

    .line 16
    .line 17
    iget-object v1, p0, Lcd0;->X:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v1, Ljs;

    .line 20
    .line 21
    iget-object v3, p0, Lcd0;->Y:Ljava/lang/Object;

    .line 22
    .line 23
    move-object v5, v3

    .line 24
    check-cast v5, Laq2;

    .line 25
    .line 26
    iget-object v3, p0, Lcd0;->a0:Ljava/lang/Object;

    .line 27
    .line 28
    move-object v6, v3

    .line 29
    check-cast v6, Lnq2;

    .line 30
    .line 31
    iget-object p0, p0, Lcd0;->Z:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast p0, Laq;

    .line 34
    .line 35
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    iget-object v3, p0, Laq;->b:Lnq2;

    .line 39
    .line 40
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    sget-object v3, Lot;->i:Lnt;

    .line 44
    .line 45
    iget-object p0, p0, Laq;->a:Lzp;

    .line 46
    .line 47
    iget-object v1, v1, Ljs;->a:Ljava/lang/String;

    .line 48
    .line 49
    invoke-virtual {p0, v1}, Lzp;->a(Ljava/lang/String;)Lot;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    invoke-static {p0}, Lnt;->g(Lot;)Z

    .line 57
    .line 58
    .line 59
    move-result v7

    .line 60
    move-object v1, p1

    .line 61
    move-object v3, p2

    .line 62
    move-object v4, p3

    .line 63
    invoke-direct/range {v0 .. v7}, Lqo;-><init>(Lbr;Lbx2;Ljava/util/Map;Ljava/util/Map;Laq2;Lnq2;Z)V

    .line 64
    .line 65
    .line 66
    return-object v0
.end method

.method public final e(Lgt;Lgt;Lts2;Lts2;Ljava/util/Map$Entry;)V
    .locals 10

    .line 1
    invoke-interface {p5}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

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
    const-string v1, "DualSurfaceProcessorNode"

    .line 23
    .line 24
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    iget-object v0, p3, Lts2;->g:Lqf;

    .line 28
    .line 29
    iget-object v4, v0, Lqf;->a:Landroid/util/Size;

    .line 30
    .line 31
    invoke-interface {p5}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    check-cast v0, Lfe;

    .line 36
    .line 37
    iget-object v0, v0, Lfe;->a:Lze;

    .line 38
    .line 39
    iget-object v5, v0, Lze;->d:Landroid/graphics/Rect;

    .line 40
    .line 41
    iget-boolean p3, p3, Lts2;->c:Z

    .line 42
    .line 43
    const/4 v0, 0x0

    .line 44
    if-eqz p3, :cond_0

    .line 45
    .line 46
    move-object v6, p1

    .line 47
    goto :goto_0

    .line 48
    :cond_0
    move-object v6, v0

    .line 49
    :goto_0
    invoke-interface {p5}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    check-cast p1, Lfe;

    .line 54
    .line 55
    iget-object p1, p1, Lfe;->a:Lze;

    .line 56
    .line 57
    iget v7, p1, Lze;->f:I

    .line 58
    .line 59
    invoke-interface {p5}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object p1

    .line 63
    check-cast p1, Lfe;

    .line 64
    .line 65
    iget-object p1, p1, Lfe;->a:Lze;

    .line 66
    .line 67
    iget-boolean v8, p1, Lze;->g:Z

    .line 68
    .line 69
    new-instance v3, Lrf;

    .line 70
    .line 71
    invoke-direct/range {v3 .. v8}, Lrf;-><init>(Landroid/util/Size;Landroid/graphics/Rect;Lgt;IZ)V

    .line 72
    .line 73
    .line 74
    iget-object p1, p4, Lts2;->g:Lqf;

    .line 75
    .line 76
    iget-object v5, p1, Lqf;->a:Landroid/util/Size;

    .line 77
    .line 78
    invoke-interface {p5}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object p1

    .line 82
    check-cast p1, Lfe;

    .line 83
    .line 84
    iget-object p1, p1, Lfe;->b:Lze;

    .line 85
    .line 86
    iget-object v6, p1, Lze;->d:Landroid/graphics/Rect;

    .line 87
    .line 88
    iget-boolean p1, p4, Lts2;->c:Z

    .line 89
    .line 90
    if-eqz p1, :cond_1

    .line 91
    .line 92
    move-object v7, p2

    .line 93
    goto :goto_1

    .line 94
    :cond_1
    move-object v7, v0

    .line 95
    :goto_1
    invoke-interface {p5}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object p1

    .line 99
    check-cast p1, Lfe;

    .line 100
    .line 101
    iget-object p1, p1, Lfe;->b:Lze;

    .line 102
    .line 103
    iget v8, p1, Lze;->f:I

    .line 104
    .line 105
    invoke-interface {p5}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    move-result-object p1

    .line 109
    check-cast p1, Lfe;

    .line 110
    .line 111
    iget-object p1, p1, Lfe;->b:Lze;

    .line 112
    .line 113
    iget-boolean v9, p1, Lze;->g:Z

    .line 114
    .line 115
    new-instance v4, Lrf;

    .line 116
    .line 117
    invoke-direct/range {v4 .. v9}, Lrf;-><init>(Landroid/util/Size;Landroid/graphics/Rect;Lgt;IZ)V

    .line 118
    .line 119
    .line 120
    invoke-interface {p5}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object p1

    .line 124
    check-cast p1, Lfe;

    .line 125
    .line 126
    iget-object p1, p1, Lfe;->a:Lze;

    .line 127
    .line 128
    iget-short p1, p1, Lze;->c:S

    .line 129
    .line 130
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 131
    .line 132
    .line 133
    invoke-static {}, Lny3;->a()V

    .line 134
    .line 135
    .line 136
    invoke-virtual {v2}, Lts2;->b()V

    .line 137
    .line 138
    .line 139
    iget-boolean p2, v2, Lts2;->j:Z

    .line 140
    .line 141
    const/4 p3, 0x1

    .line 142
    xor-int/2addr p2, p3

    .line 143
    const-string p4, "Consumer can only be linked once."

    .line 144
    .line 145
    invoke-static {p4, p2}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 146
    .line 147
    .line 148
    iput-boolean p3, v2, Lts2;->j:Z

    .line 149
    .line 150
    move-object v5, v3

    .line 151
    iget-object v3, v2, Lts2;->l:Lss2;

    .line 152
    .line 153
    invoke-virtual {v3}, Lzc0;->c()Lom1;

    .line 154
    .line 155
    .line 156
    move-result-object p2

    .line 157
    new-instance v1, Lrs2;

    .line 158
    .line 159
    move-object v6, v4

    .line 160
    move v4, p1

    .line 161
    invoke-direct/range {v1 .. v6}, Lrs2;-><init>(Lts2;Lss2;ILrf;Lrf;)V

    .line 162
    .line 163
    .line 164
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 165
    .line 166
    .line 167
    move-result-object p1

    .line 168
    invoke-static {p2, v1, p1}, Lxf2;->h(Lom1;Lmb;Ljava/util/concurrent/Executor;)Lrz;

    .line 169
    .line 170
    .line 171
    move-result-object p1

    .line 172
    new-instance p2, Lmj3;

    .line 173
    .line 174
    const/16 p3, 0x1a

    .line 175
    .line 176
    const/4 p4, 0x0

    .line 177
    invoke-direct {p2, p0, v2, p3, p4}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 178
    .line 179
    .line 180
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 181
    .line 182
    .line 183
    move-result-object p0

    .line 184
    invoke-static {p1, p2, p0}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 185
    .line 186
    .line 187
    return-void
.end method

.method public final f(Ljava/io/InputStream;Landroid/graphics/BitmapFactory$Options;Landroid/graphics/ColorSpace;)Landroid/graphics/Bitmap;
    .locals 9

    .line 1
    iget-object v0, p0, Lcd0;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lr32;

    .line 4
    .line 5
    iget-object v1, p0, Lcd0;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Lgj;

    .line 8
    .line 9
    iget v2, p2, Landroid/graphics/BitmapFactory$Options;->outWidth:I

    .line 10
    .line 11
    iget v3, p2, Landroid/graphics/BitmapFactory$Options;->outHeight:I

    .line 12
    .line 13
    iget-object v4, p0, Lcd0;->X:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast v4, Lfw1;

    .line 16
    .line 17
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 21
    .line 22
    const/16 v5, 0x1a

    .line 23
    .line 24
    const/4 v6, 0x0

    .line 25
    if-lt v4, v5, :cond_0

    .line 26
    .line 27
    iget-object v7, p0, Lcd0;->a0:Ljava/lang/Object;

    .line 28
    .line 29
    check-cast v7, Lcom/facebook/imagepipeline/platform/PreverificationHelper;

    .line 30
    .line 31
    if-eqz v7, :cond_0

    .line 32
    .line 33
    iget-object v8, p2, Landroid/graphics/BitmapFactory$Options;->inPreferredConfig:Landroid/graphics/Bitmap$Config;

    .line 34
    .line 35
    invoke-virtual {v7, v8}, Lcom/facebook/imagepipeline/platform/PreverificationHelper;->shouldUseHardwareBitmapConfig(Landroid/graphics/Bitmap$Config;)Z

    .line 36
    .line 37
    .line 38
    move-result v7

    .line 39
    const/4 v8, 0x1

    .line 40
    if-ne v7, v8, :cond_0

    .line 41
    .line 42
    const/4 p0, 0x0

    .line 43
    iput-boolean p0, p2, Landroid/graphics/BitmapFactory$Options;->inMutable:Z

    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_0
    if-eqz v1, :cond_1

    .line 47
    .line 48
    iget-object p0, p0, Lcd0;->Z:Ljava/lang/Object;

    .line 49
    .line 50
    check-cast p0, Lkotlin/jvm/functions/Function3;

    .line 51
    .line 52
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 53
    .line 54
    .line 55
    move-result-object v2

    .line 56
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 57
    .line 58
    .line 59
    move-result-object v3

    .line 60
    invoke-interface {p0, v2, v3, p2}, Lkotlin/jvm/functions/Function3;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    check-cast p0, Ljava/lang/Number;

    .line 65
    .line 66
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 67
    .line 68
    .line 69
    move-result p0

    .line 70
    invoke-interface {v1, p0}, Lj32;->get(I)Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    move-result-object p0

    .line 74
    check-cast p0, Landroid/graphics/Bitmap;

    .line 75
    .line 76
    if-nez p0, :cond_2

    .line 77
    .line 78
    const-string p0, "BitmapPool.get returned null"

    .line 79
    .line 80
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 81
    .line 82
    .line 83
    return-object v6

    .line 84
    :cond_1
    :goto_0
    move-object p0, v6

    .line 85
    :cond_2
    iput-object p0, p2, Landroid/graphics/BitmapFactory$Options;->inBitmap:Landroid/graphics/Bitmap;

    .line 86
    .line 87
    if-lt v4, v5, :cond_4

    .line 88
    .line 89
    if-nez p3, :cond_3

    .line 90
    .line 91
    invoke-static {}, Lw0;->e()Landroid/graphics/ColorSpace$Named;

    .line 92
    .line 93
    .line 94
    invoke-static {}, Lk90;->g()Landroid/graphics/ColorSpace;

    .line 95
    .line 96
    .line 97
    move-result-object p3

    .line 98
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 99
    .line 100
    .line 101
    :cond_3
    invoke-static {p2, p3}, Lk90;->p(Landroid/graphics/BitmapFactory$Options;Landroid/graphics/ColorSpace;)V

    .line 102
    .line 103
    .line 104
    :cond_4
    :try_start_0
    invoke-interface {v0}, Lr32;->d()Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object p3

    .line 108
    check-cast p3, Ljava/nio/ByteBuffer;

    .line 109
    .line 110
    if-nez p3, :cond_5

    .line 111
    .line 112
    sget-object p3, Lxa0;->a:Lra0;

    .line 113
    .line 114
    const/16 p3, 0x4000

    .line 115
    .line 116
    invoke-static {p3}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 117
    .line 118
    .line 119
    move-result-object p3
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Error; {:try_start_0 .. :try_end_0} :catch_0

    .line 120
    :cond_5
    :try_start_1
    invoke-virtual {p3}, Ljava/nio/ByteBuffer;->array()[B

    .line 121
    .line 122
    .line 123
    move-result-object v2

    .line 124
    iput-object v2, p2, Landroid/graphics/BitmapFactory$Options;->inTempStorage:[B

    .line 125
    .line 126
    invoke-static {p1, v6, p2}, Landroid/graphics/BitmapFactory;->decodeStream(Ljava/io/InputStream;Landroid/graphics/Rect;Landroid/graphics/BitmapFactory$Options;)Landroid/graphics/Bitmap;

    .line 127
    .line 128
    .line 129
    move-result-object p2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 130
    :try_start_2
    invoke-interface {v0, p3}, Lr32;->c(Ljava/lang/Object;)Z
    :try_end_2
    .catch Ljava/lang/IllegalArgumentException; {:try_start_2 .. :try_end_2} :catch_2
    .catch Ljava/lang/RuntimeException; {:try_start_2 .. :try_end_2} :catch_1
    .catch Ljava/lang/Error; {:try_start_2 .. :try_end_2} :catch_0

    .line 131
    .line 132
    .line 133
    if-eqz p0, :cond_8

    .line 134
    .line 135
    if-eq p0, p2, :cond_8

    .line 136
    .line 137
    if-eqz v1, :cond_6

    .line 138
    .line 139
    invoke-interface {v1, p0}, Lke2;->c(Ljava/lang/Object;)V

    .line 140
    .line 141
    .line 142
    :cond_6
    if-eqz p2, :cond_7

    .line 143
    .line 144
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->recycle()V

    .line 145
    .line 146
    .line 147
    :cond_7
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 148
    .line 149
    invoke-direct {p0}, Ljava/lang/IllegalStateException;-><init>()V

    .line 150
    .line 151
    .line 152
    throw p0

    .line 153
    :cond_8
    return-object p2

    .line 154
    :catchall_0
    move-exception p2

    .line 155
    :try_start_3
    invoke-interface {v0, p3}, Lr32;->c(Ljava/lang/Object;)Z

    .line 156
    .line 157
    .line 158
    throw p2
    :try_end_3
    .catch Ljava/lang/IllegalArgumentException; {:try_start_3 .. :try_end_3} :catch_2
    .catch Ljava/lang/RuntimeException; {:try_start_3 .. :try_end_3} :catch_1
    .catch Ljava/lang/Error; {:try_start_3 .. :try_end_3} :catch_0

    .line 159
    :catch_0
    move-exception p1

    .line 160
    if-eqz p0, :cond_9

    .line 161
    .line 162
    if-eqz v1, :cond_9

    .line 163
    .line 164
    invoke-interface {v1, p0}, Lke2;->c(Ljava/lang/Object;)V

    .line 165
    .line 166
    .line 167
    :cond_9
    throw p1

    .line 168
    :catch_1
    move-exception p1

    .line 169
    if-eqz p0, :cond_a

    .line 170
    .line 171
    if-eqz v1, :cond_a

    .line 172
    .line 173
    invoke-interface {v1, p0}, Lke2;->c(Ljava/lang/Object;)V

    .line 174
    .line 175
    .line 176
    :cond_a
    throw p1

    .line 177
    :catch_2
    move-exception p2

    .line 178
    if-eqz p0, :cond_b

    .line 179
    .line 180
    if-eqz v1, :cond_b

    .line 181
    .line 182
    invoke-interface {v1, p0}, Lke2;->c(Ljava/lang/Object;)V

    .line 183
    .line 184
    .line 185
    :cond_b
    :try_start_4
    invoke-virtual {p1}, Ljava/io/InputStream;->reset()V

    .line 186
    .line 187
    .line 188
    invoke-static {p1}, Landroid/graphics/BitmapFactory;->decodeStream(Ljava/io/InputStream;)Landroid/graphics/Bitmap;

    .line 189
    .line 190
    .line 191
    move-result-object p0

    .line 192
    if-eqz p0, :cond_c

    .line 193
    .line 194
    return-object p0

    .line 195
    :cond_c
    throw p2
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_3

    .line 196
    :catch_3
    throw p2
.end method

.method public final g(Ls60;)V
    .locals 7

    .line 1
    iget-object v0, p0, Lcd0;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lkl;

    .line 4
    .line 5
    iget-object v1, p0, Lcd0;->a0:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Lpa;

    .line 8
    .line 9
    instance-of v2, p1, Le62;

    .line 10
    .line 11
    if-eqz v2, :cond_0

    .line 12
    .line 13
    move-object v2, p1

    .line 14
    check-cast v2, Le62;

    .line 15
    .line 16
    iget v3, v2, Le62;->Z:I

    .line 17
    .line 18
    const/high16 v4, -0x80000000

    .line 19
    .line 20
    and-int v5, v3, v4

    .line 21
    .line 22
    if-eqz v5, :cond_0

    .line 23
    .line 24
    sub-int/2addr v3, v4

    .line 25
    iput v3, v2, Le62;->Z:I

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    new-instance v2, Le62;

    .line 29
    .line 30
    invoke-direct {v2, p0, p1}, Le62;-><init>(Lcd0;Ls60;)V

    .line 31
    .line 32
    .line 33
    :goto_0
    iget-object p1, v2, Le62;->X:Ljava/lang/Object;

    .line 34
    .line 35
    iget v3, v2, Le62;->Z:I

    .line 36
    .line 37
    const/4 v4, 0x2

    .line 38
    const/4 v5, 0x1

    .line 39
    sget-object v6, Lq70;->W:Lq70;

    .line 40
    .line 41
    if-eqz v3, :cond_3

    .line 42
    .line 43
    if-eq v3, v5, :cond_2

    .line 44
    .line 45
    if-ne v3, v4, :cond_1

    .line 46
    .line 47
    iget v3, v2, Le62;->W:I

    .line 48
    .line 49
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 50
    .line 51
    .line 52
    goto :goto_4

    .line 53
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 54
    .line 55
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    return-void

    .line 59
    :cond_2
    :try_start_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 60
    .line 61
    .line 62
    goto :goto_2

    .line 63
    :cond_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 64
    .line 65
    .line 66
    :cond_4
    :goto_1
    :try_start_2
    iput v5, v2, Le62;->Z:I

    .line 67
    .line 68
    invoke-virtual {v0, v2}, Lkl;->B(Lq60;)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object p1

    .line 72
    if-eq p1, v6, :cond_7

    .line 73
    .line 74
    :goto_2
    invoke-virtual {v1, p1}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 75
    .line 76
    .line 77
    :cond_5
    invoke-virtual {v1}, Lpa;->isEmpty()Z

    .line 78
    .line 79
    .line 80
    move-result p1

    .line 81
    if-nez p1, :cond_4

    .line 82
    .line 83
    invoke-virtual {v0}, Lkl;->D()Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object p1

    .line 87
    :goto_3
    instance-of v3, p1, Lj00;

    .line 88
    .line 89
    if-nez v3, :cond_6

    .line 90
    .line 91
    invoke-static {p1}, Lk00;->a(Ljava/lang/Object;)V

    .line 92
    .line 93
    .line 94
    invoke-virtual {v1, p1}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 95
    .line 96
    .line 97
    invoke-virtual {v0}, Lkl;->D()Ljava/lang/Object;

    .line 98
    .line 99
    .line 100
    move-result-object p1

    .line 101
    goto :goto_3

    .line 102
    :cond_6
    iget v3, v1, Lpa;->Y:I

    .line 103
    .line 104
    iget-object p1, p0, Lcd0;->X:Ljava/lang/Object;

    .line 105
    .line 106
    check-cast p1, Lrp;

    .line 107
    .line 108
    iput v3, v2, Le62;->W:I

    .line 109
    .line 110
    iput v4, v2, Le62;->Z:I

    .line 111
    .line 112
    invoke-virtual {p1, v1, v2}, Lrp;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object p1

    .line 116
    if-ne p1, v6, :cond_8

    .line 117
    .line 118
    :cond_7
    return-void

    .line 119
    :cond_8
    :goto_4
    iget p1, v1, Lpa;->Y:I
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 120
    .line 121
    if-ne v3, p1, :cond_5

    .line 122
    .line 123
    goto :goto_1

    .line 124
    :catchall_0
    move-exception p1

    .line 125
    invoke-virtual {p0, p1}, Lcd0;->h(Ljava/lang/Throwable;)V

    .line 126
    .line 127
    .line 128
    throw p1
.end method

.method public final get()Ljava/lang/Object;
    .locals 7

    .line 1
    iget-object v0, p0, Lcd0;->W:Ljava/lang/Object;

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
    move-object v2, v0

    .line 10
    check-cast v2, Ljava/util/concurrent/Executor;

    .line 11
    .line 12
    iget-object v0, p0, Lcd0;->X:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v0, Ljavax/inject/Provider;

    .line 15
    .line 16
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    move-object v3, v0

    .line 21
    check-cast v3, Lfs1;

    .line 22
    .line 23
    iget-object v0, p0, Lcd0;->Y:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast v0, Lhi2;

    .line 26
    .line 27
    invoke-virtual {v0}, Lhi2;->get()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    move-object v4, v0

    .line 32
    check-cast v4, Lag3;

    .line 33
    .line 34
    iget-object v0, p0, Lcd0;->Z:Ljava/lang/Object;

    .line 35
    .line 36
    check-cast v0, Ljavax/inject/Provider;

    .line 37
    .line 38
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    move-object v5, v0

    .line 43
    check-cast v5, Lah2;

    .line 44
    .line 45
    iget-object p0, p0, Lcd0;->a0:Ljava/lang/Object;

    .line 46
    .line 47
    check-cast p0, Ljavax/inject/Provider;

    .line 48
    .line 49
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    move-object v6, p0

    .line 54
    check-cast v6, Lah2;

    .line 55
    .line 56
    new-instance v1, Lfc0;

    .line 57
    .line 58
    invoke-direct/range {v1 .. v6}, Lfc0;-><init>(Ljava/util/concurrent/Executor;Lfs1;Lag3;Lah2;Lah2;)V

    .line 59
    .line 60
    .line 61
    return-object v1
.end method

.method public final h(Ljava/lang/Throwable;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcd0;->a0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lpa;

    .line 4
    .line 5
    iget-object v1, p0, Lcd0;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Lkl;

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    invoke-virtual {v1, v2, p1}, Lkl;->c(ZLjava/lang/Throwable;)Z

    .line 11
    .line 12
    .line 13
    move-result p1

    .line 14
    if-eqz p1, :cond_1

    .line 15
    .line 16
    invoke-virtual {v1}, Lkl;->D()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    :goto_0
    instance-of v2, p1, Lj00;

    .line 21
    .line 22
    if-nez v2, :cond_0

    .line 23
    .line 24
    invoke-static {p1}, Lk00;->a(Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {v0, p1}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v1}, Lkl;->D()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    goto :goto_0

    .line 35
    :cond_0
    invoke-virtual {v0}, Lpa;->isEmpty()Z

    .line 36
    .line 37
    .line 38
    move-result p1

    .line 39
    if-nez p1, :cond_1

    .line 40
    .line 41
    iget-object p0, p0, Lcd0;->W:Ljava/lang/Object;

    .line 42
    .line 43
    check-cast p0, Lkotlin/jvm/functions/Function1;

    .line 44
    .line 45
    new-instance p1, Ljava/util/ArrayList;

    .line 46
    .line 47
    invoke-direct {p1, v0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 48
    .line 49
    .line 50
    invoke-interface {p0, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    invoke-virtual {v0}, Lpa;->clear()V

    .line 54
    .line 55
    .line 56
    :cond_1
    return-void
.end method

.method public final i(Ljava/lang/Object;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcd0;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lkl;

    .line 4
    .line 5
    invoke-interface {p0, p1}, Lsj2;->g(Ljava/lang/Object;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    instance-of p0, p0, Lj00;

    .line 10
    .line 11
    xor-int/lit8 p0, p0, 0x1

    .line 12
    .line 13
    return p0
.end method
