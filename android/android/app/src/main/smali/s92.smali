.class public final synthetic Ls92;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/facebook/react/runtime/ReactHostImpl;

.field public final synthetic Y:Ljava/lang/String;

.field public final synthetic Z:Lcom/facebook/react/runtime/ReactSurfaceImpl;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/runtime/ReactHostImpl;Ljava/lang/String;Lcom/facebook/react/runtime/ReactSurfaceImpl;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Ls92;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ls92;->X:Lcom/facebook/react/runtime/ReactHostImpl;

    .line 4
    .line 5
    iput-object p2, p0, Ls92;->Y:Ljava/lang/String;

    .line 6
    .line 7
    iput-object p3, p0, Ls92;->Z:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Ls92;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Ls92;->Z:Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 4
    .line 5
    iget-object v2, p0, Ls92;->Y:Ljava/lang/String;

    .line 6
    .line 7
    iget-object p0, p0, Ls92;->X:Lcom/facebook/react/runtime/ReactHostImpl;

    .line 8
    .line 9
    check-cast p1, Lcom/facebook/react/runtime/ReactInstance;

    .line 10
    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    invoke-static {p0, v2, v1, p1}, Lcom/facebook/react/runtime/ReactHostImpl;->t(Lcom/facebook/react/runtime/ReactHostImpl;Ljava/lang/String;Lcom/facebook/react/runtime/ReactSurfaceImpl;Lcom/facebook/react/runtime/ReactInstance;)Ln13;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0

    .line 19
    :pswitch_0
    invoke-static {p0, v2, v1, p1}, Lcom/facebook/react/runtime/ReactHostImpl;->v(Lcom/facebook/react/runtime/ReactHostImpl;Ljava/lang/String;Lcom/facebook/react/runtime/ReactSurfaceImpl;Lcom/facebook/react/runtime/ReactInstance;)Ln13;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0

    .line 24
    :pswitch_1
    invoke-static {p0, v2, v1, p1}, Lcom/facebook/react/runtime/ReactHostImpl;->q(Lcom/facebook/react/runtime/ReactHostImpl;Ljava/lang/String;Lcom/facebook/react/runtime/ReactSurfaceImpl;Lcom/facebook/react/runtime/ReactInstance;)Ln13;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0

    .line 29
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
