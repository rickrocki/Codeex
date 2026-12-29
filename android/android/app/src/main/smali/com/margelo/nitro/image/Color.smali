.class public final Lcom/margelo/nitro/image/Color;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/image/Color$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/image/Color$Companion;


# instance fields
.field private final a:Ljava/lang/Double;

.field private final b:D

.field private final g:D

.field private final r:D


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/image/Color$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/image/Color;->Companion:Lcom/margelo/nitro/image/Color$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(DDDLjava/lang/Double;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-wide p1, p0, Lcom/margelo/nitro/image/Color;->r:D

    .line 5
    .line 6
    iput-wide p3, p0, Lcom/margelo/nitro/image/Color;->g:D

    .line 7
    .line 8
    iput-wide p5, p0, Lcom/margelo/nitro/image/Color;->b:D

    .line 9
    .line 10
    iput-object p7, p0, Lcom/margelo/nitro/image/Color;->a:Ljava/lang/Double;

    .line 11
    .line 12
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/image/Color;DDDLjava/lang/Double;ILjava/lang/Object;)Lcom/margelo/nitro/image/Color;
    .locals 8

    .line 1
    and-int/lit8 v0, p8, 0x1

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lcom/margelo/nitro/image/Color;->r:D

    .line 6
    .line 7
    :cond_0
    move-wide v1, p1

    .line 8
    and-int/lit8 p1, p8, 0x2

    .line 9
    .line 10
    if-eqz p1, :cond_1

    .line 11
    .line 12
    iget-wide p3, p0, Lcom/margelo/nitro/image/Color;->g:D

    .line 13
    .line 14
    :cond_1
    move-wide v3, p3

    .line 15
    and-int/lit8 p1, p8, 0x4

    .line 16
    .line 17
    if-eqz p1, :cond_2

    .line 18
    .line 19
    iget-wide p5, p0, Lcom/margelo/nitro/image/Color;->b:D

    .line 20
    .line 21
    :cond_2
    move-wide v5, p5

    .line 22
    and-int/lit8 p1, p8, 0x8

    .line 23
    .line 24
    if-eqz p1, :cond_3

    .line 25
    .line 26
    iget-object p7, p0, Lcom/margelo/nitro/image/Color;->a:Ljava/lang/Double;

    .line 27
    .line 28
    :cond_3
    move-object v0, p0

    .line 29
    move-object v7, p7

    .line 30
    invoke-virtual/range {v0 .. v7}, Lcom/margelo/nitro/image/Color;->copy(DDDLjava/lang/Double;)Lcom/margelo/nitro/image/Color;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0
.end method

.method private static final fromCpp(DDDLjava/lang/Double;)Lcom/margelo/nitro/image/Color;
    .locals 8

    .line 1
    sget-object v0, Lcom/margelo/nitro/image/Color;->Companion:Lcom/margelo/nitro/image/Color$Companion;

    .line 2
    .line 3
    move-wide v1, p0

    .line 4
    move-wide v3, p2

    .line 5
    move-wide v5, p4

    .line 6
    move-object v7, p6

    .line 7
    invoke-static/range {v0 .. v7}, Lcom/margelo/nitro/image/Color$Companion;->a(Lcom/margelo/nitro/image/Color$Companion;DDDLjava/lang/Double;)Lcom/margelo/nitro/image/Color;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method


# virtual methods
.method public final component1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/image/Color;->r:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/image/Color;->g:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/image/Color;->b:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()Ljava/lang/Double;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/Color;->a:Ljava/lang/Double;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(DDDLjava/lang/Double;)Lcom/margelo/nitro/image/Color;
    .locals 0

    .line 1
    new-instance p0, Lcom/margelo/nitro/image/Color;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p7}, Lcom/margelo/nitro/image/Color;-><init>(DDDLjava/lang/Double;)V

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
    instance-of v1, p1, Lcom/margelo/nitro/image/Color;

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
    iget-wide v3, p0, Lcom/margelo/nitro/image/Color;->r:D

    .line 12
    .line 13
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    check-cast p1, Lcom/margelo/nitro/image/Color;

    .line 18
    .line 19
    iget-wide v3, p1, Lcom/margelo/nitro/image/Color;->r:D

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
    iget-wide v3, p0, Lcom/margelo/nitro/image/Color;->g:D

    .line 32
    .line 33
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    iget-wide v3, p1, Lcom/margelo/nitro/image/Color;->g:D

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
    iget-wide v3, p0, Lcom/margelo/nitro/image/Color;->b:D

    .line 50
    .line 51
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 52
    .line 53
    .line 54
    move-result-object v1

    .line 55
    iget-wide v3, p1, Lcom/margelo/nitro/image/Color;->b:D

    .line 56
    .line 57
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 58
    .line 59
    .line 60
    move-result-object v3

    .line 61
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-eqz v1, :cond_2

    .line 66
    .line 67
    iget-object p0, p0, Lcom/margelo/nitro/image/Color;->a:Ljava/lang/Double;

    .line 68
    .line 69
    iget-object p1, p1, Lcom/margelo/nitro/image/Color;->a:Ljava/lang/Double;

    .line 70
    .line 71
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 72
    .line 73
    .line 74
    move-result p0

    .line 75
    if-eqz p0, :cond_2

    .line 76
    .line 77
    return v0

    .line 78
    :cond_2
    return v2
.end method

.method public final getA()Ljava/lang/Double;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/Color;->a:Ljava/lang/Double;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getB()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/image/Color;->b:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getG()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/image/Color;->g:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getR()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/image/Color;->r:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/image/Color;->r:D

    .line 2
    .line 3
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iget-wide v1, p0, Lcom/margelo/nitro/image/Color;->g:D

    .line 8
    .line 9
    invoke-static {v1, v2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    iget-wide v2, p0, Lcom/margelo/nitro/image/Color;->b:D

    .line 14
    .line 15
    invoke-static {v2, v3}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    iget-object p0, p0, Lcom/margelo/nitro/image/Color;->a:Ljava/lang/Double;

    .line 20
    .line 21
    filled-new-array {v0, v1, v2, p0}, [Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 8

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/image/Color;->r:D

    .line 2
    .line 3
    iget-wide v2, p0, Lcom/margelo/nitro/image/Color;->g:D

    .line 4
    .line 5
    iget-wide v4, p0, Lcom/margelo/nitro/image/Color;->b:D

    .line 6
    .line 7
    iget-object p0, p0, Lcom/margelo/nitro/image/Color;->a:Ljava/lang/Double;

    .line 8
    .line 9
    const-string v6, "Color(r="

    .line 10
    .line 11
    const-string v7, ", g="

    .line 12
    .line 13
    invoke-static {v0, v1, v6, v7}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v0, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    const-string v1, ", b="

    .line 21
    .line 22
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    invoke-virtual {v0, v4, v5}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    const-string v1, ", a="

    .line 29
    .line 30
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    const-string p0, ")"

    .line 37
    .line 38
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    return-object p0
.end method
