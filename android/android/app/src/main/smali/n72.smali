.class public final synthetic Ln72;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/ViewTreeObserver$OnGlobalFocusChangeListener;


# instance fields
.field public final synthetic W:Lkotlin/jvm/functions/Function1;

.field public final synthetic X:Lmc2;

.field public final synthetic Y:Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;


# direct methods
.method public synthetic constructor <init>(Lkotlin/jvm/functions/Function1;Lmc2;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ln72;->W:Lkotlin/jvm/functions/Function1;

    .line 5
    .line 6
    iput-object p2, p0, Ln72;->X:Lmc2;

    .line 7
    .line 8
    iput-object p3, p0, Ln72;->Y:Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final onGlobalFocusChanged(Landroid/view/View;Landroid/view/View;)V
    .locals 2

    .line 1
    iget-object v0, p0, Ln72;->X:Lmc2;

    .line 2
    .line 3
    iget-object v1, p0, Ln72;->Y:Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;

    .line 4
    .line 5
    iget-object p0, p0, Ln72;->W:Lkotlin/jvm/functions/Function1;

    .line 6
    .line 7
    invoke-static {p0, v0, v1, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->b(Lkotlin/jvm/functions/Function1;Lmc2;Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;Landroid/view/View;Landroid/view/View;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method
