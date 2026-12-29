.class public final Lcom/margelo/nitro/camera/WhiteBalanceGains;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/WhiteBalanceGains$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/WhiteBalanceGains$Companion;


# instance fields
.field private final blueGain:D

.field private final greenGain:D

.field private final redGain:D


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/WhiteBalanceGains$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->Companion:Lcom/margelo/nitro/camera/WhiteBalanceGains$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(DDD)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-wide p1, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->redGain:D

    .line 5
    .line 6
    iput-wide p3, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->blueGain:D

    .line 7
    .line 8
    iput-wide p5, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->greenGain:D

    .line 9
    .line 10
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/WhiteBalanceGains;DDDILjava/lang/Object;)Lcom/margelo/nitro/camera/WhiteBalanceGains;
    .locals 7

    .line 1
    and-int/lit8 p8, p7, 0x1

    .line 2
    .line 3
    if-eqz p8, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->redGain:D

    .line 6
    .line 7
    :cond_0
    move-wide v1, p1

    .line 8
    and-int/lit8 p1, p7, 0x2

    .line 9
    .line 10
    if-eqz p1, :cond_1

    .line 11
    .line 12
    iget-wide p3, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->blueGain:D

    .line 13
    .line 14
    :cond_1
    move-wide v3, p3

    .line 15
    and-int/lit8 p7, p7, 0x4

    .line 16
    .line 17
    if-eqz p7, :cond_2

    .line 18
    .line 19
    iget-wide p5, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->greenGain:D

    .line 20
    .line 21
    :cond_2
    move-object v0, p0

    .line 22
    move-wide v5, p5

    .line 23
    invoke-virtual/range {v0 .. v6}, Lcom/margelo/nitro/camera/WhiteBalanceGains;->copy(DDD)Lcom/margelo/nitro/camera/WhiteBalanceGains;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    return-object p0
.end method

.method private static final fromCpp(DDD)Lcom/margelo/nitro/camera/WhiteBalanceGains;
    .locals 7

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->Companion:Lcom/margelo/nitro/camera/WhiteBalanceGains$Companion;

    .line 2
    .line 3
    move-wide v1, p0

    .line 4
    move-wide v3, p2

    .line 5
    move-wide v5, p4

    .line 6
    invoke-static/range {v0 .. v6}, Lcom/margelo/nitro/camera/WhiteBalanceGains$Companion;->a(Lcom/margelo/nitro/camera/WhiteBalanceGains$Companion;DDD)Lcom/margelo/nitro/camera/WhiteBalanceGains;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method


# virtual methods
.method public final component1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->redGain:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->blueGain:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->greenGain:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(DDD)Lcom/margelo/nitro/camera/WhiteBalanceGains;
    .locals 0

    .line 1
    new-instance p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p6}, Lcom/margelo/nitro/camera/WhiteBalanceGains;-><init>(DDD)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 5

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/margelo/nitro/camera/WhiteBalanceGains;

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
    iget-wide v3, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->redGain:D

    .line 12
    .line 13
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    check-cast p1, Lcom/margelo/nitro/camera/WhiteBalanceGains;

    .line 18
    .line 19
    iget-wide v3, p1, Lcom/margelo/nitro/camera/WhiteBalanceGains;->redGain:D

    .line 20
    .line 21
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-eqz v1, :cond_2

    .line 30
    .line 31
    iget-wide v3, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->blueGain:D

    .line 32
    .line 33
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    iget-wide v3, p1, Lcom/margelo/nitro/camera/WhiteBalanceGains;->blueGain:D

    .line 38
    .line 39
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 40
    .line 41
    .line 42
    move-result-object v3

    .line 43
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 44
    .line 45
    .line 46
    move-result v1

    .line 47
    if-eqz v1, :cond_2

    .line 48
    .line 49
    iget-wide v3, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->greenGain:D

    .line 50
    .line 51
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    iget-wide v3, p1, Lcom/margelo/nitro/camera/WhiteBalanceGains;->greenGain:D

    .line 56
    .line 57
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 58
    .line 59
    .line 60
    move-result-object p1

    .line 61
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result p0

    .line 65
    if-eqz p0, :cond_2

    .line 66
    .line 67
    return v0

    .line 68
    :cond_2
    return v2
.end method

.method public final getBlueGain()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->blueGain:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getGreenGain()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->greenGain:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getRedGain()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->redGain:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->redGain:D

    .line 2
    .line 3
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iget-wide v1, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->blueGain:D

    .line 8
    .line 9
    invoke-static {v1, v2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    iget-wide v2, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->greenGain:D

    .line 14
    .line 15
    invoke-static {v2, v3}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    filled-new-array {v0, v1, p0}, [Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 7

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->redGain:D

    .line 2
    .line 3
    iget-wide v2, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->blueGain:D

    .line 4
    .line 5
    iget-wide v4, p0, Lcom/margelo/nitro/camera/WhiteBalanceGains;->greenGain:D

    .line 6
    .line 7
    const-string p0, "WhiteBalanceGains(redGain="

    .line 8
    .line 9
    const-string v6, ", blueGain="

    .line 10
    .line 11
    invoke-static {v0, v1, p0, v6}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-virtual {p0, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    const-string v0, ", greenGain="

    .line 19
    .line 20
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0, v4, v5}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    const-string v0, ")"

    .line 27
    .line 28
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    return-object p0
.end method
