.class public final Lcom/swmansion/gesturehandler/core/Vector$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/gesturehandler/core/Vector;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/core/Vector$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final fromDirection(I)Lcom/swmansion/gesturehandler/core/Vector;
    .locals 0

    .line 1
    packed-switch p1, :pswitch_data_0

    .line 2
    .line 3
    .line 4
    :pswitch_0
    invoke-static {}, Lcom/swmansion/gesturehandler/core/Vector;->access$getVECTOR_ZERO$cp()Lcom/swmansion/gesturehandler/core/Vector;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0

    .line 9
    :pswitch_1
    invoke-static {}, Lcom/swmansion/gesturehandler/core/Vector;->access$getVECTOR_LEFT_DOWN$cp()Lcom/swmansion/gesturehandler/core/Vector;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0

    .line 14
    :pswitch_2
    invoke-static {}, Lcom/swmansion/gesturehandler/core/Vector;->access$getVECTOR_RIGHT_DOWN$cp()Lcom/swmansion/gesturehandler/core/Vector;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0

    .line 19
    :pswitch_3
    invoke-static {}, Lcom/swmansion/gesturehandler/core/Vector;->access$getVECTOR_DOWN$cp()Lcom/swmansion/gesturehandler/core/Vector;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0

    .line 24
    :pswitch_4
    invoke-static {}, Lcom/swmansion/gesturehandler/core/Vector;->access$getVECTOR_LEFT_UP$cp()Lcom/swmansion/gesturehandler/core/Vector;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0

    .line 29
    :pswitch_5
    invoke-static {}, Lcom/swmansion/gesturehandler/core/Vector;->access$getVECTOR_RIGHT_UP$cp()Lcom/swmansion/gesturehandler/core/Vector;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0

    .line 34
    :pswitch_6
    invoke-static {}, Lcom/swmansion/gesturehandler/core/Vector;->access$getVECTOR_UP$cp()Lcom/swmansion/gesturehandler/core/Vector;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    return-object p0

    .line 39
    :pswitch_7
    invoke-static {}, Lcom/swmansion/gesturehandler/core/Vector;->access$getVECTOR_LEFT$cp()Lcom/swmansion/gesturehandler/core/Vector;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    return-object p0

    .line 44
    :pswitch_8
    invoke-static {}, Lcom/swmansion/gesturehandler/core/Vector;->access$getVECTOR_RIGHT$cp()Lcom/swmansion/gesturehandler/core/Vector;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    return-object p0

    .line 49
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_8
        :pswitch_7
        :pswitch_0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_0
        :pswitch_3
        :pswitch_2
        :pswitch_1
    .end packed-switch
.end method

.method public final fromVelocity(Landroid/view/VelocityTracker;)Lcom/swmansion/gesturehandler/core/Vector;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/16 p0, 0x3e8

    .line 5
    .line 6
    invoke-virtual {p1, p0}, Landroid/view/VelocityTracker;->computeCurrentVelocity(I)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {p1}, Landroid/view/VelocityTracker;->getXVelocity()F

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    float-to-double v0, p0

    .line 14
    invoke-virtual {p1}, Landroid/view/VelocityTracker;->getYVelocity()F

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    float-to-double p0, p0

    .line 19
    new-instance v2, Lcom/swmansion/gesturehandler/core/Vector;

    .line 20
    .line 21
    invoke-direct {v2, v0, v1, p0, p1}, Lcom/swmansion/gesturehandler/core/Vector;-><init>(DD)V

    .line 22
    .line 23
    .line 24
    return-object v2
.end method
