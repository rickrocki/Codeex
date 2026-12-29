.class public final Lio;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lot;


# instance fields
.field public final W:Ljava/lang/String;

.field public final X:Landroid/hardware/camera2/CameraCharacteristics;

.field public final Y:Lzp;

.field public final Z:Ljava/util/Set;

.field public final a0:Landroid/util/ArrayMap;

.field public final b0:Landroid/util/ArrayMap;

.field public final c0:Lkotlin/Lazy;

.field public final d0:Lkotlin/Lazy;

.field public final e0:Lkotlin/Lazy;

.field public final f0:Lkotlin/Lazy;

.field public final g0:Lkotlin/Lazy;

.field public final h0:Lkotlin/Lazy;

.field public final i0:Lkotlin/Lazy;

.field public final j0:Lkotlin/Lazy;


# direct methods
.method public constructor <init>(Ljava/lang/String;Landroid/hardware/camera2/CameraCharacteristics;Lzp;Ljava/util/Set;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lio;->W:Ljava/lang/String;

    .line 8
    .line 9
    iput-object p2, p0, Lio;->X:Landroid/hardware/camera2/CameraCharacteristics;

    .line 10
    .line 11
    iput-object p3, p0, Lio;->Y:Lzp;

    .line 12
    .line 13
    iput-object p4, p0, Lio;->Z:Ljava/util/Set;

    .line 14
    .line 15
    new-instance p1, Landroid/util/ArrayMap;

    .line 16
    .line 17
    invoke-direct {p1}, Landroid/util/ArrayMap;-><init>()V

    .line 18
    .line 19
    .line 20
    iput-object p1, p0, Lio;->a0:Landroid/util/ArrayMap;

    .line 21
    .line 22
    new-instance p1, Landroid/util/ArrayMap;

    .line 23
    .line 24
    invoke-direct {p1}, Landroid/util/ArrayMap;-><init>()V

    .line 25
    .line 26
    .line 27
    iput-object p1, p0, Lio;->b0:Landroid/util/ArrayMap;

    .line 28
    .line 29
    new-instance p1, Lho;

    .line 30
    .line 31
    const/4 p2, 0x0

    .line 32
    invoke-direct {p1, p0, p2}, Lho;-><init>(Lio;B)V

    .line 33
    .line 34
    .line 35
    sget-object p2, Llk1;->X:Llk1;

    .line 36
    .line 37
    invoke-static {p2, p1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    iput-object p1, p0, Lio;->c0:Lkotlin/Lazy;

    .line 42
    .line 43
    new-instance p1, Lho;

    .line 44
    .line 45
    const/4 p3, 0x1

    .line 46
    invoke-direct {p1, p0, p3}, Lho;-><init>(Lio;B)V

    .line 47
    .line 48
    .line 49
    invoke-static {p2, p1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    iput-object p1, p0, Lio;->d0:Lkotlin/Lazy;

    .line 54
    .line 55
    new-instance p1, Lho;

    .line 56
    .line 57
    const/4 p3, 0x2

    .line 58
    invoke-direct {p1, p0, p3}, Lho;-><init>(Lio;B)V

    .line 59
    .line 60
    .line 61
    invoke-static {p2, p1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 62
    .line 63
    .line 64
    move-result-object p1

    .line 65
    iput-object p1, p0, Lio;->e0:Lkotlin/Lazy;

    .line 66
    .line 67
    new-instance p1, Lho;

    .line 68
    .line 69
    const/4 p3, 0x3

    .line 70
    invoke-direct {p1, p0, p3}, Lho;-><init>(Lio;B)V

    .line 71
    .line 72
    .line 73
    invoke-static {p2, p1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 74
    .line 75
    .line 76
    move-result-object p1

    .line 77
    iput-object p1, p0, Lio;->f0:Lkotlin/Lazy;

    .line 78
    .line 79
    new-instance p1, Lho;

    .line 80
    .line 81
    const/4 p3, 0x4

    .line 82
    invoke-direct {p1, p0, p3}, Lho;-><init>(Lio;B)V

    .line 83
    .line 84
    .line 85
    invoke-static {p2, p1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 86
    .line 87
    .line 88
    move-result-object p1

    .line 89
    iput-object p1, p0, Lio;->g0:Lkotlin/Lazy;

    .line 90
    .line 91
    new-instance p1, Lho;

    .line 92
    .line 93
    const/4 p3, 0x5

    .line 94
    invoke-direct {p1, p0, p3}, Lho;-><init>(Lio;B)V

    .line 95
    .line 96
    .line 97
    invoke-static {p2, p1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 98
    .line 99
    .line 100
    move-result-object p1

    .line 101
    iput-object p1, p0, Lio;->h0:Lkotlin/Lazy;

    .line 102
    .line 103
    new-instance p1, Lho;

    .line 104
    .line 105
    const/4 p3, 0x6

    .line 106
    invoke-direct {p1, p0, p3}, Lho;-><init>(Lio;B)V

    .line 107
    .line 108
    .line 109
    invoke-static {p2, p1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 110
    .line 111
    .line 112
    move-result-object p1

    .line 113
    iput-object p1, p0, Lio;->i0:Lkotlin/Lazy;

    .line 114
    .line 115
    new-instance p1, Lho;

    .line 116
    .line 117
    const/4 p3, 0x7

    .line 118
    invoke-direct {p1, p0, p3}, Lho;-><init>(Lio;B)V

    .line 119
    .line 120
    .line 121
    invoke-static {p2, p1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 122
    .line 123
    .line 124
    move-result-object p1

    .line 125
    iput-object p1, p0, Lio;->j0:Lkotlin/Lazy;

    .line 126
    .line 127
    return-void
.end method


# virtual methods
.method public final c(Ljava/lang/Class;)Ljava/lang/Object;
    .locals 1

    .line 1
    const-class v0, Landroid/hardware/camera2/CameraCharacteristics;

    .line 2
    .line 3
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    if-eqz p1, :cond_0

    .line 8
    .line 9
    iget-object p0, p0, Lio;->X:Landroid/hardware/camera2/CameraCharacteristics;

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    return-object p0
.end method

.method public final g(I)Lfo;
    .locals 5

    .line 1
    iget-object v0, p0, Lio;->b0:Landroid/util/ArrayMap;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lio;->b0:Landroid/util/ArrayMap;

    .line 5
    .line 6
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 7
    .line 8
    .line 9
    move-result-object v2

    .line 10
    invoke-virtual {v1, v2}, Landroid/util/ArrayMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    check-cast v1, Lfo;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 15
    .line 16
    monitor-exit v0

    .line 17
    if-eqz v1, :cond_0

    .line 18
    .line 19
    return-object v1

    .line 20
    :cond_0
    iget-object v0, p0, Lio;->Y:Lzp;

    .line 21
    .line 22
    iget-object v1, p0, Lio;->W:Ljava/lang/String;

    .line 23
    .line 24
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 28
    .line 29
    const/16 v3, 0x1f

    .line 30
    .line 31
    if-lt v2, v3, :cond_5

    .line 32
    .line 33
    invoke-static {v1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    new-instance v3, Ljava/lang/StringBuilder;

    .line 38
    .line 39
    invoke-direct {v3, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    const-string v2, "#awaitExtensionMetadata("

    .line 43
    .line 44
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    const-string v2, ")"

    .line 51
    .line 52
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object v2

    .line 59
    :try_start_1
    invoke-static {v2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    iget-object v2, v0, Lzp;->f:Landroid/util/ArrayMap;

    .line 63
    .line 64
    monitor-enter v2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 65
    :try_start_2
    iget-object v3, v0, Lzp;->f:Landroid/util/ArrayMap;

    .line 66
    .line 67
    invoke-virtual {v3, v1}, Landroid/util/ArrayMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object v3

    .line 71
    check-cast v3, Landroid/util/ArrayMap;

    .line 72
    .line 73
    if-eqz v3, :cond_1

    .line 74
    .line 75
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 76
    .line 77
    .line 78
    move-result-object v4

    .line 79
    invoke-virtual {v3, v4}, Landroid/util/ArrayMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 80
    .line 81
    .line 82
    move-result-object v3

    .line 83
    check-cast v3, Lfo;

    .line 84
    .line 85
    goto :goto_0

    .line 86
    :cond_1
    const/4 v3, 0x0

    .line 87
    :goto_0
    if-nez v3, :cond_3

    .line 88
    .line 89
    invoke-virtual {v0}, Lzp;->f()Z

    .line 90
    .line 91
    .line 92
    move-result v3

    .line 93
    if-nez v3, :cond_4

    .line 94
    .line 95
    const/4 v3, 0x0

    .line 96
    invoke-virtual {v0, p1, v1, v3}, Lzp;->b(ILjava/lang/String;Z)Lfo;

    .line 97
    .line 98
    .line 99
    move-result-object v3

    .line 100
    iget-object v4, v0, Lzp;->f:Landroid/util/ArrayMap;

    .line 101
    .line 102
    invoke-virtual {v4, v1}, Landroid/util/ArrayMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 103
    .line 104
    .line 105
    move-result-object v4

    .line 106
    check-cast v4, Landroid/util/ArrayMap;

    .line 107
    .line 108
    if-nez v4, :cond_2

    .line 109
    .line 110
    new-instance v4, Landroid/util/ArrayMap;

    .line 111
    .line 112
    invoke-direct {v4}, Landroid/util/ArrayMap;-><init>()V

    .line 113
    .line 114
    .line 115
    iget-object v0, v0, Lzp;->f:Landroid/util/ArrayMap;

    .line 116
    .line 117
    invoke-virtual {v0, v1, v4}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 118
    .line 119
    .line 120
    :cond_2
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 121
    .line 122
    .line 123
    move-result-object v0

    .line 124
    invoke-virtual {v4, v0, v3}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 125
    .line 126
    .line 127
    :cond_3
    :try_start_3
    monitor-exit v2

    .line 128
    goto :goto_1

    .line 129
    :cond_4
    monitor-exit v2

    .line 130
    const/4 v2, 0x1

    .line 131
    invoke-virtual {v0, p1, v1, v2}, Lzp;->b(ILjava/lang/String;Z)Lfo;

    .line 132
    .line 133
    .line 134
    move-result-object v3
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 135
    :goto_1
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 136
    .line 137
    .line 138
    iget-object v0, p0, Lio;->b0:Landroid/util/ArrayMap;

    .line 139
    .line 140
    monitor-enter v0

    .line 141
    :try_start_4
    iget-object p0, p0, Lio;->b0:Landroid/util/ArrayMap;

    .line 142
    .line 143
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 144
    .line 145
    .line 146
    move-result-object p1

    .line 147
    invoke-virtual {p0, p1, v3}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 148
    .line 149
    .line 150
    monitor-exit v0

    .line 151
    return-object v3

    .line 152
    :catchall_0
    move-exception p0

    .line 153
    monitor-exit v0

    .line 154
    throw p0

    .line 155
    :catchall_1
    move-exception p0

    .line 156
    :try_start_5
    monitor-exit v2

    .line 157
    throw p0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 158
    :catchall_2
    move-exception p0

    .line 159
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 160
    .line 161
    .line 162
    throw p0

    .line 163
    :cond_5
    new-instance p0, Ljava/lang/Exception;

    .line 164
    .line 165
    const-string p1, "Extension sessions are only supported on Android S or higher. Device SDK is "

    .line 166
    .line 167
    invoke-static {v2, p1}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 168
    .line 169
    .line 170
    move-result-object p1

    .line 171
    invoke-direct {p0, p1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 172
    .line 173
    .line 174
    throw p0

    .line 175
    :catchall_3
    move-exception p0

    .line 176
    monitor-exit v0

    .line 177
    throw p0
.end method

.method public final h(Ljava/lang/String;)Lot;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lio;->g0:Lkotlin/Lazy;

    .line 5
    .line 6
    invoke-interface {v0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    check-cast v0, Ljava/util/Set;

    .line 11
    .line 12
    new-instance v1, Lws;

    .line 13
    .line 14
    invoke-direct {v1, p1}, Lws;-><init>(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    invoke-interface {v0, v1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-eqz v0, :cond_0

    .line 22
    .line 23
    iget-object p0, p0, Lio;->Y:Lzp;

    .line 24
    .line 25
    invoke-virtual {p0, p1}, Lzp;->a(Ljava/lang/String;)Lot;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0

    .line 30
    :cond_0
    invoke-static {p1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    const-string v0, " is not a valid physical camera on "

    .line 35
    .line 36
    invoke-static {v0, p0, p1}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    const/4 p0, 0x0

    .line 40
    return-object p0
.end method

.method public final i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-object v0, p0, Lio;->Z:Ljava/util/Set;

    .line 2
    .line 3
    invoke-interface {v0, p1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    iget-object p0, p0, Lio;->X:Landroid/hardware/camera2/CameraCharacteristics;

    .line 11
    .line 12
    :try_start_0
    invoke-virtual {p0, p1}, Landroid/hardware/camera2/CameraCharacteristics;->get(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/AssertionError; {:try_start_0 .. :try_end_0} :catch_0

    .line 16
    return-object p0

    .line 17
    :catch_0
    const-string p0, "Failed to get characteristic for "

    .line 18
    .line 19
    const-string v0, ": Framework throw an AssertionError"

    .line 20
    .line 21
    invoke-static {p1, v0, p0}, Lkk;->f(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-object v1

    .line 25
    :cond_0
    iget-object v0, p0, Lio;->a0:Landroid/util/ArrayMap;

    .line 26
    .line 27
    monitor-enter v0

    .line 28
    :try_start_1
    iget-object v2, p0, Lio;->a0:Landroid/util/ArrayMap;

    .line 29
    .line 30
    invoke-virtual {v2, p1}, Landroid/util/ArrayMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 34
    monitor-exit v0

    .line 35
    if-nez v2, :cond_2

    .line 36
    .line 37
    iget-object v0, p0, Lio;->X:Landroid/hardware/camera2/CameraCharacteristics;

    .line 38
    .line 39
    :try_start_2
    invoke-virtual {v0, p1}, Landroid/hardware/camera2/CameraCharacteristics;->get(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v0
    :try_end_2
    .catch Ljava/lang/AssertionError; {:try_start_2 .. :try_end_2} :catch_1

    .line 43
    if-eqz v0, :cond_1

    .line 44
    .line 45
    iget-object v1, p0, Lio;->a0:Landroid/util/ArrayMap;

    .line 46
    .line 47
    monitor-enter v1

    .line 48
    :try_start_3
    iget-object p0, p0, Lio;->a0:Landroid/util/ArrayMap;

    .line 49
    .line 50
    invoke-virtual {p0, p1, v0}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 51
    .line 52
    .line 53
    monitor-exit v1

    .line 54
    return-object v0

    .line 55
    :catchall_0
    move-exception p0

    .line 56
    monitor-exit v1

    .line 57
    throw p0

    .line 58
    :cond_1
    return-object v0

    .line 59
    :catch_1
    const-string p0, "Failed to get characteristic for "

    .line 60
    .line 61
    const-string v0, ": Framework throw an AssertionError"

    .line 62
    .line 63
    invoke-static {p1, v0, p0}, Lkk;->f(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    return-object v1

    .line 67
    :cond_2
    return-object v2

    .line 68
    :catchall_1
    move-exception p0

    .line 69
    monitor-exit v0

    .line 70
    throw p0
.end method
