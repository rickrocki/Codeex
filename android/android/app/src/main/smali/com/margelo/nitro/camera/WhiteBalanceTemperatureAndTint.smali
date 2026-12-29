.class public final Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint$Companion;


# instance fields
.field private final temperature:D

.field private final tint:D


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->Companion:Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(DD)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-wide p1, p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->temperature:D

    .line 5
    .line 6
    iput-wide p3, p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->tint:D

    .line 7
    .line 8
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;DDILjava/lang/Object;)Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->temperature:D

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p5, p5, 0x2

    .line 8
    .line 9
    if-eqz p5, :cond_1

    .line 10
    .line 11
    iget-wide p3, p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->tint:D

    .line 12
    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->copy(DD)Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method private static final fromCpp(DD)Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->Companion:Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint$Companion;

    .line 2
    .line 3
    invoke-static {v0, p0, p1, p2, p3}, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint$Companion;->a(Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint$Companion;DD)Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method


# virtual methods
.method public final component1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->temperature:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->tint:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(DD)Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;
    .locals 0

    .line 1
    new-instance p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;-><init>(DD)V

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
    instance-of v1, p1, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;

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
    iget-wide v3, p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->temperature:D

    .line 12
    .line 13
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    check-cast p1, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;

    .line 18
    .line 19
    iget-wide v3, p1, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->temperature:D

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
    iget-wide v3, p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->tint:D

    .line 32
    .line 33
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    iget-wide v3, p1, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->tint:D

    .line 38
    .line 39
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 40
    .line 41
    .line 42
    move-result-object p1

    .line 43
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    if-eqz p0, :cond_2

    .line 48
    .line 49
    return v0

    .line 50
    :cond_2
    return v2
.end method

.method public final getTemperature()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->temperature:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getTint()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->tint:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->temperature:D

    .line 2
    .line 3
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iget-wide v1, p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->tint:D

    .line 8
    .line 9
    invoke-static {v1, v2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    filled-new-array {v0, p0}, [Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 5

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->temperature:D

    .line 2
    .line 3
    iget-wide v2, p0, Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;->tint:D

    .line 4
    .line 5
    const-string p0, "WhiteBalanceTemperatureAndTint(temperature="

    .line 6
    .line 7
    const-string v4, ", tint="

    .line 8
    .line 9
    invoke-static {v0, v1, p0, v4}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    const-string v0, ")"

    .line 17
    .line 18
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0
.end method
