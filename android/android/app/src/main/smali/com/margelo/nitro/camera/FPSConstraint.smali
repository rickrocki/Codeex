.class public final Lcom/margelo/nitro/camera/FPSConstraint;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/FPSConstraint$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/FPSConstraint$Companion;


# instance fields
.field private final fps:D


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/FPSConstraint$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/FPSConstraint;->Companion:Lcom/margelo/nitro/camera/FPSConstraint$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(D)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-wide p1, p0, Lcom/margelo/nitro/camera/FPSConstraint;->fps:D

    .line 5
    .line 6
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/FPSConstraint;DILjava/lang/Object;)Lcom/margelo/nitro/camera/FPSConstraint;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x1

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lcom/margelo/nitro/camera/FPSConstraint;->fps:D

    .line 6
    .line 7
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/margelo/nitro/camera/FPSConstraint;->copy(D)Lcom/margelo/nitro/camera/FPSConstraint;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method private static final fromCpp(D)Lcom/margelo/nitro/camera/FPSConstraint;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/FPSConstraint;->Companion:Lcom/margelo/nitro/camera/FPSConstraint$Companion;

    .line 2
    .line 3
    invoke-static {v0, p0, p1}, Lcom/margelo/nitro/camera/FPSConstraint$Companion;->a(Lcom/margelo/nitro/camera/FPSConstraint$Companion;D)Lcom/margelo/nitro/camera/FPSConstraint;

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
    iget-wide v0, p0, Lcom/margelo/nitro/camera/FPSConstraint;->fps:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(D)Lcom/margelo/nitro/camera/FPSConstraint;
    .locals 0

    .line 1
    new-instance p0, Lcom/margelo/nitro/camera/FPSConstraint;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2}, Lcom/margelo/nitro/camera/FPSConstraint;-><init>(D)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 2

    .line 1
    if-ne p0, p1, :cond_0

    .line 2
    .line 3
    const/4 p0, 0x1

    .line 4
    return p0

    .line 5
    :cond_0
    instance-of v0, p1, Lcom/margelo/nitro/camera/FPSConstraint;

    .line 6
    .line 7
    if-nez v0, :cond_1

    .line 8
    .line 9
    const/4 p0, 0x0

    .line 10
    return p0

    .line 11
    :cond_1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/FPSConstraint;->fps:D

    .line 12
    .line 13
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    check-cast p1, Lcom/margelo/nitro/camera/FPSConstraint;

    .line 18
    .line 19
    iget-wide v0, p1, Lcom/margelo/nitro/camera/FPSConstraint;->fps:D

    .line 20
    .line 21
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    return p0
.end method

.method public final getFps()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/FPSConstraint;->fps:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/FPSConstraint;->fps:D

    .line 2
    .line 3
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    filled-new-array {p0}, [Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 3

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/FPSConstraint;->fps:D

    .line 2
    .line 3
    new-instance p0, Ljava/lang/StringBuilder;

    .line 4
    .line 5
    const-string v2, "FPSConstraint(fps="

    .line 6
    .line 7
    invoke-direct {p0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0, v0, v1}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string v0, ")"

    .line 14
    .line 15
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method
