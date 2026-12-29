.class public final Lcom/facebook/react/uimanager/style/ComputedBorderRadius;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/style/ComputedBorderRadius$WhenMappings;
    }
.end annotation


# instance fields
.field private final bottomLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

.field private final bottomRight:Lcom/facebook/react/uimanager/style/CornerRadii;

.field private final topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

.field private final topRight:Lcom/facebook/react/uimanager/style/CornerRadii;


# direct methods
.method public constructor <init>()V
    .locals 5

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1, v1}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 5
    .line 6
    .line 7
    new-instance v2, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 8
    .line 9
    invoke-direct {v2, v1, v1}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 10
    .line 11
    .line 12
    new-instance v3, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 13
    .line 14
    invoke-direct {v3, v1, v1}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 15
    .line 16
    .line 17
    new-instance v4, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 18
    .line 19
    invoke-direct {v4, v1, v1}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 20
    .line 21
    .line 22
    invoke-direct {p0, v0, v2, v3, v4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;-><init>(Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 27
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 28
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 29
    iput-object p3, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 30
    iput-object p4, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    return-void
.end method

.method public static synthetic copy$default(Lcom/facebook/react/uimanager/style/ComputedBorderRadius;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;ILjava/lang/Object;)Lcom/facebook/react/uimanager/style/ComputedBorderRadius;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 14
    .line 15
    if-eqz p6, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 20
    .line 21
    if-eqz p5, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 24
    .line 25
    :cond_3
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->copy(Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;)Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/facebook/react/uimanager/style/CornerRadii;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Lcom/facebook/react/uimanager/style/CornerRadii;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Lcom/facebook/react/uimanager/style/CornerRadii;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Lcom/facebook/react/uimanager/style/CornerRadii;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;)Lcom/facebook/react/uimanager/style/ComputedBorderRadius;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    new-instance p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 14
    .line 15
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;-><init>(Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;)V

    .line 16
    .line 17
    .line 18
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
    instance-of v1, p1, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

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
    check-cast p1, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 16
    .line 17
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 27
    .line 28
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-nez v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 38
    .line 39
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-nez v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 47
    .line 48
    iget-object p1, p1, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 49
    .line 50
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result p0

    .line 54
    if-nez p0, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    return v0
.end method

.method public final get(Lcom/facebook/react/uimanager/style/ComputedBorderRadiusProp;)Lcom/facebook/react/uimanager/style/CornerRadii;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    aget p1, v0, p1

    .line 11
    .line 12
    const/4 v0, 0x1

    .line 13
    if-eq p1, v0, :cond_3

    .line 14
    .line 15
    const/4 v0, 0x2

    .line 16
    if-eq p1, v0, :cond_2

    .line 17
    .line 18
    const/4 v0, 0x3

    .line 19
    if-eq p1, v0, :cond_1

    .line 20
    .line 21
    const/4 v0, 0x4

    .line 22
    if-ne p1, v0, :cond_0

    .line 23
    .line 24
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 25
    .line 26
    return-object p0

    .line 27
    :cond_0
    invoke-static {}, Lw41;->a()V

    .line 28
    .line 29
    .line 30
    const/4 p0, 0x0

    .line 31
    return-object p0

    .line 32
    :cond_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 33
    .line 34
    return-object p0

    .line 35
    :cond_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 36
    .line 37
    return-object p0

    .line 38
    :cond_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 39
    .line 40
    return-object p0
.end method

.method public final getBottomLeft()Lcom/facebook/react/uimanager/style/CornerRadii;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBottomRight()Lcom/facebook/react/uimanager/style/CornerRadii;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTopLeft()Lcom/facebook/react/uimanager/style/CornerRadii;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTopRight()Lcom/facebook/react/uimanager/style/CornerRadii;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 2
    .line 3
    return-object p0
.end method

.method public final hasRoundedBorders()Z
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    cmpl-float v0, v0, v1

    .line 9
    .line 10
    if-gtz v0, :cond_0

    .line 11
    .line 12
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 13
    .line 14
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    cmpl-float v0, v0, v1

    .line 19
    .line 20
    if-gtz v0, :cond_0

    .line 21
    .line 22
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 23
    .line 24
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    cmpl-float v0, v0, v1

    .line 29
    .line 30
    if-gtz v0, :cond_0

    .line 31
    .line 32
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 33
    .line 34
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    cmpl-float v0, v0, v1

    .line 39
    .line 40
    if-gtz v0, :cond_0

    .line 41
    .line 42
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 43
    .line 44
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 45
    .line 46
    .line 47
    move-result v0

    .line 48
    cmpl-float v0, v0, v1

    .line 49
    .line 50
    if-gtz v0, :cond_0

    .line 51
    .line 52
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 53
    .line 54
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    cmpl-float v0, v0, v1

    .line 59
    .line 60
    if-gtz v0, :cond_0

    .line 61
    .line 62
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 63
    .line 64
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 65
    .line 66
    .line 67
    move-result p0

    .line 68
    cmpl-float p0, p0, v1

    .line 69
    .line 70
    if-gtz p0, :cond_0

    .line 71
    .line 72
    const/4 p0, 0x0

    .line 73
    return p0

    .line 74
    :cond_0
    const/4 p0, 0x1

    .line 75
    return p0
.end method

.method public hashCode()I
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/CornerRadii;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    mul-int/lit8 v0, v0, 0x1f

    .line 8
    .line 9
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 10
    .line 11
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/CornerRadii;->hashCode()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    add-int/2addr v1, v0

    .line 16
    mul-int/lit8 v1, v1, 0x1f

    .line 17
    .line 18
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 19
    .line 20
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/CornerRadii;->hashCode()I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    add-int/2addr v0, v1

    .line 25
    mul-int/lit8 v0, v0, 0x1f

    .line 26
    .line 27
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 28
    .line 29
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/CornerRadii;->hashCode()I

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    add-int/2addr p0, v0

    .line 34
    return p0
.end method

.method public final isUniform()Z
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 4
    .line 5
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 14
    .line 15
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 22
    .line 23
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 24
    .line 25
    invoke-static {v0, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    if-eqz p0, :cond_0

    .line 30
    .line 31
    const/4 p0, 0x1

    .line 32
    return p0

    .line 33
    :cond_0
    const/4 p0, 0x0

    .line 34
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->topRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomLeft:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 6
    .line 7
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;->bottomRight:Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 8
    .line 9
    new-instance v3, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v4, "ComputedBorderRadius(topLeft="

    .line 12
    .line 13
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string v0, ", topRight="

    .line 20
    .line 21
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", bottomLeft="

    .line 28
    .line 29
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", bottomRight="

    .line 36
    .line 37
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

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
