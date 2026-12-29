.class public final Lcom/swmansion/gesturehandler/core/Vector;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/gesturehandler/core/Vector$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/gesturehandler/core/Vector$Companion;

.field private static final MINIMAL_RECOGNIZABLE_MAGNITUDE:D = 0.1

.field private static final VECTOR_DOWN:Lcom/swmansion/gesturehandler/core/Vector;

.field private static final VECTOR_LEFT:Lcom/swmansion/gesturehandler/core/Vector;

.field private static final VECTOR_LEFT_DOWN:Lcom/swmansion/gesturehandler/core/Vector;

.field private static final VECTOR_LEFT_UP:Lcom/swmansion/gesturehandler/core/Vector;

.field private static final VECTOR_RIGHT:Lcom/swmansion/gesturehandler/core/Vector;

.field private static final VECTOR_RIGHT_DOWN:Lcom/swmansion/gesturehandler/core/Vector;

.field private static final VECTOR_RIGHT_UP:Lcom/swmansion/gesturehandler/core/Vector;

.field private static final VECTOR_UP:Lcom/swmansion/gesturehandler/core/Vector;

.field private static final VECTOR_ZERO:Lcom/swmansion/gesturehandler/core/Vector;


# instance fields
.field private final magnitude:D

.field private final unitX:D

.field private final unitY:D

.field private final x:D

.field private final y:D


# direct methods
.method static constructor <clinit>()V
    .locals 7

    .line 1
    new-instance v0, Lcom/swmansion/gesturehandler/core/Vector$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/gesturehandler/core/Vector$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/gesturehandler/core/Vector;->Companion:Lcom/swmansion/gesturehandler/core/Vector$Companion;

    .line 8
    .line 9
    new-instance v0, Lcom/swmansion/gesturehandler/core/Vector;

    .line 10
    .line 11
    const-wide/high16 v1, -0x4010000000000000L    # -1.0

    .line 12
    .line 13
    const-wide/16 v3, 0x0

    .line 14
    .line 15
    invoke-direct {v0, v1, v2, v3, v4}, Lcom/swmansion/gesturehandler/core/Vector;-><init>(DD)V

    .line 16
    .line 17
    .line 18
    sput-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_LEFT:Lcom/swmansion/gesturehandler/core/Vector;

    .line 19
    .line 20
    new-instance v0, Lcom/swmansion/gesturehandler/core/Vector;

    .line 21
    .line 22
    const-wide/high16 v5, 0x3ff0000000000000L    # 1.0

    .line 23
    .line 24
    invoke-direct {v0, v5, v6, v3, v4}, Lcom/swmansion/gesturehandler/core/Vector;-><init>(DD)V

    .line 25
    .line 26
    .line 27
    sput-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_RIGHT:Lcom/swmansion/gesturehandler/core/Vector;

    .line 28
    .line 29
    new-instance v0, Lcom/swmansion/gesturehandler/core/Vector;

    .line 30
    .line 31
    invoke-direct {v0, v3, v4, v1, v2}, Lcom/swmansion/gesturehandler/core/Vector;-><init>(DD)V

    .line 32
    .line 33
    .line 34
    sput-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_UP:Lcom/swmansion/gesturehandler/core/Vector;

    .line 35
    .line 36
    new-instance v0, Lcom/swmansion/gesturehandler/core/Vector;

    .line 37
    .line 38
    invoke-direct {v0, v3, v4, v5, v6}, Lcom/swmansion/gesturehandler/core/Vector;-><init>(DD)V

    .line 39
    .line 40
    .line 41
    sput-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_DOWN:Lcom/swmansion/gesturehandler/core/Vector;

    .line 42
    .line 43
    new-instance v0, Lcom/swmansion/gesturehandler/core/Vector;

    .line 44
    .line 45
    invoke-direct {v0, v5, v6, v1, v2}, Lcom/swmansion/gesturehandler/core/Vector;-><init>(DD)V

    .line 46
    .line 47
    .line 48
    sput-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_RIGHT_UP:Lcom/swmansion/gesturehandler/core/Vector;

    .line 49
    .line 50
    new-instance v0, Lcom/swmansion/gesturehandler/core/Vector;

    .line 51
    .line 52
    invoke-direct {v0, v5, v6, v5, v6}, Lcom/swmansion/gesturehandler/core/Vector;-><init>(DD)V

    .line 53
    .line 54
    .line 55
    sput-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_RIGHT_DOWN:Lcom/swmansion/gesturehandler/core/Vector;

    .line 56
    .line 57
    new-instance v0, Lcom/swmansion/gesturehandler/core/Vector;

    .line 58
    .line 59
    invoke-direct {v0, v1, v2, v1, v2}, Lcom/swmansion/gesturehandler/core/Vector;-><init>(DD)V

    .line 60
    .line 61
    .line 62
    sput-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_LEFT_UP:Lcom/swmansion/gesturehandler/core/Vector;

    .line 63
    .line 64
    new-instance v0, Lcom/swmansion/gesturehandler/core/Vector;

    .line 65
    .line 66
    invoke-direct {v0, v1, v2, v5, v6}, Lcom/swmansion/gesturehandler/core/Vector;-><init>(DD)V

    .line 67
    .line 68
    .line 69
    sput-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_LEFT_DOWN:Lcom/swmansion/gesturehandler/core/Vector;

    .line 70
    .line 71
    new-instance v0, Lcom/swmansion/gesturehandler/core/Vector;

    .line 72
    .line 73
    invoke-direct {v0, v3, v4, v3, v4}, Lcom/swmansion/gesturehandler/core/Vector;-><init>(DD)V

    .line 74
    .line 75
    .line 76
    sput-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_ZERO:Lcom/swmansion/gesturehandler/core/Vector;

    .line 77
    .line 78
    return-void
.end method

.method public constructor <init>(DD)V
    .locals 5

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-wide p1, p0, Lcom/swmansion/gesturehandler/core/Vector;->x:D

    .line 5
    .line 6
    iput-wide p3, p0, Lcom/swmansion/gesturehandler/core/Vector;->y:D

    .line 7
    .line 8
    invoke-static {p1, p2, p3, p4}, Ljava/lang/Math;->hypot(DD)D

    .line 9
    .line 10
    .line 11
    move-result-wide v0

    .line 12
    iput-wide v0, p0, Lcom/swmansion/gesturehandler/core/Vector;->magnitude:D

    .line 13
    .line 14
    const-wide v2, 0x3fb999999999999aL    # 0.1

    .line 15
    .line 16
    .line 17
    .line 18
    .line 19
    cmpl-double v2, v0, v2

    .line 20
    .line 21
    if-lez v2, :cond_0

    .line 22
    .line 23
    const/4 v2, 0x1

    .line 24
    goto :goto_0

    .line 25
    :cond_0
    const/4 v2, 0x0

    .line 26
    :goto_0
    const-wide/16 v3, 0x0

    .line 27
    .line 28
    if-eqz v2, :cond_1

    .line 29
    .line 30
    div-double/2addr p1, v0

    .line 31
    goto :goto_1

    .line 32
    :cond_1
    move-wide p1, v3

    .line 33
    :goto_1
    iput-wide p1, p0, Lcom/swmansion/gesturehandler/core/Vector;->unitX:D

    .line 34
    .line 35
    if-eqz v2, :cond_2

    .line 36
    .line 37
    div-double v3, p3, v0

    .line 38
    .line 39
    :cond_2
    iput-wide v3, p0, Lcom/swmansion/gesturehandler/core/Vector;->unitY:D

    .line 40
    .line 41
    return-void
.end method

.method public static final synthetic access$getVECTOR_DOWN$cp()Lcom/swmansion/gesturehandler/core/Vector;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_DOWN:Lcom/swmansion/gesturehandler/core/Vector;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getVECTOR_LEFT$cp()Lcom/swmansion/gesturehandler/core/Vector;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_LEFT:Lcom/swmansion/gesturehandler/core/Vector;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getVECTOR_LEFT_DOWN$cp()Lcom/swmansion/gesturehandler/core/Vector;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_LEFT_DOWN:Lcom/swmansion/gesturehandler/core/Vector;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getVECTOR_LEFT_UP$cp()Lcom/swmansion/gesturehandler/core/Vector;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_LEFT_UP:Lcom/swmansion/gesturehandler/core/Vector;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getVECTOR_RIGHT$cp()Lcom/swmansion/gesturehandler/core/Vector;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_RIGHT:Lcom/swmansion/gesturehandler/core/Vector;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getVECTOR_RIGHT_DOWN$cp()Lcom/swmansion/gesturehandler/core/Vector;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_RIGHT_DOWN:Lcom/swmansion/gesturehandler/core/Vector;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getVECTOR_RIGHT_UP$cp()Lcom/swmansion/gesturehandler/core/Vector;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_RIGHT_UP:Lcom/swmansion/gesturehandler/core/Vector;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getVECTOR_UP$cp()Lcom/swmansion/gesturehandler/core/Vector;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_UP:Lcom/swmansion/gesturehandler/core/Vector;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getVECTOR_ZERO$cp()Lcom/swmansion/gesturehandler/core/Vector;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/Vector;->VECTOR_ZERO:Lcom/swmansion/gesturehandler/core/Vector;

    .line 2
    .line 3
    return-object v0
.end method

.method private final computeSimilarity(Lcom/swmansion/gesturehandler/core/Vector;)D
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/Vector;->unitX:D

    .line 2
    .line 3
    iget-wide v2, p1, Lcom/swmansion/gesturehandler/core/Vector;->unitX:D

    .line 4
    .line 5
    mul-double/2addr v0, v2

    .line 6
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/Vector;->unitY:D

    .line 7
    .line 8
    iget-wide p0, p1, Lcom/swmansion/gesturehandler/core/Vector;->unitY:D

    .line 9
    .line 10
    mul-double/2addr v2, p0

    .line 11
    add-double/2addr v2, v0

    .line 12
    return-wide v2
.end method


# virtual methods
.method public final getMagnitude()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/Vector;->magnitude:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getX()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/Vector;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getY()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/Vector;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final isSimilar(Lcom/swmansion/gesturehandler/core/Vector;D)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/core/Vector;->computeSimilarity(Lcom/swmansion/gesturehandler/core/Vector;)D

    .line 5
    .line 6
    .line 7
    move-result-wide p0

    .line 8
    cmpl-double p0, p0, p2

    .line 9
    .line 10
    if-lez p0, :cond_0

    .line 11
    .line 12
    const/4 p0, 0x1

    .line 13
    return p0

    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    return p0
.end method
