.class public final Lcom/dsh/mobile/TaskKeepAliveService$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/TaskKeepAliveService;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/TaskKeepAliveService$Companion$WhenMappings;
    }
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a(Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$lambda$6(Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$attentionChannelId(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->attentionChannelId(Landroid/content/Context;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$cancelScheduledConfigClear(Lcom/dsh/mobile/TaskKeepAliveService$Companion;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->cancelScheduledConfigClear()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$chipTextFor(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;IILjava/lang/String;ZZ)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct/range {p0 .. p6}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->chipTextFor(Landroid/content/Context;IILjava/lang/String;ZZ)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$disconnectFacts(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Li12;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->disconnectFacts(Landroid/content/Context;)Li12;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$disconnectLine(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->disconnectLine(Landroid/content/Context;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$doneChannelId(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->doneChannelId(Landroid/content/Context;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$ensureChannels(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->ensureChannels(Landroid/content/Context;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$failedRecently(Lcom/dsh/mobile/TaskKeepAliveService$Companion;)Z
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->failedRecently()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$finishedText(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;J)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->finishedText(Landroid/content/Context;J)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$flushStaleChannels(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->flushStaleChannels(Landroid/content/Context;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getPromotedSetterMethod(Lcom/dsh/mobile/TaskKeepAliveService$Companion;)Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->getPromotedSetterMethod()Ljava/lang/reflect/Method;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$getShortCriticalSetterMethod(Lcom/dsh/mobile/TaskKeepAliveService$Companion;)Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->getShortCriticalSetterMethod()Ljava/lang/reflect/Method;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$groupKey(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Ljava/lang/String;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->groupKey(Ljava/lang/String;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$isChannelSilenced(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;Ljava/lang/String;)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->isChannelSilenced(Landroid/content/Context;Ljava/lang/String;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$isKeyguardLocked(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->isKeyguardLocked(Landroid/content/Context;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$keepaliveChannelId(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->keepaliveChannelId(Landroid/content/Context;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$liveBodyMultiline(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Ljava/lang/String;Ljava/util/List;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveBodyMultiline(Ljava/lang/String;Ljava/util/List;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$liveBodyText(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;IILjava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct/range {p0 .. p5}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveBodyText(Landroid/content/Context;IILjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$liveChannelId(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveChannelId(Landroid/content/Context;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$liveLargeIcon(Lcom/dsh/mobile/TaskKeepAliveService$Companion;)Landroid/graphics/Bitmap;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveLargeIcon()Landroid/graphics/Bitmap;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$notificationSlot(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Ljava/lang/String;)I
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notificationSlot(Ljava/lang/String;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$notifyEvent(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notifyEvent(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$overviewText(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;II)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->overviewText(Landroid/content/Context;II)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$persistedOutboxEntries(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Ljava/util/List;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->persistedOutboxEntries(Landroid/content/Context;)Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$playWatchingChime(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->playWatchingChime(Landroid/content/Context;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$postGroupSummary(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;Landroid/app/NotificationManager;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->postGroupSummary(Landroid/content/Context;Landroid/app/NotificationManager;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$reconcileGroupSummaries(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->reconcileGroupSummaries(Landroid/content/Context;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$restoreConnectionFacts(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->restoreConnectionFacts(Landroid/content/Context;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$storedLiveUpdateEnabled(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->storedLiveUpdateEnabled(Landroid/content/Context;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final addPendingActions(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;Ljava/lang/String;Landroid/app/Notification$Builder;Landroid/content/Context;)V
    .locals 21

    .line 1
    move-object/from16 v1, p1

    .line 2
    .line 3
    move-object/from16 v2, p2

    .line 4
    .line 5
    move-object/from16 v0, p3

    .line 6
    .line 7
    move-object/from16 v9, p4

    .line 8
    .line 9
    move-object/from16 v10, p5

    .line 10
    .line 11
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v3

    .line 15
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getDeviceId()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v4

    .line 19
    move-object/from16 v5, p0

    .line 20
    .line 21
    invoke-direct {v5, v1, v3, v4}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->launchIntent(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)Landroid/app/PendingIntent;

    .line 22
    .line 23
    .line 24
    move-result-object v11

    .line 25
    new-instance v12, Lnc2;

    .line 26
    .line 27
    invoke-direct {v12}, Ljava/lang/Object;-><init>()V

    .line 28
    .line 29
    .line 30
    const/4 v3, 0x6

    .line 31
    iput v3, v12, Lnc2;->W:I

    .line 32
    .line 33
    if-eqz v0, :cond_1

    .line 34
    .line 35
    sget-object v3, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 36
    .line 37
    :try_start_0
    new-instance v3, Lorg/json/JSONObject;

    .line 38
    .line 39
    invoke-direct {v3, v0}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 40
    .line 41
    .line 42
    goto :goto_0

    .line 43
    :catchall_0
    move-exception v0

    .line 44
    new-instance v3, Lye2;

    .line 45
    .line 46
    invoke-direct {v3, v0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 47
    .line 48
    .line 49
    :goto_0
    instance-of v0, v3, Lye2;

    .line 50
    .line 51
    if-eqz v0, :cond_0

    .line 52
    .line 53
    const/4 v3, 0x0

    .line 54
    :cond_0
    check-cast v3, Lorg/json/JSONObject;

    .line 55
    .line 56
    goto :goto_1

    .line 57
    :cond_1
    const/4 v3, 0x0

    .line 58
    :goto_1
    if-nez v3, :cond_3

    .line 59
    .line 60
    sget v0, Lcom/dsh/mobile/R$string;->live_action_open:I

    .line 61
    .line 62
    invoke-virtual {v10, v0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 67
    .line 68
    .line 69
    invoke-static {v0, v11}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$build(Ljava/lang/String;Landroid/app/PendingIntent;)Landroid/app/Notification$Action;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    if-eqz v0, :cond_2

    .line 74
    .line 75
    invoke-static {v12, v9, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$add(Lnc2;Landroid/app/Notification$Builder;Landroid/app/Notification$Action;)V

    .line 76
    .line 77
    .line 78
    :cond_2
    invoke-static {v1, v2, v10, v12, v9}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$addSnooze(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;Landroid/content/Context;Lnc2;Landroid/app/Notification$Builder;)V

    .line 79
    .line 80
    .line 81
    return-void

    .line 82
    :cond_3
    const-string v0, "type"

    .line 83
    .line 84
    invoke-virtual {v3, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v0

    .line 88
    if-eqz v0, :cond_21

    .line 89
    .line 90
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

    .line 91
    .line 92
    .line 93
    move-result v4

    .line 94
    const v5, -0x1f7d05f4

    .line 95
    .line 96
    .line 97
    const-string v6, "rpcId"

    .line 98
    .line 99
    const/4 v14, 0x1

    .line 100
    const/4 v7, 0x0

    .line 101
    if-eq v4, v5, :cond_1c

    .line 102
    .line 103
    const v5, 0x16510aa2

    .line 104
    .line 105
    .line 106
    if-eq v4, v5, :cond_1b

    .line 107
    .line 108
    const v5, 0x7d857085

    .line 109
    .line 110
    .line 111
    if-ne v4, v5, :cond_21

    .line 112
    .line 113
    const-string v4, "question/requested"

    .line 114
    .line 115
    invoke-virtual {v0, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 116
    .line 117
    .line 118
    move-result v0

    .line 119
    if-eqz v0, :cond_21

    .line 120
    .line 121
    const-string v0, "questions"

    .line 122
    .line 123
    invoke-virtual {v3, v0}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 124
    .line 125
    .line 126
    move-result-object v0

    .line 127
    if-eqz v0, :cond_4

    .line 128
    .line 129
    invoke-virtual {v0}, Lorg/json/JSONArray;->length()I

    .line 130
    .line 131
    .line 132
    move-result v4

    .line 133
    if-ne v4, v14, :cond_4

    .line 134
    .line 135
    invoke-virtual {v0, v7}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 136
    .line 137
    .line 138
    move-result-object v4

    .line 139
    goto :goto_2

    .line 140
    :cond_4
    const/4 v4, 0x0

    .line 141
    :goto_2
    if-eqz v0, :cond_5

    .line 142
    .line 143
    invoke-virtual {v0}, Lorg/json/JSONArray;->length()I

    .line 144
    .line 145
    .line 146
    move-result v5

    .line 147
    goto :goto_3

    .line 148
    :cond_5
    move v5, v7

    .line 149
    :goto_3
    invoke-static {v7, v5}, Lhw3;->i(II)Lof1;

    .line 150
    .line 151
    .line 152
    move-result-object v5

    .line 153
    instance-of v8, v5, Ljava/util/Collection;

    .line 154
    .line 155
    if-eqz v8, :cond_6

    .line 156
    .line 157
    move-object v8, v5

    .line 158
    check-cast v8, Ljava/util/Collection;

    .line 159
    .line 160
    invoke-interface {v8}, Ljava/util/Collection;->isEmpty()Z

    .line 161
    .line 162
    .line 163
    move-result v8

    .line 164
    if-nez v8, :cond_9

    .line 165
    .line 166
    :cond_6
    invoke-virtual {v5}, Lmf1;->iterator()Ljava/util/Iterator;

    .line 167
    .line 168
    .line 169
    move-result-object v5

    .line 170
    :cond_7
    move-object v8, v5

    .line 171
    check-cast v8, Lnf1;

    .line 172
    .line 173
    iget-boolean v15, v8, Lnf1;->Y:Z

    .line 174
    .line 175
    if-eqz v15, :cond_9

    .line 176
    .line 177
    invoke-virtual {v8}, Lnf1;->nextInt()I

    .line 178
    .line 179
    .line 180
    move-result v8

    .line 181
    if-eqz v0, :cond_8

    .line 182
    .line 183
    invoke-virtual {v0, v8}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 184
    .line 185
    .line 186
    move-result-object v8

    .line 187
    if-eqz v8, :cond_8

    .line 188
    .line 189
    const-string v15, "intent"

    .line 190
    .line 191
    invoke-virtual {v8, v15}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 192
    .line 193
    .line 194
    move-result-object v8

    .line 195
    if-eqz v8, :cond_8

    .line 196
    .line 197
    const-string v15, "kind"

    .line 198
    .line 199
    invoke-virtual {v8, v15}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 200
    .line 201
    .line 202
    move-result-object v8

    .line 203
    goto :goto_4

    .line 204
    :cond_8
    const/4 v8, 0x0

    .line 205
    :goto_4
    const-string v15, "plan-review"

    .line 206
    .line 207
    invoke-static {v8, v15}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 208
    .line 209
    .line 210
    move-result v8

    .line 211
    if-eqz v8, :cond_7

    .line 212
    .line 213
    move v0, v14

    .line 214
    goto :goto_5

    .line 215
    :cond_9
    move v0, v7

    .line 216
    :goto_5
    invoke-virtual {v3, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 217
    .line 218
    .line 219
    move-result-object v3

    .line 220
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 221
    .line 222
    .line 223
    invoke-static {v3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 224
    .line 225
    .line 226
    move-result v5

    .line 227
    if-nez v5, :cond_a

    .line 228
    .line 229
    move-object v15, v3

    .line 230
    goto :goto_6

    .line 231
    :cond_a
    const/4 v15, 0x0

    .line 232
    :goto_6
    if-eqz v4, :cond_b

    .line 233
    .line 234
    const-string v3, "id"

    .line 235
    .line 236
    invoke-virtual {v4, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 237
    .line 238
    .line 239
    move-result-object v3

    .line 240
    if-eqz v3, :cond_b

    .line 241
    .line 242
    invoke-static {v3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 243
    .line 244
    .line 245
    move-result v5

    .line 246
    if-eqz v5, :cond_c

    .line 247
    .line 248
    :cond_b
    const/4 v3, 0x0

    .line 249
    :cond_c
    if-eqz v4, :cond_1a

    .line 250
    .line 251
    if-eqz v3, :cond_1a

    .line 252
    .line 253
    if-eqz v15, :cond_1a

    .line 254
    .line 255
    if-nez v0, :cond_1a

    .line 256
    .line 257
    const-string v0, "multiSelect"

    .line 258
    .line 259
    invoke-virtual {v4, v0, v7}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 260
    .line 261
    .line 262
    move-result v0

    .line 263
    if-nez v0, :cond_1a

    .line 264
    .line 265
    const-string v0, "options"

    .line 266
    .line 267
    invoke-virtual {v4, v0}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 268
    .line 269
    .line 270
    move-result-object v0

    .line 271
    new-instance v4, Ljava/util/ArrayList;

    .line 272
    .line 273
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 274
    .line 275
    .line 276
    if-eqz v0, :cond_13

    .line 277
    .line 278
    invoke-virtual {v0}, Lorg/json/JSONArray;->length()I

    .line 279
    .line 280
    .line 281
    move-result v5

    .line 282
    move v6, v7

    .line 283
    move v8, v14

    .line 284
    :goto_7
    if-ge v6, v5, :cond_14

    .line 285
    .line 286
    invoke-virtual {v0, v6}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 287
    .line 288
    .line 289
    move-result-object v7

    .line 290
    if-eqz v7, :cond_d

    .line 291
    .line 292
    const-string v13, "label"

    .line 293
    .line 294
    invoke-virtual {v7, v13}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 295
    .line 296
    .line 297
    move-result-object v13

    .line 298
    goto :goto_8

    .line 299
    :cond_d
    const/4 v13, 0x0

    .line 300
    :goto_8
    const-string v16, ""

    .line 301
    .line 302
    if-nez v13, :cond_e

    .line 303
    .line 304
    move-object/from16 v13, v16

    .line 305
    .line 306
    :cond_e
    invoke-static {v13}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 307
    .line 308
    .line 309
    move-result v17

    .line 310
    if-nez v17, :cond_11

    .line 311
    .line 312
    if-eqz v7, :cond_f

    .line 313
    .line 314
    const-string v14, "description"

    .line 315
    .line 316
    invoke-virtual {v7, v14}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 317
    .line 318
    .line 319
    move-result-object v7

    .line 320
    goto :goto_9

    .line 321
    :cond_f
    const/4 v7, 0x0

    .line 322
    :goto_9
    if-eqz v7, :cond_10

    .line 323
    .line 324
    move-object/from16 v16, v7

    .line 325
    .line 326
    :cond_10
    invoke-static/range {v16 .. v16}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 327
    .line 328
    .line 329
    move-result v7

    .line 330
    if-nez v7, :cond_12

    .line 331
    .line 332
    :cond_11
    const/4 v8, 0x0

    .line 333
    :cond_12
    invoke-virtual {v4, v13}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 334
    .line 335
    .line 336
    add-int/lit8 v6, v6, 0x1

    .line 337
    .line 338
    goto :goto_7

    .line 339
    :cond_13
    const/4 v8, 0x1

    .line 340
    :cond_14
    const/4 v0, 0x4

    .line 341
    if-eqz v8, :cond_15

    .line 342
    .line 343
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 344
    .line 345
    .line 346
    move-result v5

    .line 347
    const/4 v6, 0x1

    .line 348
    if-gt v6, v5, :cond_15

    .line 349
    .line 350
    if-ge v5, v0, :cond_15

    .line 351
    .line 352
    const/4 v13, 0x1

    .line 353
    goto :goto_a

    .line 354
    :cond_15
    const/4 v13, 0x0

    .line 355
    :goto_a
    if-eqz v8, :cond_16

    .line 356
    .line 357
    invoke-virtual {v4}, Ljava/util/ArrayList;->isEmpty()Z

    .line 358
    .line 359
    .line 360
    move-result v5

    .line 361
    if-eqz v5, :cond_16

    .line 362
    .line 363
    const/4 v14, 0x1

    .line 364
    goto :goto_b

    .line 365
    :cond_16
    const/4 v14, 0x0

    .line 366
    :goto_b
    if-eqz v13, :cond_18

    .line 367
    .line 368
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 369
    .line 370
    .line 371
    move-result v5

    .line 372
    const/4 v6, 0x0

    .line 373
    :goto_c
    if-ge v6, v5, :cond_18

    .line 374
    .line 375
    invoke-virtual {v4, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 376
    .line 377
    .line 378
    move-result-object v7

    .line 379
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 380
    .line 381
    .line 382
    check-cast v7, Ljava/lang/String;

    .line 383
    .line 384
    const-string v8, "opt:"

    .line 385
    .line 386
    invoke-static {v6, v8}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 387
    .line 388
    .line 389
    move-result-object v8

    .line 390
    move/from16 v16, v6

    .line 391
    .line 392
    new-instance v6, Lzk1;

    .line 393
    .line 394
    invoke-direct {v6, v15, v3, v7, v0}, Lzk1;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 395
    .line 396
    .line 397
    move-object/from16 v17, v7

    .line 398
    .line 399
    const/16 v7, 0x10

    .line 400
    .line 401
    move-object/from16 v18, v4

    .line 402
    .line 403
    move-object v4, v8

    .line 404
    const/4 v8, 0x0

    .line 405
    move-object/from16 v19, v3

    .line 406
    .line 407
    const-string v3, "com.dsh.mobile.action.NOTIFY_QUESTION_ANSWER"

    .line 408
    .line 409
    move/from16 v20, v5

    .line 410
    .line 411
    const/4 v5, 0x0

    .line 412
    move-object/from16 v0, v17

    .line 413
    .line 414
    move/from16 v17, v13

    .line 415
    .line 416
    move-object v13, v0

    .line 417
    move-object/from16 v0, v19

    .line 418
    .line 419
    invoke-static/range {v1 .. v8}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$pending$default(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;Ljava/lang/String;Ljava/lang/String;ZLkotlin/jvm/functions/Function1;ILjava/lang/Object;)Landroid/app/PendingIntent;

    .line 420
    .line 421
    .line 422
    move-result-object v3

    .line 423
    invoke-static {v13, v3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$build(Ljava/lang/String;Landroid/app/PendingIntent;)Landroid/app/Notification$Action;

    .line 424
    .line 425
    .line 426
    move-result-object v1

    .line 427
    if-eqz v1, :cond_17

    .line 428
    .line 429
    invoke-static {v12, v9, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$add(Lnc2;Landroid/app/Notification$Builder;Landroid/app/Notification$Action;)V

    .line 430
    .line 431
    .line 432
    :cond_17
    add-int/lit8 v6, v16, 0x1

    .line 433
    .line 434
    move-object/from16 v1, p1

    .line 435
    .line 436
    move-object/from16 v2, p2

    .line 437
    .line 438
    move-object v3, v0

    .line 439
    move/from16 v13, v17

    .line 440
    .line 441
    move-object/from16 v4, v18

    .line 442
    .line 443
    move/from16 v5, v20

    .line 444
    .line 445
    const/4 v0, 0x4

    .line 446
    goto :goto_c

    .line 447
    :cond_18
    move-object v0, v3

    .line 448
    move/from16 v17, v13

    .line 449
    .line 450
    if-nez v17, :cond_19

    .line 451
    .line 452
    if-eqz v14, :cond_1a

    .line 453
    .line 454
    :cond_19
    new-instance v6, Law2;

    .line 455
    .line 456
    const/4 v1, 0x2

    .line 457
    invoke-direct {v6, v15, v0, v1}, Law2;-><init>(Ljava/lang/String;Ljava/lang/String;B)V

    .line 458
    .line 459
    .line 460
    const-string v3, "com.dsh.mobile.action.NOTIFY_QUESTION_REPLY"

    .line 461
    .line 462
    const-string v4, "reply"

    .line 463
    .line 464
    const/4 v5, 0x1

    .line 465
    move-object/from16 v1, p1

    .line 466
    .line 467
    move-object/from16 v2, p2

    .line 468
    .line 469
    invoke-static/range {v1 .. v6}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$pending(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;Ljava/lang/String;Ljava/lang/String;ZLkotlin/jvm/functions/Function1;)Landroid/app/PendingIntent;

    .line 470
    .line 471
    .line 472
    move-result-object v0

    .line 473
    if-eqz v0, :cond_1a

    .line 474
    .line 475
    new-instance v1, Landroid/app/RemoteInput$Builder;

    .line 476
    .line 477
    const-string v2, "com.dsh.mobile.extra.NOTIFY_REPLY_TEXT"

    .line 478
    .line 479
    invoke-direct {v1, v2}, Landroid/app/RemoteInput$Builder;-><init>(Ljava/lang/String;)V

    .line 480
    .line 481
    .line 482
    sget v2, Lcom/dsh/mobile/R$string;->notify_reply_hint:I

    .line 483
    .line 484
    invoke-virtual {v10, v2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 485
    .line 486
    .line 487
    move-result-object v2

    .line 488
    invoke-virtual {v1, v2}, Landroid/app/RemoteInput$Builder;->setLabel(Ljava/lang/CharSequence;)Landroid/app/RemoteInput$Builder;

    .line 489
    .line 490
    .line 491
    move-result-object v1

    .line 492
    invoke-virtual {v1}, Landroid/app/RemoteInput$Builder;->build()Landroid/app/RemoteInput;

    .line 493
    .line 494
    .line 495
    move-result-object v1

    .line 496
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 497
    .line 498
    .line 499
    new-instance v2, Landroid/app/Notification$Action$Builder;

    .line 500
    .line 501
    sget v3, Lcom/dsh/mobile/R$string;->notify_action_reply:I

    .line 502
    .line 503
    invoke-virtual {v10, v3}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 504
    .line 505
    .line 506
    move-result-object v3

    .line 507
    const/4 v4, 0x0

    .line 508
    invoke-direct {v2, v4, v3, v0}, Landroid/app/Notification$Action$Builder;-><init>(Landroid/graphics/drawable/Icon;Ljava/lang/CharSequence;Landroid/app/PendingIntent;)V

    .line 509
    .line 510
    .line 511
    invoke-virtual {v2, v1}, Landroid/app/Notification$Action$Builder;->addRemoteInput(Landroid/app/RemoteInput;)Landroid/app/Notification$Action$Builder;

    .line 512
    .line 513
    .line 514
    move-result-object v0

    .line 515
    invoke-virtual {v0}, Landroid/app/Notification$Action$Builder;->build()Landroid/app/Notification$Action;

    .line 516
    .line 517
    .line 518
    move-result-object v0

    .line 519
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 520
    .line 521
    .line 522
    invoke-static {v12, v9, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$add(Lnc2;Landroid/app/Notification$Builder;Landroid/app/Notification$Action;)V

    .line 523
    .line 524
    .line 525
    :cond_1a
    :goto_d
    move-object/from16 v1, p1

    .line 526
    .line 527
    move-object/from16 v2, p2

    .line 528
    .line 529
    goto/16 :goto_f

    .line 530
    .line 531
    :cond_1b
    const/4 v4, 0x0

    .line 532
    const-string v1, "approval/requested"

    .line 533
    .line 534
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 535
    .line 536
    .line 537
    move-result v0

    .line 538
    if-nez v0, :cond_1d

    .line 539
    .line 540
    goto :goto_d

    .line 541
    :cond_1c
    const/4 v4, 0x0

    .line 542
    const-string v1, "approval/asked"

    .line 543
    .line 544
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 545
    .line 546
    .line 547
    move-result v0

    .line 548
    if-eqz v0, :cond_1a

    .line 549
    .line 550
    :cond_1d
    invoke-virtual {v3, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 551
    .line 552
    .line 553
    move-result-object v0

    .line 554
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 555
    .line 556
    .line 557
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 558
    .line 559
    .line 560
    move-result v1

    .line 561
    if-eqz v1, :cond_1e

    .line 562
    .line 563
    move-object v0, v4

    .line 564
    :cond_1e
    const-string v1, "approvalId"

    .line 565
    .line 566
    invoke-virtual {v3, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 567
    .line 568
    .line 569
    move-result-object v1

    .line 570
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 571
    .line 572
    .line 573
    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 574
    .line 575
    .line 576
    move-result v2

    .line 577
    if-nez v2, :cond_1f

    .line 578
    .line 579
    move-object v13, v1

    .line 580
    goto :goto_e

    .line 581
    :cond_1f
    move-object v13, v4

    .line 582
    :goto_e
    if-eqz v0, :cond_1a

    .line 583
    .line 584
    if-eqz v13, :cond_1a

    .line 585
    .line 586
    sget v1, Lcom/dsh/mobile/R$string;->notify_action_allow:I

    .line 587
    .line 588
    invoke-virtual {v10, v1}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 589
    .line 590
    .line 591
    move-result-object v14

    .line 592
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 593
    .line 594
    .line 595
    new-instance v6, Law2;

    .line 596
    .line 597
    const/4 v1, 0x0

    .line 598
    invoke-direct {v6, v0, v13, v1}, Law2;-><init>(Ljava/lang/String;Ljava/lang/String;B)V

    .line 599
    .line 600
    .line 601
    const/16 v7, 0x10

    .line 602
    .line 603
    const/4 v8, 0x0

    .line 604
    const-string v3, "com.dsh.mobile.action.NOTIFY_APPROVAL_ALLOW"

    .line 605
    .line 606
    const-string v4, "allow"

    .line 607
    .line 608
    const/4 v5, 0x0

    .line 609
    move-object/from16 v1, p1

    .line 610
    .line 611
    move-object/from16 v2, p2

    .line 612
    .line 613
    invoke-static/range {v1 .. v8}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$pending$default(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;Ljava/lang/String;Ljava/lang/String;ZLkotlin/jvm/functions/Function1;ILjava/lang/Object;)Landroid/app/PendingIntent;

    .line 614
    .line 615
    .line 616
    move-result-object v3

    .line 617
    invoke-static {v14, v3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$build(Ljava/lang/String;Landroid/app/PendingIntent;)Landroid/app/Notification$Action;

    .line 618
    .line 619
    .line 620
    move-result-object v1

    .line 621
    if-eqz v1, :cond_20

    .line 622
    .line 623
    invoke-static {v12, v9, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$add(Lnc2;Landroid/app/Notification$Builder;Landroid/app/Notification$Action;)V

    .line 624
    .line 625
    .line 626
    :cond_20
    sget v1, Lcom/dsh/mobile/R$string;->notify_action_reject:I

    .line 627
    .line 628
    invoke-virtual {v10, v1}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 629
    .line 630
    .line 631
    move-result-object v14

    .line 632
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 633
    .line 634
    .line 635
    new-instance v6, Law2;

    .line 636
    .line 637
    const/4 v1, 0x1

    .line 638
    invoke-direct {v6, v0, v13, v1}, Law2;-><init>(Ljava/lang/String;Ljava/lang/String;B)V

    .line 639
    .line 640
    .line 641
    const/16 v7, 0x10

    .line 642
    .line 643
    const/4 v8, 0x0

    .line 644
    const-string v3, "com.dsh.mobile.action.NOTIFY_APPROVAL_REJECT"

    .line 645
    .line 646
    const-string v4, "reject"

    .line 647
    .line 648
    const/4 v5, 0x0

    .line 649
    move-object/from16 v1, p1

    .line 650
    .line 651
    move-object/from16 v2, p2

    .line 652
    .line 653
    invoke-static/range {v1 .. v8}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$pending$default(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;Ljava/lang/String;Ljava/lang/String;ZLkotlin/jvm/functions/Function1;ILjava/lang/Object;)Landroid/app/PendingIntent;

    .line 654
    .line 655
    .line 656
    move-result-object v0

    .line 657
    invoke-static {v14, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$build(Ljava/lang/String;Landroid/app/PendingIntent;)Landroid/app/Notification$Action;

    .line 658
    .line 659
    .line 660
    move-result-object v0

    .line 661
    if-eqz v0, :cond_21

    .line 662
    .line 663
    invoke-static {v12, v9, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$add(Lnc2;Landroid/app/Notification$Builder;Landroid/app/Notification$Action;)V

    .line 664
    .line 665
    .line 666
    :cond_21
    :goto_f
    sget v0, Lcom/dsh/mobile/R$string;->live_action_open:I

    .line 667
    .line 668
    invoke-virtual {v10, v0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 669
    .line 670
    .line 671
    move-result-object v0

    .line 672
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 673
    .line 674
    .line 675
    invoke-static {v0, v11}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$build(Ljava/lang/String;Landroid/app/PendingIntent;)Landroid/app/Notification$Action;

    .line 676
    .line 677
    .line 678
    move-result-object v0

    .line 679
    if-eqz v0, :cond_22

    .line 680
    .line 681
    invoke-static {v12, v9, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$add(Lnc2;Landroid/app/Notification$Builder;Landroid/app/Notification$Action;)V

    .line 682
    .line 683
    .line 684
    :cond_22
    invoke-static {v1, v2, v10, v12, v9}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$addSnooze(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;Landroid/content/Context;Lnc2;Landroid/app/Notification$Builder;)V

    .line 685
    .line 686
    .line 687
    return-void
.end method

.method private static final addPendingActions$add(Lnc2;Landroid/app/Notification$Builder;Landroid/app/Notification$Action;)V
    .locals 1

    .line 1
    iget v0, p0, Lnc2;->W:I

    .line 2
    .line 3
    if-gtz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    invoke-virtual {p1, p2}, Landroid/app/Notification$Builder;->addAction(Landroid/app/Notification$Action;)Landroid/app/Notification$Builder;

    .line 7
    .line 8
    .line 9
    iget p1, p0, Lnc2;->W:I

    .line 10
    .line 11
    add-int/lit8 p1, p1, -0x1

    .line 12
    .line 13
    iput p1, p0, Lnc2;->W:I

    .line 14
    .line 15
    return-void
.end method

.method private static final addPendingActions$addSnooze(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;Landroid/content/Context;Lnc2;Landroid/app/Notification$Builder;)V
    .locals 2

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 2
    .line 3
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getDeviceId()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-direct {v0, p0, v1, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->snoozeIntent(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)Landroid/app/PendingIntent;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    new-instance p1, Landroid/app/Notification$Action$Builder;

    .line 18
    .line 19
    sget v0, Lcom/dsh/mobile/R$string;->notify_action_later:I

    .line 20
    .line 21
    invoke-virtual {p2, v0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p2

    .line 25
    const/4 v0, 0x0

    .line 26
    invoke-direct {p1, v0, p2, p0}, Landroid/app/Notification$Action$Builder;-><init>(Landroid/graphics/drawable/Icon;Ljava/lang/CharSequence;Landroid/app/PendingIntent;)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {p1}, Landroid/app/Notification$Action$Builder;->build()Landroid/app/Notification$Action;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    invoke-static {p3, p4, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$add(Lnc2;Landroid/app/Notification$Builder;Landroid/app/Notification$Action;)V

    .line 37
    .line 38
    .line 39
    :cond_0
    return-void
.end method

.method private static final addPendingActions$build(Ljava/lang/String;Landroid/app/PendingIntent;)Landroid/app/Notification$Action;
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    new-instance v1, Landroid/app/Notification$Action$Builder;

    .line 5
    .line 6
    invoke-direct {v1, v0, p0, p1}, Landroid/app/Notification$Action$Builder;-><init>(Landroid/graphics/drawable/Icon;Ljava/lang/CharSequence;Landroid/app/PendingIntent;)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v1}, Landroid/app/Notification$Action$Builder;->build()Landroid/app/Notification$Action;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0

    .line 14
    :cond_0
    return-object v0
.end method

.method private static final addPendingActions$lambda$13(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;
    .locals 2

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "com.dsh.mobile.extra.NOTIFY_KIND"

    .line 5
    .line 6
    const-string v1, "question"

    .line 7
    .line 8
    invoke-virtual {p3, v0, v1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 9
    .line 10
    .line 11
    const-string v0, "com.dsh.mobile.extra.NOTIFY_RPC_ID"

    .line 12
    .line 13
    invoke-virtual {p3, v0, p0}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 14
    .line 15
    .line 16
    const-string p0, "com.dsh.mobile.extra.NOTIFY_QUESTION_ID"

    .line 17
    .line 18
    invoke-virtual {p3, p0, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 19
    .line 20
    .line 21
    const-string p0, "com.dsh.mobile.extra.NOTIFY_SELECTED"

    .line 22
    .line 23
    invoke-virtual {p3, p0, p2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 24
    .line 25
    .line 26
    sget-object p0, Ln13;->a:Ln13;

    .line 27
    .line 28
    return-object p0
.end method

.method private static final addPendingActions$lambda$15(Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "com.dsh.mobile.extra.NOTIFY_KIND"

    .line 5
    .line 6
    const-string v1, "question"

    .line 7
    .line 8
    invoke-virtual {p2, v0, v1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 9
    .line 10
    .line 11
    const-string v0, "com.dsh.mobile.extra.NOTIFY_RPC_ID"

    .line 12
    .line 13
    invoke-virtual {p2, v0, p0}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 14
    .line 15
    .line 16
    const-string p0, "com.dsh.mobile.extra.NOTIFY_QUESTION_ID"

    .line 17
    .line 18
    invoke-virtual {p2, p0, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 19
    .line 20
    .line 21
    const-string p0, "com.dsh.mobile.extra.NOTIFY_CUSTOM"

    .line 22
    .line 23
    const/4 p1, 0x1

    .line 24
    invoke-virtual {p2, p0, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Z)Landroid/content/Intent;

    .line 25
    .line 26
    .line 27
    sget-object p0, Ln13;->a:Ln13;

    .line 28
    .line 29
    return-object p0
.end method

.method private static final addPendingActions$lambda$6(Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "com.dsh.mobile.extra.NOTIFY_KIND"

    .line 5
    .line 6
    const-string v1, "approval"

    .line 7
    .line 8
    invoke-virtual {p2, v0, v1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 9
    .line 10
    .line 11
    const-string v0, "com.dsh.mobile.extra.NOTIFY_RPC_ID"

    .line 12
    .line 13
    invoke-virtual {p2, v0, p0}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 14
    .line 15
    .line 16
    const-string p0, "com.dsh.mobile.extra.NOTIFY_APPROVAL_ID"

    .line 17
    .line 18
    invoke-virtual {p2, p0, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 19
    .line 20
    .line 21
    const-string p0, "com.dsh.mobile.extra.NOTIFY_OUTCOME"

    .line 22
    .line 23
    const-string p1, "allowed-once"

    .line 24
    .line 25
    invoke-virtual {p2, p0, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 26
    .line 27
    .line 28
    sget-object p0, Ln13;->a:Ln13;

    .line 29
    .line 30
    return-object p0
.end method

.method private static final addPendingActions$lambda$8(Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "com.dsh.mobile.extra.NOTIFY_KIND"

    .line 5
    .line 6
    const-string v1, "approval"

    .line 7
    .line 8
    invoke-virtual {p2, v0, v1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 9
    .line 10
    .line 11
    const-string v0, "com.dsh.mobile.extra.NOTIFY_RPC_ID"

    .line 12
    .line 13
    invoke-virtual {p2, v0, p0}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 14
    .line 15
    .line 16
    const-string p0, "com.dsh.mobile.extra.NOTIFY_APPROVAL_ID"

    .line 17
    .line 18
    invoke-virtual {p2, p0, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 19
    .line 20
    .line 21
    const-string p0, "com.dsh.mobile.extra.NOTIFY_OUTCOME"

    .line 22
    .line 23
    const-string p1, "rejected"

    .line 24
    .line 25
    invoke-virtual {p2, p0, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 26
    .line 27
    .line 28
    sget-object p0, Ln13;->a:Ln13;

    .line 29
    .line 30
    return-object p0
.end method

.method private static final addPendingActions$pending(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;Ljava/lang/String;Ljava/lang/String;ZLkotlin/jvm/functions/Function1;)Landroid/app/PendingIntent;
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Z",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Landroid/app/PendingIntent;"
        }
    .end annotation

    .line 1
    const-string v0, ":"

    .line 2
    .line 3
    const-string v1, "act:"

    .line 4
    .line 5
    :try_start_0
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 6
    .line 7
    const/16 v3, 0x1f

    .line 8
    .line 9
    const/high16 v4, 0x4000000

    .line 10
    .line 11
    if-lt v2, v3, :cond_0

    .line 12
    .line 13
    if-eqz p4, :cond_1

    .line 14
    .line 15
    const/high16 v4, 0x2000000

    .line 16
    .line 17
    goto :goto_0

    .line 18
    :cond_0
    if-eqz p4, :cond_1

    .line 19
    .line 20
    const/4 v4, 0x0

    .line 21
    :cond_1
    :goto_0
    const/high16 p4, 0x8000000

    .line 22
    .line 23
    or-int/2addr v4, p4

    .line 24
    new-instance p4, Landroid/content/Intent;

    .line 25
    .line 26
    const-class v2, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 27
    .line 28
    invoke-direct {p4, p0, v2}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p4, p2}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 32
    .line 33
    .line 34
    move-result-object p4

    .line 35
    const-string v2, "com.dsh.mobile.extra.NOTIFY_SCOPE"

    .line 36
    .line 37
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getScope()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v3

    .line 41
    invoke-virtual {p4, v2, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 42
    .line 43
    .line 44
    move-result-object p4

    .line 45
    const-string v2, "com.dsh.mobile.extra.NOTIFY_SESSION_ID"

    .line 46
    .line 47
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v3

    .line 51
    invoke-virtual {p4, v2, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 52
    .line 53
    .line 54
    move-result-object p4

    .line 55
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 56
    .line 57
    .line 58
    invoke-interface {p5, p4}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    sget-object p5, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 62
    .line 63
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getScope()Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object v2

    .line 67
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object p1

    .line 71
    new-instance v3, Ljava/lang/StringBuilder;

    .line 72
    .line 73
    invoke-direct {v3, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    invoke-virtual {v3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    invoke-virtual {v3, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 95
    .line 96
    .line 97
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object p1

    .line 101
    invoke-direct {p5, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notificationSlot(Ljava/lang/String;)I

    .line 102
    .line 103
    .line 104
    move-result p1

    .line 105
    invoke-static {p0, p1, p4, v4}, Landroid/app/PendingIntent;->getService(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    .line 106
    .line 107
    .line 108
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 109
    return-object p0

    .line 110
    :catchall_0
    const/4 p0, 0x0

    .line 111
    return-object p0
.end method

.method public static synthetic addPendingActions$pending$default(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;Ljava/lang/String;Ljava/lang/String;ZLkotlin/jvm/functions/Function1;ILjava/lang/Object;)Landroid/app/PendingIntent;
    .locals 6

    .line 1
    and-int/lit8 p6, p6, 0x10

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    const/4 p4, 0x0

    .line 6
    :cond_0
    move-object v0, p0

    .line 7
    move-object v1, p1

    .line 8
    move-object v2, p2

    .line 9
    move-object v3, p3

    .line 10
    move v4, p4

    .line 11
    move-object v5, p5

    .line 12
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$pending(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;Ljava/lang/String;Ljava/lang/String;ZLkotlin/jvm/functions/Function1;)Landroid/app/PendingIntent;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method private final alertChannel(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/net/Uri;)Landroid/app/NotificationChannel;
    .locals 1

    .line 1
    invoke-static {}, Lcr;->j()V

    .line 2
    .line 3
    .line 4
    new-instance p0, Landroid/app/NotificationChannel;

    .line 5
    .line 6
    const/4 v0, 0x4

    .line 7
    invoke-direct {p0, p1, p2, v0}, Landroid/app/NotificationChannel;-><init>(Ljava/lang/String;Ljava/lang/CharSequence;I)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0, p3}, Landroid/app/NotificationChannel;->setDescription(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    new-instance p1, Landroid/media/AudioAttributes$Builder;

    .line 14
    .line 15
    invoke-direct {p1}, Landroid/media/AudioAttributes$Builder;-><init>()V

    .line 16
    .line 17
    .line 18
    const/4 p2, 0x5

    .line 19
    invoke-virtual {p1, p2}, Landroid/media/AudioAttributes$Builder;->setUsage(I)Landroid/media/AudioAttributes$Builder;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    invoke-virtual {p1, v0}, Landroid/media/AudioAttributes$Builder;->setContentType(I)Landroid/media/AudioAttributes$Builder;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    invoke-virtual {p1}, Landroid/media/AudioAttributes$Builder;->build()Landroid/media/AudioAttributes;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    invoke-virtual {p0, p4, p1}, Landroid/app/NotificationChannel;->setSound(Landroid/net/Uri;Landroid/media/AudioAttributes;)V

    .line 32
    .line 33
    .line 34
    const/4 p1, 0x1

    .line 35
    invoke-virtual {p0, p1}, Landroid/app/NotificationChannel;->enableVibration(Z)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {p0, p1}, Landroid/app/NotificationChannel;->setShowBadge(Z)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p0, p1}, Landroid/app/NotificationChannel;->setLockscreenVisibility(I)V

    .line 42
    .line 43
    .line 44
    return-object p0
.end method

.method private final appDetailsIntent(Landroid/content/Context;)Landroid/content/Intent;
    .locals 2

    .line 1
    new-instance p0, Landroid/content/Intent;

    .line 2
    .line 3
    invoke-virtual {p1}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    new-instance v0, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v1, "package:"

    .line 10
    .line 11
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-static {p1}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    const-string v0, "android.settings.APPLICATION_DETAILS_SETTINGS"

    .line 26
    .line 27
    invoke-direct {p0, v0, p1}, Landroid/content/Intent;-><init>(Ljava/lang/String;Landroid/net/Uri;)V

    .line 28
    .line 29
    .line 30
    return-object p0
.end method

.method private static final appendOutboxEntry$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->access$mergeOutboxEntry(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final appendPersisted(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)V
    .locals 10

    .line 1
    :try_start_0
    sget-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lcom/dsh/mobile/KeepAliveConfigStore;->load(Landroid/content/Context;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 7
    goto :goto_0

    .line 8
    :catch_0
    const/4 v0, 0x0

    .line 9
    :goto_0
    const/4 v1, 0x0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    :try_start_1
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    if-nez v2, :cond_0

    .line 17
    .line 18
    invoke-static {v0}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    invoke-virtual {v2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    const-string v3, "["

    .line 27
    .line 28
    invoke-static {v2, v3, v1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    if-nez v2, :cond_0

    .line 33
    .line 34
    new-instance v2, Lorg/json/JSONObject;

    .line 35
    .line 36
    invoke-direct {v2, v0}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    goto :goto_1

    .line 40
    :cond_0
    new-instance v0, Lorg/json/JSONObject;

    .line 41
    .line 42
    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 43
    .line 44
    .line 45
    const-string v2, "targets"

    .line 46
    .line 47
    new-instance v3, Lorg/json/JSONArray;

    .line 48
    .line 49
    invoke-direct {v3}, Lorg/json/JSONArray;-><init>()V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 53
    .line 54
    .line 55
    move-result-object v2
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 56
    :goto_1
    const-string v0, "outbox"

    .line 57
    .line 58
    invoke-virtual {v2, v0}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 59
    .line 60
    .line 61
    move-result-object v3

    .line 62
    const-string v4, "entries"

    .line 63
    .line 64
    if-eqz v3, :cond_1

    .line 65
    .line 66
    invoke-virtual {v3, v4}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 67
    .line 68
    .line 69
    move-result-object v3

    .line 70
    if-nez v3, :cond_2

    .line 71
    .line 72
    :cond_1
    new-instance v3, Lorg/json/JSONArray;

    .line 73
    .line 74
    invoke-direct {v3}, Lorg/json/JSONArray;-><init>()V

    .line 75
    .line 76
    .line 77
    :cond_2
    new-instance v5, Lorg/json/JSONArray;

    .line 78
    .line 79
    invoke-direct {v5}, Lorg/json/JSONArray;-><init>()V

    .line 80
    .line 81
    .line 82
    invoke-virtual {v3}, Lorg/json/JSONArray;->length()I

    .line 83
    .line 84
    .line 85
    move-result v6

    .line 86
    :goto_2
    if-ge v1, v6, :cond_4

    .line 87
    .line 88
    invoke-virtual {v3, v1}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 89
    .line 90
    .line 91
    move-result-object v7

    .line 92
    if-eqz v7, :cond_3

    .line 93
    .line 94
    const-string v8, "id"

    .line 95
    .line 96
    invoke-virtual {v7, v8}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object v8

    .line 100
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object v9

    .line 104
    invoke-static {v8, v9}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 105
    .line 106
    .line 107
    move-result v8

    .line 108
    if-nez v8, :cond_3

    .line 109
    .line 110
    invoke-virtual {v5, v7}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 111
    .line 112
    .line 113
    :cond_3
    add-int/lit8 v1, v1, 0x1

    .line 114
    .line 115
    goto :goto_2

    .line 116
    :cond_4
    invoke-virtual {p0, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->entryJson$com_dsh_mobile_app_directRelease(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)Lorg/json/JSONObject;

    .line 117
    .line 118
    .line 119
    move-result-object p0

    .line 120
    invoke-virtual {v5, p0}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 121
    .line 122
    .line 123
    new-instance p0, Lorg/json/JSONObject;

    .line 124
    .line 125
    invoke-direct {p0}, Lorg/json/JSONObject;-><init>()V

    .line 126
    .line 127
    .line 128
    invoke-virtual {p0, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 129
    .line 130
    .line 131
    move-result-object p0

    .line 132
    invoke-virtual {v2, v0, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 133
    .line 134
    .line 135
    sget-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 136
    .line 137
    invoke-virtual {v2}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object p2

    .line 141
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 142
    .line 143
    .line 144
    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/KeepAliveConfigStore;->save(Landroid/content/Context;Ljava/lang/String;)V

    .line 145
    .line 146
    .line 147
    :catch_1
    return-void
.end method

.method private final attentionChannelId(Landroid/content/Context;)Ljava/lang/String;
    .locals 2

    .line 1
    const/4 v0, 0x2

    .line 2
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelSuffix(Landroid/content/Context;)Ljava/lang/String;

    .line 3
    .line 4
    .line 5
    move-result-object p1

    .line 6
    const-string v1, "dsh_task_attention"

    .line 7
    .line 8
    invoke-direct {p0, v1, v0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method

.method public static synthetic b(Lsy0;Landroid/content/Context;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->restoreFromStore$lambda$1(Lsy0;Landroid/content/Context;Ljava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final bitmapPng(Landroid/graphics/Bitmap;)Ljava/lang/String;
    .locals 3

    .line 1
    const/4 p0, 0x0

    .line 2
    if-nez p1, :cond_0

    .line 3
    .line 4
    return-object p0

    .line 5
    :cond_0
    :try_start_0
    new-instance v0, Ljava/io/ByteArrayOutputStream;

    .line 6
    .line 7
    invoke-direct {v0}, Ljava/io/ByteArrayOutputStream;-><init>()V

    .line 8
    .line 9
    .line 10
    sget-object v1, Landroid/graphics/Bitmap$CompressFormat;->PNG:Landroid/graphics/Bitmap$CompressFormat;

    .line 11
    .line 12
    const/16 v2, 0x64

    .line 13
    .line 14
    invoke-virtual {p1, v1, v2, v0}, Landroid/graphics/Bitmap;->compress(Landroid/graphics/Bitmap$CompressFormat;ILjava/io/OutputStream;)Z

    .line 15
    .line 16
    .line 17
    invoke-virtual {v0}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    const/4 v0, 0x2

    .line 22
    invoke-static {p1, v0}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    :catchall_0
    return-object p0
.end method

.method public static synthetic c(Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$lambda$15(Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final cancelScheduledConfigClear()V
    .locals 1

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getConfigClearRunnable$cp()Ljava/lang/Runnable;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getConfigClearHandler$cp()Landroid/os/Handler;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-virtual {v0, p0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 12
    .line 13
    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setConfigClearRunnable$cp(Ljava/lang/Runnable;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method private final channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/StringBuilder;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 7
    .line 8
    .line 9
    const-string p1, "_"

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string p1, "_v"

    .line 18
    .line 19
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method

.method private final channelIds(Ljava/lang/String;)Ljava/util/List;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            ")",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    const-string v0, "dsh_task_keepalive"

    .line 2
    .line 3
    const/4 v1, 0x3

    .line 4
    invoke-direct {p0, v0, v1, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    const-string v1, "dsh_task_live"

    .line 9
    .line 10
    const/4 v2, 0x1

    .line 11
    invoke-direct {p0, v1, v2, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    const-string v3, "dsh_task_done"

    .line 16
    .line 17
    const/16 v4, 0x9

    .line 18
    .line 19
    invoke-direct {p0, v3, v4, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v3

    .line 23
    const-string v4, "dsh_task_attention"

    .line 24
    .line 25
    const/4 v5, 0x2

    .line 26
    invoke-direct {p0, v4, v5, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v4

    .line 30
    const-string v5, "dsh_task_summary"

    .line 31
    .line 32
    invoke-direct {p0, v5, v2, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    filled-new-array {v0, v1, v3, v4, p0}, [Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    invoke-static {p0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    return-object p0
.end method

.method private final channelSuffix(Landroid/content/Context;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->storedLanguage(Landroid/content/Context;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_8

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    const/16 v0, 0xc81

    .line 12
    .line 13
    if-eq p1, v0, :cond_7

    .line 14
    .line 15
    const/16 v0, 0xca9

    .line 16
    .line 17
    if-eq p1, v0, :cond_6

    .line 18
    .line 19
    const/16 v0, 0xcae

    .line 20
    .line 21
    if-eq p1, v0, :cond_5

    .line 22
    .line 23
    const/16 v0, 0xccc

    .line 24
    .line 25
    if-eq p1, v0, :cond_4

    .line 26
    .line 27
    const/16 v0, 0xd37

    .line 28
    .line 29
    if-eq p1, v0, :cond_3

    .line 30
    .line 31
    const/16 v0, 0xd64

    .line 32
    .line 33
    if-eq p1, v0, :cond_2

    .line 34
    .line 35
    const/16 v0, 0xe04

    .line 36
    .line 37
    if-eq p1, v0, :cond_1

    .line 38
    .line 39
    const/16 v0, 0xe43

    .line 40
    .line 41
    if-eq p1, v0, :cond_0

    .line 42
    .line 43
    packed-switch p1, :pswitch_data_0

    .line 44
    .line 45
    .line 46
    goto :goto_0

    .line 47
    :pswitch_0
    const-string p1, "zh-Hant"

    .line 48
    .line 49
    invoke-virtual {p0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result p0

    .line 53
    if-eqz p0, :cond_8

    .line 54
    .line 55
    const-string p0, "zh_hant"

    .line 56
    .line 57
    return-object p0

    .line 58
    :pswitch_1
    const-string p1, "zh-Hans"

    .line 59
    .line 60
    invoke-virtual {p0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 61
    .line 62
    .line 63
    move-result p0

    .line 64
    if-eqz p0, :cond_8

    .line 65
    .line 66
    const-string p0, "zh_hans"

    .line 67
    .line 68
    return-object p0

    .line 69
    :cond_0
    const-string p1, "ru"

    .line 70
    .line 71
    invoke-virtual {p0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 72
    .line 73
    .line 74
    move-result p0

    .line 75
    if-eqz p0, :cond_8

    .line 76
    .line 77
    return-object p1

    .line 78
    :cond_1
    const-string p1, "pt"

    .line 79
    .line 80
    invoke-virtual {p0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 81
    .line 82
    .line 83
    move-result p0

    .line 84
    if-eqz p0, :cond_8

    .line 85
    .line 86
    return-object p1

    .line 87
    :cond_2
    const-string p1, "ko"

    .line 88
    .line 89
    invoke-virtual {p0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 90
    .line 91
    .line 92
    move-result p0

    .line 93
    if-eqz p0, :cond_8

    .line 94
    .line 95
    return-object p1

    .line 96
    :cond_3
    const-string p1, "ja"

    .line 97
    .line 98
    invoke-virtual {p0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 99
    .line 100
    .line 101
    move-result p0

    .line 102
    if-eqz p0, :cond_8

    .line 103
    .line 104
    return-object p1

    .line 105
    :cond_4
    const-string p1, "fr"

    .line 106
    .line 107
    invoke-virtual {p0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 108
    .line 109
    .line 110
    move-result p0

    .line 111
    if-eqz p0, :cond_8

    .line 112
    .line 113
    return-object p1

    .line 114
    :cond_5
    const-string p1, "es"

    .line 115
    .line 116
    invoke-virtual {p0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 117
    .line 118
    .line 119
    move-result p0

    .line 120
    if-eqz p0, :cond_8

    .line 121
    .line 122
    return-object p1

    .line 123
    :cond_6
    const-string p1, "en"

    .line 124
    .line 125
    invoke-virtual {p0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 126
    .line 127
    .line 128
    move-result p0

    .line 129
    if-eqz p0, :cond_8

    .line 130
    .line 131
    return-object p1

    .line 132
    :cond_7
    const-string p1, "de"

    .line 133
    .line 134
    invoke-virtual {p0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 135
    .line 136
    .line 137
    move-result p0

    .line 138
    if-eqz p0, :cond_8

    .line 139
    .line 140
    return-object p1

    .line 141
    :cond_8
    :goto_0
    const-string p0, "sys"

    .line 142
    .line 143
    return-object p0

    .line 144
    nop

    .line 145
    :pswitch_data_0
    .packed-switch -0x16336c23
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method private final chipTextFor(Landroid/content/Context;IILjava/lang/String;ZZ)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveStatusStale$cp()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    sget p0, Lcom/dsh/mobile/R$string;->live_status_stale_short:I

    .line 8
    .line 9
    invoke-virtual {p1, p0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    return-object p0

    .line 17
    :cond_0
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveIslandWord$cp()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    if-lez v0, :cond_1

    .line 26
    .line 27
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveIslandWord$cp()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    :cond_1
    if-eqz p5, :cond_3

    .line 33
    .line 34
    if-eqz p6, :cond_2

    .line 35
    .line 36
    sget p0, Lcom/dsh/mobile/R$string;->island_status_failed:I

    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_2
    sget p0, Lcom/dsh/mobile/R$string;->island_status_done:I

    .line 40
    .line 41
    :goto_0
    invoke-virtual {p1, p0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    return-object p0

    .line 49
    :cond_3
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveChipMode$cp()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object p5

    .line 53
    const-string p6, "brand"

    .line 54
    .line 55
    invoke-static {p5, p6}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    move-result p5

    .line 59
    if-nez p5, :cond_6

    .line 60
    .line 61
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveChipMode$cp()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object p5

    .line 65
    const-string p6, "custom"

    .line 66
    .line 67
    invoke-static {p5, p6}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 68
    .line 69
    .line 70
    move-result p5

    .line 71
    if-nez p5, :cond_6

    .line 72
    .line 73
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveChipMode$cp()Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object p5

    .line 77
    const-string p6, "text"

    .line 78
    .line 79
    invoke-static {p5, p6}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 80
    .line 81
    .line 82
    move-result p5

    .line 83
    if-eqz p5, :cond_4

    .line 84
    .line 85
    return-object p4

    .line 86
    :cond_4
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveChipMode$cp()Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object p4

    .line 90
    const-string p5, "count"

    .line 91
    .line 92
    invoke-static {p4, p5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 93
    .line 94
    .line 95
    move-result p4

    .line 96
    if-eqz p4, :cond_5

    .line 97
    .line 98
    add-int/2addr p2, p3

    .line 99
    invoke-static {p2}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    return-object p0

    .line 104
    :cond_5
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->islandStatusWord(Landroid/content/Context;II)Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object p0

    .line 108
    return-object p0

    .line 109
    :cond_6
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveChipOverride$cp()Ljava/lang/String;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 114
    .line 115
    .line 116
    move-result p4

    .line 117
    if-nez p4, :cond_7

    .line 118
    .line 119
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 120
    .line 121
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->islandStatusWord(Landroid/content/Context;II)Ljava/lang/String;

    .line 122
    .line 123
    .line 124
    move-result-object p0

    .line 125
    :cond_7
    return-object p0
.end method

.method private static final clearStaleTaskNotifications$cancel(Ljava/util/Set;Landroid/app/NotificationManager;Lmc2;Ljava/lang/String;Ljava/lang/String;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Set<",
            "Ljava/lang/Integer;",
            ">;",
            "Landroid/app/NotificationManager;",
            "Lmc2;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ")V"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 2
    .line 3
    const-string v1, ":"

    .line 4
    .line 5
    invoke-static {p3, v1, p4}, Lo50;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p3

    .line 9
    invoke-direct {v0, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notificationSlot(Ljava/lang/String;)I

    .line 10
    .line 11
    .line 12
    move-result p3

    .line 13
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 14
    .line 15
    .line 16
    move-result-object p4

    .line 17
    invoke-interface {p0, p4}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    if-eqz p0, :cond_0

    .line 22
    .line 23
    invoke-virtual {p1, p3}, Landroid/app/NotificationManager;->cancel(I)V

    .line 24
    .line 25
    .line 26
    const/4 p0, 0x1

    .line 27
    iput-boolean p0, p2, Lmc2;->W:Z

    .line 28
    .line 29
    :cond_0
    return-void
.end method

.method private static final clearTaskNotifications$lambda$0$0(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Ljava/lang/String;)V
    .locals 7

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLocallyReadFailureAt$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/Map;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, ":"

    .line 6
    .line 7
    invoke-static {p1, v1, p2}, Lo50;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 12
    .line 13
    .line 14
    move-result-wide v1

    .line 15
    invoke-static {v1, v2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 16
    .line 17
    .line 18
    move-result-object p2

    .line 19
    invoke-interface {v0, p1, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLastRunningCount$p(Lcom/dsh/mobile/TaskKeepAliveService;)I

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLastPendingCount$p(Lcom/dsh/mobile/TaskKeepAliveService;)I

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    const/4 v5, 0x4

    .line 31
    const/4 v6, 0x0

    .line 32
    const/4 v4, 0x0

    .line 33
    move-object v1, p0

    .line 34
    invoke-static/range {v1 .. v6}, Lcom/dsh/mobile/TaskKeepAliveService;->updateForegroundNotification$default(Lcom/dsh/mobile/TaskKeepAliveService;IIZILjava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    return-void
.end method

.method public static synthetic d(Landroid/content/Context;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->scheduleConfigClear$lambda$0(Landroid/content/Context;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final disconnectFacts(Landroid/content/Context;)Li12;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveConnectionKind$cp()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "disconnected"

    .line 6
    .line 7
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    const-wide/16 v0, 0x0

    .line 12
    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveDisconnectWord$cp()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-static {p0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    if-nez p0, :cond_3

    .line 24
    .line 25
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveDisconnectedAt$cp()J

    .line 26
    .line 27
    .line 28
    move-result-wide p0

    .line 29
    cmp-long p0, p0, v0

    .line 30
    .line 31
    if-lez p0, :cond_3

    .line 32
    .line 33
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveDisconnectWord$cp()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveDisconnectedAt$cp()J

    .line 38
    .line 39
    .line 40
    move-result-wide v0

    .line 41
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 42
    .line 43
    .line 44
    move-result-object p1

    .line 45
    new-instance v0, Li12;

    .line 46
    .line 47
    invoke-direct {v0, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    return-object v0

    .line 51
    :cond_0
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    if-eqz p0, :cond_3

    .line 56
    .line 57
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getConfigs$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/List;

    .line 58
    .line 59
    .line 60
    move-result-object v2

    .line 61
    new-instance v3, Ljava/util/ArrayList;

    .line 62
    .line 63
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 64
    .line 65
    .line 66
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 67
    .line 68
    .line 69
    move-result-object v2

    .line 70
    :cond_1
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 71
    .line 72
    .line 73
    move-result v4

    .line 74
    if-eqz v4, :cond_2

    .line 75
    .line 76
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    move-result-object v4

    .line 80
    check-cast v4, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 81
    .line 82
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveContacts$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/concurrent/ConcurrentHashMap;

    .line 83
    .line 84
    .line 85
    move-result-object v5

    .line 86
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object v4

    .line 90
    invoke-virtual {v5, v4}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    move-result-object v4

    .line 94
    check-cast v4, Ljava/lang/Long;

    .line 95
    .line 96
    if-eqz v4, :cond_1

    .line 97
    .line 98
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 99
    .line 100
    .line 101
    goto :goto_0

    .line 102
    :cond_2
    invoke-static {v3}, Lp20;->I(Ljava/util/ArrayList;)Ljava/lang/Comparable;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    check-cast p0, Ljava/lang/Long;

    .line 107
    .line 108
    if-eqz p0, :cond_3

    .line 109
    .line 110
    invoke-virtual {p0}, Ljava/lang/Long;->longValue()J

    .line 111
    .line 112
    .line 113
    move-result-wide v2

    .line 114
    cmp-long v0, v2, v0

    .line 115
    .line 116
    if-lez v0, :cond_3

    .line 117
    .line 118
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 119
    .line 120
    .line 121
    move-result-wide v0

    .line 122
    sub-long/2addr v0, v2

    .line 123
    const-wide/32 v2, 0x2bf20

    .line 124
    .line 125
    .line 126
    cmp-long v0, v0, v2

    .line 127
    .line 128
    if-lez v0, :cond_3

    .line 129
    .line 130
    sget v0, Lcom/dsh/mobile/R$string;->live_disconnected_word:I

    .line 131
    .line 132
    invoke-virtual {p1, v0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object p1

    .line 136
    new-instance v0, Li12;

    .line 137
    .line 138
    invoke-direct {v0, p1, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 139
    .line 140
    .line 141
    return-object v0

    .line 142
    :cond_3
    const/4 p0, 0x0

    .line 143
    return-object p0
.end method

.method private final disconnectLine(Landroid/content/Context;)Ljava/lang/String;
    .locals 4

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->disconnectFacts(Landroid/content/Context;)Li12;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const-string p0, ""

    .line 8
    .line 9
    return-object p0

    .line 10
    :cond_0
    sget-object v0, Lcom/dsh/mobile/ConnectionText;->INSTANCE:Lcom/dsh/mobile/ConnectionText;

    .line 11
    .line 12
    iget-object v1, p0, Li12;->W:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v1, Ljava/lang/String;

    .line 15
    .line 16
    iget-object p0, p0, Li12;->X:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast p0, Ljava/lang/Number;

    .line 19
    .line 20
    invoke-virtual {p0}, Ljava/lang/Number;->longValue()J

    .line 21
    .line 22
    .line 23
    move-result-wide v2

    .line 24
    invoke-virtual {v0, p1, v1, v2, v3}, Lcom/dsh/mobile/ConnectionText;->line(Landroid/content/Context;Ljava/lang/String;J)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0
.end method

.method private final doneChannelId(Landroid/content/Context;)Ljava/lang/String;
    .locals 2

    .line 1
    const/16 v0, 0x9

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelSuffix(Landroid/content/Context;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    const-string v1, "dsh_task_done"

    .line 8
    .line 9
    invoke-direct {p0, v1, v0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public static synthetic e(Landroid/app/NotificationManager;Lkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->probePromotion$lambda$1(Landroid/app/NotificationManager;Lkotlin/jvm/functions/Function1;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final ensureChannels(Landroid/content/Context;)V
    .locals 10

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1a

    .line 4
    .line 5
    if-lt v0, v1, :cond_0

    .line 6
    .line 7
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelSuffix(Landroid/content/Context;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getBuiltChannelsFor$cp()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-eqz v1, :cond_1

    .line 20
    .line 21
    :cond_0
    return-void

    .line 22
    :cond_1
    const-string v1, "notification"

    .line 23
    .line 24
    invoke-virtual {p1, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    check-cast v1, Landroid/app/NotificationManager;

    .line 32
    .line 33
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    sget-object v2, Landroid/provider/Settings$System;->DEFAULT_NOTIFICATION_URI:Landroid/net/Uri;

    .line 38
    .line 39
    invoke-static {}, Lcr;->j()V

    .line 40
    .line 41
    .line 42
    const-string v3, "dsh_task_keepalive"

    .line 43
    .line 44
    const/4 v4, 0x3

    .line 45
    invoke-direct {p0, v3, v4, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    sget v4, Lcom/dsh/mobile/R$string;->keepalive_channel_name:I

    .line 50
    .line 51
    invoke-virtual {p1, v4}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v4

    .line 55
    new-instance v5, Landroid/app/NotificationChannel;

    .line 56
    .line 57
    const/4 v6, 0x2

    .line 58
    invoke-direct {v5, v3, v4, v6}, Landroid/app/NotificationChannel;-><init>(Ljava/lang/String;Ljava/lang/CharSequence;I)V

    .line 59
    .line 60
    .line 61
    sget v3, Lcom/dsh/mobile/R$string;->keepalive_channel_description:I

    .line 62
    .line 63
    invoke-virtual {p1, v3}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object v3

    .line 67
    invoke-virtual {v5, v3}, Landroid/app/NotificationChannel;->setDescription(Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    const/4 v3, 0x0

    .line 71
    invoke-virtual {v5, v3, v3}, Landroid/app/NotificationChannel;->setSound(Landroid/net/Uri;Landroid/media/AudioAttributes;)V

    .line 72
    .line 73
    .line 74
    const/4 v4, 0x0

    .line 75
    invoke-virtual {v5, v4}, Landroid/app/NotificationChannel;->enableVibration(Z)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {v5, v4}, Landroid/app/NotificationChannel;->setShowBadge(Z)V

    .line 79
    .line 80
    .line 81
    invoke-virtual {v1, v5}, Landroid/app/NotificationManager;->createNotificationChannel(Landroid/app/NotificationChannel;)V

    .line 82
    .line 83
    .line 84
    invoke-static {}, Lcr;->j()V

    .line 85
    .line 86
    .line 87
    const-string v5, "dsh_task_live"

    .line 88
    .line 89
    const/4 v7, 0x1

    .line 90
    invoke-direct {p0, v5, v7, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object v5

    .line 94
    sget v8, Lcom/dsh/mobile/R$string;->live_channel_name:I

    .line 95
    .line 96
    invoke-virtual {p1, v8}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object v8

    .line 100
    new-instance v9, Landroid/app/NotificationChannel;

    .line 101
    .line 102
    invoke-direct {v9, v5, v8, v6}, Landroid/app/NotificationChannel;-><init>(Ljava/lang/String;Ljava/lang/CharSequence;I)V

    .line 103
    .line 104
    .line 105
    sget v5, Lcom/dsh/mobile/R$string;->live_channel_description:I

    .line 106
    .line 107
    invoke-virtual {p1, v5}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v5

    .line 111
    invoke-virtual {v9, v5}, Landroid/app/NotificationChannel;->setDescription(Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {v9, v3, v3}, Landroid/app/NotificationChannel;->setSound(Landroid/net/Uri;Landroid/media/AudioAttributes;)V

    .line 115
    .line 116
    .line 117
    invoke-virtual {v9, v4}, Landroid/app/NotificationChannel;->enableVibration(Z)V

    .line 118
    .line 119
    .line 120
    invoke-virtual {v9, v4}, Landroid/app/NotificationChannel;->setShowBadge(Z)V

    .line 121
    .line 122
    .line 123
    invoke-virtual {v9, v7}, Landroid/app/NotificationChannel;->setLockscreenVisibility(I)V

    .line 124
    .line 125
    .line 126
    invoke-virtual {v1, v9}, Landroid/app/NotificationManager;->createNotificationChannel(Landroid/app/NotificationChannel;)V

    .line 127
    .line 128
    .line 129
    const-string v5, "dsh_task_done"

    .line 130
    .line 131
    const/16 v8, 0x9

    .line 132
    .line 133
    invoke-direct {p0, v5, v8, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object v5

    .line 137
    sget v8, Lcom/dsh/mobile/R$string;->done_channel_name:I

    .line 138
    .line 139
    invoke-virtual {p1, v8}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 140
    .line 141
    .line 142
    move-result-object v8

    .line 143
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 144
    .line 145
    .line 146
    sget v9, Lcom/dsh/mobile/R$string;->done_channel_description:I

    .line 147
    .line 148
    invoke-virtual {p1, v9}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 149
    .line 150
    .line 151
    move-result-object v9

    .line 152
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 153
    .line 154
    .line 155
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 156
    .line 157
    .line 158
    invoke-direct {p0, v5, v8, v9, v2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->alertChannel(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/net/Uri;)Landroid/app/NotificationChannel;

    .line 159
    .line 160
    .line 161
    move-result-object v5

    .line 162
    invoke-virtual {v1, v5}, Landroid/app/NotificationManager;->createNotificationChannel(Landroid/app/NotificationChannel;)V

    .line 163
    .line 164
    .line 165
    const-string v5, "dsh_task_attention"

    .line 166
    .line 167
    invoke-direct {p0, v5, v6, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 168
    .line 169
    .line 170
    move-result-object v5

    .line 171
    sget v8, Lcom/dsh/mobile/R$string;->attention_channel_name:I

    .line 172
    .line 173
    invoke-virtual {p1, v8}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 174
    .line 175
    .line 176
    move-result-object v8

    .line 177
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 178
    .line 179
    .line 180
    sget v9, Lcom/dsh/mobile/R$string;->attention_channel_description:I

    .line 181
    .line 182
    invoke-virtual {p1, v9}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 183
    .line 184
    .line 185
    move-result-object v9

    .line 186
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 187
    .line 188
    .line 189
    invoke-direct {p0, v5, v8, v9, v2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->alertChannel(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/net/Uri;)Landroid/app/NotificationChannel;

    .line 190
    .line 191
    .line 192
    move-result-object v2

    .line 193
    invoke-virtual {v1, v2}, Landroid/app/NotificationManager;->createNotificationChannel(Landroid/app/NotificationChannel;)V

    .line 194
    .line 195
    .line 196
    invoke-static {}, Lcr;->j()V

    .line 197
    .line 198
    .line 199
    const-string v2, "dsh_task_summary"

    .line 200
    .line 201
    invoke-direct {p0, v2, v7, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 202
    .line 203
    .line 204
    move-result-object v2

    .line 205
    sget v5, Lcom/dsh/mobile/R$string;->summary_channel_name:I

    .line 206
    .line 207
    invoke-virtual {p1, v5}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 208
    .line 209
    .line 210
    move-result-object v5

    .line 211
    new-instance v8, Landroid/app/NotificationChannel;

    .line 212
    .line 213
    invoke-direct {v8, v2, v5, v6}, Landroid/app/NotificationChannel;-><init>(Ljava/lang/String;Ljava/lang/CharSequence;I)V

    .line 214
    .line 215
    .line 216
    sget v2, Lcom/dsh/mobile/R$string;->summary_channel_description:I

    .line 217
    .line 218
    invoke-virtual {p1, v2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 219
    .line 220
    .line 221
    move-result-object p1

    .line 222
    invoke-virtual {v8, p1}, Landroid/app/NotificationChannel;->setDescription(Ljava/lang/String;)V

    .line 223
    .line 224
    .line 225
    invoke-virtual {v8, v3, v3}, Landroid/app/NotificationChannel;->setSound(Landroid/net/Uri;Landroid/media/AudioAttributes;)V

    .line 226
    .line 227
    .line 228
    invoke-virtual {v8, v4}, Landroid/app/NotificationChannel;->enableVibration(Z)V

    .line 229
    .line 230
    .line 231
    invoke-virtual {v8, v7}, Landroid/app/NotificationChannel;->setShowBadge(Z)V

    .line 232
    .line 233
    .line 234
    invoke-virtual {v8, v7}, Landroid/app/NotificationChannel;->setLockscreenVisibility(I)V

    .line 235
    .line 236
    .line 237
    invoke-virtual {v1, v8}, Landroid/app/NotificationManager;->createNotificationChannel(Landroid/app/NotificationChannel;)V

    .line 238
    .line 239
    .line 240
    invoke-direct {p0, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelIds(Ljava/lang/String;)Ljava/util/List;

    .line 241
    .line 242
    .line 243
    move-result-object p0

    .line 244
    invoke-static {p0}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 245
    .line 246
    .line 247
    move-result-object p0

    .line 248
    invoke-virtual {v1}, Landroid/app/NotificationManager;->getNotificationChannels()Ljava/util/List;

    .line 249
    .line 250
    .line 251
    move-result-object p1

    .line 252
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 253
    .line 254
    .line 255
    move-result-object p1

    .line 256
    :cond_2
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 257
    .line 258
    .line 259
    move-result v2

    .line 260
    if-eqz v2, :cond_3

    .line 261
    .line 262
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 263
    .line 264
    .line 265
    move-result-object v2

    .line 266
    check-cast v2, Landroid/app/NotificationChannel;

    .line 267
    .line 268
    invoke-virtual {v2}, Landroid/app/NotificationChannel;->getId()Ljava/lang/String;

    .line 269
    .line 270
    .line 271
    move-result-object v3

    .line 272
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 273
    .line 274
    .line 275
    const-string v5, "dsh_task_"

    .line 276
    .line 277
    invoke-static {v3, v5, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 278
    .line 279
    .line 280
    move-result v3

    .line 281
    if-eqz v3, :cond_2

    .line 282
    .line 283
    invoke-virtual {v2}, Landroid/app/NotificationChannel;->getId()Ljava/lang/String;

    .line 284
    .line 285
    .line 286
    move-result-object v3

    .line 287
    invoke-interface {p0, v3}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 288
    .line 289
    .line 290
    move-result v3

    .line 291
    if-nez v3, :cond_2

    .line 292
    .line 293
    :try_start_0
    invoke-virtual {v2}, Landroid/app/NotificationChannel;->getId()Ljava/lang/String;

    .line 294
    .line 295
    .line 296
    move-result-object v3

    .line 297
    invoke-virtual {v1, v3}, Landroid/app/NotificationManager;->deleteNotificationChannel(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 298
    .line 299
    .line 300
    goto :goto_0

    .line 301
    :catch_0
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getStaleChannelIds$cp()Ljava/util/Set;

    .line 302
    .line 303
    .line 304
    move-result-object v3

    .line 305
    invoke-virtual {v2}, Landroid/app/NotificationChannel;->getId()Ljava/lang/String;

    .line 306
    .line 307
    .line 308
    move-result-object v2

    .line 309
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 310
    .line 311
    .line 312
    invoke-interface {v3, v2}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 313
    .line 314
    .line 315
    goto :goto_0

    .line 316
    :cond_3
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setBuiltChannelsFor$cp(Ljava/lang/String;)V

    .line 317
    .line 318
    .line 319
    return-void
.end method

.method public static synthetic f(Landroid/app/NotificationManager;I)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notifyEvent$lambda$1(Landroid/app/NotificationManager;I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final failedRecently()Z
    .locals 0

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveHasFailure$cp()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final fillCounts(Ljava/lang/String;II)Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "{running}"

    .line 2
    .line 3
    invoke-static {p2}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p2

    .line 7
    invoke-static {p1, p0, p2}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    const-string p1, "{pending}"

    .line 12
    .line 13
    invoke-static {p3}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p2

    .line 17
    invoke-static {p0, p1, p2}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0
.end method

.method private final finishedText(Landroid/content/Context;J)Ljava/lang/String;
    .locals 6

    .line 1
    sget p0, Lcom/dsh/mobile/R$string;->live_finished_text:I

    .line 2
    .line 3
    invoke-virtual {p1, p0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    const-wide/16 v0, 0x3e8

    .line 11
    .line 12
    cmp-long p1, p2, v0

    .line 13
    .line 14
    if-gez p1, :cond_0

    .line 15
    .line 16
    return-object p0

    .line 17
    :cond_0
    div-long/2addr p2, v0

    .line 18
    const-wide/16 v0, 0x0

    .line 19
    .line 20
    cmp-long p1, p2, v0

    .line 21
    .line 22
    if-gez p1, :cond_1

    .line 23
    .line 24
    move-wide p2, v0

    .line 25
    :cond_1
    const-wide/16 v0, 0xe10

    .line 26
    .line 27
    cmp-long p1, p2, v0

    .line 28
    .line 29
    const-wide/16 v2, 0x3c

    .line 30
    .line 31
    if-ltz p1, :cond_2

    .line 32
    .line 33
    sget-object p1, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 34
    .line 35
    div-long v4, p2, v0

    .line 36
    .line 37
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 38
    .line 39
    .line 40
    move-result-object v4

    .line 41
    rem-long v0, p2, v0

    .line 42
    .line 43
    div-long/2addr v0, v2

    .line 44
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    rem-long/2addr p2, v2

    .line 49
    invoke-static {p2, p3}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 50
    .line 51
    .line 52
    move-result-object p2

    .line 53
    filled-new-array {v4, v0, p2}, [Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object p2

    .line 57
    const/4 p3, 0x3

    .line 58
    invoke-static {p2, p3}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object p2

    .line 62
    const-string p3, "%d:%02d:%02d"

    .line 63
    .line 64
    invoke-static {p1, p3, p2}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object p1

    .line 68
    goto :goto_0

    .line 69
    :cond_2
    sget-object p1, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 70
    .line 71
    div-long v0, p2, v2

    .line 72
    .line 73
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 74
    .line 75
    .line 76
    move-result-object v0

    .line 77
    rem-long/2addr p2, v2

    .line 78
    invoke-static {p2, p3}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 79
    .line 80
    .line 81
    move-result-object p2

    .line 82
    filled-new-array {v0, p2}, [Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object p2

    .line 86
    const/4 p3, 0x2

    .line 87
    invoke-static {p2, p3}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 88
    .line 89
    .line 90
    move-result-object p2

    .line 91
    const-string p3, "%d:%02d"

    .line 92
    .line 93
    invoke-static {p1, p3, p2}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object p1

    .line 97
    :goto_0
    const-string p2, " \u00b7 "

    .line 98
    .line 99
    invoke-static {p0, p2, p1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    return-object p0
.end method

.method private final flushStaleChannels(Landroid/content/Context;)V
    .locals 3

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1a

    .line 4
    .line 5
    if-lt v0, v1, :cond_2

    .line 6
    .line 7
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getStaleChannelIds$cp()Ljava/util/Set;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    monitor-enter v0

    .line 12
    :try_start_0
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getStaleChannelIds$cp()Ljava/util/Set;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    invoke-interface {v1}, Ljava/util/Set;->isEmpty()Z

    .line 17
    .line 18
    .line 19
    move-result v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    monitor-exit v0

    .line 23
    return-void

    .line 24
    :cond_0
    :try_start_1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getStaleChannelIds$cp()Ljava/util/Set;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-static {v1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getStaleChannelIds$cp()Ljava/util/Set;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    invoke-interface {v2}, Ljava/util/Set;->clear()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 37
    .line 38
    .line 39
    monitor-exit v0

    .line 40
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelSuffix(Landroid/content/Context;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    invoke-direct {p0, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelIds(Ljava/lang/String;)Ljava/util/List;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    invoke-static {p0}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    const-string v0, "notification"

    .line 53
    .line 54
    invoke-virtual {p1, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object p1

    .line 58
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    check-cast p1, Landroid/app/NotificationManager;

    .line 62
    .line 63
    invoke-interface {v1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    :catch_0
    :cond_1
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 68
    .line 69
    .line 70
    move-result v1

    .line 71
    if-eqz v1, :cond_2

    .line 72
    .line 73
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object v1

    .line 77
    check-cast v1, Ljava/lang/String;

    .line 78
    .line 79
    invoke-interface {p0, v1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 80
    .line 81
    .line 82
    move-result v2

    .line 83
    if-nez v2, :cond_1

    .line 84
    .line 85
    :try_start_2
    invoke-static {p1, v1}, Lta2;->l(Landroid/app/NotificationManager;Ljava/lang/String;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 86
    .line 87
    .line 88
    goto :goto_0

    .line 89
    :cond_2
    return-void

    .line 90
    :catchall_0
    move-exception p0

    .line 91
    monitor-exit v0

    .line 92
    throw p0
.end method

.method public static synthetic g()Ln13;
    .locals 1

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->restoreFromStore$lambda$0()Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method private final getPromotedCanPostMethod()Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getPromotedCanPostMethod$delegate$cp()Lkotlin/Lazy;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Ljava/lang/reflect/Method;

    .line 10
    .line 11
    return-object p0
.end method

.method private final getPromotedSetterMethod()Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getPromotedSetterMethod$delegate$cp()Lkotlin/Lazy;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Ljava/lang/reflect/Method;

    .line 10
    .line 11
    return-object p0
.end method

.method private final getShortCriticalSetterMethod()Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getShortCriticalSetterMethod$delegate$cp()Lkotlin/Lazy;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Ljava/lang/reflect/Method;

    .line 10
    .line 11
    return-object p0
.end method

.method private final groupKey(Ljava/lang/String;)Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "dsh_task_group:"

    .line 2
    .line 3
    invoke-static {p0, p1}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private final groupSummaryText(Landroid/content/Context;ILjava/lang/Integer;)Ljava/lang/String;
    .locals 0

    .line 1
    if-eqz p3, :cond_3

    .line 2
    .line 3
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    const/4 p3, 0x0

    .line 8
    invoke-static {p0, p3, p2}, Lhw3;->c(III)I

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    sub-int p3, p2, p0

    .line 13
    .line 14
    if-lez p0, :cond_1

    .line 15
    .line 16
    if-lez p3, :cond_0

    .line 17
    .line 18
    sget p2, Lcom/dsh/mobile/R$string;->notify_group_summary_both:I

    .line 19
    .line 20
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 25
    .line 26
    .line 27
    move-result-object p3

    .line 28
    filled-new-array {p0, p3}, [Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    invoke-virtual {p1, p2, p0}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    return-object p0

    .line 40
    :cond_0
    sget p2, Lcom/dsh/mobile/R$string;->notify_group_summary_pending:I

    .line 41
    .line 42
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    filled-new-array {p0}, [Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    invoke-virtual {p1, p2, p0}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    return-object p0

    .line 58
    :cond_1
    if-lez p3, :cond_2

    .line 59
    .line 60
    sget p0, Lcom/dsh/mobile/R$string;->notify_group_summary_done:I

    .line 61
    .line 62
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 63
    .line 64
    .line 65
    move-result-object p2

    .line 66
    filled-new-array {p2}, [Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object p2

    .line 70
    invoke-virtual {p1, p0, p2}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object p0

    .line 74
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 75
    .line 76
    .line 77
    return-object p0

    .line 78
    :cond_2
    sget p0, Lcom/dsh/mobile/R$string;->notify_group_summary:I

    .line 79
    .line 80
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 81
    .line 82
    .line 83
    move-result-object p2

    .line 84
    filled-new-array {p2}, [Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move-result-object p2

    .line 88
    invoke-virtual {p1, p0, p2}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 93
    .line 94
    .line 95
    return-object p0

    .line 96
    :cond_3
    sget p0, Lcom/dsh/mobile/R$string;->notify_group_summary:I

    .line 97
    .line 98
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 99
    .line 100
    .line 101
    move-result-object p2

    .line 102
    filled-new-array {p2}, [Ljava/lang/Object;

    .line 103
    .line 104
    .line 105
    move-result-object p2

    .line 106
    invoke-virtual {p1, p0, p2}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object p0

    .line 110
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 111
    .line 112
    .line 113
    return-object p0
.end method

.method public static synthetic h(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->appendOutboxEntry$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic i(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->clearTaskNotifications$lambda$0$0(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final iconPng(Landroid/content/Context;II)Ljava/lang/String;
    .locals 1

    .line 1
    const/4 p0, 0x0

    .line 2
    :try_start_0
    invoke-virtual {p1, p2}, Landroid/content/Context;->getDrawable(I)Landroid/graphics/drawable/Drawable;

    .line 3
    .line 4
    .line 5
    move-result-object p1

    .line 6
    if-nez p1, :cond_0

    .line 7
    .line 8
    return-object p0

    .line 9
    :cond_0
    sget-object p2, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 10
    .line 11
    invoke-static {p3, p3, p2}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 12
    .line 13
    .line 14
    move-result-object p2

    .line 15
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    const/4 v0, 0x0

    .line 19
    invoke-virtual {p1, v0, v0, p3, p3}, Landroid/graphics/drawable/Drawable;->setBounds(IIII)V

    .line 20
    .line 21
    .line 22
    new-instance p3, Landroid/graphics/Canvas;

    .line 23
    .line 24
    invoke-direct {p3, p2}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {p1, p3}, Landroid/graphics/drawable/Drawable;->draw(Landroid/graphics/Canvas;)V

    .line 28
    .line 29
    .line 30
    new-instance p1, Ljava/io/ByteArrayOutputStream;

    .line 31
    .line 32
    invoke-direct {p1}, Ljava/io/ByteArrayOutputStream;-><init>()V

    .line 33
    .line 34
    .line 35
    sget-object p3, Landroid/graphics/Bitmap$CompressFormat;->PNG:Landroid/graphics/Bitmap$CompressFormat;

    .line 36
    .line 37
    const/16 v0, 0x64

    .line 38
    .line 39
    invoke-virtual {p2, p3, v0, p1}, Landroid/graphics/Bitmap;->compress(Landroid/graphics/Bitmap$CompressFormat;ILjava/io/OutputStream;)Z

    .line 40
    .line 41
    .line 42
    invoke-virtual {p1}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    const/4 p2, 0x2

    .line 47
    invoke-static {p1, p2}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 51
    :catchall_0
    return-object p0
.end method

.method private final isChannelSilenced(Landroid/content/Context;Ljava/lang/String;)Z
    .locals 1

    .line 1
    :try_start_0
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v0, 0x1a

    .line 4
    .line 5
    if-lt p0, v0, :cond_1

    .line 6
    .line 7
    const-string p0, "notification"

    .line 8
    .line 9
    invoke-virtual {p1, p0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    check-cast p0, Landroid/app/NotificationManager;

    .line 17
    .line 18
    invoke-static {p0, p2}, Lta2;->f(Landroid/app/NotificationManager;Ljava/lang/String;)Landroid/app/NotificationChannel;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    if-eqz p0, :cond_1

    .line 23
    .line 24
    invoke-static {p0}, Lta2;->y(Landroid/app/NotificationChannel;)I

    .line 25
    .line 26
    .line 27
    move-result p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 28
    const/4 p1, 0x1

    .line 29
    if-eqz p0, :cond_0

    .line 30
    .line 31
    if-ne p0, p1, :cond_1

    .line 32
    .line 33
    :cond_0
    return p1

    .line 34
    :catch_0
    :cond_1
    const/4 p0, 0x0

    .line 35
    return p0
.end method

.method private final isKeyguardLocked(Landroid/content/Context;)Z
    .locals 1

    .line 1
    const/4 p0, 0x0

    .line 2
    :try_start_0
    const-string v0, "keyguard"

    .line 3
    .line 4
    invoke-virtual {p1, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    instance-of v0, p1, Landroid/app/KeyguardManager;

    .line 9
    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    check-cast p1, Landroid/app/KeyguardManager;

    .line 13
    .line 14
    goto :goto_0

    .line 15
    :cond_0
    const/4 p1, 0x0

    .line 16
    :goto_0
    if-eqz p1, :cond_1

    .line 17
    .line 18
    invoke-virtual {p1}, Landroid/app/KeyguardManager;->isKeyguardLocked()Z

    .line 19
    .line 20
    .line 21
    move-result p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 22
    const/4 v0, 0x1

    .line 23
    if-ne p1, v0, :cond_1

    .line 24
    .line 25
    return v0

    .line 26
    :catchall_0
    :cond_1
    return p0
.end method

.method private final islandStatusWord(Landroid/content/Context;II)Ljava/lang/String;
    .locals 0

    .line 1
    if-lez p3, :cond_0

    .line 2
    .line 3
    sget p0, Lcom/dsh/mobile/R$string;->island_status_pending:I

    .line 4
    .line 5
    invoke-virtual {p1, p0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    return-object p0

    .line 13
    :cond_0
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->failedRecently()Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-eqz p0, :cond_1

    .line 18
    .line 19
    sget p0, Lcom/dsh/mobile/R$string;->island_status_failed:I

    .line 20
    .line 21
    invoke-virtual {p1, p0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    return-object p0

    .line 29
    :cond_1
    if-lez p2, :cond_2

    .line 30
    .line 31
    sget p0, Lcom/dsh/mobile/R$string;->island_status_running:I

    .line 32
    .line 33
    invoke-virtual {p1, p0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    return-object p0

    .line 41
    :cond_2
    sget p0, Lcom/dsh/mobile/R$string;->island_status_idle:I

    .line 42
    .line 43
    invoke-virtual {p1, p0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 48
    .line 49
    .line 50
    return-object p0
.end method

.method public static synthetic j(Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$lambda$8(Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic k(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->settleOutboxLease$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final keepaliveChannelId(Landroid/content/Context;)Ljava/lang/String;
    .locals 2

    .line 1
    const/4 v0, 0x3

    .line 2
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelSuffix(Landroid/content/Context;)Ljava/lang/String;

    .line 3
    .line 4
    .line 5
    move-result-object p1

    .line 6
    const-string v1, "dsh_task_keepalive"

    .line 7
    .line 8
    invoke-direct {p0, v1, v0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method

.method public static synthetic l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions$lambda$13(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final launchIntent(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)Landroid/app/PendingIntent;
    .locals 2

    .line 1
    invoke-virtual {p1}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p1}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-virtual {v0, v1}, Landroid/content/pm/PackageManager;->getLaunchIntentForPackage(Ljava/lang/String;)Landroid/content/Intent;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    const/4 p0, 0x0

    .line 16
    return-object p0

    .line 17
    :cond_0
    if-eqz p2, :cond_1

    .line 18
    .line 19
    invoke-static {p2}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-nez v1, :cond_1

    .line 24
    .line 25
    const-string v1, "com.dsh.mobile.extra.SESSION_ID"

    .line 26
    .line 27
    invoke-virtual {v0, v1, p2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 28
    .line 29
    .line 30
    :cond_1
    if-eqz p3, :cond_2

    .line 31
    .line 32
    invoke-static {p3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    if-nez v1, :cond_2

    .line 37
    .line 38
    const-string v1, "com.dsh.mobile.extra.DEVICE_ID"

    .line 39
    .line 40
    invoke-virtual {v0, v1, p3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 41
    .line 42
    .line 43
    :cond_2
    const/high16 v1, 0xc000000

    .line 44
    .line 45
    invoke-direct {p0, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notificationId(Ljava/lang/String;Ljava/lang/String;)I

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    invoke-static {p1, p0, v0, v1}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    return-object p0
.end method

.method private final liveBodyMultiline(Ljava/lang/String;Ljava/util/List;)Ljava/lang/String;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;)",
            "Ljava/lang/String;"
        }
    .end annotation

    .line 1
    new-instance p0, Ljava/util/ArrayList;

    .line 2
    .line 3
    const/16 v0, 0xa

    .line 4
    .line 5
    invoke-static {p2, v0}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-direct {p0, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 10
    .line 11
    .line 12
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 13
    .line 14
    .line 15
    move-result-object p2

    .line 16
    :goto_0
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    check-cast v0, Ljava/lang/String;

    .line 27
    .line 28
    invoke-static {v0}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    invoke-virtual {p0, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_0
    new-instance p2, Ljava/util/ArrayList;

    .line 41
    .line 42
    invoke-direct {p2}, Ljava/util/ArrayList;-><init>()V

    .line 43
    .line 44
    .line 45
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    const/4 v1, 0x0

    .line 50
    :cond_1
    :goto_1
    if-ge v1, v0, :cond_2

    .line 51
    .line 52
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object v2

    .line 56
    add-int/lit8 v1, v1, 0x1

    .line 57
    .line 58
    move-object v3, v2

    .line 59
    check-cast v3, Ljava/lang/String;

    .line 60
    .line 61
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 62
    .line 63
    .line 64
    move-result v3

    .line 65
    if-lez v3, :cond_1

    .line 66
    .line 67
    invoke-virtual {p2, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 68
    .line 69
    .line 70
    goto :goto_1

    .line 71
    :cond_2
    invoke-static {p2}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    invoke-static {p0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    const/4 p2, 0x5

    .line 80
    invoke-static {p2, p0}, Lp20;->S(ILjava/util/List;)Ljava/util/List;

    .line 81
    .line 82
    .line 83
    move-result-object v0

    .line 84
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 85
    .line 86
    .line 87
    move-result p0

    .line 88
    if-eqz p0, :cond_3

    .line 89
    .line 90
    return-object p1

    .line 91
    :cond_3
    const/4 v4, 0x0

    .line 92
    const/16 v5, 0x3e

    .line 93
    .line 94
    const-string v1, " \u00b7 "

    .line 95
    .line 96
    const/4 v2, 0x0

    .line 97
    const/4 v3, 0x0

    .line 98
    invoke-static/range {v0 .. v5}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    const-string p2, "\n"

    .line 103
    .line 104
    invoke-static {p1, p2, p0}, Lo50;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object p0

    .line 108
    return-object p0
.end method

.method private final liveBodyText(Landroid/content/Context;IILjava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 3

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->overviewText(Landroid/content/Context;II)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveTextMode$cp()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    const v2, -0x5069748f

    .line 14
    .line 15
    .line 16
    if-eq v1, v2, :cond_3

    .line 17
    .line 18
    const p0, -0x28af7669

    .line 19
    .line 20
    .line 21
    if-eq v1, p0, :cond_1

    .line 22
    .line 23
    const p0, 0x5c6f15bf

    .line 24
    .line 25
    .line 26
    if-ne v1, p0, :cond_4

    .line 27
    .line 28
    const-string p0, "running"

    .line 29
    .line 30
    invoke-virtual {v0, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    if-eqz p0, :cond_4

    .line 35
    .line 36
    invoke-interface {p4}, Ljava/lang/CharSequence;->length()I

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    if-nez p0, :cond_0

    .line 41
    .line 42
    return-object p1

    .line 43
    :cond_0
    return-object p4

    .line 44
    :cond_1
    const-string p0, "pending"

    .line 45
    .line 46
    invoke-virtual {v0, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result p0

    .line 50
    if-eqz p0, :cond_4

    .line 51
    .line 52
    invoke-interface {p5}, Ljava/lang/CharSequence;->length()I

    .line 53
    .line 54
    .line 55
    move-result p0

    .line 56
    if-nez p0, :cond_2

    .line 57
    .line 58
    return-object p1

    .line 59
    :cond_2
    return-object p5

    .line 60
    :cond_3
    const-string p4, "custom"

    .line 61
    .line 62
    invoke-virtual {v0, p4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    move-result p4

    .line 66
    if-nez p4, :cond_5

    .line 67
    .line 68
    :cond_4
    return-object p1

    .line 69
    :cond_5
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveTextTemplate$cp()Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object p4

    .line 73
    invoke-direct {p0, p4, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->fillCounts(Ljava/lang/String;II)Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 78
    .line 79
    .line 80
    move-result p2

    .line 81
    if-nez p2, :cond_6

    .line 82
    .line 83
    return-object p1

    .line 84
    :cond_6
    return-object p0
.end method

.method private final liveChannelId(Landroid/content/Context;)Ljava/lang/String;
    .locals 2

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelSuffix(Landroid/content/Context;)Ljava/lang/String;

    .line 3
    .line 4
    .line 5
    move-result-object p1

    .line 6
    const-string v1, "dsh_task_live"

    .line 7
    .line 8
    invoke-direct {p0, v1, v0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method

.method private final liveLargeIcon()Landroid/graphics/Bitmap;
    .locals 12

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveLargeIconCache$cp()Landroid/graphics/Bitmap;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveLogoPath$cp()Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    const/4 v1, 0x0

    .line 17
    if-nez v0, :cond_1

    .line 18
    .line 19
    return-object v1

    .line 20
    :cond_1
    :try_start_0
    invoke-static {p0}, Landroid/graphics/BitmapFactory;->decodeFile(Ljava/lang/String;)Landroid/graphics/Bitmap;

    .line 21
    .line 22
    .line 23
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 24
    goto :goto_0

    .line 25
    :catchall_0
    move-object p0, v1

    .line 26
    :goto_0
    if-nez p0, :cond_2

    .line 27
    .line 28
    return-object v1

    .line 29
    :cond_2
    :try_start_1
    sget-object v0, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 30
    .line 31
    const/16 v2, 0x90

    .line 32
    .line 33
    invoke-static {v2, v2, v0}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    new-instance v3, Landroid/graphics/Canvas;

    .line 41
    .line 42
    invoke-direct {v3, v0}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 43
    .line 44
    .line 45
    new-instance v4, Landroid/graphics/Paint;

    .line 46
    .line 47
    const/4 v5, 0x1

    .line 48
    invoke-direct {v4, v5}, Landroid/graphics/Paint;-><init>(I)V

    .line 49
    .line 50
    .line 51
    new-instance v6, Landroid/graphics/Path;

    .line 52
    .line 53
    invoke-direct {v6}, Landroid/graphics/Path;-><init>()V

    .line 54
    .line 55
    .line 56
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveLogoShape$cp()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v5

    .line 60
    const-string v7, "circle"

    .line 61
    .line 62
    invoke-static {v5, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    move-result v7

    .line 66
    if-eqz v7, :cond_3

    .line 67
    .line 68
    sget-object v5, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 69
    .line 70
    const/high16 v7, 0x42900000    # 72.0f

    .line 71
    .line 72
    invoke-virtual {v6, v7, v7, v7, v5}, Landroid/graphics/Path;->addCircle(FFFLandroid/graphics/Path$Direction;)V

    .line 73
    .line 74
    .line 75
    goto :goto_2

    .line 76
    :cond_3
    const-string v7, "square"

    .line 77
    .line 78
    invoke-static {v5, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 79
    .line 80
    .line 81
    move-result v5

    .line 82
    const/high16 v9, 0x43100000    # 144.0f

    .line 83
    .line 84
    if-eqz v5, :cond_4

    .line 85
    .line 86
    sget-object v11, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 87
    .line 88
    const/4 v7, 0x0

    .line 89
    const/4 v8, 0x0

    .line 90
    move v10, v9

    .line 91
    invoke-virtual/range {v6 .. v11}, Landroid/graphics/Path;->addRect(FFFFLandroid/graphics/Path$Direction;)V

    .line 92
    .line 93
    .line 94
    goto :goto_2

    .line 95
    :cond_4
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveLogoRadius$cp()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v5

    .line 99
    const-string v7, "sm"

    .line 100
    .line 101
    invoke-static {v5, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 102
    .line 103
    .line 104
    move-result v7

    .line 105
    if-eqz v7, :cond_5

    .line 106
    .line 107
    const v5, 0x3dcccccd    # 0.1f

    .line 108
    .line 109
    .line 110
    goto :goto_1

    .line 111
    :cond_5
    const-string v7, "lg"

    .line 112
    .line 113
    invoke-static {v5, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 114
    .line 115
    .line 116
    move-result v5

    .line 117
    if-eqz v5, :cond_6

    .line 118
    .line 119
    const v5, 0x3e75c28f    # 0.24f

    .line 120
    .line 121
    .line 122
    goto :goto_1

    .line 123
    :cond_6
    const v5, 0x3e23d70a    # 0.16f

    .line 124
    .line 125
    .line 126
    :goto_1
    mul-float/2addr v5, v9

    .line 127
    new-instance v7, Landroid/graphics/RectF;

    .line 128
    .line 129
    const/4 v8, 0x0

    .line 130
    invoke-direct {v7, v8, v8, v9, v9}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 131
    .line 132
    .line 133
    sget-object v8, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 134
    .line 135
    invoke-virtual {v6, v7, v5, v5, v8}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Path$Direction;)V

    .line 136
    .line 137
    .line 138
    :goto_2
    invoke-virtual {v3, v6}, Landroid/graphics/Canvas;->clipPath(Landroid/graphics/Path;)Z

    .line 139
    .line 140
    .line 141
    new-instance v5, Landroid/graphics/Rect;

    .line 142
    .line 143
    const/4 v6, 0x0

    .line 144
    invoke-direct {v5, v6, v6, v2, v2}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 145
    .line 146
    .line 147
    invoke-virtual {v3, p0, v1, v5, v4}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;Landroid/graphics/Rect;Landroid/graphics/Rect;Landroid/graphics/Paint;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 148
    .line 149
    .line 150
    move-object p0, v0

    .line 151
    :catchall_1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveLargeIconCache$cp(Landroid/graphics/Bitmap;)V

    .line 152
    .line 153
    .line 154
    return-object p0
.end method

.method private final localeOf(Ljava/lang/String;)Ljava/util/Locale;
    .locals 0

    .line 1
    const-string p0, "zh-Hans"

    .line 2
    .line 3
    invoke-static {p1, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    sget-object p0, Ljava/util/Locale;->SIMPLIFIED_CHINESE:Ljava/util/Locale;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    return-object p0

    .line 15
    :cond_0
    const-string p0, "zh-Hant"

    .line 16
    .line 17
    invoke-static {p1, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    if-eqz p0, :cond_1

    .line 22
    .line 23
    sget-object p0, Ljava/util/Locale;->TRADITIONAL_CHINESE:Ljava/util/Locale;

    .line 24
    .line 25
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    return-object p0

    .line 29
    :cond_1
    if-nez p1, :cond_2

    .line 30
    .line 31
    invoke-static {}, Ljava/util/Locale;->getDefault()Ljava/util/Locale;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    return-object p0

    .line 39
    :cond_2
    invoke-static {p1}, Ljava/util/Locale;->forLanguageTag(Ljava/lang/String;)Ljava/util/Locale;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    return-object p0
.end method

.method private final normalizeLanguage(Ljava/lang/String;)Ljava/lang/String;
    .locals 2

    .line 1
    const/4 p0, 0x0

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    invoke-static {p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    if-eqz p1, :cond_0

    .line 13
    .line 14
    const/16 v0, 0x5f

    .line 15
    .line 16
    const/16 v1, 0x2d

    .line 17
    .line 18
    invoke-virtual {p1, v0, v1}, Ljava/lang/String;->replace(CC)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    sget-object v0, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 26
    .line 27
    invoke-virtual {p1, v0}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_0
    move-object p1, p0

    .line 36
    :goto_0
    if-eqz p1, :cond_9

    .line 37
    .line 38
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    const/16 v1, 0xc81

    .line 43
    .line 44
    if-eq v0, v1, :cond_8

    .line 45
    .line 46
    const/16 v1, 0xca9

    .line 47
    .line 48
    if-eq v0, v1, :cond_7

    .line 49
    .line 50
    const/16 v1, 0xcae

    .line 51
    .line 52
    if-eq v0, v1, :cond_6

    .line 53
    .line 54
    const/16 v1, 0xccc

    .line 55
    .line 56
    if-eq v0, v1, :cond_5

    .line 57
    .line 58
    const/16 v1, 0xd37

    .line 59
    .line 60
    if-eq v0, v1, :cond_4

    .line 61
    .line 62
    const/16 v1, 0xd64

    .line 63
    .line 64
    if-eq v0, v1, :cond_3

    .line 65
    .line 66
    const/16 v1, 0xe04

    .line 67
    .line 68
    if-eq v0, v1, :cond_2

    .line 69
    .line 70
    const/16 v1, 0xe43

    .line 71
    .line 72
    if-eq v0, v1, :cond_1

    .line 73
    .line 74
    packed-switch v0, :pswitch_data_0

    .line 75
    .line 76
    .line 77
    goto :goto_1

    .line 78
    :pswitch_0
    const-string v0, "zh-hant"

    .line 79
    .line 80
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 81
    .line 82
    .line 83
    move-result p1

    .line 84
    if-eqz p1, :cond_9

    .line 85
    .line 86
    const-string p0, "zh-Hant"

    .line 87
    .line 88
    return-object p0

    .line 89
    :pswitch_1
    const-string v0, "zh-hans"

    .line 90
    .line 91
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 92
    .line 93
    .line 94
    move-result p1

    .line 95
    if-eqz p1, :cond_9

    .line 96
    .line 97
    const-string p0, "zh-Hans"

    .line 98
    .line 99
    return-object p0

    .line 100
    :cond_1
    const-string v0, "ru"

    .line 101
    .line 102
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 103
    .line 104
    .line 105
    move-result p1

    .line 106
    if-eqz p1, :cond_9

    .line 107
    .line 108
    return-object v0

    .line 109
    :cond_2
    const-string v0, "pt"

    .line 110
    .line 111
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 112
    .line 113
    .line 114
    move-result p1

    .line 115
    if-eqz p1, :cond_9

    .line 116
    .line 117
    return-object v0

    .line 118
    :cond_3
    const-string v0, "ko"

    .line 119
    .line 120
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 121
    .line 122
    .line 123
    move-result p1

    .line 124
    if-eqz p1, :cond_9

    .line 125
    .line 126
    return-object v0

    .line 127
    :cond_4
    const-string v0, "ja"

    .line 128
    .line 129
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 130
    .line 131
    .line 132
    move-result p1

    .line 133
    if-eqz p1, :cond_9

    .line 134
    .line 135
    return-object v0

    .line 136
    :cond_5
    const-string v0, "fr"

    .line 137
    .line 138
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 139
    .line 140
    .line 141
    move-result p1

    .line 142
    if-eqz p1, :cond_9

    .line 143
    .line 144
    return-object v0

    .line 145
    :cond_6
    const-string v0, "es"

    .line 146
    .line 147
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result p1

    .line 151
    if-eqz p1, :cond_9

    .line 152
    .line 153
    return-object v0

    .line 154
    :cond_7
    const-string v0, "en"

    .line 155
    .line 156
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 157
    .line 158
    .line 159
    move-result p1

    .line 160
    if-eqz p1, :cond_9

    .line 161
    .line 162
    return-object v0

    .line 163
    :cond_8
    const-string v0, "de"

    .line 164
    .line 165
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 166
    .line 167
    .line 168
    move-result p1

    .line 169
    if-eqz p1, :cond_9

    .line 170
    .line 171
    return-object v0

    .line 172
    :cond_9
    :goto_1
    return-object p0

    .line 173
    :pswitch_data_0
    .packed-switch -0x1624e043
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method private final notificationId(Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;)I
    .locals 3

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getKind()Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService$Companion$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    aget v1, v1, v2

    .line 12
    .line 13
    const/4 v2, 0x1

    .line 14
    if-eq v1, v2, :cond_2

    .line 15
    .line 16
    const/4 v2, 0x2

    .line 17
    if-eq v1, v2, :cond_1

    .line 18
    .line 19
    const/4 v2, 0x3

    .line 20
    if-ne v1, v2, :cond_0

    .line 21
    .line 22
    const-string v0, "pending"

    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    invoke-static {v0}, Loy3;->c(Ljava/lang/Object;)V

    .line 26
    .line 27
    .line 28
    const/4 p0, 0x0

    .line 29
    throw p0

    .line 30
    :cond_1
    const-string v0, "failed"

    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_2
    const-string v0, "completed"

    .line 34
    .line 35
    :goto_0
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getScope()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p1

    .line 43
    new-instance v2, Ljava/lang/StringBuilder;

    .line 44
    .line 45
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 46
    .line 47
    .line 48
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    const-string v1, ":"

    .line 52
    .line 53
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object p1

    .line 69
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notificationSlot(Ljava/lang/String;)I

    .line 70
    .line 71
    .line 72
    move-result p0

    .line 73
    return p0
.end method

.method private final notificationId(Ljava/lang/String;Ljava/lang/String;)I
    .locals 1

    if-nez p2, :cond_0

    .line 74
    const-string p2, ""

    :cond_0
    const-string v0, ":"

    .line 75
    invoke-static {p2, v0, p1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    .line 76
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notificationSlot(Ljava/lang/String;)I

    move-result p0

    return p0
.end method

.method private final notificationSlot(Ljava/lang/String;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const p1, 0xffffff

    .line 6
    .line 7
    .line 8
    and-int/2addr p0, p1

    .line 9
    const/high16 p1, 0x4b20000

    .line 10
    .line 11
    add-int/2addr p0, p1

    .line 12
    return p0
.end method

.method private final notifyEvent(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;)Z
    .locals 11

    .line 1
    const-string v0, "\u53d1\u9001\u901a\u77e5 \u7c7b\u578b="

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    :try_start_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->ensureChannels(Landroid/content/Context;)V

    .line 5
    .line 6
    .line 7
    const-string v2, "notification"

    .line 8
    .line 9
    invoke-virtual {p1, v2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    check-cast v2, Landroid/app/NotificationManager;

    .line 17
    .line 18
    invoke-virtual {v2}, Landroid/app/NotificationManager;->areNotificationsEnabled()Z

    .line 19
    .line 20
    .line 21
    move-result v3

    .line 22
    if-nez v3, :cond_0

    .line 23
    .line 24
    const-string p0, "\u901a\u77e5\uff1a\u6574\u4e2a App \u7684\u901a\u77e5\u88ab\u5173\uff0c\u8df3\u8fc7"

    .line 25
    .line 26
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    goto/16 :goto_7

    .line 30
    .line 31
    :cond_0
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 32
    .line 33
    .line 34
    move-result-object v8

    .line 35
    invoke-virtual {p2, p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->channelId(Landroid/content/Context;)Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v9

    .line 39
    sget v3, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 40
    .line 41
    const/16 v4, 0x1a

    .line 42
    .line 43
    if-lt v3, v4, :cond_1

    .line 44
    .line 45
    invoke-static {}, Lo50;->t()V

    .line 46
    .line 47
    .line 48
    invoke-static {p1, v9}, Lta2;->d(Landroid/content/Context;Ljava/lang/String;)Landroid/app/Notification$Builder;

    .line 49
    .line 50
    .line 51
    move-result-object v5

    .line 52
    goto :goto_0

    .line 53
    :cond_1
    new-instance v5, Landroid/app/Notification$Builder;

    .line 54
    .line 55
    invoke-direct {v5, p1}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;)V

    .line 56
    .line 57
    .line 58
    :goto_0
    move-object v7, v5

    .line 59
    if-ge v3, v4, :cond_2

    .line 60
    .line 61
    sget-object v3, Landroid/provider/Settings$System;->DEFAULT_NOTIFICATION_URI:Landroid/net/Uri;

    .line 62
    .line 63
    invoke-virtual {v7, v3}, Landroid/app/Notification$Builder;->setSound(Landroid/net/Uri;)Landroid/app/Notification$Builder;

    .line 64
    .line 65
    .line 66
    :cond_2
    invoke-virtual {p2, v8}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->headline(Landroid/content/Context;)Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object v3

    .line 70
    invoke-virtual {v7, v3}, Landroid/app/Notification$Builder;->setContentTitle(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 71
    .line 72
    .line 73
    move-result-object v3

    .line 74
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->isKeyguardLocked(Landroid/content/Context;)Z

    .line 75
    .line 76
    .line 77
    move-result v4

    .line 78
    if-eqz v4, :cond_3

    .line 79
    .line 80
    const-string v4, ""

    .line 81
    .line 82
    goto :goto_1

    .line 83
    :cond_3
    invoke-virtual {p2, v8}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->body(Landroid/content/Context;)Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object v4

    .line 87
    :goto_1
    invoke-virtual {v3, v4}, Landroid/app/Notification$Builder;->setContentText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 88
    .line 89
    .line 90
    move-result-object v3

    .line 91
    sget v4, Lcom/dsh/mobile/R$drawable;->ic_stat_task:I

    .line 92
    .line 93
    invoke-virtual {v3, v4}, Landroid/app/Notification$Builder;->setSmallIcon(I)Landroid/app/Notification$Builder;

    .line 94
    .line 95
    .line 96
    move-result-object v3

    .line 97
    const/4 v10, 0x1

    .line 98
    invoke-virtual {v3, v10}, Landroid/app/Notification$Builder;->setAutoCancel(Z)Landroid/app/Notification$Builder;

    .line 99
    .line 100
    .line 101
    move-result-object v3

    .line 102
    # Each monitor event is a new alert, even when it reuses the session id.
    # PRIORITY_HIGH also enables heads-up eligibility before Android 8.
    invoke-virtual {v3, v10}, Landroid/app/Notification$Builder;->setPriority(I)Landroid/app/Notification$Builder;

    .line 103
    .line 104
    .line 105
    move-result-object v3

    .line 106
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getScope()Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object v4

    .line 110
    invoke-direct {p0, v4}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->groupKey(Ljava/lang/String;)Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object v4

    .line 114
    invoke-virtual {v3, v4}, Landroid/app/Notification$Builder;->setGroup(Ljava/lang/String;)Landroid/app/Notification$Builder;

    .line 115
    .line 116
    .line 117
    move-result-object v3

    .line 118
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object v4

    .line 122
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getDeviceId()Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object v5

    .line 126
    invoke-direct {p0, p1, v4, v5}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->launchIntent(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)Landroid/app/PendingIntent;

    .line 127
    .line 128
    .line 129
    move-result-object v4

    .line 130
    invoke-virtual {v3, v4}, Landroid/app/Notification$Builder;->setContentIntent(Landroid/app/PendingIntent;)Landroid/app/Notification$Builder;

    .line 131
    .line 132
    .line 133
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getKind()Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 134
    .line 135
    .line 136
    move-result-object v3

    .line 137
    sget-object v4, Lcom/dsh/mobile/TaskKeepAliveService$EventKind;->PENDING:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 138
    .line 139
    if-ne v3, v4, :cond_5

    .line 140
    .line 141
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 142
    .line 143
    .line 144
    move-result-object v3

    .line 145
    if-eqz v3, :cond_4

    .line 146
    .line 147
    invoke-static {v3}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getPendingCards$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/Map;

    .line 148
    .line 149
    .line 150
    move-result-object v3

    .line 151
    if-eqz v3, :cond_4

    .line 152
    .line 153
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getScope()Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object v4

    .line 157
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 158
    .line 159
    .line 160
    move-result-object v5

    .line 161
    new-instance v6, Ljava/lang/StringBuilder;

    .line 162
    .line 163
    invoke-direct {v6}, Ljava/lang/StringBuilder;-><init>()V

    .line 164
    .line 165
    .line 166
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 167
    .line 168
    .line 169
    const-string v4, ":"

    .line 170
    .line 171
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 172
    .line 173
    .line 174
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 175
    .line 176
    .line 177
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 178
    .line 179
    .line 180
    move-result-object v4

    .line 181
    invoke-interface {v3, v4}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 182
    .line 183
    .line 184
    move-result-object v3

    .line 185
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;

    .line 186
    .line 187
    if-eqz v3, :cond_4

    .line 188
    .line 189
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;->getFrame()Ljava/lang/String;

    .line 190
    .line 191
    .line 192
    move-result-object v3

    .line 193
    :goto_2
    move-object v4, p1

    .line 194
    move-object v5, p2

    .line 195
    move-object v6, v3

    .line 196
    move-object v3, p0

    .line 197
    goto :goto_3

    .line 198
    :cond_4
    const/4 v3, 0x0

    .line 199
    goto :goto_2

    .line 200
    :goto_3
    invoke-direct/range {v3 .. v8}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->addPendingActions(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;Ljava/lang/String;Landroid/app/Notification$Builder;Landroid/content/Context;)V

    .line 201
    .line 202
    .line 203
    goto :goto_4

    .line 204
    :cond_5
    move-object v3, p0

    .line 205
    move-object v4, p1

    .line 206
    move-object v5, p2

    .line 207
    :goto_4
    invoke-direct {v3, v5}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notificationId(Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;)I

    .line 208
    .line 209
    .line 210
    move-result p0

    .line 211
    invoke-virtual {v5}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getKind()Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 212
    .line 213
    .line 214
    move-result-object p1

    .line 215
    invoke-virtual {v2}, Landroid/app/NotificationManager;->areNotificationsEnabled()Z

    .line 216
    .line 217
    .line 218
    move-result p2

    .line 219
    new-instance v6, Ljava/lang/StringBuilder;

    .line 220
    .line 221
    invoke-direct {v6, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 222
    .line 223
    .line 224
    invoke-virtual {v6, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 225
    .line 226
    .line 227
    const-string p1, " id="

    .line 228
    .line 229
    invoke-virtual {v6, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 230
    .line 231
    .line 232
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 233
    .line 234
    .line 235
    const-string p1, " \u6e20\u9053="

    .line 236
    .line 237
    invoke-virtual {v6, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 238
    .line 239
    .line 240
    invoke-virtual {v6, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 241
    .line 242
    .line 243
    const-string p1, " \u901a\u77e5\u5f00\u5173="

    .line 244
    .line 245
    invoke-virtual {v6, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 246
    .line 247
    .line 248
    invoke-virtual {v6, p2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 249
    .line 250
    .line 251
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 252
    .line 253
    .line 254
    move-result-object p1

    .line 255
    invoke-static {p1}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 256
    .line 257
    .line 258
    :try_start_1
    invoke-virtual {v2}, Landroid/app/NotificationManager;->getActiveNotifications()[Landroid/service/notification/StatusBarNotification;

    .line 259
    .line 260
    .line 261
    move-result-object p1

    .line 262
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 263
    .line 264
    .line 265
    array-length p2, p1

    .line 266
    move v0, v1

    .line 267
    :goto_5
    if-ge v0, p2, :cond_7

    .line 268
    .line 269
    aget-object v6, p1, v0

    .line 270
    .line 271
    invoke-virtual {v6}, Landroid/service/notification/StatusBarNotification;->getId()I

    .line 272
    .line 273
    .line 274
    move-result v6

    .line 275
    if-ne v6, p0, :cond_6

    .line 276
    .line 277
    invoke-virtual {v2, p0}, Landroid/app/NotificationManager;->cancel(I)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 278
    .line 279
    .line 280
    goto :goto_6

    .line 281
    :cond_6
    add-int/lit8 v0, v0, 0x1

    .line 282
    .line 283
    goto :goto_5

    .line 284
    :catch_0
    :cond_7
    :goto_6
    :try_start_2
    invoke-virtual {v7}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    .line 285
    .line 286
    .line 287
    move-result-object p1

    .line 288
    invoke-virtual {v2, p0, p1}, Landroid/app/NotificationManager;->notify(ILandroid/app/Notification;)V

    .line 289
    .line 290
    .line 291
    invoke-virtual {v5}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getScope()Ljava/lang/String;

    .line 292
    .line 293
    .line 294
    move-result-object p1

    .line 295
    invoke-direct {v3, v4, v2, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->postGroupSummary(Landroid/content/Context;Landroid/app/NotificationManager;Ljava/lang/String;)V

    .line 296
    .line 297
    .line 298
    new-instance p1, Landroid/os/Handler;

    .line 299
    .line 300
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 301
    .line 302
    .line 303
    move-result-object p2

    .line 304
    invoke-direct {p1, p2}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 305
    .line 306
    .line 307
    new-instance p2, Lk6;

    .line 308
    .line 309
    const/16 v0, 0xc

    .line 310
    .line 311
    invoke-direct {p2, v2, p0, v0}, Lk6;-><init>(Ljava/lang/Object;IB)V

    .line 312
    .line 313
    .line 314
    const-wide/16 v2, 0x258

    .line 315
    .line 316
    invoke-virtual {p1, p2, v2, v3}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 317
    .line 318
    .line 319
    move v1, v10

    .line 320
    goto :goto_7

    .line 321
    :catchall_0
    move-exception v0

    .line 322
    move-object p0, v0

    .line 323
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 324
    .line 325
    .line 326
    move-result-object p0

    .line 327
    const-string p1, "notify failed: "

    .line 328
    .line 329
    const-string p2, "DSH-TaskMonitor"

    .line 330
    .line 331
    invoke-static {p1, p0, p2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 332
    .line 333
    .line 334
    :goto_7
    return v1
.end method

.method private static final notifyEvent$lambda$1(Landroid/app/NotificationManager;I)V
    .locals 4

    .line 1
    :try_start_0
    invoke-virtual {p0}, Landroid/app/NotificationManager;->getActiveNotifications()[Landroid/service/notification/StatusBarNotification;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    array-length v0, p0

    .line 9
    const/4 v1, 0x0

    .line 10
    move v2, v1

    .line 11
    :goto_0
    if-ge v2, v0, :cond_1

    .line 12
    .line 13
    aget-object v3, p0, v2

    .line 14
    .line 15
    invoke-virtual {v3}, Landroid/service/notification/StatusBarNotification;->getId()I

    .line 16
    .line 17
    .line 18
    move-result v3

    .line 19
    if-ne v3, p1, :cond_0

    .line 20
    .line 21
    const/4 v1, 0x1

    .line 22
    goto :goto_1

    .line 23
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_1
    :goto_1
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 27
    .line 28
    .line 29
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 30
    goto :goto_2

    .line 31
    :catch_0
    const/4 p0, 0x0

    .line 32
    :goto_2
    new-instance v0, Ljava/lang/StringBuilder;

    .line 33
    .line 34
    const-string v1, "\u901a\u77e5\u843d\u5730 id="

    .line 35
    .line 36
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    const-string p1, " \u5728\u901a\u77e5\u680f="

    .line 43
    .line 44
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    return-void
.end method

.method private final overviewText(Landroid/content/Context;II)Ljava/lang/String;
    .locals 0

    .line 1
    if-lez p3, :cond_1

    .line 2
    .line 3
    if-lez p2, :cond_0

    .line 4
    .line 5
    sget p0, Lcom/dsh/mobile/R$string;->keepalive_text_running_pending:I

    .line 6
    .line 7
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object p3

    .line 11
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object p2

    .line 15
    filled-new-array {p3, p2}, [Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p2

    .line 19
    invoke-virtual {p1, p0, p2}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    return-object p0

    .line 27
    :cond_0
    sget p0, Lcom/dsh/mobile/R$string;->keepalive_text_pending:I

    .line 28
    .line 29
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 30
    .line 31
    .line 32
    move-result-object p2

    .line 33
    filled-new-array {p2}, [Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object p2

    .line 37
    invoke-virtual {p1, p0, p2}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    return-object p0

    .line 45
    :cond_1
    if-lez p2, :cond_2

    .line 46
    .line 47
    sget p0, Lcom/dsh/mobile/R$string;->keepalive_text_running:I

    .line 48
    .line 49
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 50
    .line 51
    .line 52
    move-result-object p2

    .line 53
    filled-new-array {p2}, [Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object p2

    .line 57
    invoke-virtual {p1, p0, p2}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 62
    .line 63
    .line 64
    return-object p0

    .line 65
    :cond_2
    sget p0, Lcom/dsh/mobile/R$string;->keepalive_text_idle:I

    .line 66
    .line 67
    invoke-virtual {p1, p0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 72
    .line 73
    .line 74
    return-object p0
.end method

.method private final parsePersistedEntries(Ljava/lang/String;)Ljava/util/List;
    .locals 34
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            ")",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;"
        }
    .end annotation

    .line 1
    const-string v0, "blocked"

    .line 2
    .line 3
    :try_start_0
    invoke-static/range {p1 .. p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 4
    .line 5
    .line 6
    move-result-object v2

    .line 7
    invoke-virtual {v2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    const-string v3, "["

    .line 12
    .line 13
    const/4 v4, 0x0

    .line 14
    invoke-static {v2, v3, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 15
    .line 16
    .line 17
    move-result v2
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 18
    sget-object v3, Lvk0;->W:Lvk0;

    .line 19
    .line 20
    if-nez v2, :cond_1

    .line 21
    .line 22
    :try_start_1
    new-instance v2, Lorg/json/JSONObject;

    .line 23
    .line 24
    move-object/from16 v5, p1

    .line 25
    .line 26
    invoke-direct {v2, v5}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    const-string v5, "outbox"

    .line 30
    .line 31
    invoke-virtual {v2, v5}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    if-eqz v2, :cond_0

    .line 36
    .line 37
    const-string v5, "entries"

    .line 38
    .line 39
    invoke-virtual {v2, v5}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    goto :goto_0

    .line 44
    :cond_0
    const/4 v2, 0x0

    .line 45
    :goto_0
    if-nez v2, :cond_2

    .line 46
    .line 47
    :cond_1
    return-object v3

    .line 48
    :cond_2
    new-instance v5, Ljava/util/ArrayList;

    .line 49
    .line 50
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 51
    .line 52
    .line 53
    invoke-virtual {v2}, Lorg/json/JSONArray;->length()I

    .line 54
    .line 55
    .line 56
    move-result v6

    .line 57
    move v7, v4

    .line 58
    :goto_1
    if-ge v7, v6, :cond_16

    .line 59
    .line 60
    invoke-virtual {v2, v7}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 61
    .line 62
    .line 63
    move-result-object v8

    .line 64
    if-eqz v8, :cond_3

    .line 65
    .line 66
    const-string v9, "id"

    .line 67
    .line 68
    invoke-virtual {v8, v9}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object v11

    .line 72
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 73
    .line 74
    .line 75
    invoke-virtual {v11}, Ljava/lang/String;->length()I

    .line 76
    .line 77
    .line 78
    move-result v9

    .line 79
    if-nez v9, :cond_4

    .line 80
    .line 81
    :cond_3
    move-object/from16 v32, v0

    .line 82
    .line 83
    move-object v0, v5

    .line 84
    goto/16 :goto_11

    .line 85
    .line 86
    :cond_4
    const-string v9, "modelSelection"

    .line 87
    .line 88
    invoke-virtual {v8, v9}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 89
    .line 90
    .line 91
    move-result-object v9

    .line 92
    const-string v10, "scope"

    .line 93
    .line 94
    invoke-virtual {v8, v10}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 95
    .line 96
    .line 97
    move-result-object v12

    .line 98
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 99
    .line 100
    .line 101
    const-string v10, "sessionId"

    .line 102
    .line 103
    invoke-virtual {v8, v10}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 104
    .line 105
    .line 106
    move-result-object v13

    .line 107
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 108
    .line 109
    .line 110
    const-string v10, "subagentParentId"

    .line 111
    .line 112
    invoke-virtual {v8, v10}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 113
    .line 114
    .line 115
    move-result-object v10

    .line 116
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 117
    .line 118
    .line 119
    invoke-virtual {v10}, Ljava/lang/String;->length()I

    .line 120
    .line 121
    .line 122
    move-result v14

    .line 123
    if-lez v14, :cond_5

    .line 124
    .line 125
    move-object v14, v10

    .line 126
    goto :goto_2

    .line 127
    :cond_5
    const/4 v14, 0x0

    .line 128
    :goto_2
    const-string v10, "text"

    .line 129
    .line 130
    invoke-virtual {v8, v10}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object v15

    .line 134
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 135
    .line 136
    .line 137
    const-string v10, "mode"

    .line 138
    .line 139
    invoke-virtual {v8, v10}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 140
    .line 141
    .line 142
    move-result-object v10
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 143
    const/16 p0, 0x0

    .line 144
    .line 145
    :try_start_2
    const-string v1, "queue"

    .line 146
    .line 147
    invoke-static {v10, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result v1

    .line 151
    if-nez v1, :cond_6

    .line 152
    .line 153
    const-string v1, "steer"

    .line 154
    .line 155
    invoke-static {v10, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 156
    .line 157
    .line 158
    move-result v1

    .line 159
    if-nez v1, :cond_6

    .line 160
    .line 161
    move-object/from16 v16, p0

    .line 162
    .line 163
    goto :goto_3

    .line 164
    :cond_6
    move-object/from16 v16, v10

    .line 165
    .line 166
    :goto_3
    const-string v1, "seq"

    .line 167
    .line 168
    move-object/from16 p1, v5

    .line 169
    .line 170
    const-wide/16 v4, 0x0

    .line 171
    .line 172
    invoke-virtual {v8, v1, v4, v5}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 173
    .line 174
    .line 175
    move-result-wide v17

    .line 176
    invoke-static/range {v17 .. v18}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 177
    .line 178
    .line 179
    move-result-object v1

    .line 180
    cmp-long v10, v17, v4

    .line 181
    .line 182
    if-lez v10, :cond_7

    .line 183
    .line 184
    move-object/from16 v17, v1

    .line 185
    .line 186
    goto :goto_4

    .line 187
    :cond_7
    move-object/from16 v17, p0

    .line 188
    .line 189
    :goto_4
    const-string v1, "localSeq"

    .line 190
    .line 191
    invoke-virtual {v8, v1, v4, v5}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 192
    .line 193
    .line 194
    move-result-wide v18

    .line 195
    invoke-static/range {v18 .. v19}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 196
    .line 197
    .line 198
    move-result-object v1

    .line 199
    cmp-long v10, v18, v4

    .line 200
    .line 201
    if-lez v10, :cond_8

    .line 202
    .line 203
    move-object/from16 v18, v1

    .line 204
    .line 205
    goto :goto_5

    .line 206
    :cond_8
    move-object/from16 v18, p0

    .line 207
    .line 208
    :goto_5
    if-eqz v9, :cond_9

    .line 209
    .line 210
    const-string v1, "provider"

    .line 211
    .line 212
    invoke-virtual {v9, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 213
    .line 214
    .line 215
    move-result-object v1

    .line 216
    if-eqz v1, :cond_9

    .line 217
    .line 218
    invoke-static {v1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 219
    .line 220
    .line 221
    move-result-object v1

    .line 222
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 223
    .line 224
    .line 225
    move-result-object v1

    .line 226
    if-eqz v1, :cond_9

    .line 227
    .line 228
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 229
    .line 230
    .line 231
    move-result v10

    .line 232
    if-lez v10, :cond_9

    .line 233
    .line 234
    move-object/from16 v19, v1

    .line 235
    .line 236
    goto :goto_6

    .line 237
    :cond_9
    move-object/from16 v19, p0

    .line 238
    .line 239
    :goto_6
    if-eqz v9, :cond_a

    .line 240
    .line 241
    const-string v1, "model"

    .line 242
    .line 243
    invoke-virtual {v9, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 244
    .line 245
    .line 246
    move-result-object v1

    .line 247
    if-eqz v1, :cond_a

    .line 248
    .line 249
    invoke-static {v1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 250
    .line 251
    .line 252
    move-result-object v1

    .line 253
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 254
    .line 255
    .line 256
    move-result-object v1

    .line 257
    if-eqz v1, :cond_a

    .line 258
    .line 259
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 260
    .line 261
    .line 262
    move-result v10

    .line 263
    if-lez v10, :cond_a

    .line 264
    .line 265
    move-object/from16 v20, v1

    .line 266
    .line 267
    goto :goto_7

    .line 268
    :cond_a
    move-object/from16 v20, p0

    .line 269
    .line 270
    :goto_7
    if-eqz v9, :cond_b

    .line 271
    .line 272
    const-string v1, "reasoningEffort"

    .line 273
    .line 274
    invoke-virtual {v9, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 275
    .line 276
    .line 277
    move-result-object v1

    .line 278
    if-eqz v1, :cond_b

    .line 279
    .line 280
    invoke-static {v1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 281
    .line 282
    .line 283
    move-result-object v1

    .line 284
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 285
    .line 286
    .line 287
    move-result-object v1

    .line 288
    if-eqz v1, :cond_b

    .line 289
    .line 290
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 291
    .line 292
    .line 293
    move-result v9

    .line 294
    if-lez v9, :cond_b

    .line 295
    .line 296
    move-object/from16 v21, v1

    .line 297
    .line 298
    goto :goto_8

    .line 299
    :cond_b
    move-object/from16 v21, p0

    .line 300
    .line 301
    :goto_8
    const-string v1, "createdAt"

    .line 302
    .line 303
    invoke-virtual {v8, v1, v4, v5}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 304
    .line 305
    .line 306
    move-result-wide v22

    .line 307
    const-string v1, "attempts"

    .line 308
    .line 309
    const/4 v9, 0x0

    .line 310
    invoke-virtual {v8, v1, v9}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 311
    .line 312
    .line 313
    move-result v24

    .line 314
    const-string v1, "nextAt"

    .line 315
    .line 316
    invoke-virtual {v8, v1, v4, v5}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 317
    .line 318
    .line 319
    move-result-wide v25

    .line 320
    const-string v1, "state"

    .line 321
    .line 322
    invoke-virtual {v8, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 323
    .line 324
    .line 325
    move-result-object v1

    .line 326
    invoke-static {v1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 327
    .line 328
    .line 329
    move-result v1

    .line 330
    if-eqz v1, :cond_c

    .line 331
    .line 332
    move-object/from16 v27, v0

    .line 333
    .line 334
    goto :goto_9

    .line 335
    :cond_c
    const-string v1, "waiting"

    .line 336
    .line 337
    move-object/from16 v27, v1

    .line 338
    .line 339
    :goto_9
    const-string v1, "lastError"

    .line 340
    .line 341
    invoke-virtual {v8, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 342
    .line 343
    .line 344
    move-result-object v1

    .line 345
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 346
    .line 347
    .line 348
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 349
    .line 350
    .line 351
    move-result v9

    .line 352
    if-lez v9, :cond_d

    .line 353
    .line 354
    move-object/from16 v28, v1

    .line 355
    .line 356
    goto :goto_a

    .line 357
    :cond_d
    move-object/from16 v28, p0

    .line 358
    .line 359
    :goto_a
    const-string v1, "inflightSince"

    .line 360
    .line 361
    invoke-virtual {v8, v1, v4, v5}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 362
    .line 363
    .line 364
    move-result-wide v30

    .line 365
    const-string v1, "attachments"

    .line 366
    .line 367
    invoke-virtual {v8, v1}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 368
    .line 369
    .line 370
    move-result-object v1

    .line 371
    if-eqz v1, :cond_15

    .line 372
    .line 373
    invoke-virtual {v1}, Lorg/json/JSONArray;->length()I

    .line 374
    .line 375
    .line 376
    move-result v4

    .line 377
    const/4 v9, 0x0

    .line 378
    invoke-static {v9, v4}, Lhw3;->i(II)Lof1;

    .line 379
    .line 380
    .line 381
    move-result-object v4

    .line 382
    new-instance v5, Ljava/util/ArrayList;

    .line 383
    .line 384
    const/16 v8, 0xa

    .line 385
    .line 386
    invoke-static {v4, v8}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 387
    .line 388
    .line 389
    move-result v8

    .line 390
    invoke-direct {v5, v8}, Ljava/util/ArrayList;-><init>(I)V

    .line 391
    .line 392
    .line 393
    invoke-virtual {v4}, Lmf1;->iterator()Ljava/util/Iterator;

    .line 394
    .line 395
    .line 396
    move-result-object v4

    .line 397
    :goto_b
    move-object v8, v4

    .line 398
    check-cast v8, Lnf1;

    .line 399
    .line 400
    iget-boolean v8, v8, Lnf1;->Y:Z

    .line 401
    .line 402
    if-eqz v8, :cond_14

    .line 403
    .line 404
    move-object v8, v4

    .line 405
    check-cast v8, Lnf1;

    .line 406
    .line 407
    invoke-virtual {v8}, Lnf1;->nextInt()I

    .line 408
    .line 409
    .line 410
    move-result v8

    .line 411
    invoke-virtual {v1, v8}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 412
    .line 413
    .line 414
    move-result-object v8

    .line 415
    new-instance v10, Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;

    .line 416
    .line 417
    if-eqz v8, :cond_e

    .line 418
    .line 419
    const-string v9, "mediaType"

    .line 420
    .line 421
    invoke-virtual {v8, v9}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 422
    .line 423
    .line 424
    move-result-object v9
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    .line 425
    goto :goto_c

    .line 426
    :cond_e
    move-object/from16 v9, p0

    .line 427
    .line 428
    :goto_c
    const-string v29, ""

    .line 429
    .line 430
    if-nez v9, :cond_f

    .line 431
    .line 432
    move-object/from16 v9, v29

    .line 433
    .line 434
    :cond_f
    if-eqz v8, :cond_10

    .line 435
    .line 436
    move-object/from16 v32, v0

    .line 437
    .line 438
    :try_start_3
    const-string v0, "uri"

    .line 439
    .line 440
    invoke-virtual {v8, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 441
    .line 442
    .line 443
    move-result-object v0

    .line 444
    goto :goto_d

    .line 445
    :cond_10
    move-object/from16 v32, v0

    .line 446
    .line 447
    move-object/from16 v0, p0

    .line 448
    .line 449
    :goto_d
    if-nez v0, :cond_11

    .line 450
    .line 451
    move-object/from16 v0, v29

    .line 452
    .line 453
    :cond_11
    if-eqz v8, :cond_12

    .line 454
    .line 455
    move-object/from16 v33, v1

    .line 456
    .line 457
    const-string v1, "name"

    .line 458
    .line 459
    invoke-virtual {v8, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 460
    .line 461
    .line 462
    move-result-object v1

    .line 463
    goto :goto_e

    .line 464
    :cond_12
    move-object/from16 v33, v1

    .line 465
    .line 466
    move-object/from16 v1, p0

    .line 467
    .line 468
    :goto_e
    if-nez v1, :cond_13

    .line 469
    .line 470
    move-object/from16 v1, v29

    .line 471
    .line 472
    :cond_13
    invoke-direct {v10, v9, v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 473
    .line 474
    .line 475
    invoke-virtual {v5, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 476
    .line 477
    .line 478
    move-object/from16 v0, v32

    .line 479
    .line 480
    move-object/from16 v1, v33

    .line 481
    .line 482
    goto :goto_b

    .line 483
    :cond_14
    move-object/from16 v29, v5

    .line 484
    .line 485
    :goto_f
    move-object/from16 v32, v0

    .line 486
    .line 487
    goto :goto_10

    .line 488
    :cond_15
    move-object/from16 v29, v3

    .line 489
    .line 490
    goto :goto_f

    .line 491
    :goto_10
    new-instance v10, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 492
    .line 493
    invoke-direct/range {v10 .. v31}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JIJLjava/lang/String;Ljava/lang/String;Ljava/util/List;J)V

    .line 494
    .line 495
    .line 496
    move-object/from16 v0, p1

    .line 497
    .line 498
    invoke-virtual {v0, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_1

    .line 499
    .line 500
    .line 501
    :goto_11
    add-int/lit8 v7, v7, 0x1

    .line 502
    .line 503
    move-object v5, v0

    .line 504
    move-object/from16 v0, v32

    .line 505
    .line 506
    goto/16 :goto_1

    .line 507
    .line 508
    :cond_16
    move-object v0, v5

    .line 509
    return-object v0

    .line 510
    :catch_0
    const/16 p0, 0x0

    .line 511
    .line 512
    :catch_1
    return-object p0
.end method

.method private final pendingWaitingCount(Ljava/lang/String;Ljava/util/Set;)Ljava/lang/Integer;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/util/Set<",
            "Ljava/lang/Integer;",
            ">;)",
            "Ljava/lang/Integer;"
        }
    .end annotation

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_4

    .line 6
    .line 7
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getPendingCards$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/Map;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_4

    .line 12
    .line 13
    const-string v0, ":"

    .line 14
    .line 15
    invoke-static {p1, v0}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 20
    .line 21
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 22
    .line 23
    .line 24
    invoke-interface {p0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    const/4 v2, 0x0

    .line 37
    if-eqz v1, :cond_1

    .line 38
    .line 39
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    check-cast v1, Ljava/util/Map$Entry;

    .line 44
    .line 45
    invoke-interface {v1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    check-cast v3, Ljava/lang/String;

    .line 50
    .line 51
    invoke-static {v3, p1, v2}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 52
    .line 53
    .line 54
    move-result v2

    .line 55
    if-eqz v2, :cond_0

    .line 56
    .line 57
    invoke-interface {v1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v2

    .line 61
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v1

    .line 65
    invoke-virtual {v0, v2, v1}, Ljava/util/AbstractMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    goto :goto_0

    .line 69
    :cond_1
    invoke-interface {v0}, Ljava/util/Map;->isEmpty()Z

    .line 70
    .line 71
    .line 72
    move-result p0

    .line 73
    if-nez p0, :cond_4

    .line 74
    .line 75
    invoke-interface {v0}, Ljava/util/Map;->isEmpty()Z

    .line 76
    .line 77
    .line 78
    move-result p0

    .line 79
    if-nez p0, :cond_3

    .line 80
    .line 81
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->entrySet()Ljava/util/Set;

    .line 82
    .line 83
    .line 84
    move-result-object p0

    .line 85
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    :cond_2
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 90
    .line 91
    .line 92
    move-result p1

    .line 93
    if-eqz p1, :cond_3

    .line 94
    .line 95
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object p1

    .line 99
    check-cast p1, Ljava/util/Map$Entry;

    .line 100
    .line 101
    invoke-interface {p1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    move-result-object v0

    .line 105
    check-cast v0, Ljava/lang/String;

    .line 106
    .line 107
    invoke-interface {p1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    move-result-object p1

    .line 111
    check-cast p1, Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;

    .line 112
    .line 113
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;->getFrame()Ljava/lang/String;

    .line 114
    .line 115
    .line 116
    move-result-object p1

    .line 117
    if-eqz p1, :cond_2

    .line 118
    .line 119
    sget-object p1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 120
    .line 121
    const-string v1, ":pending"

    .line 122
    .line 123
    invoke-static {v0, v1}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 124
    .line 125
    .line 126
    move-result-object v0

    .line 127
    invoke-direct {p1, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notificationSlot(Ljava/lang/String;)I

    .line 128
    .line 129
    .line 130
    move-result p1

    .line 131
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 132
    .line 133
    .line 134
    move-result-object p1

    .line 135
    invoke-interface {p2, p1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 136
    .line 137
    .line 138
    move-result p1

    .line 139
    if-eqz p1, :cond_2

    .line 140
    .line 141
    add-int/lit8 v2, v2, 0x1

    .line 142
    .line 143
    goto :goto_1

    .line 144
    :cond_3
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 145
    .line 146
    .line 147
    move-result-object p0

    .line 148
    return-object p0

    .line 149
    :cond_4
    const/4 p0, 0x0

    .line 150
    return-object p0
.end method

.method private final persistedOutboxEntries(Landroid/content/Context;)Ljava/util/List;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            ")",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;"
        }
    .end annotation

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    sget-object v1, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 3
    .line 4
    invoke-virtual {v1, p1}, Lcom/dsh/mobile/KeepAliveConfigStore;->load(Landroid/content/Context;)Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 8
    if-nez p1, :cond_0

    .line 9
    .line 10
    return-object v0

    .line 11
    :cond_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->parsePersistedEntries(Ljava/lang/String;)Ljava/util/List;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0

    .line 16
    :catch_0
    return-object v0
.end method

.method private final playWatchingChime(Landroid/content/Context;)V
    .locals 1

    .line 1
    const/4 p0, 0x2

    .line 2
    :try_start_0
    invoke-static {p0}, Landroid/media/RingtoneManager;->getDefaultUri(I)Landroid/net/Uri;

    .line 3
    .line 4
    .line 5
    move-result-object p0

    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    invoke-static {p1, p0}, Landroid/media/RingtoneManager;->getRingtone(Landroid/content/Context;Landroid/net/Uri;)Landroid/media/Ringtone;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    if-nez p0, :cond_1

    .line 17
    .line 18
    :cond_0
    return-void

    .line 19
    :cond_1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getWatchingRingtone$cp()Landroid/media/Ringtone;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    if-eqz p1, :cond_2

    .line 24
    .line 25
    invoke-virtual {p1}, Landroid/media/Ringtone;->stop()V

    .line 26
    .line 27
    .line 28
    :cond_2
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setWatchingRingtone$cp(Landroid/media/Ringtone;)V

    .line 29
    .line 30
    .line 31
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 32
    .line 33
    const/16 v0, 0x1c

    .line 34
    .line 35
    if-lt p1, v0, :cond_3

    .line 36
    .line 37
    new-instance p1, Landroid/media/AudioAttributes$Builder;

    .line 38
    .line 39
    invoke-direct {p1}, Landroid/media/AudioAttributes$Builder;-><init>()V

    .line 40
    .line 41
    .line 42
    const/4 v0, 0x5

    .line 43
    invoke-virtual {p1, v0}, Landroid/media/AudioAttributes$Builder;->setUsage(I)Landroid/media/AudioAttributes$Builder;

    .line 44
    .line 45
    .line 46
    move-result-object p1

    .line 47
    const/4 v0, 0x4

    .line 48
    invoke-virtual {p1, v0}, Landroid/media/AudioAttributes$Builder;->setContentType(I)Landroid/media/AudioAttributes$Builder;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    invoke-virtual {p1}, Landroid/media/AudioAttributes$Builder;->build()Landroid/media/AudioAttributes;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    invoke-virtual {p0, p1}, Landroid/media/Ringtone;->setAudioAttributes(Landroid/media/AudioAttributes;)V

    .line 57
    .line 58
    .line 59
    invoke-static {p0}, Lyv2;->d(Landroid/media/Ringtone;)V

    .line 60
    .line 61
    .line 62
    :cond_3
    invoke-virtual {p0}, Landroid/media/Ringtone;->play()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 63
    .line 64
    .line 65
    return-void

    .line 66
    :catchall_0
    move-exception p0

    .line 67
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    const-string p1, "watching chime failed: "

    .line 72
    .line 73
    const-string v0, "DSH-TaskMonitor"

    .line 74
    .line 75
    invoke-static {p1, p0, v0}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    return-void
.end method

.method private final postGroupSummary(Landroid/content/Context;Landroid/app/NotificationManager;Ljava/lang/String;)V
    .locals 10

    .line 1
    const-string v0, "summary:"

    .line 2
    .line 3
    invoke-static {p3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    :try_start_0
    invoke-direct {p0, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->groupKey(Ljava/lang/String;)Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-virtual {v0, p3}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-direct {p0, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notificationSlot(Ljava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    invoke-virtual {p2}, Landroid/app/NotificationManager;->getActiveNotifications()[Landroid/service/notification/StatusBarNotification;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    new-instance v3, Ljava/util/ArrayList;

    .line 30
    .line 31
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 32
    .line 33
    .line 34
    array-length v4, v2

    .line 35
    const/4 v5, 0x0

    .line 36
    move v6, v5

    .line 37
    :goto_0
    if-ge v6, v4, :cond_1

    .line 38
    .line 39
    aget-object v7, v2, v6

    .line 40
    .line 41
    invoke-virtual {v7}, Landroid/service/notification/StatusBarNotification;->getId()I

    .line 42
    .line 43
    .line 44
    move-result v7

    .line 45
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 46
    .line 47
    .line 48
    move-result-object v7

    .line 49
    invoke-virtual {v3, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    add-int/lit8 v6, v6, 0x1

    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_1
    invoke-static {v3}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 56
    .line 57
    .line 58
    move-result-object v3

    .line 59
    new-instance v4, Ljava/util/ArrayList;

    .line 60
    .line 61
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 62
    .line 63
    .line 64
    array-length v6, v2

    .line 65
    :goto_1
    if-ge v5, v6, :cond_3

    .line 66
    .line 67
    aget-object v7, v2, v5

    .line 68
    .line 69
    invoke-virtual {v7}, Landroid/service/notification/StatusBarNotification;->getId()I

    .line 70
    .line 71
    .line 72
    move-result v8

    .line 73
    if-eq v8, v0, :cond_2

    .line 74
    .line 75
    invoke-virtual {v7}, Landroid/service/notification/StatusBarNotification;->getNotification()Landroid/app/Notification;

    .line 76
    .line 77
    .line 78
    move-result-object v8

    .line 79
    invoke-virtual {v8}, Landroid/app/Notification;->getGroup()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object v8

    .line 83
    invoke-static {v8, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 84
    .line 85
    .line 86
    move-result v8

    .line 87
    if-eqz v8, :cond_2

    .line 88
    .line 89
    invoke-virtual {v4, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 90
    .line 91
    .line 92
    :cond_2
    add-int/lit8 v5, v5, 0x1

    .line 93
    .line 94
    goto :goto_1

    .line 95
    :cond_3
    invoke-virtual {v4}, Ljava/util/ArrayList;->isEmpty()Z

    .line 96
    .line 97
    .line 98
    move-result v2

    .line 99
    if-eqz v2, :cond_4

    .line 100
    .line 101
    invoke-virtual {p2, v0}, Landroid/app/NotificationManager;->cancel(I)V

    .line 102
    .line 103
    .line 104
    return-void

    .line 105
    :cond_4
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 106
    .line 107
    .line 108
    move-result-object v2

    .line 109
    sget v5, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 110
    .line 111
    const/16 v6, 0x1a

    .line 112
    .line 113
    if-lt v5, v6, :cond_5

    .line 114
    .line 115
    invoke-static {}, Lo50;->t()V

    .line 116
    .line 117
    .line 118
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->summaryChannelId(Landroid/content/Context;)Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object v7

    .line 122
    new-instance v8, Landroid/app/Notification$Builder;

    .line 123
    .line 124
    invoke-direct {v8, p1, v7}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;Ljava/lang/String;)V

    .line 125
    .line 126
    .line 127
    goto :goto_2

    .line 128
    :cond_5
    new-instance v8, Landroid/app/Notification$Builder;

    .line 129
    .line 130
    invoke-direct {v8, p1}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;)V

    .line 131
    .line 132
    .line 133
    :goto_2
    sget v7, Lcom/dsh/mobile/R$string;->app_name:I

    .line 134
    .line 135
    invoke-virtual {v2, v7}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 136
    .line 137
    .line 138
    move-result-object v7

    .line 139
    invoke-virtual {v8, v7}, Landroid/app/Notification$Builder;->setContentTitle(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 140
    .line 141
    .line 142
    move-result-object v7

    .line 143
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 144
    .line 145
    .line 146
    move-result v9

    .line 147
    invoke-direct {p0, p3, v3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->pendingWaitingCount(Ljava/lang/String;Ljava/util/Set;)Ljava/lang/Integer;

    .line 148
    .line 149
    .line 150
    move-result-object p3

    .line 151
    invoke-direct {p0, v2, v9, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->groupSummaryText(Landroid/content/Context;ILjava/lang/Integer;)Ljava/lang/String;

    .line 152
    .line 153
    .line 154
    move-result-object p3

    .line 155
    invoke-virtual {v7, p3}, Landroid/app/Notification$Builder;->setContentText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 156
    .line 157
    .line 158
    move-result-object p3

    .line 159
    sget v2, Lcom/dsh/mobile/R$drawable;->ic_stat_task:I

    .line 160
    .line 161
    invoke-virtual {p3, v2}, Landroid/app/Notification$Builder;->setSmallIcon(I)Landroid/app/Notification$Builder;

    .line 162
    .line 163
    .line 164
    move-result-object p3

    .line 165
    invoke-virtual {p3, v1}, Landroid/app/Notification$Builder;->setGroup(Ljava/lang/String;)Landroid/app/Notification$Builder;

    .line 166
    .line 167
    .line 168
    move-result-object p3

    .line 169
    const/4 v1, 0x1

    .line 170
    invoke-virtual {p3, v1}, Landroid/app/Notification$Builder;->setGroupSummary(Z)Landroid/app/Notification$Builder;

    .line 171
    .line 172
    .line 173
    move-result-object p3

    .line 174
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 175
    .line 176
    .line 177
    move-result v2

    .line 178
    invoke-virtual {p3, v2}, Landroid/app/Notification$Builder;->setNumber(I)Landroid/app/Notification$Builder;

    .line 179
    .line 180
    .line 181
    move-result-object p3

    .line 182
    invoke-virtual {p3, v1}, Landroid/app/Notification$Builder;->setAutoCancel(Z)Landroid/app/Notification$Builder;

    .line 183
    .line 184
    .line 185
    move-result-object p3

    .line 186
    invoke-virtual {p3, v1}, Landroid/app/Notification$Builder;->setOnlyAlertOnce(Z)Landroid/app/Notification$Builder;

    .line 187
    .line 188
    .line 189
    move-result-object p3

    .line 190
    const/4 v1, 0x0

    .line 191
    invoke-direct {p0, p1, v1, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->launchIntent(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)Landroid/app/PendingIntent;

    .line 192
    .line 193
    .line 194
    move-result-object p0

    .line 195
    invoke-virtual {p3, p0}, Landroid/app/Notification$Builder;->setContentIntent(Landroid/app/PendingIntent;)Landroid/app/Notification$Builder;

    .line 196
    .line 197
    .line 198
    if-lt v5, v6, :cond_6

    .line 199
    .line 200
    const/4 p0, 0x2

    .line 201
    invoke-virtual {v8, p0}, Landroid/app/Notification$Builder;->setGroupAlertBehavior(I)Landroid/app/Notification$Builder;

    .line 202
    .line 203
    .line 204
    goto :goto_3

    .line 205
    :cond_6
    invoke-virtual {v8, v1}, Landroid/app/Notification$Builder;->setSound(Landroid/net/Uri;)Landroid/app/Notification$Builder;

    .line 206
    .line 207
    .line 208
    const/4 p0, -0x2

    .line 209
    invoke-virtual {v8, p0}, Landroid/app/Notification$Builder;->setPriority(I)Landroid/app/Notification$Builder;

    .line 210
    .line 211
    .line 212
    :goto_3
    invoke-virtual {v8}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    .line 213
    .line 214
    .line 215
    move-result-object p0

    .line 216
    invoke-virtual {p2, v0, p0}, Landroid/app/NotificationManager;->notify(ILandroid/app/Notification;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 217
    .line 218
    .line 219
    return-void

    .line 220
    :catchall_0
    move-exception p0

    .line 221
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 222
    .line 223
    .line 224
    move-result-object p0

    .line 225
    const-string p1, "group summary failed: "

    .line 226
    .line 227
    const-string p2, "DSH-TaskMonitor"

    .line 228
    .line 229
    invoke-static {p1, p0, p2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 230
    .line 231
    .line 232
    return-void
.end method

.method private static final probePromotion$lambda$1(Landroid/app/NotificationManager;Lkotlin/jvm/functions/Function1;)V
    .locals 7

    .line 1
    const/16 v0, 0x4b2

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    :try_start_0
    invoke-virtual {p0}, Landroid/app/NotificationManager;->getActiveNotifications()[Landroid/service/notification/StatusBarNotification;

    .line 5
    .line 6
    .line 7
    move-result-object v2

    .line 8
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    array-length v3, v2

    .line 12
    move v4, v1

    .line 13
    :goto_0
    if-ge v4, v3, :cond_0

    .line 14
    .line 15
    aget-object v5, v2, v4

    .line 16
    .line 17
    invoke-virtual {v5}, Landroid/service/notification/StatusBarNotification;->getId()I

    .line 18
    .line 19
    .line 20
    move-result v6

    .line 21
    if-eq v6, v0, :cond_1

    .line 22
    .line 23
    add-int/lit8 v4, v4, 0x1

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    const/4 v5, 0x0

    .line 27
    :cond_1
    if-eqz v5, :cond_2

    .line 28
    .line 29
    invoke-virtual {v5}, Landroid/service/notification/StatusBarNotification;->getNotification()Landroid/app/Notification;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    if-eqz v2, :cond_2

    .line 34
    .line 35
    iget v2, v2, Landroid/app/Notification;->flags:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 36
    .line 37
    const/high16 v3, 0x40000

    .line 38
    .line 39
    and-int/2addr v2, v3

    .line 40
    if-eqz v2, :cond_2

    .line 41
    .line 42
    const/4 v1, 0x1

    .line 43
    :catchall_0
    :cond_2
    sget-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 44
    .line 45
    :try_start_1
    invoke-virtual {p0, v0}, Landroid/app/NotificationManager;->cancel(I)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 46
    .line 47
    .line 48
    :catchall_1
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 49
    .line 50
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveProbed$cp(Ljava/lang/Boolean;)V

    .line 55
    .line 56
    .line 57
    new-instance p0, Ljava/lang/StringBuilder;

    .line 58
    .line 59
    const-string v0, "\u5b9e\u65f6\u66f4\u65b0 \u68c0\u6d4b="

    .line 60
    .line 61
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    invoke-interface {p1, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    return-void
.end method

.method private final reconcileGroupSummaries(Landroid/content/Context;)V
    .locals 9

    .line 1
    const-string v0, "dsh_task_group:"

    .line 2
    .line 3
    :try_start_0
    const-string v1, "notification"

    .line 4
    .line 5
    invoke-virtual {p1, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    check-cast v1, Landroid/app/NotificationManager;

    .line 13
    .line 14
    invoke-virtual {v1}, Landroid/app/NotificationManager;->getActiveNotifications()[Landroid/service/notification/StatusBarNotification;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    array-length v3, v2

    .line 22
    if-eqz v3, :cond_2

    .line 23
    .line 24
    new-instance v3, Ljava/util/LinkedHashSet;

    .line 25
    .line 26
    invoke-direct {v3}, Ljava/util/LinkedHashSet;-><init>()V

    .line 27
    .line 28
    .line 29
    array-length v4, v2

    .line 30
    const/4 v5, 0x0

    .line 31
    move v6, v5

    .line 32
    :goto_0
    if-ge v6, v4, :cond_1

    .line 33
    .line 34
    aget-object v7, v2, v6

    .line 35
    .line 36
    invoke-virtual {v7}, Landroid/service/notification/StatusBarNotification;->getNotification()Landroid/app/Notification;

    .line 37
    .line 38
    .line 39
    move-result-object v7

    .line 40
    invoke-virtual {v7}, Landroid/app/Notification;->getGroup()Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v7

    .line 44
    if-eqz v7, :cond_0

    .line 45
    .line 46
    invoke-static {v7, v0, v5}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 47
    .line 48
    .line 49
    move-result v8

    .line 50
    if-eqz v8, :cond_0

    .line 51
    .line 52
    invoke-static {v7, v0}, Lrq2;->E(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v7

    .line 56
    invoke-virtual {v3, v7}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    :cond_0
    add-int/lit8 v6, v6, 0x1

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_1
    invoke-virtual {v3}, Ljava/util/AbstractCollection;->iterator()Ljava/util/Iterator;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 67
    .line 68
    .line 69
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 70
    .line 71
    .line 72
    move-result v2

    .line 73
    if-eqz v2, :cond_2

    .line 74
    .line 75
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object v2

    .line 79
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 80
    .line 81
    .line 82
    check-cast v2, Ljava/lang/String;

    .line 83
    .line 84
    invoke-direct {p0, p1, v1, v2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->postGroupSummary(Landroid/content/Context;Landroid/app/NotificationManager;Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 85
    .line 86
    .line 87
    goto :goto_1

    .line 88
    :cond_2
    return-void

    .line 89
    :catchall_0
    move-exception p0

    .line 90
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object p0

    .line 94
    const-string p1, "group reconcile failed: "

    .line 95
    .line 96
    const-string v0, "DSH-TaskMonitor"

    .line 97
    .line 98
    invoke-static {p1, p0, v0}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 99
    .line 100
    .line 101
    return-void
.end method

.method private final rememberConnectionFacts()V
    .locals 3

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    :try_start_0
    const-string v0, "dsh_keepalive"

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-interface {p0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    const-string v0, "dsh.keepalive.review_line.v1"

    .line 19
    .line 20
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveReviewLine$cp()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    invoke-interface {p0, v0, v1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    const-string v0, "dsh.keepalive.disconnect_word.v1"

    .line 29
    .line 30
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveDisconnectWord$cp()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    invoke-interface {p0, v0, v1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    const-string v0, "dsh.keepalive.disconnected_at.v1"

    .line 39
    .line 40
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveDisconnectedAt$cp()J

    .line 41
    .line 42
    .line 43
    move-result-wide v1

    .line 44
    invoke-interface {p0, v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putLong(Ljava/lang/String;J)Landroid/content/SharedPreferences$Editor;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    const-string v0, "dsh.keepalive.connection_kind.v1"

    .line 49
    .line 50
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveConnectionKind$cp()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v1

    .line 54
    invoke-interface {p0, v0, v1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    invoke-interface {p0}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 59
    .line 60
    .line 61
    :catch_0
    :cond_0
    return-void
.end method

.method private final restoreConnectionFacts(Landroid/content/Context;)V
    .locals 3

    .line 1
    const-string p0, ""

    .line 2
    .line 3
    :try_start_0
    const-string v0, "dsh_keepalive"

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    invoke-virtual {p1, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    const-string v0, "dsh.keepalive.review_line.v1"

    .line 11
    .line 12
    invoke-interface {p1, v0, p0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    if-nez v0, :cond_0

    .line 17
    .line 18
    move-object v0, p0

    .line 19
    :cond_0
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveReviewLine$cp(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    const-string v0, "dsh.keepalive.disconnect_word.v1"

    .line 23
    .line 24
    invoke-interface {p1, v0, p0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    if-nez v0, :cond_1

    .line 29
    .line 30
    move-object v0, p0

    .line 31
    :cond_1
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveDisconnectWord$cp(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    const-string v0, "dsh.keepalive.disconnected_at.v1"

    .line 35
    .line 36
    const-wide/16 v1, 0x0

    .line 37
    .line 38
    invoke-interface {p1, v0, v1, v2}, Landroid/content/SharedPreferences;->getLong(Ljava/lang/String;J)J

    .line 39
    .line 40
    .line 41
    move-result-wide v0

    .line 42
    invoke-static {v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveDisconnectedAt$cp(J)V

    .line 43
    .line 44
    .line 45
    const-string v0, "dsh.keepalive.connection_kind.v1"

    .line 46
    .line 47
    invoke-interface {p1, v0, p0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object p1

    .line 51
    if-eqz p1, :cond_2

    .line 52
    .line 53
    move-object p0, p1

    .line 54
    :cond_2
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveConnectionKind$cp(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 55
    .line 56
    .line 57
    :catch_0
    return-void
.end method

.method public static synthetic restoreFromStore$default(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;ZLsy0;ILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p5, p4, 0x2

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    and-int/lit8 p4, p4, 0x4

    .line 7
    .line 8
    if-eqz p4, :cond_1

    .line 9
    .line 10
    new-instance p3, Lji1;

    .line 11
    .line 12
    const/16 p4, 0x15

    .line 13
    .line 14
    invoke-direct {p3, p4}, Lji1;-><init>(B)V

    .line 15
    .line 16
    .line 17
    :cond_1
    invoke-virtual {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->restoreFromStore(Landroid/content/Context;ZLsy0;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method private static final restoreFromStore$lambda$0()Ln13;
    .locals 1

    .line 1
    sget-object v0, Ln13;->a:Ln13;

    .line 2
    .line 3
    return-object v0
.end method

.method private static final restoreFromStore$lambda$1(Lsy0;Landroid/content/Context;Ljava/lang/String;)Ln13;
    .locals 2

    .line 1
    sget-object v0, Ln13;->a:Ln13;

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    invoke-static {p2}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    if-nez v1, :cond_0

    .line 10
    .line 11
    :try_start_0
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 12
    .line 13
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {v1, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->start(Landroid/content/Context;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    const-string p1, "\u6309\u843d\u76d8\u914d\u7f6e\u6062\u590d\u76d1\u63a7"

    .line 20
    .line 21
    invoke-static {p1}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 22
    .line 23
    .line 24
    goto :goto_0

    .line 25
    :catchall_0
    move-exception p1

    .line 26
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    const-string p2, "restore from store failed: "

    .line 31
    .line 32
    const-string v1, "DSH-TaskMonitor"

    .line 33
    .line 34
    invoke-static {p2, p1, v1}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    :goto_0
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    return-object v0

    .line 41
    :cond_0
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    return-object v0
.end method

.method private final retryPersisted(Landroid/content/Context;Ljava/lang/String;)V
    .locals 10

    .line 1
    const-string p0, "entries"

    .line 2
    .line 3
    const-string v0, "outbox"

    .line 4
    .line 5
    :try_start_0
    sget-object v1, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 6
    .line 7
    invoke-virtual {v1, p1}, Lcom/dsh/mobile/KeepAliveConfigStore;->load(Landroid/content/Context;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 11
    goto :goto_0

    .line 12
    :catch_0
    const/4 v1, 0x0

    .line 13
    :goto_0
    if-eqz v1, :cond_2

    .line 14
    .line 15
    :try_start_1
    invoke-static {v1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    invoke-virtual {v2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    const-string v3, "["

    .line 24
    .line 25
    const/4 v4, 0x0

    .line 26
    invoke-static {v2, v3, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 27
    .line 28
    .line 29
    move-result v2

    .line 30
    if-nez v2, :cond_2

    .line 31
    .line 32
    new-instance v2, Lorg/json/JSONObject;

    .line 33
    .line 34
    invoke-direct {v2, v1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {v2, v0}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 38
    .line 39
    .line 40
    move-result-object v1

    .line 41
    if-eqz v1, :cond_2

    .line 42
    .line 43
    invoke-virtual {v1, p0}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    if-eqz v1, :cond_2

    .line 48
    .line 49
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 50
    .line 51
    .line 52
    move-result-wide v5

    .line 53
    invoke-virtual {v1}, Lorg/json/JSONArray;->length()I

    .line 54
    .line 55
    .line 56
    move-result v3

    .line 57
    :goto_1
    if-ge v4, v3, :cond_1

    .line 58
    .line 59
    invoke-virtual {v1, v4}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 60
    .line 61
    .line 62
    move-result-object v7

    .line 63
    if-eqz v7, :cond_0

    .line 64
    .line 65
    const-string v8, "id"

    .line 66
    .line 67
    invoke-virtual {v7, v8}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object v8

    .line 71
    invoke-static {v8, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 72
    .line 73
    .line 74
    move-result v8

    .line 75
    if-eqz v8, :cond_0

    .line 76
    .line 77
    const-string v8, "state"

    .line 78
    .line 79
    const-string v9, "waiting"

    .line 80
    .line 81
    invoke-virtual {v7, v8, v9}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 82
    .line 83
    .line 84
    const-string v8, "nextAt"

    .line 85
    .line 86
    invoke-virtual {v7, v8, v5, v6}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 87
    .line 88
    .line 89
    :cond_0
    add-int/lit8 v4, v4, 0x1

    .line 90
    .line 91
    goto :goto_1

    .line 92
    :cond_1
    new-instance p2, Lorg/json/JSONObject;

    .line 93
    .line 94
    invoke-direct {p2}, Lorg/json/JSONObject;-><init>()V

    .line 95
    .line 96
    .line 97
    invoke-virtual {p2, p0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 98
    .line 99
    .line 100
    move-result-object p0

    .line 101
    invoke-virtual {v2, v0, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 102
    .line 103
    .line 104
    sget-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 105
    .line 106
    invoke-virtual {v2}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object p2

    .line 110
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 111
    .line 112
    .line 113
    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/KeepAliveConfigStore;->save(Landroid/content/Context;Ljava/lang/String;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 114
    .line 115
    .line 116
    goto :goto_2

    .line 117
    :catch_1
    move-exception p0

    .line 118
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object p0

    .line 122
    const-string p1, "outbox retry persist failed: "

    .line 123
    .line 124
    const-string p2, "DSH-TaskMonitor"

    .line 125
    .line 126
    invoke-static {p1, p0, p2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 127
    .line 128
    .line 129
    :cond_2
    :goto_2
    return-void
.end method

.method private final scheduleConfigClear(Landroid/content/Context;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->cancelScheduledConfigClear()V

    .line 6
    .line 7
    .line 8
    new-instance p0, Ls7;

    .line 9
    .line 10
    const/4 v0, 0x4

    .line 11
    invoke-direct {p0, p1, v0}, Ls7;-><init>(Landroid/content/Context;B)V

    .line 12
    .line 13
    .line 14
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setConfigClearRunnable$cp(Ljava/lang/Runnable;)V

    .line 15
    .line 16
    .line 17
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getConfigClearHandler$cp()Landroid/os/Handler;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    const-wide/16 v0, 0x1388

    .line 22
    .line 23
    invoke-virtual {p1, p0, v0, v1}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method private static final scheduleConfigClear$lambda$0(Landroid/content/Context;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setConfigClearRunnable$cp(Ljava/lang/Runnable;)V

    .line 3
    .line 4
    .line 5
    sget-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->clear(Landroid/content/Context;)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->clearQuotaStopped(Landroid/content/Context;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method private static final settleOutboxLease$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->access$clearOutboxLease(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final settlePersisted(Landroid/content/Context;Ljava/lang/String;)V
    .locals 9

    .line 1
    const-string p0, "entries"

    .line 2
    .line 3
    const-string v0, "outbox"

    .line 4
    .line 5
    :try_start_0
    sget-object v1, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 6
    .line 7
    invoke-virtual {v1, p1}, Lcom/dsh/mobile/KeepAliveConfigStore;->load(Landroid/content/Context;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 11
    goto :goto_0

    .line 12
    :catch_0
    const/4 v1, 0x0

    .line 13
    :goto_0
    if-eqz v1, :cond_2

    .line 14
    .line 15
    :try_start_1
    invoke-static {v1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    invoke-virtual {v2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    const-string v3, "["

    .line 24
    .line 25
    const/4 v4, 0x0

    .line 26
    invoke-static {v2, v3, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 27
    .line 28
    .line 29
    move-result v2

    .line 30
    if-nez v2, :cond_2

    .line 31
    .line 32
    new-instance v2, Lorg/json/JSONObject;

    .line 33
    .line 34
    invoke-direct {v2, v1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {v2, v0}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 38
    .line 39
    .line 40
    move-result-object v1

    .line 41
    if-eqz v1, :cond_2

    .line 42
    .line 43
    invoke-virtual {v1, p0}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    if-eqz v1, :cond_2

    .line 48
    .line 49
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 50
    .line 51
    .line 52
    move-result-wide v5

    .line 53
    invoke-virtual {v1}, Lorg/json/JSONArray;->length()I

    .line 54
    .line 55
    .line 56
    move-result v3

    .line 57
    :goto_1
    if-ge v4, v3, :cond_1

    .line 58
    .line 59
    invoke-virtual {v1, v4}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 60
    .line 61
    .line 62
    move-result-object v7

    .line 63
    if-eqz v7, :cond_0

    .line 64
    .line 65
    const-string v8, "id"

    .line 66
    .line 67
    invoke-virtual {v7, v8}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object v8

    .line 71
    invoke-static {v8, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 72
    .line 73
    .line 74
    move-result v8

    .line 75
    if-eqz v8, :cond_0

    .line 76
    .line 77
    const-string v8, "inflightSince"

    .line 78
    .line 79
    invoke-virtual {v7, v8}, Lorg/json/JSONObject;->remove(Ljava/lang/String;)Ljava/lang/Object;

    .line 80
    .line 81
    .line 82
    const-string v8, "nextAt"

    .line 83
    .line 84
    invoke-virtual {v7, v8, v5, v6}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 85
    .line 86
    .line 87
    :cond_0
    add-int/lit8 v4, v4, 0x1

    .line 88
    .line 89
    goto :goto_1

    .line 90
    :cond_1
    new-instance p2, Lorg/json/JSONObject;

    .line 91
    .line 92
    invoke-direct {p2}, Lorg/json/JSONObject;-><init>()V

    .line 93
    .line 94
    .line 95
    invoke-virtual {p2, p0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    invoke-virtual {v2, v0, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 100
    .line 101
    .line 102
    sget-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 103
    .line 104
    invoke-virtual {v2}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object p2

    .line 108
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 109
    .line 110
    .line 111
    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/KeepAliveConfigStore;->save(Landroid/content/Context;Ljava/lang/String;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 112
    .line 113
    .line 114
    goto :goto_2

    .line 115
    :catch_1
    move-exception p0

    .line 116
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object p0

    .line 120
    const-string p1, "outbox lease persist failed: "

    .line 121
    .line 122
    const-string p2, "DSH-TaskMonitor"

    .line 123
    .line 124
    invoke-static {p1, p0, p2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 125
    .line 126
    .line 127
    :cond_2
    :goto_2
    return-void
.end method

.method private final snoozeIntent(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)Landroid/app/PendingIntent;
    .locals 3

    .line 1
    const-string v0, "snooze:"

    .line 2
    .line 3
    :try_start_0
    new-instance v1, Landroid/content/Intent;

    .line 4
    .line 5
    const-class v2, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 6
    .line 7
    invoke-direct {v1, p1, v2}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 8
    .line 9
    .line 10
    const-string v2, "com.dsh.mobile.action.NOTIFY_SNOOZE"

    .line 11
    .line 12
    invoke-virtual {v1, v2}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    const-string v2, "com.dsh.mobile.extra.SESSION_ID"

    .line 17
    .line 18
    invoke-virtual {v1, v2, p2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    const-string v2, "com.dsh.mobile.extra.DEVICE_ID"

    .line 23
    .line 24
    invoke-virtual {v1, v2, p3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    new-instance v2, Ljava/lang/StringBuilder;

    .line 32
    .line 33
    invoke-direct {v2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v2, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    const-string p3, ":"

    .line 40
    .line 41
    invoke-virtual {v2, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {v2, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object p2

    .line 51
    invoke-direct {p0, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notificationSlot(Ljava/lang/String;)I

    .line 52
    .line 53
    .line 54
    move-result p0

    .line 55
    const/high16 p2, 0xc000000

    .line 56
    .line 57
    invoke-static {p1, p0, v1, p2}, Landroid/app/PendingIntent;->getService(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    .line 58
    .line 59
    .line 60
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 61
    return-object p0

    .line 62
    :catchall_0
    const/4 p0, 0x0

    .line 63
    return-object p0
.end method

.method private final startSettings(Landroid/content/Context;Landroid/content/Intent;)Z
    .locals 2

    .line 1
    const/high16 v0, 0x10000000

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    :try_start_0
    invoke-virtual {p2, v0}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;

    .line 5
    .line 6
    .line 7
    move-result-object p2

    .line 8
    invoke-virtual {p1, p2}, Landroid/content/Context;->startActivity(Landroid/content/Intent;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 9
    .line 10
    .line 11
    return v1

    .line 12
    :catch_0
    :try_start_1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->appDetailsIntent(Landroid/content/Context;)Landroid/content/Intent;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-virtual {p1, p0}, Landroid/content/Context;->startActivity(Landroid/content/Intent;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 17
    .line 18
    .line 19
    goto :goto_0

    .line 20
    :catch_1
    const/4 v1, 0x0

    .line 21
    :goto_0
    return v1
.end method

.method private final statusBarCutout(Landroid/content/Context;)Li12;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    const-string p0, "none"

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 5
    .line 6
    .line 7
    move-result-object v1

    .line 8
    :try_start_0
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 9
    .line 10
    const/16 v3, 0x1e

    .line 11
    .line 12
    if-ge v2, v3, :cond_0

    .line 13
    .line 14
    new-instance p1, Li12;

    .line 15
    .line 16
    invoke-direct {p1, p0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    return-object p1

    .line 20
    :cond_0
    const-string v2, "window"

    .line 21
    .line 22
    invoke-virtual {p1, v2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    instance-of v3, v2, Landroid/view/WindowManager;

    .line 27
    .line 28
    const/4 v4, 0x0

    .line 29
    if-eqz v3, :cond_1

    .line 30
    .line 31
    check-cast v2, Landroid/view/WindowManager;

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_1
    move-object v2, v4

    .line 35
    :goto_0
    if-eqz v2, :cond_2

    .line 36
    .line 37
    invoke-static {v2}, Lx0;->n(Landroid/view/WindowManager;)Landroid/view/WindowMetrics;

    .line 38
    .line 39
    .line 40
    move-result-object v2

    .line 41
    goto :goto_1

    .line 42
    :cond_2
    move-object v2, v4

    .line 43
    :goto_1
    if-eqz v2, :cond_3

    .line 44
    .line 45
    invoke-static {v2}, Lpn2;->j(Landroid/view/WindowMetrics;)Landroid/view/WindowInsets;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    if-eqz v3, :cond_3

    .line 50
    .line 51
    invoke-static {v3}, Lyv2;->a(Landroid/view/WindowInsets;)Landroid/view/DisplayCutout;

    .line 52
    .line 53
    .line 54
    move-result-object v3

    .line 55
    if-eqz v3, :cond_3

    .line 56
    .line 57
    invoke-static {v3}, Lyv2;->c(Landroid/view/DisplayCutout;)Ljava/util/List;

    .line 58
    .line 59
    .line 60
    move-result-object v3

    .line 61
    if-eqz v3, :cond_3

    .line 62
    .line 63
    invoke-static {v3}, Lp20;->A(Ljava/util/List;)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v3

    .line 67
    move-object v4, v3

    .line 68
    check-cast v4, Landroid/graphics/Rect;

    .line 69
    .line 70
    :cond_3
    if-eqz v2, :cond_4

    .line 71
    .line 72
    invoke-static {v2}, Lpn2;->h(Landroid/view/WindowMetrics;)Landroid/graphics/Rect;

    .line 73
    .line 74
    .line 75
    move-result-object v2

    .line 76
    if-eqz v2, :cond_4

    .line 77
    .line 78
    invoke-virtual {v2}, Landroid/graphics/Rect;->width()I

    .line 79
    .line 80
    .line 81
    move-result v0

    .line 82
    :cond_4
    if-eqz v4, :cond_8

    .line 83
    .line 84
    if-lez v0, :cond_8

    .line 85
    .line 86
    invoke-virtual {v4}, Landroid/graphics/Rect;->centerX()I

    .line 87
    .line 88
    .line 89
    move-result v2

    .line 90
    div-int/lit8 v3, v0, 0x3

    .line 91
    .line 92
    const/4 v5, 0x1

    .line 93
    if-ge v2, v3, :cond_5

    .line 94
    .line 95
    const-string v0, "left"

    .line 96
    .line 97
    goto :goto_2

    .line 98
    :cond_5
    invoke-virtual {v4}, Landroid/graphics/Rect;->centerX()I

    .line 99
    .line 100
    .line 101
    move-result v2

    .line 102
    shl-int/2addr v0, v5

    .line 103
    div-int/lit8 v0, v0, 0x3

    .line 104
    .line 105
    if-le v2, v0, :cond_6

    .line 106
    .line 107
    const-string v0, "right"

    .line 108
    .line 109
    goto :goto_2

    .line 110
    :cond_6
    const-string v0, "center"

    .line 111
    .line 112
    :goto_2
    invoke-virtual {v4}, Landroid/graphics/Rect;->width()I

    .line 113
    .line 114
    .line 115
    move-result v2

    .line 116
    int-to-float v2, v2

    .line 117
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 118
    .line 119
    .line 120
    move-result-object p1

    .line 121
    invoke-virtual {p1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 122
    .line 123
    .line 124
    move-result-object p1

    .line 125
    iget p1, p1, Landroid/util/DisplayMetrics;->density:F

    .line 126
    .line 127
    div-float/2addr v2, p1

    .line 128
    float-to-int p1, v2

    .line 129
    if-lt p1, v5, :cond_7

    .line 130
    .line 131
    move v5, p1

    .line 132
    :cond_7
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 133
    .line 134
    .line 135
    move-result-object p1

    .line 136
    new-instance v2, Li12;

    .line 137
    .line 138
    invoke-direct {v2, v0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 139
    .line 140
    .line 141
    return-object v2

    .line 142
    :cond_8
    new-instance p1, Li12;

    .line 143
    .line 144
    invoke-direct {p1, p0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 145
    .line 146
    .line 147
    return-object p1

    .line 148
    :catchall_0
    new-instance p1, Li12;

    .line 149
    .line 150
    invoke-direct {p1, p0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 151
    .line 152
    .line 153
    return-object p1
.end method

.method private final storedLanguage(Landroid/content/Context;)Ljava/lang/String;
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    const-string v1, "dsh_keepalive"

    .line 3
    .line 4
    const/4 v2, 0x0

    .line 5
    invoke-virtual {p1, v1, v2}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    const-string v1, "dsh.keepalive.language.v1"

    .line 10
    .line 11
    invoke-interface {p1, v1, v0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->normalizeLanguage(Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 19
    return-object p0

    .line 20
    :catch_0
    return-object v0
.end method

.method private final storedLiveUpdateEnabled(Landroid/content/Context;)Z
    .locals 2

    .line 1
    const/4 p0, 0x1

    .line 2
    :try_start_0
    const-string v0, "dsh_keepalive"

    .line 3
    .line 4
    const/4 v1, 0x0

    .line 5
    invoke-virtual {p1, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    const-string v0, "dsh.keepalive.live_update.v1"

    .line 10
    .line 11
    invoke-interface {p1, v0, p0}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    .line 12
    .line 13
    .line 14
    move-result p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 15
    :catch_0
    return p0
.end method

.method private final summaryChannelId(Landroid/content/Context;)Ljava/lang/String;
    .locals 2

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelSuffix(Landroid/content/Context;)Ljava/lang/String;

    .line 3
    .line 4
    .line 5
    move-result-object p1

    .line 6
    const-string v1, "dsh_task_summary"

    .line 7
    .line 8
    invoke-direct {p0, v1, v0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelId(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method


# virtual methods
.method public final appendOutboxEntry(Landroid/content/Context;Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance v0, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v1, "{\"targets\":[],\"outbox\":{\"entries\":["

    .line 10
    .line 11
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string p2, "]}}"

    .line 18
    .line 19
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p2

    .line 26
    invoke-direct {p0, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->parsePersistedEntries(Ljava/lang/String;)Ljava/util/List;

    .line 27
    .line 28
    .line 29
    move-result-object p2

    .line 30
    if-eqz p2, :cond_1

    .line 31
    .line 32
    invoke-static {p2}, Lp20;->A(Ljava/util/List;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object p2

    .line 36
    check-cast p2, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 37
    .line 38
    if-eqz p2, :cond_1

    .line 39
    .line 40
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    if-nez v0, :cond_0

    .line 45
    .line 46
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->appendPersisted(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)V

    .line 47
    .line 48
    .line 49
    return-void

    .line 50
    :cond_0
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getHandler$p(Lcom/dsh/mobile/TaskKeepAliveService;)Landroid/os/Handler;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    new-instance p1, Lsu2;

    .line 55
    .line 56
    const/4 v1, 0x7

    .line 57
    invoke-direct {p1, v0, p2, v1}, Lsu2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {p0, p1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 61
    .line 62
    .line 63
    :cond_1
    return-void
.end method

.method public final applyLiveStyle(Ljava/lang/String;)V
    .locals 10

    .line 1
    const-string v0, "devices"

    .line 2
    .line 3
    const-string v1, "multi"

    .line 4
    .line 5
    const-string v2, "\u9636\u6bb5="

    .line 6
    .line 7
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    :try_start_0
    new-instance v3, Lorg/json/JSONObject;

    .line 11
    .line 12
    invoke-direct {v3, p1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    const-string p1, "content"

    .line 16
    .line 17
    invoke-virtual {v3, p1}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 18
    .line 19
    .line 20
    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 21
    const-string v4, ""

    .line 22
    .line 23
    if-eqz p1, :cond_0

    .line 24
    .line 25
    :try_start_1
    const-string v5, "islandWord"

    .line 26
    .line 27
    invoke-virtual {p1, v5, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v5

    .line 31
    if-nez v5, :cond_1

    .line 32
    .line 33
    :cond_0
    move-object v5, v4

    .line 34
    :cond_1
    invoke-static {v5}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveIslandWord$cp(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    if-eqz p1, :cond_2

    .line 38
    .line 39
    const-string v5, "islandLine"

    .line 40
    .line 41
    invoke-virtual {p1, v5, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v5

    .line 45
    if-nez v5, :cond_3

    .line 46
    .line 47
    :cond_2
    move-object v5, v4

    .line 48
    :cond_3
    invoke-static {v5}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveIslandLine$cp(Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    if-eqz p1, :cond_4

    .line 52
    .line 53
    const-string v5, "stageKey"

    .line 54
    .line 55
    invoke-virtual {p1, v5, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object v5

    .line 59
    if-nez v5, :cond_5

    .line 60
    .line 61
    :cond_4
    move-object v5, v4

    .line 62
    :cond_5
    invoke-static {v5}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveStageKey$cp(Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    const/4 v5, -0x1

    .line 66
    if-eqz p1, :cond_6

    .line 67
    .line 68
    const-string v6, "stageIndex"

    .line 69
    .line 70
    invoke-virtual {p1, v6, v5}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 71
    .line 72
    .line 73
    move-result v5

    .line 74
    :cond_6
    invoke-static {v5}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveStageIndex$cp(I)V

    .line 75
    .line 76
    .line 77
    const/4 v5, 0x0

    .line 78
    if-eqz p1, :cond_7

    .line 79
    .line 80
    const-string v6, "stageTotal"

    .line 81
    .line 82
    invoke-virtual {p1, v6, v5}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 83
    .line 84
    .line 85
    move-result v6

    .line 86
    goto :goto_0

    .line 87
    :cond_7
    move v6, v5

    .line 88
    :goto_0
    invoke-static {v6}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveStageTotal$cp(I)V

    .line 89
    .line 90
    .line 91
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveStageKey$cp()Ljava/lang/String;

    .line 92
    .line 93
    .line 94
    move-result-object v6

    .line 95
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveStageIndex$cp()I

    .line 96
    .line 97
    .line 98
    move-result v7

    .line 99
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveStageTotal$cp()I

    .line 100
    .line 101
    .line 102
    move-result v8

    .line 103
    new-instance v9, Ljava/lang/StringBuilder;

    .line 104
    .line 105
    invoke-direct {v9, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    invoke-virtual {v9, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    const-string v2, " "

    .line 112
    .line 113
    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    invoke-virtual {v9, v7}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 117
    .line 118
    .line 119
    const-string v2, "/"

    .line 120
    .line 121
    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 122
    .line 123
    .line 124
    invoke-virtual {v9, v8}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 125
    .line 126
    .line 127
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 128
    .line 129
    .line 130
    move-result-object v2

    .line 131
    invoke-static {v2}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 132
    .line 133
    .line 134
    if-eqz p1, :cond_8

    .line 135
    .line 136
    const-string v2, "reviewLine"

    .line 137
    .line 138
    invoke-virtual {p1, v2, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 139
    .line 140
    .line 141
    move-result-object v2

    .line 142
    if-nez v2, :cond_9

    .line 143
    .line 144
    :cond_8
    move-object v2, v4

    .line 145
    :cond_9
    invoke-static {v2}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveReviewLine$cp(Ljava/lang/String;)V

    .line 146
    .line 147
    .line 148
    if-eqz p1, :cond_a

    .line 149
    .line 150
    const-string v2, "disconnectWord"

    .line 151
    .line 152
    invoke-virtual {p1, v2, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 153
    .line 154
    .line 155
    move-result-object v2

    .line 156
    if-nez v2, :cond_b

    .line 157
    .line 158
    :cond_a
    move-object v2, v4

    .line 159
    :cond_b
    invoke-static {v2}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveDisconnectWord$cp(Ljava/lang/String;)V

    .line 160
    .line 161
    .line 162
    const-wide/16 v6, 0x0

    .line 163
    .line 164
    if-eqz p1, :cond_c

    .line 165
    .line 166
    const-string v2, "disconnectedAtMs"

    .line 167
    .line 168
    invoke-virtual {p1, v2, v6, v7}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 169
    .line 170
    .line 171
    move-result-wide v6

    .line 172
    :cond_c
    invoke-static {v6, v7}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveDisconnectedAt$cp(J)V

    .line 173
    .line 174
    .line 175
    if-eqz p1, :cond_d

    .line 176
    .line 177
    const-string v2, "connectionKind"

    .line 178
    .line 179
    invoke-virtual {p1, v2, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 180
    .line 181
    .line 182
    move-result-object p1

    .line 183
    if-nez p1, :cond_e

    .line 184
    .line 185
    :cond_d
    move-object p1, v4

    .line 186
    :cond_e
    invoke-static {p1}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveConnectionKind$cp(Ljava/lang/String;)V

    .line 187
    .line 188
    .line 189
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->rememberConnectionFacts()V

    .line 190
    .line 191
    .line 192
    const-string p0, "style"

    .line 193
    .line 194
    invoke-virtual {v3, p0}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 195
    .line 196
    .line 197
    move-result-object p0

    .line 198
    if-nez p0, :cond_f

    .line 199
    .line 200
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 201
    .line 202
    .line 203
    move-result-object p0

    .line 204
    if-eqz p0, :cond_20

    .line 205
    .line 206
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$refreshForegroundNotification(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 207
    .line 208
    .line 209
    return-void

    .line 210
    :cond_f
    const-string p1, "card"

    .line 211
    .line 212
    invoke-virtual {p0, p1}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 213
    .line 214
    .line 215
    move-result-object p1

    .line 216
    const/4 v2, 0x1

    .line 217
    if-eqz p1, :cond_10

    .line 218
    .line 219
    const-string v3, "timer"

    .line 220
    .line 221
    invoke-virtual {p1, v3, v2}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 222
    .line 223
    .line 224
    move-result v3

    .line 225
    goto :goto_1

    .line 226
    :cond_10
    move v3, v2

    .line 227
    :goto_1
    invoke-static {v3}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveStyleTimer$cp(Z)V

    .line 228
    .line 229
    .line 230
    const-string v3, "runningHex"

    .line 231
    .line 232
    invoke-virtual {p0, v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 233
    .line 234
    .line 235
    move-result-object v3

    .line 236
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 237
    .line 238
    .line 239
    invoke-static {v3}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveStyleRunningAccent$cp(Ljava/lang/String;)V

    .line 240
    .line 241
    .line 242
    const-string v3, "pendingHex"

    .line 243
    .line 244
    invoke-virtual {p0, v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 245
    .line 246
    .line 247
    move-result-object v3

    .line 248
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 249
    .line 250
    .line 251
    invoke-static {v3}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveStylePendingAccent$cp(Ljava/lang/String;)V

    .line 252
    .line 253
    .line 254
    const-string v3, "failedHex"

    .line 255
    .line 256
    invoke-virtual {p0, v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 257
    .line 258
    .line 259
    move-result-object v3

    .line 260
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 261
    .line 262
    .line 263
    invoke-static {v3}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveStyleFailedAccent$cp(Ljava/lang/String;)V

    .line 264
    .line 265
    .line 266
    const-string v3, "androidTitle"

    .line 267
    .line 268
    invoke-virtual {p0, v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 269
    .line 270
    .line 271
    move-result-object v3

    .line 272
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 273
    .line 274
    .line 275
    invoke-static {v3}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveTitleOverride$cp(Ljava/lang/String;)V

    .line 276
    .line 277
    .line 278
    const-string v3, "androidChip"

    .line 279
    .line 280
    invoke-virtual {p0, v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 281
    .line 282
    .line 283
    move-result-object v3

    .line 284
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 285
    .line 286
    .line 287
    invoke-static {v3}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveChipOverride$cp(Ljava/lang/String;)V

    .line 288
    .line 289
    .line 290
    const-string v3, "androidChipMode"

    .line 291
    .line 292
    invoke-virtual {p0, v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 293
    .line 294
    .line 295
    move-result-object v3
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 296
    const-string v6, "custom"

    .line 297
    .line 298
    const-string v7, "system"

    .line 299
    .line 300
    const-string v8, "brand"

    .line 301
    .line 302
    if-eqz v3, :cond_11

    .line 303
    .line 304
    :try_start_2
    invoke-virtual {v3}, Ljava/lang/String;->hashCode()I

    .line 305
    .line 306
    .line 307
    move-result v9

    .line 308
    sparse-switch v9, :sswitch_data_0

    .line 309
    .line 310
    .line 311
    goto :goto_2

    .line 312
    :sswitch_0
    const-string v9, "count"

    .line 313
    .line 314
    invoke-virtual {v3, v9}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 315
    .line 316
    .line 317
    move-result v9

    .line 318
    if-nez v9, :cond_13

    .line 319
    .line 320
    goto :goto_2

    .line 321
    :sswitch_1
    invoke-virtual {v3, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 322
    .line 323
    .line 324
    move-result v9

    .line 325
    if-nez v9, :cond_13

    .line 326
    .line 327
    goto :goto_2

    .line 328
    :sswitch_2
    const-string v9, "text"

    .line 329
    .line 330
    invoke-virtual {v3, v9}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 331
    .line 332
    .line 333
    move-result v9

    .line 334
    if-nez v9, :cond_13

    .line 335
    .line 336
    goto :goto_2

    .line 337
    :sswitch_3
    invoke-virtual {v3, v7}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 338
    .line 339
    .line 340
    move-result v9

    .line 341
    if-nez v9, :cond_13

    .line 342
    .line 343
    goto :goto_2

    .line 344
    :sswitch_4
    const-string v9, "status"

    .line 345
    .line 346
    invoke-virtual {v3, v9}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 347
    .line 348
    .line 349
    move-result v9

    .line 350
    if-eqz v9, :cond_11

    .line 351
    .line 352
    goto :goto_3

    .line 353
    :sswitch_5
    invoke-virtual {v3, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 354
    .line 355
    .line 356
    move-result v9

    .line 357
    if-nez v9, :cond_13

    .line 358
    .line 359
    :cond_11
    :goto_2
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveChipOverride$cp()Ljava/lang/String;

    .line 360
    .line 361
    .line 362
    move-result-object v3

    .line 363
    invoke-interface {v3}, Ljava/lang/CharSequence;->length()I

    .line 364
    .line 365
    .line 366
    move-result v3

    .line 367
    if-lez v3, :cond_12

    .line 368
    .line 369
    move-object v3, v8

    .line 370
    goto :goto_3

    .line 371
    :cond_12
    move-object v3, v7

    .line 372
    :cond_13
    :goto_3
    invoke-static {v3}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveChipMode$cp(Ljava/lang/String;)V

    .line 373
    .line 374
    .line 375
    const-string v3, "androidTextMode"

    .line 376
    .line 377
    invoke-virtual {p0, v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 378
    .line 379
    .line 380
    move-result-object v3

    .line 381
    if-eqz v3, :cond_16

    .line 382
    .line 383
    invoke-virtual {v3}, Ljava/lang/String;->hashCode()I

    .line 384
    .line 385
    .line 386
    move-result v7

    .line 387
    const v8, -0x5069748f

    .line 388
    .line 389
    .line 390
    if-eq v7, v8, :cond_15

    .line 391
    .line 392
    const v6, -0x28af7669

    .line 393
    .line 394
    .line 395
    if-eq v7, v6, :cond_14

    .line 396
    .line 397
    const v6, 0x5c6f15bf

    .line 398
    .line 399
    .line 400
    if-ne v7, v6, :cond_16

    .line 401
    .line 402
    const-string v6, "running"

    .line 403
    .line 404
    invoke-virtual {v3, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 405
    .line 406
    .line 407
    move-result v6

    .line 408
    if-nez v6, :cond_17

    .line 409
    .line 410
    goto :goto_4

    .line 411
    :cond_14
    const-string v6, "pending"

    .line 412
    .line 413
    invoke-virtual {v3, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 414
    .line 415
    .line 416
    move-result v6

    .line 417
    if-nez v6, :cond_17

    .line 418
    .line 419
    goto :goto_4

    .line 420
    :cond_15
    invoke-virtual {v3, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 421
    .line 422
    .line 423
    move-result v6

    .line 424
    if-nez v6, :cond_17

    .line 425
    .line 426
    :cond_16
    :goto_4
    const-string v3, "overview"

    .line 427
    .line 428
    :cond_17
    invoke-static {v3}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveTextMode$cp(Ljava/lang/String;)V

    .line 429
    .line 430
    .line 431
    const-string v3, "androidTextCustom"

    .line 432
    .line 433
    invoke-virtual {p0, v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 434
    .line 435
    .line 436
    move-result-object v3

    .line 437
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 438
    .line 439
    .line 440
    invoke-static {v3}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveTextTemplate$cp(Ljava/lang/String;)V

    .line 441
    .line 442
    .line 443
    const-string v3, "androidTextLines"

    .line 444
    .line 445
    invoke-virtual {p0, v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 446
    .line 447
    .line 448
    move-result-object v3

    .line 449
    invoke-static {v3, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 450
    .line 451
    .line 452
    move-result v3

    .line 453
    if-nez v3, :cond_18

    .line 454
    .line 455
    const-string v1, "one"

    .line 456
    .line 457
    :cond_18
    invoke-static {v1}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveTextLines$cp(Ljava/lang/String;)V

    .line 458
    .line 459
    .line 460
    const-string v1, "androidSubText"

    .line 461
    .line 462
    invoke-virtual {p0, v1, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 463
    .line 464
    .line 465
    move-result-object v1

    .line 466
    invoke-static {v1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 467
    .line 468
    .line 469
    move-result v1

    .line 470
    if-nez v1, :cond_19

    .line 471
    .line 472
    const-string v0, "off"

    .line 473
    .line 474
    :cond_19
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveSubText$cp(Ljava/lang/String;)V

    .line 475
    .line 476
    .line 477
    const-string v0, "androidActions"

    .line 478
    .line 479
    invoke-virtual {p0, v0, v5}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 480
    .line 481
    .line 482
    move-result v0

    .line 483
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveActions$cp(Z)V

    .line 484
    .line 485
    .line 486
    const-string v0, "androidPrivacy"

    .line 487
    .line 488
    invoke-virtual {p0, v0, v2}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 489
    .line 490
    .line 491
    move-result v0

    .line 492
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLivePrivacy$cp(Z)V

    .line 493
    .line 494
    .line 495
    const-string v0, "androidSampleSession"

    .line 496
    .line 497
    invoke-virtual {p0, v0, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 498
    .line 499
    .line 500
    move-result-object v0

    .line 501
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 502
    .line 503
    .line 504
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveSampleSession$cp(Ljava/lang/String;)V

    .line 505
    .line 506
    .line 507
    const/4 v0, 0x0

    .line 508
    if-eqz p1, :cond_1a

    .line 509
    .line 510
    const-string v1, "logo"

    .line 511
    .line 512
    invoke-virtual {p1, v1}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 513
    .line 514
    .line 515
    move-result-object p1
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 516
    goto :goto_5

    .line 517
    :cond_1a
    move-object p1, v0

    .line 518
    :goto_5
    const-string v1, "rounded"

    .line 519
    .line 520
    if-eqz p1, :cond_1b

    .line 521
    .line 522
    :try_start_3
    const-string v2, "shape"

    .line 523
    .line 524
    invoke-virtual {p1, v2, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 525
    .line 526
    .line 527
    move-result-object v2
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_0

    .line 528
    if-eqz v2, :cond_1b

    .line 529
    .line 530
    move-object v1, v2

    .line 531
    :cond_1b
    const-string v2, "md"

    .line 532
    .line 533
    if-eqz p1, :cond_1c

    .line 534
    .line 535
    :try_start_4
    const-string v3, "radius"

    .line 536
    .line 537
    invoke-virtual {p1, v3, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 538
    .line 539
    .line 540
    move-result-object p1

    .line 541
    if-eqz p1, :cond_1c

    .line 542
    .line 543
    move-object v2, p1

    .line 544
    :cond_1c
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveLogoShape$cp()Ljava/lang/String;

    .line 545
    .line 546
    .line 547
    move-result-object p1

    .line 548
    invoke-virtual {v1, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 549
    .line 550
    .line 551
    move-result p1

    .line 552
    if-eqz p1, :cond_1d

    .line 553
    .line 554
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveLogoRadius$cp()Ljava/lang/String;

    .line 555
    .line 556
    .line 557
    move-result-object p1

    .line 558
    invoke-virtual {v2, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 559
    .line 560
    .line 561
    move-result p1

    .line 562
    if-nez p1, :cond_1e

    .line 563
    .line 564
    :cond_1d
    invoke-static {v1}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveLogoShape$cp(Ljava/lang/String;)V

    .line 565
    .line 566
    .line 567
    invoke-static {v2}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveLogoRadius$cp(Ljava/lang/String;)V

    .line 568
    .line 569
    .line 570
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveLargeIconCache$cp(Landroid/graphics/Bitmap;)V

    .line 571
    .line 572
    .line 573
    :cond_1e
    const-string p1, "logoPath"

    .line 574
    .line 575
    invoke-virtual {p0, p1, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 576
    .line 577
    .line 578
    move-result-object p0

    .line 579
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveLogoPath$cp()Ljava/lang/String;

    .line 580
    .line 581
    .line 582
    move-result-object p1

    .line 583
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 584
    .line 585
    .line 586
    move-result p1

    .line 587
    if-nez p1, :cond_1f

    .line 588
    .line 589
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 590
    .line 591
    .line 592
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveLogoPath$cp(Ljava/lang/String;)V

    .line 593
    .line 594
    .line 595
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveLargeIconCache$cp(Landroid/graphics/Bitmap;)V

    .line 596
    .line 597
    .line 598
    :cond_1f
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 599
    .line 600
    .line 601
    move-result-object p0

    .line 602
    if-eqz p0, :cond_20

    .line 603
    .line 604
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$refreshForegroundNotification(Lcom/dsh/mobile/TaskKeepAliveService;)V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0

    .line 605
    .line 606
    .line 607
    :catch_0
    :cond_20
    return-void

    .line 608
    nop

    .line 609
    :sswitch_data_0
    .sparse-switch
        -0x5069748f -> :sswitch_5
        -0x3532300e -> :sswitch_4
        -0x34e38dd1 -> :sswitch_3
        0x36452d -> :sswitch_2
        0x59a4b87 -> :sswitch_1
        0x5a7510f -> :sswitch_0
    .end sparse-switch
.end method

.method public final canPostPromoted(Landroid/content/Context;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->getPromotedCanPostMethod()Ljava/lang/reflect/Method;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    const/4 v0, 0x0

    .line 9
    if-nez p0, :cond_0

    .line 10
    .line 11
    return v0

    .line 12
    :cond_0
    :try_start_0
    const-string v1, "notification"

    .line 13
    .line 14
    invoke-virtual {p1, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    const/4 v1, 0x0

    .line 19
    invoke-virtual {p0, p1, v1}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    instance-of p1, p0, Ljava/lang/Boolean;

    .line 24
    .line 25
    if-eqz p1, :cond_1

    .line 26
    .line 27
    move-object v1, p0

    .line 28
    check-cast v1, Ljava/lang/Boolean;

    .line 29
    .line 30
    :cond_1
    if-eqz v1, :cond_2

    .line 31
    .line 32
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 33
    .line 34
    .line 35
    move-result p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 36
    return p0

    .line 37
    :catchall_0
    :cond_2
    return v0
.end method

.method public final cleanStaleNotificationChannels(Landroid/content/Context;)I
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 5
    .line 6
    const/16 v1, 0x1a

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    if-ge v0, v1, :cond_0

    .line 10
    .line 11
    return v2

    .line 12
    :cond_0
    const-string v0, "notification"

    .line 13
    .line 14
    invoke-virtual {p1, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    check-cast v0, Landroid/app/NotificationManager;

    .line 22
    .line 23
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelSuffix(Landroid/content/Context;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    invoke-direct {p0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelIds(Ljava/lang/String;)Ljava/util/List;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    invoke-static {v1}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    invoke-static {v0}, Lzv2;->f(Landroid/app/NotificationManager;)Ljava/util/List;

    .line 36
    .line 37
    .line 38
    move-result-object v3

    .line 39
    invoke-interface {v3}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 40
    .line 41
    .line 42
    move-result-object v3

    .line 43
    move v4, v2

    .line 44
    :catch_0
    :cond_1
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 45
    .line 46
    .line 47
    move-result v5

    .line 48
    if-eqz v5, :cond_2

    .line 49
    .line 50
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v5

    .line 54
    invoke-static {v5}, Lzv2;->a(Ljava/lang/Object;)Landroid/app/NotificationChannel;

    .line 55
    .line 56
    .line 57
    move-result-object v5

    .line 58
    invoke-static {v5}, Lta2;->i(Landroid/app/NotificationChannel;)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v6

    .line 62
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    const-string v7, "dsh_task_"

    .line 66
    .line 67
    invoke-static {v6, v7, v2}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 68
    .line 69
    .line 70
    move-result v6

    .line 71
    if-eqz v6, :cond_1

    .line 72
    .line 73
    invoke-static {v5}, Lta2;->z(Landroid/app/NotificationChannel;)Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v6

    .line 77
    invoke-interface {v1, v6}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    move-result v6

    .line 81
    if-nez v6, :cond_1

    .line 82
    .line 83
    :try_start_0
    invoke-static {v5}, Lta2;->z(Landroid/app/NotificationChannel;)Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object v5

    .line 87
    invoke-static {v0, v5}, Lta2;->l(Landroid/app/NotificationManager;Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 88
    .line 89
    .line 90
    add-int/lit8 v4, v4, 0x1

    .line 91
    .line 92
    goto :goto_0

    .line 93
    :cond_2
    if-lez v4, :cond_3

    .line 94
    .line 95
    const/4 v0, 0x0

    .line 96
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setBuiltChannelsFor$cp(Ljava/lang/String;)V

    .line 97
    .line 98
    .line 99
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->ensureChannels(Landroid/content/Context;)V

    .line 100
    .line 101
    .line 102
    :cond_3
    return v4
.end method

.method public final clearNotificationDebugLog()V
    .locals 1

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$getNotifyDebugLines$p()Lpa;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    monitor-enter p0

    .line 6
    :try_start_0
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$getNotifyDebugLines$p()Lpa;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-virtual {v0}, Lpa;->clear()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 11
    .line 12
    .line 13
    monitor-exit p0

    .line 14
    return-void

    .line 15
    :catchall_0
    move-exception v0

    .line 16
    monitor-exit p0

    .line 17
    throw v0
.end method

.method public final clearOutbox(Landroid/content/Context;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    if-eqz p0, :cond_0

    .line 9
    .line 10
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$clearOutboxEntries(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 11
    .line 12
    .line 13
    :cond_0
    :try_start_0
    sget-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 14
    .line 15
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/KeepAliveConfigStore;->load(Landroid/content/Context;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 19
    goto :goto_0

    .line 20
    :catch_0
    const/4 p0, 0x0

    .line 21
    :goto_0
    if-eqz p0, :cond_1

    .line 22
    .line 23
    :try_start_1
    invoke-static {p0}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    const-string v1, "["

    .line 32
    .line 33
    const/4 v2, 0x0

    .line 34
    invoke-static {v0, v1, v2}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    if-nez v0, :cond_1

    .line 39
    .line 40
    new-instance v0, Lorg/json/JSONObject;

    .line 41
    .line 42
    invoke-direct {v0, p0}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    const-string p0, "outbox"

    .line 46
    .line 47
    new-instance v1, Lorg/json/JSONObject;

    .line 48
    .line 49
    invoke-direct {v1}, Lorg/json/JSONObject;-><init>()V

    .line 50
    .line 51
    .line 52
    const-string v2, "entries"

    .line 53
    .line 54
    new-instance v3, Lorg/json/JSONArray;

    .line 55
    .line 56
    invoke-direct {v3}, Lorg/json/JSONArray;-><init>()V

    .line 57
    .line 58
    .line 59
    invoke-virtual {v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 60
    .line 61
    .line 62
    move-result-object v1

    .line 63
    invoke-virtual {v0, p0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 64
    .line 65
    .line 66
    sget-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 67
    .line 68
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object v0

    .line 72
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 73
    .line 74
    .line 75
    invoke-virtual {p0, p1, v0}, Lcom/dsh/mobile/KeepAliveConfigStore;->save(Landroid/content/Context;Ljava/lang/String;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 76
    .line 77
    .line 78
    goto :goto_1

    .line 79
    :catch_1
    move-exception p0

    .line 80
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    const-string p1, "outbox clear persist failed: "

    .line 85
    .line 86
    const-string v0, "DSH-TaskMonitor"

    .line 87
    .line 88
    invoke-static {p1, p0, v0}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    :cond_1
    :goto_1
    return-void
.end method

.method public final clearStaleTaskNotifications(Landroid/content/Context;Ljava/util/Set;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-interface {p2}, Ljava/util/Set;->isEmpty()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_3

    .line 12
    .line 13
    :try_start_0
    const-string v0, "notification"

    .line 14
    .line 15
    invoke-virtual {p1, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    check-cast v0, Landroid/app/NotificationManager;

    .line 23
    .line 24
    invoke-virtual {v0}, Landroid/app/NotificationManager;->getActiveNotifications()[Landroid/service/notification/StatusBarNotification;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    new-instance v2, Ljava/util/ArrayList;

    .line 32
    .line 33
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 34
    .line 35
    .line 36
    array-length v3, v1

    .line 37
    const/4 v4, 0x0

    .line 38
    :goto_0
    if-ge v4, v3, :cond_0

    .line 39
    .line 40
    aget-object v5, v1, v4

    .line 41
    .line 42
    invoke-virtual {v5}, Landroid/service/notification/StatusBarNotification;->getId()I

    .line 43
    .line 44
    .line 45
    move-result v5

    .line 46
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 47
    .line 48
    .line 49
    move-result-object v5

    .line 50
    invoke-virtual {v2, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    add-int/lit8 v4, v4, 0x1

    .line 54
    .line 55
    goto :goto_0

    .line 56
    :cond_0
    invoke-static {v2}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    new-instance v2, Lmc2;

    .line 61
    .line 62
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 63
    .line 64
    .line 65
    invoke-interface {p2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 66
    .line 67
    .line 68
    move-result-object v3

    .line 69
    :goto_1
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 70
    .line 71
    .line 72
    move-result v4

    .line 73
    if-eqz v4, :cond_1

    .line 74
    .line 75
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object v4

    .line 79
    check-cast v4, Ljava/lang/String;

    .line 80
    .line 81
    const-string v5, "pending"

    .line 82
    .line 83
    invoke-static {v1, v0, v2, v4, v5}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->clearStaleTaskNotifications$cancel(Ljava/util/Set;Landroid/app/NotificationManager;Lmc2;Ljava/lang/String;Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    goto :goto_1

    .line 87
    :cond_1
    iget-boolean v1, v2, Lmc2;->W:Z

    .line 88
    .line 89
    if-eqz v1, :cond_3

    .line 90
    .line 91
    new-instance v1, Ljava/util/ArrayList;

    .line 92
    .line 93
    const/16 v2, 0xa

    .line 94
    .line 95
    invoke-static {p2, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 96
    .line 97
    .line 98
    move-result v2

    .line 99
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 100
    .line 101
    .line 102
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 103
    .line 104
    .line 105
    move-result-object p2

    .line 106
    :goto_2
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 107
    .line 108
    .line 109
    move-result v2

    .line 110
    if-eqz v2, :cond_2

    .line 111
    .line 112
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object v2

    .line 116
    check-cast v2, Ljava/lang/String;

    .line 117
    .line 118
    const/16 v3, 0x3a

    .line 119
    .line 120
    invoke-static {v3, v2}, Lrq2;->P(CLjava/lang/String;)Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object v2

    .line 124
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 125
    .line 126
    .line 127
    goto :goto_2

    .line 128
    :cond_2
    invoke-static {v1}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 129
    .line 130
    .line 131
    move-result-object p2

    .line 132
    invoke-interface {p2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 133
    .line 134
    .line 135
    move-result-object p2

    .line 136
    :goto_3
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 137
    .line 138
    .line 139
    move-result v1

    .line 140
    if-eqz v1, :cond_3

    .line 141
    .line 142
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 143
    .line 144
    .line 145
    move-result-object v1

    .line 146
    check-cast v1, Ljava/lang/String;

    .line 147
    .line 148
    invoke-direct {p0, p1, v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->postGroupSummary(Landroid/content/Context;Landroid/app/NotificationManager;Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 149
    .line 150
    .line 151
    goto :goto_3

    .line 152
    :cond_3
    return-void

    .line 153
    :catchall_0
    move-exception p0

    .line 154
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 155
    .line 156
    .line 157
    move-result-object p0

    .line 158
    const-string p1, "clear stale notifications failed: "

    .line 159
    .line 160
    const-string p2, "DSH-TaskMonitor"

    .line 161
    .line 162
    invoke-static {p1, p0, p2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    return-void
.end method

.method public final clearTaskNotifications(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)V
    .locals 5

    .line 1
    const-string v0, ":"

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-static {p2}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    if-eqz v1, :cond_0

    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    if-eqz v1, :cond_1

    .line 24
    .line 25
    invoke-static {v1}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getHandler$p(Lcom/dsh/mobile/TaskKeepAliveService;)Landroid/os/Handler;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    new-instance v3, Lwv2;

    .line 30
    .line 31
    invoke-direct {v3, v1, p3, p2}, Lwv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v2, v3}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 35
    .line 36
    .line 37
    :cond_1
    :try_start_0
    const-string v1, "notification"

    .line 38
    .line 39
    invoke-virtual {p1, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    check-cast v1, Landroid/app/NotificationManager;

    .line 47
    .line 48
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getNOTIFICATION_KINDS$cp()Ljava/util/List;

    .line 49
    .line 50
    .line 51
    move-result-object v2

    .line 52
    invoke-interface {v2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 53
    .line 54
    .line 55
    move-result-object v2

    .line 56
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 57
    .line 58
    .line 59
    move-result v3

    .line 60
    if-eqz v3, :cond_2

    .line 61
    .line 62
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 63
    .line 64
    .line 65
    move-result-object v3

    .line 66
    check-cast v3, Ljava/lang/String;

    .line 67
    .line 68
    new-instance v4, Ljava/lang/StringBuilder;

    .line 69
    .line 70
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 71
    .line 72
    .line 73
    invoke-virtual {v4, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    invoke-virtual {v4, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object v3

    .line 92
    invoke-direct {p0, v3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notificationSlot(Ljava/lang/String;)I

    .line 93
    .line 94
    .line 95
    move-result v3

    .line 96
    invoke-virtual {v1, v3}, Landroid/app/NotificationManager;->cancel(I)V

    .line 97
    .line 98
    .line 99
    goto :goto_0

    .line 100
    :cond_2
    invoke-direct {p0, p1, v1, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->postGroupSummary(Landroid/content/Context;Landroid/app/NotificationManager;Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 101
    .line 102
    .line 103
    return-void

    .line 104
    :catch_0
    move-exception p0

    .line 105
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    const-string p1, "clear task notifications failed: "

    .line 110
    .line 111
    const-string p2, "DSH-TaskMonitor"

    .line 112
    .line 113
    invoke-static {p1, p0, p2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 114
    .line 115
    .line 116
    return-void
.end method

.method public final debugInfoJson(Landroid/content/Context;)Ljava/lang/String;
    .locals 10

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "notification"

    .line 5
    .line 6
    invoke-virtual {p1, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    check-cast v0, Landroid/app/NotificationManager;

    .line 14
    .line 15
    new-instance v1, Lorg/json/JSONObject;

    .line 16
    .line 17
    invoke-direct {v1}, Lorg/json/JSONObject;-><init>()V

    .line 18
    .line 19
    .line 20
    const-string v2, "enabled"

    .line 21
    .line 22
    invoke-virtual {v0}, Landroid/app/NotificationManager;->areNotificationsEnabled()Z

    .line 23
    .line 24
    .line 25
    move-result v3

    .line 26
    invoke-virtual {v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 27
    .line 28
    .line 29
    const-string v2, "sdkInt"

    .line 30
    .line 31
    sget v3, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 32
    .line 33
    invoke-virtual {v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 34
    .line 35
    .line 36
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 37
    .line 38
    .line 39
    move-result-object v2

    .line 40
    const/4 v3, 0x1

    .line 41
    const/4 v4, 0x0

    .line 42
    if-eqz v2, :cond_0

    .line 43
    .line 44
    move v2, v3

    .line 45
    goto :goto_0

    .line 46
    :cond_0
    move v2, v4

    .line 47
    :goto_0
    const-string v5, "serviceAlive"

    .line 48
    .line 49
    invoke-virtual {v1, v5, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 50
    .line 51
    .line 52
    const-string v2, "foreground"

    .line 53
    .line 54
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getForegroundState$cp()Z

    .line 55
    .line 56
    .line 57
    move-result v5

    .line 58
    invoke-virtual {v1, v2, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 59
    .line 60
    .line 61
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    if-eqz v2, :cond_1

    .line 66
    .line 67
    invoke-static {v2}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getConfigs$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/List;

    .line 68
    .line 69
    .line 70
    move-result-object v2

    .line 71
    if-eqz v2, :cond_1

    .line 72
    .line 73
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 74
    .line 75
    .line 76
    move-result v2

    .line 77
    goto :goto_1

    .line 78
    :cond_1
    move v2, v4

    .line 79
    :goto_1
    const-string v5, "configs"

    .line 80
    .line 81
    invoke-virtual {v1, v5, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 82
    .line 83
    .line 84
    new-instance v2, Lorg/json/JSONArray;

    .line 85
    .line 86
    invoke-direct {v2}, Lorg/json/JSONArray;-><init>()V

    .line 87
    .line 88
    .line 89
    :try_start_0
    invoke-virtual {v0}, Landroid/app/NotificationManager;->getActiveNotifications()[Landroid/service/notification/StatusBarNotification;

    .line 90
    .line 91
    .line 92
    move-result-object v5

    .line 93
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 94
    .line 95
    .line 96
    array-length v6, v5

    .line 97
    move v7, v4

    .line 98
    :goto_2
    if-ge v7, v6, :cond_2

    .line 99
    .line 100
    aget-object v8, v5, v7

    .line 101
    .line 102
    invoke-virtual {v8}, Landroid/service/notification/StatusBarNotification;->getId()I

    .line 103
    .line 104
    .line 105
    move-result v8

    .line 106
    invoke-virtual {v2, v8}, Lorg/json/JSONArray;->put(I)Lorg/json/JSONArray;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 107
    .line 108
    .line 109
    add-int/lit8 v7, v7, 0x1

    .line 110
    .line 111
    goto :goto_2

    .line 112
    :catch_0
    :cond_2
    const-string v5, "activeIds"

    .line 113
    .line 114
    invoke-virtual {v1, v5, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 115
    .line 116
    .line 117
    new-instance v2, Lorg/json/JSONArray;

    .line 118
    .line 119
    invoke-direct {v2}, Lorg/json/JSONArray;-><init>()V

    .line 120
    .line 121
    .line 122
    sget v5, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 123
    .line 124
    const/16 v6, 0x1a

    .line 125
    .line 126
    if-lt v5, v6, :cond_5

    .line 127
    .line 128
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->keepaliveChannelId(Landroid/content/Context;)Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object v5

    .line 132
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->doneChannelId(Landroid/content/Context;)Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object v6

    .line 136
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->attentionChannelId(Landroid/content/Context;)Ljava/lang/String;

    .line 137
    .line 138
    .line 139
    move-result-object v7

    .line 140
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveChannelId(Landroid/content/Context;)Ljava/lang/String;

    .line 141
    .line 142
    .line 143
    move-result-object v8

    .line 144
    filled-new-array {v5, v6, v7, v8}, [Ljava/lang/String;

    .line 145
    .line 146
    .line 147
    move-result-object v5

    .line 148
    invoke-static {v5}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 149
    .line 150
    .line 151
    move-result-object v5

    .line 152
    invoke-interface {v5}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 153
    .line 154
    .line 155
    move-result-object v5

    .line 156
    :goto_3
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 157
    .line 158
    .line 159
    move-result v6

    .line 160
    if-eqz v6, :cond_5

    .line 161
    .line 162
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 163
    .line 164
    .line 165
    move-result-object v6

    .line 166
    check-cast v6, Ljava/lang/String;

    .line 167
    .line 168
    invoke-static {v0, v6}, Lta2;->f(Landroid/app/NotificationManager;Ljava/lang/String;)Landroid/app/NotificationChannel;

    .line 169
    .line 170
    .line 171
    move-result-object v7

    .line 172
    new-instance v8, Lorg/json/JSONObject;

    .line 173
    .line 174
    invoke-direct {v8}, Lorg/json/JSONObject;-><init>()V

    .line 175
    .line 176
    .line 177
    const-string v9, "id"

    .line 178
    .line 179
    invoke-virtual {v8, v9, v6}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 180
    .line 181
    .line 182
    move-result-object v6

    .line 183
    if-eqz v7, :cond_3

    .line 184
    .line 185
    invoke-static {v7}, Lta2;->y(Landroid/app/NotificationChannel;)I

    .line 186
    .line 187
    .line 188
    move-result v8

    .line 189
    goto :goto_4

    .line 190
    :cond_3
    const/4 v8, -0x1

    .line 191
    :goto_4
    const-string v9, "importance"

    .line 192
    .line 193
    invoke-virtual {v6, v9, v8}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 194
    .line 195
    .line 196
    move-result-object v6

    .line 197
    if-eqz v7, :cond_4

    .line 198
    .line 199
    invoke-static {v7}, Lta2;->y(Landroid/app/NotificationChannel;)I

    .line 200
    .line 201
    .line 202
    move-result v7

    .line 203
    if-nez v7, :cond_4

    .line 204
    .line 205
    move v7, v3

    .line 206
    goto :goto_5

    .line 207
    :cond_4
    move v7, v4

    .line 208
    :goto_5
    const-string v8, "blocked"

    .line 209
    .line 210
    invoke-virtual {v6, v8, v7}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 211
    .line 212
    .line 213
    move-result-object v6

    .line 214
    invoke-virtual {v2, v6}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 215
    .line 216
    .line 217
    goto :goto_3

    .line 218
    :cond_5
    const-string v0, "channels"

    .line 219
    .line 220
    invoke-virtual {v1, v0, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 221
    .line 222
    .line 223
    const-string v0, "liveSupported"

    .line 224
    .line 225
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveUpdateSupported()Z

    .line 226
    .line 227
    .line 228
    move-result v2

    .line 229
    invoke-virtual {v1, v0, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 230
    .line 231
    .line 232
    const-string v0, "liveAllowed"

    .line 233
    .line 234
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->canPostPromoted(Landroid/content/Context;)Z

    .line 235
    .line 236
    .line 237
    move-result v2

    .line 238
    invoke-virtual {v1, v0, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 239
    .line 240
    .line 241
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLivePromoted$cp()Ljava/lang/Boolean;

    .line 242
    .line 243
    .line 244
    move-result-object v0

    .line 245
    if-eqz v0, :cond_6

    .line 246
    .line 247
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 248
    .line 249
    .line 250
    move-result v0

    .line 251
    goto :goto_6

    .line 252
    :cond_6
    move v0, v4

    .line 253
    :goto_6
    const-string v2, "livePromoted"

    .line 254
    .line 255
    invoke-virtual {v1, v2, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 256
    .line 257
    .line 258
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveProbed$cp()Ljava/lang/Boolean;

    .line 259
    .line 260
    .line 261
    move-result-object v0

    .line 262
    if-nez v0, :cond_7

    .line 263
    .line 264
    sget-object v0, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 265
    .line 266
    :cond_7
    const-string v2, "liveProbed"

    .line 267
    .line 268
    invoke-virtual {v1, v2, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 269
    .line 270
    .line 271
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveChannelId(Landroid/content/Context;)Ljava/lang/String;

    .line 272
    .line 273
    .line 274
    move-result-object v0

    .line 275
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->isChannelSilenced(Landroid/content/Context;Ljava/lang/String;)Z

    .line 276
    .line 277
    .line 278
    move-result p0

    .line 279
    const-string p1, "liveChannelSilenced"

    .line 280
    .line 281
    invoke-virtual {v1, p1, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 282
    .line 283
    .line 284
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getShownRunningCount$cp()I

    .line 285
    .line 286
    .line 287
    move-result p0

    .line 288
    if-gez p0, :cond_8

    .line 289
    .line 290
    move p0, v4

    .line 291
    :cond_8
    const-string p1, "liveRunning"

    .line 292
    .line 293
    invoke-virtual {v1, p1, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 294
    .line 295
    .line 296
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getShownPendingCount$cp()I

    .line 297
    .line 298
    .line 299
    move-result p0

    .line 300
    if-ltz p0, :cond_9

    .line 301
    .line 302
    move v4, p0

    .line 303
    :cond_9
    const-string p0, "livePending"

    .line 304
    .line 305
    invoke-virtual {v1, p0, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 306
    .line 307
    .line 308
    invoke-virtual {v1}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 309
    .line 310
    .line 311
    move-result-object p0

    .line 312
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 313
    .line 314
    .line 315
    return-object p0
.end method

.method public final entriesJsonOf$com_dsh_mobile_app_directRelease(Ljava/util/List;)Lorg/json/JSONArray;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;)",
            "Lorg/json/JSONArray;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lorg/json/JSONArray;

    .line 5
    .line 6
    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V

    .line 7
    .line 8
    .line 9
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    if-eqz v1, :cond_0

    .line 18
    .line 19
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 24
    .line 25
    invoke-virtual {p0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->entryJson$com_dsh_mobile_app_directRelease(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)Lorg/json/JSONObject;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    invoke-virtual {v0, v1}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 30
    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_0
    return-object v0
.end method

.method public final entryJson$com_dsh_mobile_app_directRelease(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)Lorg/json/JSONObject;
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lorg/json/JSONObject;

    .line 5
    .line 6
    invoke-direct {p0}, Lorg/json/JSONObject;-><init>()V

    .line 7
    .line 8
    .line 9
    const-string v0, "id"

    .line 10
    .line 11
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    const-string v0, "scope"

    .line 20
    .line 21
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getScope()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    const-string v0, "sessionId"

    .line 30
    .line 31
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getSessionId()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    const-string v0, "text"

    .line 40
    .line 41
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getText()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    const-string v0, "createdAt"

    .line 50
    .line 51
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getCreatedAt()J

    .line 52
    .line 53
    .line 54
    move-result-wide v1

    .line 55
    invoke-virtual {p0, v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    const-string v0, "attempts"

    .line 60
    .line 61
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getAttempts()I

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    const-string v0, "nextAt"

    .line 70
    .line 71
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getNextAt()J

    .line 72
    .line 73
    .line 74
    move-result-wide v1

    .line 75
    invoke-virtual {p0, v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    const-string v0, "state"

    .line 80
    .line 81
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getState()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v1

    .line 85
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getSubagentParentId()Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object v0

    .line 93
    if-eqz v0, :cond_0

    .line 94
    .line 95
    const-string v1, "subagentParentId"

    .line 96
    .line 97
    invoke-virtual {p0, v1, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 98
    .line 99
    .line 100
    :cond_0
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getMode()Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object v0

    .line 104
    if-eqz v0, :cond_1

    .line 105
    .line 106
    const-string v1, "mode"

    .line 107
    .line 108
    invoke-virtual {p0, v1, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 109
    .line 110
    .line 111
    :cond_1
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getSeq()Ljava/lang/Long;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    if-eqz v0, :cond_2

    .line 116
    .line 117
    invoke-virtual {v0}, Ljava/lang/Number;->longValue()J

    .line 118
    .line 119
    .line 120
    move-result-wide v0

    .line 121
    const-string v2, "seq"

    .line 122
    .line 123
    invoke-virtual {p0, v2, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 124
    .line 125
    .line 126
    :cond_2
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getLocalSeq()Ljava/lang/Long;

    .line 127
    .line 128
    .line 129
    move-result-object v0

    .line 130
    if-eqz v0, :cond_3

    .line 131
    .line 132
    invoke-virtual {v0}, Ljava/lang/Number;->longValue()J

    .line 133
    .line 134
    .line 135
    move-result-wide v0

    .line 136
    const-string v2, "localSeq"

    .line 137
    .line 138
    invoke-virtual {p0, v2, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 139
    .line 140
    .line 141
    :cond_3
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getModelProvider()Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object v0

    .line 145
    if-eqz v0, :cond_5

    .line 146
    .line 147
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 148
    .line 149
    .line 150
    move-result v0

    .line 151
    if-nez v0, :cond_5

    .line 152
    .line 153
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getModelId()Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object v0

    .line 157
    if-eqz v0, :cond_5

    .line 158
    .line 159
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 160
    .line 161
    .line 162
    move-result v0

    .line 163
    if-nez v0, :cond_5

    .line 164
    .line 165
    new-instance v0, Lorg/json/JSONObject;

    .line 166
    .line 167
    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 168
    .line 169
    .line 170
    const-string v1, "provider"

    .line 171
    .line 172
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getModelProvider()Ljava/lang/String;

    .line 173
    .line 174
    .line 175
    move-result-object v2

    .line 176
    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 177
    .line 178
    .line 179
    move-result-object v0

    .line 180
    const-string v1, "model"

    .line 181
    .line 182
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getModelId()Ljava/lang/String;

    .line 183
    .line 184
    .line 185
    move-result-object v2

    .line 186
    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 187
    .line 188
    .line 189
    move-result-object v0

    .line 190
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getModelEffort()Ljava/lang/String;

    .line 191
    .line 192
    .line 193
    move-result-object v1

    .line 194
    if-eqz v1, :cond_4

    .line 195
    .line 196
    const-string v2, "reasoningEffort"

    .line 197
    .line 198
    invoke-virtual {v0, v2, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 199
    .line 200
    .line 201
    :cond_4
    const-string v1, "modelSelection"

    .line 202
    .line 203
    invoke-virtual {p0, v1, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 204
    .line 205
    .line 206
    :cond_5
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getLastError()Ljava/lang/String;

    .line 207
    .line 208
    .line 209
    move-result-object v0

    .line 210
    if-eqz v0, :cond_6

    .line 211
    .line 212
    const-string v1, "lastError"

    .line 213
    .line 214
    invoke-virtual {p0, v1, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 215
    .line 216
    .line 217
    :cond_6
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getInflightSince()J

    .line 218
    .line 219
    .line 220
    move-result-wide v0

    .line 221
    const-wide/16 v2, 0x0

    .line 222
    .line 223
    cmp-long v0, v0, v2

    .line 224
    .line 225
    if-lez v0, :cond_7

    .line 226
    .line 227
    const-string v0, "inflightSince"

    .line 228
    .line 229
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getInflightSince()J

    .line 230
    .line 231
    .line 232
    move-result-wide v1

    .line 233
    invoke-virtual {p0, v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 234
    .line 235
    .line 236
    :cond_7
    new-instance v0, Lorg/json/JSONArray;

    .line 237
    .line 238
    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V

    .line 239
    .line 240
    .line 241
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getAttachments()Ljava/util/List;

    .line 242
    .line 243
    .line 244
    move-result-object p1

    .line 245
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 246
    .line 247
    .line 248
    move-result-object p1

    .line 249
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 250
    .line 251
    .line 252
    move-result v1

    .line 253
    if-eqz v1, :cond_8

    .line 254
    .line 255
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 256
    .line 257
    .line 258
    move-result-object v1

    .line 259
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;

    .line 260
    .line 261
    new-instance v2, Lorg/json/JSONObject;

    .line 262
    .line 263
    invoke-direct {v2}, Lorg/json/JSONObject;-><init>()V

    .line 264
    .line 265
    .line 266
    const-string v3, "mediaType"

    .line 267
    .line 268
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;->getMediaType()Ljava/lang/String;

    .line 269
    .line 270
    .line 271
    move-result-object v4

    .line 272
    invoke-virtual {v2, v3, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 273
    .line 274
    .line 275
    move-result-object v2

    .line 276
    const-string v3, "uri"

    .line 277
    .line 278
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;->getUri()Ljava/lang/String;

    .line 279
    .line 280
    .line 281
    move-result-object v4

    .line 282
    invoke-virtual {v2, v3, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 283
    .line 284
    .line 285
    move-result-object v2

    .line 286
    const-string v3, "name"

    .line 287
    .line 288
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;->getName()Ljava/lang/String;

    .line 289
    .line 290
    .line 291
    move-result-object v1

    .line 292
    invoke-virtual {v2, v3, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 293
    .line 294
    .line 295
    move-result-object v1

    .line 296
    invoke-virtual {v0, v1}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 297
    .line 298
    .line 299
    goto :goto_0

    .line 300
    :cond_8
    const-string p1, "attachments"

    .line 301
    .line 302
    invoke-virtual {p0, p1, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 303
    .line 304
    .line 305
    return-object p0
.end method

.method public final l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->storedLanguage(Landroid/content/Context;)Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    if-nez p0, :cond_0

    .line 9
    .line 10
    return-object p1

    .line 11
    :cond_0
    new-instance v0, Landroid/content/res/Configuration;

    .line 12
    .line 13
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    invoke-virtual {v1}, Landroid/content/res/Resources;->getConfiguration()Landroid/content/res/Configuration;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-direct {v0, v1}, Landroid/content/res/Configuration;-><init>(Landroid/content/res/Configuration;)V

    .line 22
    .line 23
    .line 24
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 25
    .line 26
    invoke-direct {v1, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->localeOf(Ljava/lang/String;)Ljava/util/Locale;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-virtual {v0, p0}, Landroid/content/res/Configuration;->setLocale(Ljava/util/Locale;)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {p1, v0}, Landroid/content/Context;->createConfigurationContext(Landroid/content/res/Configuration;)Landroid/content/Context;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    return-object p0
.end method

.method public final livePreviewJson(Landroid/content/Context;)Ljava/lang/String;
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 5
    .line 6
    .line 7
    move-result-object v1

    .line 8
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveTitleOverride$cp()Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-lez v0, :cond_0

    .line 17
    .line 18
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveTitleOverride$cp()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    :goto_0
    move-object v6, v0

    .line 23
    goto :goto_1

    .line 24
    :cond_0
    sget v0, Lcom/dsh/mobile/R$string;->app_name:I

    .line 25
    .line 26
    invoke-virtual {v1, v0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    goto :goto_0

    .line 34
    :goto_1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveSampleSession$cp()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v7

    .line 38
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLivePrivacy$cp()Z

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    if-eqz v0, :cond_1

    .line 43
    .line 44
    const/4 v0, 0x2

    .line 45
    const/4 v2, 0x0

    .line 46
    invoke-direct {p0, v1, v0, v2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->overviewText(Landroid/content/Context;II)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    move-object v8, v0

    .line 51
    move-object v0, p0

    .line 52
    move-object p0, v8

    .line 53
    goto :goto_4

    .line 54
    :cond_1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveRunningTitle$cp()Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object v0

    .line 58
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 59
    .line 60
    .line 61
    move-result v2

    .line 62
    if-nez v2, :cond_2

    .line 63
    .line 64
    move-object v4, v7

    .line 65
    goto :goto_2

    .line 66
    :cond_2
    move-object v4, v0

    .line 67
    :goto_2
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLivePendingTitle$cp()Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object v0

    .line 71
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 72
    .line 73
    .line 74
    move-result v2

    .line 75
    if-nez v2, :cond_3

    .line 76
    .line 77
    move-object v5, v7

    .line 78
    goto :goto_3

    .line 79
    :cond_3
    move-object v5, v0

    .line 80
    :goto_3
    const/4 v2, 0x2

    .line 81
    const/4 v3, 0x0

    .line 82
    move-object v0, p0

    .line 83
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveBodyText(Landroid/content/Context;IILjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    :goto_4
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveTextLines$cp()Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object v2

    .line 91
    const-string v3, "multi"

    .line 92
    .line 93
    invoke-static {v2, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 94
    .line 95
    .line 96
    move-result v2

    .line 97
    if-eqz v2, :cond_5

    .line 98
    .line 99
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveTitleList$cp()Ljava/util/List;

    .line 100
    .line 101
    .line 102
    move-result-object v2

    .line 103
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 104
    .line 105
    .line 106
    move-result v3

    .line 107
    if-eqz v3, :cond_4

    .line 108
    .line 109
    invoke-static {v7}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 110
    .line 111
    .line 112
    move-result-object v2

    .line 113
    :cond_4
    invoke-direct {v0, p0, v2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveBodyMultiline(Ljava/lang/String;Ljava/util/List;)Ljava/lang/String;

    .line 114
    .line 115
    .line 116
    move-result-object p0

    .line 117
    :cond_5
    move-object v4, p0

    .line 118
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationInfo()Landroid/content/pm/ApplicationInfo;

    .line 119
    .line 120
    .line 121
    move-result-object p0

    .line 122
    invoke-virtual {p1}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 123
    .line 124
    .line 125
    move-result-object v2

    .line 126
    invoke-virtual {p0, v2}, Landroid/content/pm/PackageItemInfo;->loadLabel(Landroid/content/pm/PackageManager;)Ljava/lang/CharSequence;

    .line 127
    .line 128
    .line 129
    move-result-object p0

    .line 130
    if-eqz p0, :cond_6

    .line 131
    .line 132
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object p0

    .line 136
    if-nez p0, :cond_7

    .line 137
    .line 138
    :cond_6
    sget p0, Lcom/dsh/mobile/R$string;->app_name:I

    .line 139
    .line 140
    invoke-virtual {v1, p0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 141
    .line 142
    .line 143
    move-result-object p0

    .line 144
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 145
    .line 146
    .line 147
    :cond_7
    invoke-direct {v0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->statusBarCutout(Landroid/content/Context;)Li12;

    .line 148
    .line 149
    .line 150
    move-result-object v7

    .line 151
    new-instance v2, Lorg/json/JSONObject;

    .line 152
    .line 153
    invoke-direct {v2}, Lorg/json/JSONObject;-><init>()V

    .line 154
    .line 155
    .line 156
    const-string v3, "appName"

    .line 157
    .line 158
    invoke-virtual {v2, v3, v6}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 159
    .line 160
    .line 161
    move-result-object v2

    .line 162
    const-string v3, "appLabel"

    .line 163
    .line 164
    invoke-virtual {v2, v3, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 165
    .line 166
    .line 167
    move-result-object p0

    .line 168
    const-string v2, "text"

    .line 169
    .line 170
    invoke-virtual {p0, v2, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 171
    .line 172
    .line 173
    move-result-object p0

    .line 174
    const-string v2, "timer"

    .line 175
    .line 176
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveStyleTimer$cp()Z

    .line 177
    .line 178
    .line 179
    move-result v3

    .line 180
    invoke-virtual {p0, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 181
    .line 182
    .line 183
    move-result-object p0

    .line 184
    const-string v2, "accent"

    .line 185
    .line 186
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveStyleRunningAccent$cp()Ljava/lang/String;

    .line 187
    .line 188
    .line 189
    move-result-object v3

    .line 190
    invoke-virtual {p0, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 191
    .line 192
    .line 193
    move-result-object p0

    .line 194
    const-string v2, "elapsedMs"

    .line 195
    .line 196
    const v3, 0x31128

    .line 197
    .line 198
    .line 199
    invoke-virtual {p0, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 200
    .line 201
    .line 202
    move-result-object p0

    .line 203
    sget v2, Lcom/dsh/mobile/R$drawable;->ic_stat_task:I

    .line 204
    .line 205
    const/16 v3, 0x60

    .line 206
    .line 207
    invoke-direct {v0, p1, v2, v3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->iconPng(Landroid/content/Context;II)Ljava/lang/String;

    .line 208
    .line 209
    .line 210
    move-result-object v2

    .line 211
    if-nez v2, :cond_8

    .line 212
    .line 213
    sget-object v2, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 214
    .line 215
    :cond_8
    const-string v3, "smallIcon"

    .line 216
    .line 217
    invoke-virtual {p0, v3, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 218
    .line 219
    .line 220
    move-result-object p0

    .line 221
    const/4 v5, 0x0

    .line 222
    const/4 v6, 0x0

    .line 223
    const/4 v2, 0x2

    .line 224
    const/4 v3, 0x0

    .line 225
    invoke-direct/range {v0 .. v6}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->chipTextFor(Landroid/content/Context;IILjava/lang/String;ZZ)Ljava/lang/String;

    .line 226
    .line 227
    .line 228
    move-result-object v2

    .line 229
    const-string v3, "chipText"

    .line 230
    .line 231
    invoke-virtual {p0, v3, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 232
    .line 233
    .line 234
    move-result-object p0

    .line 235
    new-instance v2, Lorg/json/JSONObject;

    .line 236
    .line 237
    invoke-direct {v2}, Lorg/json/JSONObject;-><init>()V

    .line 238
    .line 239
    .line 240
    const-string v3, "side"

    .line 241
    .line 242
    iget-object v4, v7, Li12;->W:Ljava/lang/Object;

    .line 243
    .line 244
    invoke-virtual {v2, v3, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 245
    .line 246
    .line 247
    move-result-object v2

    .line 248
    iget-object v3, v7, Li12;->X:Ljava/lang/Object;

    .line 249
    .line 250
    check-cast v3, Ljava/lang/Number;

    .line 251
    .line 252
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 253
    .line 254
    .line 255
    move-result v3

    .line 256
    const-string v4, "widthDp"

    .line 257
    .line 258
    invoke-virtual {v2, v4, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 259
    .line 260
    .line 261
    move-result-object v2

    .line 262
    const-string v3, "cutout"

    .line 263
    .line 264
    invoke-virtual {p0, v3, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 265
    .line 266
    .line 267
    move-result-object p0

    .line 268
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationInfo()Landroid/content/pm/ApplicationInfo;

    .line 269
    .line 270
    .line 271
    move-result-object v2

    .line 272
    iget v2, v2, Landroid/content/pm/ApplicationInfo;->icon:I

    .line 273
    .line 274
    if-eqz v2, :cond_9

    .line 275
    .line 276
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationInfo()Landroid/content/pm/ApplicationInfo;

    .line 277
    .line 278
    .line 279
    move-result-object v2

    .line 280
    iget v2, v2, Landroid/content/pm/ApplicationInfo;->icon:I

    .line 281
    .line 282
    const/16 v3, 0xc0

    .line 283
    .line 284
    invoke-direct {v0, p1, v2, v3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->iconPng(Landroid/content/Context;II)Ljava/lang/String;

    .line 285
    .line 286
    .line 287
    move-result-object v2

    .line 288
    if-nez v2, :cond_a

    .line 289
    .line 290
    :cond_9
    sget-object v2, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 291
    .line 292
    :cond_a
    const-string v3, "appIcon"

    .line 293
    .line 294
    invoke-virtual {p0, v3, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 295
    .line 296
    .line 297
    move-result-object p0

    .line 298
    invoke-direct {v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveLargeIcon()Landroid/graphics/Bitmap;

    .line 299
    .line 300
    .line 301
    move-result-object v2

    .line 302
    invoke-direct {v0, v2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->bitmapPng(Landroid/graphics/Bitmap;)Ljava/lang/String;

    .line 303
    .line 304
    .line 305
    move-result-object v2

    .line 306
    if-nez v2, :cond_b

    .line 307
    .line 308
    sget-object v2, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 309
    .line 310
    :cond_b
    const-string v3, "logo"

    .line 311
    .line 312
    invoke-virtual {p0, v3, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 313
    .line 314
    .line 315
    move-result-object p0

    .line 316
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveSubText$cp()Ljava/lang/String;

    .line 317
    .line 318
    .line 319
    move-result-object v2

    .line 320
    const-string v3, "devices"

    .line 321
    .line 322
    invoke-static {v2, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 323
    .line 324
    .line 325
    move-result v2

    .line 326
    if-eqz v2, :cond_d

    .line 327
    .line 328
    sget v2, Lcom/dsh/mobile/R$string;->keepalive_subtext_devices:I

    .line 329
    .line 330
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveDeviceCount$cp()I

    .line 331
    .line 332
    .line 333
    move-result v3

    .line 334
    const/4 v4, 0x1

    .line 335
    if-ge v3, v4, :cond_c

    .line 336
    .line 337
    move v3, v4

    .line 338
    :cond_c
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 339
    .line 340
    .line 341
    move-result-object v3

    .line 342
    filled-new-array {v3}, [Ljava/lang/Object;

    .line 343
    .line 344
    .line 345
    move-result-object v3

    .line 346
    invoke-virtual {v1, v2, v3}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 347
    .line 348
    .line 349
    move-result-object v2

    .line 350
    goto :goto_5

    .line 351
    :cond_d
    const-string v2, ""

    .line 352
    .line 353
    :goto_5
    const-string v3, "subText"

    .line 354
    .line 355
    invoke-virtual {p0, v3, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 356
    .line 357
    .line 358
    move-result-object p0

    .line 359
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveActions$cp()Z

    .line 360
    .line 361
    .line 362
    move-result v2

    .line 363
    if-eqz v2, :cond_e

    .line 364
    .line 365
    new-instance v2, Lorg/json/JSONArray;

    .line 366
    .line 367
    invoke-direct {v2}, Lorg/json/JSONArray;-><init>()V

    .line 368
    .line 369
    .line 370
    sget v3, Lcom/dsh/mobile/R$string;->live_action_open:I

    .line 371
    .line 372
    invoke-virtual {v1, v3}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 373
    .line 374
    .line 375
    move-result-object v1

    .line 376
    invoke-virtual {v2, v1}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 377
    .line 378
    .line 379
    move-result-object v1

    .line 380
    goto :goto_6

    .line 381
    :cond_e
    new-instance v1, Lorg/json/JSONArray;

    .line 382
    .line 383
    invoke-direct {v1}, Lorg/json/JSONArray;-><init>()V

    .line 384
    .line 385
    .line 386
    :goto_6
    const-string v2, "actions"

    .line 387
    .line 388
    invoke-virtual {p0, v2, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 389
    .line 390
    .line 391
    move-result-object p0

    .line 392
    const-string v1, "supported"

    .line 393
    .line 394
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveUpdateSupported()Z

    .line 395
    .line 396
    .line 397
    move-result v2

    .line 398
    invoke-virtual {p0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 399
    .line 400
    .line 401
    move-result-object p0

    .line 402
    const-string v1, "allowed"

    .line 403
    .line 404
    invoke-virtual {v0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->canPostPromoted(Landroid/content/Context;)Z

    .line 405
    .line 406
    .line 407
    move-result p1

    .line 408
    invoke-virtual {p0, v1, p1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 409
    .line 410
    .line 411
    move-result-object p0

    .line 412
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLivePromoted$cp()Ljava/lang/Boolean;

    .line 413
    .line 414
    .line 415
    move-result-object p1

    .line 416
    if-nez p1, :cond_f

    .line 417
    .line 418
    sget-object p1, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 419
    .line 420
    :cond_f
    const-string v0, "promoted"

    .line 421
    .line 422
    invoke-virtual {p0, v0, p1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 423
    .line 424
    .line 425
    move-result-object p0

    .line 426
    invoke-virtual {p0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 427
    .line 428
    .line 429
    move-result-object p0

    .line 430
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 431
    .line 432
    .line 433
    return-object p0
.end method

.method public final liveUpdateStatusJson(Landroid/content/Context;)Ljava/lang/String;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lorg/json/JSONObject;

    .line 5
    .line 6
    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 7
    .line 8
    .line 9
    const-string v1, "sdkInt"

    .line 10
    .line 11
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 12
    .line 13
    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    const-string v1, "supported"

    .line 18
    .line 19
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveUpdateSupported()Z

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    const-string v1, "allowed"

    .line 28
    .line 29
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->canPostPromoted(Landroid/content/Context;)Z

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    invoke-virtual {v0, v1, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    const-string p1, "enabled"

    .line 38
    .line 39
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveUpdateEnabled$cp()Z

    .line 40
    .line 41
    .line 42
    move-result v0

    .line 43
    invoke-virtual {p0, p1, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLivePromoted$cp()Ljava/lang/Boolean;

    .line 48
    .line 49
    .line 50
    move-result-object p1

    .line 51
    if-nez p1, :cond_0

    .line 52
    .line 53
    sget-object p1, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 54
    .line 55
    :cond_0
    const-string v0, "promoted"

    .line 56
    .line 57
    invoke-virtual {p0, v0, p1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveProbed$cp()Ljava/lang/Boolean;

    .line 62
    .line 63
    .line 64
    move-result-object p1

    .line 65
    if-nez p1, :cond_1

    .line 66
    .line 67
    sget-object p1, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 68
    .line 69
    :cond_1
    const-string v0, "probed"

    .line 70
    .line 71
    invoke-virtual {p0, v0, p1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    invoke-virtual {p0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 80
    .line 81
    .line 82
    return-object p0
.end method

.method public final liveUpdateSupported()Z
    .locals 2

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x24

    .line 4
    .line 5
    if-lt v0, v1, :cond_0

    .line 6
    .line 7
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->getPromotedSetterMethod()Ljava/lang/reflect/Method;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x1

    .line 14
    return p0

    .line 15
    :cond_0
    const/4 p0, 0x0

    .line 16
    return p0
.end method

.method public final notificationDebugLog()Ljava/lang/String;
    .locals 6

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$getNotifyDebugLines$p()Lpa;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    monitor-enter p0

    .line 6
    :try_start_0
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$getNotifyDebugLines$p()Lpa;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    const-string v1, "\n"

    .line 11
    .line 12
    const/4 v4, 0x0

    .line 13
    const/16 v5, 0x3e

    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    const/4 v3, 0x0

    .line 17
    invoke-static/range {v0 .. v5}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 21
    monitor-exit p0

    .line 22
    return-object v0

    .line 23
    :catchall_0
    move-exception v0

    .line 24
    monitor-exit p0

    .line 25
    throw v0
.end method

.method public final notifyDebugTask(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 11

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
    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual/range {p6 .. p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p2}, Ljava/lang/String;->hashCode()I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    const v1, -0x539f09b5

    .line 24
    .line 25
    .line 26
    if-eq v0, v1, :cond_1

    .line 27
    .line 28
    const v1, -0x4c696bc3

    .line 29
    .line 30
    .line 31
    if-eq v0, v1, :cond_0

    .line 32
    .line 33
    const v1, -0x28af7669

    .line 34
    .line 35
    .line 36
    if-ne v0, v1, :cond_2

    .line 37
    .line 38
    const-string v0, "pending"

    .line 39
    .line 40
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    move-result p2

    .line 44
    if-eqz p2, :cond_2

    .line 45
    .line 46
    sget-object p2, Lcom/dsh/mobile/TaskKeepAliveService$EventKind;->PENDING:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 47
    .line 48
    :goto_0
    move-object v4, p2

    .line 49
    goto :goto_1

    .line 50
    :cond_0
    const-string v0, "failed"

    .line 51
    .line 52
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 53
    .line 54
    .line 55
    move-result p2

    .line 56
    if-eqz p2, :cond_2

    .line 57
    .line 58
    sget-object p2, Lcom/dsh/mobile/TaskKeepAliveService$EventKind;->FAILED:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 59
    .line 60
    goto :goto_0

    .line 61
    :cond_1
    const-string v0, "completed"

    .line 62
    .line 63
    invoke-virtual {p2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    move-result p2

    .line 67
    if-eqz p2, :cond_2

    .line 68
    .line 69
    sget-object p2, Lcom/dsh/mobile/TaskKeepAliveService$EventKind;->COMPLETED:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 70
    .line 71
    goto :goto_0

    .line 72
    :goto_1
    invoke-static {p3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 73
    .line 74
    .line 75
    move-result p2

    .line 76
    if-eqz p2, :cond_3

    .line 77
    .line 78
    :cond_2
    return-void

    .line 79
    :cond_3
    invoke-static/range {p6 .. p6}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 80
    .line 81
    .line 82
    move-result p2

    .line 83
    if-nez p2, :cond_4

    .line 84
    .line 85
    move-object/from16 v6, p6

    .line 86
    .line 87
    goto :goto_2

    .line 88
    :cond_4
    const/4 p2, 0x0

    .line 89
    move-object v6, p2

    .line 90
    :goto_2
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;

    .line 91
    .line 92
    const/4 v7, 0x0

    .line 93
    const/4 v8, 0x0

    .line 94
    const/16 v9, 0xc0

    .line 95
    .line 96
    const/4 v10, 0x0

    .line 97
    move-object v2, p4

    .line 98
    move-object v3, p3

    .line 99
    move-object v1, p4

    .line 100
    move-object/from16 v5, p5

    .line 101
    .line 102
    invoke-direct/range {v0 .. v10}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 103
    .line 104
    .line 105
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notifyEvent(Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;)Z

    .line 106
    .line 107
    .line 108
    return-void
.end method

.method public final notifyDone(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Z
    .locals 4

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
    const/4 v0, 0x0

    .line 11
    :try_start_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->ensureChannels(Landroid/content/Context;)V

    .line 12
    .line 13
    .line 14
    const-string v1, "notification"

    .line 15
    .line 16
    invoke-virtual {p1, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    check-cast v1, Landroid/app/NotificationManager;

    .line 24
    .line 25
    invoke-virtual {v1}, Landroid/app/NotificationManager;->areNotificationsEnabled()Z

    .line 26
    .line 27
    .line 28
    move-result v2

    .line 29
    if-nez v2, :cond_0

    .line 30
    .line 31
    return v0

    .line 32
    :cond_0
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 33
    .line 34
    const/16 v3, 0x1a

    .line 35
    .line 36
    if-lt v2, v3, :cond_1

    .line 37
    .line 38
    invoke-static {}, Lo50;->t()V

    .line 39
    .line 40
    .line 41
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->attentionChannelId(Landroid/content/Context;)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    invoke-static {p1, v2}, Lta2;->d(Landroid/content/Context;Ljava/lang/String;)Landroid/app/Notification$Builder;

    .line 46
    .line 47
    .line 48
    move-result-object v2

    .line 49
    goto :goto_0

    .line 50
    :cond_1
    new-instance v2, Landroid/app/Notification$Builder;

    .line 51
    .line 52
    invoke-direct {v2, p1}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;)V

    .line 53
    .line 54
    .line 55
    :goto_0
    invoke-virtual {v2, p2}, Landroid/app/Notification$Builder;->setContentTitle(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 56
    .line 57
    .line 58
    move-result-object p2

    .line 59
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->isKeyguardLocked(Landroid/content/Context;)Z

    .line 60
    .line 61
    .line 62
    move-result v3

    .line 63
    if-eqz v3, :cond_2

    .line 64
    .line 65
    const-string p3, ""

    .line 66
    .line 67
    :cond_2
    invoke-virtual {p2, p3}, Landroid/app/Notification$Builder;->setContentText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 68
    .line 69
    .line 70
    move-result-object p2

    .line 71
    sget p3, Lcom/dsh/mobile/R$drawable;->ic_stat_task:I

    .line 72
    .line 73
    invoke-virtual {p2, p3}, Landroid/app/Notification$Builder;->setSmallIcon(I)Landroid/app/Notification$Builder;

    .line 74
    .line 75
    .line 76
    move-result-object p2

    .line 77
    const/4 p3, 0x1

    .line 78
    invoke-virtual {p2, p3}, Landroid/app/Notification$Builder;->setAutoCancel(Z)Landroid/app/Notification$Builder;

    .line 79
    .line 80
    .line 81
    move-result-object p2

    .line 82
    invoke-direct {p0, p1, p4, p5}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->launchIntent(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)Landroid/app/PendingIntent;

    .line 83
    .line 84
    .line 85
    move-result-object p1

    .line 86
    invoke-virtual {p2, p1}, Landroid/app/Notification$Builder;->setContentIntent(Landroid/app/PendingIntent;)Landroid/app/Notification$Builder;

    .line 87
    .line 88
    .line 89
    invoke-direct {p0, p4, p5}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notificationId(Ljava/lang/String;Ljava/lang/String;)I

    .line 90
    .line 91
    .line 92
    move-result p0

    .line 93
    invoke-virtual {v2}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    .line 94
    .line 95
    .line 96
    move-result-object p1

    .line 97
    invoke-virtual {v1, p0, p1}, Landroid/app/NotificationManager;->notify(ILandroid/app/Notification;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 98
    .line 99
    .line 100
    return p3

    .line 101
    :catchall_0
    move-exception p0

    .line 102
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    const-string p1, "notify failed: "

    .line 107
    .line 108
    const-string p2, "DSH-TaskMonitor"

    .line 109
    .line 110
    invoke-static {p1, p0, p2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    return v0
.end method

.method public final openPermissionSettings(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)Z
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    const-string v0, "channel"

    .line 11
    .line 12
    invoke-virtual {p2, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    const-string v1, "android.provider.extra.APP_PACKAGE"

    .line 17
    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    invoke-static {p3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    if-nez v0, :cond_0

    .line 25
    .line 26
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 27
    .line 28
    const/16 v2, 0x1a

    .line 29
    .line 30
    if-lt v0, v2, :cond_0

    .line 31
    .line 32
    new-instance p2, Landroid/content/Intent;

    .line 33
    .line 34
    const-string v0, "android.settings.CHANNEL_NOTIFICATION_SETTINGS"

    .line 35
    .line 36
    invoke-direct {p2, v0}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {p1}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    invoke-virtual {p2, v1, v0}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 44
    .line 45
    .line 46
    move-result-object p2

    .line 47
    const-string v0, "android.provider.extra.CHANNEL_ID"

    .line 48
    .line 49
    invoke-virtual {p2, v0, p3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 50
    .line 51
    .line 52
    move-result-object p2

    .line 53
    goto :goto_0

    .line 54
    :cond_0
    const-string p3, "notifications"

    .line 55
    .line 56
    invoke-virtual {p2, p3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    move-result p3

    .line 60
    if-eqz p3, :cond_1

    .line 61
    .line 62
    new-instance p2, Landroid/content/Intent;

    .line 63
    .line 64
    const-string p3, "android.settings.APP_NOTIFICATION_SETTINGS"

    .line 65
    .line 66
    invoke-direct {p2, p3}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V

    .line 67
    .line 68
    .line 69
    invoke-virtual {p1}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object p3

    .line 73
    invoke-virtual {p2, v1, p3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 74
    .line 75
    .line 76
    move-result-object p2

    .line 77
    goto :goto_0

    .line 78
    :cond_1
    const-string p3, "promoted"

    .line 79
    .line 80
    invoke-virtual {p2, p3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 81
    .line 82
    .line 83
    move-result p2

    .line 84
    if-eqz p2, :cond_2

    .line 85
    .line 86
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 87
    .line 88
    const/16 p3, 0x24

    .line 89
    .line 90
    if-lt p2, p3, :cond_2

    .line 91
    .line 92
    new-instance p2, Landroid/content/Intent;

    .line 93
    .line 94
    const-string p3, "android.settings.APP_NOTIFICATION_PROMOTION_SETTINGS"

    .line 95
    .line 96
    invoke-direct {p2, p3}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V

    .line 97
    .line 98
    .line 99
    invoke-virtual {p1}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object p3

    .line 103
    invoke-virtual {p2, v1, p3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 104
    .line 105
    .line 106
    move-result-object p2

    .line 107
    goto :goto_0

    .line 108
    :cond_2
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->appDetailsIntent(Landroid/content/Context;)Landroid/content/Intent;

    .line 109
    .line 110
    .line 111
    move-result-object p2

    .line 112
    :goto_0
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 113
    .line 114
    .line 115
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->startSettings(Landroid/content/Context;Landroid/content/Intent;)Z

    .line 116
    .line 117
    .line 118
    move-result p0

    .line 119
    return p0
.end method

.method public final outboxStateJson(Landroid/content/Context;)Ljava/lang/String;
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getOutboxEntries$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    if-nez v0, :cond_1

    .line 15
    .line 16
    :cond_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->persistedOutboxEntries(Landroid/content/Context;)Ljava/util/List;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    if-nez v0, :cond_1

    .line 21
    .line 22
    sget-object v0, Lvk0;->W:Lvk0;

    .line 23
    .line 24
    :cond_1
    :try_start_0
    new-instance p0, Lorg/json/JSONArray;

    .line 25
    .line 26
    invoke-direct {p0}, Lorg/json/JSONArray;-><init>()V

    .line 27
    .line 28
    .line 29
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    if-eqz v0, :cond_3

    .line 38
    .line 39
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    check-cast v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 44
    .line 45
    new-instance v1, Lorg/json/JSONObject;

    .line 46
    .line 47
    invoke-direct {v1}, Lorg/json/JSONObject;-><init>()V

    .line 48
    .line 49
    .line 50
    const-string v2, "id"

    .line 51
    .line 52
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v3

    .line 56
    invoke-virtual {v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    const-string v2, "state"

    .line 61
    .line 62
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getState()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v3

    .line 66
    invoke-virtual {v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 67
    .line 68
    .line 69
    move-result-object v1

    .line 70
    const-string v2, "attempts"

    .line 71
    .line 72
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getAttempts()I

    .line 73
    .line 74
    .line 75
    move-result v3

    .line 76
    invoke-virtual {v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 77
    .line 78
    .line 79
    move-result-object v1

    .line 80
    const-string v2, "nextAt"

    .line 81
    .line 82
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getNextAt()J

    .line 83
    .line 84
    .line 85
    move-result-wide v3

    .line 86
    invoke-virtual {v1, v2, v3, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 87
    .line 88
    .line 89
    move-result-object v1

    .line 90
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getLastError()Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object v0

    .line 94
    if-eqz v0, :cond_2

    .line 95
    .line 96
    const-string v2, "lastError"

    .line 97
    .line 98
    invoke-virtual {v1, v2, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 99
    .line 100
    .line 101
    :cond_2
    invoke-virtual {p0, v1}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 102
    .line 103
    .line 104
    goto :goto_0

    .line 105
    :cond_3
    new-instance p1, Lorg/json/JSONObject;

    .line 106
    .line 107
    invoke-direct {p1}, Lorg/json/JSONObject;-><init>()V

    .line 108
    .line 109
    .line 110
    const-string v0, "entries"

    .line 111
    .line 112
    invoke-virtual {p1, v0, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 113
    .line 114
    .line 115
    move-result-object p0

    .line 116
    invoke-virtual {p0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object p0

    .line 120
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 121
    .line 122
    .line 123
    return-object p0

    .line 124
    :catch_0
    move-exception p0

    .line 125
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 126
    .line 127
    .line 128
    move-result-object p0

    .line 129
    const-string p1, "outbox state json failed: "

    .line 130
    .line 131
    const-string v0, "DSH-TaskMonitor"

    .line 132
    .line 133
    invoke-static {p1, p0, v0}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 134
    .line 135
    .line 136
    const-string p0, "{\"entries\":[]}"

    .line 137
    .line 138
    return-object p0
.end method

.method public final pendingCardsJson()Ljava/lang/String;
    .locals 6

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "[]"

    .line 6
    .line 7
    if-eqz p0, :cond_2

    .line 8
    .line 9
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getPendingCards$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/Map;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    if-eqz p0, :cond_2

    .line 14
    .line 15
    :try_start_0
    new-instance v1, Lorg/json/JSONArray;

    .line 16
    .line 17
    invoke-direct {v1}, Lorg/json/JSONArray;-><init>()V

    .line 18
    .line 19
    .line 20
    invoke-interface {p0}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-interface {p0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    if-eqz v2, :cond_1

    .line 33
    .line 34
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v2

    .line 38
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;

    .line 39
    .line 40
    new-instance v3, Lorg/json/JSONObject;

    .line 41
    .line 42
    invoke-direct {v3}, Lorg/json/JSONObject;-><init>()V

    .line 43
    .line 44
    .line 45
    const-string v4, "scopeId"

    .line 46
    .line 47
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;->getScope()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v5

    .line 51
    invoke-virtual {v3, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 52
    .line 53
    .line 54
    move-result-object v3

    .line 55
    const-string v4, "sessionId"

    .line 56
    .line 57
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;->getSessionId()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v5

    .line 61
    invoke-virtual {v3, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 62
    .line 63
    .line 64
    move-result-object v3

    .line 65
    const-string v4, "frame"

    .line 66
    .line 67
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;->getFrame()Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object v2

    .line 71
    if-eqz v2, :cond_0

    .line 72
    .line 73
    new-instance v5, Lorg/json/JSONObject;

    .line 74
    .line 75
    invoke-direct {v5, v2}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    goto :goto_1

    .line 79
    :cond_0
    sget-object v5, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 80
    .line 81
    :goto_1
    invoke-virtual {v3, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 82
    .line 83
    .line 84
    move-result-object v2

    .line 85
    invoke-virtual {v1, v2}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 86
    .line 87
    .line 88
    goto :goto_0

    .line 89
    :cond_1
    invoke-virtual {v1}, Lorg/json/JSONArray;->toString()Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object p0

    .line 93
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 94
    .line 95
    .line 96
    return-object p0

    .line 97
    :catch_0
    move-exception p0

    .line 98
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    const-string v1, "pending cards json failed: "

    .line 103
    .line 104
    const-string v2, "DSH-TaskMonitor"

    .line 105
    .line 106
    invoke-static {v1, p0, v2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    :cond_2
    return-object v0
.end method

.method public final permissionSnapshotJson(Landroid/content/Context;)Ljava/lang/String;
    .locals 10

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "notification"

    .line 5
    .line 6
    invoke-virtual {p1, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    check-cast v0, Landroid/app/NotificationManager;

    .line 14
    .line 15
    new-instance v1, Lorg/json/JSONObject;

    .line 16
    .line 17
    invoke-direct {v1}, Lorg/json/JSONObject;-><init>()V

    .line 18
    .line 19
    .line 20
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 21
    .line 22
    const-string v3, "sdkInt"

    .line 23
    .line 24
    invoke-virtual {v1, v3, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 25
    .line 26
    .line 27
    const-string v3, "notificationsEnabled"

    .line 28
    .line 29
    invoke-virtual {v0}, Landroid/app/NotificationManager;->areNotificationsEnabled()Z

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    invoke-virtual {v1, v3, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 34
    .line 35
    .line 36
    new-instance v3, Lorg/json/JSONArray;

    .line 37
    .line 38
    invoke-direct {v3}, Lorg/json/JSONArray;-><init>()V

    .line 39
    .line 40
    .line 41
    const/16 v4, 0x1a

    .line 42
    .line 43
    const-string v5, ""

    .line 44
    .line 45
    if-lt v2, v4, :cond_4

    .line 46
    .line 47
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelSuffix(Landroid/content/Context;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v2

    .line 51
    invoke-direct {p0, v2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->channelIds(Ljava/lang/String;)Ljava/util/List;

    .line 52
    .line 53
    .line 54
    move-result-object v2

    .line 55
    invoke-static {v2}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 56
    .line 57
    .line 58
    move-result-object v2

    .line 59
    invoke-static {v0}, Lzv2;->f(Landroid/app/NotificationManager;)Ljava/util/List;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 68
    .line 69
    .line 70
    move-result v4

    .line 71
    if-eqz v4, :cond_4

    .line 72
    .line 73
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object v4

    .line 77
    invoke-static {v4}, Lzv2;->a(Ljava/lang/Object;)Landroid/app/NotificationChannel;

    .line 78
    .line 79
    .line 80
    move-result-object v4

    .line 81
    invoke-static {v4}, Lta2;->i(Landroid/app/NotificationChannel;)Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v6

    .line 85
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 86
    .line 87
    .line 88
    const-string v7, "dsh_task_"

    .line 89
    .line 90
    const/4 v8, 0x0

    .line 91
    invoke-static {v6, v7, v8}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 92
    .line 93
    .line 94
    move-result v6

    .line 95
    if-eqz v6, :cond_0

    .line 96
    .line 97
    new-instance v6, Lorg/json/JSONObject;

    .line 98
    .line 99
    invoke-direct {v6}, Lorg/json/JSONObject;-><init>()V

    .line 100
    .line 101
    .line 102
    const-string v7, "id"

    .line 103
    .line 104
    invoke-static {v4}, Lta2;->z(Landroid/app/NotificationChannel;)Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object v9

    .line 108
    invoke-virtual {v6, v7, v9}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 109
    .line 110
    .line 111
    move-result-object v6

    .line 112
    invoke-static {v4}, Lta2;->h(Landroid/app/NotificationChannel;)Ljava/lang/CharSequence;

    .line 113
    .line 114
    .line 115
    move-result-object v7

    .line 116
    if-eqz v7, :cond_1

    .line 117
    .line 118
    invoke-virtual {v7}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object v7

    .line 122
    goto :goto_1

    .line 123
    :cond_1
    const/4 v7, 0x0

    .line 124
    :goto_1
    if-nez v7, :cond_2

    .line 125
    .line 126
    move-object v7, v5

    .line 127
    :cond_2
    const-string v9, "name"

    .line 128
    .line 129
    invoke-virtual {v6, v9, v7}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 130
    .line 131
    .line 132
    move-result-object v6

    .line 133
    const-string v7, "importance"

    .line 134
    .line 135
    invoke-static {v4}, Lta2;->y(Landroid/app/NotificationChannel;)I

    .line 136
    .line 137
    .line 138
    move-result v9

    .line 139
    invoke-virtual {v6, v7, v9}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 140
    .line 141
    .line 142
    move-result-object v6

    .line 143
    const-string v7, "lockscreenVisibility"

    .line 144
    .line 145
    invoke-static {v4}, Lta2;->a(Landroid/app/NotificationChannel;)I

    .line 146
    .line 147
    .line 148
    move-result v9

    .line 149
    invoke-virtual {v6, v7, v9}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 150
    .line 151
    .line 152
    move-result-object v6

    .line 153
    invoke-static {v4}, Lta2;->g(Landroid/app/NotificationChannel;)Landroid/net/Uri;

    .line 154
    .line 155
    .line 156
    move-result-object v7

    .line 157
    const/4 v9, 0x1

    .line 158
    if-eqz v7, :cond_3

    .line 159
    .line 160
    move v8, v9

    .line 161
    :cond_3
    const-string v7, "hasSound"

    .line 162
    .line 163
    invoke-virtual {v6, v7, v8}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 164
    .line 165
    .line 166
    move-result-object v6

    .line 167
    const-string v7, "vibrates"

    .line 168
    .line 169
    invoke-static {v4}, Lta2;->x(Landroid/app/NotificationChannel;)Z

    .line 170
    .line 171
    .line 172
    move-result v8

    .line 173
    invoke-virtual {v6, v7, v8}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 174
    .line 175
    .line 176
    move-result-object v6

    .line 177
    invoke-static {v4}, Lta2;->z(Landroid/app/NotificationChannel;)Ljava/lang/String;

    .line 178
    .line 179
    .line 180
    move-result-object v4

    .line 181
    invoke-interface {v2, v4}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 182
    .line 183
    .line 184
    move-result v4

    .line 185
    xor-int/2addr v4, v9

    .line 186
    const-string v7, "stale"

    .line 187
    .line 188
    invoke-virtual {v6, v7, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 189
    .line 190
    .line 191
    move-result-object v4

    .line 192
    invoke-virtual {v3, v4}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 193
    .line 194
    .line 195
    goto :goto_0

    .line 196
    :cond_4
    const-string v0, "channels"

    .line 197
    .line 198
    invoke-virtual {v1, v0, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 199
    .line 200
    .line 201
    const-string v0, "promotedSupported"

    .line 202
    .line 203
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveUpdateSupported()Z

    .line 204
    .line 205
    .line 206
    move-result v2

    .line 207
    invoke-virtual {v1, v0, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 208
    .line 209
    .line 210
    const-string v0, "promotedAllowed"

    .line 211
    .line 212
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->canPostPromoted(Landroid/content/Context;)Z

    .line 213
    .line 214
    .line 215
    move-result p0

    .line 216
    invoke-virtual {v1, v0, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 217
    .line 218
    .line 219
    :try_start_0
    const-string p0, "power"

    .line 220
    .line 221
    invoke-virtual {p1, p0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 222
    .line 223
    .line 224
    move-result-object p0

    .line 225
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 226
    .line 227
    .line 228
    check-cast p0, Landroid/os/PowerManager;

    .line 229
    .line 230
    const-string v0, "ignoringBatteryOptimizations"

    .line 231
    .line 232
    invoke-virtual {p1}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 233
    .line 234
    .line 235
    move-result-object v2

    .line 236
    invoke-virtual {p0, v2}, Landroid/os/PowerManager;->isIgnoringBatteryOptimizations(Ljava/lang/String;)Z

    .line 237
    .line 238
    .line 239
    move-result p0

    .line 240
    invoke-virtual {v1, v0, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 241
    .line 242
    .line 243
    :catch_0
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 244
    .line 245
    const/16 v0, 0x1c

    .line 246
    .line 247
    if-lt p0, v0, :cond_5

    .line 248
    .line 249
    :try_start_1
    const-string p0, "activity"

    .line 250
    .line 251
    invoke-virtual {p1, p0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 252
    .line 253
    .line 254
    move-result-object p0

    .line 255
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 256
    .line 257
    .line 258
    check-cast p0, Landroid/app/ActivityManager;

    .line 259
    .line 260
    const-string p1, "backgroundRestricted"

    .line 261
    .line 262
    invoke-static {p0}, Ljk;->w(Landroid/app/ActivityManager;)Z

    .line 263
    .line 264
    .line 265
    move-result p0

    .line 266
    invoke-virtual {v1, p1, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 267
    .line 268
    .line 269
    :catch_1
    :cond_5
    sget-object p0, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 270
    .line 271
    if-eqz p0, :cond_6

    .line 272
    .line 273
    move-object v5, p0

    .line 274
    :cond_6
    const-string p0, "manufacturer"

    .line 275
    .line 276
    invoke-virtual {v1, p0, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 277
    .line 278
    .line 279
    invoke-virtual {v1}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 280
    .line 281
    .line 282
    move-result-object p0

    .line 283
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 284
    .line 285
    .line 286
    return-object p0
.end method

.method public final probePromotion(Landroid/content/Context;Lkotlin/jvm/functions/Function1;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveUpdateSupported()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->canPostPromoted(Landroid/content/Context;)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-eqz v0, :cond_1

    .line 18
    .line 19
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 20
    .line 21
    const/16 v1, 0x1a

    .line 22
    .line 23
    if-lt v0, v1, :cond_1

    .line 24
    .line 25
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->ensureChannels(Landroid/content/Context;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    const-string v1, "notification"

    .line 33
    .line 34
    invoke-virtual {p1, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    check-cast v1, Landroid/app/NotificationManager;

    .line 42
    .line 43
    :try_start_0
    invoke-static {}, Lo50;->t()V

    .line 44
    .line 45
    .line 46
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveChannelId(Landroid/content/Context;)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v2

    .line 50
    invoke-static {p1, v2}, Lta2;->d(Landroid/content/Context;Ljava/lang/String;)Landroid/app/Notification$Builder;

    .line 51
    .line 52
    .line 53
    move-result-object p1

    .line 54
    sget v2, Lcom/dsh/mobile/R$string;->app_name:I

    .line 55
    .line 56
    invoke-virtual {v0, v2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v2

    .line 60
    invoke-virtual {p1, v2}, Landroid/app/Notification$Builder;->setContentTitle(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 61
    .line 62
    .line 63
    move-result-object p1

    .line 64
    sget v2, Lcom/dsh/mobile/R$string;->keepalive_text_running:I

    .line 65
    .line 66
    const/4 v3, 0x2

    .line 67
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 68
    .line 69
    .line 70
    move-result-object v3

    .line 71
    filled-new-array {v3}, [Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object v3

    .line 75
    invoke-virtual {v0, v2, v3}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object v0

    .line 79
    invoke-virtual {p1, v0}, Landroid/app/Notification$Builder;->setContentText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 80
    .line 81
    .line 82
    move-result-object p1

    .line 83
    sget v0, Lcom/dsh/mobile/R$drawable;->ic_stat_task:I

    .line 84
    .line 85
    invoke-virtual {p1, v0}, Landroid/app/Notification$Builder;->setSmallIcon(I)Landroid/app/Notification$Builder;

    .line 86
    .line 87
    .line 88
    move-result-object p1

    .line 89
    const/4 v0, 0x1

    .line 90
    invoke-virtual {p1, v0}, Landroid/app/Notification$Builder;->setOngoing(Z)Landroid/app/Notification$Builder;

    .line 91
    .line 92
    .line 93
    move-result-object p1

    .line 94
    invoke-virtual {p1, v0}, Landroid/app/Notification$Builder;->setOnlyAlertOnce(Z)Landroid/app/Notification$Builder;

    .line 95
    .line 96
    .line 97
    move-result-object p1

    .line 98
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 99
    .line 100
    .line 101
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->getPromotedSetterMethod()Ljava/lang/reflect/Method;

    .line 102
    .line 103
    .line 104
    move-result-object p0

    .line 105
    if-eqz p0, :cond_0

    .line 106
    .line 107
    sget-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 108
    .line 109
    :try_start_1
    sget-object v2, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 110
    .line 111
    filled-new-array {v2}, [Ljava/lang/Object;

    .line 112
    .line 113
    .line 114
    move-result-object v2

    .line 115
    invoke-virtual {p0, p1, v2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 116
    .line 117
    .line 118
    :catchall_0
    :cond_0
    :try_start_2
    invoke-virtual {p1, v0}, Landroid/app/Notification$Builder;->setUsesChronometer(Z)Landroid/app/Notification$Builder;

    .line 119
    .line 120
    .line 121
    move-result-object p0

    .line 122
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 123
    .line 124
    .line 125
    move-result-wide v2

    .line 126
    const-wide/32 v4, 0x31128

    .line 127
    .line 128
    .line 129
    sub-long/2addr v2, v4

    .line 130
    invoke-virtual {p0, v2, v3}, Landroid/app/Notification$Builder;->setWhen(J)Landroid/app/Notification$Builder;

    .line 131
    .line 132
    .line 133
    move-result-object p0

    .line 134
    invoke-virtual {p0, v0}, Landroid/app/Notification$Builder;->setShowWhen(Z)Landroid/app/Notification$Builder;

    .line 135
    .line 136
    .line 137
    invoke-virtual {p1}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    .line 138
    .line 139
    .line 140
    move-result-object p0

    .line 141
    const/16 p1, 0x4b2

    .line 142
    .line 143
    invoke-virtual {v1, p1, p0}, Landroid/app/NotificationManager;->notify(ILandroid/app/Notification;)V

    .line 144
    .line 145
    .line 146
    new-instance p0, Landroid/os/Handler;

    .line 147
    .line 148
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 149
    .line 150
    .line 151
    move-result-object p1

    .line 152
    invoke-direct {p0, p1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 153
    .line 154
    .line 155
    new-instance p1, Lsu2;

    .line 156
    .line 157
    const/4 v0, 0x6

    .line 158
    invoke-direct {p1, v1, p2, v0}, Lsu2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 159
    .line 160
    .line 161
    const-wide/16 v0, 0x4b0

    .line 162
    .line 163
    invoke-virtual {p0, p1, v0, v1}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 164
    .line 165
    .line 166
    goto :goto_0

    .line 167
    :catchall_1
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 168
    .line 169
    invoke-interface {p2, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 170
    .line 171
    .line 172
    :goto_0
    return-void

    .line 173
    :cond_1
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 174
    .line 175
    invoke-interface {p2, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 176
    .line 177
    .line 178
    return-void
.end method

.method public final readOutboxEntries(Landroid/content/Context;)Ljava/lang/String;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getOutboxEntries$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    if-nez v0, :cond_1

    .line 15
    .line 16
    :cond_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->persistedOutboxEntries(Landroid/content/Context;)Ljava/util/List;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    if-nez v0, :cond_1

    .line 21
    .line 22
    sget-object v0, Lvk0;->W:Lvk0;

    .line 23
    .line 24
    :cond_1
    :try_start_0
    new-instance p1, Lorg/json/JSONObject;

    .line 25
    .line 26
    invoke-direct {p1}, Lorg/json/JSONObject;-><init>()V

    .line 27
    .line 28
    .line 29
    const-string v1, "entries"

    .line 30
    .line 31
    invoke-virtual {p0, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->entriesJsonOf$com_dsh_mobile_app_directRelease(Ljava/util/List;)Lorg/json/JSONArray;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-virtual {p1, v1, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    invoke-virtual {p0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 44
    .line 45
    .line 46
    return-object p0

    .line 47
    :catch_0
    move-exception p0

    .line 48
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    const-string p1, "outbox entries read failed: "

    .line 53
    .line 54
    const-string v0, "DSH-TaskMonitor"

    .line 55
    .line 56
    invoke-static {p1, p0, v0}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    const-string p0, "{\"entries\":[]}"

    .line 60
    .line 61
    return-object p0
.end method

.method public final restoreFromStore(Landroid/content/Context;ZLsy0;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Z",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getConfigs$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/List;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    const/4 v0, 0x1

    .line 24
    xor-int/2addr p0, v0

    .line 25
    if-ne p0, v0, :cond_0

    .line 26
    .line 27
    invoke-interface {p3}, Lsy0;->invoke()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    return-void

    .line 31
    :cond_0
    if-nez p2, :cond_1

    .line 32
    .line 33
    sget-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 34
    .line 35
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/KeepAliveConfigStore;->quotaWindowPassed(Landroid/content/Context;)Z

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    if-nez p0, :cond_1

    .line 40
    .line 41
    const-string p0, "\u989d\u5ea6\u7a97\u53e3\u8fd8\u6ca1\u8fc7\u53bb\uff0c\u6682\u4e0d\u6062\u590d"

    .line 42
    .line 43
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    invoke-interface {p3}, Lsy0;->invoke()Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    return-void

    .line 50
    :cond_1
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    sget-object p1, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 55
    .line 56
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 57
    .line 58
    .line 59
    new-instance p2, Lpj;

    .line 60
    .line 61
    const/16 v0, 0x16

    .line 62
    .line 63
    invoke-direct {p2, p3, p0, v0}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 64
    .line 65
    .line 66
    invoke-virtual {p1, p0, p2}, Lcom/dsh/mobile/KeepAliveConfigStore;->loadAsync(Landroid/content/Context;Lkotlin/jvm/functions/Function1;)V

    .line 67
    .line 68
    .line 69
    return-void
.end method

.method public final retryOutboxNow(Landroid/content/Context;Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->retryPersisted(Landroid/content/Context;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    invoke-static {v0, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->access$retryOutboxEntry(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public final setActiveSession(Ljava/lang/String;Ljava/lang/String;)V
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
    invoke-static {p1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-nez p0, :cond_0

    .line 12
    .line 13
    invoke-static {p2}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-nez p0, :cond_0

    .line 18
    .line 19
    const-string p0, ":"

    .line 20
    .line 21
    invoke-static {p1, p0, p2}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    goto :goto_0

    .line 26
    :cond_0
    const/4 p0, 0x0

    .line 27
    :goto_0
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setActiveSessionKey$cp(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    if-eqz p0, :cond_1

    .line 31
    .line 32
    const/16 p1, 0x1c

    .line 33
    .line 34
    invoke-static {p1, p0}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    goto :goto_1

    .line 39
    :cond_1
    const-string p0, "\u65e0"

    .line 40
    .line 41
    :goto_1
    const-string p1, "\u5f53\u524d\u4f1a\u8bdd "

    .line 42
    .line 43
    invoke-virtual {p1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    return-void
.end method

.method public final setDebugIslandCycle(Z)V
    .locals 3

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getDebugIslandCycle$cp()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eq p0, p1, :cond_1

    .line 6
    .line 7
    invoke-static {p1}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setDebugIslandCycle$cp(Z)V

    .line 8
    .line 9
    .line 10
    new-instance p0, Ljava/lang/StringBuilder;

    .line 11
    .line 12
    const-string v0, "\u5c9b\u72b6\u6001\u8f6e\u64ad="

    .line 13
    .line 14
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    if-nez p1, :cond_0

    .line 32
    .line 33
    const-string p1, ""

    .line 34
    .line 35
    invoke-static {p1}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveIslandWord$cp(Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    invoke-static {p1}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveIslandLine$cp(Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    if-eqz p0, :cond_1

    .line 42
    .line 43
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$refreshForegroundNotification(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 44
    .line 45
    .line 46
    return-void

    .line 47
    :cond_0
    if-nez p0, :cond_2

    .line 48
    .line 49
    :cond_1
    return-void

    .line 50
    :cond_2
    sget p1, Lcom/dsh/mobile/R$string;->island_status_running:I

    .line 51
    .line 52
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    sget v0, Lcom/dsh/mobile/R$string;->island_status_pending:I

    .line 57
    .line 58
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    sget v1, Lcom/dsh/mobile/R$string;->island_status_failed:I

    .line 63
    .line 64
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    sget v2, Lcom/dsh/mobile/R$string;->island_status_idle:I

    .line 69
    .line 70
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 71
    .line 72
    .line 73
    move-result-object v2

    .line 74
    filled-new-array {p1, v0, v1, v2}, [Ljava/lang/Integer;

    .line 75
    .line 76
    .line 77
    move-result-object p1

    .line 78
    invoke-static {p1}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 79
    .line 80
    .line 81
    move-result-object p1

    .line 82
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$Companion$setDebugIslandCycle$tick$1;

    .line 83
    .line 84
    invoke-direct {v0, p1, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion$setDebugIslandCycle$tick$1;-><init>(Ljava/util/List;Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 85
    .line 86
    .line 87
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->getDebugCycleTick()Ljava/lang/Runnable;

    .line 88
    .line 89
    .line 90
    move-result-object p1

    .line 91
    if-eqz p1, :cond_3

    .line 92
    .line 93
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getHandler$p(Lcom/dsh/mobile/TaskKeepAliveService;)Landroid/os/Handler;

    .line 94
    .line 95
    .line 96
    move-result-object v1

    .line 97
    invoke-virtual {v1, p1}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 98
    .line 99
    .line 100
    :cond_3
    invoke-virtual {p0, v0}, Lcom/dsh/mobile/TaskKeepAliveService;->setDebugCycleTick(Ljava/lang/Runnable;)V

    .line 101
    .line 102
    .line 103
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getHandler$p(Lcom/dsh/mobile/TaskKeepAliveService;)Landroid/os/Handler;

    .line 104
    .line 105
    .line 106
    move-result-object p0

    .line 107
    invoke-virtual {p0, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 108
    .line 109
    .line 110
    return-void
.end method

.method public final setForeground(Z)V
    .locals 3

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const/4 v0, 0x1

    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    move p0, v0

    .line 9
    goto :goto_0

    .line 10
    :cond_0
    const/4 p0, 0x0

    .line 11
    :goto_0
    new-instance v1, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v2, "setAppForeground="

    .line 14
    .line 15
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v2, " \u670d\u52a1\u5728="

    .line 22
    .line 23
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    invoke-static {p1}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setForegroundState$cp(Z)V

    .line 37
    .line 38
    .line 39
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setForegroundReported$cp(Z)V

    .line 40
    .line 41
    .line 42
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    if-eqz p0, :cond_1

    .line 47
    .line 48
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->access$applyForeground(Lcom/dsh/mobile/TaskKeepAliveService;Z)V

    .line 49
    .line 50
    .line 51
    :cond_1
    return-void
.end method

.method public final setLanguage(Landroid/content/Context;Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const-string v0, "\u754c\u9762\u8bed\u8a00="

    .line 8
    .line 9
    invoke-virtual {v0, p2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    :try_start_0
    invoke-direct {p0, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->normalizeLanguage(Ljava/lang/String;)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p2

    .line 20
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->storedLanguage(Landroid/content/Context;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    invoke-static {p2, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    if-nez v0, :cond_1

    .line 29
    .line 30
    const-string v0, "dsh_keepalive"

    .line 31
    .line 32
    const/4 v1, 0x0

    .line 33
    invoke-virtual {p1, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 38
    .line 39
    .line 40
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 41
    const-string v1, "dsh.keepalive.language.v1"

    .line 42
    .line 43
    if-nez p2, :cond_0

    .line 44
    .line 45
    :try_start_1
    invoke-interface {v0, v1}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 46
    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_0
    invoke-interface {v0, v1, p2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 50
    .line 51
    .line 52
    :goto_0
    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 53
    .line 54
    .line 55
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->ensureChannels(Landroid/content/Context;)V

    .line 56
    .line 57
    .line 58
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    if-eqz p0, :cond_1

    .line 63
    .line 64
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$repostForegroundNotification(Lcom/dsh/mobile/TaskKeepAliveService;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 65
    .line 66
    .line 67
    :cond_1
    return-void

    .line 68
    :catch_0
    move-exception p0

    .line 69
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    const-string p1, "setLanguage failed: "

    .line 74
    .line 75
    const-string p2, "DSH-TaskMonitor"

    .line 76
    .line 77
    invoke-static {p1, p0, p2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    return-void
.end method

.method public final setLiveUpdateEnabled(Landroid/content/Context;Z)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/lang/StringBuilder;

    .line 5
    .line 6
    const-string v0, "\u5b9e\u65f6\u66f4\u65b0\u5f00\u5173="

    .line 7
    .line 8
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveUpdateEnabled$cp()Z

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    if-eq p0, p2, :cond_0

    .line 26
    .line 27
    invoke-static {p2}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveUpdateEnabled$cp(Z)V

    .line 28
    .line 29
    .line 30
    :try_start_0
    const-string p0, "dsh_keepalive"

    .line 31
    .line 32
    const/4 v0, 0x0

    .line 33
    invoke-virtual {p1, p0, v0}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-interface {p0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    const-string p1, "dsh.keepalive.live_update.v1"

    .line 42
    .line 43
    invoke-interface {p0, p1, p2}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    invoke-interface {p0}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 48
    .line 49
    .line 50
    goto :goto_0

    .line 51
    :catch_0
    move-exception p0

    .line 52
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    const-string p1, "persist live update switch failed: "

    .line 57
    .line 58
    const-string p2, "DSH-TaskMonitor"

    .line 59
    .line 60
    invoke-static {p1, p0, p2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    :goto_0
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    if-eqz p0, :cond_0

    .line 68
    .line 69
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$refreshForegroundNotification(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 70
    .line 71
    .line 72
    :cond_0
    return-void
.end method

.method public final settleOutboxLease(Landroid/content/Context;Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->settlePersisted(Landroid/content/Context;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getHandler$p(Lcom/dsh/mobile/TaskKeepAliveService;)Landroid/os/Handler;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    new-instance p1, Lxv2;

    .line 22
    .line 23
    const/4 v1, 0x1

    .line 24
    invoke-direct {p1, v0, p2, v1}, Lxv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;B)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {p0, p1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method public final start(Landroid/content/Context;Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Landroid/content/Intent;

    .line 8
    .line 9
    const-class v0, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 10
    .line 11
    invoke-direct {p0, p1, v0}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 12
    .line 13
    .line 14
    const-string v0, "com.dsh.mobile.action.KEEP_ALIVE_START"

    .line 15
    .line 16
    invoke-virtual {p0, v0}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    const-string v0, "com.dsh.mobile.extra.CONFIGS"

    .line 21
    .line 22
    invoke-virtual {p0, v0, p2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 30
    .line 31
    const/16 v0, 0x1a

    .line 32
    .line 33
    if-lt p2, v0, :cond_0

    .line 34
    .line 35
    invoke-static {p1, p0}, Lcr;->k(Landroid/content/Context;Landroid/content/Intent;)V

    .line 36
    .line 37
    .line 38
    return-void

    .line 39
    :cond_0
    invoke-virtual {p1, p0}, Landroid/content/Context;->startService(Landroid/content/Intent;)Landroid/content/ComponentName;

    .line 40
    .line 41
    .line 42
    return-void
.end method

.method public final stop(Landroid/content/Context;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    .line 5
    .line 6
    const-class v1, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 7
    .line 8
    invoke-direct {v0, p1, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 9
    .line 10
    .line 11
    const-string v1, "com.dsh.mobile.action.KEEP_ALIVE_STOP"

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {p1, v0}, Landroid/content/Context;->stopService(Landroid/content/Intent;)Z
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 18
    .line 19
    .line 20
    :catch_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->scheduleConfigClear(Landroid/content/Context;)V

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final syncOutbox(Landroid/content/Context;Ljava/lang/String;)V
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
    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->start(Landroid/content/Context;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method
