.class public final synthetic La91;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/View$OnLayoutChangeListener;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, La91;->W:B

    .line 2
    .line 3
    iput-object p1, p0, La91;->X:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final onLayoutChange(Landroid/view/View;IIIIIIII)V
    .locals 12

    .line 1
    iget-byte v0, p0, La91;->W:B

    .line 2
    .line 3
    iget-object p0, p0, La91;->X:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    move-object v1, p0

    .line 9
    check-cast v1, Lcom/swmansion/reanimated/view/REASharedTransitionBoundaryView;

    .line 10
    .line 11
    move-object v2, p1

    .line 12
    move v3, p2

    .line 13
    move v4, p3

    .line 14
    move/from16 v5, p4

    .line 15
    .line 16
    move/from16 v6, p5

    .line 17
    .line 18
    move/from16 v7, p6

    .line 19
    .line 20
    move/from16 v8, p7

    .line 21
    .line 22
    move/from16 v9, p8

    .line 23
    .line 24
    move/from16 v10, p9

    .line 25
    .line 26
    invoke-static/range {v1 .. v10}, Lcom/swmansion/reanimated/view/REASharedTransitionBoundaryView;->a(Lcom/swmansion/reanimated/view/REASharedTransitionBoundaryView;Landroid/view/View;IIIIIIII)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :pswitch_0
    check-cast p0, Lh52;

    .line 31
    .line 32
    sub-int p1, p4, p2

    .line 33
    .line 34
    sub-int p2, p8, p6

    .line 35
    .line 36
    if-ne p1, p2, :cond_0

    .line 37
    .line 38
    sub-int p1, p5, p3

    .line 39
    .line 40
    sub-int p2, p9, p7

    .line 41
    .line 42
    if-eq p1, p2, :cond_1

    .line 43
    .line 44
    :cond_0
    invoke-virtual {p0}, Lh52;->a()V

    .line 45
    .line 46
    .line 47
    invoke-static {}, Lny3;->a()V

    .line 48
    .line 49
    .line 50
    invoke-virtual {p0}, Lh52;->getViewPort()Lh73;

    .line 51
    .line 52
    .line 53
    :cond_1
    return-void

    .line 54
    :pswitch_1
    move-object v2, p0

    .line 55
    check-cast v2, Lcom/dsh/mobile/MediaPlayerActivity;

    .line 56
    .line 57
    move-object v3, p1

    .line 58
    move v4, p2

    .line 59
    move v5, p3

    .line 60
    move/from16 v6, p4

    .line 61
    .line 62
    move/from16 v7, p5

    .line 63
    .line 64
    move/from16 v8, p6

    .line 65
    .line 66
    move/from16 v9, p7

    .line 67
    .line 68
    move/from16 v10, p8

    .line 69
    .line 70
    move/from16 v11, p9

    .line 71
    .line 72
    invoke-static/range {v2 .. v11}, Lcom/dsh/mobile/MediaPlayerActivity;->m(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;IIIIIIII)V

    .line 73
    .line 74
    .line 75
    return-void

    .line 76
    :pswitch_2
    check-cast p0, Lc91;

    .line 77
    .line 78
    iget-object p1, p0, Lc91;->W:Lh52;

    .line 79
    .line 80
    invoke-virtual {p1}, Lh52;->getSensorToViewTransform()Landroid/graphics/Matrix;

    .line 81
    .line 82
    .line 83
    move-result-object p1

    .line 84
    if-eqz p1, :cond_2

    .line 85
    .line 86
    iput-object p1, p0, Lc91;->g0:Landroid/graphics/Matrix;

    .line 87
    .line 88
    :cond_2
    return-void

    .line 89
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
