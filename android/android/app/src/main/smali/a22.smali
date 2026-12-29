.class public final synthetic La22;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lty1;


# instance fields
.field public final synthetic W:F

.field public final synthetic X:Landroid/app/Dialog;


# direct methods
.method public synthetic constructor <init>(FLandroid/app/Dialog;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, La22;->W:F

    .line 5
    .line 6
    iput-object p2, p0, La22;->X:Landroid/app/Dialog;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final l(Landroid/view/View;Lhb3;)Lhb3;
    .locals 1

    .line 1
    iget v0, p0, La22;->W:F

    .line 2
    .line 3
    iget-object p0, p0, La22;->X:Landroid/app/Dialog;

    .line 4
    .line 5
    invoke-static {v0, p0, p1, p2}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->b(FLandroid/app/Dialog;Landroid/view/View;Lhb3;)Lhb3;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method
