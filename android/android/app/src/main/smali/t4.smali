.class public Lt4;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lbr;


# instance fields
.field public final W:Lv4;

.field public final X:Landroid/hardware/camera2/CameraCaptureSession;

.field public final Y:Lvp;

.field public final Z:Landroid/os/Handler;


# direct methods
.method public constructor <init>(Lv4;Landroid/hardware/camera2/CameraCaptureSession;Lvp;Landroid/os/Handler;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lt4;->W:Lv4;

    .line 14
    .line 15
    iput-object p2, p0, Lt4;->X:Landroid/hardware/camera2/CameraCaptureSession;

    .line 16
    .line 17
    iput-object p3, p0, Lt4;->Y:Lvp;

    .line 18
    .line 19
    iput-object p4, p0, Lt4;->Z:Landroid/os/Handler;

    .line 20
    .line 21
    sget-object p0, Llt;->a:Lwb;

    .line 22
    .line 23
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    sget-object p1, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 27
    .line 28
    invoke-virtual {p1, p0}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->incrementAndGet(Ljava/lang/Object;)I

    .line 29
    .line 30
    .line 31
    return-void
.end method


# virtual methods
.method public final A0(Landroid/hardware/camera2/CaptureRequest;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)Ljava/lang/Integer;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    sget-object v1, Lwi0;->X:Lwi0;

    .line 4
    .line 5
    const-string v2, " - "

    .line 6
    .line 7
    const-string v3, "%.3f ms"

    .line 8
    .line 9
    const-string v4, "CXCP"

    .line 10
    .line 11
    const-string v5, "Failed to execute call: Unexpected exception: "

    .line 12
    .line 13
    const-string v6, "Failed to execute call: Camera encountered an error: "

    .line 14
    .line 15
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    iget-object v7, v0, Lt4;->W:Lv4;

    .line 19
    .line 20
    iget-object v7, v7, Lv4;->Y:Ljava/lang/String;

    .line 21
    .line 22
    const-string v8, "CXCP#setRepeatingRequest-"

    .line 23
    .line 24
    invoke-static {v8, v7}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v8

    .line 28
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 29
    .line 30
    .line 31
    move-result-wide v9

    .line 32
    const/4 v11, 0x1

    .line 33
    :try_start_0
    invoke-static {v8}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    iget-object v13, v0, Lt4;->Y:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 37
    .line 38
    :try_start_1
    iget-object v14, v0, Lt4;->X:Landroid/hardware/camera2/CameraCaptureSession;

    .line 39
    .line 40
    iget-object v0, v0, Lt4;->Z:Landroid/os/Handler;

    .line 41
    .line 42
    move-object/from16 v15, p1

    .line 43
    .line 44
    move-object/from16 v12, p2

    .line 45
    .line 46
    invoke-virtual {v14, v15, v12, v0}, Landroid/hardware/camera2/CameraCaptureSession;->setRepeatingRequest(Landroid/hardware/camera2/CaptureRequest;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;Landroid/os/Handler;)I

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 51
    .line 52
    .line 53
    move-result-object v0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 54
    goto/16 :goto_2

    .line 55
    .line 56
    :catch_0
    move-exception v0

    .line 57
    :try_start_2
    instance-of v12, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 58
    .line 59
    const/4 v14, 0x0

    .line 60
    if-eqz v12, :cond_5

    .line 61
    .line 62
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v5

    .line 66
    new-instance v12, Ljava/lang/StringBuilder;

    .line 67
    .line 68
    invoke-direct {v12, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {v12, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v5

    .line 78
    invoke-static {v4, v5}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 79
    .line 80
    .line 81
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 82
    .line 83
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 84
    .line 85
    .line 86
    move-result v5

    .line 87
    const/4 v6, 0x3

    .line 88
    if-eq v5, v11, :cond_3

    .line 89
    .line 90
    const/4 v12, 0x2

    .line 91
    if-eq v5, v12, :cond_2

    .line 92
    .line 93
    if-eq v5, v6, :cond_4

    .line 94
    .line 95
    const/4 v6, 0x4

    .line 96
    if-eq v5, v6, :cond_1

    .line 97
    .line 98
    const/4 v6, 0x5

    .line 99
    if-eq v5, v6, :cond_0

    .line 100
    .line 101
    new-instance v5, Ljava/lang/StringBuilder;

    .line 102
    .line 103
    const-string v6, "Unexpected CameraAccessException: "

    .line 104
    .line 105
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    invoke-static {v4, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 116
    .line 117
    .line 118
    const/16 v14, 0xb

    .line 119
    .line 120
    goto :goto_0

    .line 121
    :cond_0
    move v14, v12

    .line 122
    goto :goto_0

    .line 123
    :cond_1
    move v14, v11

    .line 124
    goto :goto_0

    .line 125
    :cond_2
    const/4 v14, 0x6

    .line 126
    goto :goto_0

    .line 127
    :cond_3
    move v14, v6

    .line 128
    :cond_4
    :goto_0
    invoke-virtual {v13, v14, v7, v11}, Lvp;->a(ILjava/lang/String;Z)V

    .line 129
    .line 130
    .line 131
    goto :goto_1

    .line 132
    :cond_5
    instance-of v6, v0, Ljava/lang/IllegalArgumentException;

    .line 133
    .line 134
    if-nez v6, :cond_7

    .line 135
    .line 136
    instance-of v6, v0, Ljava/lang/SecurityException;

    .line 137
    .line 138
    if-nez v6, :cond_7

    .line 139
    .line 140
    instance-of v6, v0, Ljava/lang/UnsupportedOperationException;

    .line 141
    .line 142
    if-nez v6, :cond_7

    .line 143
    .line 144
    instance-of v6, v0, Ljava/lang/NullPointerException;

    .line 145
    .line 146
    if-nez v6, :cond_7

    .line 147
    .line 148
    instance-of v5, v0, Ljava/lang/IllegalStateException;

    .line 149
    .line 150
    if-eqz v5, :cond_6

    .line 151
    .line 152
    const-string v0, "Failed to execute call: Camera may be closed"

    .line 153
    .line 154
    invoke-static {v4, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 155
    .line 156
    .line 157
    goto :goto_1

    .line 158
    :cond_6
    throw v0

    .line 159
    :cond_7
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 160
    .line 161
    .line 162
    move-result-object v0

    .line 163
    new-instance v6, Ljava/lang/StringBuilder;

    .line 164
    .line 165
    invoke-direct {v6, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 166
    .line 167
    .line 168
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 169
    .line 170
    .line 171
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 172
    .line 173
    .line 174
    move-result-object v0

    .line 175
    invoke-static {v4, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 176
    .line 177
    .line 178
    const/16 v0, 0x9

    .line 179
    .line 180
    invoke-virtual {v13, v0, v7, v14}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 181
    .line 182
    .line 183
    :goto_1
    const/4 v0, 0x0

    .line 184
    :goto_2
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 185
    .line 186
    .line 187
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 188
    .line 189
    .line 190
    move-result-wide v5

    .line 191
    sget-object v7, Lti0;->X:La24;

    .line 192
    .line 193
    invoke-static {v5, v6, v9, v10, v1}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 194
    .line 195
    .line 196
    move-result-object v1

    .line 197
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 198
    .line 199
    .line 200
    move-result-object v1

    .line 201
    invoke-static {v1, v11}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 202
    .line 203
    .line 204
    move-result-object v1

    .line 205
    const/4 v5, 0x0

    .line 206
    invoke-static {v5, v3, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 207
    .line 208
    .line 209
    move-result-object v1

    .line 210
    invoke-static {v8, v2, v1, v4}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 211
    .line 212
    .line 213
    return-object v0

    .line 214
    :catchall_0
    move-exception v0

    .line 215
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 216
    .line 217
    .line 218
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 219
    .line 220
    .line 221
    move-result-wide v5

    .line 222
    sget-object v7, Lti0;->X:La24;

    .line 223
    .line 224
    invoke-static {v5, v6, v9, v10, v1}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 225
    .line 226
    .line 227
    move-result-object v1

    .line 228
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 229
    .line 230
    .line 231
    move-result-object v1

    .line 232
    invoke-static {v1, v11}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 233
    .line 234
    .line 235
    move-result-object v1

    .line 236
    const/4 v5, 0x0

    .line 237
    invoke-static {v5, v3, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 238
    .line 239
    .line 240
    move-result-object v1

    .line 241
    invoke-static {v8, v2, v1, v4}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 242
    .line 243
    .line 244
    throw v0
.end method

.method public final C(Landroid/hardware/camera2/CaptureRequest;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)Ljava/lang/Integer;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    sget-object v1, Lwi0;->X:Lwi0;

    .line 4
    .line 5
    const-string v2, " - "

    .line 6
    .line 7
    const-string v3, "%.3f ms"

    .line 8
    .line 9
    const-string v4, "CXCP"

    .line 10
    .line 11
    const-string v5, "Failed to execute call: Unexpected exception: "

    .line 12
    .line 13
    const-string v6, "Failed to execute call: Camera encountered an error: "

    .line 14
    .line 15
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    iget-object v7, v0, Lt4;->W:Lv4;

    .line 19
    .line 20
    iget-object v7, v7, Lv4;->Y:Ljava/lang/String;

    .line 21
    .line 22
    const-string v8, "CXCP#capture-"

    .line 23
    .line 24
    invoke-static {v8, v7}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v8

    .line 28
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 29
    .line 30
    .line 31
    move-result-wide v9

    .line 32
    const/4 v11, 0x1

    .line 33
    :try_start_0
    invoke-static {v8}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    iget-object v13, v0, Lt4;->Y:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 37
    .line 38
    :try_start_1
    iget-object v14, v0, Lt4;->X:Landroid/hardware/camera2/CameraCaptureSession;

    .line 39
    .line 40
    iget-object v0, v0, Lt4;->Z:Landroid/os/Handler;

    .line 41
    .line 42
    move-object/from16 v15, p1

    .line 43
    .line 44
    move-object/from16 v12, p2

    .line 45
    .line 46
    invoke-virtual {v14, v15, v12, v0}, Landroid/hardware/camera2/CameraCaptureSession;->capture(Landroid/hardware/camera2/CaptureRequest;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;Landroid/os/Handler;)I

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 51
    .line 52
    .line 53
    move-result-object v0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 54
    goto/16 :goto_2

    .line 55
    .line 56
    :catch_0
    move-exception v0

    .line 57
    :try_start_2
    instance-of v12, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 58
    .line 59
    const/4 v14, 0x0

    .line 60
    if-eqz v12, :cond_5

    .line 61
    .line 62
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v5

    .line 66
    new-instance v12, Ljava/lang/StringBuilder;

    .line 67
    .line 68
    invoke-direct {v12, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {v12, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v5

    .line 78
    invoke-static {v4, v5}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 79
    .line 80
    .line 81
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 82
    .line 83
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 84
    .line 85
    .line 86
    move-result v5

    .line 87
    const/4 v6, 0x3

    .line 88
    if-eq v5, v11, :cond_3

    .line 89
    .line 90
    const/4 v12, 0x2

    .line 91
    if-eq v5, v12, :cond_2

    .line 92
    .line 93
    if-eq v5, v6, :cond_4

    .line 94
    .line 95
    const/4 v6, 0x4

    .line 96
    if-eq v5, v6, :cond_1

    .line 97
    .line 98
    const/4 v6, 0x5

    .line 99
    if-eq v5, v6, :cond_0

    .line 100
    .line 101
    new-instance v5, Ljava/lang/StringBuilder;

    .line 102
    .line 103
    const-string v6, "Unexpected CameraAccessException: "

    .line 104
    .line 105
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    invoke-static {v4, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 116
    .line 117
    .line 118
    const/16 v14, 0xb

    .line 119
    .line 120
    goto :goto_0

    .line 121
    :cond_0
    move v14, v12

    .line 122
    goto :goto_0

    .line 123
    :cond_1
    move v14, v11

    .line 124
    goto :goto_0

    .line 125
    :cond_2
    const/4 v14, 0x6

    .line 126
    goto :goto_0

    .line 127
    :cond_3
    move v14, v6

    .line 128
    :cond_4
    :goto_0
    invoke-virtual {v13, v14, v7, v11}, Lvp;->a(ILjava/lang/String;Z)V

    .line 129
    .line 130
    .line 131
    goto :goto_1

    .line 132
    :cond_5
    instance-of v6, v0, Ljava/lang/IllegalArgumentException;

    .line 133
    .line 134
    if-nez v6, :cond_7

    .line 135
    .line 136
    instance-of v6, v0, Ljava/lang/SecurityException;

    .line 137
    .line 138
    if-nez v6, :cond_7

    .line 139
    .line 140
    instance-of v6, v0, Ljava/lang/UnsupportedOperationException;

    .line 141
    .line 142
    if-nez v6, :cond_7

    .line 143
    .line 144
    instance-of v6, v0, Ljava/lang/NullPointerException;

    .line 145
    .line 146
    if-nez v6, :cond_7

    .line 147
    .line 148
    instance-of v5, v0, Ljava/lang/IllegalStateException;

    .line 149
    .line 150
    if-eqz v5, :cond_6

    .line 151
    .line 152
    const-string v0, "Failed to execute call: Camera may be closed"

    .line 153
    .line 154
    invoke-static {v4, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 155
    .line 156
    .line 157
    goto :goto_1

    .line 158
    :cond_6
    throw v0

    .line 159
    :cond_7
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 160
    .line 161
    .line 162
    move-result-object v0

    .line 163
    new-instance v6, Ljava/lang/StringBuilder;

    .line 164
    .line 165
    invoke-direct {v6, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 166
    .line 167
    .line 168
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 169
    .line 170
    .line 171
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 172
    .line 173
    .line 174
    move-result-object v0

    .line 175
    invoke-static {v4, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 176
    .line 177
    .line 178
    const/16 v0, 0x9

    .line 179
    .line 180
    invoke-virtual {v13, v0, v7, v14}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 181
    .line 182
    .line 183
    :goto_1
    const/4 v0, 0x0

    .line 184
    :goto_2
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 185
    .line 186
    .line 187
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 188
    .line 189
    .line 190
    move-result-wide v5

    .line 191
    sget-object v7, Lti0;->X:La24;

    .line 192
    .line 193
    invoke-static {v5, v6, v9, v10, v1}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 194
    .line 195
    .line 196
    move-result-object v1

    .line 197
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 198
    .line 199
    .line 200
    move-result-object v1

    .line 201
    invoke-static {v1, v11}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 202
    .line 203
    .line 204
    move-result-object v1

    .line 205
    const/4 v5, 0x0

    .line 206
    invoke-static {v5, v3, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 207
    .line 208
    .line 209
    move-result-object v1

    .line 210
    invoke-static {v8, v2, v1, v4}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 211
    .line 212
    .line 213
    return-object v0

    .line 214
    :catchall_0
    move-exception v0

    .line 215
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 216
    .line 217
    .line 218
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 219
    .line 220
    .line 221
    move-result-wide v5

    .line 222
    sget-object v7, Lti0;->X:La24;

    .line 223
    .line 224
    invoke-static {v5, v6, v9, v10, v1}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 225
    .line 226
    .line 227
    move-result-object v1

    .line 228
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 229
    .line 230
    .line 231
    move-result-object v1

    .line 232
    invoke-static {v1, v11}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 233
    .line 234
    .line 235
    move-result-object v1

    .line 236
    const/4 v5, 0x0

    .line 237
    invoke-static {v5, v3, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 238
    .line 239
    .line 240
    move-result-object v1

    .line 241
    invoke-static {v8, v2, v1, v4}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 242
    .line 243
    .line 244
    throw v0
.end method

.method public final D0(Ljava/util/ArrayList;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)Ljava/lang/Integer;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    sget-object v1, Lwi0;->X:Lwi0;

    .line 4
    .line 5
    const-string v2, " - "

    .line 6
    .line 7
    const-string v3, "%.3f ms"

    .line 8
    .line 9
    const-string v4, "CXCP"

    .line 10
    .line 11
    const-string v5, "Failed to execute call: Unexpected exception: "

    .line 12
    .line 13
    const-string v6, "Failed to execute call: Camera encountered an error: "

    .line 14
    .line 15
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    iget-object v7, v0, Lt4;->W:Lv4;

    .line 19
    .line 20
    iget-object v7, v7, Lv4;->Y:Ljava/lang/String;

    .line 21
    .line 22
    const-string v8, "CXCP#captureBurst-"

    .line 23
    .line 24
    invoke-static {v8, v7}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v8

    .line 28
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 29
    .line 30
    .line 31
    move-result-wide v9

    .line 32
    const/4 v11, 0x1

    .line 33
    :try_start_0
    invoke-static {v8}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    iget-object v13, v0, Lt4;->Y:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 37
    .line 38
    :try_start_1
    iget-object v14, v0, Lt4;->X:Landroid/hardware/camera2/CameraCaptureSession;

    .line 39
    .line 40
    iget-object v0, v0, Lt4;->Z:Landroid/os/Handler;

    .line 41
    .line 42
    move-object/from16 v15, p1

    .line 43
    .line 44
    move-object/from16 v12, p2

    .line 45
    .line 46
    invoke-virtual {v14, v15, v12, v0}, Landroid/hardware/camera2/CameraCaptureSession;->captureBurst(Ljava/util/List;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;Landroid/os/Handler;)I

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 51
    .line 52
    .line 53
    move-result-object v0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 54
    goto/16 :goto_2

    .line 55
    .line 56
    :catch_0
    move-exception v0

    .line 57
    :try_start_2
    instance-of v12, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 58
    .line 59
    const/4 v14, 0x0

    .line 60
    if-eqz v12, :cond_5

    .line 61
    .line 62
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v5

    .line 66
    new-instance v12, Ljava/lang/StringBuilder;

    .line 67
    .line 68
    invoke-direct {v12, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {v12, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v5

    .line 78
    invoke-static {v4, v5}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 79
    .line 80
    .line 81
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 82
    .line 83
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 84
    .line 85
    .line 86
    move-result v5

    .line 87
    const/4 v6, 0x3

    .line 88
    if-eq v5, v11, :cond_3

    .line 89
    .line 90
    const/4 v12, 0x2

    .line 91
    if-eq v5, v12, :cond_2

    .line 92
    .line 93
    if-eq v5, v6, :cond_4

    .line 94
    .line 95
    const/4 v6, 0x4

    .line 96
    if-eq v5, v6, :cond_1

    .line 97
    .line 98
    const/4 v6, 0x5

    .line 99
    if-eq v5, v6, :cond_0

    .line 100
    .line 101
    new-instance v5, Ljava/lang/StringBuilder;

    .line 102
    .line 103
    const-string v6, "Unexpected CameraAccessException: "

    .line 104
    .line 105
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    invoke-static {v4, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 116
    .line 117
    .line 118
    const/16 v14, 0xb

    .line 119
    .line 120
    goto :goto_0

    .line 121
    :cond_0
    move v14, v12

    .line 122
    goto :goto_0

    .line 123
    :cond_1
    move v14, v11

    .line 124
    goto :goto_0

    .line 125
    :cond_2
    const/4 v14, 0x6

    .line 126
    goto :goto_0

    .line 127
    :cond_3
    move v14, v6

    .line 128
    :cond_4
    :goto_0
    invoke-virtual {v13, v14, v7, v11}, Lvp;->a(ILjava/lang/String;Z)V

    .line 129
    .line 130
    .line 131
    goto :goto_1

    .line 132
    :cond_5
    instance-of v6, v0, Ljava/lang/IllegalArgumentException;

    .line 133
    .line 134
    if-nez v6, :cond_7

    .line 135
    .line 136
    instance-of v6, v0, Ljava/lang/SecurityException;

    .line 137
    .line 138
    if-nez v6, :cond_7

    .line 139
    .line 140
    instance-of v6, v0, Ljava/lang/UnsupportedOperationException;

    .line 141
    .line 142
    if-nez v6, :cond_7

    .line 143
    .line 144
    instance-of v6, v0, Ljava/lang/NullPointerException;

    .line 145
    .line 146
    if-nez v6, :cond_7

    .line 147
    .line 148
    instance-of v5, v0, Ljava/lang/IllegalStateException;

    .line 149
    .line 150
    if-eqz v5, :cond_6

    .line 151
    .line 152
    const-string v0, "Failed to execute call: Camera may be closed"

    .line 153
    .line 154
    invoke-static {v4, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 155
    .line 156
    .line 157
    goto :goto_1

    .line 158
    :cond_6
    throw v0

    .line 159
    :cond_7
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 160
    .line 161
    .line 162
    move-result-object v0

    .line 163
    new-instance v6, Ljava/lang/StringBuilder;

    .line 164
    .line 165
    invoke-direct {v6, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 166
    .line 167
    .line 168
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 169
    .line 170
    .line 171
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 172
    .line 173
    .line 174
    move-result-object v0

    .line 175
    invoke-static {v4, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 176
    .line 177
    .line 178
    const/16 v0, 0x9

    .line 179
    .line 180
    invoke-virtual {v13, v0, v7, v14}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 181
    .line 182
    .line 183
    :goto_1
    const/4 v0, 0x0

    .line 184
    :goto_2
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 185
    .line 186
    .line 187
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 188
    .line 189
    .line 190
    move-result-wide v5

    .line 191
    sget-object v7, Lti0;->X:La24;

    .line 192
    .line 193
    invoke-static {v5, v6, v9, v10, v1}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 194
    .line 195
    .line 196
    move-result-object v1

    .line 197
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 198
    .line 199
    .line 200
    move-result-object v1

    .line 201
    invoke-static {v1, v11}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 202
    .line 203
    .line 204
    move-result-object v1

    .line 205
    const/4 v5, 0x0

    .line 206
    invoke-static {v5, v3, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 207
    .line 208
    .line 209
    move-result-object v1

    .line 210
    invoke-static {v8, v2, v1, v4}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 211
    .line 212
    .line 213
    return-object v0

    .line 214
    :catchall_0
    move-exception v0

    .line 215
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 216
    .line 217
    .line 218
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 219
    .line 220
    .line 221
    move-result-wide v5

    .line 222
    sget-object v7, Lti0;->X:La24;

    .line 223
    .line 224
    invoke-static {v5, v6, v9, v10, v1}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 225
    .line 226
    .line 227
    move-result-object v1

    .line 228
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 229
    .line 230
    .line 231
    move-result-object v1

    .line 232
    invoke-static {v1, v11}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 233
    .line 234
    .line 235
    move-result-object v1

    .line 236
    const/4 v5, 0x0

    .line 237
    invoke-static {v5, v3, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 238
    .line 239
    .line 240
    move-result-object v1

    .line 241
    invoke-static {v8, v2, v1, v4}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 242
    .line 243
    .line 244
    throw v0
.end method

.method public final Q()Z
    .locals 15

    .line 1
    sget-object v0, Lwi0;->X:Lwi0;

    .line 2
    .line 3
    const-string v1, " - "

    .line 4
    .line 5
    const-string v2, "%.3f ms"

    .line 6
    .line 7
    const-string v3, "CXCP"

    .line 8
    .line 9
    const-string v4, "Failed to execute call: Unexpected exception: "

    .line 10
    .line 11
    const-string v5, "Failed to execute call: Camera encountered an error: "

    .line 12
    .line 13
    iget-object v6, p0, Lt4;->W:Lv4;

    .line 14
    .line 15
    iget-object v6, v6, Lv4;->Y:Ljava/lang/String;

    .line 16
    .line 17
    const-string v7, "CXCP#abortCaptures-"

    .line 18
    .line 19
    invoke-static {v7, v6}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v7

    .line 23
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 24
    .line 25
    .line 26
    move-result-wide v8

    .line 27
    const/4 v10, 0x0

    .line 28
    const/4 v11, 0x1

    .line 29
    :try_start_0
    invoke-static {v7}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    iget-object v12, p0, Lt4;->Y:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 33
    .line 34
    const/4 v13, 0x0

    .line 35
    :try_start_1
    iget-object p0, p0, Lt4;->X:Landroid/hardware/camera2/CameraCaptureSession;

    .line 36
    .line 37
    invoke-virtual {p0}, Landroid/hardware/camera2/CameraCaptureSession;->abortCaptures()V

    .line 38
    .line 39
    .line 40
    sget-object p0, Ln13;->a:Ln13;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 41
    .line 42
    goto/16 :goto_2

    .line 43
    .line 44
    :catch_0
    move-exception p0

    .line 45
    :try_start_2
    instance-of v14, p0, Landroid/hardware/camera2/CameraAccessException;

    .line 46
    .line 47
    if-eqz v14, :cond_5

    .line 48
    .line 49
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v4

    .line 53
    new-instance v14, Ljava/lang/StringBuilder;

    .line 54
    .line 55
    invoke-direct {v14, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {v14, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    invoke-virtual {v14}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v4

    .line 65
    invoke-static {v3, v4}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 66
    .line 67
    .line 68
    check-cast p0, Landroid/hardware/camera2/CameraAccessException;

    .line 69
    .line 70
    invoke-virtual {p0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 71
    .line 72
    .line 73
    move-result v4

    .line 74
    const/4 v5, 0x3

    .line 75
    if-eq v4, v11, :cond_4

    .line 76
    .line 77
    const/4 v14, 0x2

    .line 78
    if-eq v4, v14, :cond_3

    .line 79
    .line 80
    if-eq v4, v5, :cond_2

    .line 81
    .line 82
    const/4 v5, 0x4

    .line 83
    if-eq v4, v5, :cond_1

    .line 84
    .line 85
    const/4 v5, 0x5

    .line 86
    if-eq v4, v5, :cond_0

    .line 87
    .line 88
    new-instance v4, Ljava/lang/StringBuilder;

    .line 89
    .line 90
    const-string v5, "Unexpected CameraAccessException: "

    .line 91
    .line 92
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 96
    .line 97
    .line 98
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 103
    .line 104
    .line 105
    const/16 v5, 0xb

    .line 106
    .line 107
    goto :goto_0

    .line 108
    :cond_0
    move v5, v14

    .line 109
    goto :goto_0

    .line 110
    :cond_1
    move v5, v11

    .line 111
    goto :goto_0

    .line 112
    :cond_2
    move v5, v13

    .line 113
    goto :goto_0

    .line 114
    :cond_3
    const/4 v5, 0x6

    .line 115
    :cond_4
    :goto_0
    invoke-virtual {v12, v5, v6, v11}, Lvp;->a(ILjava/lang/String;Z)V

    .line 116
    .line 117
    .line 118
    goto :goto_1

    .line 119
    :cond_5
    instance-of v5, p0, Ljava/lang/IllegalArgumentException;

    .line 120
    .line 121
    if-nez v5, :cond_7

    .line 122
    .line 123
    instance-of v5, p0, Ljava/lang/SecurityException;

    .line 124
    .line 125
    if-nez v5, :cond_7

    .line 126
    .line 127
    instance-of v5, p0, Ljava/lang/UnsupportedOperationException;

    .line 128
    .line 129
    if-nez v5, :cond_7

    .line 130
    .line 131
    instance-of v5, p0, Ljava/lang/NullPointerException;

    .line 132
    .line 133
    if-nez v5, :cond_7

    .line 134
    .line 135
    instance-of v4, p0, Ljava/lang/IllegalStateException;

    .line 136
    .line 137
    if-eqz v4, :cond_6

    .line 138
    .line 139
    const-string p0, "Failed to execute call: Camera may be closed"

    .line 140
    .line 141
    invoke-static {v3, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 142
    .line 143
    .line 144
    goto :goto_1

    .line 145
    :cond_6
    throw p0

    .line 146
    :cond_7
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 147
    .line 148
    .line 149
    move-result-object p0

    .line 150
    new-instance v5, Ljava/lang/StringBuilder;

    .line 151
    .line 152
    invoke-direct {v5, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 153
    .line 154
    .line 155
    invoke-virtual {v5, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 156
    .line 157
    .line 158
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 159
    .line 160
    .line 161
    move-result-object p0

    .line 162
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 163
    .line 164
    .line 165
    const/16 p0, 0x9

    .line 166
    .line 167
    invoke-virtual {v12, p0, v6, v13}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 168
    .line 169
    .line 170
    :goto_1
    move-object p0, v10

    .line 171
    :goto_2
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 172
    .line 173
    .line 174
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 175
    .line 176
    .line 177
    move-result-wide v4

    .line 178
    sget-object v6, Lti0;->X:La24;

    .line 179
    .line 180
    invoke-static {v4, v5, v8, v9, v0}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 181
    .line 182
    .line 183
    move-result-object v0

    .line 184
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 185
    .line 186
    .line 187
    move-result-object v0

    .line 188
    invoke-static {v0, v11}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 189
    .line 190
    .line 191
    move-result-object v0

    .line 192
    invoke-static {v10, v2, v0}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 193
    .line 194
    .line 195
    move-result-object v0

    .line 196
    invoke-static {v7, v1, v0, v3}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 197
    .line 198
    .line 199
    if-nez p0, :cond_8

    .line 200
    .line 201
    move v11, v13

    .line 202
    :cond_8
    return v11

    .line 203
    :catchall_0
    move-exception p0

    .line 204
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 205
    .line 206
    .line 207
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 208
    .line 209
    .line 210
    move-result-wide v4

    .line 211
    sget-object v6, Lti0;->X:La24;

    .line 212
    .line 213
    invoke-static {v4, v5, v8, v9, v0}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 214
    .line 215
    .line 216
    move-result-object v0

    .line 217
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 218
    .line 219
    .line 220
    move-result-object v0

    .line 221
    invoke-static {v0, v11}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 222
    .line 223
    .line 224
    move-result-object v0

    .line 225
    invoke-static {v10, v2, v0}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 226
    .line 227
    .line 228
    move-result-object v0

    .line 229
    invoke-static {v7, v1, v0, v3}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 230
    .line 231
    .line 232
    throw p0
.end method

.method public final V()Lzr;
    .locals 0

    .line 1
    iget-object p0, p0, Lt4;->W:Lv4;

    .line 2
    .line 3
    return-object p0
.end method

.method public c(Ljava/lang/Class;)Ljava/lang/Object;
    .locals 1

    .line 1
    const-class v0, Landroid/hardware/camera2/CameraCaptureSession;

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
    iget-object p0, p0, Lt4;->X:Landroid/hardware/camera2/CameraCaptureSession;

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    return-object p0
.end method

.method public final close()V
    .locals 0

    .line 1
    iget-object p0, p0, Lt4;->X:Landroid/hardware/camera2/CameraCaptureSession;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/hardware/camera2/CameraCaptureSession;->close()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final getInputSurface()Landroid/view/Surface;
    .locals 0

    .line 1
    iget-object p0, p0, Lt4;->X:Landroid/hardware/camera2/CameraCaptureSession;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/hardware/camera2/CameraCaptureSession;->getInputSurface()Landroid/view/Surface;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final i0(Ljava/util/List;)Z
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    sget-object v1, Lwi0;->X:Lwi0;

    .line 4
    .line 5
    const-string v2, " - "

    .line 6
    .line 7
    const-string v3, "%.3f ms"

    .line 8
    .line 9
    iget-object v4, v0, Lt4;->W:Lv4;

    .line 10
    .line 11
    iget-object v4, v4, Lv4;->Y:Ljava/lang/String;

    .line 12
    .line 13
    const-string v5, "CXCP"

    .line 14
    .line 15
    sget v6, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 16
    .line 17
    const/16 v7, 0x1a

    .line 18
    .line 19
    const/4 v8, 0x0

    .line 20
    if-lt v6, v7, :cond_a

    .line 21
    .line 22
    const-string v6, "CXCP#finalizeOutputConfigurations-"

    .line 23
    .line 24
    invoke-static {v6, v4}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v6

    .line 28
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 29
    .line 30
    .line 31
    move-result-wide v9

    .line 32
    const/4 v11, 0x1

    .line 33
    :try_start_0
    invoke-static {v6}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    iget-object v12, v0, Lt4;->Y:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 37
    .line 38
    :try_start_1
    iget-object v0, v0, Lt4;->X:Landroid/hardware/camera2/CameraCaptureSession;

    .line 39
    .line 40
    new-instance v13, Ljava/util/ArrayList;

    .line 41
    .line 42
    const/16 v14, 0xa

    .line 43
    .line 44
    move-object/from16 v15, p1

    .line 45
    .line 46
    invoke-static {v15, v14}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 47
    .line 48
    .line 49
    move-result v14

    .line 50
    invoke-direct {v13, v14}, Ljava/util/ArrayList;-><init>(I)V

    .line 51
    .line 52
    .line 53
    invoke-interface {v15}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 54
    .line 55
    .line 56
    move-result-object v14

    .line 57
    :goto_0
    invoke-interface {v14}, Ljava/util/Iterator;->hasNext()Z

    .line 58
    .line 59
    .line 60
    move-result v15

    .line 61
    if-eqz v15, :cond_0

    .line 62
    .line 63
    invoke-interface {v14}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v15

    .line 67
    check-cast v15, Lc6;

    .line 68
    .line 69
    const-class v7, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 70
    .line 71
    invoke-virtual {v15, v7}, Lc6;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object v7

    .line 75
    check-cast v7, Landroid/hardware/camera2/params/OutputConfiguration;

    .line 76
    .line 77
    invoke-virtual {v13, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    goto :goto_0

    .line 81
    :cond_0
    invoke-static {v0, v13}, Lw0;->l(Landroid/hardware/camera2/CameraCaptureSession;Ljava/util/ArrayList;)V

    .line 82
    .line 83
    .line 84
    sget-object v0, Ln13;->a:Ln13;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 85
    .line 86
    goto/16 :goto_3

    .line 87
    .line 88
    :catch_0
    move-exception v0

    .line 89
    :try_start_2
    instance-of v7, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 90
    .line 91
    if-eqz v7, :cond_6

    .line 92
    .line 93
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v7

    .line 97
    new-instance v13, Ljava/lang/StringBuilder;

    .line 98
    .line 99
    invoke-direct {v13}, Ljava/lang/StringBuilder;-><init>()V

    .line 100
    .line 101
    .line 102
    const-string v14, "Failed to execute call: Camera encountered an error: "

    .line 103
    .line 104
    invoke-virtual {v13, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    invoke-virtual {v13, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 108
    .line 109
    .line 110
    invoke-virtual {v13}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object v7

    .line 114
    invoke-static {v5, v7}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 115
    .line 116
    .line 117
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 118
    .line 119
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 120
    .line 121
    .line 122
    move-result v7

    .line 123
    const/4 v13, 0x3

    .line 124
    if-eq v7, v11, :cond_5

    .line 125
    .line 126
    const/4 v14, 0x2

    .line 127
    if-eq v7, v14, :cond_4

    .line 128
    .line 129
    if-eq v7, v13, :cond_3

    .line 130
    .line 131
    const/4 v13, 0x4

    .line 132
    if-eq v7, v13, :cond_2

    .line 133
    .line 134
    const/4 v13, 0x5

    .line 135
    if-eq v7, v13, :cond_1

    .line 136
    .line 137
    new-instance v7, Ljava/lang/StringBuilder;

    .line 138
    .line 139
    const-string v13, "Unexpected CameraAccessException: "

    .line 140
    .line 141
    invoke-direct {v7, v13}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 142
    .line 143
    .line 144
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 145
    .line 146
    .line 147
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 148
    .line 149
    .line 150
    move-result-object v0

    .line 151
    invoke-static {v5, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 152
    .line 153
    .line 154
    const/16 v13, 0xb

    .line 155
    .line 156
    goto :goto_1

    .line 157
    :cond_1
    move v13, v14

    .line 158
    goto :goto_1

    .line 159
    :cond_2
    move v13, v11

    .line 160
    goto :goto_1

    .line 161
    :cond_3
    move v13, v8

    .line 162
    goto :goto_1

    .line 163
    :cond_4
    const/4 v13, 0x6

    .line 164
    :cond_5
    :goto_1
    invoke-virtual {v12, v13, v4, v11}, Lvp;->a(ILjava/lang/String;Z)V

    .line 165
    .line 166
    .line 167
    goto :goto_2

    .line 168
    :cond_6
    instance-of v7, v0, Ljava/lang/IllegalArgumentException;

    .line 169
    .line 170
    if-nez v7, :cond_8

    .line 171
    .line 172
    instance-of v7, v0, Ljava/lang/SecurityException;

    .line 173
    .line 174
    if-nez v7, :cond_8

    .line 175
    .line 176
    instance-of v7, v0, Ljava/lang/UnsupportedOperationException;

    .line 177
    .line 178
    if-nez v7, :cond_8

    .line 179
    .line 180
    instance-of v7, v0, Ljava/lang/NullPointerException;

    .line 181
    .line 182
    if-nez v7, :cond_8

    .line 183
    .line 184
    instance-of v4, v0, Ljava/lang/IllegalStateException;

    .line 185
    .line 186
    if-eqz v4, :cond_7

    .line 187
    .line 188
    const-string v0, "Failed to execute call: Camera may be closed"

    .line 189
    .line 190
    invoke-static {v5, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 191
    .line 192
    .line 193
    goto :goto_2

    .line 194
    :cond_7
    throw v0

    .line 195
    :cond_8
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 196
    .line 197
    .line 198
    move-result-object v0

    .line 199
    new-instance v7, Ljava/lang/StringBuilder;

    .line 200
    .line 201
    invoke-direct {v7}, Ljava/lang/StringBuilder;-><init>()V

    .line 202
    .line 203
    .line 204
    const-string v13, "Failed to execute call: Unexpected exception: "

    .line 205
    .line 206
    invoke-virtual {v7, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 207
    .line 208
    .line 209
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 210
    .line 211
    .line 212
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 213
    .line 214
    .line 215
    move-result-object v0

    .line 216
    invoke-static {v5, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 217
    .line 218
    .line 219
    const/16 v0, 0x9

    .line 220
    .line 221
    invoke-virtual {v12, v0, v4, v8}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 222
    .line 223
    .line 224
    :goto_2
    const/4 v0, 0x0

    .line 225
    :goto_3
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 226
    .line 227
    .line 228
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 229
    .line 230
    .line 231
    move-result-wide v12

    .line 232
    sget-object v4, Lti0;->X:La24;

    .line 233
    .line 234
    invoke-static {v12, v13, v9, v10, v1}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 235
    .line 236
    .line 237
    move-result-object v1

    .line 238
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 239
    .line 240
    .line 241
    move-result-object v1

    .line 242
    invoke-static {v1, v11}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 243
    .line 244
    .line 245
    move-result-object v1

    .line 246
    const/4 v4, 0x0

    .line 247
    invoke-static {v4, v3, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 248
    .line 249
    .line 250
    move-result-object v1

    .line 251
    invoke-static {v6, v2, v1, v5}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 252
    .line 253
    .line 254
    if-eqz v0, :cond_9

    .line 255
    .line 256
    move v8, v11

    .line 257
    :cond_9
    return v8

    .line 258
    :catchall_0
    move-exception v0

    .line 259
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 260
    .line 261
    .line 262
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 263
    .line 264
    .line 265
    move-result-wide v7

    .line 266
    sget-object v4, Lti0;->X:La24;

    .line 267
    .line 268
    invoke-static {v7, v8, v9, v10, v1}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 269
    .line 270
    .line 271
    move-result-object v1

    .line 272
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 273
    .line 274
    .line 275
    move-result-object v1

    .line 276
    invoke-static {v1, v11}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 277
    .line 278
    .line 279
    move-result-object v1

    .line 280
    const/4 v4, 0x0

    .line 281
    invoke-static {v4, v3, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 282
    .line 283
    .line 284
    move-result-object v1

    .line 285
    invoke-static {v6, v2, v1, v5}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 286
    .line 287
    .line 288
    throw v0

    .line 289
    :cond_a
    const-string v0, "Attempting to call finalizeOutputConfigurations before O is not supported and may lead to to unexpected behavior if an application is expects this call to succeed."

    .line 290
    .line 291
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 292
    .line 293
    .line 294
    return v8
.end method

.method public final l0()Z
    .locals 15

    .line 1
    sget-object v0, Lwi0;->X:Lwi0;

    .line 2
    .line 3
    const-string v1, " - "

    .line 4
    .line 5
    const-string v2, "%.3f ms"

    .line 6
    .line 7
    const-string v3, "CXCP"

    .line 8
    .line 9
    const-string v4, "Failed to execute call: Unexpected exception: "

    .line 10
    .line 11
    const-string v5, "Failed to execute call: Camera encountered an error: "

    .line 12
    .line 13
    iget-object v6, p0, Lt4;->W:Lv4;

    .line 14
    .line 15
    iget-object v6, v6, Lv4;->Y:Ljava/lang/String;

    .line 16
    .line 17
    const-string v7, "CXCP#stopRepeating-"

    .line 18
    .line 19
    invoke-static {v7, v6}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v7

    .line 23
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 24
    .line 25
    .line 26
    move-result-wide v8

    .line 27
    const/4 v10, 0x0

    .line 28
    const/4 v11, 0x1

    .line 29
    :try_start_0
    invoke-static {v7}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    iget-object v12, p0, Lt4;->Y:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 33
    .line 34
    const/4 v13, 0x0

    .line 35
    :try_start_1
    iget-object p0, p0, Lt4;->X:Landroid/hardware/camera2/CameraCaptureSession;

    .line 36
    .line 37
    invoke-virtual {p0}, Landroid/hardware/camera2/CameraCaptureSession;->stopRepeating()V

    .line 38
    .line 39
    .line 40
    sget-object p0, Ln13;->a:Ln13;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 41
    .line 42
    goto/16 :goto_2

    .line 43
    .line 44
    :catch_0
    move-exception p0

    .line 45
    :try_start_2
    instance-of v14, p0, Landroid/hardware/camera2/CameraAccessException;

    .line 46
    .line 47
    if-eqz v14, :cond_5

    .line 48
    .line 49
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v4

    .line 53
    new-instance v14, Ljava/lang/StringBuilder;

    .line 54
    .line 55
    invoke-direct {v14, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {v14, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    invoke-virtual {v14}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v4

    .line 65
    invoke-static {v3, v4}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 66
    .line 67
    .line 68
    check-cast p0, Landroid/hardware/camera2/CameraAccessException;

    .line 69
    .line 70
    invoke-virtual {p0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 71
    .line 72
    .line 73
    move-result v4

    .line 74
    const/4 v5, 0x3

    .line 75
    if-eq v4, v11, :cond_4

    .line 76
    .line 77
    const/4 v14, 0x2

    .line 78
    if-eq v4, v14, :cond_3

    .line 79
    .line 80
    if-eq v4, v5, :cond_2

    .line 81
    .line 82
    const/4 v5, 0x4

    .line 83
    if-eq v4, v5, :cond_1

    .line 84
    .line 85
    const/4 v5, 0x5

    .line 86
    if-eq v4, v5, :cond_0

    .line 87
    .line 88
    new-instance v4, Ljava/lang/StringBuilder;

    .line 89
    .line 90
    const-string v5, "Unexpected CameraAccessException: "

    .line 91
    .line 92
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 96
    .line 97
    .line 98
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 103
    .line 104
    .line 105
    const/16 v5, 0xb

    .line 106
    .line 107
    goto :goto_0

    .line 108
    :cond_0
    move v5, v14

    .line 109
    goto :goto_0

    .line 110
    :cond_1
    move v5, v11

    .line 111
    goto :goto_0

    .line 112
    :cond_2
    move v5, v13

    .line 113
    goto :goto_0

    .line 114
    :cond_3
    const/4 v5, 0x6

    .line 115
    :cond_4
    :goto_0
    invoke-virtual {v12, v5, v6, v11}, Lvp;->a(ILjava/lang/String;Z)V

    .line 116
    .line 117
    .line 118
    goto :goto_1

    .line 119
    :cond_5
    instance-of v5, p0, Ljava/lang/IllegalArgumentException;

    .line 120
    .line 121
    if-nez v5, :cond_7

    .line 122
    .line 123
    instance-of v5, p0, Ljava/lang/SecurityException;

    .line 124
    .line 125
    if-nez v5, :cond_7

    .line 126
    .line 127
    instance-of v5, p0, Ljava/lang/UnsupportedOperationException;

    .line 128
    .line 129
    if-nez v5, :cond_7

    .line 130
    .line 131
    instance-of v5, p0, Ljava/lang/NullPointerException;

    .line 132
    .line 133
    if-nez v5, :cond_7

    .line 134
    .line 135
    instance-of v4, p0, Ljava/lang/IllegalStateException;

    .line 136
    .line 137
    if-eqz v4, :cond_6

    .line 138
    .line 139
    const-string p0, "Failed to execute call: Camera may be closed"

    .line 140
    .line 141
    invoke-static {v3, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 142
    .line 143
    .line 144
    goto :goto_1

    .line 145
    :cond_6
    throw p0

    .line 146
    :cond_7
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 147
    .line 148
    .line 149
    move-result-object p0

    .line 150
    new-instance v5, Ljava/lang/StringBuilder;

    .line 151
    .line 152
    invoke-direct {v5, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 153
    .line 154
    .line 155
    invoke-virtual {v5, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 156
    .line 157
    .line 158
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 159
    .line 160
    .line 161
    move-result-object p0

    .line 162
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 163
    .line 164
    .line 165
    const/16 p0, 0x9

    .line 166
    .line 167
    invoke-virtual {v12, p0, v6, v13}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 168
    .line 169
    .line 170
    :goto_1
    move-object p0, v10

    .line 171
    :goto_2
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 172
    .line 173
    .line 174
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 175
    .line 176
    .line 177
    move-result-wide v4

    .line 178
    sget-object v6, Lti0;->X:La24;

    .line 179
    .line 180
    invoke-static {v4, v5, v8, v9, v0}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 181
    .line 182
    .line 183
    move-result-object v0

    .line 184
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 185
    .line 186
    .line 187
    move-result-object v0

    .line 188
    invoke-static {v0, v11}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 189
    .line 190
    .line 191
    move-result-object v0

    .line 192
    invoke-static {v10, v2, v0}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 193
    .line 194
    .line 195
    move-result-object v0

    .line 196
    invoke-static {v7, v1, v0, v3}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 197
    .line 198
    .line 199
    if-nez p0, :cond_8

    .line 200
    .line 201
    move v11, v13

    .line 202
    :cond_8
    return v11

    .line 203
    :catchall_0
    move-exception p0

    .line 204
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 205
    .line 206
    .line 207
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 208
    .line 209
    .line 210
    move-result-wide v4

    .line 211
    sget-object v6, Lti0;->X:La24;

    .line 212
    .line 213
    invoke-static {v4, v5, v8, v9, v0}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 214
    .line 215
    .line 216
    move-result-object v0

    .line 217
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 218
    .line 219
    .line 220
    move-result-object v0

    .line 221
    invoke-static {v0, v11}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 222
    .line 223
    .line 224
    move-result-object v0

    .line 225
    invoke-static {v10, v2, v0}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 226
    .line 227
    .line 228
    move-result-object v0

    .line 229
    invoke-static {v7, v1, v0, v3}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 230
    .line 231
    .line 232
    throw p0
.end method

.method public final w0(Ljava/util/ArrayList;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)Ljava/lang/Integer;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    sget-object v1, Lwi0;->X:Lwi0;

    .line 4
    .line 5
    const-string v2, " - "

    .line 6
    .line 7
    const-string v3, "%.3f ms"

    .line 8
    .line 9
    const-string v4, "CXCP"

    .line 10
    .line 11
    const-string v5, "Failed to execute call: Unexpected exception: "

    .line 12
    .line 13
    const-string v6, "Failed to execute call: Camera encountered an error: "

    .line 14
    .line 15
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    iget-object v7, v0, Lt4;->W:Lv4;

    .line 19
    .line 20
    iget-object v7, v7, Lv4;->Y:Ljava/lang/String;

    .line 21
    .line 22
    const-string v8, "CXCP#setRepeatingBurst-"

    .line 23
    .line 24
    invoke-static {v8, v7}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v8

    .line 28
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 29
    .line 30
    .line 31
    move-result-wide v9

    .line 32
    const/4 v11, 0x1

    .line 33
    :try_start_0
    invoke-static {v8}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    iget-object v13, v0, Lt4;->Y:Lvp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 37
    .line 38
    :try_start_1
    iget-object v14, v0, Lt4;->X:Landroid/hardware/camera2/CameraCaptureSession;

    .line 39
    .line 40
    iget-object v0, v0, Lt4;->Z:Landroid/os/Handler;

    .line 41
    .line 42
    move-object/from16 v15, p1

    .line 43
    .line 44
    move-object/from16 v12, p2

    .line 45
    .line 46
    invoke-virtual {v14, v15, v12, v0}, Landroid/hardware/camera2/CameraCaptureSession;->setRepeatingBurst(Ljava/util/List;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;Landroid/os/Handler;)I

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 51
    .line 52
    .line 53
    move-result-object v0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 54
    goto/16 :goto_2

    .line 55
    .line 56
    :catch_0
    move-exception v0

    .line 57
    :try_start_2
    instance-of v12, v0, Landroid/hardware/camera2/CameraAccessException;

    .line 58
    .line 59
    const/4 v14, 0x0

    .line 60
    if-eqz v12, :cond_5

    .line 61
    .line 62
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v5

    .line 66
    new-instance v12, Ljava/lang/StringBuilder;

    .line 67
    .line 68
    invoke-direct {v12, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {v12, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v5

    .line 78
    invoke-static {v4, v5}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 79
    .line 80
    .line 81
    check-cast v0, Landroid/hardware/camera2/CameraAccessException;

    .line 82
    .line 83
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 84
    .line 85
    .line 86
    move-result v5

    .line 87
    const/4 v6, 0x3

    .line 88
    if-eq v5, v11, :cond_3

    .line 89
    .line 90
    const/4 v12, 0x2

    .line 91
    if-eq v5, v12, :cond_2

    .line 92
    .line 93
    if-eq v5, v6, :cond_4

    .line 94
    .line 95
    const/4 v6, 0x4

    .line 96
    if-eq v5, v6, :cond_1

    .line 97
    .line 98
    const/4 v6, 0x5

    .line 99
    if-eq v5, v6, :cond_0

    .line 100
    .line 101
    new-instance v5, Ljava/lang/StringBuilder;

    .line 102
    .line 103
    const-string v6, "Unexpected CameraAccessException: "

    .line 104
    .line 105
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    invoke-static {v4, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 116
    .line 117
    .line 118
    const/16 v14, 0xb

    .line 119
    .line 120
    goto :goto_0

    .line 121
    :cond_0
    move v14, v12

    .line 122
    goto :goto_0

    .line 123
    :cond_1
    move v14, v11

    .line 124
    goto :goto_0

    .line 125
    :cond_2
    const/4 v14, 0x6

    .line 126
    goto :goto_0

    .line 127
    :cond_3
    move v14, v6

    .line 128
    :cond_4
    :goto_0
    invoke-virtual {v13, v14, v7, v11}, Lvp;->a(ILjava/lang/String;Z)V

    .line 129
    .line 130
    .line 131
    goto :goto_1

    .line 132
    :cond_5
    instance-of v6, v0, Ljava/lang/IllegalArgumentException;

    .line 133
    .line 134
    if-nez v6, :cond_7

    .line 135
    .line 136
    instance-of v6, v0, Ljava/lang/SecurityException;

    .line 137
    .line 138
    if-nez v6, :cond_7

    .line 139
    .line 140
    instance-of v6, v0, Ljava/lang/UnsupportedOperationException;

    .line 141
    .line 142
    if-nez v6, :cond_7

    .line 143
    .line 144
    instance-of v6, v0, Ljava/lang/NullPointerException;

    .line 145
    .line 146
    if-nez v6, :cond_7

    .line 147
    .line 148
    instance-of v5, v0, Ljava/lang/IllegalStateException;

    .line 149
    .line 150
    if-eqz v5, :cond_6

    .line 151
    .line 152
    const-string v0, "Failed to execute call: Camera may be closed"

    .line 153
    .line 154
    invoke-static {v4, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 155
    .line 156
    .line 157
    goto :goto_1

    .line 158
    :cond_6
    throw v0

    .line 159
    :cond_7
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 160
    .line 161
    .line 162
    move-result-object v0

    .line 163
    new-instance v6, Ljava/lang/StringBuilder;

    .line 164
    .line 165
    invoke-direct {v6, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 166
    .line 167
    .line 168
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 169
    .line 170
    .line 171
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 172
    .line 173
    .line 174
    move-result-object v0

    .line 175
    invoke-static {v4, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 176
    .line 177
    .line 178
    const/16 v0, 0x9

    .line 179
    .line 180
    invoke-virtual {v13, v0, v7, v14}, Lvp;->a(ILjava/lang/String;Z)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 181
    .line 182
    .line 183
    :goto_1
    const/4 v0, 0x0

    .line 184
    :goto_2
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 185
    .line 186
    .line 187
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 188
    .line 189
    .line 190
    move-result-wide v5

    .line 191
    sget-object v7, Lti0;->X:La24;

    .line 192
    .line 193
    invoke-static {v5, v6, v9, v10, v1}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 194
    .line 195
    .line 196
    move-result-object v1

    .line 197
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 198
    .line 199
    .line 200
    move-result-object v1

    .line 201
    invoke-static {v1, v11}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 202
    .line 203
    .line 204
    move-result-object v1

    .line 205
    const/4 v5, 0x0

    .line 206
    invoke-static {v5, v3, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 207
    .line 208
    .line 209
    move-result-object v1

    .line 210
    invoke-static {v8, v2, v1, v4}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 211
    .line 212
    .line 213
    return-object v0

    .line 214
    :catchall_0
    move-exception v0

    .line 215
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 216
    .line 217
    .line 218
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 219
    .line 220
    .line 221
    move-result-wide v5

    .line 222
    sget-object v7, Lti0;->X:La24;

    .line 223
    .line 224
    invoke-static {v5, v6, v9, v10, v1}, Lc70;->f(JJLwi0;)Ljava/lang/Double;

    .line 225
    .line 226
    .line 227
    move-result-object v1

    .line 228
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 229
    .line 230
    .line 231
    move-result-object v1

    .line 232
    invoke-static {v1, v11}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 233
    .line 234
    .line 235
    move-result-object v1

    .line 236
    const/4 v5, 0x0

    .line 237
    invoke-static {v5, v3, v1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 238
    .line 239
    .line 240
    move-result-object v1

    .line 241
    invoke-static {v8, v2, v1, v4}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 242
    .line 243
    .line 244
    throw v0
.end method
