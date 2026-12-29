.class public final Lap;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lap;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lap;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lap;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    const/4 p1, 0x1

    .line 8
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 3

    .line 1
    iget-byte v0, p0, Lap;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lap;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object p0, p0, Lap;->X:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    new-instance v0, Lap;

    .line 11
    .line 12
    check-cast p0, Lcom/margelo/nitro/camera/RecorderSettings;

    .line 13
    .line 14
    check-cast v1, Lo91;

    .line 15
    .line 16
    const/16 v2, 0x9

    .line 17
    .line 18
    invoke-direct {v0, p0, v1, p1, v2}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 19
    .line 20
    .line 21
    return-object v0

    .line 22
    :pswitch_0
    new-instance v0, Lap;

    .line 23
    .line 24
    check-cast p0, Ljava/lang/String;

    .line 25
    .line 26
    check-cast v1, Lp81;

    .line 27
    .line 28
    const/16 v2, 0x8

    .line 29
    .line 30
    invoke-direct {v0, p0, v1, p1, v2}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 31
    .line 32
    .line 33
    return-object v0

    .line 34
    :pswitch_1
    new-instance v0, Lap;

    .line 35
    .line 36
    check-cast p0, Lcom/margelo/nitro/image/HybridImage;

    .line 37
    .line 38
    check-cast v1, Ljava/lang/Boolean;

    .line 39
    .line 40
    const/4 v2, 0x7

    .line 41
    invoke-direct {v0, p0, v1, p1, v2}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 42
    .line 43
    .line 44
    return-object v0

    .line 45
    :pswitch_2
    new-instance v0, Lap;

    .line 46
    .line 47
    check-cast p0, Lcom/margelo/nitro/camera/HybridFrameConverter;

    .line 48
    .line 49
    check-cast v1, Lcom/margelo/nitro/camera/HybridFrameSpec;

    .line 50
    .line 51
    const/4 v2, 0x6

    .line 52
    invoke-direct {v0, p0, v1, p1, v2}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 53
    .line 54
    .line 55
    return-object v0

    .line 56
    :pswitch_3
    new-instance v0, Lap;

    .line 57
    .line 58
    check-cast p0, Lcom/margelo/nitro/camera/HybridFrameConverter;

    .line 59
    .line 60
    check-cast v1, Lcom/margelo/nitro/camera/HybridDepthSpec;

    .line 61
    .line 62
    const/4 v2, 0x5

    .line 63
    invoke-direct {v0, p0, v1, p1, v2}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 64
    .line 65
    .line 66
    return-object v0

    .line 67
    :pswitch_4
    new-instance v0, Lap;

    .line 68
    .line 69
    check-cast p0, Lq61;

    .line 70
    .line 71
    check-cast v1, Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 72
    .line 73
    const/4 v2, 0x4

    .line 74
    invoke-direct {v0, p0, v1, p1, v2}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 75
    .line 76
    .line 77
    return-object v0

    .line 78
    :pswitch_5
    new-instance v0, Lap;

    .line 79
    .line 80
    check-cast p0, [Lcom/margelo/nitro/camera/CameraSessionConnection;

    .line 81
    .line 82
    check-cast v1, Ll61;

    .line 83
    .line 84
    const/4 v2, 0x3

    .line 85
    invoke-direct {v0, p0, v1, p1, v2}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 86
    .line 87
    .line 88
    return-object v0

    .line 89
    :pswitch_6
    new-instance v0, Lap;

    .line 90
    .line 91
    check-cast p0, Lhz;

    .line 92
    .line 93
    check-cast v1, Lhx;

    .line 94
    .line 95
    const/4 v2, 0x2

    .line 96
    invoke-direct {v0, p0, v1, p1, v2}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 97
    .line 98
    .line 99
    return-object v0

    .line 100
    :pswitch_7
    new-instance v0, Lap;

    .line 101
    .line 102
    check-cast p0, Lhz;

    .line 103
    .line 104
    check-cast v1, Lcz;

    .line 105
    .line 106
    const/4 v2, 0x1

    .line 107
    invoke-direct {v0, p0, v1, p1, v2}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 108
    .line 109
    .line 110
    return-object v0

    .line 111
    :pswitch_8
    new-instance v0, Lap;

    .line 112
    .line 113
    check-cast p0, Landroid/hardware/camera2/CameraDevice;

    .line 114
    .line 115
    check-cast v1, Lmc2;

    .line 116
    .line 117
    const/4 v2, 0x0

    .line 118
    invoke-direct {v0, p0, v1, p1, v2}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 119
    .line 120
    .line 121
    return-object v0

    .line 122
    nop

    .line 123
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lap;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    check-cast p1, Lq60;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0, p1}, Lap;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lap;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Lap;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Lap;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Lap;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Lap;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    return-object v1

    .line 31
    :pswitch_1
    invoke-virtual {p0, p1}, Lap;->create(Lq60;)Lq60;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    check-cast p0, Lap;

    .line 36
    .line 37
    invoke-virtual {p0, v1}, Lap;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0

    .line 42
    :pswitch_2
    invoke-virtual {p0, p1}, Lap;->create(Lq60;)Lq60;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    check-cast p0, Lap;

    .line 47
    .line 48
    invoke-virtual {p0, v1}, Lap;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0

    .line 53
    :pswitch_3
    invoke-virtual {p0, p1}, Lap;->create(Lq60;)Lq60;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    check-cast p0, Lap;

    .line 58
    .line 59
    invoke-virtual {p0, v1}, Lap;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    return-object p0

    .line 64
    :pswitch_4
    invoke-virtual {p0, p1}, Lap;->create(Lq60;)Lq60;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    check-cast p0, Lap;

    .line 69
    .line 70
    invoke-virtual {p0, v1}, Lap;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    const/4 p0, 0x0

    .line 74
    throw p0

    .line 75
    :pswitch_5
    invoke-virtual {p0, p1}, Lap;->create(Lq60;)Lq60;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    check-cast p0, Lap;

    .line 80
    .line 81
    invoke-virtual {p0, v1}, Lap;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object p0

    .line 85
    return-object p0

    .line 86
    :pswitch_6
    invoke-virtual {p0, p1}, Lap;->create(Lq60;)Lq60;

    .line 87
    .line 88
    .line 89
    move-result-object p0

    .line 90
    check-cast p0, Lap;

    .line 91
    .line 92
    invoke-virtual {p0, v1}, Lap;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 93
    .line 94
    .line 95
    return-object v1

    .line 96
    :pswitch_7
    invoke-virtual {p0, p1}, Lap;->create(Lq60;)Lq60;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    check-cast p0, Lap;

    .line 101
    .line 102
    invoke-virtual {p0, v1}, Lap;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 103
    .line 104
    .line 105
    return-object v1

    .line 106
    :pswitch_8
    invoke-virtual {p0, p1}, Lap;->create(Lq60;)Lq60;

    .line 107
    .line 108
    .line 109
    move-result-object p0

    .line 110
    check-cast p0, Lap;

    .line 111
    .line 112
    invoke-virtual {p0, v1}, Lap;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    return-object v1

    .line 116
    nop

    .line 117
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 29

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    iget-byte v0, v1, Lap;->W:B

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    const/4 v4, 0x0

    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    iget-object v0, v1, Lap;->Y:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v0, Lo91;

    .line 13
    .line 14
    iget-object v5, v0, Lo91;->W:Lcom/margelo/nitro/camera/VideoOutputOptions;

    .line 15
    .line 16
    const-wide/16 v6, 0x0

    .line 17
    .line 18
    invoke-static {v6, v7}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 19
    .line 20
    .line 21
    move-result-object v8

    .line 22
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    iget-object v1, v1, Lap;->X:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast v1, Lcom/margelo/nitro/camera/RecorderSettings;

    .line 28
    .line 29
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/RecorderSettings;->getFilePath()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v9

    .line 33
    if-eqz v9, :cond_0

    .line 34
    .line 35
    new-instance v9, Ljava/io/File;

    .line 36
    .line 37
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/RecorderSettings;->getFilePath()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v10

    .line 41
    invoke-direct {v9, v10}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    :goto_0
    move-object v11, v9

    .line 45
    goto :goto_1

    .line 46
    :cond_0
    const-string v9, "VisionCamera_"

    .line 47
    .line 48
    const-string v10, ".mp4"

    .line 49
    .line 50
    invoke-static {v9, v10}, Ljava/io/File;->createTempFile(Ljava/lang/String;Ljava/lang/String;)Ljava/io/File;

    .line 51
    .line 52
    .line 53
    move-result-object v9

    .line 54
    goto :goto_0

    .line 55
    :goto_1
    invoke-virtual {v11}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 56
    .line 57
    .line 58
    move-result-object v9

    .line 59
    if-eqz v9, :cond_1

    .line 60
    .line 61
    invoke-virtual {v9}, Ljava/io/File;->mkdirs()Z

    .line 62
    .line 63
    .line 64
    :cond_1
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/RecorderSettings;->getLocation()Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 65
    .line 66
    .line 67
    move-result-object v9

    .line 68
    if-nez v9, :cond_b

    .line 69
    .line 70
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/RecorderSettings;->getMaxDuration()Ljava/lang/Double;

    .line 71
    .line 72
    .line 73
    move-result-object v9

    .line 74
    if-eqz v9, :cond_3

    .line 75
    .line 76
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/RecorderSettings;->getMaxDuration()Ljava/lang/Double;

    .line 77
    .line 78
    .line 79
    move-result-object v9

    .line 80
    invoke-virtual {v9}, Ljava/lang/Double;->doubleValue()D

    .line 81
    .line 82
    .line 83
    move-result-wide v9

    .line 84
    const-wide v12, 0x408f400000000000L    # 1000.0

    .line 85
    .line 86
    .line 87
    .line 88
    .line 89
    mul-double/2addr v9, v12

    .line 90
    double-to-long v9, v9

    .line 91
    cmp-long v12, v9, v6

    .line 92
    .line 93
    if-ltz v12, :cond_2

    .line 94
    .line 95
    move v12, v2

    .line 96
    goto :goto_2

    .line 97
    :cond_2
    const/4 v12, 0x0

    .line 98
    :goto_2
    const-string v13, "The specified duration limit can\'t be negative."

    .line 99
    .line 100
    invoke-static {v13, v12}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 101
    .line 102
    .line 103
    invoke-static {v9, v10}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 104
    .line 105
    .line 106
    move-result-object v9

    .line 107
    goto :goto_3

    .line 108
    :cond_3
    move-object v9, v8

    .line 109
    :goto_3
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/RecorderSettings;->getMaxFileSize()Ljava/lang/Double;

    .line 110
    .line 111
    .line 112
    move-result-object v10

    .line 113
    if-eqz v10, :cond_5

    .line 114
    .line 115
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/RecorderSettings;->getMaxFileSize()Ljava/lang/Double;

    .line 116
    .line 117
    .line 118
    move-result-object v1

    .line 119
    invoke-virtual {v1}, Ljava/lang/Double;->doubleValue()D

    .line 120
    .line 121
    .line 122
    move-result-wide v12

    .line 123
    double-to-long v12, v12

    .line 124
    cmp-long v1, v12, v6

    .line 125
    .line 126
    if-ltz v1, :cond_4

    .line 127
    .line 128
    move v3, v2

    .line 129
    goto :goto_4

    .line 130
    :cond_4
    const/4 v3, 0x0

    .line 131
    :goto_4
    const-string v1, "The specified file size limit can\'t be negative."

    .line 132
    .line 133
    invoke-static {v1, v3}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 134
    .line 135
    .line 136
    invoke-static {v12, v13}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 137
    .line 138
    .line 139
    move-result-object v8

    .line 140
    :cond_5
    new-instance v1, Lir0;

    .line 141
    .line 142
    const-string v3, ""

    .line 143
    .line 144
    invoke-virtual {v3}, Ljava/lang/String;->isEmpty()Z

    .line 145
    .line 146
    .line 147
    move-result v6

    .line 148
    if-eqz v6, :cond_a

    .line 149
    .line 150
    new-instance v10, Loe;

    .line 151
    .line 152
    invoke-virtual {v8}, Ljava/lang/Long;->longValue()J

    .line 153
    .line 154
    .line 155
    move-result-wide v12

    .line 156
    invoke-virtual {v9}, Ljava/lang/Long;->longValue()J

    .line 157
    .line 158
    .line 159
    move-result-wide v14

    .line 160
    invoke-direct/range {v10 .. v15}, Loe;-><init>(Ljava/io/File;JJ)V

    .line 161
    .line 162
    .line 163
    invoke-direct {v1, v10}, Lir0;-><init>(Loe;)V

    .line 164
    .line 165
    .line 166
    iget-object v0, v0, Lo91;->Z:Ldc2;

    .line 167
    .line 168
    sget-object v3, Lcom/margelo/nitro/NitroModules;->Companion:Lcw1;

    .line 169
    .line 170
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 171
    .line 172
    .line 173
    invoke-static {}, Lcom/margelo/nitro/NitroModules;->access$getApplicationContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 174
    .line 175
    .line 176
    move-result-object v3

    .line 177
    if-eqz v3, :cond_9

    .line 178
    .line 179
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 180
    .line 181
    .line 182
    new-instance v4, Lw12;

    .line 183
    .line 184
    invoke-direct {v4, v3, v0, v1}, Lw12;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Ldc2;Lir0;)V

    .line 185
    .line 186
    .line 187
    invoke-virtual {v5}, Lcom/margelo/nitro/camera/VideoOutputOptions;->getEnableAudio()Ljava/lang/Boolean;

    .line 188
    .line 189
    .line 190
    move-result-object v1

    .line 191
    sget-object v3, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 192
    .line 193
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 194
    .line 195
    .line 196
    move-result v1

    .line 197
    if-eqz v1, :cond_7

    .line 198
    .line 199
    iget-object v1, v4, Lw12;->c:Landroid/content/Context;

    .line 200
    .line 201
    const-string v6, "android.permission.RECORD_AUDIO"

    .line 202
    .line 203
    invoke-static {v1, v6}, Ldv3;->e(Landroid/content/Context;Ljava/lang/String;)I

    .line 204
    .line 205
    .line 206
    move-result v1

    .line 207
    const/4 v6, -0x1

    .line 208
    if-eq v1, v6, :cond_6

    .line 209
    .line 210
    iget-object v0, v0, Ldc2;->H:Lfu1;

    .line 211
    .line 212
    invoke-static {v0}, Ldc2;->p(Lfu1;)Ljava/lang/Object;

    .line 213
    .line 214
    .line 215
    move-result-object v0

    .line 216
    check-cast v0, Lfq1;

    .line 217
    .line 218
    iget-object v0, v0, Lfq1;->b:Lsc;

    .line 219
    .line 220
    iput-boolean v2, v4, Lw12;->f:Z

    .line 221
    .line 222
    goto :goto_5

    .line 223
    :cond_6
    new-instance v0, Ljava/lang/SecurityException;

    .line 224
    .line 225
    const-string v1, "Attempted to enable audio for recording but application does not have RECORD_AUDIO permission granted."

    .line 226
    .line 227
    invoke-direct {v0, v1}, Ljava/lang/SecurityException;-><init>(Ljava/lang/String;)V

    .line 228
    .line 229
    .line 230
    throw v0

    .line 231
    :cond_7
    :goto_5
    invoke-virtual {v5}, Lcom/margelo/nitro/camera/VideoOutputOptions;->getEnablePersistentRecorder()Ljava/lang/Boolean;

    .line 232
    .line 233
    .line 234
    move-result-object v0

    .line 235
    invoke-static {v0, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 236
    .line 237
    .line 238
    move-result v0

    .line 239
    if-eqz v0, :cond_8

    .line 240
    .line 241
    iput-boolean v2, v4, Lw12;->g:Z

    .line 242
    .line 243
    :cond_8
    new-instance v0, Ls91;

    .line 244
    .line 245
    invoke-direct {v0, v4, v11}, Ls91;-><init>(Lw12;Ljava/io/File;)V

    .line 246
    .line 247
    .line 248
    move-object v4, v0

    .line 249
    goto :goto_6

    .line 250
    :cond_9
    const-string v0, "No ApplicationContext!"

    .line 251
    .line 252
    invoke-static {v0}, Lw41;->d(Ljava/lang/String;)V

    .line 253
    .line 254
    .line 255
    goto :goto_6

    .line 256
    :cond_a
    const-string v0, "Missing required properties:"

    .line 257
    .line 258
    invoke-virtual {v0, v3}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 259
    .line 260
    .line 261
    move-result-object v0

    .line 262
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 263
    .line 264
    .line 265
    goto :goto_6

    .line 266
    :cond_b
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/RecorderSettings;->getLocation()Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 267
    .line 268
    .line 269
    const-string v0, "Location is not of type `NativeLocation`!"

    .line 270
    .line 271
    invoke-static {v0}, Lw41;->d(Ljava/lang/String;)V

    .line 272
    .line 273
    .line 274
    :goto_6
    return-object v4

    .line 275
    :pswitch_0
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 276
    .line 277
    .line 278
    new-instance v0, Ljava/io/File;

    .line 279
    .line 280
    iget-object v2, v1, Lap;->X:Ljava/lang/Object;

    .line 281
    .line 282
    check-cast v2, Ljava/lang/String;

    .line 283
    .line 284
    invoke-direct {v0, v2}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 285
    .line 286
    .line 287
    iget-object v1, v1, Lap;->Y:Ljava/lang/Object;

    .line 288
    .line 289
    check-cast v1, Lp81;

    .line 290
    .line 291
    invoke-virtual {v1, v0}, Lp81;->l(Ljava/io/File;)V

    .line 292
    .line 293
    .line 294
    sget-object v0, Ln13;->a:Ln13;

    .line 295
    .line 296
    return-object v0

    .line 297
    :pswitch_1
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 298
    .line 299
    .line 300
    iget-object v0, v1, Lap;->X:Ljava/lang/Object;

    .line 301
    .line 302
    check-cast v0, Lcom/margelo/nitro/image/HybridImage;

    .line 303
    .line 304
    iget-object v1, v1, Lap;->Y:Ljava/lang/Object;

    .line 305
    .line 306
    check-cast v1, Ljava/lang/Boolean;

    .line 307
    .line 308
    invoke-virtual {v0, v1}, Lcom/margelo/nitro/image/HybridImage;->toRawPixelData(Ljava/lang/Boolean;)Lcom/margelo/nitro/image/RawPixelData;

    .line 309
    .line 310
    .line 311
    move-result-object v0

    .line 312
    return-object v0

    .line 313
    :pswitch_2
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 314
    .line 315
    .line 316
    iget-object v0, v1, Lap;->X:Ljava/lang/Object;

    .line 317
    .line 318
    check-cast v0, Lcom/margelo/nitro/camera/HybridFrameConverter;

    .line 319
    .line 320
    iget-object v1, v1, Lap;->Y:Ljava/lang/Object;

    .line 321
    .line 322
    check-cast v1, Lcom/margelo/nitro/camera/HybridFrameSpec;

    .line 323
    .line 324
    invoke-virtual {v0, v1}, Lcom/margelo/nitro/camera/HybridFrameConverter;->convertFrameToImage(Lcom/margelo/nitro/camera/HybridFrameSpec;)Lcom/margelo/nitro/image/HybridImageSpec;

    .line 325
    .line 326
    .line 327
    move-result-object v0

    .line 328
    return-object v0

    .line 329
    :pswitch_3
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 330
    .line 331
    .line 332
    iget-object v0, v1, Lap;->X:Ljava/lang/Object;

    .line 333
    .line 334
    check-cast v0, Lcom/margelo/nitro/camera/HybridFrameConverter;

    .line 335
    .line 336
    iget-object v1, v1, Lap;->Y:Ljava/lang/Object;

    .line 337
    .line 338
    check-cast v1, Lcom/margelo/nitro/camera/HybridDepthSpec;

    .line 339
    .line 340
    invoke-virtual {v0, v1}, Lcom/margelo/nitro/camera/HybridFrameConverter;->convertDepthToImage(Lcom/margelo/nitro/camera/HybridDepthSpec;)Lcom/margelo/nitro/image/HybridImageSpec;

    .line 341
    .line 342
    .line 343
    move-result-object v0

    .line 344
    return-object v0

    .line 345
    :pswitch_4
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 346
    .line 347
    .line 348
    iget-object v0, v1, Lap;->X:Ljava/lang/Object;

    .line 349
    .line 350
    check-cast v0, Lq61;

    .line 351
    .line 352
    iget-object v1, v1, Lap;->Y:Ljava/lang/Object;

    .line 353
    .line 354
    check-cast v1, Lcom/margelo/nitro/camera/DepthPixelFormat;

    .line 355
    .line 356
    invoke-virtual {v0, v1}, Lq61;->convert(Lcom/margelo/nitro/camera/DepthPixelFormat;)Lcom/margelo/nitro/camera/HybridDepthSpec;

    .line 357
    .line 358
    .line 359
    throw v4

    .line 360
    :pswitch_5
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 361
    .line 362
    .line 363
    const-string v0, "HybridCameraSessionSpec"

    .line 364
    .line 365
    iget-object v5, v1, Lap;->X:Ljava/lang/Object;

    .line 366
    .line 367
    check-cast v5, [Lcom/margelo/nitro/camera/CameraSessionConnection;

    .line 368
    .line 369
    array-length v5, v5

    .line 370
    new-instance v6, Ljava/lang/StringBuilder;

    .line 371
    .line 372
    const-string v7, "Reconfiguring CameraSession with "

    .line 373
    .line 374
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 375
    .line 376
    .line 377
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 378
    .line 379
    .line 380
    const-string v5, " connection(s)..."

    .line 381
    .line 382
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 383
    .line 384
    .line 385
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 386
    .line 387
    .line 388
    move-result-object v5

    .line 389
    invoke-static {v0, v5}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 390
    .line 391
    .line 392
    iget-object v0, v1, Lap;->Y:Ljava/lang/Object;

    .line 393
    .line 394
    check-cast v0, Ll61;

    .line 395
    .line 396
    iget-object v0, v0, Ll61;->W:Lu52;

    .line 397
    .line 398
    iget-object v0, v0, Lu52;->W:Lcl1;

    .line 399
    .line 400
    invoke-virtual {v0}, Lcl1;->o()V

    .line 401
    .line 402
    .line 403
    iget-object v0, v1, Lap;->Y:Ljava/lang/Object;

    .line 404
    .line 405
    check-cast v0, Ll61;

    .line 406
    .line 407
    iget-object v0, v0, Ll61;->Z:Lw2;

    .line 408
    .line 409
    if-eqz v0, :cond_c

    .line 410
    .line 411
    invoke-interface {v0}, Ljava/io/Closeable;->close()V

    .line 412
    .line 413
    .line 414
    :cond_c
    iget-object v0, v1, Lap;->Y:Ljava/lang/Object;

    .line 415
    .line 416
    check-cast v0, Ll61;

    .line 417
    .line 418
    iput-object v4, v0, Ll61;->Z:Lw2;

    .line 419
    .line 420
    iget-object v0, v1, Lap;->X:Ljava/lang/Object;

    .line 421
    .line 422
    check-cast v0, [Lcom/margelo/nitro/camera/CameraSessionConnection;

    .line 423
    .line 424
    array-length v5, v0

    .line 425
    if-eqz v5, :cond_38

    .line 426
    .line 427
    if-eq v5, v2, :cond_32

    .line 428
    .line 429
    new-instance v0, Ljava/util/ArrayList;

    .line 430
    .line 431
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 432
    .line 433
    .line 434
    iget-object v5, v1, Lap;->X:Ljava/lang/Object;

    .line 435
    .line 436
    check-cast v5, [Lcom/margelo/nitro/camera/CameraSessionConnection;

    .line 437
    .line 438
    iget-object v7, v1, Lap;->Y:Ljava/lang/Object;

    .line 439
    .line 440
    check-cast v7, Ll61;

    .line 441
    .line 442
    new-instance v8, Ljava/util/ArrayList;

    .line 443
    .line 444
    array-length v9, v5

    .line 445
    invoke-direct {v8, v9}, Ljava/util/ArrayList;-><init>(I)V

    .line 446
    .line 447
    .line 448
    array-length v9, v5

    .line 449
    const/4 v10, 0x0

    .line 450
    :goto_7
    const/16 v14, 0xa

    .line 451
    .line 452
    if-ge v10, v9, :cond_13

    .line 453
    .line 454
    aget-object v11, v5, v10

    .line 455
    .line 456
    iget-object v12, v7, Ll61;->W:Lu52;

    .line 457
    .line 458
    invoke-static {v11, v12}, Ltx3;->a(Lcom/margelo/nitro/camera/CameraSessionConnection;Lu52;)Lzs;

    .line 459
    .line 460
    .line 461
    move-result-object v12

    .line 462
    invoke-virtual {v11}, Lcom/margelo/nitro/camera/CameraSessionConnection;->getOutputs()[Lcom/margelo/nitro/camera/CameraOutputConfiguration;

    .line 463
    .line 464
    .line 465
    move-result-object v11

    .line 466
    new-instance v13, Ljava/util/ArrayList;

    .line 467
    .line 468
    array-length v15, v11

    .line 469
    invoke-direct {v13, v15}, Ljava/util/ArrayList;-><init>(I)V

    .line 470
    .line 471
    .line 472
    array-length v15, v11

    .line 473
    const/4 v4, 0x0

    .line 474
    :goto_8
    if-ge v4, v15, :cond_f

    .line 475
    .line 476
    aget-object v17, v11, v4

    .line 477
    .line 478
    move/from16 v18, v2

    .line 479
    .line 480
    invoke-virtual/range {v17 .. v17}, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->getOutput()Lcom/margelo/nitro/camera/HybridCameraOutputSpec;

    .line 481
    .line 482
    .line 483
    move-result-object v2

    .line 484
    instance-of v6, v2, Lvu1;

    .line 485
    .line 486
    if-eqz v6, :cond_d

    .line 487
    .line 488
    check-cast v2, Lvu1;

    .line 489
    .line 490
    goto :goto_9

    .line 491
    :cond_d
    const/4 v2, 0x0

    .line 492
    :goto_9
    if-eqz v2, :cond_e

    .line 493
    .line 494
    invoke-virtual {v13, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 495
    .line 496
    .line 497
    add-int/lit8 v4, v4, 0x1

    .line 498
    .line 499
    move/from16 v2, v18

    .line 500
    .line 501
    goto :goto_8

    .line 502
    :cond_e
    new-instance v0, Ljava/lang/Error;

    .line 503
    .line 504
    invoke-virtual/range {v17 .. v17}, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->getOutput()Lcom/margelo/nitro/camera/HybridCameraOutputSpec;

    .line 505
    .line 506
    .line 507
    move-result-object v1

    .line 508
    new-instance v2, Ljava/lang/StringBuilder;

    .line 509
    .line 510
    const-string v3, "Output "

    .line 511
    .line 512
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 513
    .line 514
    .line 515
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 516
    .line 517
    .line 518
    const-string v1, " is not of type `NativeCameraOutput`!"

    .line 519
    .line 520
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 521
    .line 522
    .line 523
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 524
    .line 525
    .line 526
    move-result-object v1

    .line 527
    invoke-direct {v0, v1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 528
    .line 529
    .line 530
    throw v0

    .line 531
    :cond_f
    move/from16 v18, v2

    .line 532
    .line 533
    sget-object v2, Lvk0;->W:Lvk0;

    .line 534
    .line 535
    invoke-static {v2}, Lmy3;->e(Ljava/util/List;)Ltu1;

    .line 536
    .line 537
    .line 538
    move-result-object v2

    .line 539
    new-instance v4, Ljava/util/ArrayList;

    .line 540
    .line 541
    invoke-static {v13, v14}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 542
    .line 543
    .line 544
    move-result v6

    .line 545
    invoke-direct {v4, v6}, Ljava/util/ArrayList;-><init>(I)V

    .line 546
    .line 547
    .line 548
    invoke-virtual {v13}, Ljava/util/ArrayList;->size()I

    .line 549
    .line 550
    .line 551
    move-result v6

    .line 552
    const/4 v11, 0x0

    .line 553
    :goto_a
    if-ge v11, v6, :cond_10

    .line 554
    .line 555
    invoke-virtual {v13, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 556
    .line 557
    .line 558
    move-result-object v15

    .line 559
    add-int/lit8 v11, v11, 0x1

    .line 560
    .line 561
    check-cast v15, Lvu1;

    .line 562
    .line 563
    invoke-interface {v15}, Lvu1;->b()Lcom/margelo/nitro/camera/MirrorMode;

    .line 564
    .line 565
    .line 566
    move-result-object v3

    .line 567
    invoke-interface {v15, v3, v2}, Lvu1;->f(Lcom/margelo/nitro/camera/MirrorMode;Ltu1;)Luu1;

    .line 568
    .line 569
    .line 570
    move-result-object v3

    .line 571
    invoke-virtual {v4, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 572
    .line 573
    .line 574
    goto :goto_a

    .line 575
    :cond_10
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 576
    .line 577
    .line 578
    new-instance v2, Lq33;

    .line 579
    .line 580
    invoke-direct {v2}, Lq33;-><init>()V

    .line 581
    .line 582
    .line 583
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 584
    .line 585
    .line 586
    move-result v3

    .line 587
    const/4 v6, 0x0

    .line 588
    :goto_b
    if-ge v6, v3, :cond_11

    .line 589
    .line 590
    invoke-virtual {v4, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 591
    .line 592
    .line 593
    move-result-object v11

    .line 594
    add-int/lit8 v6, v6, 0x1

    .line 595
    .line 596
    check-cast v11, Luu1;

    .line 597
    .line 598
    iget-object v11, v11, Luu1;->a:Lk23;

    .line 599
    .line 600
    iget-object v13, v2, Lq33;->a:Ljava/util/ArrayList;

    .line 601
    .line 602
    invoke-virtual {v13, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 603
    .line 604
    .line 605
    goto :goto_b

    .line 606
    :cond_11
    new-instance v3, Lu40;

    .line 607
    .line 608
    invoke-interface {v12}, Lzs;->j()Lyu;

    .line 609
    .line 610
    .line 611
    move-result-object v4

    .line 612
    iget-object v6, v2, Lq33;->a:Ljava/util/ArrayList;

    .line 613
    .line 614
    invoke-virtual {v6}, Ljava/util/ArrayList;->isEmpty()Z

    .line 615
    .line 616
    .line 617
    move-result v11

    .line 618
    xor-int/lit8 v11, v11, 0x1

    .line 619
    .line 620
    const-string v12, "UseCase must not be empty."

    .line 621
    .line 622
    invoke-static {v12, v11}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 623
    .line 624
    .line 625
    iget-object v2, v2, Lq33;->b:Ljava/util/ArrayList;

    .line 626
    .line 627
    invoke-virtual {v2}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 628
    .line 629
    .line 630
    move-result-object v11

    .line 631
    invoke-interface {v11}, Ljava/util/Iterator;->hasNext()Z

    .line 632
    .line 633
    .line 634
    move-result v12

    .line 635
    if-nez v12, :cond_12

    .line 636
    .line 637
    new-instance v11, Ltk2;

    .line 638
    .line 639
    const/4 v12, 0x0

    .line 640
    invoke-direct {v11, v6, v2, v14, v12}, Ltk2;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 641
    .line 642
    .line 643
    iget-object v2, v7, Ll61;->X:Lh80;

    .line 644
    .line 645
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 646
    .line 647
    .line 648
    iput-object v4, v3, Lu40;->a:Lyu;

    .line 649
    .line 650
    iput-object v11, v3, Lu40;->c:Ltk2;

    .line 651
    .line 652
    iput-object v2, v3, Lu40;->b:Ljl1;

    .line 653
    .line 654
    invoke-virtual {v8, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 655
    .line 656
    .line 657
    add-int/lit8 v10, v10, 0x1

    .line 658
    .line 659
    move/from16 v2, v18

    .line 660
    .line 661
    goto/16 :goto_7

    .line 662
    .line 663
    :cond_12
    invoke-static {v11}, Lo50;->k(Ljava/util/Iterator;)Ljava/lang/ClassCastException;

    .line 664
    .line 665
    .line 666
    move-result-object v0

    .line 667
    throw v0

    .line 668
    :cond_13
    move/from16 v18, v2

    .line 669
    .line 670
    const-string v2, "HybridCameraSessionSpec"

    .line 671
    .line 672
    new-instance v12, Lp2;

    .line 673
    .line 674
    const/16 v3, 0x15

    .line 675
    .line 676
    invoke-direct {v12, v3}, Lp2;-><init>(B)V

    .line 677
    .line 678
    .line 679
    const/16 v13, 0x1f

    .line 680
    .line 681
    const/4 v9, 0x0

    .line 682
    const/4 v10, 0x0

    .line 683
    const/4 v11, 0x0

    .line 684
    invoke-static/range {v8 .. v13}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 685
    .line 686
    .line 687
    move-result-object v3

    .line 688
    const-string v4, "Binding configs: "

    .line 689
    .line 690
    invoke-virtual {v4, v3}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 691
    .line 692
    .line 693
    move-result-object v3

    .line 694
    invoke-static {v2, v3}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 695
    .line 696
    .line 697
    iget-object v2, v1, Lap;->Y:Ljava/lang/Object;

    .line 698
    .line 699
    check-cast v2, Ll61;

    .line 700
    .line 701
    iget-object v2, v2, Ll61;->W:Lu52;

    .line 702
    .line 703
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 704
    .line 705
    .line 706
    iget-object v2, v2, Lu52;->W:Lcl1;

    .line 707
    .line 708
    const-string v3, "CX:bindToLifecycle-Concurrent"

    .line 709
    .line 710
    invoke-static {v3}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 711
    .line 712
    .line 713
    move-result-object v3

    .line 714
    invoke-static {v3}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 715
    .line 716
    .line 717
    :try_start_0
    invoke-virtual {v8}, Ljava/util/ArrayList;->size()I

    .line 718
    .line 719
    .line 720
    move-result v3

    .line 721
    const/4 v4, 0x2

    .line 722
    if-lt v3, v4, :cond_31

    .line 723
    .line 724
    const/4 v12, 0x0

    .line 725
    invoke-virtual {v8, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 726
    .line 727
    .line 728
    move-result-object v3

    .line 729
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 730
    .line 731
    .line 732
    check-cast v3, Lu40;

    .line 733
    .line 734
    move/from16 v4, v18

    .line 735
    .line 736
    invoke-virtual {v8, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 737
    .line 738
    .line 739
    move-result-object v5

    .line 740
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 741
    .line 742
    .line 743
    check-cast v5, Lu40;

    .line 744
    .line 745
    iget-object v4, v3, Lu40;->a:Lyu;

    .line 746
    .line 747
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 748
    .line 749
    .line 750
    invoke-virtual {v2, v4}, Lcl1;->m(Lyu;)Lyu;

    .line 751
    .line 752
    .line 753
    move-result-object v4

    .line 754
    iget-object v6, v5, Lu40;->a:Lyu;

    .line 755
    .line 756
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 757
    .line 758
    .line 759
    invoke-virtual {v2, v6}, Lcl1;->m(Lyu;)Lyu;

    .line 760
    .line 761
    .line 762
    move-result-object v6

    .line 763
    new-instance v7, Ljava/util/ArrayList;

    .line 764
    .line 765
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 766
    .line 767
    .line 768
    invoke-virtual {v4}, Lyu;->b()Ljava/lang/Integer;

    .line 769
    .line 770
    .line 771
    move-result-object v9

    .line 772
    invoke-virtual {v6}, Lyu;->b()Ljava/lang/Integer;

    .line 773
    .line 774
    .line 775
    move-result-object v10

    .line 776
    invoke-static {v9, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 777
    .line 778
    .line 779
    move-result v9

    .line 780
    if-eqz v9, :cond_1c

    .line 781
    .line 782
    iget-object v9, v4, Lyu;->b:Ljava/lang/String;

    .line 783
    .line 784
    if-eqz v9, :cond_1c

    .line 785
    .line 786
    iget-object v9, v6, Lyu;->b:Ljava/lang/String;

    .line 787
    .line 788
    if-eqz v9, :cond_1c

    .line 789
    .line 790
    invoke-virtual {v2}, Lcl1;->i()I

    .line 791
    .line 792
    .line 793
    move-result v9

    .line 794
    const/4 v10, 0x2

    .line 795
    if-eq v9, v10, :cond_1b

    .line 796
    .line 797
    invoke-virtual {v8}, Ljava/util/ArrayList;->size()I

    .line 798
    .line 799
    .line 800
    move-result v9

    .line 801
    if-gt v9, v10, :cond_1a

    .line 802
    .line 803
    iget-object v9, v3, Lu40;->b:Ljl1;

    .line 804
    .line 805
    iget-object v10, v5, Lu40;->b:Ljl1;

    .line 806
    .line 807
    invoke-static {v9, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 808
    .line 809
    .line 810
    move-result v9

    .line 811
    if-eqz v9, :cond_19

    .line 812
    .line 813
    iget-object v9, v3, Lu40;->c:Ltk2;

    .line 814
    .line 815
    iget-object v5, v5, Lu40;->c:Ltk2;

    .line 816
    .line 817
    iget-object v9, v9, Ltk2;->Y:Ljava/lang/Object;

    .line 818
    .line 819
    check-cast v9, Ljava/util/ArrayList;

    .line 820
    .line 821
    iget-object v5, v5, Ltk2;->Y:Ljava/lang/Object;

    .line 822
    .line 823
    check-cast v5, Ljava/util/ArrayList;

    .line 824
    .line 825
    invoke-virtual {v9, v5}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 826
    .line 827
    .line 828
    move-result v5

    .line 829
    if-eqz v5, :cond_19

    .line 830
    .line 831
    iget-object v5, v3, Lu40;->b:Ljl1;

    .line 832
    .line 833
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 834
    .line 835
    .line 836
    iget-object v9, v3, Lu40;->a:Lyu;

    .line 837
    .line 838
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 839
    .line 840
    .line 841
    iget-object v10, v3, Lu40;->c:Ltk2;

    .line 842
    .line 843
    iget-object v10, v10, Ltk2;->Y:Ljava/lang/Object;

    .line 844
    .line 845
    move-object/from16 v21, v10

    .line 846
    .line 847
    check-cast v21, Ljava/util/ArrayList;

    .line 848
    .line 849
    new-instance v10, Ljava/util/ArrayList;

    .line 850
    .line 851
    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 852
    .line 853
    .line 854
    invoke-virtual {v8}, Ljava/util/ArrayList;->size()I

    .line 855
    .line 856
    .line 857
    move-result v11

    .line 858
    const/4 v12, 0x0

    .line 859
    :goto_c
    if-ge v12, v11, :cond_18

    .line 860
    .line 861
    invoke-virtual {v8, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 862
    .line 863
    .line 864
    move-result-object v13

    .line 865
    add-int/lit8 v12, v12, 0x1

    .line 866
    .line 867
    check-cast v13, Lu40;

    .line 868
    .line 869
    if-ne v13, v3, :cond_14

    .line 870
    .line 871
    move-object v14, v4

    .line 872
    goto :goto_d

    .line 873
    :cond_14
    move-object v14, v6

    .line 874
    :goto_d
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 875
    .line 876
    .line 877
    iget-object v15, v13, Lu40;->c:Ltk2;

    .line 878
    .line 879
    iget-object v15, v15, Ltk2;->X:Ljava/lang/Object;

    .line 880
    .line 881
    check-cast v15, Ljava/util/ArrayList;

    .line 882
    .line 883
    move-object/from16 p1, v4

    .line 884
    .line 885
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    .line 886
    .line 887
    .line 888
    move-result v4

    .line 889
    move-object/from16 v19, v6

    .line 890
    .line 891
    const/4 v6, 0x0

    .line 892
    :goto_e
    if-ge v6, v4, :cond_17

    .line 893
    .line 894
    invoke-virtual {v15, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 895
    .line 896
    .line 897
    move-result-object v20

    .line 898
    add-int/lit8 v6, v6, 0x1

    .line 899
    .line 900
    invoke-virtual/range {v20 .. v20}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 901
    .line 902
    .line 903
    move/from16 v22, v4

    .line 904
    .line 905
    move-object/from16 v4, v20

    .line 906
    .line 907
    check-cast v4, Lk23;

    .line 908
    .line 909
    move/from16 v20, v6

    .line 910
    .line 911
    iget-object v6, v14, Lyu;->b:Ljava/lang/String;

    .line 912
    .line 913
    if-eqz v6, :cond_16

    .line 914
    .line 915
    move/from16 v23, v11

    .line 916
    .line 917
    iget-object v11, v4, Lk23;->q:Ljava/lang/String;

    .line 918
    .line 919
    if-nez v11, :cond_15

    .line 920
    .line 921
    iput-object v6, v4, Lk23;->q:Ljava/lang/String;

    .line 922
    .line 923
    :cond_15
    move/from16 v6, v20

    .line 924
    .line 925
    move/from16 v4, v22

    .line 926
    .line 927
    move/from16 v11, v23

    .line 928
    .line 929
    goto :goto_e

    .line 930
    :cond_16
    move/from16 v6, v20

    .line 931
    .line 932
    move/from16 v4, v22

    .line 933
    .line 934
    goto :goto_e

    .line 935
    :cond_17
    move/from16 v23, v11

    .line 936
    .line 937
    iget-object v4, v13, Lu40;->c:Ltk2;

    .line 938
    .line 939
    iget-object v4, v4, Ltk2;->X:Ljava/lang/Object;

    .line 940
    .line 941
    check-cast v4, Ljava/util/ArrayList;

    .line 942
    .line 943
    invoke-virtual {v10, v4}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 944
    .line 945
    .line 946
    move-object/from16 v4, p1

    .line 947
    .line 948
    move-object/from16 v6, v19

    .line 949
    .line 950
    move/from16 v11, v23

    .line 951
    .line 952
    goto :goto_c

    .line 953
    :cond_18
    const/4 v4, 0x1

    .line 954
    invoke-virtual {v2, v4}, Lcl1;->n(I)V

    .line 955
    .line 956
    .line 957
    new-instance v19, Lnk1;

    .line 958
    .line 959
    const/16 v27, 0x0

    .line 960
    .line 961
    const/16 v28, 0xd78

    .line 962
    .line 963
    const/16 v22, 0x0

    .line 964
    .line 965
    const/16 v23, 0x0

    .line 966
    .line 967
    const/16 v24, 0x0

    .line 968
    .line 969
    const/16 v25, 0x0

    .line 970
    .line 971
    const/16 v26, 0x0

    .line 972
    .line 973
    move-object/from16 v20, v10

    .line 974
    .line 975
    invoke-direct/range {v19 .. v28}, Lmk2;-><init>(Ljava/util/ArrayList;Ljava/util/List;Landroid/util/Range;Ljava/util/Set;Ljava/util/List;IZLi02;I)V

    .line 976
    .line 977
    .line 978
    move-object/from16 v3, v19

    .line 979
    .line 980
    const/4 v4, 0x0

    .line 981
    invoke-virtual {v2, v5, v9, v4, v3}, Lcl1;->b(Ljl1;Lyu;Lyu;Lmk2;)Landroidx/camera/lifecycle/LifecycleCamera;

    .line 982
    .line 983
    .line 984
    move-result-object v2

    .line 985
    invoke-virtual {v7, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 986
    .line 987
    .line 988
    goto/16 :goto_17

    .line 989
    .line 990
    :cond_19
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 991
    .line 992
    const-string v1, "Two camera configs need to have the same lifecycle owner, view port and effects."

    .line 993
    .line 994
    invoke-direct {v0, v1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 995
    .line 996
    .line 997
    throw v0

    .line 998
    :cond_1a
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 999
    .line 1000
    const-string v1, "Dual selfie is only supporting two cameras."

    .line 1001
    .line 1002
    invoke-direct {v0, v1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 1003
    .line 1004
    .line 1005
    throw v0

    .line 1006
    :cond_1b
    new-instance v0, Ljava/lang/UnsupportedOperationException;

    .line 1007
    .line 1008
    const-string v1, "Camera is already running, call unbindAll() before binding more cameras."

    .line 1009
    .line 1010
    invoke-direct {v0, v1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 1011
    .line 1012
    .line 1013
    throw v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 1014
    :cond_1c
    :try_start_1
    new-instance v4, Ljava/util/ArrayList;

    .line 1015
    .line 1016
    invoke-static {v8, v14}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 1017
    .line 1018
    .line 1019
    move-result v6

    .line 1020
    invoke-direct {v4, v6}, Ljava/util/ArrayList;-><init>(I)V

    .line 1021
    .line 1022
    .line 1023
    invoke-virtual {v8}, Ljava/util/ArrayList;->size()I

    .line 1024
    .line 1025
    .line 1026
    move-result v6

    .line 1027
    const/4 v9, 0x0

    .line 1028
    :goto_f
    if-ge v9, v6, :cond_1d

    .line 1029
    .line 1030
    invoke-virtual {v8, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1031
    .line 1032
    .line 1033
    move-result-object v10

    .line 1034
    add-int/lit8 v9, v9, 0x1

    .line 1035
    .line 1036
    check-cast v10, Lu40;

    .line 1037
    .line 1038
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1039
    .line 1040
    .line 1041
    iget-object v10, v10, Lu40;->a:Lyu;

    .line 1042
    .line 1043
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1044
    .line 1045
    .line 1046
    invoke-virtual {v2, v10}, Lcl1;->g(Lyu;)Lzs;

    .line 1047
    .line 1048
    .line 1049
    move-result-object v10

    .line 1050
    invoke-virtual {v4, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 1051
    .line 1052
    .line 1053
    goto :goto_f

    .line 1054
    :cond_1d
    :try_start_2
    invoke-virtual {v2}, Lcl1;->d()Ljava/util/List;

    .line 1055
    .line 1056
    .line 1057
    move-result-object v6

    .line 1058
    check-cast v6, Ljava/util/ArrayList;

    .line 1059
    .line 1060
    invoke-virtual {v6}, Ljava/util/ArrayList;->isEmpty()Z

    .line 1061
    .line 1062
    .line 1063
    move-result v9

    .line 1064
    if-nez v9, :cond_30

    .line 1065
    .line 1066
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 1067
    .line 1068
    .line 1069
    move-result v9

    .line 1070
    const/4 v10, 0x0

    .line 1071
    :goto_10
    if-ge v10, v9, :cond_30

    .line 1072
    .line 1073
    invoke-virtual {v6, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1074
    .line 1075
    .line 1076
    move-result-object v11

    .line 1077
    add-int/lit8 v10, v10, 0x1

    .line 1078
    .line 1079
    check-cast v11, Ljava/util/List;

    .line 1080
    .line 1081
    invoke-interface {v11}, Ljava/util/List;->size()I

    .line 1082
    .line 1083
    .line 1084
    move-result v12

    .line 1085
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 1086
    .line 1087
    .line 1088
    move-result v13

    .line 1089
    if-ne v12, v13, :cond_2f

    .line 1090
    .line 1091
    new-instance v12, Ljava/util/ArrayList;

    .line 1092
    .line 1093
    invoke-static {v11, v14}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 1094
    .line 1095
    .line 1096
    move-result v13

    .line 1097
    invoke-direct {v12, v13}, Ljava/util/ArrayList;-><init>(I)V

    .line 1098
    .line 1099
    .line 1100
    invoke-interface {v11}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 1101
    .line 1102
    .line 1103
    move-result-object v11

    .line 1104
    :goto_11
    invoke-interface {v11}, Ljava/util/Iterator;->hasNext()Z

    .line 1105
    .line 1106
    .line 1107
    move-result v13

    .line 1108
    if-eqz v13, :cond_1e

    .line 1109
    .line 1110
    invoke-interface {v11}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1111
    .line 1112
    .line 1113
    move-result-object v13

    .line 1114
    check-cast v13, Lzs;

    .line 1115
    .line 1116
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1117
    .line 1118
    .line 1119
    check-cast v13, Ldt;

    .line 1120
    .line 1121
    invoke-interface {v13}, Ldt;->r()Ljava/lang/String;

    .line 1122
    .line 1123
    .line 1124
    move-result-object v13

    .line 1125
    invoke-virtual {v12, v13}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1126
    .line 1127
    .line 1128
    goto :goto_11

    .line 1129
    :cond_1e
    invoke-static {v12}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 1130
    .line 1131
    .line 1132
    move-result-object v11

    .line 1133
    new-instance v12, Ljava/util/ArrayList;

    .line 1134
    .line 1135
    invoke-static {v4, v14}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 1136
    .line 1137
    .line 1138
    move-result v13

    .line 1139
    invoke-direct {v12, v13}, Ljava/util/ArrayList;-><init>(I)V

    .line 1140
    .line 1141
    .line 1142
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 1143
    .line 1144
    .line 1145
    move-result v13

    .line 1146
    const/4 v15, 0x0

    .line 1147
    :goto_12
    if-ge v15, v13, :cond_1f

    .line 1148
    .line 1149
    invoke-virtual {v4, v15}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1150
    .line 1151
    .line 1152
    move-result-object v19

    .line 1153
    add-int/lit8 v15, v15, 0x1

    .line 1154
    .line 1155
    check-cast v19, Lzs;

    .line 1156
    .line 1157
    invoke-virtual/range {v19 .. v19}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1158
    .line 1159
    .line 1160
    check-cast v19, Ldt;

    .line 1161
    .line 1162
    invoke-interface/range {v19 .. v19}, Ldt;->r()Ljava/lang/String;

    .line 1163
    .line 1164
    .line 1165
    move-result-object v14

    .line 1166
    invoke-virtual {v12, v14}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1167
    .line 1168
    .line 1169
    goto :goto_12

    .line 1170
    :cond_1f
    invoke-static {v12}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 1171
    .line 1172
    .line 1173
    move-result-object v12

    .line 1174
    invoke-virtual {v11, v12}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1175
    .line 1176
    .line 1177
    move-result v11

    .line 1178
    if-eqz v11, :cond_2f

    .line 1179
    .line 1180
    iget-object v6, v2, Lcl1;->b0:Ljava/lang/Object;

    .line 1181
    .line 1182
    check-cast v6, Landroid/content/Context;

    .line 1183
    .line 1184
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1185
    .line 1186
    .line 1187
    invoke-virtual {v6}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 1188
    .line 1189
    .line 1190
    move-result-object v6

    .line 1191
    const-string v9, "android.hardware.camera.concurrent"

    .line 1192
    .line 1193
    invoke-virtual {v6, v9}, Landroid/content/pm/PackageManager;->hasSystemFeature(Ljava/lang/String;)Z

    .line 1194
    .line 1195
    .line 1196
    move-result v6

    .line 1197
    if-eqz v6, :cond_2e

    .line 1198
    .line 1199
    invoke-virtual {v2}, Lcl1;->i()I

    .line 1200
    .line 1201
    .line 1202
    move-result v6

    .line 1203
    const/4 v9, 0x1

    .line 1204
    if-eq v6, v9, :cond_2d

    .line 1205
    .line 1206
    invoke-virtual {v2}, Lcl1;->c()Ljava/util/List;

    .line 1207
    .line 1208
    .line 1209
    move-result-object v6

    .line 1210
    invoke-interface {v6}, Ljava/util/Collection;->isEmpty()Z

    .line 1211
    .line 1212
    .line 1213
    move-result v6

    .line 1214
    if-nez v6, :cond_20

    .line 1215
    .line 1216
    invoke-virtual {v2}, Lcl1;->c()Ljava/util/List;

    .line 1217
    .line 1218
    .line 1219
    move-result-object v6

    .line 1220
    invoke-virtual {v4, v6}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1221
    .line 1222
    .line 1223
    move-result v6

    .line 1224
    if-nez v6, :cond_20

    .line 1225
    .line 1226
    new-instance v0, Ljava/lang/UnsupportedOperationException;

    .line 1227
    .line 1228
    const-string v1, "Cameras are already running, call unbindAll() before binding more cameras."

    .line 1229
    .line 1230
    invoke-direct {v0, v1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 1231
    .line 1232
    .line 1233
    throw v0

    .line 1234
    :cond_20
    const/4 v10, 0x2

    .line 1235
    invoke-virtual {v2, v10}, Lcl1;->n(I)V

    .line 1236
    .line 1237
    .line 1238
    iget-object v6, v3, Lu40;->c:Ltk2;

    .line 1239
    .line 1240
    iget-object v6, v6, Ltk2;->X:Ljava/lang/Object;

    .line 1241
    .line 1242
    check-cast v6, Ljava/util/ArrayList;

    .line 1243
    .line 1244
    iget-object v9, v5, Lu40;->c:Ltk2;

    .line 1245
    .line 1246
    iget-object v9, v9, Ltk2;->X:Ljava/lang/Object;

    .line 1247
    .line 1248
    check-cast v9, Ljava/util/ArrayList;

    .line 1249
    .line 1250
    invoke-virtual {v6, v9}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1251
    .line 1252
    .line 1253
    move-result v6

    .line 1254
    if-eqz v6, :cond_25

    .line 1255
    .line 1256
    iget-object v6, v3, Lu40;->c:Ltk2;

    .line 1257
    .line 1258
    iget-object v6, v6, Ltk2;->X:Ljava/lang/Object;

    .line 1259
    .line 1260
    check-cast v6, Ljava/util/ArrayList;

    .line 1261
    .line 1262
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 1263
    .line 1264
    .line 1265
    move-result v6

    .line 1266
    const/4 v10, 0x2

    .line 1267
    if-ne v6, v10, :cond_25

    .line 1268
    .line 1269
    iget-object v6, v3, Lu40;->c:Ltk2;

    .line 1270
    .line 1271
    iget-object v6, v6, Ltk2;->X:Ljava/lang/Object;

    .line 1272
    .line 1273
    check-cast v6, Ljava/util/ArrayList;

    .line 1274
    .line 1275
    const/4 v12, 0x0

    .line 1276
    invoke-virtual {v6, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1277
    .line 1278
    .line 1279
    move-result-object v6

    .line 1280
    check-cast v6, Lk23;

    .line 1281
    .line 1282
    iget-object v9, v3, Lu40;->c:Ltk2;

    .line 1283
    .line 1284
    iget-object v9, v9, Ltk2;->X:Ljava/lang/Object;

    .line 1285
    .line 1286
    check-cast v9, Ljava/util/ArrayList;

    .line 1287
    .line 1288
    const/4 v10, 0x1

    .line 1289
    invoke-virtual {v9, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1290
    .line 1291
    .line 1292
    move-result-object v9

    .line 1293
    check-cast v9, Lk23;

    .line 1294
    .line 1295
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1296
    .line 1297
    .line 1298
    iget-object v10, v6, Lk23;->i:Lm33;

    .line 1299
    .line 1300
    sget-object v11, Lm33;->P:Lce;

    .line 1301
    .line 1302
    invoke-interface {v10, v11}, Lab2;->h(Lce;)Z

    .line 1303
    .line 1304
    .line 1305
    move-result v10

    .line 1306
    if-eqz v10, :cond_21

    .line 1307
    .line 1308
    iget-object v10, v6, Lk23;->i:Lm33;

    .line 1309
    .line 1310
    invoke-interface {v10}, Lm33;->w()Lo33;

    .line 1311
    .line 1312
    .line 1313
    move-result-object v10

    .line 1314
    sget-object v12, Lo33;->Z:Lo33;

    .line 1315
    .line 1316
    if-ne v10, v12, :cond_21

    .line 1317
    .line 1318
    const/4 v10, 0x1

    .line 1319
    goto :goto_13

    .line 1320
    :cond_21
    const/4 v10, 0x0

    .line 1321
    :goto_13
    if-eqz v10, :cond_22

    .line 1322
    .line 1323
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1324
    .line 1325
    .line 1326
    instance-of v10, v9, Ls42;

    .line 1327
    .line 1328
    if-nez v10, :cond_24

    .line 1329
    .line 1330
    :cond_22
    instance-of v6, v6, Ls42;

    .line 1331
    .line 1332
    if-eqz v6, :cond_25

    .line 1333
    .line 1334
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1335
    .line 1336
    .line 1337
    iget-object v6, v9, Lk23;->i:Lm33;

    .line 1338
    .line 1339
    invoke-interface {v6, v11}, Lab2;->h(Lce;)Z

    .line 1340
    .line 1341
    .line 1342
    move-result v6

    .line 1343
    if-eqz v6, :cond_23

    .line 1344
    .line 1345
    iget-object v6, v9, Lk23;->i:Lm33;

    .line 1346
    .line 1347
    invoke-interface {v6}, Lm33;->w()Lo33;

    .line 1348
    .line 1349
    .line 1350
    move-result-object v6

    .line 1351
    sget-object v9, Lo33;->Z:Lo33;

    .line 1352
    .line 1353
    if-ne v6, v9, :cond_23

    .line 1354
    .line 1355
    const/16 v18, 0x1

    .line 1356
    .line 1357
    goto :goto_14

    .line 1358
    :cond_23
    const/16 v18, 0x0

    .line 1359
    .line 1360
    :goto_14
    if-eqz v18, :cond_25

    .line 1361
    .line 1362
    :cond_24
    iget-object v6, v3, Lu40;->b:Ljl1;

    .line 1363
    .line 1364
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1365
    .line 1366
    .line 1367
    iget-object v8, v3, Lu40;->a:Lyu;

    .line 1368
    .line 1369
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1370
    .line 1371
    .line 1372
    iget-object v5, v5, Lu40;->a:Lyu;

    .line 1373
    .line 1374
    new-instance v9, Lnk1;

    .line 1375
    .line 1376
    iget-object v3, v3, Lu40;->c:Ltk2;

    .line 1377
    .line 1378
    invoke-direct {v9, v3}, Lnk1;-><init>(Ltk2;)V

    .line 1379
    .line 1380
    .line 1381
    invoke-virtual {v2, v6, v8, v5, v9}, Lcl1;->b(Ljl1;Lyu;Lyu;Lmk2;)Landroidx/camera/lifecycle/LifecycleCamera;

    .line 1382
    .line 1383
    .line 1384
    move-result-object v3

    .line 1385
    invoke-virtual {v7, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1386
    .line 1387
    .line 1388
    goto :goto_16

    .line 1389
    :cond_25
    invoke-virtual {v8}, Ljava/util/ArrayList;->size()I

    .line 1390
    .line 1391
    .line 1392
    move-result v3

    .line 1393
    const/4 v5, 0x0

    .line 1394
    :goto_15
    if-ge v5, v3, :cond_26

    .line 1395
    .line 1396
    invoke-virtual {v8, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1397
    .line 1398
    .line 1399
    move-result-object v6

    .line 1400
    add-int/lit8 v5, v5, 0x1

    .line 1401
    .line 1402
    check-cast v6, Lu40;

    .line 1403
    .line 1404
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1405
    .line 1406
    .line 1407
    iget-object v9, v6, Lu40;->b:Ljl1;

    .line 1408
    .line 1409
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1410
    .line 1411
    .line 1412
    iget-object v10, v6, Lu40;->a:Lyu;

    .line 1413
    .line 1414
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1415
    .line 1416
    .line 1417
    new-instance v11, Lnk1;

    .line 1418
    .line 1419
    iget-object v6, v6, Lu40;->c:Ltk2;

    .line 1420
    .line 1421
    invoke-direct {v11, v6}, Lnk1;-><init>(Ltk2;)V

    .line 1422
    .line 1423
    .line 1424
    const/4 v6, 0x0

    .line 1425
    invoke-virtual {v2, v9, v10, v6, v11}, Lcl1;->b(Ljl1;Lyu;Lyu;Lmk2;)Landroidx/camera/lifecycle/LifecycleCamera;

    .line 1426
    .line 1427
    .line 1428
    move-result-object v9

    .line 1429
    invoke-virtual {v7, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1430
    .line 1431
    .line 1432
    goto :goto_15

    .line 1433
    :cond_26
    :goto_16
    invoke-virtual {v2}, Lcl1;->l()Z

    .line 1434
    .line 1435
    .line 1436
    move-result v3

    .line 1437
    if-eqz v3, :cond_27

    .line 1438
    .line 1439
    iget-object v2, v2, Lcl1;->Z:Ljava/lang/Object;

    .line 1440
    .line 1441
    check-cast v2, Lsw;

    .line 1442
    .line 1443
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1444
    .line 1445
    .line 1446
    invoke-virtual {v2}, Lsw;->b()Lag;

    .line 1447
    .line 1448
    .line 1449
    move-result-object v2

    .line 1450
    iget-object v2, v2, Lag;->e:Ljava/lang/Object;

    .line 1451
    .line 1452
    check-cast v2, Lvr;

    .line 1453
    .line 1454
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1455
    .line 1456
    .line 1457
    iget-object v3, v2, Lvr;->c:Ljava/lang/Object;

    .line 1458
    .line 1459
    monitor-enter v3
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 1460
    :try_start_3
    iput-object v4, v2, Lvr;->f:Ljava/util/List;

    .line 1461
    .line 1462
    invoke-virtual {v2}, Lvr;->d()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 1463
    .line 1464
    .line 1465
    :try_start_4
    monitor-exit v3

    .line 1466
    goto :goto_17

    .line 1467
    :catchall_0
    move-exception v0

    .line 1468
    monitor-exit v3

    .line 1469
    throw v0

    .line 1470
    :cond_27
    :goto_17
    new-instance v2, La93;

    .line 1471
    .line 1472
    const/16 v3, 0x9

    .line 1473
    .line 1474
    const/4 v12, 0x0

    .line 1475
    invoke-direct {v2, v3, v12}, La93;-><init>(BZ)V

    .line 1476
    .line 1477
    .line 1478
    iput-object v7, v2, La93;->X:Ljava/lang/Object;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 1479
    .line 1480
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1481
    .line 1482
    .line 1483
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 1484
    .line 1485
    .line 1486
    move-result v3

    .line 1487
    const/4 v12, 0x0

    .line 1488
    :goto_18
    if-ge v12, v3, :cond_28

    .line 1489
    .line 1490
    invoke-virtual {v0, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1491
    .line 1492
    .line 1493
    move-result-object v4

    .line 1494
    add-int/lit8 v12, v12, 0x1

    .line 1495
    .line 1496
    check-cast v4, Luu1;

    .line 1497
    .line 1498
    iget-object v4, v4, Luu1;->b:Lsy0;

    .line 1499
    .line 1500
    invoke-interface {v4}, Lsy0;->invoke()Ljava/lang/Object;

    .line 1501
    .line 1502
    .line 1503
    goto :goto_18

    .line 1504
    :cond_28
    iget-object v0, v1, Lap;->Y:Ljava/lang/Object;

    .line 1505
    .line 1506
    check-cast v0, Ll61;

    .line 1507
    .line 1508
    new-instance v3, Lx2;

    .line 1509
    .line 1510
    invoke-direct {v3, v2, v0}, Lx2;-><init>(La93;Lv2;)V

    .line 1511
    .line 1512
    .line 1513
    iput-object v3, v0, Ll61;->Z:Lw2;

    .line 1514
    .line 1515
    iget-object v0, v2, La93;->X:Ljava/lang/Object;

    .line 1516
    .line 1517
    check-cast v0, Ljava/util/ArrayList;

    .line 1518
    .line 1519
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1520
    .line 1521
    .line 1522
    iget-object v1, v1, Lap;->X:Ljava/lang/Object;

    .line 1523
    .line 1524
    check-cast v1, [Lcom/margelo/nitro/camera/CameraSessionConnection;

    .line 1525
    .line 1526
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 1527
    .line 1528
    .line 1529
    move-result v3

    .line 1530
    const/4 v4, 0x0

    .line 1531
    const/4 v12, 0x0

    .line 1532
    :goto_19
    if-ge v4, v3, :cond_2c

    .line 1533
    .line 1534
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1535
    .line 1536
    .line 1537
    move-result-object v5

    .line 1538
    add-int/lit8 v4, v4, 0x1

    .line 1539
    .line 1540
    add-int/lit8 v6, v12, 0x1

    .line 1541
    .line 1542
    if-ltz v12, :cond_2b

    .line 1543
    .line 1544
    check-cast v5, Lfq;

    .line 1545
    .line 1546
    aget-object v7, v1, v12

    .line 1547
    .line 1548
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1549
    .line 1550
    .line 1551
    invoke-virtual {v7}, Lcom/margelo/nitro/camera/CameraSessionConnection;->getInitialZoom()Ljava/lang/Double;

    .line 1552
    .line 1553
    .line 1554
    move-result-object v8

    .line 1555
    invoke-virtual {v7}, Lcom/margelo/nitro/camera/CameraSessionConnection;->getInitialExposureBias()Ljava/lang/Double;

    .line 1556
    .line 1557
    .line 1558
    move-result-object v7

    .line 1559
    if-eqz v8, :cond_29

    .line 1560
    .line 1561
    invoke-interface {v5}, Lfq;->b()Lpr;

    .line 1562
    .line 1563
    .line 1564
    move-result-object v9

    .line 1565
    invoke-virtual {v8}, Ljava/lang/Double;->doubleValue()D

    .line 1566
    .line 1567
    .line 1568
    move-result-wide v10

    .line 1569
    double-to-float v8, v10

    .line 1570
    invoke-interface {v9, v8}, Lpr;->f(F)Lom1;

    .line 1571
    .line 1572
    .line 1573
    :cond_29
    if-eqz v7, :cond_2a

    .line 1574
    .line 1575
    invoke-interface {v5}, Lfq;->b()Lpr;

    .line 1576
    .line 1577
    .line 1578
    move-result-object v5

    .line 1579
    invoke-virtual {v7}, Ljava/lang/Double;->doubleValue()D

    .line 1580
    .line 1581
    .line 1582
    move-result-wide v7

    .line 1583
    double-to-int v7, v7

    .line 1584
    invoke-interface {v5, v7}, Lpr;->n(I)Lom1;

    .line 1585
    .line 1586
    .line 1587
    :cond_2a
    move v12, v6

    .line 1588
    goto :goto_19

    .line 1589
    :cond_2b
    invoke-static {}, Lq20;->l()V

    .line 1590
    .line 1591
    .line 1592
    const/16 v16, 0x0

    .line 1593
    .line 1594
    throw v16

    .line 1595
    :cond_2c
    iget-object v0, v2, La93;->X:Ljava/lang/Object;

    .line 1596
    .line 1597
    check-cast v0, Ljava/util/ArrayList;

    .line 1598
    .line 1599
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1600
    .line 1601
    .line 1602
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 1603
    .line 1604
    .line 1605
    move-result v1

    .line 1606
    new-array v2, v1, [Lcom/margelo/nitro/camera/HybridCameraControllerSpec;

    .line 1607
    .line 1608
    const/4 v3, 0x0

    .line 1609
    :goto_1a
    if-ge v3, v1, :cond_39

    .line 1610
    .line 1611
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1612
    .line 1613
    .line 1614
    move-result-object v4

    .line 1615
    check-cast v4, Lfq;

    .line 1616
    .line 1617
    new-instance v5, Lr51;

    .line 1618
    .line 1619
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1620
    .line 1621
    .line 1622
    invoke-direct {v5, v4}, Lr51;-><init>(Lfq;)V

    .line 1623
    .line 1624
    .line 1625
    aput-object v5, v2, v3

    .line 1626
    .line 1627
    add-int/lit8 v3, v3, 0x1

    .line 1628
    .line 1629
    goto :goto_1a

    .line 1630
    :cond_2d
    :try_start_5
    new-instance v0, Ljava/lang/UnsupportedOperationException;

    .line 1631
    .line 1632
    const-string v1, "Camera is already running, call unbindAll() before binding more cameras."

    .line 1633
    .line 1634
    invoke-direct {v0, v1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 1635
    .line 1636
    .line 1637
    throw v0

    .line 1638
    :cond_2e
    new-instance v0, Ljava/lang/UnsupportedOperationException;

    .line 1639
    .line 1640
    const-string v1, "Concurrent camera is not supported on the device."

    .line 1641
    .line 1642
    invoke-direct {v0, v1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 1643
    .line 1644
    .line 1645
    throw v0

    .line 1646
    :cond_2f
    const/16 v14, 0xa

    .line 1647
    .line 1648
    goto/16 :goto_10

    .line 1649
    .line 1650
    :cond_30
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 1651
    .line 1652
    const-string v1, "The camera configs do not match any supported concurrent camera combination."

    .line 1653
    .line 1654
    invoke-direct {v0, v1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 1655
    .line 1656
    .line 1657
    throw v0

    .line 1658
    :catch_0
    move-exception v0

    .line 1659
    new-instance v1, Ljava/lang/IllegalArgumentException;

    .line 1660
    .line 1661
    const-string v2, "Invalid camera selectors in camera configs."

    .line 1662
    .line 1663
    invoke-direct {v1, v2, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 1664
    .line 1665
    .line 1666
    throw v1

    .line 1667
    :cond_31
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 1668
    .line 1669
    const-string v1, "Concurrent camera needs at least two camera configs."

    .line 1670
    .line 1671
    invoke-direct {v0, v1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 1672
    .line 1673
    .line 1674
    throw v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 1675
    :catchall_1
    move-exception v0

    .line 1676
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1677
    .line 1678
    .line 1679
    throw v0

    .line 1680
    :cond_32
    invoke-static {v0}, Lbb;->B([Ljava/lang/Object;)Ljava/lang/Object;

    .line 1681
    .line 1682
    .line 1683
    move-result-object v0

    .line 1684
    check-cast v0, Lcom/margelo/nitro/camera/CameraSessionConnection;

    .line 1685
    .line 1686
    iget-object v2, v1, Lap;->Y:Ljava/lang/Object;

    .line 1687
    .line 1688
    check-cast v2, Ll61;

    .line 1689
    .line 1690
    iget-object v2, v2, Ll61;->W:Lu52;

    .line 1691
    .line 1692
    invoke-static {v0, v2}, Ltx3;->a(Lcom/margelo/nitro/camera/CameraSessionConnection;Lu52;)Lzs;

    .line 1693
    .line 1694
    .line 1695
    move-result-object v2

    .line 1696
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/CameraSessionConnection;->getOutputs()[Lcom/margelo/nitro/camera/CameraOutputConfiguration;

    .line 1697
    .line 1698
    .line 1699
    move-result-object v3

    .line 1700
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/CameraSessionConnection;->getConstraints()[Lcom/margelo/nitro/camera/Constraint;

    .line 1701
    .line 1702
    .line 1703
    move-result-object v4

    .line 1704
    invoke-static {v2, v3, v4}, Lly3;->b(Lzs;[Lcom/margelo/nitro/camera/CameraOutputConfiguration;[Lcom/margelo/nitro/camera/Constraint;)Lzu;

    .line 1705
    .line 1706
    .line 1707
    move-result-object v3

    .line 1708
    const-string v4, "HybridCameraSessionSpec"

    .line 1709
    .line 1710
    iget-object v5, v3, Lzu;->a:Lmk2;

    .line 1711
    .line 1712
    iget-object v5, v5, Lmk2;->j:Ljava/util/List;

    .line 1713
    .line 1714
    new-instance v6, Ljava/lang/StringBuilder;

    .line 1715
    .line 1716
    const-string v7, "Binding use-cases: "

    .line 1717
    .line 1718
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 1719
    .line 1720
    .line 1721
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 1722
    .line 1723
    .line 1724
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1725
    .line 1726
    .line 1727
    move-result-object v5

    .line 1728
    invoke-static {v4, v5}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 1729
    .line 1730
    .line 1731
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/CameraSessionConnection;->getOnSessionConfigSelected()Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_HybridCameraSessionConfigSpec_;

    .line 1732
    .line 1733
    .line 1734
    move-result-object v4

    .line 1735
    if-eqz v4, :cond_33

    .line 1736
    .line 1737
    new-instance v4, Lm61;

    .line 1738
    .line 1739
    iget-object v5, v3, Lzu;->a:Lmk2;

    .line 1740
    .line 1741
    iget-object v6, v3, Lzu;->c:Ltu1;

    .line 1742
    .line 1743
    invoke-direct {v4, v5, v6}, Lm61;-><init>(Lmk2;Ltu1;)V

    .line 1744
    .line 1745
    .line 1746
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/CameraSessionConnection;->getOnSessionConfigSelected()Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_HybridCameraSessionConfigSpec_;

    .line 1747
    .line 1748
    .line 1749
    move-result-object v5

    .line 1750
    invoke-interface {v5, v4}, Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_HybridCameraSessionConfigSpec_;->invoke(Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec;)V

    .line 1751
    .line 1752
    .line 1753
    :cond_33
    iget-object v4, v1, Lap;->Y:Ljava/lang/Object;

    .line 1754
    .line 1755
    check-cast v4, Ll61;

    .line 1756
    .line 1757
    iget-object v5, v4, Ll61;->W:Lu52;

    .line 1758
    .line 1759
    iget-object v4, v4, Ll61;->X:Lh80;

    .line 1760
    .line 1761
    invoke-interface {v2}, Lzs;->j()Lyu;

    .line 1762
    .line 1763
    .line 1764
    move-result-object v2

    .line 1765
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1766
    .line 1767
    .line 1768
    iget-object v6, v3, Lzu;->a:Lmk2;

    .line 1769
    .line 1770
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1771
    .line 1772
    .line 1773
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1774
    .line 1775
    .line 1776
    iget-object v5, v5, Lu52;->W:Lcl1;

    .line 1777
    .line 1778
    const-string v7, "CX:bindToLifecycle-SessionConfig"

    .line 1779
    .line 1780
    invoke-static {v7}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 1781
    .line 1782
    .line 1783
    move-result-object v7

    .line 1784
    invoke-static {v7}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 1785
    .line 1786
    .line 1787
    :try_start_6
    invoke-virtual {v5}, Lcl1;->i()I

    .line 1788
    .line 1789
    .line 1790
    move-result v7

    .line 1791
    const/4 v10, 0x2

    .line 1792
    if-eq v7, v10, :cond_37

    .line 1793
    .line 1794
    const/4 v9, 0x1

    .line 1795
    invoke-virtual {v5, v9}, Lcl1;->n(I)V

    .line 1796
    .line 1797
    .line 1798
    const/4 v7, 0x0

    .line 1799
    invoke-virtual {v5, v4, v2, v7, v6}, Lcl1;->b(Ljl1;Lyu;Lyu;Lmk2;)Landroidx/camera/lifecycle/LifecycleCamera;

    .line 1800
    .line 1801
    .line 1802
    move-result-object v2
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 1803
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1804
    .line 1805
    .line 1806
    iget-object v3, v3, Lzu;->b:Ljava/util/ArrayList;

    .line 1807
    .line 1808
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 1809
    .line 1810
    .line 1811
    move-result v4

    .line 1812
    const/4 v12, 0x0

    .line 1813
    :goto_1b
    if-ge v12, v4, :cond_34

    .line 1814
    .line 1815
    invoke-virtual {v3, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1816
    .line 1817
    .line 1818
    move-result-object v5

    .line 1819
    add-int/lit8 v12, v12, 0x1

    .line 1820
    .line 1821
    check-cast v5, Luu1;

    .line 1822
    .line 1823
    iget-object v5, v5, Luu1;->b:Lsy0;

    .line 1824
    .line 1825
    invoke-interface {v5}, Lsy0;->invoke()Ljava/lang/Object;

    .line 1826
    .line 1827
    .line 1828
    goto :goto_1b

    .line 1829
    :cond_34
    iget-object v3, v1, Lap;->Y:Ljava/lang/Object;

    .line 1830
    .line 1831
    check-cast v3, Ll61;

    .line 1832
    .line 1833
    new-instance v4, Lz2;

    .line 1834
    .line 1835
    iget-object v1, v1, Lap;->Y:Ljava/lang/Object;

    .line 1836
    .line 1837
    check-cast v1, Ll61;

    .line 1838
    .line 1839
    invoke-direct {v4, v2, v1}, Lz2;-><init>(Lfq;Lv2;)V

    .line 1840
    .line 1841
    .line 1842
    iput-object v4, v3, Ll61;->Z:Lw2;

    .line 1843
    .line 1844
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/CameraSessionConnection;->getInitialZoom()Ljava/lang/Double;

    .line 1845
    .line 1846
    .line 1847
    move-result-object v1

    .line 1848
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/CameraSessionConnection;->getInitialExposureBias()Ljava/lang/Double;

    .line 1849
    .line 1850
    .line 1851
    move-result-object v0

    .line 1852
    if-eqz v1, :cond_35

    .line 1853
    .line 1854
    invoke-virtual {v2}, Landroidx/camera/lifecycle/LifecycleCamera;->b()Lpr;

    .line 1855
    .line 1856
    .line 1857
    move-result-object v3

    .line 1858
    invoke-virtual {v1}, Ljava/lang/Double;->doubleValue()D

    .line 1859
    .line 1860
    .line 1861
    move-result-wide v4

    .line 1862
    double-to-float v1, v4

    .line 1863
    check-cast v3, Lt3;

    .line 1864
    .line 1865
    invoke-virtual {v3, v1}, Lt3;->f(F)Lom1;

    .line 1866
    .line 1867
    .line 1868
    :cond_35
    if-eqz v0, :cond_36

    .line 1869
    .line 1870
    invoke-virtual {v2}, Landroidx/camera/lifecycle/LifecycleCamera;->b()Lpr;

    .line 1871
    .line 1872
    .line 1873
    move-result-object v1

    .line 1874
    invoke-virtual {v0}, Ljava/lang/Double;->doubleValue()D

    .line 1875
    .line 1876
    .line 1877
    move-result-wide v3

    .line 1878
    double-to-int v0, v3

    .line 1879
    check-cast v1, Lt3;

    .line 1880
    .line 1881
    invoke-virtual {v1, v0}, Lt3;->n(I)Lom1;

    .line 1882
    .line 1883
    .line 1884
    :cond_36
    new-instance v0, Lr51;

    .line 1885
    .line 1886
    invoke-direct {v0, v2}, Lr51;-><init>(Lfq;)V

    .line 1887
    .line 1888
    .line 1889
    const/4 v4, 0x1

    .line 1890
    new-array v2, v4, [Lcom/margelo/nitro/camera/HybridCameraControllerSpec;

    .line 1891
    .line 1892
    const/16 v17, 0x0

    .line 1893
    .line 1894
    aput-object v0, v2, v17

    .line 1895
    .line 1896
    goto :goto_1c

    .line 1897
    :cond_37
    :try_start_7
    new-instance v0, Ljava/lang/UnsupportedOperationException;

    .line 1898
    .line 1899
    const-string v1, "bindToLifecycle for single camera is not supported in concurrent camera mode, call unbindAll() first."

    .line 1900
    .line 1901
    invoke-direct {v0, v1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 1902
    .line 1903
    .line 1904
    throw v0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 1905
    :catchall_2
    move-exception v0

    .line 1906
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1907
    .line 1908
    .line 1909
    throw v0

    .line 1910
    :cond_38
    const/4 v12, 0x0

    .line 1911
    new-array v2, v12, [Lcom/margelo/nitro/camera/HybridCameraControllerSpec;

    .line 1912
    .line 1913
    :cond_39
    :goto_1c
    return-object v2

    .line 1914
    :pswitch_6
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1915
    .line 1916
    .line 1917
    iget-object v0, v1, Lap;->X:Ljava/lang/Object;

    .line 1918
    .line 1919
    check-cast v0, Lhz;

    .line 1920
    .line 1921
    new-instance v2, Ljava/lang/StringBuilder;

    .line 1922
    .line 1923
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 1924
    .line 1925
    .line 1926
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 1927
    .line 1928
    .line 1929
    const-string v3, " stopRepeating"

    .line 1930
    .line 1931
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1932
    .line 1933
    .line 1934
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1935
    .line 1936
    .line 1937
    move-result-object v2

    .line 1938
    iget-object v1, v1, Lap;->Y:Ljava/lang/Object;

    .line 1939
    .line 1940
    check-cast v1, Lhx;

    .line 1941
    .line 1942
    :try_start_8
    invoke-static {v2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 1943
    .line 1944
    .line 1945
    invoke-virtual {v1}, Lhx;->A()V
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_4

    .line 1946
    .line 1947
    .line 1948
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1949
    .line 1950
    .line 1951
    new-instance v2, Ljava/lang/StringBuilder;

    .line 1952
    .line 1953
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 1954
    .line 1955
    .line 1956
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 1957
    .line 1958
    .line 1959
    const-string v0, " abortCaptures"

    .line 1960
    .line 1961
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1962
    .line 1963
    .line 1964
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1965
    .line 1966
    .line 1967
    move-result-object v0

    .line 1968
    :try_start_9
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 1969
    .line 1970
    .line 1971
    invoke-virtual {v1}, Lhx;->a()V
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_3

    .line 1972
    .line 1973
    .line 1974
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1975
    .line 1976
    .line 1977
    sget-object v0, Ln13;->a:Ln13;

    .line 1978
    .line 1979
    return-object v0

    .line 1980
    :catchall_3
    move-exception v0

    .line 1981
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1982
    .line 1983
    .line 1984
    throw v0

    .line 1985
    :catchall_4
    move-exception v0

    .line 1986
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1987
    .line 1988
    .line 1989
    throw v0

    .line 1990
    :pswitch_7
    const-string v0, "Closing capture session for "

    .line 1991
    .line 1992
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1993
    .line 1994
    .line 1995
    iget-object v2, v1, Lap;->X:Ljava/lang/Object;

    .line 1996
    .line 1997
    check-cast v2, Lhz;

    .line 1998
    .line 1999
    new-instance v3, Ljava/lang/StringBuilder;

    .line 2000
    .line 2001
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 2002
    .line 2003
    .line 2004
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 2005
    .line 2006
    .line 2007
    const-string v4, " CameraCaptureSessionWrapper#close"

    .line 2008
    .line 2009
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 2010
    .line 2011
    .line 2012
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 2013
    .line 2014
    .line 2015
    move-result-object v3

    .line 2016
    iget-object v1, v1, Lap;->Y:Ljava/lang/Object;

    .line 2017
    .line 2018
    check-cast v1, Lcz;

    .line 2019
    .line 2020
    :try_start_a
    invoke-static {v3}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 2021
    .line 2022
    .line 2023
    const-string v3, "CXCP"

    .line 2024
    .line 2025
    new-instance v4, Ljava/lang/StringBuilder;

    .line 2026
    .line 2027
    invoke-direct {v4, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 2028
    .line 2029
    .line 2030
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 2031
    .line 2032
    .line 2033
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 2034
    .line 2035
    .line 2036
    move-result-object v0

    .line 2037
    invoke-static {v3, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 2038
    .line 2039
    .line 2040
    iget-object v0, v1, Lcz;->a:Lbr;

    .line 2041
    .line 2042
    invoke-static {v0}, Lc70;->t(Ljava/lang/Object;)V
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_5

    .line 2043
    .line 2044
    .line 2045
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 2046
    .line 2047
    .line 2048
    sget-object v0, Ln13;->a:Ln13;

    .line 2049
    .line 2050
    return-object v0

    .line 2051
    :catchall_5
    move-exception v0

    .line 2052
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 2053
    .line 2054
    .line 2055
    throw v0

    .line 2056
    :pswitch_8
    sget-object v2, Lwi0;->X:Lwi0;

    .line 2057
    .line 2058
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2059
    .line 2060
    .line 2061
    iget-object v0, v1, Lap;->X:Ljava/lang/Object;

    .line 2062
    .line 2063
    check-cast v0, Landroid/hardware/camera2/CameraDevice;

    .line 2064
    .line 2065
    const-string v3, " - "

    .line 2066
    .line 2067
    const-string v4, "%.3f ms"

    .line 2068
    .line 2069
    const-string v5, "CXCP"

    .line 2070
    .line 2071
    if-eqz v0, :cond_3a

    .line 2072
    .line 2073
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraDevice;->getId()Ljava/lang/String;

    .line 2074
    .line 2075
    .line 2076
    move-result-object v6

    .line 2077
    new-instance v7, Ljava/lang/StringBuilder;

    .line 2078
    .line 2079
    const-string v8, "Closing Camera "

    .line 2080
    .line 2081
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 2082
    .line 2083
    .line 2084
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 2085
    .line 2086
    .line 2087
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 2088
    .line 2089
    .line 2090
    move-result-object v6

    .line 2091
    invoke-static {v5, v6}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 2092
    .line 2093
    .line 2094
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraDevice;->getId()Ljava/lang/String;

    .line 2095
    .line 2096
    .line 2097
    move-result-object v6

    .line 2098
    const-string v7, "CXCP#CameraDevice-"

    .line 2099
    .line 2100
    const-string v8, "#close"

    .line 2101
    .line 2102
    invoke-static {v7, v6, v8}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 2103
    .line 2104
    .line 2105
    move-result-object v6

    .line 2106
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 2107
    .line 2108
    .line 2109
    move-result-wide v7

    .line 2110
    :try_start_b
    invoke-static {v6}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_6

    .line 2111
    .line 2112
    .line 2113
    :try_start_c
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraDevice;->close()V
    :try_end_c
    .catch Ljava/lang/NullPointerException; {:try_start_c .. :try_end_c} :catch_1
    .catchall {:try_start_c .. :try_end_c} :catchall_6

    .line 2114
    .line 2115
    .line 2116
    goto :goto_1d

    .line 2117
    :catch_1
    move-exception v0

    .line 2118
    :try_start_d
    const-string v9, "NPE encountered during CameraDevice.close()"

    .line 2119
    .line 2120
    invoke-static {v5, v9, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_6

    .line 2121
    .line 2122
    .line 2123
    :goto_1d
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 2124
    .line 2125
    .line 2126
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 2127
    .line 2128
    .line 2129
    move-result-wide v9

    .line 2130
    sget-object v0, Lti0;->X:La24;

    .line 2131
    .line 2132
    invoke-static {v9, v10, v7, v8, v2}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 2133
    .line 2134
    .line 2135
    move-result-object v0

    .line 2136
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 2137
    .line 2138
    .line 2139
    move-result-object v0

    .line 2140
    const/4 v9, 0x1

    .line 2141
    invoke-static {v0, v9}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 2142
    .line 2143
    .line 2144
    move-result-object v0

    .line 2145
    const/4 v7, 0x0

    .line 2146
    invoke-static {v7, v4, v0}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 2147
    .line 2148
    .line 2149
    move-result-object v0

    .line 2150
    invoke-static {v6, v3, v0, v5}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 2151
    .line 2152
    .line 2153
    :cond_3a
    const/4 v9, 0x1

    .line 2154
    goto :goto_1e

    .line 2155
    :catchall_6
    move-exception v0

    .line 2156
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 2157
    .line 2158
    .line 2159
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 2160
    .line 2161
    .line 2162
    move-result-wide v9

    .line 2163
    sget-object v1, Lti0;->X:La24;

    .line 2164
    .line 2165
    invoke-static {v9, v10, v7, v8, v2}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 2166
    .line 2167
    .line 2168
    move-result-object v1

    .line 2169
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 2170
    .line 2171
    .line 2172
    move-result-object v1

    .line 2173
    const/4 v9, 0x1

    .line 2174
    invoke-static {v1, v9}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 2175
    .line 2176
    .line 2177
    move-result-object v1

    .line 2178
    const/4 v7, 0x0

    .line 2179
    invoke-static {v7, v4, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 2180
    .line 2181
    .line 2182
    move-result-object v1

    .line 2183
    invoke-static {v6, v3, v1, v5}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 2184
    .line 2185
    .line 2186
    throw v0

    .line 2187
    :goto_1e
    iget-object v0, v1, Lap;->Y:Ljava/lang/Object;

    .line 2188
    .line 2189
    check-cast v0, Lmc2;

    .line 2190
    .line 2191
    iput-boolean v9, v0, Lmc2;->W:Z

    .line 2192
    .line 2193
    sget-object v0, Ln13;->a:Ln13;

    .line 2194
    .line 2195
    return-object v0

    .line 2196
    nop

    .line 2197
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
