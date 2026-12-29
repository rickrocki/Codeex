.class public final synthetic Lpv1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Ljava/util/ArrayList;

.field public final synthetic X:I

.field public final synthetic Y:Lcom/facebook/react/bridge/Promise;

.field public final synthetic Z:Lcom/dsh/mobile/NetProbeModule;

.field public final synthetic a0:J


# direct methods
.method public synthetic constructor <init>(Ljava/util/ArrayList;ILcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/NetProbeModule;J)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lpv1;->W:Ljava/util/ArrayList;

    .line 5
    .line 6
    iput p2, p0, Lpv1;->X:I

    .line 7
    .line 8
    iput-object p3, p0, Lpv1;->Y:Lcom/facebook/react/bridge/Promise;

    .line 9
    .line 10
    iput-object p4, p0, Lpv1;->Z:Lcom/dsh/mobile/NetProbeModule;

    .line 11
    .line 12
    iput-wide p5, p0, Lpv1;->a0:J

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 6

    .line 1
    iget-object v3, p0, Lpv1;->Z:Lcom/dsh/mobile/NetProbeModule;

    .line 2
    .line 3
    iget-wide v4, p0, Lpv1;->a0:J

    .line 4
    .line 5
    iget-object v0, p0, Lpv1;->W:Ljava/util/ArrayList;

    .line 6
    .line 7
    iget v1, p0, Lpv1;->X:I

    .line 8
    .line 9
    iget-object v2, p0, Lpv1;->Y:Lcom/facebook/react/bridge/Promise;

    .line 10
    .line 11
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/NetProbeModule;->a(Ljava/util/ArrayList;ILcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/NetProbeModule;J)V

    .line 12
    .line 13
    .line 14
    return-void
.end method
