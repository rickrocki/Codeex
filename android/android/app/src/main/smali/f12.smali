.class public final synthetic Lf12;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lcom/facebook/react/bridge/Promise;

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:Ljava/lang/String;

.field public final synthetic Z:Ljava/lang/String;

.field public final synthetic a0:Ljava/lang/String;

.field public final synthetic b0:D


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;D)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lf12;->W:Lcom/facebook/react/bridge/Promise;

    .line 5
    .line 6
    iput-object p2, p0, Lf12;->X:Ljava/lang/String;

    .line 7
    .line 8
    iput-object p3, p0, Lf12;->Y:Ljava/lang/String;

    .line 9
    .line 10
    iput-object p4, p0, Lf12;->Z:Ljava/lang/String;

    .line 11
    .line 12
    iput-object p5, p0, Lf12;->a0:Ljava/lang/String;

    .line 13
    .line 14
    iput-wide p6, p0, Lf12;->b0:D

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 7

    .line 1
    iget-object v4, p0, Lf12;->a0:Ljava/lang/String;

    .line 2
    .line 3
    iget-wide v5, p0, Lf12;->b0:D

    .line 4
    .line 5
    iget-object v0, p0, Lf12;->W:Lcom/facebook/react/bridge/Promise;

    .line 6
    .line 7
    iget-object v1, p0, Lf12;->X:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v2, p0, Lf12;->Y:Ljava/lang/String;

    .line 10
    .line 11
    iget-object v3, p0, Lf12;->Z:Ljava/lang/String;

    .line 12
    .line 13
    invoke-static/range {v0 .. v6}, Lcom/dsh/mobile/P2PModule;->a(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;D)V

    .line 14
    .line 15
    .line 16
    return-void
.end method
