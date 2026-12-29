.class public final synthetic Lkc;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:I

.field public final synthetic Y:I

.field public final synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(IILnc2;Landroid/view/View;)V
    .locals 1

    .line 1
    const/4 v0, 0x3

    .line 2
    iput-byte v0, p0, Lkc;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput p1, p0, Lkc;->X:I

    .line 8
    .line 9
    iput p2, p0, Lkc;->Y:I

    .line 10
    .line 11
    iput-object p3, p0, Lkc;->Z:Ljava/lang/Object;

    .line 12
    .line 13
    iput-object p4, p0, Lkc;->a0:Ljava/lang/Object;

    .line 14
    .line 15
    return-void
.end method

.method public synthetic constructor <init>(Lcom/dsh/mobile/KeyboardDockModule;ILcom/facebook/react/bridge/ReadableMap;I)V
    .locals 1

    .line 16
    const/4 v0, 0x1

    iput-byte v0, p0, Lkc;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lkc;->Z:Ljava/lang/Object;

    iput p2, p0, Lkc;->X:I

    iput-object p3, p0, Lkc;->a0:Ljava/lang/Object;

    iput p4, p0, Lkc;->Y:I

    return-void
.end method

.method public synthetic constructor <init>(Lcom/facebook/react/bridge/ReactContextBaseJavaModule;Ljava/lang/Object;IIB)V
    .locals 0

    .line 17
    iput-byte p5, p0, Lkc;->W:B

    iput-object p1, p0, Lkc;->Z:Ljava/lang/Object;

    iput-object p2, p0, Lkc;->a0:Ljava/lang/Object;

    iput p3, p0, Lkc;->X:I

    iput p4, p0, Lkc;->Y:I

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;IILcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V
    .locals 1

    .line 18
    const/4 v0, 0x2

    iput-byte v0, p0, Lkc;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lkc;->Z:Ljava/lang/Object;

    iput p2, p0, Lkc;->X:I

    iput p3, p0, Lkc;->Y:I

    iput-object p4, p0, Lkc;->a0:Ljava/lang/Object;

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 4

    .line 1
    iget-byte v0, p0, Lkc;->W:B

    .line 2
    .line 3
    iget v1, p0, Lkc;->Y:I

    .line 4
    .line 5
    iget v2, p0, Lkc;->X:I

    .line 6
    .line 7
    iget-object v3, p0, Lkc;->a0:Ljava/lang/Object;

    .line 8
    .line 9
    iget-object p0, p0, Lkc;->Z:Ljava/lang/Object;

    .line 10
    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    check-cast p0, Lcom/facebook/react/modules/toast/ToastModule;

    .line 15
    .line 16
    check-cast v3, Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {p0, v3, v2, v1}, Lcom/facebook/react/modules/toast/ToastModule;->c(Lcom/facebook/react/modules/toast/ToastModule;Ljava/lang/String;II)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :pswitch_0
    check-cast p0, Lnc2;

    .line 23
    .line 24
    check-cast v3, Landroid/view/View;

    .line 25
    .line 26
    invoke-static {v2, v1, p0, v3}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->c(IILnc2;Landroid/view/View;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :pswitch_1
    check-cast p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;

    .line 31
    .line 32
    check-cast v3, Lcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;

    .line 33
    .line 34
    invoke-static {p0, v2, v1, v3}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->i(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;IILcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V

    .line 35
    .line 36
    .line 37
    return-void

    .line 38
    :pswitch_2
    check-cast p0, Lcom/dsh/mobile/KeyboardDockModule;

    .line 39
    .line 40
    check-cast v3, Lcom/facebook/react/bridge/ReadableMap;

    .line 41
    .line 42
    invoke-static {p0, v2, v3, v1}, Lcom/dsh/mobile/KeyboardDockModule;->g(Lcom/dsh/mobile/KeyboardDockModule;ILcom/facebook/react/bridge/ReadableMap;I)V

    .line 43
    .line 44
    .line 45
    return-void

    .line 46
    :pswitch_3
    check-cast p0, Lcom/dsh/mobile/AudioRecorderModule;

    .line 47
    .line 48
    check-cast v3, Landroid/media/AudioRecord;

    .line 49
    .line 50
    invoke-static {p0, v3, v2, v1}, Lcom/dsh/mobile/AudioRecorderModule;->b(Lcom/dsh/mobile/AudioRecorderModule;Landroid/media/AudioRecord;II)V

    .line 51
    .line 52
    .line 53
    return-void

    .line 54
    nop

    .line 55
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
