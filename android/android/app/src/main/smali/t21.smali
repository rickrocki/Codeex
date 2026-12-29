.class public final synthetic Lt21;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lpg0;


# instance fields
.field public final synthetic W:Lu21;

.field public final synthetic X:Ljava/lang/Runnable;


# direct methods
.method public synthetic constructor <init>(Lu21;Ljava/lang/Runnable;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lt21;->W:Lu21;

    .line 5
    .line 6
    iput-object p2, p0, Lt21;->X:Ljava/lang/Runnable;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final dispose()V
    .locals 1

    .line 1
    iget-object v0, p0, Lt21;->X:Ljava/lang/Runnable;

    .line 2
    .line 3
    iget-object p0, p0, Lt21;->W:Lu21;

    .line 4
    .line 5
    iget-object p0, p0, Lu21;->Y:Landroid/os/Handler;

    .line 6
    .line 7
    invoke-virtual {p0, v0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method
