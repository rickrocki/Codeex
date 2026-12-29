.class public final Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/gesturehandler/core/GestureHandler;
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
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$hitSlopSet(Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;F)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;->hitSlopSet(F)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$initPointerProps(Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;I)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;->initPointerProps(I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final hitSlopSet(F)Z
    .locals 0

    .line 1
    invoke-static {p1}, Ljava/lang/Float;->isNaN(F)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    xor-int/lit8 p0, p0, 0x1

    .line 6
    .line 7
    return p0
.end method

.method private final initPointerProps(I)V
    .locals 3

    .line 1
    invoke-static {}, Lcom/swmansion/gesturehandler/core/GestureHandler;->access$getPointerProps$cp()[Landroid/view/MotionEvent$PointerProperties;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const/16 p0, 0x11

    .line 8
    .line 9
    new-array v0, p0, [Landroid/view/MotionEvent$PointerProperties;

    .line 10
    .line 11
    invoke-static {v0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->access$setPointerProps$cp([Landroid/view/MotionEvent$PointerProperties;)V

    .line 12
    .line 13
    .line 14
    new-array p0, p0, [Landroid/view/MotionEvent$PointerCoords;

    .line 15
    .line 16
    invoke-static {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->access$setPointerCoords$cp([Landroid/view/MotionEvent$PointerCoords;)V

    .line 17
    .line 18
    .line 19
    :cond_0
    :goto_0
    if-lez p1, :cond_4

    .line 20
    .line 21
    invoke-static {}, Lcom/swmansion/gesturehandler/core/GestureHandler;->access$getPointerProps$cp()[Landroid/view/MotionEvent$PointerProperties;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    const-string v0, "pointerProps"

    .line 26
    .line 27
    const/4 v1, 0x0

    .line 28
    if-eqz p0, :cond_3

    .line 29
    .line 30
    add-int/lit8 v2, p1, -0x1

    .line 31
    .line 32
    aget-object p0, p0, v2

    .line 33
    .line 34
    if-nez p0, :cond_4

    .line 35
    .line 36
    invoke-static {}, Lcom/swmansion/gesturehandler/core/GestureHandler;->access$getPointerProps$cp()[Landroid/view/MotionEvent$PointerProperties;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    if-eqz p0, :cond_2

    .line 41
    .line 42
    new-instance v0, Landroid/view/MotionEvent$PointerProperties;

    .line 43
    .line 44
    invoke-direct {v0}, Landroid/view/MotionEvent$PointerProperties;-><init>()V

    .line 45
    .line 46
    .line 47
    aput-object v0, p0, v2

    .line 48
    .line 49
    invoke-static {}, Lcom/swmansion/gesturehandler/core/GestureHandler;->access$getPointerCoords$cp()[Landroid/view/MotionEvent$PointerCoords;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    if-eqz p0, :cond_1

    .line 54
    .line 55
    new-instance v0, Landroid/view/MotionEvent$PointerCoords;

    .line 56
    .line 57
    invoke-direct {v0}, Landroid/view/MotionEvent$PointerCoords;-><init>()V

    .line 58
    .line 59
    .line 60
    aput-object v0, p0, v2

    .line 61
    .line 62
    add-int/lit8 p1, p1, -0x1

    .line 63
    .line 64
    goto :goto_0

    .line 65
    :cond_1
    const-string p0, "pointerCoords"

    .line 66
    .line 67
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    throw v1

    .line 71
    :cond_2
    invoke-static {v0}, Lag1;->j(Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    throw v1

    .line 75
    :cond_3
    invoke-static {v0}, Lag1;->j(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    throw v1

    .line 79
    :cond_4
    return-void
.end method


# virtual methods
.method public final isFinished(I)Z
    .locals 1

    .line 1
    const/4 p0, 0x3

    .line 2
    const/4 v0, 0x1

    .line 3
    if-eq p1, p0, :cond_0

    .line 4
    .line 5
    if-eq p1, v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x5

    .line 8
    if-eq p1, p0, :cond_0

    .line 9
    .line 10
    const/4 p0, 0x0

    .line 11
    return p0

    .line 12
    :cond_0
    return v0
.end method

.method public final stateToString(I)Ljava/lang/String;
    .locals 0

    .line 1
    if-eqz p1, :cond_5

    .line 2
    .line 3
    const/4 p0, 0x1

    .line 4
    if-eq p1, p0, :cond_4

    .line 5
    .line 6
    const/4 p0, 0x2

    .line 7
    if-eq p1, p0, :cond_3

    .line 8
    .line 9
    const/4 p0, 0x3

    .line 10
    if-eq p1, p0, :cond_2

    .line 11
    .line 12
    const/4 p0, 0x4

    .line 13
    if-eq p1, p0, :cond_1

    .line 14
    .line 15
    const/4 p0, 0x5

    .line 16
    if-eq p1, p0, :cond_0

    .line 17
    .line 18
    const/4 p0, 0x0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "END"

    .line 21
    .line 22
    return-object p0

    .line 23
    :cond_1
    const-string p0, "ACTIVE"

    .line 24
    .line 25
    return-object p0

    .line 26
    :cond_2
    const-string p0, "CANCELLED"

    .line 27
    .line 28
    return-object p0

    .line 29
    :cond_3
    const-string p0, "BEGIN"

    .line 30
    .line 31
    return-object p0

    .line 32
    :cond_4
    const-string p0, "FAILED"

    .line 33
    .line 34
    return-object p0

    .line 35
    :cond_5
    const-string p0, "UNDETERMINED"

    .line 36
    .line 37
    return-object p0
.end method

.method public final usesNativeOrVirtualDetector(I)Z
    .locals 0

    .line 1
    const/4 p0, 0x5

    .line 2
    if-eq p1, p0, :cond_0

    .line 3
    .line 4
    const/4 p0, 0x6

    .line 5
    if-eq p1, p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x1

    .line 10
    return p0
.end method
