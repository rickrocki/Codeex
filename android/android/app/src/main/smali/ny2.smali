.class public final synthetic Lny2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;


# direct methods
.method public synthetic constructor <init>(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lny2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lny2;->X:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    iget-byte v0, p0, Lny2;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lny2;->X:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 4
    .line 5
    check-cast p1, Ljava/lang/ref/WeakReference;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->b(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Ljava/lang/ref/WeakReference;)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    :goto_0
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0

    .line 19
    :pswitch_0
    invoke-static {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->d(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Ljava/lang/ref/WeakReference;)Z

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    goto :goto_0

    .line 24
    nop

    .line 25
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
