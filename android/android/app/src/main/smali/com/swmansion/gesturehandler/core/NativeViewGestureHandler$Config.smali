.class public final Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Config"
.end annotation


# instance fields
.field private final delaysChildPressedState:Ljava/lang/Boolean;

.field private final disallowInterruption:Z

.field private final enabled:Z

.field private final hitSlop:Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;

.field private final shouldActivateOnStart:Z

.field private final shouldCancelWhenOutside:Z

.field private final testID:Ljava/lang/String;

.field private final yieldsToContinuousGestures:Z


# direct methods
.method public constructor <init>()V
    .locals 11

    .line 64
    const/16 v9, 0xff

    const/4 v10, 0x0

    const/4 v1, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    const/4 v4, 0x0

    const/4 v5, 0x0

    const/4 v6, 0x0

    const/4 v7, 0x0

    const/4 v8, 0x0

    move-object v0, p0

    invoke-direct/range {v0 .. v10}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;-><init>(ZZLcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;Ljava/lang/String;ZZZLjava/lang/Boolean;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(ZZLcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;Ljava/lang/String;ZZZLjava/lang/Boolean;)V
    .locals 0

    .line 55
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 56
    iput-boolean p1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->enabled:Z

    .line 57
    iput-boolean p2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldCancelWhenOutside:Z

    .line 58
    iput-object p3, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->hitSlop:Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;

    .line 59
    iput-object p4, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->testID:Ljava/lang/String;

    .line 60
    iput-boolean p5, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldActivateOnStart:Z

    .line 61
    iput-boolean p6, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->disallowInterruption:Z

    .line 62
    iput-boolean p7, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->yieldsToContinuousGestures:Z

    .line 63
    iput-object p8, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->delaysChildPressedState:Ljava/lang/Boolean;

    return-void
.end method

.method public synthetic constructor <init>(ZZLcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;Ljava/lang/String;ZZZLjava/lang/Boolean;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    .line 1
    and-int/lit8 p10, p9, 0x1

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    if-eqz p10, :cond_0

    .line 5
    .line 6
    move p1, v0

    .line 7
    :cond_0
    and-int/lit8 p10, p9, 0x2

    .line 8
    .line 9
    if-eqz p10, :cond_1

    .line 10
    .line 11
    move p2, v0

    .line 12
    :cond_1
    and-int/lit8 p10, p9, 0x4

    .line 13
    .line 14
    const/4 v0, 0x0

    .line 15
    if-eqz p10, :cond_2

    .line 16
    .line 17
    move-object p3, v0

    .line 18
    :cond_2
    and-int/lit8 p10, p9, 0x8

    .line 19
    .line 20
    if-eqz p10, :cond_3

    .line 21
    .line 22
    move-object p4, v0

    .line 23
    :cond_3
    and-int/lit8 p10, p9, 0x10

    .line 24
    .line 25
    const/4 v0, 0x0

    .line 26
    if-eqz p10, :cond_4

    .line 27
    .line 28
    move p5, v0

    .line 29
    :cond_4
    and-int/lit8 p10, p9, 0x20

    .line 30
    .line 31
    if-eqz p10, :cond_5

    .line 32
    .line 33
    move p6, v0

    .line 34
    :cond_5
    and-int/lit8 p10, p9, 0x40

    .line 35
    .line 36
    if-eqz p10, :cond_6

    .line 37
    .line 38
    move p7, v0

    .line 39
    :cond_6
    and-int/lit16 p9, p9, 0x80

    .line 40
    .line 41
    if-eqz p9, :cond_7

    .line 42
    .line 43
    invoke-static {}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;->access$getDEFAULT_DELAYS_CHILD_PRESSED_STATE$cp()Z

    .line 44
    .line 45
    .line 46
    move-result p8

    .line 47
    invoke-static {p8}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 48
    .line 49
    .line 50
    move-result-object p8

    .line 51
    :cond_7
    invoke-direct/range {p0 .. p8}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;-><init>(ZZLcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;Ljava/lang/String;ZZZLjava/lang/Boolean;)V

    .line 52
    .line 53
    .line 54
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;ZZLcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;Ljava/lang/String;ZZZLjava/lang/Boolean;ILjava/lang/Object;)Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;
    .locals 0

    .line 1
    and-int/lit8 p10, p9, 0x1

    .line 2
    .line 3
    if-eqz p10, :cond_0

    .line 4
    .line 5
    iget-boolean p1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->enabled:Z

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p10, p9, 0x2

    .line 8
    .line 9
    if-eqz p10, :cond_1

    .line 10
    .line 11
    iget-boolean p2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldCancelWhenOutside:Z

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p10, p9, 0x4

    .line 14
    .line 15
    if-eqz p10, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->hitSlop:Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p10, p9, 0x8

    .line 20
    .line 21
    if-eqz p10, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->testID:Ljava/lang/String;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p10, p9, 0x10

    .line 26
    .line 27
    if-eqz p10, :cond_4

    .line 28
    .line 29
    iget-boolean p5, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldActivateOnStart:Z

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p10, p9, 0x20

    .line 32
    .line 33
    if-eqz p10, :cond_5

    .line 34
    .line 35
    iget-boolean p6, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->disallowInterruption:Z

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p10, p9, 0x40

    .line 38
    .line 39
    if-eqz p10, :cond_6

    .line 40
    .line 41
    iget-boolean p7, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->yieldsToContinuousGestures:Z

    .line 42
    .line 43
    :cond_6
    and-int/lit16 p9, p9, 0x80

    .line 44
    .line 45
    if-eqz p9, :cond_7

    .line 46
    .line 47
    iget-object p8, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->delaysChildPressedState:Ljava/lang/Boolean;

    .line 48
    .line 49
    :cond_7
    move p9, p7

    .line 50
    move-object p10, p8

    .line 51
    move p7, p5

    .line 52
    move p8, p6

    .line 53
    move-object p5, p3

    .line 54
    move-object p6, p4

    .line 55
    move p3, p1

    .line 56
    move p4, p2

    .line 57
    move-object p2, p0

    .line 58
    invoke-virtual/range {p2 .. p10}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->copy(ZZLcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;Ljava/lang/String;ZZZLjava/lang/Boolean;)Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method


# virtual methods
.method public final component1()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->enabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldCancelWhenOutside:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component3()Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->hitSlop:Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->testID:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldActivateOnStart:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component6()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->disallowInterruption:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component7()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->yieldsToContinuousGestures:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component8()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->delaysChildPressedState:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(ZZLcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;Ljava/lang/String;ZZZLjava/lang/Boolean;)Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p8}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;-><init>(ZZLcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;Ljava/lang/String;ZZZLjava/lang/Boolean;)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;

    .line 12
    .line 13
    iget-boolean v1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->enabled:Z

    .line 14
    .line 15
    iget-boolean v3, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->enabled:Z

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget-boolean v1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldCancelWhenOutside:Z

    .line 21
    .line 22
    iget-boolean v3, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldCancelWhenOutside:Z

    .line 23
    .line 24
    if-eq v1, v3, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    iget-object v1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->hitSlop:Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;

    .line 28
    .line 29
    iget-object v3, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->hitSlop:Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;

    .line 30
    .line 31
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result v1

    .line 35
    if-nez v1, :cond_4

    .line 36
    .line 37
    return v2

    .line 38
    :cond_4
    iget-object v1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->testID:Ljava/lang/String;

    .line 39
    .line 40
    iget-object v3, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->testID:Ljava/lang/String;

    .line 41
    .line 42
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    if-nez v1, :cond_5

    .line 47
    .line 48
    return v2

    .line 49
    :cond_5
    iget-boolean v1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldActivateOnStart:Z

    .line 50
    .line 51
    iget-boolean v3, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldActivateOnStart:Z

    .line 52
    .line 53
    if-eq v1, v3, :cond_6

    .line 54
    .line 55
    return v2

    .line 56
    :cond_6
    iget-boolean v1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->disallowInterruption:Z

    .line 57
    .line 58
    iget-boolean v3, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->disallowInterruption:Z

    .line 59
    .line 60
    if-eq v1, v3, :cond_7

    .line 61
    .line 62
    return v2

    .line 63
    :cond_7
    iget-boolean v1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->yieldsToContinuousGestures:Z

    .line 64
    .line 65
    iget-boolean v3, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->yieldsToContinuousGestures:Z

    .line 66
    .line 67
    if-eq v1, v3, :cond_8

    .line 68
    .line 69
    return v2

    .line 70
    :cond_8
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->delaysChildPressedState:Ljava/lang/Boolean;

    .line 71
    .line 72
    iget-object p1, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->delaysChildPressedState:Ljava/lang/Boolean;

    .line 73
    .line 74
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 75
    .line 76
    .line 77
    move-result p0

    .line 78
    if-nez p0, :cond_9

    .line 79
    .line 80
    return v2

    .line 81
    :cond_9
    return v0
.end method

.method public final getDelaysChildPressedState()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->delaysChildPressedState:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDisallowInterruption()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->disallowInterruption:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->enabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getHitSlop()Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->hitSlop:Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getShouldActivateOnStart()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldActivateOnStart:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getShouldCancelWhenOutside()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldCancelWhenOutside:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getTestID()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->testID:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getYieldsToContinuousGestures()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->yieldsToContinuousGestures:Z

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->enabled:Z

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Boolean;->hashCode(Z)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x1f

    .line 8
    .line 9
    mul-int/2addr v0, v1

    .line 10
    iget-boolean v2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldCancelWhenOutside:Z

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->hitSlop:Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;

    .line 17
    .line 18
    const/4 v3, 0x0

    .line 19
    if-nez v2, :cond_0

    .line 20
    .line 21
    move v2, v3

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    invoke-virtual {v2}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->hashCode()I

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    :goto_0
    add-int/2addr v0, v2

    .line 28
    mul-int/2addr v0, v1

    .line 29
    iget-object v2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->testID:Ljava/lang/String;

    .line 30
    .line 31
    if-nez v2, :cond_1

    .line 32
    .line 33
    move v2, v3

    .line 34
    goto :goto_1

    .line 35
    :cond_1
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 36
    .line 37
    .line 38
    move-result v2

    .line 39
    :goto_1
    add-int/2addr v0, v2

    .line 40
    mul-int/2addr v0, v1

    .line 41
    iget-boolean v2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldActivateOnStart:Z

    .line 42
    .line 43
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    iget-boolean v2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->disallowInterruption:Z

    .line 48
    .line 49
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    iget-boolean v2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->yieldsToContinuousGestures:Z

    .line 54
    .line 55
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->delaysChildPressedState:Ljava/lang/Boolean;

    .line 60
    .line 61
    if-eqz p0, :cond_2

    .line 62
    .line 63
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 64
    .line 65
    .line 66
    move-result v3

    .line 67
    :cond_2
    add-int/2addr v0, v3

    .line 68
    return v0
.end method

.method public toString()Ljava/lang/String;
    .locals 9

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->enabled:Z

    .line 2
    .line 3
    iget-boolean v1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldCancelWhenOutside:Z

    .line 4
    .line 5
    iget-object v2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->hitSlop:Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->testID:Ljava/lang/String;

    .line 8
    .line 9
    iget-boolean v4, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->shouldActivateOnStart:Z

    .line 10
    .line 11
    iget-boolean v5, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->disallowInterruption:Z

    .line 12
    .line 13
    iget-boolean v6, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->yieldsToContinuousGestures:Z

    .line 14
    .line 15
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Config;->delaysChildPressedState:Ljava/lang/Boolean;

    .line 16
    .line 17
    new-instance v7, Ljava/lang/StringBuilder;

    .line 18
    .line 19
    const-string v8, "Config(enabled="

    .line 20
    .line 21
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", shouldCancelWhenOutside="

    .line 28
    .line 29
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v7, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", hitSlop="

    .line 36
    .line 37
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v7, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v0, ", testID="

    .line 44
    .line 45
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v7, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    const-string v0, ", shouldActivateOnStart="

    .line 52
    .line 53
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    invoke-virtual {v7, v4}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    const-string v0, ", disallowInterruption="

    .line 60
    .line 61
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    invoke-virtual {v7, v5}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    const-string v0, ", yieldsToContinuousGestures="

    .line 68
    .line 69
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 70
    .line 71
    .line 72
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    const-string v0, ", delaysChildPressedState="

    .line 76
    .line 77
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 78
    .line 79
    .line 80
    invoke-virtual {v7, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    const-string p0, ")"

    .line 84
    .line 85
    invoke-virtual {v7, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    return-object p0
.end method
