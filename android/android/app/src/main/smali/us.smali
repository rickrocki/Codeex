.class public final Lus;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lur;
.implements Ljava/lang/AutoCloseable;


# instance fields
.field public final W:Lku1;

.field public final X:Lf21;

.field public final Y:Lv60;

.field public final Z:Lss;

.field public final a0:Lts;

.field public final b0:I


# direct methods
.method public constructor <init>(Lku1;Lf21;Lv60;Lss;Lts;)V
    .locals 0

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
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lus;->W:Lku1;

    .line 20
    .line 21
    iput-object p2, p0, Lus;->X:Lf21;

    .line 22
    .line 23
    iput-object p3, p0, Lus;->Y:Lv60;

    .line 24
    .line 25
    iput-object p4, p0, Lus;->Z:Lss;

    .line 26
    .line 27
    iput-object p5, p0, Lus;->a0:Lts;

    .line 28
    .line 29
    sget-object p1, Lvs;->a:Lwb;

    .line 30
    .line 31
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    sget-object p2, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 35
    .line 36
    invoke-virtual {p2, p1}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->incrementAndGet(Ljava/lang/Object;)I

    .line 37
    .line 38
    .line 39
    move-result p1

    .line 40
    iput p1, p0, Lus;->b0:I

    .line 41
    .line 42
    return-void
.end method

.method public static e(Lus;Ljava/util/List;Ljava/util/List;Ljava/util/List;Lmn1;Lmn1;Lmn1;Lb4;Lkotlin/jvm/functions/Function1;JJLs60;I)Ljava/lang/Object;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p14

    .line 4
    .line 5
    and-int/lit8 v2, v1, 0x8

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    if-eqz v2, :cond_0

    .line 9
    .line 10
    move-object v5, v3

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    move-object/from16 v5, p1

    .line 13
    .line 14
    :goto_0
    and-int/lit8 v2, v1, 0x10

    .line 15
    .line 16
    if-eqz v2, :cond_1

    .line 17
    .line 18
    move-object v6, v3

    .line 19
    goto :goto_1

    .line 20
    :cond_1
    move-object/from16 v6, p2

    .line 21
    .line 22
    :goto_1
    and-int/lit8 v2, v1, 0x20

    .line 23
    .line 24
    if-eqz v2, :cond_2

    .line 25
    .line 26
    move-object v7, v3

    .line 27
    goto :goto_2

    .line 28
    :cond_2
    move-object/from16 v7, p3

    .line 29
    .line 30
    :goto_2
    and-int/lit16 v1, v1, 0x200

    .line 31
    .line 32
    if-eqz v1, :cond_3

    .line 33
    .line 34
    move-object v11, v3

    .line 35
    goto :goto_3

    .line 36
    :cond_3
    move-object/from16 v11, p7

    .line 37
    .line 38
    :goto_3
    iget-object v1, v0, Lus;->W:Lku1;

    .line 39
    .line 40
    invoke-virtual {v1}, Lku1;->a()Z

    .line 41
    .line 42
    .line 43
    move-result v1

    .line 44
    if-nez v1, :cond_4

    .line 45
    .line 46
    iget-object v4, v0, Lus;->Y:Lv60;

    .line 47
    .line 48
    new-instance v14, Ljava/lang/Long;

    .line 49
    .line 50
    move-wide/from16 v0, p9

    .line 51
    .line 52
    invoke-direct {v14, v0, v1}, Ljava/lang/Long;-><init>(J)V

    .line 53
    .line 54
    .line 55
    new-instance v15, Ljava/lang/Long;

    .line 56
    .line 57
    move-wide/from16 v0, p11

    .line 58
    .line 59
    invoke-direct {v15, v0, v1}, Ljava/lang/Long;-><init>(J)V

    .line 60
    .line 61
    .line 62
    const/16 v13, 0x3c

    .line 63
    .line 64
    move-object/from16 v8, p4

    .line 65
    .line 66
    move-object/from16 v9, p5

    .line 67
    .line 68
    move-object/from16 v10, p6

    .line 69
    .line 70
    move-object/from16 v12, p8

    .line 71
    .line 72
    move-object/from16 v16, p13

    .line 73
    .line 74
    invoke-virtual/range {v4 .. v16}, Lv60;->a(Ljava/util/List;Ljava/util/List;Ljava/util/List;Lmn1;Lmn1;Lmn1;Lb4;Lkotlin/jvm/functions/Function1;ILjava/lang/Long;Ljava/lang/Long;Ls60;)Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v0

    .line 78
    return-object v0

    .line 79
    :cond_4
    const-string v1, "Cannot call lock3A on "

    .line 80
    .line 81
    const-string v2, " after close."

    .line 82
    .line 83
    invoke-static {v0, v2, v1}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    return-object v3
.end method

.method public static h(Lus;ZZJ)Lp30;
    .locals 6

    .line 1
    iget-object v0, p0, Lus;->W:Lku1;

    .line 2
    .line 3
    invoke-virtual {v0}, Lku1;->a()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_5

    .line 8
    .line 9
    iget-object p0, p0, Lus;->Y:Lv60;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    sget-object v0, Lv60;->q:Ljava/util/Map;

    .line 15
    .line 16
    if-eqz p1, :cond_0

    .line 17
    .line 18
    move-object v1, v0

    .line 19
    goto :goto_0

    .line 20
    :cond_0
    sget-object v1, Lv60;->p:Ljava/util/Map;

    .line 21
    .line 22
    :goto_0
    new-instance v2, Lt60;

    .line 23
    .line 24
    invoke-direct {v2, p2, p1}, Lt60;-><init>(ZZ)V

    .line 25
    .line 26
    .line 27
    iget-object p1, p0, Lv60;->d:Lpm1;

    .line 28
    .line 29
    sget-object p2, Lv60;->r:Lp30;

    .line 30
    .line 31
    iget-object v3, p0, Lv60;->a:Lf21;

    .line 32
    .line 33
    iget-object v4, v3, Lf21;->c:Ld21;

    .line 34
    .line 35
    invoke-virtual {v4}, Ld21;->h()Lhd2;

    .line 36
    .line 37
    .line 38
    move-result-object v4

    .line 39
    if-nez v4, :cond_1

    .line 40
    .line 41
    return-object p2

    .line 42
    :cond_1
    if-eqz v1, :cond_2

    .line 43
    .line 44
    move-object v0, v1

    .line 45
    :cond_2
    invoke-interface {v0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 46
    .line 47
    .line 48
    move-result-object v1

    .line 49
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 50
    .line 51
    .line 52
    move-result-object v1

    .line 53
    :goto_1
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 54
    .line 55
    .line 56
    move-result v4

    .line 57
    if-eqz v4, :cond_3

    .line 58
    .line 59
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object v4

    .line 63
    check-cast v4, Ljava/util/Map$Entry;

    .line 64
    .line 65
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object v4

    .line 69
    const/4 v5, 0x1

    .line 70
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 71
    .line 72
    .line 73
    move-result-object v5

    .line 74
    invoke-static {v4, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 75
    .line 76
    .line 77
    goto :goto_1

    .line 78
    :cond_3
    new-instance v1, Lbf2;

    .line 79
    .line 80
    const/16 v4, 0x3c

    .line 81
    .line 82
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 83
    .line 84
    .line 85
    move-result-object v4

    .line 86
    invoke-static {p3, p4}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 87
    .line 88
    .line 89
    move-result-object p3

    .line 90
    invoke-direct {v1, v2, v4, p3}, Lbf2;-><init>(Lkotlin/jvm/functions/Function1;Ljava/lang/Integer;Ljava/lang/Long;)V

    .line 91
    .line 92
    .line 93
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 94
    .line 95
    .line 96
    iget-object p1, p1, Lpm1;->W:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 97
    .line 98
    invoke-virtual {p1, v1}, Ljava/util/concurrent/CopyOnWriteArrayList;->add(Ljava/lang/Object;)Z

    .line 99
    .line 100
    .line 101
    const-string p3, "CXCP"

    .line 102
    .line 103
    const-string p4, "lock3AForCapture - sending a request to trigger ae precapture metering and af."

    .line 104
    .line 105
    invoke-static {p3, p4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 106
    .line 107
    .line 108
    invoke-virtual {v3, v0}, Lf21;->e(Ljava/util/Map;)Z

    .line 109
    .line 110
    .line 111
    move-result p3

    .line 112
    if-nez p3, :cond_4

    .line 113
    .line 114
    invoke-virtual {p1, v1}, Ljava/util/concurrent/CopyOnWriteArrayList;->remove(Ljava/lang/Object;)Z

    .line 115
    .line 116
    .line 117
    return-object p2

    .line 118
    :cond_4
    iget-object p0, p0, Lv60;->c:Ln21;

    .line 119
    .line 120
    invoke-virtual {p0}, Ln21;->b()Ljava/util/LinkedHashMap;

    .line 121
    .line 122
    .line 123
    move-result-object p0

    .line 124
    invoke-virtual {v3, p0}, Lf21;->f(Ljava/util/LinkedHashMap;)V

    .line 125
    .line 126
    .line 127
    iget-object p0, v1, Lbf2;->Z:Lp30;

    .line 128
    .line 129
    return-object p0

    .line 130
    :cond_5
    const-string p1, "Cannot call lock3AForCapture on "

    .line 131
    .line 132
    const-string p2, " after close."

    .line 133
    .line 134
    invoke-static {p0, p2, p1}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 135
    .line 136
    .line 137
    const/4 p0, 0x0

    .line 138
    return-object p0
.end method

.method public static s(Lus;JI)Lp30;
    .locals 23

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    sget-object v1, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 4
    .line 5
    and-int/lit8 v2, p3, 0x1

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    if-eqz v2, :cond_0

    .line 9
    .line 10
    move-object v2, v3

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    move-object v2, v1

    .line 13
    :goto_0
    and-int/lit8 v4, p3, 0x4

    .line 14
    .line 15
    if-eqz v4, :cond_1

    .line 16
    .line 17
    move-object v4, v3

    .line 18
    goto :goto_1

    .line 19
    :cond_1
    move-object v4, v1

    .line 20
    :goto_1
    and-int/lit8 v5, p3, 0x20

    .line 21
    .line 22
    if-eqz v5, :cond_2

    .line 23
    .line 24
    const-wide v5, 0xb2d05e00L

    .line 25
    .line 26
    .line 27
    .line 28
    .line 29
    goto :goto_2

    .line 30
    :cond_2
    move-wide/from16 v5, p1

    .line 31
    .line 32
    :goto_2
    iget-object v7, v0, Lus;->W:Lku1;

    .line 33
    .line 34
    invoke-virtual {v7}, Lku1;->a()Z

    .line 35
    .line 36
    .line 37
    move-result v7

    .line 38
    if-nez v7, :cond_10

    .line 39
    .line 40
    iget-object v0, v0, Lus;->Y:Lv60;

    .line 41
    .line 42
    new-instance v7, Ljava/lang/Long;

    .line 43
    .line 44
    invoke-direct {v7, v5, v6}, Ljava/lang/Long;-><init>(J)V

    .line 45
    .line 46
    .line 47
    sget-object v5, Lv60;->r:Lp30;

    .line 48
    .line 49
    iget-object v6, v0, Lv60;->a:Lf21;

    .line 50
    .line 51
    sget-object v8, Lot;->i:Lnt;

    .line 52
    .line 53
    iget-object v9, v0, Lv60;->b:Lot;

    .line 54
    .line 55
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 56
    .line 57
    .line 58
    invoke-static {v9}, Lnt;->c(Lot;)Z

    .line 59
    .line 60
    .line 61
    move-result v8

    .line 62
    if-nez v8, :cond_3

    .line 63
    .line 64
    move-object v8, v3

    .line 65
    goto :goto_3

    .line 66
    :cond_3
    move-object v8, v1

    .line 67
    :goto_3
    invoke-static {v2, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 68
    .line 69
    .line 70
    move-result v9

    .line 71
    if-nez v9, :cond_4

    .line 72
    .line 73
    invoke-static {v8, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    move-result v9

    .line 77
    if-nez v9, :cond_4

    .line 78
    .line 79
    invoke-static {v4, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 80
    .line 81
    .line 82
    move-result v9

    .line 83
    if-nez v9, :cond_4

    .line 84
    .line 85
    sget-object v0, Lv60;->y:Lp30;

    .line 86
    .line 87
    return-object v0

    .line 88
    :cond_4
    iget-object v9, v6, Lf21;->c:Ld21;

    .line 89
    .line 90
    invoke-virtual {v9}, Ld21;->h()Lhd2;

    .line 91
    .line 92
    .line 93
    move-result-object v9

    .line 94
    if-nez v9, :cond_5

    .line 95
    .line 96
    return-object v5

    .line 97
    :cond_5
    invoke-static {v8, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 98
    .line 99
    .line 100
    move-result v9

    .line 101
    const-string v10, "CXCP"

    .line 102
    .line 103
    if-eqz v9, :cond_7

    .line 104
    .line 105
    const-string v9, "unlock3A - sending a request to unlock af first."

    .line 106
    .line 107
    invoke-static {v10, v9}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 108
    .line 109
    .line 110
    sget-object v9, Lv60;->o:Ljava/util/Map;

    .line 111
    .line 112
    invoke-virtual {v6, v9}, Lf21;->e(Ljava/util/Map;)Z

    .line 113
    .line 114
    .line 115
    move-result v9

    .line 116
    if-nez v9, :cond_6

    .line 117
    .line 118
    const-string v0, "unlock3A - failed to send a request to unlock af first."

    .line 119
    .line 120
    invoke-static {v10, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 121
    .line 122
    .line 123
    return-object v5

    .line 124
    :cond_6
    iget-object v11, v0, Lv60;->c:Ln21;

    .line 125
    .line 126
    sget-object v20, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 127
    .line 128
    const/16 v21, 0x0

    .line 129
    .line 130
    const/16 v22, 0x5ff

    .line 131
    .line 132
    const/4 v12, 0x0

    .line 133
    const/4 v13, 0x0

    .line 134
    const/4 v14, 0x0

    .line 135
    const/4 v15, 0x0

    .line 136
    const/16 v16, 0x0

    .line 137
    .line 138
    const/16 v17, 0x0

    .line 139
    .line 140
    const/16 v18, 0x0

    .line 141
    .line 142
    const/16 v19, 0x0

    .line 143
    .line 144
    invoke-static/range {v11 .. v22}, Ln21;->c(Ln21;Lb4;Lc4;Ljg;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;I)V

    .line 145
    .line 146
    .line 147
    :cond_7
    invoke-static {v2, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result v5

    .line 151
    invoke-static {v8, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 152
    .line 153
    .line 154
    move-result v8

    .line 155
    invoke-static {v4, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 156
    .line 157
    .line 158
    move-result v9

    .line 159
    if-nez v5, :cond_8

    .line 160
    .line 161
    if-nez v8, :cond_8

    .line 162
    .line 163
    if-nez v9, :cond_8

    .line 164
    .line 165
    sget-object v5, Lwk0;->W:Lwk0;

    .line 166
    .line 167
    goto :goto_4

    .line 168
    :cond_8
    new-instance v11, Ljava/util/LinkedHashMap;

    .line 169
    .line 170
    invoke-direct {v11}, Ljava/util/LinkedHashMap;-><init>()V

    .line 171
    .line 172
    .line 173
    if-eqz v5, :cond_9

    .line 174
    .line 175
    sget-object v5, Landroid/hardware/camera2/CaptureResult;->CONTROL_AE_STATE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 176
    .line 177
    sget-object v12, Lv60;->s:Ljava/util/List;

    .line 178
    .line 179
    invoke-interface {v11, v5, v12}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 180
    .line 181
    .line 182
    :cond_9
    if-eqz v8, :cond_a

    .line 183
    .line 184
    sget-object v5, Landroid/hardware/camera2/CaptureResult;->CONTROL_AF_STATE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 185
    .line 186
    sget-object v8, Lv60;->t:Ljava/util/List;

    .line 187
    .line 188
    invoke-interface {v11, v5, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 189
    .line 190
    .line 191
    :cond_a
    if-eqz v9, :cond_b

    .line 192
    .line 193
    sget-object v5, Landroid/hardware/camera2/CaptureResult;->CONTROL_AWB_STATE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 194
    .line 195
    sget-object v8, Lv60;->u:Ljava/util/List;

    .line 196
    .line 197
    invoke-interface {v11, v5, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 198
    .line 199
    .line 200
    :cond_b
    move-object v5, v11

    .line 201
    :goto_4
    new-instance v8, Lk92;

    .line 202
    .line 203
    const/4 v9, 0x4

    .line 204
    invoke-direct {v8, v5, v9}, Lk92;-><init>(Ljava/lang/Object;B)V

    .line 205
    .line 206
    .line 207
    new-instance v5, Lbf2;

    .line 208
    .line 209
    const/16 v9, 0x3c

    .line 210
    .line 211
    invoke-static {v9}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 212
    .line 213
    .line 214
    move-result-object v9

    .line 215
    invoke-direct {v5, v8, v9, v7}, Lbf2;-><init>(Lkotlin/jvm/functions/Function1;Ljava/lang/Integer;Ljava/lang/Long;)V

    .line 216
    .line 217
    .line 218
    iget-object v7, v0, Lv60;->d:Lpm1;

    .line 219
    .line 220
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 221
    .line 222
    .line 223
    iget-object v7, v7, Lpm1;->W:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 224
    .line 225
    invoke-virtual {v7, v5}, Ljava/util/concurrent/CopyOnWriteArrayList;->add(Ljava/lang/Object;)Z

    .line 226
    .line 227
    .line 228
    invoke-static {v2, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 229
    .line 230
    .line 231
    move-result v2

    .line 232
    if-eqz v2, :cond_c

    .line 233
    .line 234
    sget-object v2, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 235
    .line 236
    goto :goto_5

    .line 237
    :cond_c
    move-object v2, v3

    .line 238
    :goto_5
    invoke-static {v4, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 239
    .line 240
    .line 241
    move-result v1

    .line 242
    if-eqz v1, :cond_d

    .line 243
    .line 244
    sget-object v3, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 245
    .line 246
    :cond_d
    if-nez v2, :cond_e

    .line 247
    .line 248
    if-eqz v3, :cond_f

    .line 249
    .line 250
    :cond_e
    new-instance v1, Ljava/lang/StringBuilder;

    .line 251
    .line 252
    const-string v4, "unlock3A - updating graph state, aeLock="

    .line 253
    .line 254
    invoke-direct {v1, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 255
    .line 256
    .line 257
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 258
    .line 259
    .line 260
    const-string v4, ", awbLock="

    .line 261
    .line 262
    invoke-virtual {v1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 263
    .line 264
    .line 265
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 266
    .line 267
    .line 268
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 269
    .line 270
    .line 271
    move-result-object v1

    .line 272
    invoke-static {v10, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 273
    .line 274
    .line 275
    iget-object v11, v0, Lv60;->c:Ln21;

    .line 276
    .line 277
    const/16 v20, 0x0

    .line 278
    .line 279
    const/16 v22, 0x2ff

    .line 280
    .line 281
    const/4 v12, 0x0

    .line 282
    const/4 v13, 0x0

    .line 283
    const/4 v14, 0x0

    .line 284
    const/4 v15, 0x0

    .line 285
    const/16 v16, 0x0

    .line 286
    .line 287
    const/16 v17, 0x0

    .line 288
    .line 289
    const/16 v18, 0x0

    .line 290
    .line 291
    move-object/from16 v19, v2

    .line 292
    .line 293
    move-object/from16 v21, v3

    .line 294
    .line 295
    invoke-static/range {v11 .. v22}, Ln21;->c(Ln21;Lb4;Lc4;Ljg;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;I)V

    .line 296
    .line 297
    .line 298
    :cond_f
    iget-object v0, v0, Lv60;->c:Ln21;

    .line 299
    .line 300
    invoke-virtual {v0}, Ln21;->b()Ljava/util/LinkedHashMap;

    .line 301
    .line 302
    .line 303
    move-result-object v0

    .line 304
    invoke-virtual {v6, v0}, Lf21;->f(Ljava/util/LinkedHashMap;)V

    .line 305
    .line 306
    .line 307
    iget-object v0, v5, Lbf2;->Z:Lp30;

    .line 308
    .line 309
    return-object v0

    .line 310
    :cond_10
    const-string v1, "Cannot call unlock3A on "

    .line 311
    .line 312
    const-string v2, " after close."

    .line 313
    .line 314
    invoke-static {v0, v2, v1}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 315
    .line 316
    .line 317
    return-object v3
.end method


# virtual methods
.method public final close()V
    .locals 1

    .line 1
    iget-object v0, p0, Lus;->Z:Lss;

    .line 2
    .line 3
    iget-object v0, v0, Lss;->a:Ljava/lang/Object;

    .line 4
    .line 5
    monitor-enter v0

    .line 6
    monitor-exit v0

    .line 7
    iget-object v0, p0, Lus;->a0:Lts;

    .line 8
    .line 9
    iget-object v0, v0, Lts;->a:Ljava/lang/Object;

    .line 10
    .line 11
    monitor-enter v0

    .line 12
    monitor-exit v0

    .line 13
    iget-object p0, p0, Lus;->W:Lku1;

    .line 14
    .line 15
    invoke-virtual {p0}, Lku1;->b()Z

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final j()Lp30;
    .locals 10

    .line 1
    iget-object v0, p0, Lus;->W:Lku1;

    .line 2
    .line 3
    invoke-virtual {v0}, Lku1;->a()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    if-nez v0, :cond_4

    .line 9
    .line 10
    iget-object v2, p0, Lus;->Y:Lv60;

    .line 11
    .line 12
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    sget-object p0, Lot;->i:Lnt;

    .line 16
    .line 17
    iget-object v0, v2, Lv60;->b:Lot;

    .line 18
    .line 19
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    sget-object p0, Landroid/hardware/camera2/CameraCharacteristics;->FLASH_INFO_AVAILABLE:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 26
    .line 27
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    check-cast v0, Lio;

    .line 31
    .line 32
    invoke-virtual {v0, p0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    check-cast p0, Ljava/lang/Boolean;

    .line 37
    .line 38
    if-eqz p0, :cond_0

    .line 39
    .line 40
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 41
    .line 42
    .line 43
    move-result p0

    .line 44
    goto :goto_0

    .line 45
    :cond_0
    const/4 p0, 0x0

    .line 46
    :goto_0
    if-nez p0, :cond_1

    .line 47
    .line 48
    iget-object p0, v0, Lio;->W:Ljava/lang/String;

    .line 49
    .line 50
    invoke-static {p0}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    new-instance v0, Ljava/lang/StringBuilder;

    .line 55
    .line 56
    const-string v1, "setTorchOn - "

    .line 57
    .line 58
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    const-string p0, " does not have a flash unit, ignoring."

    .line 65
    .line 66
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    const-string v0, "CXCP"

    .line 74
    .line 75
    invoke-static {v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 76
    .line 77
    .line 78
    sget-object p0, Lv60;->r:Lp30;

    .line 79
    .line 80
    return-object p0

    .line 81
    :cond_1
    iget-object p0, v2, Lv60;->c:Ln21;

    .line 82
    .line 83
    invoke-virtual {p0}, Ln21;->a()Lno2;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    iget-object p0, p0, Lno2;->a:Lb4;

    .line 88
    .line 89
    sget-object v0, Lb4;->b:Ljava/util/List;

    .line 90
    .line 91
    const/4 v0, 0x1

    .line 92
    if-eqz p0, :cond_3

    .line 93
    .line 94
    iget-byte p0, p0, Lb4;->a:B

    .line 95
    .line 96
    if-eq p0, v0, :cond_2

    .line 97
    .line 98
    if-nez p0, :cond_3

    .line 99
    .line 100
    :cond_2
    :goto_1
    move-object v3, v1

    .line 101
    goto :goto_2

    .line 102
    :cond_3
    new-instance v1, Lb4;

    .line 103
    .line 104
    invoke-direct {v1, v0}, Lb4;-><init>(I)V

    .line 105
    .line 106
    .line 107
    goto :goto_1

    .line 108
    :goto_2
    new-instance v6, Lbt0;

    .line 109
    .line 110
    const/4 p0, 0x2

    .line 111
    invoke-direct {v6, p0}, Lbt0;-><init>(I)V

    .line 112
    .line 113
    .line 114
    const/4 v5, 0x0

    .line 115
    const/4 v4, 0x0

    .line 116
    const/4 v7, 0x0

    .line 117
    const/4 v8, 0x0

    .line 118
    const/4 v9, 0x0

    .line 119
    invoke-virtual/range {v2 .. v9}, Lv60;->b(Lb4;Lc4;Ljg;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;)Lp30;

    .line 120
    .line 121
    .line 122
    move-result-object p0

    .line 123
    return-object p0

    .line 124
    :cond_4
    const-string v0, "Cannot call setTorchOn on "

    .line 125
    .line 126
    const-string v2, " after close."

    .line 127
    .line 128
    invoke-static {p0, v2, v0}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 129
    .line 130
    .line 131
    return-object v1
.end method

.method public final o()V
    .locals 2

    .line 1
    iget-object v0, p0, Lus;->W:Lku1;

    .line 2
    .line 3
    invoke-virtual {v0}, Lku1;->a()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-object p0, p0, Lus;->X:Lf21;

    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    invoke-virtual {p0, v0}, Lf21;->d(Lhd2;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    const-string v0, "Cannot call stopRepeating on "

    .line 17
    .line 18
    const-string v1, " after close."

    .line 19
    .line 20
    invoke-static {p0, v1, v0}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final p(Ljava/util/ArrayList;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lus;->W:Lku1;

    .line 2
    .line 3
    invoke-virtual {v0}, Lku1;->a()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_5

    .line 8
    .line 9
    invoke-virtual {p1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-nez v0, :cond_4

    .line 14
    .line 15
    iget-object p0, p0, Lus;->X:Lf21;

    .line 16
    .line 17
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    const/4 v1, 0x0

    .line 25
    :cond_0
    if-ge v1, v0, :cond_1

    .line 26
    .line 27
    invoke-virtual {p1, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v2

    .line 31
    add-int/lit8 v1, v1, 0x1

    .line 32
    .line 33
    move-object v3, v2

    .line 34
    check-cast v3, Lhd2;

    .line 35
    .line 36
    iget-object v3, v3, Lhd2;->f:Lff1;

    .line 37
    .line 38
    if-eqz v3, :cond_0

    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_1
    const/4 v2, 0x0

    .line 42
    :goto_0
    check-cast v2, Lhd2;

    .line 43
    .line 44
    if-eqz v2, :cond_2

    .line 45
    .line 46
    iget-object v0, p0, Lf21;->b:Ljs;

    .line 47
    .line 48
    iget-object v0, v0, Ljs;->d:Ljava/util/ArrayList;

    .line 49
    .line 50
    if-nez v0, :cond_2

    .line 51
    .line 52
    iget-object p1, v2, Lhd2;->f:Lff1;

    .line 53
    .line 54
    new-instance v0, Ljava/lang/StringBuilder;

    .line 55
    .line 56
    const-string v1, "Cannot submit "

    .line 57
    .line 58
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    const-string v1, " with input request "

    .line 65
    .line 66
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 70
    .line 71
    .line 72
    const-string p1, " to "

    .line 73
    .line 74
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 78
    .line 79
    .line 80
    const-string p0, " because CameraGraph was not configured to support reprocessing"

    .line 81
    .line 82
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 90
    .line 91
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    invoke-direct {p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    throw p1

    .line 99
    :cond_2
    iget-object p0, p0, Lf21;->c:Ld21;

    .line 100
    .line 101
    iget-object v0, p0, Ld21;->d0:Lcd0;

    .line 102
    .line 103
    new-instance v1, Lq11;

    .line 104
    .line 105
    invoke-direct {v1, p1}, Lq11;-><init>(Ljava/util/ArrayList;)V

    .line 106
    .line 107
    .line 108
    invoke-virtual {v0, v1}, Lcd0;->i(Ljava/lang/Object;)Z

    .line 109
    .line 110
    .line 111
    move-result v0

    .line 112
    if-nez v0, :cond_3

    .line 113
    .line 114
    invoke-virtual {p0, p1}, Ld21;->d(Ljava/util/ArrayList;)V

    .line 115
    .line 116
    .line 117
    :cond_3
    return-void

    .line 118
    :cond_4
    const-string p0, "Cannot call submit with an empty list of Requests!"

    .line 119
    .line 120
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 121
    .line 122
    .line 123
    return-void

    .line 124
    :cond_5
    const-string p1, "Cannot call submit on "

    .line 125
    .line 126
    const-string v0, " after close."

    .line 127
    .line 128
    invoke-static {p0, v0, p1}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 129
    .line 130
    .line 131
    return-void
.end method

.method public final toString()Ljava/lang/String;
    .locals 1

    .line 1
    iget p0, p0, Lus;->b0:I

    .line 2
    .line 3
    const-string v0, "CameraGraph.Session-"

    .line 4
    .line 5
    invoke-static {p0, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final v(Z)Lp30;
    .locals 5

    .line 1
    iget-object v0, p0, Lus;->W:Lku1;

    .line 2
    .line 3
    invoke-virtual {v0}, Lku1;->a()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    if-nez v0, :cond_4

    .line 9
    .line 10
    sget-object v0, Lv60;->r:Lp30;

    .line 11
    .line 12
    iget-object p0, p0, Lus;->Y:Lv60;

    .line 13
    .line 14
    iget-object v2, p0, Lv60;->a:Lf21;

    .line 15
    .line 16
    iget-object v3, v2, Lf21;->c:Ld21;

    .line 17
    .line 18
    invoke-virtual {v3}, Ld21;->h()Lhd2;

    .line 19
    .line 20
    .line 21
    move-result-object v3

    .line 22
    if-eqz v3, :cond_1

    .line 23
    .line 24
    const-string v3, "CXCP"

    .line 25
    .line 26
    const-string v4, "unlock3APostCapture - sending a request to reset af and ae precapture metering."

    .line 27
    .line 28
    invoke-static {v3, v4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 29
    .line 30
    .line 31
    if-eqz p1, :cond_0

    .line 32
    .line 33
    sget-object v3, Lv60;->w:Ljava/util/Map;

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_0
    sget-object v3, Lv60;->v:Ljava/util/Map;

    .line 37
    .line 38
    :goto_0
    invoke-virtual {v2, v3}, Lf21;->e(Ljava/util/Map;)Z

    .line 39
    .line 40
    .line 41
    move-result v3

    .line 42
    if-nez v3, :cond_2

    .line 43
    .line 44
    :cond_1
    return-object v0

    .line 45
    :cond_2
    if-eqz p1, :cond_3

    .line 46
    .line 47
    new-instance p1, Lbf2;

    .line 48
    .line 49
    sget-object v0, Lv60;->x:Lk92;

    .line 50
    .line 51
    invoke-direct {p1, v0, v1, v1}, Lbf2;-><init>(Lkotlin/jvm/functions/Function1;Ljava/lang/Integer;Ljava/lang/Long;)V

    .line 52
    .line 53
    .line 54
    goto :goto_1

    .line 55
    :cond_3
    new-instance p1, Lbf2;

    .line 56
    .line 57
    sget-object v0, Lwk0;->W:Lwk0;

    .line 58
    .line 59
    invoke-direct {p1, v0}, Lbf2;-><init>(Ljava/util/Map;)V

    .line 60
    .line 61
    .line 62
    :goto_1
    iget-object v0, p0, Lv60;->d:Lpm1;

    .line 63
    .line 64
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 65
    .line 66
    .line 67
    iget-object v0, v0, Lpm1;->W:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 68
    .line 69
    invoke-virtual {v0, p1}, Ljava/util/concurrent/CopyOnWriteArrayList;->add(Ljava/lang/Object;)Z

    .line 70
    .line 71
    .line 72
    iget-object p0, p0, Lv60;->c:Ln21;

    .line 73
    .line 74
    invoke-virtual {p0}, Ln21;->b()Ljava/util/LinkedHashMap;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    invoke-virtual {v2, p0}, Lf21;->f(Ljava/util/LinkedHashMap;)V

    .line 79
    .line 80
    .line 81
    iget-object p0, p1, Lbf2;->Z:Lp30;

    .line 82
    .line 83
    return-object p0

    .line 84
    :cond_4
    const-string p1, "Cannot call unlock3APostCapture on "

    .line 85
    .line 86
    const-string v0, " after close."

    .line 87
    .line 88
    invoke-static {p0, v0, p1}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    return-object v1
.end method
