.class final synthetic Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager$enable$1$1;
.super Lrz0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->enable()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1018
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lrz0;",
        "Lsy0;"
    }
.end annotation


# direct methods
.method public constructor <init>(Ljava/lang/Object;)V
    .locals 7

    .line 1
    const-string v5, "handleRecordingButtonPress()V"

    .line 2
    .line 3
    const/4 v6, 0x0

    .line 4
    const/4 v1, 0x0

    .line 5
    const-class v3, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;

    .line 6
    .line 7
    const-string v4, "handleRecordingButtonPress"

    .line 8
    .line 9
    move-object v0, p0

    .line 10
    move-object v2, p1

    .line 11
    invoke-direct/range {v0 .. v6}, Lqz0;-><init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;I)V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public bridge synthetic invoke()Ljava/lang/Object;
    .locals 0

    .line 9
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager$enable$1$1;->invoke()V

    sget-object p0, Ln13;->a:Ln13;

    return-object p0
.end method

.method public final invoke()V
    .locals 0

    .line 1
    iget-object p0, p0, Lym;->receiver:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;

    .line 4
    .line 5
    invoke-static {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->access$handleRecordingButtonPress(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method
