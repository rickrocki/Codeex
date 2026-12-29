.class public final Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/TaskKeepAliveService;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "TargetConfig"
.end annotation


# instance fields
.field private final baseUrls:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final clockSkewMs:J

.field private final cookie:Ljava/lang/String;

.field private final deviceId:Ljava/lang/String;

.field private final deviceKey:Ljava/lang/String;

.field private final envelopeKeys$delegate:Lkotlin/Lazy;

.field private final instanceId:Ljava/lang/String;

.field private final keyId:Ljava/lang/String;

.field private final notificationPreferences:Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;

.field private final p2pCandidates:Ljava/lang/String;

.field private final p2pLocalCandidates:Ljava/lang/String;

.field private final p2pPeerKey:Ljava/lang/String;

.field private final p2pPort:I

.field private final p2pPrivateKey:Ljava/lang/String;

.field private final scopeId:Ljava/lang/String;

.field private final token:Ljava/lang/String;

.field private final tunnelAddress:Ljava/lang/String;

.field private final tunnelKey:Ljava/lang/String;

.field private final tunnelPort:I


# direct methods
.method public constructor <init>(Ljava/util/List;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/lang/String;I)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "J",
            "Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "I",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "I)V"
        }
    .end annotation

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p17 .. p17}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p18 .. p18}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 3
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->baseUrls:Ljava/util/List;

    .line 4
    iput-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->cookie:Ljava/lang/String;

    .line 5
    iput-object p3, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->token:Ljava/lang/String;

    .line 6
    iput-object p4, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->instanceId:Ljava/lang/String;

    .line 7
    iput-object p5, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceId:Ljava/lang/String;

    .line 8
    iput-object p6, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->scopeId:Ljava/lang/String;

    .line 9
    iput-object p7, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->keyId:Ljava/lang/String;

    .line 10
    iput-object p8, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceKey:Ljava/lang/String;

    .line 11
    iput-wide p9, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->clockSkewMs:J

    .line 12
    iput-object p11, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->notificationPreferences:Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;

    .line 13
    iput-object p12, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelAddress:Ljava/lang/String;

    .line 14
    iput-object p13, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelKey:Ljava/lang/String;

    .line 15
    iput-object p14, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPrivateKey:Ljava/lang/String;

    .line 16
    iput-object p15, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPeerKey:Ljava/lang/String;

    move/from16 p1, p16

    .line 17
    iput p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPort:I

    move-object/from16 p1, p17

    .line 18
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pCandidates:Ljava/lang/String;

    move-object/from16 p1, p18

    .line 19
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pLocalCandidates:Ljava/lang/String;

    move/from16 p1, p19

    .line 20
    iput p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelPort:I

    .line 21
    new-instance p1, Lh32;

    const/16 p2, 0xc

    invoke-direct {p1, p0, p2}, Lh32;-><init>(Ljava/lang/Object;B)V

    .line 22
    new-instance p2, Lxt2;

    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 23
    iput-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->envelopeKeys$delegate:Lkotlin/Lazy;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/util/List;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/lang/String;IILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 23

    move/from16 v0, p20

    and-int/lit8 v1, v0, 0x20

    .line 1
    const-string v2, ""

    if-eqz v1, :cond_0

    move-object v9, v2

    goto :goto_0

    :cond_0
    move-object/from16 v9, p6

    :goto_0
    and-int/lit8 v1, v0, 0x40

    if-eqz v1, :cond_1

    move-object v10, v2

    goto :goto_1

    :cond_1
    move-object/from16 v10, p7

    :goto_1
    and-int/lit16 v1, v0, 0x80

    if-eqz v1, :cond_2

    move-object v11, v2

    goto :goto_2

    :cond_2
    move-object/from16 v11, p8

    :goto_2
    and-int/lit16 v1, v0, 0x100

    if-eqz v1, :cond_3

    const-wide/16 v3, 0x0

    move-wide v12, v3

    goto :goto_3

    :cond_3
    move-wide/from16 v12, p9

    :goto_3
    and-int/lit16 v1, v0, 0x200

    if-eqz v1, :cond_4

    const/4 v1, 0x0

    move-object v14, v1

    goto :goto_4

    :cond_4
    move-object/from16 v14, p11

    :goto_4
    and-int/lit16 v1, v0, 0x400

    if-eqz v1, :cond_5

    move-object v15, v2

    goto :goto_5

    :cond_5
    move-object/from16 v15, p12

    :goto_5
    and-int/lit16 v1, v0, 0x800

    if-eqz v1, :cond_6

    move-object/from16 v16, v2

    goto :goto_6

    :cond_6
    move-object/from16 v16, p13

    :goto_6
    and-int/lit16 v1, v0, 0x1000

    if-eqz v1, :cond_7

    move-object/from16 v17, v2

    goto :goto_7

    :cond_7
    move-object/from16 v17, p14

    :goto_7
    and-int/lit16 v1, v0, 0x2000

    if-eqz v1, :cond_8

    move-object/from16 v18, v2

    goto :goto_8

    :cond_8
    move-object/from16 v18, p15

    :goto_8
    and-int/lit16 v1, v0, 0x4000

    const/4 v3, 0x0

    if-eqz v1, :cond_9

    move/from16 v19, v3

    goto :goto_9

    :cond_9
    move/from16 v19, p16

    :goto_9
    const v1, 0x8000

    and-int/2addr v1, v0

    if-eqz v1, :cond_a

    move-object/from16 v20, v2

    goto :goto_a

    :cond_a
    move-object/from16 v20, p17

    :goto_a
    const/high16 v1, 0x10000

    and-int/2addr v1, v0

    if-eqz v1, :cond_b

    move-object/from16 v21, v2

    goto :goto_b

    :cond_b
    move-object/from16 v21, p18

    :goto_b
    const/high16 v1, 0x20000

    and-int/2addr v0, v1

    if-eqz v0, :cond_c

    move/from16 v22, v3

    move-object/from16 v4, p1

    move-object/from16 v5, p2

    move-object/from16 v6, p3

    move-object/from16 v7, p4

    move-object/from16 v8, p5

    move-object/from16 v3, p0

    goto :goto_c

    :cond_c
    move/from16 v22, p19

    move-object/from16 v3, p0

    move-object/from16 v4, p1

    move-object/from16 v5, p2

    move-object/from16 v6, p3

    move-object/from16 v7, p4

    move-object/from16 v8, p5

    :goto_c
    invoke-direct/range {v3 .. v22}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;-><init>(Ljava/util/List;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/lang/String;I)V

    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;)Lcom/dsh/mobile/DeviceEnvelope$Keys;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->envelopeKeys_delegate$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;)Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/util/List;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/lang/String;IILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    move/from16 v1, p20

    and-int/lit8 v2, v1, 0x1

    if-eqz v2, :cond_0

    iget-object v2, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->baseUrls:Ljava/util/List;

    goto :goto_0

    :cond_0
    move-object/from16 v2, p1

    :goto_0
    and-int/lit8 v3, v1, 0x2

    if-eqz v3, :cond_1

    iget-object v3, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->cookie:Ljava/lang/String;

    goto :goto_1

    :cond_1
    move-object/from16 v3, p2

    :goto_1
    and-int/lit8 v4, v1, 0x4

    if-eqz v4, :cond_2

    iget-object v4, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->token:Ljava/lang/String;

    goto :goto_2

    :cond_2
    move-object/from16 v4, p3

    :goto_2
    and-int/lit8 v5, v1, 0x8

    if-eqz v5, :cond_3

    iget-object v5, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->instanceId:Ljava/lang/String;

    goto :goto_3

    :cond_3
    move-object/from16 v5, p4

    :goto_3
    and-int/lit8 v6, v1, 0x10

    if-eqz v6, :cond_4

    iget-object v6, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceId:Ljava/lang/String;

    goto :goto_4

    :cond_4
    move-object/from16 v6, p5

    :goto_4
    and-int/lit8 v7, v1, 0x20

    if-eqz v7, :cond_5

    iget-object v7, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->scopeId:Ljava/lang/String;

    goto :goto_5

    :cond_5
    move-object/from16 v7, p6

    :goto_5
    and-int/lit8 v8, v1, 0x40

    if-eqz v8, :cond_6

    iget-object v8, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->keyId:Ljava/lang/String;

    goto :goto_6

    :cond_6
    move-object/from16 v8, p7

    :goto_6
    and-int/lit16 v9, v1, 0x80

    if-eqz v9, :cond_7

    iget-object v9, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceKey:Ljava/lang/String;

    goto :goto_7

    :cond_7
    move-object/from16 v9, p8

    :goto_7
    and-int/lit16 v10, v1, 0x100

    if-eqz v10, :cond_8

    iget-wide v10, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->clockSkewMs:J

    goto :goto_8

    :cond_8
    move-wide/from16 v10, p9

    :goto_8
    and-int/lit16 v12, v1, 0x200

    if-eqz v12, :cond_9

    iget-object v12, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->notificationPreferences:Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;

    goto :goto_9

    :cond_9
    move-object/from16 v12, p11

    :goto_9
    and-int/lit16 v13, v1, 0x400

    if-eqz v13, :cond_a

    iget-object v13, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelAddress:Ljava/lang/String;

    goto :goto_a

    :cond_a
    move-object/from16 v13, p12

    :goto_a
    and-int/lit16 v14, v1, 0x800

    if-eqz v14, :cond_b

    iget-object v14, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelKey:Ljava/lang/String;

    goto :goto_b

    :cond_b
    move-object/from16 v14, p13

    :goto_b
    and-int/lit16 v15, v1, 0x1000

    if-eqz v15, :cond_c

    iget-object v15, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPrivateKey:Ljava/lang/String;

    goto :goto_c

    :cond_c
    move-object/from16 v15, p14

    :goto_c
    move-object/from16 p1, v2

    and-int/lit16 v2, v1, 0x2000

    if-eqz v2, :cond_d

    iget-object v2, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPeerKey:Ljava/lang/String;

    goto :goto_d

    :cond_d
    move-object/from16 v2, p15

    :goto_d
    move-object/from16 p2, v2

    and-int/lit16 v2, v1, 0x4000

    if-eqz v2, :cond_e

    iget v2, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPort:I

    goto :goto_e

    :cond_e
    move/from16 v2, p16

    :goto_e
    const v16, 0x8000

    and-int v16, v1, v16

    if-eqz v16, :cond_f

    iget-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pCandidates:Ljava/lang/String;

    goto :goto_f

    :cond_f
    move-object/from16 v1, p17

    :goto_f
    const/high16 v16, 0x10000

    and-int v16, p20, v16

    move-object/from16 p3, v1

    if-eqz v16, :cond_10

    iget-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pLocalCandidates:Ljava/lang/String;

    goto :goto_10

    :cond_10
    move-object/from16 v1, p18

    :goto_10
    const/high16 v16, 0x20000

    and-int v16, p20, v16

    if-eqz v16, :cond_11

    move-object/from16 p4, v1

    iget v1, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelPort:I

    move-object/from16 p19, p4

    move/from16 p20, v1

    :goto_11
    move-object/from16 p16, p2

    move-object/from16 p18, p3

    move/from16 p17, v2

    move-object/from16 p3, v3

    move-object/from16 p4, v4

    move-object/from16 p5, v5

    move-object/from16 p6, v6

    move-object/from16 p7, v7

    move-object/from16 p8, v8

    move-object/from16 p9, v9

    move-wide/from16 p10, v10

    move-object/from16 p12, v12

    move-object/from16 p13, v13

    move-object/from16 p14, v14

    move-object/from16 p15, v15

    move-object/from16 p2, p1

    move-object/from16 p1, v0

    goto :goto_12

    :cond_11
    move/from16 p20, p19

    move-object/from16 p19, v1

    goto :goto_11

    :goto_12
    invoke-virtual/range {p1 .. p20}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->copy(Ljava/util/List;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/lang/String;I)Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    move-result-object v0

    return-object v0
.end method

.method private static final envelopeKeys_delegate$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;)Lcom/dsh/mobile/DeviceEnvelope$Keys;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->keyId:Ljava/lang/String;

    .line 2
    .line 3
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceKey:Ljava/lang/String;

    .line 10
    .line 11
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    sget-object v0, Lcom/dsh/mobile/DeviceEnvelope;->INSTANCE:Lcom/dsh/mobile/DeviceEnvelope;

    .line 18
    .line 19
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceKey:Ljava/lang/String;

    .line 20
    .line 21
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/DeviceEnvelope;->derive(Ljava/lang/String;)Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0

    .line 26
    :cond_0
    const/4 p0, 0x0

    .line 27
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->baseUrls:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component10()Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->notificationPreferences:Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component11()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelAddress:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component12()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component13()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPrivateKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component14()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPeerKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component15()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPort:I

    .line 2
    .line 3
    return p0
.end method

.method public final component16()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pCandidates:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component17()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pLocalCandidates:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component18()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelPort:I

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->cookie:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->token:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->instanceId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->scopeId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->keyId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component8()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component9()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->clockSkewMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(Ljava/util/List;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/lang/String;I)Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;
    .locals 20
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "J",
            "Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "I",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "I)",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;"
        }
    .end annotation

    .line 1
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual/range {p3 .. p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual/range {p4 .. p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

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
    invoke-virtual/range {p7 .. p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual/range {p8 .. p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-virtual/range {p12 .. p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    invoke-virtual/range {p13 .. p13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    invoke-virtual/range {p14 .. p14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    invoke-virtual/range {p15 .. p15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    invoke-virtual/range {p17 .. p17}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    invoke-virtual/range {p18 .. p18}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 44
    .line 45
    move-object/from16 v1, p1

    .line 46
    .line 47
    move-object/from16 v2, p2

    .line 48
    .line 49
    move-object/from16 v3, p3

    .line 50
    .line 51
    move-object/from16 v4, p4

    .line 52
    .line 53
    move-object/from16 v5, p5

    .line 54
    .line 55
    move-object/from16 v6, p6

    .line 56
    .line 57
    move-object/from16 v7, p7

    .line 58
    .line 59
    move-object/from16 v8, p8

    .line 60
    .line 61
    move-wide/from16 v9, p9

    .line 62
    .line 63
    move-object/from16 v11, p11

    .line 64
    .line 65
    move-object/from16 v12, p12

    .line 66
    .line 67
    move-object/from16 v13, p13

    .line 68
    .line 69
    move-object/from16 v14, p14

    .line 70
    .line 71
    move-object/from16 v15, p15

    .line 72
    .line 73
    move/from16 v16, p16

    .line 74
    .line 75
    move-object/from16 v17, p17

    .line 76
    .line 77
    move-object/from16 v18, p18

    .line 78
    .line 79
    move/from16 v19, p19

    .line 80
    .line 81
    invoke-direct/range {v0 .. v19}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;-><init>(Ljava/util/List;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/lang/String;I)V

    .line 82
    .line 83
    .line 84
    return-object v0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 7

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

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
    check-cast p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->baseUrls:Ljava/util/List;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->baseUrls:Ljava/util/List;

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
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->cookie:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->cookie:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->token:Ljava/lang/String;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->token:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->instanceId:Ljava/lang/String;

    .line 47
    .line 48
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->instanceId:Ljava/lang/String;

    .line 49
    .line 50
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-nez v1, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceId:Ljava/lang/String;

    .line 58
    .line 59
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceId:Ljava/lang/String;

    .line 60
    .line 61
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-nez v1, :cond_6

    .line 66
    .line 67
    return v2

    .line 68
    :cond_6
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->scopeId:Ljava/lang/String;

    .line 69
    .line 70
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->scopeId:Ljava/lang/String;

    .line 71
    .line 72
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 73
    .line 74
    .line 75
    move-result v1

    .line 76
    if-nez v1, :cond_7

    .line 77
    .line 78
    return v2

    .line 79
    :cond_7
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->keyId:Ljava/lang/String;

    .line 80
    .line 81
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->keyId:Ljava/lang/String;

    .line 82
    .line 83
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 84
    .line 85
    .line 86
    move-result v1

    .line 87
    if-nez v1, :cond_8

    .line 88
    .line 89
    return v2

    .line 90
    :cond_8
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceKey:Ljava/lang/String;

    .line 91
    .line 92
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceKey:Ljava/lang/String;

    .line 93
    .line 94
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    move-result v1

    .line 98
    if-nez v1, :cond_9

    .line 99
    .line 100
    return v2

    .line 101
    :cond_9
    iget-wide v3, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->clockSkewMs:J

    .line 102
    .line 103
    iget-wide v5, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->clockSkewMs:J

    .line 104
    .line 105
    cmp-long v1, v3, v5

    .line 106
    .line 107
    if-eqz v1, :cond_a

    .line 108
    .line 109
    return v2

    .line 110
    :cond_a
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->notificationPreferences:Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;

    .line 111
    .line 112
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->notificationPreferences:Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;

    .line 113
    .line 114
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 115
    .line 116
    .line 117
    move-result v1

    .line 118
    if-nez v1, :cond_b

    .line 119
    .line 120
    return v2

    .line 121
    :cond_b
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelAddress:Ljava/lang/String;

    .line 122
    .line 123
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelAddress:Ljava/lang/String;

    .line 124
    .line 125
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 126
    .line 127
    .line 128
    move-result v1

    .line 129
    if-nez v1, :cond_c

    .line 130
    .line 131
    return v2

    .line 132
    :cond_c
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelKey:Ljava/lang/String;

    .line 133
    .line 134
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelKey:Ljava/lang/String;

    .line 135
    .line 136
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 137
    .line 138
    .line 139
    move-result v1

    .line 140
    if-nez v1, :cond_d

    .line 141
    .line 142
    return v2

    .line 143
    :cond_d
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPrivateKey:Ljava/lang/String;

    .line 144
    .line 145
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPrivateKey:Ljava/lang/String;

    .line 146
    .line 147
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result v1

    .line 151
    if-nez v1, :cond_e

    .line 152
    .line 153
    return v2

    .line 154
    :cond_e
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPeerKey:Ljava/lang/String;

    .line 155
    .line 156
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPeerKey:Ljava/lang/String;

    .line 157
    .line 158
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 159
    .line 160
    .line 161
    move-result v1

    .line 162
    if-nez v1, :cond_f

    .line 163
    .line 164
    return v2

    .line 165
    :cond_f
    iget v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPort:I

    .line 166
    .line 167
    iget v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPort:I

    .line 168
    .line 169
    if-eq v1, v3, :cond_10

    .line 170
    .line 171
    return v2

    .line 172
    :cond_10
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pCandidates:Ljava/lang/String;

    .line 173
    .line 174
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pCandidates:Ljava/lang/String;

    .line 175
    .line 176
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 177
    .line 178
    .line 179
    move-result v1

    .line 180
    if-nez v1, :cond_11

    .line 181
    .line 182
    return v2

    .line 183
    :cond_11
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pLocalCandidates:Ljava/lang/String;

    .line 184
    .line 185
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pLocalCandidates:Ljava/lang/String;

    .line 186
    .line 187
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 188
    .line 189
    .line 190
    move-result v1

    .line 191
    if-nez v1, :cond_12

    .line 192
    .line 193
    return v2

    .line 194
    :cond_12
    iget p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelPort:I

    .line 195
    .line 196
    iget p1, p1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelPort:I

    .line 197
    .line 198
    if-eq p0, p1, :cond_13

    .line 199
    .line 200
    return v2

    .line 201
    :cond_13
    return v0
.end method

.method public final getBaseUrls()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->baseUrls:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getClockSkewMs()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->clockSkewMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getCookie()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->cookie:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDeviceId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDeviceKey()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEnvelopeKeys()Lcom/dsh/mobile/DeviceEnvelope$Keys;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->envelopeKeys$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getInstanceId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->instanceId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getKeyId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->keyId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getNotificationPreferences()Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->notificationPreferences:Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getP2pCandidates()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pCandidates:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getP2pLocalCandidates()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pLocalCandidates:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getP2pPeerKey()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPeerKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getP2pPort()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPort:I

    .line 2
    .line 3
    return p0
.end method

.method public final getP2pPrivateKey()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPrivateKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getScope()Ljava/lang/String;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->scopeId:Ljava/lang/String;

    .line 2
    .line 3
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceId:Ljava/lang/String;

    .line 10
    .line 11
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->instanceId:Ljava/lang/String;

    .line 18
    .line 19
    return-object p0

    .line 20
    :cond_0
    return-object v0
.end method

.method public final getScopeId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->scopeId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getToken()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->token:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTunnelAddress()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelAddress:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTunnelKey()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTunnelPort()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelPort:I

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->baseUrls:Ljava/util/List;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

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
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->cookie:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->token:Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->instanceId:Ljava/lang/String;

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceId:Ljava/lang/String;

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->scopeId:Ljava/lang/String;

    .line 35
    .line 36
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->keyId:Ljava/lang/String;

    .line 41
    .line 42
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceKey:Ljava/lang/String;

    .line 47
    .line 48
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    iget-wide v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->clockSkewMs:J

    .line 53
    .line 54
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->notificationPreferences:Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;

    .line 59
    .line 60
    if-nez v2, :cond_0

    .line 61
    .line 62
    const/4 v2, 0x0

    .line 63
    goto :goto_0

    .line 64
    :cond_0
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;->hashCode()I

    .line 65
    .line 66
    .line 67
    move-result v2

    .line 68
    :goto_0
    add-int/2addr v0, v2

    .line 69
    mul-int/2addr v0, v1

    .line 70
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelAddress:Ljava/lang/String;

    .line 71
    .line 72
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 73
    .line 74
    .line 75
    move-result v0

    .line 76
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelKey:Ljava/lang/String;

    .line 77
    .line 78
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 79
    .line 80
    .line 81
    move-result v0

    .line 82
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPrivateKey:Ljava/lang/String;

    .line 83
    .line 84
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPeerKey:Ljava/lang/String;

    .line 89
    .line 90
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 91
    .line 92
    .line 93
    move-result v0

    .line 94
    iget v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPort:I

    .line 95
    .line 96
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 97
    .line 98
    .line 99
    move-result v0

    .line 100
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pCandidates:Ljava/lang/String;

    .line 101
    .line 102
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 103
    .line 104
    .line 105
    move-result v0

    .line 106
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pLocalCandidates:Ljava/lang/String;

    .line 107
    .line 108
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 109
    .line 110
    .line 111
    move-result v0

    .line 112
    iget p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelPort:I

    .line 113
    .line 114
    invoke-static {p0}, Ljava/lang/Integer;->hashCode(I)I

    .line 115
    .line 116
    .line 117
    move-result p0

    .line 118
    add-int/2addr p0, v0

    .line 119
    return p0
.end method

.method public final key(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    const-string v0, ":"

    .line 9
    .line 10
    invoke-static {p0, v0, p1}, Lo50;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public final owns(Ljava/lang/String;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    new-instance v0, Ljava/lang/StringBuilder;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    const-string p0, ":"

    .line 17
    .line 18
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    const/4 v0, 0x0

    .line 26
    invoke-static {p1, p0, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 20

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->baseUrls:Ljava/util/List;

    .line 4
    .line 5
    iget-object v2, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->cookie:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->token:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v4, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->instanceId:Ljava/lang/String;

    .line 10
    .line 11
    iget-object v5, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceId:Ljava/lang/String;

    .line 12
    .line 13
    iget-object v6, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->scopeId:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v7, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->keyId:Ljava/lang/String;

    .line 16
    .line 17
    iget-object v8, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->deviceKey:Ljava/lang/String;

    .line 18
    .line 19
    iget-wide v9, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->clockSkewMs:J

    .line 20
    .line 21
    iget-object v11, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->notificationPreferences:Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;

    .line 22
    .line 23
    iget-object v12, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelAddress:Ljava/lang/String;

    .line 24
    .line 25
    iget-object v13, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelKey:Ljava/lang/String;

    .line 26
    .line 27
    iget-object v14, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPrivateKey:Ljava/lang/String;

    .line 28
    .line 29
    iget-object v15, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPeerKey:Ljava/lang/String;

    .line 30
    .line 31
    move-object/from16 v16, v14

    .line 32
    .line 33
    iget v14, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pPort:I

    .line 34
    .line 35
    move/from16 v17, v14

    .line 36
    .line 37
    iget-object v14, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pCandidates:Ljava/lang/String;

    .line 38
    .line 39
    move-object/from16 v18, v14

    .line 40
    .line 41
    iget-object v14, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->p2pLocalCandidates:Ljava/lang/String;

    .line 42
    .line 43
    iget v0, v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->tunnelPort:I

    .line 44
    .line 45
    move/from16 p0, v0

    .line 46
    .line 47
    new-instance v0, Ljava/lang/StringBuilder;

    .line 48
    .line 49
    move-object/from16 v19, v14

    .line 50
    .line 51
    const-string v14, "TargetConfig(baseUrls="

    .line 52
    .line 53
    invoke-direct {v0, v14}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    const-string v1, ", cookie="

    .line 60
    .line 61
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    const-string v1, ", token="

    .line 68
    .line 69
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 70
    .line 71
    .line 72
    const-string v1, ", instanceId="

    .line 73
    .line 74
    const-string v2, ", deviceId="

    .line 75
    .line 76
    invoke-static {v0, v3, v1, v4, v2}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    const-string v1, ", scopeId="

    .line 80
    .line 81
    const-string v2, ", keyId="

    .line 82
    .line 83
    invoke-static {v0, v5, v1, v6, v2}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    const-string v1, ", deviceKey="

    .line 87
    .line 88
    const-string v2, ", clockSkewMs="

    .line 89
    .line 90
    invoke-static {v0, v7, v1, v8, v2}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 91
    .line 92
    .line 93
    invoke-virtual {v0, v9, v10}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    const-string v1, ", notificationPreferences="

    .line 97
    .line 98
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    invoke-virtual {v0, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 102
    .line 103
    .line 104
    const-string v1, ", tunnelAddress="

    .line 105
    .line 106
    const-string v2, ", tunnelKey="

    .line 107
    .line 108
    invoke-static {v0, v1, v12, v2, v13}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 109
    .line 110
    .line 111
    const-string v1, ", p2pPrivateKey="

    .line 112
    .line 113
    const-string v2, ", p2pPeerKey="

    .line 114
    .line 115
    move-object/from16 v3, v16

    .line 116
    .line 117
    invoke-static {v0, v1, v3, v2, v15}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    const-string v1, ", p2pPort="

    .line 121
    .line 122
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 123
    .line 124
    .line 125
    move/from16 v1, v17

    .line 126
    .line 127
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    const-string v1, ", p2pCandidates="

    .line 131
    .line 132
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 133
    .line 134
    .line 135
    move-object/from16 v1, v18

    .line 136
    .line 137
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 138
    .line 139
    .line 140
    const-string v1, ", p2pLocalCandidates="

    .line 141
    .line 142
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 143
    .line 144
    .line 145
    move-object/from16 v1, v19

    .line 146
    .line 147
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 148
    .line 149
    .line 150
    const-string v1, ", tunnelPort="

    .line 151
    .line 152
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 153
    .line 154
    .line 155
    move/from16 v1, p0

    .line 156
    .line 157
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 158
    .line 159
    .line 160
    const-string v1, ")"

    .line 161
    .line 162
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 163
    .line 164
    .line 165
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 166
    .line 167
    .line 168
    move-result-object v0

    .line 169
    return-object v0
.end method
