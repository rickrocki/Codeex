.class final Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/TaskKeepAliveService;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "MonitorEvent"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent$WhenMappings;
    }
.end annotation


# instance fields
.field private final detail:Ljava/lang/String;

.field private final deviceId:Ljava/lang/String;

.field private final endedAtHost:Ljava/lang/Long;

.field private final kind:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

.field private final scope:Ljava/lang/String;

.field private final sessionId:Ljava/lang/String;

.field private final sessionTitle:Ljava/lang/String;

.field private final workspaceId:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;)V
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
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 20
    .line 21
    .line 22
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->scope:Ljava/lang/String;

    .line 23
    .line 24
    iput-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->deviceId:Ljava/lang/String;

    .line 25
    .line 26
    iput-object p3, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionId:Ljava/lang/String;

    .line 27
    .line 28
    iput-object p4, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->kind:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 29
    .line 30
    iput-object p5, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionTitle:Ljava/lang/String;

    .line 31
    .line 32
    iput-object p6, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->detail:Ljava/lang/String;

    .line 33
    .line 34
    iput-object p7, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->workspaceId:Ljava/lang/String;

    .line 35
    .line 36
    iput-object p8, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->endedAtHost:Ljava/lang/Long;

    .line 37
    .line 38
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 11

    move/from16 v0, p9

    and-int/lit8 v1, v0, 0x40

    if-eqz v1, :cond_0

    .line 39
    const-string v1, ""

    move-object v9, v1

    goto :goto_0

    :cond_0
    move-object/from16 v9, p7

    :goto_0
    and-int/lit16 v0, v0, 0x80

    if-eqz v0, :cond_1

    const/4 v0, 0x0

    move-object v10, v0

    :goto_1
    move-object v2, p0

    move-object v3, p1

    move-object v4, p2

    move-object v5, p3

    move-object v6, p4

    move-object/from16 v7, p5

    move-object/from16 v8, p6

    goto :goto_2

    :cond_1
    move-object/from16 v10, p8

    goto :goto_1

    .line 40
    :goto_2
    invoke-direct/range {v2 .. v10}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;)V

    return-void
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;ILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;
    .locals 0

    .line 1
    and-int/lit8 p10, p9, 0x1

    .line 2
    .line 3
    if-eqz p10, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->scope:Ljava/lang/String;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p10, p9, 0x2

    .line 8
    .line 9
    if-eqz p10, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->deviceId:Ljava/lang/String;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p10, p9, 0x4

    .line 14
    .line 15
    if-eqz p10, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionId:Ljava/lang/String;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p10, p9, 0x8

    .line 20
    .line 21
    if-eqz p10, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->kind:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p10, p9, 0x10

    .line 26
    .line 27
    if-eqz p10, :cond_4

    .line 28
    .line 29
    iget-object p5, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionTitle:Ljava/lang/String;

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p10, p9, 0x20

    .line 32
    .line 33
    if-eqz p10, :cond_5

    .line 34
    .line 35
    iget-object p6, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->detail:Ljava/lang/String;

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p10, p9, 0x40

    .line 38
    .line 39
    if-eqz p10, :cond_6

    .line 40
    .line 41
    iget-object p7, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->workspaceId:Ljava/lang/String;

    .line 42
    .line 43
    :cond_6
    and-int/lit16 p9, p9, 0x80

    .line 44
    .line 45
    if-eqz p9, :cond_7

    .line 46
    .line 47
    iget-object p8, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->endedAtHost:Ljava/lang/Long;

    .line 48
    .line 49
    :cond_7
    move-object p9, p7

    .line 50
    move-object p10, p8

    .line 51
    move-object p7, p5

    .line 52
    move-object p8, p6

    .line 53
    move-object p5, p3

    .line 54
    move-object p6, p4

    .line 55
    move-object p3, p1

    .line 56
    move-object p4, p2

    .line 57
    move-object p2, p0

    .line 58
    invoke-virtual/range {p2 .. p10}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->copy(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;)Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method


# virtual methods
.method public final body(Landroid/content/Context;)Ljava/lang/String;
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionTitle:Ljava/lang/String;

    .line 5
    .line 6
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    const/4 v2, 0x0

    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    move-object v0, v2

    .line 14
    :cond_0
    if-nez v0, :cond_1

    .line 15
    .line 16
    sget v0, Lcom/dsh/mobile/R$string;->notify_unknown_session:I

    .line 17
    .line 18
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionId:Ljava/lang/String;

    .line 19
    .line 20
    const/16 v3, 0x8

    .line 21
    .line 22
    invoke-static {v3, v1}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    invoke-virtual {p1, v0, v1}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    :cond_1
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->kind:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 38
    .line 39
    sget-object v3, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 40
    .line 41
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 42
    .line 43
    .line 44
    move-result v4

    .line 45
    aget v3, v3, v4

    .line 46
    .line 47
    const/4 v4, 0x1

    .line 48
    if-eq v3, v4, :cond_7

    .line 49
    .line 50
    const/4 v4, 0x2

    .line 51
    if-eq v3, v4, :cond_6

    .line 52
    .line 53
    const/4 v4, 0x3

    .line 54
    if-ne v3, v4, :cond_5

    .line 55
    .line 56
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->detail:Ljava/lang/String;

    .line 57
    .line 58
    if-eqz p0, :cond_4

    .line 59
    .line 60
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 61
    .line 62
    .line 63
    move-result v1

    .line 64
    const v2, -0x457dc41a

    .line 65
    .line 66
    .line 67
    if-eq v1, v2, :cond_3

    .line 68
    .line 69
    const v2, 0x1880a67c

    .line 70
    .line 71
    .line 72
    if-eq v1, v2, :cond_2

    .line 73
    .line 74
    const v2, 0x46a56643

    .line 75
    .line 76
    .line 77
    if-ne v1, v2, :cond_4

    .line 78
    .line 79
    const-string v1, "approval"

    .line 80
    .line 81
    invoke-virtual {p0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 82
    .line 83
    .line 84
    move-result p0

    .line 85
    if-eqz p0, :cond_4

    .line 86
    .line 87
    sget p0, Lcom/dsh/mobile/R$string;->notify_pending_approval:I

    .line 88
    .line 89
    goto :goto_0

    .line 90
    :cond_2
    const-string v1, "plan-review"

    .line 91
    .line 92
    invoke-virtual {p0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 93
    .line 94
    .line 95
    move-result p0

    .line 96
    if-eqz p0, :cond_4

    .line 97
    .line 98
    sget p0, Lcom/dsh/mobile/R$string;->notify_pending_plan:I

    .line 99
    .line 100
    goto :goto_0

    .line 101
    :cond_3
    const-string v1, "question"

    .line 102
    .line 103
    invoke-virtual {p0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 104
    .line 105
    .line 106
    move-result p0

    .line 107
    if-eqz p0, :cond_4

    .line 108
    .line 109
    sget p0, Lcom/dsh/mobile/R$string;->notify_pending_question:I

    .line 110
    .line 111
    goto :goto_0

    .line 112
    :cond_4
    sget p0, Lcom/dsh/mobile/R$string;->notify_pending_generic:I

    .line 113
    .line 114
    :goto_0
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 115
    .line 116
    .line 117
    move-result-object v0

    .line 118
    invoke-virtual {p1, p0, v0}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object p0

    .line 122
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 123
    .line 124
    .line 125
    return-object p0

    .line 126
    :cond_5
    invoke-static {v1}, Loy3;->c(Ljava/lang/Object;)V

    .line 127
    .line 128
    .line 129
    throw v2

    .line 130
    :cond_6
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->detail:Ljava/lang/String;

    .line 131
    .line 132
    if-eqz v1, :cond_8

    .line 133
    .line 134
    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 135
    .line 136
    .line 137
    move-result v1

    .line 138
    if-nez v1, :cond_8

    .line 139
    .line 140
    sget v1, Lcom/dsh/mobile/R$string;->notify_body_with_detail:I

    .line 141
    .line 142
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->detail:Ljava/lang/String;

    .line 143
    .line 144
    const/16 v2, 0x50

    .line 145
    .line 146
    invoke-static {v2, p0}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 147
    .line 148
    .line 149
    move-result-object p0

    .line 150
    filled-new-array {v0, p0}, [Ljava/lang/Object;

    .line 151
    .line 152
    .line 153
    move-result-object p0

    .line 154
    invoke-virtual {p1, v1, p0}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 155
    .line 156
    .line 157
    move-result-object p0

    .line 158
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 159
    .line 160
    .line 161
    return-object p0

    .line 162
    :cond_7
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->detail:Ljava/lang/String;

    .line 163
    .line 164
    if-eqz v1, :cond_8

    .line 165
    .line 166
    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 167
    .line 168
    .line 169
    move-result v1

    .line 170
    if-nez v1, :cond_8

    .line 171
    .line 172
    sget v1, Lcom/dsh/mobile/R$string;->notify_body_with_detail:I

    .line 173
    .line 174
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->detail:Ljava/lang/String;

    .line 175
    .line 176
    filled-new-array {v0, p0}, [Ljava/lang/Object;

    .line 177
    .line 178
    .line 179
    move-result-object p0

    .line 180
    invoke-virtual {p1, v1, p0}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 181
    .line 182
    .line 183
    move-result-object p0

    .line 184
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 185
    .line 186
    .line 187
    return-object p0

    .line 188
    :cond_8
    return-object v0
.end method

.method public final channelId(Landroid/content/Context;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->kind:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 5
    .line 6
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService$EventKind;->COMPLETED:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 7
    .line 8
    if-ne p0, v0, :cond_0

    .line 9
    .line 10
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 11
    .line 12
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$doneChannelId(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0

    .line 17
    :cond_0
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 18
    .line 19
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$attentionChannelId(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method

.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->scope:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->deviceId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Lcom/dsh/mobile/TaskKeepAliveService$EventKind;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->kind:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionTitle:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->detail:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->workspaceId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component8()Ljava/lang/Long;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->endedAtHost:Ljava/lang/Long;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;)Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;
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
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    new-instance p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;

    .line 20
    .line 21
    invoke-direct/range {p0 .. p8}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;)V

    .line 22
    .line 23
    .line 24
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->scope:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->scope:Ljava/lang/String;

    .line 16
    .line 17
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->deviceId:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->deviceId:Ljava/lang/String;

    .line 27
    .line 28
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-nez v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionId:Ljava/lang/String;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionId:Ljava/lang/String;

    .line 38
    .line 39
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-nez v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->kind:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 47
    .line 48
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->kind:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 49
    .line 50
    if-eq v1, v3, :cond_5

    .line 51
    .line 52
    return v2

    .line 53
    :cond_5
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionTitle:Ljava/lang/String;

    .line 54
    .line 55
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionTitle:Ljava/lang/String;

    .line 56
    .line 57
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    move-result v1

    .line 61
    if-nez v1, :cond_6

    .line 62
    .line 63
    return v2

    .line 64
    :cond_6
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->detail:Ljava/lang/String;

    .line 65
    .line 66
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->detail:Ljava/lang/String;

    .line 67
    .line 68
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    if-nez v1, :cond_7

    .line 73
    .line 74
    return v2

    .line 75
    :cond_7
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->workspaceId:Ljava/lang/String;

    .line 76
    .line 77
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->workspaceId:Ljava/lang/String;

    .line 78
    .line 79
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 80
    .line 81
    .line 82
    move-result v1

    .line 83
    if-nez v1, :cond_8

    .line 84
    .line 85
    return v2

    .line 86
    :cond_8
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->endedAtHost:Ljava/lang/Long;

    .line 87
    .line 88
    iget-object p1, p1, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->endedAtHost:Ljava/lang/Long;

    .line 89
    .line 90
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 91
    .line 92
    .line 93
    move-result p0

    .line 94
    if-nez p0, :cond_9

    .line 95
    .line 96
    return v2

    .line 97
    :cond_9
    return v0
.end method

.method public final getDetail()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->detail:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDeviceId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->deviceId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEndedAtHost()Ljava/lang/Long;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->endedAtHost:Ljava/lang/Long;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getKind()Lcom/dsh/mobile/TaskKeepAliveService$EventKind;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->kind:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getScope()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->scope:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSessionId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSessionTitle()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionTitle:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getWorkspaceId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->workspaceId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->scope:Ljava/lang/String;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x1f

    .line 8
    .line 9
    mul-int/2addr v0, v1

    .line 10
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->deviceId:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionId:Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->kind:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 23
    .line 24
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    add-int/2addr v2, v0

    .line 29
    mul-int/2addr v2, v1

    .line 30
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionTitle:Ljava/lang/String;

    .line 31
    .line 32
    invoke-static {v2, v1, v0}, Lo50;->f(IILjava/lang/String;)I

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->detail:Ljava/lang/String;

    .line 37
    .line 38
    const/4 v3, 0x0

    .line 39
    if-nez v2, :cond_0

    .line 40
    .line 41
    move v2, v3

    .line 42
    goto :goto_0

    .line 43
    :cond_0
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 44
    .line 45
    .line 46
    move-result v2

    .line 47
    :goto_0
    add-int/2addr v0, v2

    .line 48
    mul-int/2addr v0, v1

    .line 49
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->workspaceId:Ljava/lang/String;

    .line 50
    .line 51
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 52
    .line 53
    .line 54
    move-result v0

    .line 55
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->endedAtHost:Ljava/lang/Long;

    .line 56
    .line 57
    if-eqz p0, :cond_1

    .line 58
    .line 59
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 60
    .line 61
    .line 62
    move-result v3

    .line 63
    :cond_1
    add-int/2addr v0, v3

    .line 64
    return v0
.end method

.method public final headline(Landroid/content/Context;)Ljava/lang/String;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->kind:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 5
    .line 6
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 7
    .line 8
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    aget v0, v0, v1

    .line 13
    .line 14
    const/4 v1, 0x1

    .line 15
    if-eq v0, v1, :cond_2

    .line 16
    .line 17
    const/4 v1, 0x2

    .line 18
    if-eq v0, v1, :cond_1

    .line 19
    .line 20
    const/4 v1, 0x3

    .line 21
    if-ne v0, v1, :cond_0

    .line 22
    .line 23
    sget p0, Lcom/dsh/mobile/R$string;->notify_pending_title:I

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    invoke-static {p0}, Loy3;->c(Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    const/4 p0, 0x0

    .line 30
    throw p0

    .line 31
    :cond_1
    sget p0, Lcom/dsh/mobile/R$string;->notify_failed_title:I

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_2
    sget p0, Lcom/dsh/mobile/R$string;->notify_completed_title:I

    .line 35
    .line 36
    :goto_0
    invoke-virtual {p1, p0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    return-object p0
.end method

.method public toString()Ljava/lang/String;
    .locals 10

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->scope:Ljava/lang/String;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->deviceId:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionId:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->kind:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->sessionTitle:Ljava/lang/String;

    .line 10
    .line 11
    iget-object v5, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->detail:Ljava/lang/String;

    .line 12
    .line 13
    iget-object v6, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->workspaceId:Ljava/lang/String;

    .line 14
    .line 15
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->endedAtHost:Ljava/lang/Long;

    .line 16
    .line 17
    const-string v7, ", deviceId="

    .line 18
    .line 19
    const-string v8, ", sessionId="

    .line 20
    .line 21
    const-string v9, "MonitorEvent(scope="

    .line 22
    .line 23
    invoke-static {v9, v0, v7, v1, v8}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    const-string v1, ", kind="

    .line 31
    .line 32
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    const-string v1, ", sessionTitle="

    .line 39
    .line 40
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v1, ", detail="

    .line 44
    .line 45
    const-string v2, ", workspaceId="

    .line 46
    .line 47
    invoke-static {v0, v4, v1, v5, v2}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string v1, ", endedAtHost="

    .line 54
    .line 55
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    const-string p0, ")"

    .line 62
    .line 63
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    return-object p0
.end method
