.class public final Lcom/margelo/nitro/camera/TargetDynamicRange;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/TargetDynamicRange$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/TargetDynamicRange$Companion;


# instance fields
.field private final bitDepth:Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

.field private final colorRange:Lcom/margelo/nitro/camera/TargetColorRange;

.field private final colorSpace:Lcom/margelo/nitro/camera/TargetColorSpace;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/TargetDynamicRange$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/TargetDynamicRange;->Companion:Lcom/margelo/nitro/camera/TargetDynamicRange$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;Lcom/margelo/nitro/camera/TargetColorSpace;Lcom/margelo/nitro/camera/TargetColorRange;)V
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->bitDepth:Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

    .line 14
    .line 15
    iput-object p2, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorSpace:Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 16
    .line 17
    iput-object p3, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorRange:Lcom/margelo/nitro/camera/TargetColorRange;

    .line 18
    .line 19
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/TargetDynamicRange;Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;Lcom/margelo/nitro/camera/TargetColorSpace;Lcom/margelo/nitro/camera/TargetColorRange;ILjava/lang/Object;)Lcom/margelo/nitro/camera/TargetDynamicRange;
    .locals 0

    .line 1
    and-int/lit8 p5, p4, 0x1

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->bitDepth:Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p5, p4, 0x2

    .line 8
    .line 9
    if-eqz p5, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorSpace:Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p4, p4, 0x4

    .line 14
    .line 15
    if-eqz p4, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorRange:Lcom/margelo/nitro/camera/TargetColorRange;

    .line 18
    .line 19
    :cond_2
    invoke-virtual {p0, p1, p2, p3}, Lcom/margelo/nitro/camera/TargetDynamicRange;->copy(Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;Lcom/margelo/nitro/camera/TargetColorSpace;Lcom/margelo/nitro/camera/TargetColorRange;)Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method

.method private static final fromCpp(Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;Lcom/margelo/nitro/camera/TargetColorSpace;Lcom/margelo/nitro/camera/TargetColorRange;)Lcom/margelo/nitro/camera/TargetDynamicRange;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/TargetDynamicRange;->Companion:Lcom/margelo/nitro/camera/TargetDynamicRange$Companion;

    .line 2
    .line 3
    invoke-static {v0, p0, p1, p2}, Lcom/margelo/nitro/camera/TargetDynamicRange$Companion;->a(Lcom/margelo/nitro/camera/TargetDynamicRange$Companion;Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;Lcom/margelo/nitro/camera/TargetColorSpace;Lcom/margelo/nitro/camera/TargetColorRange;)Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->bitDepth:Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Lcom/margelo/nitro/camera/TargetColorSpace;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorSpace:Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Lcom/margelo/nitro/camera/TargetColorRange;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorRange:Lcom/margelo/nitro/camera/TargetColorRange;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;Lcom/margelo/nitro/camera/TargetColorSpace;Lcom/margelo/nitro/camera/TargetColorRange;)Lcom/margelo/nitro/camera/TargetDynamicRange;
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
    new-instance p0, Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 11
    .line 12
    invoke-direct {p0, p1, p2, p3}, Lcom/margelo/nitro/camera/TargetDynamicRange;-><init>(Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;Lcom/margelo/nitro/camera/TargetColorSpace;Lcom/margelo/nitro/camera/TargetColorRange;)V

    .line 13
    .line 14
    .line 15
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
    instance-of v1, p1, Lcom/margelo/nitro/camera/TargetDynamicRange;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->bitDepth:Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/margelo/nitro/camera/TargetDynamicRange;->bitDepth:Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

    .line 16
    .line 17
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_2

    .line 22
    .line 23
    iget-object v1, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorSpace:Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 24
    .line 25
    iget-object v3, p1, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorSpace:Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 26
    .line 27
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    iget-object p0, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorRange:Lcom/margelo/nitro/camera/TargetColorRange;

    .line 34
    .line 35
    iget-object p1, p1, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorRange:Lcom/margelo/nitro/camera/TargetColorRange;

    .line 36
    .line 37
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    if-eqz p0, :cond_2

    .line 42
    .line 43
    return v0

    .line 44
    :cond_2
    return v2
.end method

.method public final getBitDepth()Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->bitDepth:Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getColorRange()Lcom/margelo/nitro/camera/TargetColorRange;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorRange:Lcom/margelo/nitro/camera/TargetColorRange;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getColorSpace()Lcom/margelo/nitro/camera/TargetColorSpace;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorSpace:Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->bitDepth:Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorSpace:Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorRange:Lcom/margelo/nitro/camera/TargetColorRange;

    .line 6
    .line 7
    filled-new-array {v0, v1, p0}, [Ljava/lang/Object;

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
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->bitDepth:Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorSpace:Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/margelo/nitro/camera/TargetDynamicRange;->colorRange:Lcom/margelo/nitro/camera/TargetColorRange;

    .line 6
    .line 7
    new-instance v2, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v3, "TargetDynamicRange(bitDepth="

    .line 10
    .line 11
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v0, ", colorSpace="

    .line 18
    .line 19
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", colorRange="

    .line 26
    .line 27
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string p0, ")"

    .line 34
    .line 35
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0
.end method
