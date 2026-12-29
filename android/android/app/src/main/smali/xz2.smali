.class public final Lxz2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lix1;


# static fields
.field public static final g0:[Ljava/lang/String;


# instance fields
.field public W:Z

.field public final X:Ljava/util/concurrent/atomic/AtomicBoolean;

.field public final Y:Ljava/lang/Object;

.field public final Z:Ljava/lang/Object;

.field public a0:Ljava/lang/Object;

.field public b0:Ljava/io/Serializable;

.field public final c0:Ljava/lang/Object;

.field public final d0:Ljava/lang/Object;

.field public e0:Ljava/lang/Object;

.field public f0:Ljava/lang/Object;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    const-string v0, "UPDATE"

    .line 2
    .line 3
    const-string v1, "DELETE"

    .line 4
    .line 5
    const-string v2, "INSERT"

    .line 6
    .line 7
    filled-new-array {v2, v0, v1}, [Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    sput-object v0, Lxz2;->g0:[Ljava/lang/String;

    .line 12
    .line 13
    return-void
.end method

.method public constructor <init>(Lcb2;Ln60;Ljava/util/List;Landroid/content/Context;)V
    .locals 3

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 195
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 196
    new-instance v0, Ljava/lang/Object;

    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    iput-object v0, p0, Lxz2;->Y:Ljava/lang/Object;

    .line 197
    new-instance v0, Ljava/util/concurrent/CopyOnWriteArrayList;

    invoke-direct {v0}, Ljava/util/concurrent/CopyOnWriteArrayList;-><init>()V

    iput-object v0, p0, Lxz2;->Z:Ljava/lang/Object;

    const/4 v0, 0x0

    .line 198
    iput-object v0, p0, Lxz2;->b0:Ljava/io/Serializable;

    const/4 v0, 0x0

    .line 199
    iput-boolean v0, p0, Lxz2;->W:Z

    .line 200
    new-instance v1, Ljava/util/ArrayList;

    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 201
    invoke-interface {p3}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object p3

    :goto_0
    invoke-interface {p3}, Ljava/util/Iterator;->hasNext()Z

    move-result v2

    if-eqz v2, :cond_0

    invoke-interface {p3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Ljava/lang/String;

    .line 202
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-static {v2}, Ljx3;->a(Ljava/lang/String;)Lys;

    move-result-object v2

    .line 203
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    goto :goto_0

    .line 204
    :cond_0
    iput-object v1, p0, Lxz2;->a0:Ljava/lang/Object;

    .line 205
    iput-object p1, p0, Lxz2;->c0:Ljava/lang/Object;

    .line 206
    iput-object p2, p0, Lxz2;->d0:Ljava/lang/Object;

    .line 207
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    invoke-direct {p1, v0}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    iput-object p1, p0, Lxz2;->X:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 208
    const-string p1, "camera"

    invoke-virtual {p4, p1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object p1

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    check-cast p1, Landroid/hardware/camera2/CameraManager;

    iput-object p1, p0, Lxz2;->f0:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lwf2;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;[Ljava/lang/String;ZLc21;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lxz2;->Y:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p2, p0, Lxz2;->Z:Ljava/lang/Object;

    .line 7
    .line 8
    iput-boolean p5, p0, Lxz2;->W:Z

    .line 9
    .line 10
    iput-object p6, p0, Lxz2;->b0:Ljava/io/Serializable;

    .line 11
    .line 12
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 13
    .line 14
    const/4 p2, 0x0

    .line 15
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 16
    .line 17
    .line 18
    iput-object p1, p0, Lxz2;->X:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 19
    .line 20
    new-instance p1, Lji1;

    .line 21
    .line 22
    const/16 p3, 0x19

    .line 23
    .line 24
    invoke-direct {p1, p3}, Lji1;-><init>(B)V

    .line 25
    .line 26
    .line 27
    iput-object p1, p0, Lxz2;->f0:Ljava/lang/Object;

    .line 28
    .line 29
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 30
    .line 31
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 32
    .line 33
    .line 34
    iput-object p1, p0, Lxz2;->a0:Ljava/lang/Object;

    .line 35
    .line 36
    array-length p1, p4

    .line 37
    new-array p3, p1, [Ljava/lang/String;

    .line 38
    .line 39
    :goto_0
    if-ge p2, p1, :cond_2

    .line 40
    .line 41
    aget-object p5, p4, p2

    .line 42
    .line 43
    sget-object p6, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 44
    .line 45
    invoke-virtual {p5, p6}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object p5

    .line 49
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 50
    .line 51
    .line 52
    iget-object v0, p0, Lxz2;->a0:Ljava/lang/Object;

    .line 53
    .line 54
    check-cast v0, Ljava/util/LinkedHashMap;

    .line 55
    .line 56
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    invoke-interface {v0, p5, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    iget-object v0, p0, Lxz2;->Z:Ljava/lang/Object;

    .line 64
    .line 65
    check-cast v0, Ljava/util/LinkedHashMap;

    .line 66
    .line 67
    aget-object v1, p4, p2

    .line 68
    .line 69
    invoke-virtual {v0, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    check-cast v0, Ljava/lang/String;

    .line 74
    .line 75
    if-eqz v0, :cond_0

    .line 76
    .line 77
    invoke-virtual {v0, p6}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object p6

    .line 81
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 82
    .line 83
    .line 84
    goto :goto_1

    .line 85
    :cond_0
    const/4 p6, 0x0

    .line 86
    :goto_1
    if-eqz p6, :cond_1

    .line 87
    .line 88
    move-object p5, p6

    .line 89
    :cond_1
    aput-object p5, p3, p2

    .line 90
    .line 91
    add-int/lit8 p2, p2, 0x1

    .line 92
    .line 93
    goto :goto_0

    .line 94
    :cond_2
    iput-object p3, p0, Lxz2;->c0:Ljava/lang/Object;

    .line 95
    .line 96
    iget-object p1, p0, Lxz2;->Z:Ljava/lang/Object;

    .line 97
    .line 98
    check-cast p1, Ljava/util/LinkedHashMap;

    .line 99
    .line 100
    invoke-virtual {p1}, Ljava/util/LinkedHashMap;->entrySet()Ljava/util/Set;

    .line 101
    .line 102
    .line 103
    move-result-object p1

    .line 104
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 105
    .line 106
    .line 107
    move-result-object p1

    .line 108
    :cond_3
    :goto_2
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 109
    .line 110
    .line 111
    move-result p2

    .line 112
    if-eqz p2, :cond_4

    .line 113
    .line 114
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 115
    .line 116
    .line 117
    move-result-object p2

    .line 118
    check-cast p2, Ljava/util/Map$Entry;

    .line 119
    .line 120
    invoke-interface {p2}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object p3

    .line 124
    check-cast p3, Ljava/lang/String;

    .line 125
    .line 126
    sget-object p4, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 127
    .line 128
    invoke-virtual {p3, p4}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object p3

    .line 132
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 133
    .line 134
    .line 135
    iget-object p5, p0, Lxz2;->a0:Ljava/lang/Object;

    .line 136
    .line 137
    check-cast p5, Ljava/util/LinkedHashMap;

    .line 138
    .line 139
    invoke-interface {p5, p3}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 140
    .line 141
    .line 142
    move-result p5

    .line 143
    if-eqz p5, :cond_3

    .line 144
    .line 145
    invoke-interface {p2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 146
    .line 147
    .line 148
    move-result-object p2

    .line 149
    check-cast p2, Ljava/lang/String;

    .line 150
    .line 151
    invoke-virtual {p2, p4}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 152
    .line 153
    .line 154
    move-result-object p2

    .line 155
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 156
    .line 157
    .line 158
    iget-object p4, p0, Lxz2;->a0:Ljava/lang/Object;

    .line 159
    .line 160
    check-cast p4, Ljava/util/LinkedHashMap;

    .line 161
    .line 162
    invoke-static {p4, p3}, Lfp1;->a(Ljava/util/Map;Ljava/lang/Object;)Ljava/lang/Object;

    .line 163
    .line 164
    .line 165
    move-result-object p3

    .line 166
    invoke-interface {p4, p2, p3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 167
    .line 168
    .line 169
    goto :goto_2

    .line 170
    :cond_4
    new-instance p1, Llx1;

    .line 171
    .line 172
    iget-object p2, p0, Lxz2;->c0:Ljava/lang/Object;

    .line 173
    .line 174
    check-cast p2, [Ljava/lang/String;

    .line 175
    .line 176
    array-length p2, p2

    .line 177
    invoke-direct {p1, p2}, Llx1;-><init>(I)V

    .line 178
    .line 179
    .line 180
    iput-object p1, p0, Lxz2;->d0:Ljava/lang/Object;

    .line 181
    .line 182
    new-instance p1, Lna0;

    .line 183
    .line 184
    iget-object p2, p0, Lxz2;->c0:Ljava/lang/Object;

    .line 185
    .line 186
    check-cast p2, [Ljava/lang/String;

    .line 187
    .line 188
    array-length p2, p2

    .line 189
    invoke-direct {p1, p2}, Lna0;-><init>(I)V

    .line 190
    .line 191
    .line 192
    iput-object p1, p0, Lxz2;->e0:Ljava/lang/Object;

    .line 193
    .line 194
    return-void
.end method


# virtual methods
.method public final a(Lq32;Ls60;)Ljava/lang/Object;
    .locals 4

    .line 1
    instance-of v0, p2, Lrz2;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lrz2;

    .line 7
    .line 8
    iget v1, v0, Lrz2;->Z:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lrz2;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lrz2;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lrz2;-><init>(Lxz2;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p0, v0, Lrz2;->X:Ljava/lang/Object;

    .line 26
    .line 27
    iget p2, v0, Lrz2;->Z:I

    .line 28
    .line 29
    const/4 v1, 0x2

    .line 30
    const/4 v2, 0x1

    .line 31
    sget-object v3, Lq70;->W:Lq70;

    .line 32
    .line 33
    if-eqz p2, :cond_3

    .line 34
    .line 35
    if-eq p2, v2, :cond_2

    .line 36
    .line 37
    if-ne p2, v1, :cond_1

    .line 38
    .line 39
    iget-object p1, v0, Lrz2;->W:Ljava/lang/Object;

    .line 40
    .line 41
    check-cast p1, Ljava/util/Set;

    .line 42
    .line 43
    invoke-static {p0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    return-object p1

    .line 47
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 48
    .line 49
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    const/4 p0, 0x0

    .line 53
    return-object p0

    .line 54
    :cond_2
    iget-object p1, v0, Lrz2;->W:Ljava/lang/Object;

    .line 55
    .line 56
    check-cast p1, Lq32;

    .line 57
    .line 58
    invoke-static {p0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 59
    .line 60
    .line 61
    goto :goto_1

    .line 62
    :cond_3
    invoke-static {p0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 63
    .line 64
    .line 65
    new-instance p0, Lbb2;

    .line 66
    .line 67
    const/16 p2, 0xe

    .line 68
    .line 69
    invoke-direct {p0, p2}, Lbb2;-><init>(B)V

    .line 70
    .line 71
    .line 72
    iput-object p1, v0, Lrz2;->W:Ljava/lang/Object;

    .line 73
    .line 74
    iput v2, v0, Lrz2;->Z:I

    .line 75
    .line 76
    const-string p2, "SELECT * FROM room_table_modification_log WHERE invalidated = 1"

    .line 77
    .line 78
    invoke-interface {p1, p2, p0, v0}, Lq32;->a(Ljava/lang/String;Lkotlin/jvm/functions/Function1;Ls60;)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    if-eq p0, v3, :cond_4

    .line 83
    .line 84
    :goto_1
    check-cast p0, Ljava/util/Set;

    .line 85
    .line 86
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 87
    .line 88
    .line 89
    move-result p2

    .line 90
    if-nez p2, :cond_5

    .line 91
    .line 92
    iput-object p0, v0, Lrz2;->W:Ljava/lang/Object;

    .line 93
    .line 94
    iput v1, v0, Lrz2;->Z:I

    .line 95
    .line 96
    const-string p2, "UPDATE room_table_modification_log SET invalidated = 0 WHERE invalidated = 1"

    .line 97
    .line 98
    invoke-static {p1, p2, v0}, Lzy3;->b(Lq32;Ljava/lang/String;Ls60;)Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object p1

    .line 102
    if-ne p1, v3, :cond_5

    .line 103
    .line 104
    :cond_4
    return-object v3

    .line 105
    :cond_5
    return-object p0
.end method

.method public final b(Ls60;)Ljava/lang/Object;
    .locals 11

    .line 1
    iget-object v0, p0, Lxz2;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lwf2;

    .line 4
    .line 5
    instance-of v1, p1, Lsz2;

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    move-object v1, p1

    .line 10
    check-cast v1, Lsz2;

    .line 11
    .line 12
    iget v2, v1, Lsz2;->Z:I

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
    iput v2, v1, Lsz2;->Z:I

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    new-instance v1, Lsz2;

    .line 25
    .line 26
    invoke-direct {v1, p0, p1}, Lsz2;-><init>(Lxz2;Ls60;)V

    .line 27
    .line 28
    .line 29
    :goto_0
    iget-object p1, v1, Lsz2;->X:Ljava/lang/Object;

    .line 30
    .line 31
    iget v2, v1, Lsz2;->Z:I

    .line 32
    .line 33
    const/4 v3, 0x0

    .line 34
    const/4 v4, 0x0

    .line 35
    const/4 v5, 0x1

    .line 36
    if-eqz v2, :cond_2

    .line 37
    .line 38
    if-ne v2, v5, :cond_1

    .line 39
    .line 40
    iget-object v0, v1, Lsz2;->W:Lmj3;

    .line 41
    .line 42
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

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
    iget-object p1, v0, Lwf2;->g:Lmj3;

    .line 56
    .line 57
    invoke-virtual {p1}, Lmj3;->n()Z

    .line 58
    .line 59
    .line 60
    move-result v2

    .line 61
    sget-object v6, Lyk0;->W:Lyk0;

    .line 62
    .line 63
    if-eqz v2, :cond_b

    .line 64
    .line 65
    :try_start_1
    iget-object v2, p0, Lxz2;->X:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 66
    .line 67
    invoke-virtual {v2, v5, v4}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 68
    .line 69
    .line 70
    move-result v2

    .line 71
    if-eqz v2, :cond_3

    .line 72
    .line 73
    iget-object v2, p0, Lxz2;->f0:Ljava/lang/Object;

    .line 74
    .line 75
    check-cast v2, Lsy0;

    .line 76
    .line 77
    invoke-interface {v2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object v2

    .line 81
    check-cast v2, Ljava/lang/Boolean;

    .line 82
    .line 83
    invoke-virtual {v2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 84
    .line 85
    .line 86
    move-result v2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 87
    if-nez v2, :cond_4

    .line 88
    .line 89
    :cond_3
    invoke-virtual {p1}, Lmj3;->D()V

    .line 90
    .line 91
    .line 92
    return-object v6

    .line 93
    :cond_4
    :try_start_2
    new-instance v2, Lwy;

    .line 94
    .line 95
    const/4 v6, 0x3

    .line 96
    invoke-direct {v2, p0, v3, v6}, Lwy;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 97
    .line 98
    .line 99
    iput-object p1, v1, Lsz2;->W:Lmj3;

    .line 100
    .line 101
    iput v5, v1, Lsz2;->Z:I

    .line 102
    .line 103
    invoke-virtual {v0, v4, v2, v1}, Lwf2;->k(ZLkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    move-result-object v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 107
    sget-object v1, Lq70;->W:Lq70;

    .line 108
    .line 109
    if-ne v0, v1, :cond_5

    .line 110
    .line 111
    return-object v1

    .line 112
    :cond_5
    move-object v10, v0

    .line 113
    move-object v0, p1

    .line 114
    move-object p1, v10

    .line 115
    :goto_1
    :try_start_3
    check-cast p1, Ljava/util/Set;

    .line 116
    .line 117
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 118
    .line 119
    .line 120
    move-result v1

    .line 121
    if-nez v1, :cond_a

    .line 122
    .line 123
    iget-object v1, p0, Lxz2;->e0:Ljava/lang/Object;

    .line 124
    .line 125
    check-cast v1, Lna0;

    .line 126
    .line 127
    invoke-interface {p1}, Ljava/util/Set;->isEmpty()Z

    .line 128
    .line 129
    .line 130
    move-result v2

    .line 131
    if-nez v2, :cond_9

    .line 132
    .line 133
    iget-object v1, v1, Lna0;->a:Lso2;

    .line 134
    .line 135
    :cond_6
    invoke-virtual {v1}, Lso2;->h()Ljava/lang/Object;

    .line 136
    .line 137
    .line 138
    move-result-object v2

    .line 139
    move-object v3, v2

    .line 140
    check-cast v3, [I

    .line 141
    .line 142
    array-length v6, v3

    .line 143
    new-array v7, v6, [I

    .line 144
    .line 145
    move v8, v4

    .line 146
    :goto_2
    if-ge v8, v6, :cond_8

    .line 147
    .line 148
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 149
    .line 150
    .line 151
    move-result-object v9

    .line 152
    invoke-interface {p1, v9}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 153
    .line 154
    .line 155
    move-result v9

    .line 156
    if-eqz v9, :cond_7

    .line 157
    .line 158
    aget v9, v3, v8

    .line 159
    .line 160
    add-int/2addr v9, v5

    .line 161
    goto :goto_3

    .line 162
    :cond_7
    aget v9, v3, v8

    .line 163
    .line 164
    :goto_3
    aput v9, v7, v8

    .line 165
    .line 166
    add-int/lit8 v8, v8, 0x1

    .line 167
    .line 168
    goto :goto_2

    .line 169
    :cond_8
    invoke-virtual {v1, v2, v7}, Lso2;->g(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 170
    .line 171
    .line 172
    move-result v2

    .line 173
    if-eqz v2, :cond_6

    .line 174
    .line 175
    :cond_9
    iget-object p0, p0, Lxz2;->b0:Ljava/io/Serializable;

    .line 176
    .line 177
    check-cast p0, Lc21;

    .line 178
    .line 179
    invoke-virtual {p0, p1}, Lc21;->invoke(Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 180
    .line 181
    .line 182
    :cond_a
    invoke-virtual {v0}, Lmj3;->D()V

    .line 183
    .line 184
    .line 185
    return-object p1

    .line 186
    :catchall_0
    move-exception p0

    .line 187
    goto :goto_5

    .line 188
    :goto_4
    move-object v0, p1

    .line 189
    goto :goto_5

    .line 190
    :catchall_1
    move-exception p0

    .line 191
    goto :goto_4

    .line 192
    :goto_5
    invoke-virtual {v0}, Lmj3;->D()V

    .line 193
    .line 194
    .line 195
    throw p0

    .line 196
    :cond_b
    return-object v6
.end method

.method public final c()V
    .locals 6

    .line 1
    iget-object v0, p0, Lxz2;->X:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    invoke-virtual {v0, v1, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    const-string v1, "PipePresenceSrc"

    .line 10
    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    const-string p0, "Monitoring is already active. Ignoring redundant start call."

    .line 14
    .line 15
    invoke-static {v1, p0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    const-string v0, "Starting to collect camera ID flow."

    .line 20
    .line 21
    invoke-static {v1, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 22
    .line 23
    .line 24
    iget-object v0, p0, Lxz2;->e0:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast v0, Lgo2;

    .line 27
    .line 28
    const/4 v1, 0x0

    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    invoke-virtual {v0, v1}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 32
    .line 33
    .line 34
    :cond_1
    new-instance v0, Lmc2;

    .line 35
    .line 36
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 37
    .line 38
    .line 39
    iput-boolean v2, v0, Lmc2;->W:Z

    .line 40
    .line 41
    iget-object v2, p0, Lxz2;->c0:Ljava/lang/Object;

    .line 42
    .line 43
    check-cast v2, Lcb2;

    .line 44
    .line 45
    new-instance v3, La93;

    .line 46
    .line 47
    const/16 v4, 0x16

    .line 48
    .line 49
    invoke-direct {v3, v2, v4}, La93;-><init>(Ljava/lang/Object;B)V

    .line 50
    .line 51
    .line 52
    new-instance v2, Lon;

    .line 53
    .line 54
    const/4 v4, 0x7

    .line 55
    invoke-direct {v2, p0, v0, v1, v4}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 56
    .line 57
    .line 58
    new-instance v0, Ltl0;

    .line 59
    .line 60
    const/16 v5, 0x8

    .line 61
    .line 62
    invoke-direct {v0, v3, v2, v5}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 63
    .line 64
    .line 65
    new-instance v2, Lp22;

    .line 66
    .line 67
    invoke-direct {v2, p0, v1}, Lp22;-><init>(Lxz2;Lq60;)V

    .line 68
    .line 69
    .line 70
    new-instance v3, Ltl0;

    .line 71
    .line 72
    const/4 v5, 0x5

    .line 73
    invoke-direct {v3, v0, v2, v5}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 74
    .line 75
    .line 76
    iget-object v0, p0, Lxz2;->d0:Ljava/lang/Object;

    .line 77
    .line 78
    check-cast v0, Ln60;

    .line 79
    .line 80
    new-instance v2, Lt2;

    .line 81
    .line 82
    invoke-direct {v2, v3, v1, v4}, Lt2;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 83
    .line 84
    .line 85
    const/4 v3, 0x3

    .line 86
    invoke-static {v0, v1, v1, v2, v3}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 87
    .line 88
    .line 89
    move-result-object v0

    .line 90
    iput-object v0, p0, Lxz2;->e0:Ljava/lang/Object;

    .line 91
    .line 92
    return-void
.end method

.method public final d(Lq32;ILs60;)Ljava/lang/Object;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p2

    .line 6
    .line 7
    move-object/from16 v3, p3

    .line 8
    .line 9
    instance-of v4, v3, Ltz2;

    .line 10
    .line 11
    if-eqz v4, :cond_0

    .line 12
    .line 13
    move-object v4, v3

    .line 14
    check-cast v4, Ltz2;

    .line 15
    .line 16
    iget v5, v4, Ltz2;->e0:I

    .line 17
    .line 18
    const/high16 v6, -0x80000000

    .line 19
    .line 20
    and-int v7, v5, v6

    .line 21
    .line 22
    if-eqz v7, :cond_0

    .line 23
    .line 24
    sub-int/2addr v5, v6

    .line 25
    iput v5, v4, Ltz2;->e0:I

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    new-instance v4, Ltz2;

    .line 29
    .line 30
    invoke-direct {v4, v0, v3}, Ltz2;-><init>(Lxz2;Ls60;)V

    .line 31
    .line 32
    .line 33
    :goto_0
    iget-object v3, v4, Ltz2;->c0:Ljava/lang/Object;

    .line 34
    .line 35
    iget v5, v4, Ltz2;->e0:I

    .line 36
    .line 37
    const/4 v6, 0x2

    .line 38
    const/4 v7, 0x1

    .line 39
    sget-object v8, Lq70;->W:Lq70;

    .line 40
    .line 41
    if-eqz v5, :cond_3

    .line 42
    .line 43
    if-eq v5, v7, :cond_2

    .line 44
    .line 45
    if-ne v5, v6, :cond_1

    .line 46
    .line 47
    iget-byte v1, v4, Ltz2;->b0:B

    .line 48
    .line 49
    iget v2, v4, Ltz2;->a0:I

    .line 50
    .line 51
    iget v5, v4, Ltz2;->Z:I

    .line 52
    .line 53
    iget-object v9, v4, Ltz2;->Y:[Ljava/lang/String;

    .line 54
    .line 55
    iget-object v10, v4, Ltz2;->X:Ljava/lang/String;

    .line 56
    .line 57
    iget-object v11, v4, Ltz2;->W:Lq32;

    .line 58
    .line 59
    invoke-static {v3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    move/from16 p3, v7

    .line 63
    .line 64
    goto/16 :goto_4

    .line 65
    .line 66
    :cond_1
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 67
    .line 68
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    const/4 v0, 0x0

    .line 72
    return-object v0

    .line 73
    :cond_2
    iget v1, v4, Ltz2;->Z:I

    .line 74
    .line 75
    iget-object v2, v4, Ltz2;->W:Lq32;

    .line 76
    .line 77
    invoke-static {v3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 78
    .line 79
    .line 80
    move-object/from16 v16, v2

    .line 81
    .line 82
    move v2, v1

    .line 83
    move-object/from16 v1, v16

    .line 84
    .line 85
    goto :goto_1

    .line 86
    :cond_3
    invoke-static {v3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 87
    .line 88
    .line 89
    new-instance v3, Ljava/lang/StringBuilder;

    .line 90
    .line 91
    const-string v5, "INSERT OR IGNORE INTO room_table_modification_log VALUES("

    .line 92
    .line 93
    invoke-direct {v3, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 94
    .line 95
    .line 96
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    const-string v5, ", 0)"

    .line 100
    .line 101
    invoke-virtual {v3, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 102
    .line 103
    .line 104
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object v3

    .line 108
    iput-object v1, v4, Ltz2;->W:Lq32;

    .line 109
    .line 110
    iput v2, v4, Ltz2;->Z:I

    .line 111
    .line 112
    iput v7, v4, Ltz2;->e0:I

    .line 113
    .line 114
    invoke-static {v1, v3, v4}, Lzy3;->b(Lq32;Ljava/lang/String;Ls60;)Ljava/lang/Object;

    .line 115
    .line 116
    .line 117
    move-result-object v3

    .line 118
    if-eq v3, v8, :cond_5

    .line 119
    .line 120
    :goto_1
    iget-object v3, v0, Lxz2;->c0:Ljava/lang/Object;

    .line 121
    .line 122
    check-cast v3, [Ljava/lang/String;

    .line 123
    .line 124
    aget-object v3, v3, v2

    .line 125
    .line 126
    sget-object v5, Lxz2;->g0:[Ljava/lang/String;

    .line 127
    .line 128
    const/4 v9, 0x0

    .line 129
    const/4 v10, 0x3

    .line 130
    move-object v11, v5

    .line 131
    move v5, v2

    .line 132
    move v2, v9

    .line 133
    move-object v9, v11

    .line 134
    move-object v11, v1

    .line 135
    move v1, v10

    .line 136
    move-object v10, v3

    .line 137
    :goto_2
    if-ge v2, v1, :cond_7

    .line 138
    .line 139
    aget-object v3, v9, v2

    .line 140
    .line 141
    iget-boolean v12, v0, Lxz2;->W:Z

    .line 142
    .line 143
    if-eqz v12, :cond_4

    .line 144
    .line 145
    const-string v12, "TEMP"

    .line 146
    .line 147
    goto :goto_3

    .line 148
    :cond_4
    const-string v12, ""

    .line 149
    .line 150
    :goto_3
    new-instance v13, Ljava/lang/StringBuilder;

    .line 151
    .line 152
    const-string v14, "room_table_modification_trigger_"

    .line 153
    .line 154
    invoke-direct {v13, v14}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 155
    .line 156
    .line 157
    invoke-virtual {v13, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 158
    .line 159
    .line 160
    const/16 v14, 0x5f

    .line 161
    .line 162
    invoke-virtual {v13, v14}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 163
    .line 164
    .line 165
    invoke-virtual {v13, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 166
    .line 167
    .line 168
    invoke-virtual {v13}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 169
    .line 170
    .line 171
    move-result-object v13

    .line 172
    const-string v14, " TRIGGER IF NOT EXISTS `"

    .line 173
    .line 174
    const-string v15, "` AFTER "

    .line 175
    .line 176
    move/from16 p3, v7

    .line 177
    .line 178
    const-string v7, "CREATE "

    .line 179
    .line 180
    invoke-static {v7, v12, v14, v13, v15}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 181
    .line 182
    .line 183
    move-result-object v7

    .line 184
    const-string v12, " ON `"

    .line 185
    .line 186
    const-string v13, "` BEGIN UPDATE room_table_modification_log SET invalidated = 1 WHERE table_id = "

    .line 187
    .line 188
    invoke-static {v7, v3, v12, v10, v13}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 189
    .line 190
    .line 191
    const-string v3, " AND invalidated = 0; END"

    .line 192
    .line 193
    invoke-static {v7, v5, v3}, Les2;->l(Ljava/lang/StringBuilder;ILjava/lang/String;)Ljava/lang/String;

    .line 194
    .line 195
    .line 196
    move-result-object v3

    .line 197
    iput-object v11, v4, Ltz2;->W:Lq32;

    .line 198
    .line 199
    iput-object v10, v4, Ltz2;->X:Ljava/lang/String;

    .line 200
    .line 201
    iput-object v9, v4, Ltz2;->Y:[Ljava/lang/String;

    .line 202
    .line 203
    iput v5, v4, Ltz2;->Z:I

    .line 204
    .line 205
    iput v2, v4, Ltz2;->a0:I

    .line 206
    .line 207
    iput-byte v1, v4, Ltz2;->b0:B

    .line 208
    .line 209
    iput v6, v4, Ltz2;->e0:I

    .line 210
    .line 211
    invoke-static {v11, v3, v4}, Lzy3;->b(Lq32;Ljava/lang/String;Ls60;)Ljava/lang/Object;

    .line 212
    .line 213
    .line 214
    move-result-object v3

    .line 215
    if-ne v3, v8, :cond_6

    .line 216
    .line 217
    :cond_5
    return-object v8

    .line 218
    :cond_6
    :goto_4
    add-int/lit8 v2, v2, 0x1

    .line 219
    .line 220
    move/from16 v7, p3

    .line 221
    .line 222
    goto :goto_2

    .line 223
    :cond_7
    sget-object v0, Ln13;->a:Ln13;

    .line 224
    .line 225
    return-object v0
.end method

.method public final e(Lq32;ILs60;)Ljava/lang/Object;
    .locals 7

    .line 1
    instance-of v0, p3, Luz2;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p3

    .line 6
    check-cast v0, Luz2;

    .line 7
    .line 8
    iget v1, v0, Luz2;->d0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Luz2;->d0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Luz2;

    .line 21
    .line 22
    invoke-direct {v0, p0, p3}, Luz2;-><init>(Lxz2;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p3, v0, Luz2;->b0:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Luz2;->d0:I

    .line 28
    .line 29
    const/4 v2, 0x1

    .line 30
    if-eqz v1, :cond_2

    .line 31
    .line 32
    if-ne v1, v2, :cond_1

    .line 33
    .line 34
    iget-byte p0, v0, Luz2;->a0:B

    .line 35
    .line 36
    iget p1, v0, Luz2;->Z:I

    .line 37
    .line 38
    iget-object p2, v0, Luz2;->Y:[Ljava/lang/String;

    .line 39
    .line 40
    iget-object v1, v0, Luz2;->X:Ljava/lang/String;

    .line 41
    .line 42
    iget-object v3, v0, Luz2;->W:Lq32;

    .line 43
    .line 44
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    move-object p3, p2

    .line 48
    move-object p2, v3

    .line 49
    goto :goto_2

    .line 50
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 51
    .line 52
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 53
    .line 54
    .line 55
    const/4 p0, 0x0

    .line 56
    return-object p0

    .line 57
    :cond_2
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 58
    .line 59
    .line 60
    iget-object p0, p0, Lxz2;->c0:Ljava/lang/Object;

    .line 61
    .line 62
    check-cast p0, [Ljava/lang/String;

    .line 63
    .line 64
    aget-object p0, p0, p2

    .line 65
    .line 66
    sget-object p2, Lxz2;->g0:[Ljava/lang/String;

    .line 67
    .line 68
    const/4 p3, 0x0

    .line 69
    const/4 v1, 0x3

    .line 70
    move v6, v1

    .line 71
    move-object v1, p0

    .line 72
    move p0, v6

    .line 73
    move-object v6, p2

    .line 74
    move-object p2, p1

    .line 75
    move p1, p3

    .line 76
    move-object p3, v6

    .line 77
    :goto_1
    if-ge p1, p0, :cond_4

    .line 78
    .line 79
    aget-object v3, p3, p1

    .line 80
    .line 81
    new-instance v4, Ljava/lang/StringBuilder;

    .line 82
    .line 83
    const-string v5, "room_table_modification_trigger_"

    .line 84
    .line 85
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    const/16 v5, 0x5f

    .line 92
    .line 93
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object v3

    .line 103
    const-string v4, "DROP TRIGGER IF EXISTS `"

    .line 104
    .line 105
    const/16 v5, 0x60

    .line 106
    .line 107
    invoke-static {v5, v4, v3}, Les2;->j(CLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v3

    .line 111
    iput-object p2, v0, Luz2;->W:Lq32;

    .line 112
    .line 113
    iput-object v1, v0, Luz2;->X:Ljava/lang/String;

    .line 114
    .line 115
    iput-object p3, v0, Luz2;->Y:[Ljava/lang/String;

    .line 116
    .line 117
    iput p1, v0, Luz2;->Z:I

    .line 118
    .line 119
    iput-byte p0, v0, Luz2;->a0:B

    .line 120
    .line 121
    iput v2, v0, Luz2;->d0:I

    .line 122
    .line 123
    invoke-static {p2, v3, v0}, Lzy3;->b(Lq32;Ljava/lang/String;Ls60;)Ljava/lang/Object;

    .line 124
    .line 125
    .line 126
    move-result-object v3

    .line 127
    sget-object v4, Lq70;->W:Lq70;

    .line 128
    .line 129
    if-ne v3, v4, :cond_3

    .line 130
    .line 131
    return-object v4

    .line 132
    :cond_3
    :goto_2
    add-int/2addr p1, v2

    .line 133
    goto :goto_1

    .line 134
    :cond_4
    sget-object p0, Ln13;->a:Ln13;

    .line 135
    .line 136
    return-object p0
.end method

.method public final f(Ljava/util/concurrent/Executor;Lhx1;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lxz2;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 10
    .line 11
    new-instance v1, Li;

    .line 12
    .line 13
    invoke-direct {v1, p1, p2}, Li;-><init>(Ljava/util/concurrent/Executor;Lhx1;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v0, v1}, Ljava/util/concurrent/CopyOnWriteArrayList;->add(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    iget-object v0, p0, Lxz2;->Y:Ljava/lang/Object;

    .line 20
    .line 21
    monitor-enter v0

    .line 22
    :try_start_0
    iget-boolean v1, p0, Lxz2;->W:Z

    .line 23
    .line 24
    if-nez v1, :cond_0

    .line 25
    .line 26
    iget-object v1, p0, Lxz2;->Z:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast v1, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 29
    .line 30
    invoke-virtual {v1}, Ljava/util/concurrent/CopyOnWriteArrayList;->isEmpty()Z

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    if-nez v1, :cond_0

    .line 35
    .line 36
    const-string v1, "CameraPresenceSrc"

    .line 37
    .line 38
    const-string v2, "First observer added. Starting monitoring."

    .line 39
    .line 40
    invoke-static {v1, v2}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 41
    .line 42
    .line 43
    const/4 v1, 0x1

    .line 44
    iput-boolean v1, p0, Lxz2;->W:Z

    .line 45
    .line 46
    invoke-virtual {p0}, Lxz2;->c()V

    .line 47
    .line 48
    .line 49
    :cond_0
    iget-object v1, p0, Lxz2;->a0:Ljava/lang/Object;

    .line 50
    .line 51
    check-cast v1, Ljava/util/List;

    .line 52
    .line 53
    invoke-static {v1}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    iget-object p0, p0, Lxz2;->b0:Ljava/io/Serializable;

    .line 58
    .line 59
    check-cast p0, Ljava/lang/Throwable;

    .line 60
    .line 61
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 62
    new-instance v0, Li;

    .line 63
    .line 64
    invoke-direct {v0, p1, p2}, Li;-><init>(Ljava/util/concurrent/Executor;Lhx1;)V

    .line 65
    .line 66
    .line 67
    new-instance p2, Lh;

    .line 68
    .line 69
    const/4 v2, 0x0

    .line 70
    invoke-direct {p2, p0, v0, v1, v2}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 71
    .line 72
    .line 73
    invoke-interface {p1, p2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 74
    .line 75
    .line 76
    return-void

    .line 77
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 78
    throw p0

    .line 79
    :catchall_0
    move-exception p0

    .line 80
    goto :goto_0
.end method

.method public final g(Ls60;)Ljava/lang/Object;
    .locals 7

    .line 1
    iget-object v0, p0, Lxz2;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lwf2;

    .line 4
    .line 5
    instance-of v1, p1, Lvz2;

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    move-object v1, p1

    .line 10
    check-cast v1, Lvz2;

    .line 11
    .line 12
    iget v2, v1, Lvz2;->Z:I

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
    iput v2, v1, Lvz2;->Z:I

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    new-instance v1, Lvz2;

    .line 25
    .line 26
    invoke-direct {v1, p0, p1}, Lvz2;-><init>(Lxz2;Ls60;)V

    .line 27
    .line 28
    .line 29
    :goto_0
    iget-object p1, v1, Lvz2;->X:Ljava/lang/Object;

    .line 30
    .line 31
    iget v2, v1, Lvz2;->Z:I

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
    iget-object p0, v1, Lvz2;->W:Lmj3;

    .line 40
    .line 41
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 42
    .line 43
    .line 44
    goto :goto_1

    .line 45
    :catchall_0
    move-exception p1

    .line 46
    goto :goto_2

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
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    iget-object p1, v0, Lwf2;->g:Lmj3;

    .line 57
    .line 58
    invoke-virtual {p1}, Lmj3;->n()Z

    .line 59
    .line 60
    .line 61
    move-result v2

    .line 62
    if-eqz v2, :cond_4

    .line 63
    .line 64
    :try_start_1
    new-instance v2, Ljn;

    .line 65
    .line 66
    const/4 v5, 0x3

    .line 67
    invoke-direct {v2, p0, v3, v5}, Ljn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 68
    .line 69
    .line 70
    iput-object p1, v1, Lvz2;->W:Lmj3;

    .line 71
    .line 72
    iput v4, v1, Lvz2;->Z:I

    .line 73
    .line 74
    const/4 p0, 0x0

    .line 75
    invoke-virtual {v0, p0, v2, v1}, Lwf2;->k(ZLkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 79
    sget-object v0, Lq70;->W:Lq70;

    .line 80
    .line 81
    if-ne p0, v0, :cond_3

    .line 82
    .line 83
    return-object v0

    .line 84
    :cond_3
    move-object p0, p1

    .line 85
    :goto_1
    invoke-virtual {p0}, Lmj3;->D()V

    .line 86
    .line 87
    .line 88
    goto :goto_3

    .line 89
    :catchall_1
    move-exception p0

    .line 90
    move-object v6, p1

    .line 91
    move-object p1, p0

    .line 92
    move-object p0, v6

    .line 93
    :goto_2
    invoke-virtual {p0}, Lmj3;->D()V

    .line 94
    .line 95
    .line 96
    throw p1

    .line 97
    :cond_4
    :goto_3
    sget-object p0, Ln13;->a:Ln13;

    .line 98
    .line 99
    return-object p0
.end method

.method public final h(Ljava/util/List;Ljava/lang/Throwable;)V
    .locals 6

    .line 1
    iget-object v0, p0, Lxz2;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    const/4 v1, 0x1

    .line 5
    const/4 v2, 0x0

    .line 6
    if-eqz p2, :cond_1

    .line 7
    .line 8
    :try_start_0
    iget-object p1, p0, Lxz2;->b0:Ljava/io/Serializable;

    .line 9
    .line 10
    check-cast p1, Ljava/lang/Throwable;

    .line 11
    .line 12
    if-eqz p1, :cond_0

    .line 13
    .line 14
    iget-object p1, p0, Lxz2;->a0:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast p1, Ljava/util/List;

    .line 17
    .line 18
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    if-eqz p1, :cond_0

    .line 23
    .line 24
    move p1, v2

    .line 25
    goto :goto_0

    .line 26
    :cond_0
    move p1, v1

    .line 27
    :goto_0
    iput-object p2, p0, Lxz2;->b0:Ljava/io/Serializable;

    .line 28
    .line 29
    sget-object p2, Ljava/util/Collections;->EMPTY_LIST:Ljava/util/List;

    .line 30
    .line 31
    iput-object p2, p0, Lxz2;->a0:Ljava/lang/Object;

    .line 32
    .line 33
    goto :goto_2

    .line 34
    :cond_1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    iget-object p2, p0, Lxz2;->b0:Ljava/io/Serializable;

    .line 38
    .line 39
    check-cast p2, Ljava/lang/Throwable;

    .line 40
    .line 41
    if-nez p2, :cond_2

    .line 42
    .line 43
    iget-object p2, p0, Lxz2;->a0:Ljava/lang/Object;

    .line 44
    .line 45
    check-cast p2, Ljava/util/List;

    .line 46
    .line 47
    invoke-interface {p2, p1}, Ljava/util/List;->equals(Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    move-result p2

    .line 51
    if-eqz p2, :cond_2

    .line 52
    .line 53
    move p2, v2

    .line 54
    goto :goto_1

    .line 55
    :cond_2
    move p2, v1

    .line 56
    :goto_1
    const/4 v3, 0x0

    .line 57
    iput-object v3, p0, Lxz2;->b0:Ljava/io/Serializable;

    .line 58
    .line 59
    iput-object p1, p0, Lxz2;->a0:Ljava/lang/Object;

    .line 60
    .line 61
    move v5, p2

    .line 62
    move-object p2, p1

    .line 63
    move p1, v5

    .line 64
    :goto_2
    invoke-static {p2}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 65
    .line 66
    .line 67
    move-result-object p2

    .line 68
    iget-object v3, p0, Lxz2;->b0:Ljava/io/Serializable;

    .line 69
    .line 70
    check-cast v3, Ljava/lang/Throwable;

    .line 71
    .line 72
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 73
    if-eqz p1, :cond_4

    .line 74
    .line 75
    const-string p1, "CameraPresenceSrc"

    .line 76
    .line 77
    new-instance v0, Ljava/lang/StringBuilder;

    .line 78
    .line 79
    const-string v4, "Data changed. Notifying "

    .line 80
    .line 81
    invoke-direct {v0, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    iget-object v4, p0, Lxz2;->Z:Ljava/lang/Object;

    .line 85
    .line 86
    check-cast v4, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 87
    .line 88
    invoke-virtual {v4}, Ljava/util/concurrent/CopyOnWriteArrayList;->size()I

    .line 89
    .line 90
    .line 91
    move-result v4

    .line 92
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    const-string v4, " observers. Error: "

    .line 96
    .line 97
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 98
    .line 99
    .line 100
    if-nez v3, :cond_3

    .line 101
    .line 102
    move v1, v2

    .line 103
    :cond_3
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 104
    .line 105
    .line 106
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object v0

    .line 110
    invoke-static {p1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 111
    .line 112
    .line 113
    iget-object p0, p0, Lxz2;->Z:Ljava/lang/Object;

    .line 114
    .line 115
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 116
    .line 117
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 118
    .line 119
    .line 120
    move-result-object p0

    .line 121
    :goto_3
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 122
    .line 123
    .line 124
    move-result p1

    .line 125
    if-eqz p1, :cond_4

    .line 126
    .line 127
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object p1

    .line 131
    check-cast p1, Li;

    .line 132
    .line 133
    iget-object v0, p1, Li;->a:Ljava/util/concurrent/Executor;

    .line 134
    .line 135
    new-instance v1, Lh;

    .line 136
    .line 137
    invoke-direct {v1, v3, p1, p2, v2}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 138
    .line 139
    .line 140
    invoke-interface {v0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 141
    .line 142
    .line 143
    goto :goto_3

    .line 144
    :cond_4
    return-void

    .line 145
    :goto_4
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 146
    throw p0

    .line 147
    :catchall_0
    move-exception p0

    .line 148
    goto :goto_4
.end method

.method public final p()Lom1;
    .locals 7

    .line 1
    const-string v0, "FetchData for PipeCameraPresence0"

    .line 2
    .line 3
    new-instance v1, Lcn;

    .line 4
    .line 5
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    new-instance v2, Lhe2;

    .line 9
    .line 10
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object v2, v1, Lcn;->c:Lhe2;

    .line 14
    .line 15
    new-instance v2, Lfn;

    .line 16
    .line 17
    invoke-direct {v2, v1}, Lfn;-><init>(Lcn;)V

    .line 18
    .line 19
    .line 20
    iput-object v2, v1, Lcn;->b:Lfn;

    .line 21
    .line 22
    const-class v3, Lc70;

    .line 23
    .line 24
    iput-object v3, v1, Lcn;->a:Ljava/lang/Object;

    .line 25
    .line 26
    :try_start_0
    iget-object v3, p0, Lxz2;->d0:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast v3, Ln60;

    .line 29
    .line 30
    new-instance v4, Llc;

    .line 31
    .line 32
    const/16 v5, 0xa

    .line 33
    .line 34
    const/4 v6, 0x0

    .line 35
    invoke-direct {v4, p0, v1, v6, v5}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 36
    .line 37
    .line 38
    const/4 p0, 0x3

    .line 39
    invoke-static {v3, v6, v6, v4, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 40
    .line 41
    .line 42
    iput-object v0, v1, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 43
    .line 44
    return-object v2

    .line 45
    :catch_0
    move-exception p0

    .line 46
    invoke-virtual {v2, p0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 47
    .line 48
    .line 49
    return-object v2
.end method

.method public final y(Lhx1;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lxz2;->Z:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast v0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    :cond_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    const/4 v2, 0x0

    .line 17
    if-eqz v1, :cond_1

    .line 18
    .line 19
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    check-cast v1, Li;

    .line 24
    .line 25
    iget-object v3, v1, Li;->b:Lhx1;

    .line 26
    .line 27
    invoke-virtual {v3, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result v3

    .line 31
    if-eqz v3, :cond_0

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_1
    move-object v1, v2

    .line 35
    :goto_0
    if-eqz v1, :cond_2

    .line 36
    .line 37
    iget-object p1, p0, Lxz2;->Z:Ljava/lang/Object;

    .line 38
    .line 39
    check-cast p1, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 40
    .line 41
    invoke-virtual {p1, v1}, Ljava/util/concurrent/CopyOnWriteArrayList;->remove(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    :cond_2
    iget-object p1, p0, Lxz2;->Y:Ljava/lang/Object;

    .line 45
    .line 46
    monitor-enter p1

    .line 47
    :try_start_0
    iget-boolean v0, p0, Lxz2;->W:Z

    .line 48
    .line 49
    if-eqz v0, :cond_4

    .line 50
    .line 51
    iget-object v0, p0, Lxz2;->Z:Ljava/lang/Object;

    .line 52
    .line 53
    check-cast v0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 54
    .line 55
    invoke-virtual {v0}, Ljava/util/concurrent/CopyOnWriteArrayList;->isEmpty()Z

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    if-eqz v0, :cond_4

    .line 60
    .line 61
    const-string v0, "CameraPresenceSrc"

    .line 62
    .line 63
    const-string v1, "Last observer removed. Stopping monitoring."

    .line 64
    .line 65
    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 66
    .line 67
    .line 68
    const/4 v0, 0x0

    .line 69
    iput-boolean v0, p0, Lxz2;->W:Z

    .line 70
    .line 71
    const-string v1, "PipePresenceSrc"

    .line 72
    .line 73
    const-string v3, "Stopping camera ID flow collection."

    .line 74
    .line 75
    invoke-static {v1, v3}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 76
    .line 77
    .line 78
    iget-object v1, p0, Lxz2;->X:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 79
    .line 80
    const/4 v3, 0x1

    .line 81
    invoke-virtual {v1, v3, v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 82
    .line 83
    .line 84
    move-result v0

    .line 85
    if-eqz v0, :cond_4

    .line 86
    .line 87
    iget-object v0, p0, Lxz2;->e0:Ljava/lang/Object;

    .line 88
    .line 89
    check-cast v0, Lgo2;

    .line 90
    .line 91
    if-eqz v0, :cond_3

    .line 92
    .line 93
    invoke-virtual {v0, v2}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 94
    .line 95
    .line 96
    :cond_3
    iput-object v2, p0, Lxz2;->e0:Ljava/lang/Object;

    .line 97
    .line 98
    :cond_4
    monitor-exit p1

    .line 99
    return-void

    .line 100
    :goto_1
    monitor-exit p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 101
    throw p0

    .line 102
    :catchall_0
    move-exception p0

    .line 103
    goto :goto_1
.end method
