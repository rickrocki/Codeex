.class public final synthetic Loy2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/View$OnHoverListener;


# instance fields
.field public final synthetic W:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

.field public final synthetic X:Landroid/view/View;


# direct methods
.method public synthetic constructor <init>(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Loy2;->W:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 5
    .line 6
    iput-object p2, p0, Loy2;->X:Landroid/view/View;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final onHover(Landroid/view/View;Landroid/view/MotionEvent;)Z
    .locals 1

    .line 1
    iget-object v0, p0, Loy2;->W:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 2
    .line 3
    iget-object p0, p0, Loy2;->X:Landroid/view/View;

    .line 4
    .line 5
    invoke-static {v0, p0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->c(Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;Landroid/view/View;Landroid/view/View;Landroid/view/MotionEvent;)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method
