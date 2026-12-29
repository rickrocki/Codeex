.class public final Lcom/dsh/mobile/DebugProfilerModule$rotateTask$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/DebugProfilerModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/DebugProfilerModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/DebugProfilerModule$rotateTask$1;->this$0:Lcom/dsh/mobile/DebugProfilerModule;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public run()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DebugProfilerModule$rotateTask$1;->this$0:Lcom/dsh/mobile/DebugProfilerModule;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/dsh/mobile/DebugProfilerModule;->access$safeDumpRotating(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/dsh/mobile/DebugProfilerModule$rotateTask$1;->this$0:Lcom/dsh/mobile/DebugProfilerModule;

    .line 7
    .line 8
    invoke-static {v0}, Lcom/dsh/mobile/DebugProfilerModule;->access$getIo$p(Lcom/dsh/mobile/DebugProfilerModule;)Landroid/os/Handler;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    const-wide/32 v1, 0xea60

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0, p0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 16
    .line 17
    .line 18
    return-void
.end method
