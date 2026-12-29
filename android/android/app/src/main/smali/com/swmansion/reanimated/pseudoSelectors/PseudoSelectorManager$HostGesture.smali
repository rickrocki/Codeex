.class final Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "HostGesture"
.end annotation


# instance fields
.field private final downX:F

.field private final downY:F

.field private final leaf:Landroid/view/View;


# direct methods
.method public constructor <init>(Landroid/view/View;FF)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;->leaf:Landroid/view/View;

    .line 8
    .line 9
    iput p2, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;->downX:F

    .line 10
    .line 11
    iput p3, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;->downY:F

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final getDownX()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;->downX:F

    .line 2
    .line 3
    return p0
.end method

.method public final getDownY()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;->downY:F

    .line 2
    .line 3
    return p0
.end method

.method public final getLeaf()Landroid/view/View;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager$HostGesture;->leaf:Landroid/view/View;

    .line 2
    .line 3
    return-object p0
.end method
