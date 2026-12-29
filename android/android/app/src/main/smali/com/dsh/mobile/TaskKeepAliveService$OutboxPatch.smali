.class final Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/TaskKeepAliveService;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "OutboxPatch"
.end annotation


# instance fields
.field private final attempts:Ljava/lang/Integer;

.field private final drop:Z

.field private final id:Ljava/lang/String;

.field private final lastError:Ljava/lang/String;

.field private final nextAt:Ljava/lang/Long;

.field private final remove:Z

.field private final state:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;ZZLjava/lang/String;Ljava/lang/Integer;Ljava/lang/Long;Ljava/lang/String;)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 38
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->id:Ljava/lang/String;

    .line 39
    iput-boolean p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->remove:Z

    .line 40
    iput-boolean p3, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->drop:Z

    .line 41
    iput-object p4, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->state:Ljava/lang/String;

    .line 42
    iput-object p5, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->attempts:Ljava/lang/Integer;

    .line 43
    iput-object p6, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->nextAt:Ljava/lang/Long;

    .line 44
    iput-object p7, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->lastError:Ljava/lang/String;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;ZZLjava/lang/String;Ljava/lang/Integer;Ljava/lang/Long;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    .line 1
    and-int/lit8 p9, p8, 0x2

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p9, :cond_0

    .line 5
    .line 6
    move p2, v0

    .line 7
    :cond_0
    and-int/lit8 p9, p8, 0x4

    .line 8
    .line 9
    if-eqz p9, :cond_1

    .line 10
    .line 11
    move p3, v0

    .line 12
    :cond_1
    and-int/lit8 p9, p8, 0x8

    .line 13
    .line 14
    const/4 v0, 0x0

    .line 15
    if-eqz p9, :cond_2

    .line 16
    .line 17
    move-object p4, v0

    .line 18
    :cond_2
    and-int/lit8 p9, p8, 0x10

    .line 19
    .line 20
    if-eqz p9, :cond_3

    .line 21
    .line 22
    move-object p5, v0

    .line 23
    :cond_3
    and-int/lit8 p9, p8, 0x20

    .line 24
    .line 25
    if-eqz p9, :cond_4

    .line 26
    .line 27
    move-object p6, v0

    .line 28
    :cond_4
    and-int/lit8 p8, p8, 0x40

    .line 29
    .line 30
    if-eqz p8, :cond_5

    .line 31
    .line 32
    move-object p7, v0

    .line 33
    :cond_5
    invoke-direct/range {p0 .. p7}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;-><init>(Ljava/lang/String;ZZLjava/lang/String;Ljava/lang/Integer;Ljava/lang/Long;Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    return-void
.end method


# virtual methods
.method public final getAttempts()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->attempts:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDrop()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->drop:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->id:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLastError()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->lastError:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getNextAt()Ljava/lang/Long;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->nextAt:Ljava/lang/Long;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRemove()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->remove:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getState()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->state:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method
