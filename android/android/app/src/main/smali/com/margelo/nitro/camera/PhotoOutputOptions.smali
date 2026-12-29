.class public final Lcom/margelo/nitro/camera/PhotoOutputOptions;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/PhotoOutputOptions$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/PhotoOutputOptions$Companion;


# instance fields
.field private final containerFormat:Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;

.field private final previewImageTargetSize:Lcom/margelo/nitro/camera/Size;

.field private final quality:D

.field private final qualityPrioritization:Lcom/margelo/nitro/camera/QualityPrioritization;

.field private final targetResolution:Lcom/margelo/nitro/camera/Size;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/PhotoOutputOptions$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->Companion:Lcom/margelo/nitro/camera/PhotoOutputOptions$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lcom/margelo/nitro/camera/Size;Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;DLcom/margelo/nitro/camera/QualityPrioritization;Lcom/margelo/nitro/camera/Size;)V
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
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 14
    .line 15
    iput-object p2, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->containerFormat:Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;

    .line 16
    .line 17
    iput-wide p3, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->quality:D

    .line 18
    .line 19
    iput-object p5, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->qualityPrioritization:Lcom/margelo/nitro/camera/QualityPrioritization;

    .line 20
    .line 21
    iput-object p6, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->previewImageTargetSize:Lcom/margelo/nitro/camera/Size;

    .line 22
    .line 23
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/PhotoOutputOptions;Lcom/margelo/nitro/camera/Size;Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;DLcom/margelo/nitro/camera/QualityPrioritization;Lcom/margelo/nitro/camera/Size;ILjava/lang/Object;)Lcom/margelo/nitro/camera/PhotoOutputOptions;
    .locals 0

    .line 1
    and-int/lit8 p8, p7, 0x1

    .line 2
    .line 3
    if-eqz p8, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p8, p7, 0x2

    .line 8
    .line 9
    if-eqz p8, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->containerFormat:Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p8, p7, 0x4

    .line 14
    .line 15
    if-eqz p8, :cond_2

    .line 16
    .line 17
    iget-wide p3, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->quality:D

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p8, p7, 0x8

    .line 20
    .line 21
    if-eqz p8, :cond_3

    .line 22
    .line 23
    iget-object p5, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->qualityPrioritization:Lcom/margelo/nitro/camera/QualityPrioritization;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p7, p7, 0x10

    .line 26
    .line 27
    if-eqz p7, :cond_4

    .line 28
    .line 29
    iget-object p6, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->previewImageTargetSize:Lcom/margelo/nitro/camera/Size;

    .line 30
    .line 31
    :cond_4
    move-object p7, p5

    .line 32
    move-object p8, p6

    .line 33
    move-wide p5, p3

    .line 34
    move-object p3, p1

    .line 35
    move-object p4, p2

    .line 36
    move-object p2, p0

    .line 37
    invoke-virtual/range {p2 .. p8}, Lcom/margelo/nitro/camera/PhotoOutputOptions;->copy(Lcom/margelo/nitro/camera/Size;Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;DLcom/margelo/nitro/camera/QualityPrioritization;Lcom/margelo/nitro/camera/Size;)Lcom/margelo/nitro/camera/PhotoOutputOptions;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method

.method private static final fromCpp(Lcom/margelo/nitro/camera/Size;Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;DLcom/margelo/nitro/camera/QualityPrioritization;Lcom/margelo/nitro/camera/Size;)Lcom/margelo/nitro/camera/PhotoOutputOptions;
    .locals 7

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->Companion:Lcom/margelo/nitro/camera/PhotoOutputOptions$Companion;

    .line 2
    .line 3
    move-object v1, p0

    .line 4
    move-object v2, p1

    .line 5
    move-wide v3, p2

    .line 6
    move-object v5, p4

    .line 7
    move-object v6, p5

    .line 8
    invoke-static/range {v0 .. v6}, Lcom/margelo/nitro/camera/PhotoOutputOptions$Companion;->a(Lcom/margelo/nitro/camera/PhotoOutputOptions$Companion;Lcom/margelo/nitro/camera/Size;Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;DLcom/margelo/nitro/camera/QualityPrioritization;Lcom/margelo/nitro/camera/Size;)Lcom/margelo/nitro/camera/PhotoOutputOptions;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->containerFormat:Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->quality:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()Lcom/margelo/nitro/camera/QualityPrioritization;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->qualityPrioritization:Lcom/margelo/nitro/camera/QualityPrioritization;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->previewImageTargetSize:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/margelo/nitro/camera/Size;Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;DLcom/margelo/nitro/camera/QualityPrioritization;Lcom/margelo/nitro/camera/Size;)Lcom/margelo/nitro/camera/PhotoOutputOptions;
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
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;

    .line 11
    .line 12
    invoke-direct/range {p0 .. p6}, Lcom/margelo/nitro/camera/PhotoOutputOptions;-><init>(Lcom/margelo/nitro/camera/Size;Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;DLcom/margelo/nitro/camera/QualityPrioritization;Lcom/margelo/nitro/camera/Size;)V

    .line 13
    .line 14
    .line 15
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
    instance-of v1, p1, Lcom/margelo/nitro/camera/PhotoOutputOptions;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/PhotoOutputOptions;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/margelo/nitro/camera/PhotoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->containerFormat:Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;

    .line 24
    .line 25
    iget-object v3, p1, Lcom/margelo/nitro/camera/PhotoOutputOptions;->containerFormat:Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;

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
    iget-wide v3, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->quality:D

    .line 34
    .line 35
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    iget-wide v3, p1, Lcom/margelo/nitro/camera/PhotoOutputOptions;->quality:D

    .line 40
    .line 41
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 42
    .line 43
    .line 44
    move-result-object v3

    .line 45
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    move-result v1

    .line 49
    if-eqz v1, :cond_2

    .line 50
    .line 51
    iget-object v1, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->qualityPrioritization:Lcom/margelo/nitro/camera/QualityPrioritization;

    .line 52
    .line 53
    iget-object v3, p1, Lcom/margelo/nitro/camera/PhotoOutputOptions;->qualityPrioritization:Lcom/margelo/nitro/camera/QualityPrioritization;

    .line 54
    .line 55
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    move-result v1

    .line 59
    if-eqz v1, :cond_2

    .line 60
    .line 61
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->previewImageTargetSize:Lcom/margelo/nitro/camera/Size;

    .line 62
    .line 63
    iget-object p1, p1, Lcom/margelo/nitro/camera/PhotoOutputOptions;->previewImageTargetSize:Lcom/margelo/nitro/camera/Size;

    .line 64
    .line 65
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 66
    .line 67
    .line 68
    move-result p0

    .line 69
    if-eqz p0, :cond_2

    .line 70
    .line 71
    return v0

    .line 72
    :cond_2
    return v2
.end method

.method public final getContainerFormat()Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->containerFormat:Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPreviewImageTargetSize()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->previewImageTargetSize:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getQuality()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->quality:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getQualityPrioritization()Lcom/margelo/nitro/camera/QualityPrioritization;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->qualityPrioritization:Lcom/margelo/nitro/camera/QualityPrioritization;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTargetResolution()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->containerFormat:Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;

    .line 4
    .line 5
    iget-wide v2, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->quality:D

    .line 6
    .line 7
    invoke-static {v2, v3}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    iget-object v3, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->qualityPrioritization:Lcom/margelo/nitro/camera/QualityPrioritization;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->previewImageTargetSize:Lcom/margelo/nitro/camera/Size;

    .line 14
    .line 15
    filled-new-array {v0, v1, v2, v3, p0}, [Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->containerFormat:Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;

    .line 4
    .line 5
    iget-wide v2, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->quality:D

    .line 6
    .line 7
    iget-object v4, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->qualityPrioritization:Lcom/margelo/nitro/camera/QualityPrioritization;

    .line 8
    .line 9
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;->previewImageTargetSize:Lcom/margelo/nitro/camera/Size;

    .line 10
    .line 11
    new-instance v5, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v6, "PhotoOutputOptions(targetResolution="

    .line 14
    .line 15
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v0, ", containerFormat="

    .line 22
    .line 23
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v5, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string v0, ", quality="

    .line 30
    .line 31
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v5, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string v0, ", qualityPrioritization="

    .line 38
    .line 39
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string v0, ", previewImageTargetSize="

    .line 46
    .line 47
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v5, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string p0, ")"

    .line 54
    .line 55
    invoke-virtual {v5, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method
