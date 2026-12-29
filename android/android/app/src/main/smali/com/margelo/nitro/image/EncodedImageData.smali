.class public final Lcom/margelo/nitro/image/EncodedImageData;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/image/EncodedImageData$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/image/EncodedImageData$Companion;


# instance fields
.field private final buffer:Lcom/margelo/nitro/core/ArrayBuffer;

.field private final height:D

.field private final imageFormat:Lcom/margelo/nitro/image/ImageFormat;

.field private final width:D


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/image/EncodedImageData$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/image/EncodedImageData;->Companion:Lcom/margelo/nitro/image/EncodedImageData$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lcom/margelo/nitro/core/ArrayBuffer;DDLcom/margelo/nitro/image/ImageFormat;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/margelo/nitro/image/EncodedImageData;->buffer:Lcom/margelo/nitro/core/ArrayBuffer;

    .line 11
    .line 12
    iput-wide p2, p0, Lcom/margelo/nitro/image/EncodedImageData;->width:D

    .line 13
    .line 14
    iput-wide p4, p0, Lcom/margelo/nitro/image/EncodedImageData;->height:D

    .line 15
    .line 16
    iput-object p6, p0, Lcom/margelo/nitro/image/EncodedImageData;->imageFormat:Lcom/margelo/nitro/image/ImageFormat;

    .line 17
    .line 18
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/image/EncodedImageData;Lcom/margelo/nitro/core/ArrayBuffer;DDLcom/margelo/nitro/image/ImageFormat;ILjava/lang/Object;)Lcom/margelo/nitro/image/EncodedImageData;
    .locals 0

    .line 1
    and-int/lit8 p8, p7, 0x1

    .line 2
    .line 3
    if-eqz p8, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/image/EncodedImageData;->buffer:Lcom/margelo/nitro/core/ArrayBuffer;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p8, p7, 0x2

    .line 8
    .line 9
    if-eqz p8, :cond_1

    .line 10
    .line 11
    iget-wide p2, p0, Lcom/margelo/nitro/image/EncodedImageData;->width:D

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p8, p7, 0x4

    .line 14
    .line 15
    if-eqz p8, :cond_2

    .line 16
    .line 17
    iget-wide p4, p0, Lcom/margelo/nitro/image/EncodedImageData;->height:D

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p7, p7, 0x8

    .line 20
    .line 21
    if-eqz p7, :cond_3

    .line 22
    .line 23
    iget-object p6, p0, Lcom/margelo/nitro/image/EncodedImageData;->imageFormat:Lcom/margelo/nitro/image/ImageFormat;

    .line 24
    .line 25
    :cond_3
    move-object p8, p6

    .line 26
    move-wide p6, p4

    .line 27
    move-wide p4, p2

    .line 28
    move-object p2, p0

    .line 29
    move-object p3, p1

    .line 30
    invoke-virtual/range {p2 .. p8}, Lcom/margelo/nitro/image/EncodedImageData;->copy(Lcom/margelo/nitro/core/ArrayBuffer;DDLcom/margelo/nitro/image/ImageFormat;)Lcom/margelo/nitro/image/EncodedImageData;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0
.end method

.method private static final fromCpp(Lcom/margelo/nitro/core/ArrayBuffer;DDLcom/margelo/nitro/image/ImageFormat;)Lcom/margelo/nitro/image/EncodedImageData;
    .locals 7

    .line 1
    sget-object v0, Lcom/margelo/nitro/image/EncodedImageData;->Companion:Lcom/margelo/nitro/image/EncodedImageData$Companion;

    .line 2
    .line 3
    move-object v1, p0

    .line 4
    move-wide v2, p1

    .line 5
    move-wide v4, p3

    .line 6
    move-object v6, p5

    .line 7
    invoke-static/range {v0 .. v6}, Lcom/margelo/nitro/image/EncodedImageData$Companion;->a(Lcom/margelo/nitro/image/EncodedImageData$Companion;Lcom/margelo/nitro/core/ArrayBuffer;DDLcom/margelo/nitro/image/ImageFormat;)Lcom/margelo/nitro/image/EncodedImageData;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/margelo/nitro/core/ArrayBuffer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/EncodedImageData;->buffer:Lcom/margelo/nitro/core/ArrayBuffer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/image/EncodedImageData;->width:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/image/EncodedImageData;->height:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()Lcom/margelo/nitro/image/ImageFormat;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/EncodedImageData;->imageFormat:Lcom/margelo/nitro/image/ImageFormat;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/margelo/nitro/core/ArrayBuffer;DDLcom/margelo/nitro/image/ImageFormat;)Lcom/margelo/nitro/image/EncodedImageData;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Lcom/margelo/nitro/image/EncodedImageData;

    .line 8
    .line 9
    invoke-direct/range {p0 .. p6}, Lcom/margelo/nitro/image/EncodedImageData;-><init>(Lcom/margelo/nitro/core/ArrayBuffer;DDLcom/margelo/nitro/image/ImageFormat;)V

    .line 10
    .line 11
    .line 12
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
    instance-of v1, p1, Lcom/margelo/nitro/image/EncodedImageData;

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
    iget-object v1, p0, Lcom/margelo/nitro/image/EncodedImageData;->buffer:Lcom/margelo/nitro/core/ArrayBuffer;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/image/EncodedImageData;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/margelo/nitro/image/EncodedImageData;->buffer:Lcom/margelo/nitro/core/ArrayBuffer;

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
    iget-wide v3, p0, Lcom/margelo/nitro/image/EncodedImageData;->width:D

    .line 24
    .line 25
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    iget-wide v3, p1, Lcom/margelo/nitro/image/EncodedImageData;->width:D

    .line 30
    .line 31
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    if-eqz v1, :cond_2

    .line 40
    .line 41
    iget-wide v3, p0, Lcom/margelo/nitro/image/EncodedImageData;->height:D

    .line 42
    .line 43
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    iget-wide v3, p1, Lcom/margelo/nitro/image/EncodedImageData;->height:D

    .line 48
    .line 49
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 50
    .line 51
    .line 52
    move-result-object v3

    .line 53
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result v1

    .line 57
    if-eqz v1, :cond_2

    .line 58
    .line 59
    iget-object p0, p0, Lcom/margelo/nitro/image/EncodedImageData;->imageFormat:Lcom/margelo/nitro/image/ImageFormat;

    .line 60
    .line 61
    iget-object p1, p1, Lcom/margelo/nitro/image/EncodedImageData;->imageFormat:Lcom/margelo/nitro/image/ImageFormat;

    .line 62
    .line 63
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    move-result p0

    .line 67
    if-eqz p0, :cond_2

    .line 68
    .line 69
    return v0

    .line 70
    :cond_2
    return v2
.end method

.method public final getBuffer()Lcom/margelo/nitro/core/ArrayBuffer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/EncodedImageData;->buffer:Lcom/margelo/nitro/core/ArrayBuffer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeight()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/image/EncodedImageData;->height:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getImageFormat()Lcom/margelo/nitro/image/ImageFormat;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/EncodedImageData;->imageFormat:Lcom/margelo/nitro/image/ImageFormat;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getWidth()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/image/EncodedImageData;->width:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/image/EncodedImageData;->buffer:Lcom/margelo/nitro/core/ArrayBuffer;

    .line 2
    .line 3
    iget-wide v1, p0, Lcom/margelo/nitro/image/EncodedImageData;->width:D

    .line 4
    .line 5
    invoke-static {v1, v2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    iget-wide v2, p0, Lcom/margelo/nitro/image/EncodedImageData;->height:D

    .line 10
    .line 11
    invoke-static {v2, v3}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    iget-object p0, p0, Lcom/margelo/nitro/image/EncodedImageData;->imageFormat:Lcom/margelo/nitro/image/ImageFormat;

    .line 16
    .line 17
    filled-new-array {v0, v1, v2, p0}, [Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/image/EncodedImageData;->buffer:Lcom/margelo/nitro/core/ArrayBuffer;

    .line 2
    .line 3
    iget-wide v1, p0, Lcom/margelo/nitro/image/EncodedImageData;->width:D

    .line 4
    .line 5
    iget-wide v3, p0, Lcom/margelo/nitro/image/EncodedImageData;->height:D

    .line 6
    .line 7
    iget-object p0, p0, Lcom/margelo/nitro/image/EncodedImageData;->imageFormat:Lcom/margelo/nitro/image/ImageFormat;

    .line 8
    .line 9
    new-instance v5, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v6, "EncodedImageData(buffer="

    .line 12
    .line 13
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string v0, ", width="

    .line 20
    .line 21
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v5, v1, v2}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", height="

    .line 28
    .line 29
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v5, v3, v4}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", imageFormat="

    .line 36
    .line 37
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v5, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string p0, ")"

    .line 44
    .line 45
    invoke-virtual {v5, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method
