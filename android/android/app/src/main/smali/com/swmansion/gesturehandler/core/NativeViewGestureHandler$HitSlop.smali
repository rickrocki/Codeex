.class public final Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "HitSlop"
.end annotation


# instance fields
.field private final bottom:F

.field private final left:F

.field private final right:F

.field private final top:F


# direct methods
.method public constructor <init>()V
    .locals 7

    .line 32
    const/16 v5, 0xf

    const/4 v6, 0x0

    const/4 v1, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    const/4 v4, 0x0

    move-object v0, p0

    invoke-direct/range {v0 .. v6}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;-><init>(FFFFILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(FFFF)V
    .locals 0

    .line 27
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 28
    iput p1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->left:F

    .line 29
    iput p2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->top:F

    .line 30
    iput p3, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->right:F

    .line 31
    iput p4, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->bottom:F

    return-void
.end method

.method public synthetic constructor <init>(FFFFILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    const/high16 v0, 0x7fc00000    # Float.NaN

    .line 4
    .line 5
    if-eqz p6, :cond_0

    .line 6
    .line 7
    move p1, v0

    .line 8
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 9
    .line 10
    if-eqz p6, :cond_1

    .line 11
    .line 12
    move p2, v0

    .line 13
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 14
    .line 15
    if-eqz p6, :cond_2

    .line 16
    .line 17
    move p3, v0

    .line 18
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 19
    .line 20
    if-eqz p5, :cond_3

    .line 21
    .line 22
    move p4, v0

    .line 23
    :cond_3
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;-><init>(FFFF)V

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;FFFFILjava/lang/Object;)Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->left:F

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->top:F

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 14
    .line 15
    if-eqz p6, :cond_2

    .line 16
    .line 17
    iget p3, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->right:F

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 20
    .line 21
    if-eqz p5, :cond_3

    .line 22
    .line 23
    iget p4, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->bottom:F

    .line 24
    .line 25
    :cond_3
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->copy(FFFF)Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method


# virtual methods
.method public final component1()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->left:F

    .line 2
    .line 3
    return p0
.end method

.method public final component2()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->top:F

    .line 2
    .line 3
    return p0
.end method

.method public final component3()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->right:F

    .line 2
    .line 3
    return p0
.end method

.method public final component4()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->bottom:F

    .line 2
    .line 3
    return p0
.end method

.method public final copy(FFFF)Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;-><init>(FFFF)V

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
    instance-of v1, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;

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
    check-cast p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->left:F

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->left:F

    .line 16
    .line 17
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget v1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->top:F

    .line 25
    .line 26
    iget v3, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->top:F

    .line 27
    .line 28
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-eqz v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget v1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->right:F

    .line 36
    .line 37
    iget v3, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->right:F

    .line 38
    .line 39
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-eqz v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->bottom:F

    .line 47
    .line 48
    iget p1, p1, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->bottom:F

    .line 49
    .line 50
    invoke-static {p0, p1}, Ljava/lang/Float;->compare(FF)I

    .line 51
    .line 52
    .line 53
    move-result p0

    .line 54
    if-eqz p0, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    return v0
.end method

.method public final getBottom()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->bottom:F

    .line 2
    .line 3
    return p0
.end method

.method public final getLeft()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->left:F

    .line 2
    .line 3
    return p0
.end method

.method public final getRight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->right:F

    .line 2
    .line 3
    return p0
.end method

.method public final getTop()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->top:F

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->left:F

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Float;->hashCode(F)I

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
    iget v2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->top:F

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget v2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->right:F

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->bottom:F

    .line 23
    .line 24
    invoke-static {p0}, Ljava/lang/Float;->hashCode(F)I

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    add-int/2addr p0, v0

    .line 29
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 5

    .line 1
    iget v0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->left:F

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->top:F

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->right:F

    .line 6
    .line 7
    iget p0, p0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$HitSlop;->bottom:F

    .line 8
    .line 9
    new-instance v3, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v4, "HitSlop(left="

    .line 12
    .line 13
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string v0, ", top="

    .line 20
    .line 21
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", right="

    .line 28
    .line 29
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", bottom="

    .line 36
    .line 37
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string p0, ")"

    .line 44
    .line 45
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method
