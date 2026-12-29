.class public final synthetic Lm72;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:I

.field public final synthetic Y:I

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(IILcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lm72;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput p1, p0, Lm72;->X:I

    .line 8
    .line 9
    iput p2, p0, Lm72;->Y:I

    .line 10
    .line 11
    iput-object p3, p0, Lm72;->Z:Ljava/lang/Object;

    .line 12
    .line 13
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;IIB)V
    .locals 0

    .line 14
    iput-byte p4, p0, Lm72;->W:B

    iput-object p1, p0, Lm72;->Z:Ljava/lang/Object;

    iput p2, p0, Lm72;->X:I

    iput p3, p0, Lm72;->Y:I

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 4

    .line 1
    iget-byte v0, p0, Lm72;->W:B

    .line 2
    .line 3
    iget v1, p0, Lm72;->Y:I

    .line 4
    .line 5
    iget v2, p0, Lm72;->X:I

    .line 6
    .line 7
    iget-object p0, p0, Lm72;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, Lcom/swmansion/reanimated/keyboard/WindowsInsetsManager;

    .line 13
    .line 14
    invoke-static {p0, v2, v1}, Lcom/swmansion/reanimated/keyboard/WindowsInsetsManager;->c(Lcom/swmansion/reanimated/keyboard/WindowsInsetsManager;II)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :pswitch_0
    check-cast p0, Lts2;

    .line 19
    .line 20
    iget v0, p0, Lts2;->i:I

    .line 21
    .line 22
    const/4 v3, 0x1

    .line 23
    if-eq v0, v2, :cond_0

    .line 24
    .line 25
    iput v2, p0, Lts2;->i:I

    .line 26
    .line 27
    move v0, v3

    .line 28
    goto :goto_0

    .line 29
    :cond_0
    const/4 v0, 0x0

    .line 30
    :goto_0
    iget v2, p0, Lts2;->h:I

    .line 31
    .line 32
    if-eq v2, v1, :cond_1

    .line 33
    .line 34
    iput v1, p0, Lts2;->h:I

    .line 35
    .line 36
    goto :goto_1

    .line 37
    :cond_1
    move v3, v0

    .line 38
    :goto_1
    if-eqz v3, :cond_2

    .line 39
    .line 40
    invoke-virtual {p0}, Lts2;->f()V

    .line 41
    .line 42
    .line 43
    :cond_2
    return-void

    .line 44
    :pswitch_1
    check-cast p0, Lcom/swmansion/gesturehandler/react/RNGestureHandlerModule;

    .line 45
    .line 46
    invoke-static {p0, v2, v1}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerModule;->a(Lcom/swmansion/gesturehandler/react/RNGestureHandlerModule;II)V

    .line 47
    .line 48
    .line 49
    return-void

    .line 50
    :pswitch_2
    check-cast p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;

    .line 51
    .line 52
    invoke-static {v2, v1, p0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->j(IILcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;)V

    .line 53
    .line 54
    .line 55
    return-void

    .line 56
    nop

    .line 57
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
