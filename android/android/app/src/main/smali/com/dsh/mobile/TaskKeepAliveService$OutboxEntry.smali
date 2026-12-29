.class public final Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/TaskKeepAliveService;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "OutboxEntry"
.end annotation


# instance fields
.field private final attachments:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;",
            ">;"
        }
    .end annotation
.end field

.field private final attempts:I

.field private final createdAt:J

.field private final id:Ljava/lang/String;

.field private final inflightSince:J

.field private final lastError:Ljava/lang/String;

.field private final localSeq:Ljava/lang/Long;

.field private final mode:Ljava/lang/String;

.field private final modelEffort:Ljava/lang/String;

.field private final modelId:Ljava/lang/String;

.field private final modelProvider:Ljava/lang/String;

.field private final nextAt:J

.field private final scope:Ljava/lang/String;

.field private final seq:Ljava/lang/Long;

.field private final sessionId:Ljava/lang/String;

.field private final state:Ljava/lang/String;

.field private final subagentParentId:Ljava/lang/String;

.field private final text:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JIJLjava/lang/String;Ljava/lang/String;Ljava/util/List;J)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            "Ljava/lang/Long;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "JIJ",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;",
            ">;J)V"
        }
    .end annotation

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p17 .. p17}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p19 .. p19}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->id:Ljava/lang/String;

    .line 6
    iput-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->scope:Ljava/lang/String;

    .line 7
    iput-object p3, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->sessionId:Ljava/lang/String;

    .line 8
    iput-object p4, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->subagentParentId:Ljava/lang/String;

    .line 9
    iput-object p5, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->text:Ljava/lang/String;

    .line 10
    iput-object p6, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->mode:Ljava/lang/String;

    .line 11
    iput-object p7, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->seq:Ljava/lang/Long;

    .line 12
    iput-object p8, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->localSeq:Ljava/lang/Long;

    .line 13
    iput-object p9, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelProvider:Ljava/lang/String;

    .line 14
    iput-object p10, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelId:Ljava/lang/String;

    .line 15
    iput-object p11, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelEffort:Ljava/lang/String;

    .line 16
    iput-wide p12, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->createdAt:J

    .line 17
    iput p14, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attempts:I

    move-wide p1, p15

    .line 18
    iput-wide p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->nextAt:J

    move-object/from16 p1, p17

    .line 19
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->state:Ljava/lang/String;

    move-object/from16 p1, p18

    .line 20
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->lastError:Ljava/lang/String;

    move-object/from16 p1, p19

    .line 21
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attachments:Ljava/util/List;

    move-wide/from16 p1, p20

    .line 22
    iput-wide p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->inflightSince:J

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JIJLjava/lang/String;Ljava/lang/String;Ljava/util/List;JILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 25

    move/from16 v0, p22

    and-int/lit8 v1, v0, 0x8

    const/4 v2, 0x0

    if-eqz v1, :cond_0

    move-object v7, v2

    goto :goto_0

    :cond_0
    move-object/from16 v7, p4

    :goto_0
    and-int/lit8 v1, v0, 0x20

    if-eqz v1, :cond_1

    move-object v9, v2

    goto :goto_1

    :cond_1
    move-object/from16 v9, p6

    :goto_1
    and-int/lit8 v1, v0, 0x40

    if-eqz v1, :cond_2

    move-object v10, v2

    goto :goto_2

    :cond_2
    move-object/from16 v10, p7

    :goto_2
    and-int/lit16 v1, v0, 0x80

    if-eqz v1, :cond_3

    move-object v11, v2

    goto :goto_3

    :cond_3
    move-object/from16 v11, p8

    :goto_3
    and-int/lit16 v1, v0, 0x100

    if-eqz v1, :cond_4

    move-object v12, v2

    goto :goto_4

    :cond_4
    move-object/from16 v12, p9

    :goto_4
    and-int/lit16 v1, v0, 0x200

    if-eqz v1, :cond_5

    move-object v13, v2

    goto :goto_5

    :cond_5
    move-object/from16 v13, p10

    :goto_5
    and-int/lit16 v1, v0, 0x400

    if-eqz v1, :cond_6

    move-object v14, v2

    goto :goto_6

    :cond_6
    move-object/from16 v14, p11

    :goto_6
    and-int/lit16 v1, v0, 0x1000

    if-eqz v1, :cond_7

    const/4 v1, 0x0

    move/from16 v17, v1

    goto :goto_7

    :cond_7
    move/from16 v17, p14

    :goto_7
    and-int/lit16 v1, v0, 0x4000

    if-eqz v1, :cond_8

    .line 1
    const-string v1, "waiting"

    move-object/from16 v20, v1

    goto :goto_8

    :cond_8
    move-object/from16 v20, p17

    :goto_8
    const v1, 0x8000

    and-int/2addr v1, v0

    if-eqz v1, :cond_9

    move-object/from16 v21, v2

    goto :goto_9

    :cond_9
    move-object/from16 v21, p18

    :goto_9
    const/high16 v1, 0x10000

    and-int/2addr v1, v0

    if-eqz v1, :cond_a

    .line 2
    sget-object v1, Lvk0;->W:Lvk0;

    move-object/from16 v22, v1

    goto :goto_a

    :cond_a
    move-object/from16 v22, p19

    :goto_a
    const/high16 v1, 0x20000

    and-int/2addr v0, v1

    if-eqz v0, :cond_b

    const-wide/16 v0, 0x0

    move-wide/from16 v23, v0

    :goto_b
    move-object/from16 v3, p0

    move-object/from16 v4, p1

    move-object/from16 v5, p2

    move-object/from16 v6, p3

    move-object/from16 v8, p5

    move-wide/from16 v15, p12

    move-wide/from16 v18, p15

    goto :goto_c

    :cond_b
    move-wide/from16 v23, p20

    goto :goto_b

    .line 3
    :goto_c
    invoke-direct/range {v3 .. v24}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JIJLjava/lang/String;Ljava/lang/String;Ljava/util/List;J)V

    return-void
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JIJLjava/lang/String;Ljava/lang/String;Ljava/util/List;JILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    move/from16 v1, p22

    and-int/lit8 v2, v1, 0x1

    if-eqz v2, :cond_0

    iget-object v2, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->id:Ljava/lang/String;

    goto :goto_0

    :cond_0
    move-object/from16 v2, p1

    :goto_0
    and-int/lit8 v3, v1, 0x2

    if-eqz v3, :cond_1

    iget-object v3, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->scope:Ljava/lang/String;

    goto :goto_1

    :cond_1
    move-object/from16 v3, p2

    :goto_1
    and-int/lit8 v4, v1, 0x4

    if-eqz v4, :cond_2

    iget-object v4, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->sessionId:Ljava/lang/String;

    goto :goto_2

    :cond_2
    move-object/from16 v4, p3

    :goto_2
    and-int/lit8 v5, v1, 0x8

    if-eqz v5, :cond_3

    iget-object v5, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->subagentParentId:Ljava/lang/String;

    goto :goto_3

    :cond_3
    move-object/from16 v5, p4

    :goto_3
    and-int/lit8 v6, v1, 0x10

    if-eqz v6, :cond_4

    iget-object v6, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->text:Ljava/lang/String;

    goto :goto_4

    :cond_4
    move-object/from16 v6, p5

    :goto_4
    and-int/lit8 v7, v1, 0x20

    if-eqz v7, :cond_5

    iget-object v7, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->mode:Ljava/lang/String;

    goto :goto_5

    :cond_5
    move-object/from16 v7, p6

    :goto_5
    and-int/lit8 v8, v1, 0x40

    if-eqz v8, :cond_6

    iget-object v8, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->seq:Ljava/lang/Long;

    goto :goto_6

    :cond_6
    move-object/from16 v8, p7

    :goto_6
    and-int/lit16 v9, v1, 0x80

    if-eqz v9, :cond_7

    iget-object v9, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->localSeq:Ljava/lang/Long;

    goto :goto_7

    :cond_7
    move-object/from16 v9, p8

    :goto_7
    and-int/lit16 v10, v1, 0x100

    if-eqz v10, :cond_8

    iget-object v10, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelProvider:Ljava/lang/String;

    goto :goto_8

    :cond_8
    move-object/from16 v10, p9

    :goto_8
    and-int/lit16 v11, v1, 0x200

    if-eqz v11, :cond_9

    iget-object v11, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelId:Ljava/lang/String;

    goto :goto_9

    :cond_9
    move-object/from16 v11, p10

    :goto_9
    and-int/lit16 v12, v1, 0x400

    if-eqz v12, :cond_a

    iget-object v12, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelEffort:Ljava/lang/String;

    goto :goto_a

    :cond_a
    move-object/from16 v12, p11

    :goto_a
    and-int/lit16 v13, v1, 0x800

    if-eqz v13, :cond_b

    iget-wide v13, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->createdAt:J

    goto :goto_b

    :cond_b
    move-wide/from16 v13, p12

    :goto_b
    and-int/lit16 v15, v1, 0x1000

    if-eqz v15, :cond_c

    iget v15, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attempts:I

    goto :goto_c

    :cond_c
    move/from16 v15, p14

    :goto_c
    move-object/from16 p1, v2

    and-int/lit16 v2, v1, 0x2000

    move-object/from16 p2, v3

    if-eqz v2, :cond_d

    iget-wide v2, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->nextAt:J

    goto :goto_d

    :cond_d
    move-wide/from16 v2, p15

    :goto_d
    move-wide/from16 p3, v2

    and-int/lit16 v2, v1, 0x4000

    if-eqz v2, :cond_e

    iget-object v2, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->state:Ljava/lang/String;

    goto :goto_e

    :cond_e
    move-object/from16 v2, p17

    :goto_e
    const v3, 0x8000

    and-int/2addr v3, v1

    if-eqz v3, :cond_f

    iget-object v3, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->lastError:Ljava/lang/String;

    goto :goto_f

    :cond_f
    move-object/from16 v3, p18

    :goto_f
    const/high16 v16, 0x10000

    and-int v16, v1, v16

    if-eqz v16, :cond_10

    iget-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attachments:Ljava/util/List;

    goto :goto_10

    :cond_10
    move-object/from16 v1, p19

    :goto_10
    const/high16 v16, 0x20000

    and-int v16, p22, v16

    if-eqz v16, :cond_11

    move-object/from16 p6, v1

    move-object/from16 p5, v2

    iget-wide v1, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->inflightSince:J

    move-object/from16 p18, p5

    move-object/from16 p20, p6

    move-wide/from16 p21, v1

    :goto_11
    move-wide/from16 p16, p3

    move-object/from16 p19, v3

    move-object/from16 p4, v4

    move-object/from16 p5, v5

    move-object/from16 p6, v6

    move-object/from16 p7, v7

    move-object/from16 p8, v8

    move-object/from16 p9, v9

    move-object/from16 p10, v10

    move-object/from16 p11, v11

    move-object/from16 p12, v12

    move-wide/from16 p13, v13

    move/from16 p15, v15

    move-object/from16 p3, p2

    move-object/from16 p2, p1

    move-object/from16 p1, v0

    goto :goto_12

    :cond_11
    move-wide/from16 p21, p20

    move-object/from16 p20, v1

    move-object/from16 p18, v2

    goto :goto_11

    :goto_12
    invoke-virtual/range {p1 .. p22}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->copy(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JIJLjava/lang/String;Ljava/lang/String;Ljava/util/List;J)Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    move-result-object v0

    return-object v0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->id:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component10()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component11()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelEffort:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component12()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->createdAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component13()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attempts:I

    .line 2
    .line 3
    return p0
.end method

.method public final component14()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->nextAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component15()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->state:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component16()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->lastError:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component17()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attachments:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component18()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->inflightSince:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->scope:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->sessionId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->subagentParentId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->text:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->mode:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Ljava/lang/Long;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->seq:Ljava/lang/Long;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component8()Ljava/lang/Long;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->localSeq:Ljava/lang/Long;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component9()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelProvider:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JIJLjava/lang/String;Ljava/lang/String;Ljava/util/List;J)Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;
    .locals 22
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            "Ljava/lang/Long;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "JIJ",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;",
            ">;J)",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;"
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
    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual/range {p17 .. p17}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual/range {p19 .. p19}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 20
    .line 21
    move-object/from16 v1, p1

    .line 22
    .line 23
    move-object/from16 v2, p2

    .line 24
    .line 25
    move-object/from16 v3, p3

    .line 26
    .line 27
    move-object/from16 v4, p4

    .line 28
    .line 29
    move-object/from16 v5, p5

    .line 30
    .line 31
    move-object/from16 v6, p6

    .line 32
    .line 33
    move-object/from16 v7, p7

    .line 34
    .line 35
    move-object/from16 v8, p8

    .line 36
    .line 37
    move-object/from16 v9, p9

    .line 38
    .line 39
    move-object/from16 v10, p10

    .line 40
    .line 41
    move-object/from16 v11, p11

    .line 42
    .line 43
    move-wide/from16 v12, p12

    .line 44
    .line 45
    move/from16 v14, p14

    .line 46
    .line 47
    move-wide/from16 v15, p15

    .line 48
    .line 49
    move-object/from16 v17, p17

    .line 50
    .line 51
    move-object/from16 v18, p18

    .line 52
    .line 53
    move-object/from16 v19, p19

    .line 54
    .line 55
    move-wide/from16 v20, p20

    .line 56
    .line 57
    invoke-direct/range {v0 .. v21}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JIJLjava/lang/String;Ljava/lang/String;Ljava/util/List;J)V

    .line 58
    .line 59
    .line 60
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
    instance-of v1, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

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
    check-cast p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->id:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->id:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->scope:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->scope:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->sessionId:Ljava/lang/String;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->sessionId:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->subagentParentId:Ljava/lang/String;

    .line 47
    .line 48
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->subagentParentId:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->text:Ljava/lang/String;

    .line 58
    .line 59
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->text:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->mode:Ljava/lang/String;

    .line 69
    .line 70
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->mode:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->seq:Ljava/lang/Long;

    .line 80
    .line 81
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->seq:Ljava/lang/Long;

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
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->localSeq:Ljava/lang/Long;

    .line 91
    .line 92
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->localSeq:Ljava/lang/Long;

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
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelProvider:Ljava/lang/String;

    .line 102
    .line 103
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelProvider:Ljava/lang/String;

    .line 104
    .line 105
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    move-result v1

    .line 109
    if-nez v1, :cond_a

    .line 110
    .line 111
    return v2

    .line 112
    :cond_a
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelId:Ljava/lang/String;

    .line 113
    .line 114
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelId:Ljava/lang/String;

    .line 115
    .line 116
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 117
    .line 118
    .line 119
    move-result v1

    .line 120
    if-nez v1, :cond_b

    .line 121
    .line 122
    return v2

    .line 123
    :cond_b
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelEffort:Ljava/lang/String;

    .line 124
    .line 125
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelEffort:Ljava/lang/String;

    .line 126
    .line 127
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 128
    .line 129
    .line 130
    move-result v1

    .line 131
    if-nez v1, :cond_c

    .line 132
    .line 133
    return v2

    .line 134
    :cond_c
    iget-wide v3, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->createdAt:J

    .line 135
    .line 136
    iget-wide v5, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->createdAt:J

    .line 137
    .line 138
    cmp-long v1, v3, v5

    .line 139
    .line 140
    if-eqz v1, :cond_d

    .line 141
    .line 142
    return v2

    .line 143
    :cond_d
    iget v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attempts:I

    .line 144
    .line 145
    iget v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attempts:I

    .line 146
    .line 147
    if-eq v1, v3, :cond_e

    .line 148
    .line 149
    return v2

    .line 150
    :cond_e
    iget-wide v3, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->nextAt:J

    .line 151
    .line 152
    iget-wide v5, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->nextAt:J

    .line 153
    .line 154
    cmp-long v1, v3, v5

    .line 155
    .line 156
    if-eqz v1, :cond_f

    .line 157
    .line 158
    return v2

    .line 159
    :cond_f
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->state:Ljava/lang/String;

    .line 160
    .line 161
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->state:Ljava/lang/String;

    .line 162
    .line 163
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 164
    .line 165
    .line 166
    move-result v1

    .line 167
    if-nez v1, :cond_10

    .line 168
    .line 169
    return v2

    .line 170
    :cond_10
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->lastError:Ljava/lang/String;

    .line 171
    .line 172
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->lastError:Ljava/lang/String;

    .line 173
    .line 174
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 175
    .line 176
    .line 177
    move-result v1

    .line 178
    if-nez v1, :cond_11

    .line 179
    .line 180
    return v2

    .line 181
    :cond_11
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attachments:Ljava/util/List;

    .line 182
    .line 183
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attachments:Ljava/util/List;

    .line 184
    .line 185
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 186
    .line 187
    .line 188
    move-result v1

    .line 189
    if-nez v1, :cond_12

    .line 190
    .line 191
    return v2

    .line 192
    :cond_12
    iget-wide v3, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->inflightSince:J

    .line 193
    .line 194
    iget-wide p0, p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->inflightSince:J

    .line 195
    .line 196
    cmp-long p0, v3, p0

    .line 197
    .line 198
    if-eqz p0, :cond_13

    .line 199
    .line 200
    return v2

    .line 201
    :cond_13
    return v0
.end method

.method public final getAttachments()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attachments:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getAttempts()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attempts:I

    .line 2
    .line 3
    return p0
.end method

.method public final getCreatedAt()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->createdAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->id:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getInflightSince()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->inflightSince:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getLastError()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->lastError:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLocalSeq()Ljava/lang/Long;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->localSeq:Ljava/lang/Long;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMode()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->mode:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getModelEffort()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelEffort:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getModelId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getModelProvider()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelProvider:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getNextAt()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->nextAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getScope()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->scope:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSeq()Ljava/lang/Long;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->seq:Ljava/lang/Long;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSessionId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->sessionId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getState()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->state:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSubagentParentId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->subagentParentId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getText()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->text:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->id:Ljava/lang/String;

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
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->scope:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->sessionId:Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->subagentParentId:Ljava/lang/String;

    .line 23
    .line 24
    const/4 v3, 0x0

    .line 25
    if-nez v2, :cond_0

    .line 26
    .line 27
    move v2, v3

    .line 28
    goto :goto_0

    .line 29
    :cond_0
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    :goto_0
    add-int/2addr v0, v2

    .line 34
    mul-int/2addr v0, v1

    .line 35
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->text:Ljava/lang/String;

    .line 36
    .line 37
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->mode:Ljava/lang/String;

    .line 42
    .line 43
    if-nez v2, :cond_1

    .line 44
    .line 45
    move v2, v3

    .line 46
    goto :goto_1

    .line 47
    :cond_1
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 48
    .line 49
    .line 50
    move-result v2

    .line 51
    :goto_1
    add-int/2addr v0, v2

    .line 52
    mul-int/2addr v0, v1

    .line 53
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->seq:Ljava/lang/Long;

    .line 54
    .line 55
    if-nez v2, :cond_2

    .line 56
    .line 57
    move v2, v3

    .line 58
    goto :goto_2

    .line 59
    :cond_2
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 60
    .line 61
    .line 62
    move-result v2

    .line 63
    :goto_2
    add-int/2addr v0, v2

    .line 64
    mul-int/2addr v0, v1

    .line 65
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->localSeq:Ljava/lang/Long;

    .line 66
    .line 67
    if-nez v2, :cond_3

    .line 68
    .line 69
    move v2, v3

    .line 70
    goto :goto_3

    .line 71
    :cond_3
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 72
    .line 73
    .line 74
    move-result v2

    .line 75
    :goto_3
    add-int/2addr v0, v2

    .line 76
    mul-int/2addr v0, v1

    .line 77
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelProvider:Ljava/lang/String;

    .line 78
    .line 79
    if-nez v2, :cond_4

    .line 80
    .line 81
    move v2, v3

    .line 82
    goto :goto_4

    .line 83
    :cond_4
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 84
    .line 85
    .line 86
    move-result v2

    .line 87
    :goto_4
    add-int/2addr v0, v2

    .line 88
    mul-int/2addr v0, v1

    .line 89
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelId:Ljava/lang/String;

    .line 90
    .line 91
    if-nez v2, :cond_5

    .line 92
    .line 93
    move v2, v3

    .line 94
    goto :goto_5

    .line 95
    :cond_5
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 96
    .line 97
    .line 98
    move-result v2

    .line 99
    :goto_5
    add-int/2addr v0, v2

    .line 100
    mul-int/2addr v0, v1

    .line 101
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelEffort:Ljava/lang/String;

    .line 102
    .line 103
    if-nez v2, :cond_6

    .line 104
    .line 105
    move v2, v3

    .line 106
    goto :goto_6

    .line 107
    :cond_6
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 108
    .line 109
    .line 110
    move-result v2

    .line 111
    :goto_6
    add-int/2addr v0, v2

    .line 112
    mul-int/2addr v0, v1

    .line 113
    iget-wide v4, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->createdAt:J

    .line 114
    .line 115
    invoke-static {v0, v1, v4, v5}, Lc70;->c(IIJ)I

    .line 116
    .line 117
    .line 118
    move-result v0

    .line 119
    iget v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attempts:I

    .line 120
    .line 121
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 122
    .line 123
    .line 124
    move-result v0

    .line 125
    iget-wide v4, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->nextAt:J

    .line 126
    .line 127
    invoke-static {v0, v1, v4, v5}, Lc70;->c(IIJ)I

    .line 128
    .line 129
    .line 130
    move-result v0

    .line 131
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->state:Ljava/lang/String;

    .line 132
    .line 133
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 134
    .line 135
    .line 136
    move-result v0

    .line 137
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->lastError:Ljava/lang/String;

    .line 138
    .line 139
    if-eqz v2, :cond_7

    .line 140
    .line 141
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 142
    .line 143
    .line 144
    move-result v3

    .line 145
    :cond_7
    add-int/2addr v0, v3

    .line 146
    mul-int/2addr v0, v1

    .line 147
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attachments:Ljava/util/List;

    .line 148
    .line 149
    invoke-static {v0, v1, v2}, Lc70;->d(IILjava/util/List;)I

    .line 150
    .line 151
    .line 152
    move-result v0

    .line 153
    iget-wide v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->inflightSince:J

    .line 154
    .line 155
    invoke-static {v1, v2}, Ljava/lang/Long;->hashCode(J)I

    .line 156
    .line 157
    .line 158
    move-result p0

    .line 159
    add-int/2addr p0, v0

    .line 160
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 24

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->id:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->scope:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->sessionId:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v4, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->subagentParentId:Ljava/lang/String;

    .line 10
    .line 11
    iget-object v5, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->text:Ljava/lang/String;

    .line 12
    .line 13
    iget-object v6, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->mode:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v7, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->seq:Ljava/lang/Long;

    .line 16
    .line 17
    iget-object v8, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->localSeq:Ljava/lang/Long;

    .line 18
    .line 19
    iget-object v9, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelProvider:Ljava/lang/String;

    .line 20
    .line 21
    iget-object v10, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelId:Ljava/lang/String;

    .line 22
    .line 23
    iget-object v11, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->modelEffort:Ljava/lang/String;

    .line 24
    .line 25
    iget-wide v12, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->createdAt:J

    .line 26
    .line 27
    iget v14, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attempts:I

    .line 28
    .line 29
    move/from16 v16, v14

    .line 30
    .line 31
    iget-wide v14, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->nextAt:J

    .line 32
    .line 33
    move-wide/from16 v17, v14

    .line 34
    .line 35
    iget-object v14, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->state:Ljava/lang/String;

    .line 36
    .line 37
    iget-object v15, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->lastError:Ljava/lang/String;

    .line 38
    .line 39
    move-object/from16 v19, v15

    .line 40
    .line 41
    iget-object v15, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->attachments:Ljava/util/List;

    .line 42
    .line 43
    move-object/from16 v20, v14

    .line 44
    .line 45
    move-object/from16 v21, v15

    .line 46
    .line 47
    iget-wide v14, v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->inflightSince:J

    .line 48
    .line 49
    const-string v0, ", scope="

    .line 50
    .line 51
    move-wide/from16 v22, v14

    .line 52
    .line 53
    const-string v14, ", sessionId="

    .line 54
    .line 55
    const-string v15, "OutboxEntry(id="

    .line 56
    .line 57
    invoke-static {v15, v1, v0, v2, v14}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    const-string v1, ", subagentParentId="

    .line 62
    .line 63
    const-string v2, ", text="

    .line 64
    .line 65
    invoke-static {v0, v3, v1, v4, v2}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    const-string v1, ", mode="

    .line 69
    .line 70
    const-string v2, ", seq="

    .line 71
    .line 72
    invoke-static {v0, v5, v1, v6, v2}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    const-string v1, ", localSeq="

    .line 79
    .line 80
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 84
    .line 85
    .line 86
    const-string v1, ", modelProvider="

    .line 87
    .line 88
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    const-string v1, ", modelId="

    .line 92
    .line 93
    const-string v2, ", modelEffort="

    .line 94
    .line 95
    invoke-static {v0, v9, v1, v10, v2}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {v0, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    const-string v1, ", createdAt="

    .line 102
    .line 103
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 104
    .line 105
    .line 106
    invoke-virtual {v0, v12, v13}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 107
    .line 108
    .line 109
    const-string v1, ", attempts="

    .line 110
    .line 111
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 112
    .line 113
    .line 114
    move/from16 v1, v16

    .line 115
    .line 116
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 117
    .line 118
    .line 119
    const-string v1, ", nextAt="

    .line 120
    .line 121
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 122
    .line 123
    .line 124
    move-wide/from16 v1, v17

    .line 125
    .line 126
    invoke-virtual {v0, v1, v2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 127
    .line 128
    .line 129
    const-string v1, ", state="

    .line 130
    .line 131
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 132
    .line 133
    .line 134
    move-object/from16 v1, v20

    .line 135
    .line 136
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 137
    .line 138
    .line 139
    const-string v1, ", lastError="

    .line 140
    .line 141
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 142
    .line 143
    .line 144
    move-object/from16 v1, v19

    .line 145
    .line 146
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 147
    .line 148
    .line 149
    const-string v1, ", attachments="

    .line 150
    .line 151
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 152
    .line 153
    .line 154
    move-object/from16 v1, v21

    .line 155
    .line 156
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 157
    .line 158
    .line 159
    const-string v1, ", inflightSince="

    .line 160
    .line 161
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 162
    .line 163
    .line 164
    move-wide/from16 v1, v22

    .line 165
    .line 166
    invoke-virtual {v0, v1, v2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 167
    .line 168
    .line 169
    const-string v1, ")"

    .line 170
    .line 171
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 172
    .line 173
    .line 174
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 175
    .line 176
    .line 177
    move-result-object v0

    .line 178
    return-object v0
.end method
