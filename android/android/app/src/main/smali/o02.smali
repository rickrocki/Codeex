.class public final Lo02;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/AutoCloseable;


# instance fields
.field public final W:Lr02;

.field public final X:Ljava/lang/Object;

.field public Y:Z

.field public Z:J

.field public a0:J

.field public b0:J

.field public c0:J

.field public d0:J

.field public final e0:Ljava/util/ArrayList;

.field public final f0:Ljava/util/LinkedHashMap;


# direct methods
.method public constructor <init>(Lr02;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lo02;->W:Lr02;

    .line 8
    .line 9
    new-instance p1, Ljava/lang/Object;

    .line 10
    .line 11
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lo02;->X:Ljava/lang/Object;

    .line 15
    .line 16
    const-wide/16 v0, 0x1

    .line 17
    .line 18
    iput-wide v0, p0, Lo02;->Z:J

    .line 19
    .line 20
    const-wide/high16 v0, -0x8000000000000000L

    .line 21
    .line 22
    iput-wide v0, p0, Lo02;->a0:J

    .line 23
    .line 24
    iput-wide v0, p0, Lo02;->b0:J

    .line 25
    .line 26
    iput-wide v0, p0, Lo02;->c0:J

    .line 27
    .line 28
    iput-wide v0, p0, Lo02;->d0:J

    .line 29
    .line 30
    new-instance p1, Ljava/util/ArrayList;

    .line 31
    .line 32
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 33
    .line 34
    .line 35
    iput-object p1, p0, Lo02;->e0:Ljava/util/ArrayList;

    .line 36
    .line 37
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 38
    .line 39
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 40
    .line 41
    .line 42
    iput-object p1, p0, Lo02;->f0:Ljava/util/LinkedHashMap;

    .line 43
    .line 44
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 6

    .line 1
    iget-object v0, p0, Lo02;->X:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-boolean v1, p0, Lo02;->Y:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 5
    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    monitor-exit v0

    .line 9
    return-void

    .line 10
    :cond_0
    const/4 v1, 0x1

    .line 11
    :try_start_1
    iput-boolean v1, p0, Lo02;->Y:Z

    .line 12
    .line 13
    iget-object v1, p0, Lo02;->f0:Ljava/util/LinkedHashMap;

    .line 14
    .line 15
    invoke-virtual {v1}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    invoke-static {v1}, Lp20;->X(Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    iget-object v2, p0, Lo02;->f0:Ljava/util/LinkedHashMap;

    .line 24
    .line 25
    invoke-virtual {v2}, Ljava/util/LinkedHashMap;->clear()V

    .line 26
    .line 27
    .line 28
    iget-object v2, p0, Lo02;->e0:Ljava/util/ArrayList;

    .line 29
    .line 30
    new-instance v3, Ljava/util/ArrayList;

    .line 31
    .line 32
    invoke-direct {v3, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 33
    .line 34
    .line 35
    iget-object p0, p0, Lo02;->e0:Ljava/util/ArrayList;

    .line 36
    .line 37
    invoke-virtual {p0}, Ljava/util/ArrayList;->clear()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 38
    .line 39
    .line 40
    monitor-exit v0

    .line 41
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    const/4 v0, 0x0

    .line 46
    move v2, v0

    .line 47
    :goto_0
    if-ge v2, p0, :cond_1

    .line 48
    .line 49
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object v4

    .line 53
    add-int/lit8 v2, v2, 0x1

    .line 54
    .line 55
    check-cast v4, Ls02;

    .line 56
    .line 57
    iget-object v4, v4, Ls02;->a:Ljava/lang/Object;

    .line 58
    .line 59
    goto :goto_0

    .line 60
    :cond_1
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 61
    .line 62
    .line 63
    move-result p0

    .line 64
    :goto_1
    if-ge v0, p0, :cond_2

    .line 65
    .line 66
    invoke-virtual {v3, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v1

    .line 70
    add-int/lit8 v0, v0, 0x1

    .line 71
    .line 72
    check-cast v1, Ln02;

    .line 73
    .line 74
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 75
    .line 76
    .line 77
    new-instance v2, Lt02;

    .line 78
    .line 79
    const/16 v4, 0xb

    .line 80
    .line 81
    invoke-direct {v2, v4}, Lt02;-><init>(I)V

    .line 82
    .line 83
    .line 84
    const-wide/16 v4, -0x1

    .line 85
    .line 86
    invoke-virtual {v1, v2, v4, v5}, Ln02;->a(Ljava/lang/Object;J)V

    .line 87
    .line 88
    .line 89
    goto :goto_1

    .line 90
    :cond_2
    return-void

    .line 91
    :catchall_0
    move-exception p0

    .line 92
    monitor-exit v0

    .line 93
    throw p0
.end method

.method public final d(J)V
    .locals 11

    .line 1
    iget-object v0, p0, Lo02;->X:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-boolean v1, p0, Lo02;->Y:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 5
    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    monitor-exit v0

    .line 9
    return-void

    .line 10
    :cond_0
    :try_start_1
    iput-wide p1, p0, Lo02;->c0:J

    .line 11
    .line 12
    iget-object v1, p0, Lo02;->e0:Ljava/util/ArrayList;

    .line 13
    .line 14
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    const/4 v3, 0x0

    .line 19
    const/4 v4, 0x0

    .line 20
    move v5, v3

    .line 21
    move v7, v5

    .line 22
    move-object v6, v4

    .line 23
    :cond_1
    :goto_0
    if-ge v7, v2, :cond_3

    .line 24
    .line 25
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v8

    .line 29
    add-int/lit8 v7, v7, 0x1

    .line 30
    .line 31
    move-object v9, v8

    .line 32
    check-cast v9, Ln02;

    .line 33
    .line 34
    iget-wide v9, v9, Ln02;->b:J

    .line 35
    .line 36
    cmp-long v9, v9, p1

    .line 37
    .line 38
    const/4 v10, 0x1

    .line 39
    if-nez v9, :cond_2

    .line 40
    .line 41
    move v9, v10

    .line 42
    goto :goto_1

    .line 43
    :cond_2
    move v9, v3

    .line 44
    :goto_1
    if-eqz v9, :cond_1

    .line 45
    .line 46
    if-nez v5, :cond_4

    .line 47
    .line 48
    move-object v6, v8

    .line 49
    move v5, v10

    .line 50
    goto :goto_0

    .line 51
    :cond_3
    if-nez v5, :cond_5

    .line 52
    .line 53
    :cond_4
    move-object v6, v4

    .line 54
    :cond_5
    check-cast v6, Ln02;

    .line 55
    .line 56
    if-eqz v6, :cond_6

    .line 57
    .line 58
    iget-wide p1, v6, Ln02;->e:J

    .line 59
    .line 60
    iput-wide p1, p0, Lo02;->d0:J

    .line 61
    .line 62
    iget-object p0, p0, Lo02;->e0:Ljava/util/ArrayList;

    .line 63
    .line 64
    invoke-virtual {p0, v6}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 65
    .line 66
    .line 67
    move-object v4, v6

    .line 68
    :cond_6
    monitor-exit v0

    .line 69
    if-eqz v4, :cond_7

    .line 70
    .line 71
    new-instance p0, Lt02;

    .line 72
    .line 73
    const/16 p1, 0xa

    .line 74
    .line 75
    invoke-direct {p0, p1}, Lt02;-><init>(I)V

    .line 76
    .line 77
    .line 78
    const-wide/16 p1, -0x1

    .line 79
    .line 80
    invoke-virtual {v4, p0, p1, p2}, Ln02;->a(Ljava/lang/Object;J)V

    .line 81
    .line 82
    .line 83
    :cond_7
    return-void

    .line 84
    :catchall_0
    move-exception p0

    .line 85
    monitor-exit v0

    .line 86
    throw p0
.end method

.method public final e(Ljava/lang/Object;J)V
    .locals 15

    .line 1
    move-object/from16 v6, p1

    .line 2
    .line 3
    move-wide/from16 v7, p2

    .line 4
    .line 5
    iget-object v9, p0, Lo02;->X:Ljava/lang/Object;

    .line 6
    .line 7
    monitor-enter v9

    .line 8
    :try_start_0
    iget-boolean v1, p0, Lo02;->Y:Z

    .line 9
    .line 10
    const/4 v10, 0x0

    .line 11
    const/4 v11, 0x0

    .line 12
    if-nez v1, :cond_4

    .line 13
    .line 14
    iget-object v1, p0, Lo02;->W:Lr02;

    .line 15
    .line 16
    iget-wide v2, p0, Lo02;->d0:J

    .line 17
    .line 18
    invoke-virtual {v1, v2, v3, v7, v8}, Lr02;->a(JJ)Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-nez v1, :cond_4

    .line 23
    .line 24
    iget-object v1, p0, Lo02;->e0:Ljava/util/ArrayList;

    .line 25
    .line 26
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 27
    .line 28
    .line 29
    move-result v2

    .line 30
    move v3, v10

    .line 31
    :cond_0
    if-ge v3, v2, :cond_1

    .line 32
    .line 33
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v4

    .line 37
    add-int/lit8 v3, v3, 0x1

    .line 38
    .line 39
    move-object v5, v4

    .line 40
    check-cast v5, Ln02;

    .line 41
    .line 42
    iget-object v12, p0, Lo02;->W:Lr02;

    .line 43
    .line 44
    iget-wide v13, v5, Ln02;->e:J

    .line 45
    .line 46
    invoke-virtual {v12, v13, v14, v7, v8}, Lr02;->a(JJ)Z

    .line 47
    .line 48
    .line 49
    move-result v5

    .line 50
    if-eqz v5, :cond_0

    .line 51
    .line 52
    goto :goto_0

    .line 53
    :cond_1
    move-object v4, v11

    .line 54
    :goto_0
    move-object v12, v4

    .line 55
    check-cast v12, Ln02;

    .line 56
    .line 57
    if-eqz v12, :cond_2

    .line 58
    .line 59
    iget-boolean v5, v12, Ln02;->a:Z

    .line 60
    .line 61
    iget-wide v1, v12, Ln02;->d:J

    .line 62
    .line 63
    iget-wide v3, v12, Ln02;->e:J

    .line 64
    .line 65
    move-object v0, p0

    .line 66
    invoke-virtual/range {v0 .. v5}, Lo02;->j(JJZ)Ljava/util/ArrayList;

    .line 67
    .line 68
    .line 69
    move-result-object v1

    .line 70
    invoke-virtual {v12, v6, v7, v8}, Ln02;->a(Ljava/lang/Object;J)V

    .line 71
    .line 72
    .line 73
    iget-object v0, p0, Lo02;->e0:Ljava/util/ArrayList;

    .line 74
    .line 75
    invoke-virtual {v0, v12}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    goto :goto_2

    .line 79
    :cond_2
    iget-object v1, p0, Lo02;->f0:Ljava/util/LinkedHashMap;

    .line 80
    .line 81
    invoke-static {v7, v8}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 82
    .line 83
    .line 84
    move-result-object v2

    .line 85
    new-instance v3, Ls02;

    .line 86
    .line 87
    invoke-direct {v3, v6}, Ls02;-><init>(Ljava/lang/Object;)V

    .line 88
    .line 89
    .line 90
    invoke-interface {v1, v2, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    iget-object v1, p0, Lo02;->f0:Ljava/util/LinkedHashMap;

    .line 94
    .line 95
    invoke-interface {v1}, Ljava/util/Map;->size()I

    .line 96
    .line 97
    .line 98
    move-result v1

    .line 99
    const/4 v2, 0x3

    .line 100
    if-le v1, v2, :cond_3

    .line 101
    .line 102
    iget-object v1, p0, Lo02;->f0:Ljava/util/LinkedHashMap;

    .line 103
    .line 104
    invoke-virtual {v1}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 105
    .line 106
    .line 107
    move-result-object v1

    .line 108
    invoke-static {v1}, Lp20;->x(Ljava/util/Collection;)Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    move-result-object v1

    .line 112
    check-cast v1, Ljava/lang/Number;

    .line 113
    .line 114
    invoke-virtual {v1}, Ljava/lang/Number;->longValue()J

    .line 115
    .line 116
    .line 117
    move-result-wide v1

    .line 118
    iget-object v0, p0, Lo02;->f0:Ljava/util/LinkedHashMap;

    .line 119
    .line 120
    invoke-static {v1, v2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 121
    .line 122
    .line 123
    move-result-object v1

    .line 124
    invoke-interface {v0, v1}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object v0

    .line 128
    goto :goto_1

    .line 129
    :cond_3
    move-object v1, v11

    .line 130
    goto :goto_2

    .line 131
    :cond_4
    new-instance v0, Ls02;

    .line 132
    .line 133
    invoke-direct {v0, v6}, Ls02;-><init>(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 134
    .line 135
    .line 136
    :goto_1
    move-object v1, v11

    .line 137
    move-object v11, v0

    .line 138
    :goto_2
    monitor-exit v9

    .line 139
    check-cast v11, Ls02;

    .line 140
    .line 141
    if-eqz v1, :cond_5

    .line 142
    .line 143
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 144
    .line 145
    .line 146
    move-result v0

    .line 147
    :goto_3
    if-ge v10, v0, :cond_5

    .line 148
    .line 149
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 150
    .line 151
    .line 152
    move-result-object v2

    .line 153
    add-int/lit8 v10, v10, 0x1

    .line 154
    .line 155
    check-cast v2, Ln02;

    .line 156
    .line 157
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 158
    .line 159
    .line 160
    new-instance v3, Lt02;

    .line 161
    .line 162
    const/16 v4, 0xc

    .line 163
    .line 164
    invoke-direct {v3, v4}, Lt02;-><init>(I)V

    .line 165
    .line 166
    .line 167
    const-wide/16 v4, -0x1

    .line 168
    .line 169
    invoke-virtual {v2, v3, v4, v5}, Ln02;->a(Ljava/lang/Object;J)V

    .line 170
    .line 171
    .line 172
    goto :goto_3

    .line 173
    :cond_5
    return-void

    .line 174
    :catchall_0
    move-exception v0

    .line 175
    monitor-exit v9

    .line 176
    throw v0
.end method

.method public final h(JJJLm02;)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-wide/from16 v2, p1

    .line 4
    .line 5
    move-wide/from16 v8, p5

    .line 6
    .line 7
    invoke-virtual/range {p7 .. p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    iget-object v11, v0, Lo02;->X:Ljava/lang/Object;

    .line 11
    .line 12
    monitor-enter v11

    .line 13
    :try_start_0
    iget-object v1, v0, Lo02;->e0:Ljava/util/ArrayList;

    .line 14
    .line 15
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 16
    .line 17
    .line 18
    move-result v4

    .line 19
    const/4 v5, 0x0

    .line 20
    :cond_0
    if-ge v5, v4, :cond_2

    .line 21
    .line 22
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v7

    .line 26
    add-int/lit8 v5, v5, 0x1

    .line 27
    .line 28
    move-object v10, v7

    .line 29
    check-cast v10, Ln02;

    .line 30
    .line 31
    iget-wide v14, v10, Ln02;->b:J

    .line 32
    .line 33
    cmp-long v10, v14, v2

    .line 34
    .line 35
    if-nez v10, :cond_1

    .line 36
    .line 37
    const/4 v10, 0x1

    .line 38
    goto :goto_0

    .line 39
    :cond_1
    const/4 v10, 0x0

    .line 40
    :goto_0
    if-eqz v10, :cond_0

    .line 41
    .line 42
    goto :goto_1

    .line 43
    :cond_2
    const/4 v7, 0x0

    .line 44
    :goto_1
    check-cast v7, Ln02;

    .line 45
    .line 46
    if-eqz v7, :cond_3

    .line 47
    .line 48
    const-string v0, "CXCP"

    .line 49
    .line 50
    invoke-static {v2, v3}, Lxx0;->a(J)Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v1

    .line 54
    new-instance v2, Ljava/lang/StringBuilder;

    .line 55
    .line 56
    const-string v3, "CameraTimestamp(value="

    .line 57
    .line 58
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    move-wide/from16 v4, p3

    .line 62
    .line 63
    invoke-virtual {v2, v4, v5}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    const-string v3, ")"

    .line 67
    .line 68
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v2

    .line 75
    new-instance v3, Ljava/lang/StringBuilder;

    .line 76
    .line 77
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 78
    .line 79
    .line 80
    const-string v4, "onOutputStarted was invoked multiple times with a previously started output!onOutputStarted with "

    .line 81
    .line 82
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    const-string v1, ", "

    .line 89
    .line 90
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    const-string v1, ", "

    .line 97
    .line 98
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    invoke-virtual {v3, v8, v9}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 102
    .line 103
    .line 104
    const-string v1, ". Previously started output: "

    .line 105
    .line 106
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 107
    .line 108
    .line 109
    invoke-virtual {v3, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 110
    .line 111
    .line 112
    const-string v1, ". Ignoring."

    .line 113
    .line 114
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 118
    .line 119
    .line 120
    move-result-object v1

    .line 121
    invoke-static {v0, v1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 122
    .line 123
    .line 124
    monitor-exit v11

    .line 125
    return-void

    .line 126
    :goto_2
    move-object/from16 v17, v11

    .line 127
    .line 128
    goto/16 :goto_d

    .line 129
    .line 130
    :cond_3
    move-wide/from16 v4, p3

    .line 131
    .line 132
    :try_start_1
    iget-boolean v14, v0, Lo02;->Y:Z

    .line 133
    .line 134
    iget-wide v6, v0, Lo02;->Z:J
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 135
    .line 136
    const-wide/16 v15, 0x1

    .line 137
    .line 138
    move-object/from16 v17, v11

    .line 139
    .line 140
    add-long v10, v6, v15

    .line 141
    .line 142
    :try_start_2
    iput-wide v10, v0, Lo02;->Z:J

    .line 143
    .line 144
    if-nez v14, :cond_c

    .line 145
    .line 146
    iget-wide v10, v0, Lo02;->c0:J

    .line 147
    .line 148
    cmp-long v1, v10, v2

    .line 149
    .line 150
    if-eqz v1, :cond_c

    .line 151
    .line 152
    iget-wide v10, v0, Lo02;->d0:J

    .line 153
    .line 154
    cmp-long v1, v10, v8

    .line 155
    .line 156
    if-eqz v1, :cond_c

    .line 157
    .line 158
    iget-wide v10, v0, Lo02;->b0:J

    .line 159
    .line 160
    cmp-long v1, v2, v10

    .line 161
    .line 162
    if-gez v1, :cond_4

    .line 163
    .line 164
    const/4 v1, 0x1

    .line 165
    goto :goto_3

    .line 166
    :cond_4
    const/4 v1, 0x0

    .line 167
    :goto_3
    if-nez v1, :cond_5

    .line 168
    .line 169
    iput-wide v2, v0, Lo02;->b0:J

    .line 170
    .line 171
    :cond_5
    iget-wide v10, v0, Lo02;->a0:J

    .line 172
    .line 173
    cmp-long v10, v8, v10

    .line 174
    .line 175
    if-gez v10, :cond_6

    .line 176
    .line 177
    const/4 v10, 0x1

    .line 178
    goto :goto_4

    .line 179
    :cond_6
    const/4 v10, 0x0

    .line 180
    :goto_4
    if-nez v10, :cond_7

    .line 181
    .line 182
    iput-wide v8, v0, Lo02;->a0:J

    .line 183
    .line 184
    :cond_7
    if-nez v1, :cond_8

    .line 185
    .line 186
    if-nez v10, :cond_8

    .line 187
    .line 188
    const/4 v1, 0x0

    .line 189
    goto :goto_5

    .line 190
    :cond_8
    const/4 v1, 0x1

    .line 191
    :goto_5
    iget-object v10, v0, Lo02;->f0:Ljava/util/LinkedHashMap;

    .line 192
    .line 193
    invoke-virtual {v10}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 194
    .line 195
    .line 196
    move-result-object v10

    .line 197
    invoke-interface {v10}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 198
    .line 199
    .line 200
    move-result-object v10

    .line 201
    :cond_9
    invoke-interface {v10}, Ljava/util/Iterator;->hasNext()Z

    .line 202
    .line 203
    .line 204
    move-result v11

    .line 205
    if-eqz v11, :cond_a

    .line 206
    .line 207
    invoke-interface {v10}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 208
    .line 209
    .line 210
    move-result-object v11

    .line 211
    move-object v15, v11

    .line 212
    check-cast v15, Ljava/lang/Number;

    .line 213
    .line 214
    invoke-virtual {v15}, Ljava/lang/Number;->longValue()J

    .line 215
    .line 216
    .line 217
    move-result-wide v12

    .line 218
    iget-object v15, v0, Lo02;->W:Lr02;

    .line 219
    .line 220
    invoke-virtual {v15, v8, v9, v12, v13}, Lr02;->a(JJ)Z

    .line 221
    .line 222
    .line 223
    move-result v12

    .line 224
    if-eqz v12, :cond_9

    .line 225
    .line 226
    goto :goto_6

    .line 227
    :cond_a
    const/4 v11, 0x0

    .line 228
    :goto_6
    check-cast v11, Ljava/lang/Long;

    .line 229
    .line 230
    if-eqz v11, :cond_b

    .line 231
    .line 232
    iget-object v2, v0, Lo02;->f0:Ljava/util/LinkedHashMap;

    .line 233
    .line 234
    invoke-interface {v2, v11}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 235
    .line 236
    .line 237
    move-result-object v13

    .line 238
    move v5, v1

    .line 239
    move-wide v1, v6

    .line 240
    move-wide v3, v8

    .line 241
    invoke-virtual/range {v0 .. v5}, Lo02;->j(JJZ)Ljava/util/ArrayList;

    .line 242
    .line 243
    .line 244
    move-result-object v0

    .line 245
    move-object/from16 v18, v13

    .line 246
    .line 247
    const/4 v6, 0x1

    .line 248
    move-object v13, v0

    .line 249
    goto :goto_9

    .line 250
    :cond_b
    iget-object v11, v0, Lo02;->e0:Ljava/util/ArrayList;

    .line 251
    .line 252
    new-instance v0, Ln02;

    .line 253
    .line 254
    move-wide/from16 v8, p5

    .line 255
    .line 256
    move-object/from16 v10, p7

    .line 257
    .line 258
    invoke-direct/range {v0 .. v10}, Ln02;-><init>(ZJJJJLm02;)V

    .line 259
    .line 260
    .line 261
    invoke-virtual {v11, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 262
    .line 263
    .line 264
    const/4 v6, 0x0

    .line 265
    :goto_7
    const/4 v13, 0x0

    .line 266
    const/16 v18, 0x0

    .line 267
    .line 268
    goto :goto_9

    .line 269
    :cond_c
    iget-object v1, v0, Lo02;->f0:Ljava/util/LinkedHashMap;

    .line 270
    .line 271
    invoke-virtual {v1}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 272
    .line 273
    .line 274
    move-result-object v1

    .line 275
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 276
    .line 277
    .line 278
    move-result-object v1

    .line 279
    :cond_d
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 280
    .line 281
    .line 282
    move-result v2

    .line 283
    if-eqz v2, :cond_e

    .line 284
    .line 285
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 286
    .line 287
    .line 288
    move-result-object v2

    .line 289
    move-object v3, v2

    .line 290
    check-cast v3, Ljava/lang/Number;

    .line 291
    .line 292
    invoke-virtual {v3}, Ljava/lang/Number;->longValue()J

    .line 293
    .line 294
    .line 295
    move-result-wide v3

    .line 296
    iget-object v5, v0, Lo02;->W:Lr02;

    .line 297
    .line 298
    invoke-virtual {v5, v8, v9, v3, v4}, Lr02;->a(JJ)Z

    .line 299
    .line 300
    .line 301
    move-result v3

    .line 302
    if-eqz v3, :cond_d

    .line 303
    .line 304
    goto :goto_8

    .line 305
    :cond_e
    const/4 v2, 0x0

    .line 306
    :goto_8
    check-cast v2, Ljava/lang/Long;

    .line 307
    .line 308
    if-eqz v2, :cond_f

    .line 309
    .line 310
    iget-object v0, v0, Lo02;->f0:Ljava/util/LinkedHashMap;

    .line 311
    .line 312
    invoke-interface {v0, v2}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 313
    .line 314
    .line 315
    move-result-object v0

    .line 316
    check-cast v0, Ls02;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 317
    .line 318
    :cond_f
    const/4 v6, 0x1

    .line 319
    goto :goto_7

    .line 320
    :goto_9
    monitor-exit v17

    .line 321
    if-eqz v13, :cond_10

    .line 322
    .line 323
    invoke-virtual {v13}, Ljava/util/ArrayList;->size()I

    .line 324
    .line 325
    .line 326
    move-result v0

    .line 327
    const/4 v12, 0x0

    .line 328
    :goto_a
    if-ge v12, v0, :cond_10

    .line 329
    .line 330
    invoke-virtual {v13, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 331
    .line 332
    .line 333
    move-result-object v1

    .line 334
    add-int/lit8 v12, v12, 0x1

    .line 335
    .line 336
    check-cast v1, Ln02;

    .line 337
    .line 338
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 339
    .line 340
    .line 341
    new-instance v2, Lt02;

    .line 342
    .line 343
    const/16 v3, 0xc

    .line 344
    .line 345
    invoke-direct {v2, v3}, Lt02;-><init>(I)V

    .line 346
    .line 347
    .line 348
    const-wide/16 v3, -0x1

    .line 349
    .line 350
    invoke-virtual {v1, v2, v3, v4}, Ln02;->a(Ljava/lang/Object;J)V

    .line 351
    .line 352
    .line 353
    goto :goto_a

    .line 354
    :cond_10
    if-eqz v6, :cond_13

    .line 355
    .line 356
    if-eqz v14, :cond_11

    .line 357
    .line 358
    new-instance v0, Lt02;

    .line 359
    .line 360
    const/16 v1, 0xb

    .line 361
    .line 362
    invoke-direct {v0, v1}, Lt02;-><init>(I)V

    .line 363
    .line 364
    .line 365
    :goto_b
    move-object/from16 v10, p7

    .line 366
    .line 367
    goto :goto_c

    .line 368
    :cond_11
    move-object/from16 v0, v18

    .line 369
    .line 370
    check-cast v0, Ls02;

    .line 371
    .line 372
    if-eqz v0, :cond_12

    .line 373
    .line 374
    iget-object v0, v0, Ls02;->a:Ljava/lang/Object;

    .line 375
    .line 376
    goto :goto_b

    .line 377
    :cond_12
    new-instance v0, Lt02;

    .line 378
    .line 379
    const/16 v1, 0xa

    .line 380
    .line 381
    invoke-direct {v0, v1}, Lt02;-><init>(I)V

    .line 382
    .line 383
    .line 384
    goto :goto_b

    .line 385
    :goto_c
    invoke-interface {v10, v0}, Lm02;->g(Ljava/lang/Object;)V

    .line 386
    .line 387
    .line 388
    :cond_13
    return-void

    .line 389
    :catchall_0
    move-exception v0

    .line 390
    goto :goto_d

    .line 391
    :catchall_1
    move-exception v0

    .line 392
    goto/16 :goto_2

    .line 393
    .line 394
    :goto_d
    monitor-exit v17

    .line 395
    throw v0
.end method

.method public final j(JJZ)Ljava/util/ArrayList;
    .locals 7

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lo02;->e0:Ljava/util/ArrayList;

    .line 7
    .line 8
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    const/4 v2, 0x0

    .line 13
    :cond_0
    :goto_0
    if-ge v2, v1, :cond_1

    .line 14
    .line 15
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v3

    .line 19
    add-int/lit8 v2, v2, 0x1

    .line 20
    .line 21
    move-object v4, v3

    .line 22
    check-cast v4, Ln02;

    .line 23
    .line 24
    iget-boolean v5, v4, Ln02;->a:Z

    .line 25
    .line 26
    if-ne v5, p5, :cond_0

    .line 27
    .line 28
    iget-wide v5, v4, Ln02;->d:J

    .line 29
    .line 30
    cmp-long v5, v5, p1

    .line 31
    .line 32
    if-gez v5, :cond_0

    .line 33
    .line 34
    iget-wide v4, v4, Ln02;->e:J

    .line 35
    .line 36
    cmp-long v4, v4, p3

    .line 37
    .line 38
    if-gez v4, :cond_0

    .line 39
    .line 40
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_1
    invoke-virtual {p0, v0}, Ljava/util/ArrayList;->removeAll(Ljava/util/Collection;)Z

    .line 45
    .line 46
    .line 47
    return-object v0
.end method
