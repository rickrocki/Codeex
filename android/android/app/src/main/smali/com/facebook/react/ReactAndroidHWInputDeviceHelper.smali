.class public final Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/ReactAndroidHWInputDeviceHelper$Companion;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/facebook/react/ReactAndroidHWInputDeviceHelper$Companion;

.field private static final KEY_EVENTS_ACTIONS:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/Integer;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private static final NO_EVENT_TIME:J = -0x1L


# instance fields
.field private lastFocusedViewId:I


# direct methods
.method static constructor <clinit>()V
    .locals 21

    .line 1
    new-instance v0, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->Companion:Lcom/facebook/react/ReactAndroidHWInputDeviceHelper$Companion;

    .line 8
    .line 9
    const/16 v0, 0x17

    .line 10
    .line 11
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    new-instance v1, Li12;

    .line 16
    .line 17
    const-string v2, "select"

    .line 18
    .line 19
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    const/16 v0, 0x42

    .line 23
    .line 24
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    new-instance v3, Li12;

    .line 29
    .line 30
    invoke-direct {v3, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    const/16 v0, 0x3e

    .line 34
    .line 35
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    move-object v4, v3

    .line 40
    new-instance v3, Li12;

    .line 41
    .line 42
    invoke-direct {v3, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    const/16 v0, 0x7e

    .line 46
    .line 47
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    move-object v2, v4

    .line 52
    new-instance v4, Li12;

    .line 53
    .line 54
    const-string v5, "play"

    .line 55
    .line 56
    invoke-direct {v4, v0, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    const/16 v0, 0x7f

    .line 60
    .line 61
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    new-instance v5, Li12;

    .line 66
    .line 67
    const-string v6, "pause"

    .line 68
    .line 69
    invoke-direct {v5, v0, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    const/16 v0, 0x55

    .line 73
    .line 74
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 75
    .line 76
    .line 77
    move-result-object v0

    .line 78
    new-instance v6, Li12;

    .line 79
    .line 80
    const-string v7, "playPause"

    .line 81
    .line 82
    invoke-direct {v6, v0, v7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 83
    .line 84
    .line 85
    const/16 v0, 0x59

    .line 86
    .line 87
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 88
    .line 89
    .line 90
    move-result-object v0

    .line 91
    new-instance v7, Li12;

    .line 92
    .line 93
    const-string v8, "rewind"

    .line 94
    .line 95
    invoke-direct {v7, v0, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 96
    .line 97
    .line 98
    const/16 v0, 0x5a

    .line 99
    .line 100
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 101
    .line 102
    .line 103
    move-result-object v0

    .line 104
    new-instance v8, Li12;

    .line 105
    .line 106
    const-string v9, "fastForward"

    .line 107
    .line 108
    invoke-direct {v8, v0, v9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 109
    .line 110
    .line 111
    const/16 v0, 0x56

    .line 112
    .line 113
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 114
    .line 115
    .line 116
    move-result-object v0

    .line 117
    new-instance v9, Li12;

    .line 118
    .line 119
    const-string v10, "stop"

    .line 120
    .line 121
    invoke-direct {v9, v0, v10}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 122
    .line 123
    .line 124
    const/16 v0, 0x57

    .line 125
    .line 126
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 127
    .line 128
    .line 129
    move-result-object v0

    .line 130
    new-instance v10, Li12;

    .line 131
    .line 132
    const-string v11, "next"

    .line 133
    .line 134
    invoke-direct {v10, v0, v11}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 135
    .line 136
    .line 137
    const/16 v0, 0x58

    .line 138
    .line 139
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 140
    .line 141
    .line 142
    move-result-object v0

    .line 143
    new-instance v11, Li12;

    .line 144
    .line 145
    const-string v12, "previous"

    .line 146
    .line 147
    invoke-direct {v11, v0, v12}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 148
    .line 149
    .line 150
    const/16 v0, 0x13

    .line 151
    .line 152
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 153
    .line 154
    .line 155
    move-result-object v0

    .line 156
    new-instance v12, Li12;

    .line 157
    .line 158
    const-string v13, "up"

    .line 159
    .line 160
    invoke-direct {v12, v0, v13}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 161
    .line 162
    .line 163
    const/16 v0, 0x16

    .line 164
    .line 165
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 166
    .line 167
    .line 168
    move-result-object v0

    .line 169
    new-instance v13, Li12;

    .line 170
    .line 171
    const-string v14, "right"

    .line 172
    .line 173
    invoke-direct {v13, v0, v14}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 174
    .line 175
    .line 176
    const/16 v0, 0x14

    .line 177
    .line 178
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 179
    .line 180
    .line 181
    move-result-object v0

    .line 182
    new-instance v14, Li12;

    .line 183
    .line 184
    const-string v15, "down"

    .line 185
    .line 186
    invoke-direct {v14, v0, v15}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 187
    .line 188
    .line 189
    const/16 v0, 0x15

    .line 190
    .line 191
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 192
    .line 193
    .line 194
    move-result-object v0

    .line 195
    new-instance v15, Li12;

    .line 196
    .line 197
    move-object/from16 v16, v1

    .line 198
    .line 199
    const-string v1, "left"

    .line 200
    .line 201
    invoke-direct {v15, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 202
    .line 203
    .line 204
    const/16 v0, 0xa5

    .line 205
    .line 206
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 207
    .line 208
    .line 209
    move-result-object v0

    .line 210
    new-instance v1, Li12;

    .line 211
    .line 212
    move-object/from16 v17, v2

    .line 213
    .line 214
    const-string v2, "info"

    .line 215
    .line 216
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 217
    .line 218
    .line 219
    const/16 v0, 0x52

    .line 220
    .line 221
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 222
    .line 223
    .line 224
    move-result-object v0

    .line 225
    new-instance v2, Li12;

    .line 226
    .line 227
    move-object/from16 v18, v1

    .line 228
    .line 229
    const-string v1, "menu"

    .line 230
    .line 231
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 232
    .line 233
    .line 234
    const/16 v0, 0xa6

    .line 235
    .line 236
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 237
    .line 238
    .line 239
    move-result-object v0

    .line 240
    new-instance v1, Li12;

    .line 241
    .line 242
    move-object/from16 v19, v2

    .line 243
    .line 244
    const-string v2, "channelUp"

    .line 245
    .line 246
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 247
    .line 248
    .line 249
    const/16 v0, 0xa7

    .line 250
    .line 251
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 252
    .line 253
    .line 254
    move-result-object v0

    .line 255
    new-instance v2, Li12;

    .line 256
    .line 257
    move-object/from16 v20, v1

    .line 258
    .line 259
    const-string v1, "channelDown"

    .line 260
    .line 261
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 262
    .line 263
    .line 264
    move-object/from16 v1, v19

    .line 265
    .line 266
    move-object/from16 v19, v2

    .line 267
    .line 268
    move-object/from16 v2, v17

    .line 269
    .line 270
    move-object/from16 v17, v1

    .line 271
    .line 272
    move-object/from16 v1, v16

    .line 273
    .line 274
    move-object/from16 v16, v18

    .line 275
    .line 276
    move-object/from16 v18, v20

    .line 277
    .line 278
    filled-new-array/range {v1 .. v19}, [Li12;

    .line 279
    .line 280
    .line 281
    move-result-object v0

    .line 282
    invoke-static {v0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 283
    .line 284
    .line 285
    move-result-object v0

    .line 286
    sput-object v0, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->KEY_EVENTS_ACTIONS:Ljava/util/Map;

    .line 287
    .line 288
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, -0x1

    .line 5
    iput v0, p0, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->lastFocusedViewId:I

    .line 6
    .line 7
    return-void
.end method

.method private final dispatchEvent(Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;IIJ)V
    .locals 2

    .line 1
    new-instance p0, Lcom/facebook/react/bridge/WritableNativeMap;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/facebook/react/bridge/WritableNativeMap;-><init>()V

    .line 4
    .line 5
    .line 6
    const-string v0, "eventType"

    .line 7
    .line 8
    invoke-virtual {p0, v0, p2}, Lcom/facebook/react/bridge/WritableNativeMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    const-string p2, "eventKeyAction"

    .line 12
    .line 13
    invoke-virtual {p0, p2, p4}, Lcom/facebook/react/bridge/WritableNativeMap;->putInt(Ljava/lang/String;I)V

    .line 14
    .line 15
    .line 16
    const-wide/16 v0, -0x1

    .line 17
    .line 18
    cmp-long p2, p5, v0

    .line 19
    .line 20
    if-eqz p2, :cond_0

    .line 21
    .line 22
    const-string p2, "eventTime"

    .line 23
    .line 24
    long-to-double p4, p5

    .line 25
    invoke-virtual {p0, p2, p4, p5}, Lcom/facebook/react/bridge/WritableNativeMap;->putDouble(Ljava/lang/String;D)V

    .line 26
    .line 27
    .line 28
    :cond_0
    const/4 p2, -0x1

    .line 29
    if-eq p3, p2, :cond_1

    .line 30
    .line 31
    const-string p2, "tag"

    .line 32
    .line 33
    invoke-virtual {p0, p2, p3}, Lcom/facebook/react/bridge/WritableNativeMap;->putInt(Ljava/lang/String;I)V

    .line 34
    .line 35
    .line 36
    :cond_1
    const-string p2, "onHWKeyEvent"

    .line 37
    .line 38
    invoke-virtual {p1, p2, p0}, Lcom/facebook/react/bridge/ReactContext;->emitDeviceEvent(Ljava/lang/String;Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    return-void
.end method

.method public static synthetic dispatchEvent$default(Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;IIJILjava/lang/Object;)V
    .locals 7

    .line 1
    and-int/lit8 p8, p7, 0x8

    .line 2
    .line 3
    if-eqz p8, :cond_0

    .line 4
    .line 5
    const/4 p4, -0x1

    .line 6
    :cond_0
    move v4, p4

    .line 7
    and-int/lit8 p7, p7, 0x10

    .line 8
    .line 9
    if-eqz p7, :cond_1

    .line 10
    .line 11
    const-wide/16 p5, -0x1

    .line 12
    .line 13
    :cond_1
    move-object v0, p0

    .line 14
    move-object v1, p1

    .line 15
    move-object v2, p2

    .line 16
    move v3, p3

    .line 17
    move-wide v5, p5

    .line 18
    invoke-direct/range {v0 .. v6}, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->dispatchEvent(Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;IIJ)V

    .line 19
    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final clearFocus(Lcom/facebook/react/bridge/ReactContext;)V
    .locals 10

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v3, p0, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->lastFocusedViewId:I

    .line 5
    .line 6
    const/4 v9, -0x1

    .line 7
    if-eq v3, v9, :cond_0

    .line 8
    .line 9
    const/16 v7, 0x18

    .line 10
    .line 11
    const/4 v8, 0x0

    .line 12
    const-string v2, "blur"

    .line 13
    .line 14
    const/4 v4, 0x0

    .line 15
    const-wide/16 v5, 0x0

    .line 16
    .line 17
    move-object v0, p0

    .line 18
    move-object v1, p1

    .line 19
    invoke-static/range {v0 .. v8}, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->dispatchEvent$default(Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;IIJILjava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_0
    move-object v0, p0

    .line 24
    :goto_0
    iput v9, v0, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->lastFocusedViewId:I

    .line 25
    .line 26
    return-void
.end method

.method public final handleKeyEvent(Landroid/view/KeyEvent;Lcom/facebook/react/bridge/ReactContext;)V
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
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getKeyCode()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getAction()I

    .line 12
    .line 13
    .line 14
    move-result v5

    .line 15
    const/4 v1, 0x1

    .line 16
    if-eq v5, v1, :cond_0

    .line 17
    .line 18
    if-nez v5, :cond_1

    .line 19
    .line 20
    :cond_0
    sget-object v1, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->KEY_EVENTS_ACTIONS:Ljava/util/Map;

    .line 21
    .line 22
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    invoke-interface {v1, v2}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 27
    .line 28
    .line 29
    move-result v2

    .line 30
    if-eqz v2, :cond_1

    .line 31
    .line 32
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    invoke-interface {v1, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    move-object v3, v0

    .line 41
    check-cast v3, Ljava/lang/String;

    .line 42
    .line 43
    iget v4, p0, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->lastFocusedViewId:I

    .line 44
    .line 45
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getEventTime()J

    .line 46
    .line 47
    .line 48
    move-result-wide v6

    .line 49
    move-object v1, p0

    .line 50
    move-object v2, p2

    .line 51
    invoke-direct/range {v1 .. v7}, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->dispatchEvent(Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;IIJ)V

    .line 52
    .line 53
    .line 54
    :cond_1
    return-void
.end method

.method public final onFocusChanged(Landroid/view/View;Lcom/facebook/react/bridge/ReactContext;)V
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget v1, p0, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->lastFocusedViewId:I

    .line 8
    .line 9
    invoke-virtual {p1}, Landroid/view/View;->getId()I

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    if-ne v1, v2, :cond_0

    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    iget v3, p0, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->lastFocusedViewId:I

    .line 17
    .line 18
    const/4 v1, -0x1

    .line 19
    if-eq v3, v1, :cond_1

    .line 20
    .line 21
    const/16 v7, 0x18

    .line 22
    .line 23
    const/4 v8, 0x0

    .line 24
    const-string v2, "blur"

    .line 25
    .line 26
    const/4 v4, 0x0

    .line 27
    const-wide/16 v5, 0x0

    .line 28
    .line 29
    move-object v0, p0

    .line 30
    move-object v1, p2

    .line 31
    invoke-static/range {v0 .. v8}, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->dispatchEvent$default(Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;IIJILjava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    :cond_1
    invoke-virtual {p1}, Landroid/view/View;->getId()I

    .line 35
    .line 36
    .line 37
    move-result v1

    .line 38
    iput v1, p0, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->lastFocusedViewId:I

    .line 39
    .line 40
    invoke-virtual {p1}, Landroid/view/View;->getId()I

    .line 41
    .line 42
    .line 43
    move-result v3

    .line 44
    const/16 v7, 0x18

    .line 45
    .line 46
    const/4 v8, 0x0

    .line 47
    const-string v2, "focus"

    .line 48
    .line 49
    const/4 v4, 0x0

    .line 50
    const-wide/16 v5, 0x0

    .line 51
    .line 52
    move-object v0, p0

    .line 53
    move-object v1, p2

    .line 54
    invoke-static/range {v0 .. v8}, Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;->dispatchEvent$default(Lcom/facebook/react/ReactAndroidHWInputDeviceHelper;Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;IIJILjava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    return-void
.end method
