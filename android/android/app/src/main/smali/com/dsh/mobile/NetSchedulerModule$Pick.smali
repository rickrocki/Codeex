.class final Lcom/dsh/mobile/NetSchedulerModule$Pick;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/NetSchedulerModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Pick"
.end annotation


# instance fields
.field private final job:Lcom/dsh/mobile/NetSchedulerModule$Job;

.field private final wakeAt:J


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/NetSchedulerModule$Job;J)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule$Pick;->job:Lcom/dsh/mobile/NetSchedulerModule$Job;

    .line 5
    .line 6
    iput-wide p2, p0, Lcom/dsh/mobile/NetSchedulerModule$Pick;->wakeAt:J

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final getJob()Lcom/dsh/mobile/NetSchedulerModule$Job;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Pick;->job:Lcom/dsh/mobile/NetSchedulerModule$Job;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getWakeAt()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Pick;->wakeAt:J

    .line 2
    .line 3
    return-wide v0
.end method
