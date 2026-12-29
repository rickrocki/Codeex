.class final Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/TaskKeepAliveService;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "ParsedConfig"
.end annotation


# instance fields
.field private final outbox:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;"
        }
    .end annotation
.end field

.field private final outboxSpecified:Z

.field private final targets:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Ljava/util/List;Ljava/util/List;Z)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;Z)V"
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;->targets:Ljava/util/List;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;->outbox:Ljava/util/List;

    .line 13
    .line 14
    iput-boolean p3, p0, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;->outboxSpecified:Z

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final getOutbox()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;->outbox:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOutboxSpecified()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;->outboxSpecified:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getTargets()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;->targets:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method
