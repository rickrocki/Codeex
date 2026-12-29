.class public final Lcom/dsh/mobile/FrameTraceModule$frame$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/Choreographer$FrameCallback;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/FrameTraceModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/FrameTraceModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/FrameTraceModule;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/FrameTraceModule$frame$1;->this$0:Lcom/dsh/mobile/FrameTraceModule;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public doFrame(J)V
    .locals 20

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcom/dsh/mobile/FrameTraceModule$frame$1;->this$0:Lcom/dsh/mobile/FrameTraceModule;

    .line 4
    .line 5
    invoke-static {v1}, Lcom/dsh/mobile/FrameTraceModule;->access$getFrameRun$p(Lcom/dsh/mobile/FrameTraceModule;)D

    .line 6
    .line 7
    .line 8
    move-result-wide v1

    .line 9
    const-wide/16 v3, 0x0

    .line 10
    .line 11
    cmpg-double v1, v1, v3

    .line 12
    .line 13
    if-eqz v1, :cond_2

    .line 14
    .line 15
    iget-object v1, v0, Lcom/dsh/mobile/FrameTraceModule$frame$1;->this$0:Lcom/dsh/mobile/FrameTraceModule;

    .line 16
    .line 17
    invoke-static {v1}, Lcom/dsh/mobile/FrameTraceModule;->access$getPaused$p(Lcom/dsh/mobile/FrameTraceModule;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    sget-object v5, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 24
    .line 25
    invoke-virtual {v5}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 26
    .line 27
    .line 28
    move-result-wide v1

    .line 29
    iget-object v6, v0, Lcom/dsh/mobile/FrameTraceModule$frame$1;->this$0:Lcom/dsh/mobile/FrameTraceModule;

    .line 30
    .line 31
    invoke-static {v6}, Lcom/dsh/mobile/FrameTraceModule;->access$getLastFrameAt$p(Lcom/dsh/mobile/FrameTraceModule;)D

    .line 32
    .line 33
    .line 34
    move-result-wide v6

    .line 35
    cmpl-double v6, v6, v3

    .line 36
    .line 37
    if-lez v6, :cond_0

    .line 38
    .line 39
    iget-object v3, v0, Lcom/dsh/mobile/FrameTraceModule$frame$1;->this$0:Lcom/dsh/mobile/FrameTraceModule;

    .line 40
    .line 41
    invoke-static {v3}, Lcom/dsh/mobile/FrameTraceModule;->access$getLastFrameAt$p(Lcom/dsh/mobile/FrameTraceModule;)D

    .line 42
    .line 43
    .line 44
    move-result-wide v3

    .line 45
    sub-double v3, v1, v3

    .line 46
    .line 47
    :cond_0
    move-wide v13, v3

    .line 48
    const-wide/high16 v3, 0x4040000000000000L    # 32.0

    .line 49
    .line 50
    cmpl-double v3, v13, v3

    .line 51
    .line 52
    if-ltz v3, :cond_1

    .line 53
    .line 54
    iget-object v3, v0, Lcom/dsh/mobile/FrameTraceModule$frame$1;->this$0:Lcom/dsh/mobile/FrameTraceModule;

    .line 55
    .line 56
    invoke-static {v3}, Lcom/dsh/mobile/FrameTraceModule;->access$getLastFrameAt$p(Lcom/dsh/mobile/FrameTraceModule;)D

    .line 57
    .line 58
    .line 59
    move-result-wide v11

    .line 60
    iget-object v3, v0, Lcom/dsh/mobile/FrameTraceModule$frame$1;->this$0:Lcom/dsh/mobile/FrameTraceModule;

    .line 61
    .line 62
    invoke-static {v3}, Lcom/dsh/mobile/FrameTraceModule;->access$getFrameRun$p(Lcom/dsh/mobile/FrameTraceModule;)D

    .line 63
    .line 64
    .line 65
    move-result-wide v16

    .line 66
    const/16 v18, 0x26

    .line 67
    .line 68
    const/16 v19, 0x0

    .line 69
    .line 70
    const-string v6, "native:ui-gap"

    .line 71
    .line 72
    const-wide/16 v7, 0x0

    .line 73
    .line 74
    const-wide/16 v9, 0x0

    .line 75
    .line 76
    const/4 v15, 0x0

    .line 77
    invoke-static/range {v5 .. v19}, Lcom/dsh/mobile/ActionTraceRecorder;->record$default(Lcom/dsh/mobile/ActionTraceRecorder;Ljava/lang/String;DDDDLjava/lang/String;DILjava/lang/Object;)V

    .line 78
    .line 79
    .line 80
    :cond_1
    iget-object v3, v0, Lcom/dsh/mobile/FrameTraceModule$frame$1;->this$0:Lcom/dsh/mobile/FrameTraceModule;

    .line 81
    .line 82
    invoke-static {v3, v1, v2}, Lcom/dsh/mobile/FrameTraceModule;->access$setLastFrameAt$p(Lcom/dsh/mobile/FrameTraceModule;D)V

    .line 83
    .line 84
    .line 85
    iget-object v3, v0, Lcom/dsh/mobile/FrameTraceModule$frame$1;->this$0:Lcom/dsh/mobile/FrameTraceModule;

    .line 86
    .line 87
    invoke-static {v3}, Lcom/dsh/mobile/FrameTraceModule;->access$getSampler$p(Lcom/dsh/mobile/FrameTraceModule;)Lcom/dsh/mobile/ActionTraceMainSampler;

    .line 88
    .line 89
    .line 90
    move-result-object v3

    .line 91
    iget-object v4, v0, Lcom/dsh/mobile/FrameTraceModule$frame$1;->this$0:Lcom/dsh/mobile/FrameTraceModule;

    .line 92
    .line 93
    invoke-static {v4}, Lcom/dsh/mobile/FrameTraceModule;->access$getFrameRun$p(Lcom/dsh/mobile/FrameTraceModule;)D

    .line 94
    .line 95
    .line 96
    move-result-wide v4

    .line 97
    invoke-virtual {v3, v4, v5, v1, v2}, Lcom/dsh/mobile/ActionTraceMainSampler;->frame(DD)V

    .line 98
    .line 99
    .line 100
    invoke-static {}, Landroid/view/Choreographer;->getInstance()Landroid/view/Choreographer;

    .line 101
    .line 102
    .line 103
    move-result-object v1

    .line 104
    invoke-virtual {v1, v0}, Landroid/view/Choreographer;->postFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 105
    .line 106
    .line 107
    :cond_2
    return-void
.end method
