.class final Lcom/facebook/react/modules/core/JavaTimerManager$Timer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/modules/core/JavaTimerManager;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Timer"
.end annotation


# instance fields
.field private final interval:I

.field private final repeat:Z

.field private targetTime:J

.field private final timerId:I


# direct methods
.method public constructor <init>(IJIZ)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/facebook/react/modules/core/JavaTimerManager$Timer;->timerId:I

    .line 5
    .line 6
    iput-wide p2, p0, Lcom/facebook/react/modules/core/JavaTimerManager$Timer;->targetTime:J

    .line 7
    .line 8
    iput p4, p0, Lcom/facebook/react/modules/core/JavaTimerManager$Timer;->interval:I

    .line 9
    .line 10
    iput-boolean p5, p0, Lcom/facebook/react/modules/core/JavaTimerManager$Timer;->repeat:Z

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final getInterval()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/modules/core/JavaTimerManager$Timer;->interval:I

    .line 2
    .line 3
    return p0
.end method

.method public final getRepeat()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/modules/core/JavaTimerManager$Timer;->repeat:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getTargetTime()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/modules/core/JavaTimerManager$Timer;->targetTime:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getTimerId()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/modules/core/JavaTimerManager$Timer;->timerId:I

    .line 2
    .line 3
    return p0
.end method

.method public final setTargetTime(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/facebook/react/modules/core/JavaTimerManager$Timer;->targetTime:J

    .line 2
    .line 3
    return-void
.end method
