.class final synthetic Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$hover$1;
.super Lrz0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;-><init>(Lcom/facebook/react/fabric/FabricUIManager;Ljava/lang/ref/WeakReference;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1018
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lrz0;",
        "Lkotlin/jvm/functions/Function2;"
    }
.end annotation


# direct methods
.method public constructor <init>(Ljava/lang/Object;)V
    .locals 7

    .line 1
    const-string v5, "onWindowPressTouch(Landroid/view/ViewGroup;Landroid/view/MotionEvent;)V"

    .line 2
    .line 3
    const/4 v6, 0x0

    .line 4
    const/4 v1, 0x2

    .line 5
    const-class v3, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;

    .line 6
    .line 7
    const-string v4, "onWindowPressTouch"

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
.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 12
    check-cast p1, Landroid/view/ViewGroup;

    check-cast p2, Landroid/view/MotionEvent;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$hover$1;->invoke(Landroid/view/ViewGroup;Landroid/view/MotionEvent;)V

    sget-object p0, Ln13;->a:Ln13;

    return-object p0
.end method

.method public final invoke(Landroid/view/ViewGroup;Landroid/view/MotionEvent;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lym;->receiver:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;

    .line 7
    .line 8
    invoke-static {p0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->access$onWindowPressTouch(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;Landroid/view/ViewGroup;Landroid/view/MotionEvent;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method
