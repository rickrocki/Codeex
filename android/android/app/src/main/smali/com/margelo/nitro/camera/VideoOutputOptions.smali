.class public final Lcom/margelo/nitro/camera/VideoOutputOptions;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/VideoOutputOptions$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/VideoOutputOptions$Companion;


# instance fields
.field private final enableAudio:Ljava/lang/Boolean;

.field private final enableHigherResolutionCodecs:Ljava/lang/Boolean;

.field private final enablePersistentRecorder:Ljava/lang/Boolean;

.field private final fileType:Lcom/margelo/nitro/camera/RecorderFileType;

.field private final targetBitRate:Ljava/lang/Double;

.field private final targetResolution:Lcom/margelo/nitro/camera/Size;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/VideoOutputOptions$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/VideoOutputOptions;->Companion:Lcom/margelo/nitro/camera/VideoOutputOptions$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lcom/margelo/nitro/camera/Size;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Double;Lcom/margelo/nitro/camera/RecorderFileType;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 8
    .line 9
    iput-object p2, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableAudio:Ljava/lang/Boolean;

    .line 10
    .line 11
    iput-object p3, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enablePersistentRecorder:Ljava/lang/Boolean;

    .line 12
    .line 13
    iput-object p4, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableHigherResolutionCodecs:Ljava/lang/Boolean;

    .line 14
    .line 15
    iput-object p5, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetBitRate:Ljava/lang/Double;

    .line 16
    .line 17
    iput-object p6, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->fileType:Lcom/margelo/nitro/camera/RecorderFileType;

    .line 18
    .line 19
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/VideoOutputOptions;Lcom/margelo/nitro/camera/Size;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Double;Lcom/margelo/nitro/camera/RecorderFileType;ILjava/lang/Object;)Lcom/margelo/nitro/camera/VideoOutputOptions;
    .locals 0

    .line 1
    and-int/lit8 p8, p7, 0x1

    .line 2
    .line 3
    if-eqz p8, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p8, p7, 0x2

    .line 8
    .line 9
    if-eqz p8, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableAudio:Ljava/lang/Boolean;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p8, p7, 0x4

    .line 14
    .line 15
    if-eqz p8, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enablePersistentRecorder:Ljava/lang/Boolean;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p8, p7, 0x8

    .line 20
    .line 21
    if-eqz p8, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableHigherResolutionCodecs:Ljava/lang/Boolean;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p8, p7, 0x10

    .line 26
    .line 27
    if-eqz p8, :cond_4

    .line 28
    .line 29
    iget-object p5, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetBitRate:Ljava/lang/Double;

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p7, p7, 0x20

    .line 32
    .line 33
    if-eqz p7, :cond_5

    .line 34
    .line 35
    iget-object p6, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->fileType:Lcom/margelo/nitro/camera/RecorderFileType;

    .line 36
    .line 37
    :cond_5
    move-object p7, p5

    .line 38
    move-object p8, p6

    .line 39
    move-object p5, p3

    .line 40
    move-object p6, p4

    .line 41
    move-object p3, p1

    .line 42
    move-object p4, p2

    .line 43
    move-object p2, p0

    .line 44
    invoke-virtual/range {p2 .. p8}, Lcom/margelo/nitro/camera/VideoOutputOptions;->copy(Lcom/margelo/nitro/camera/Size;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Double;Lcom/margelo/nitro/camera/RecorderFileType;)Lcom/margelo/nitro/camera/VideoOutputOptions;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    return-object p0
.end method

.method private static final fromCpp(Lcom/margelo/nitro/camera/Size;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Double;Lcom/margelo/nitro/camera/RecorderFileType;)Lcom/margelo/nitro/camera/VideoOutputOptions;
    .locals 7

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/VideoOutputOptions;->Companion:Lcom/margelo/nitro/camera/VideoOutputOptions$Companion;

    .line 2
    .line 3
    move-object v1, p0

    .line 4
    move-object v2, p1

    .line 5
    move-object v3, p2

    .line 6
    move-object v4, p3

    .line 7
    move-object v5, p4

    .line 8
    move-object v6, p5

    .line 9
    invoke-static/range {v0 .. v6}, Lcom/margelo/nitro/camera/VideoOutputOptions$Companion;->a(Lcom/margelo/nitro/camera/VideoOutputOptions$Companion;Lcom/margelo/nitro/camera/Size;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Double;Lcom/margelo/nitro/camera/RecorderFileType;)Lcom/margelo/nitro/camera/VideoOutputOptions;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableAudio:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enablePersistentRecorder:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableHigherResolutionCodecs:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Ljava/lang/Double;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetBitRate:Ljava/lang/Double;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Lcom/margelo/nitro/camera/RecorderFileType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->fileType:Lcom/margelo/nitro/camera/RecorderFileType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/margelo/nitro/camera/Size;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Double;Lcom/margelo/nitro/camera/RecorderFileType;)Lcom/margelo/nitro/camera/VideoOutputOptions;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/margelo/nitro/camera/VideoOutputOptions;

    .line 5
    .line 6
    invoke-direct/range {p0 .. p6}, Lcom/margelo/nitro/camera/VideoOutputOptions;-><init>(Lcom/margelo/nitro/camera/Size;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Double;Lcom/margelo/nitro/camera/RecorderFileType;)V

    .line 7
    .line 8
    .line 9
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
    instance-of v1, p1, Lcom/margelo/nitro/camera/VideoOutputOptions;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/VideoOutputOptions;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableAudio:Ljava/lang/Boolean;

    .line 24
    .line 25
    iget-object v3, p1, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableAudio:Ljava/lang/Boolean;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enablePersistentRecorder:Ljava/lang/Boolean;

    .line 34
    .line 35
    iget-object v3, p1, Lcom/margelo/nitro/camera/VideoOutputOptions;->enablePersistentRecorder:Ljava/lang/Boolean;

    .line 36
    .line 37
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-eqz v1, :cond_2

    .line 42
    .line 43
    iget-object v1, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableHigherResolutionCodecs:Ljava/lang/Boolean;

    .line 44
    .line 45
    iget-object v3, p1, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableHigherResolutionCodecs:Ljava/lang/Boolean;

    .line 46
    .line 47
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    move-result v1

    .line 51
    if-eqz v1, :cond_2

    .line 52
    .line 53
    iget-object v1, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetBitRate:Ljava/lang/Double;

    .line 54
    .line 55
    iget-object v3, p1, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetBitRate:Ljava/lang/Double;

    .line 56
    .line 57
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    move-result v1

    .line 61
    if-eqz v1, :cond_2

    .line 62
    .line 63
    iget-object p0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->fileType:Lcom/margelo/nitro/camera/RecorderFileType;

    .line 64
    .line 65
    iget-object p1, p1, Lcom/margelo/nitro/camera/VideoOutputOptions;->fileType:Lcom/margelo/nitro/camera/RecorderFileType;

    .line 66
    .line 67
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 68
    .line 69
    .line 70
    move-result p0

    .line 71
    if-eqz p0, :cond_2

    .line 72
    .line 73
    return v0

    .line 74
    :cond_2
    return v2
.end method

.method public final getEnableAudio()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableAudio:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEnableHigherResolutionCodecs()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableHigherResolutionCodecs:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEnablePersistentRecorder()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enablePersistentRecorder:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFileType()Lcom/margelo/nitro/camera/RecorderFileType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->fileType:Lcom/margelo/nitro/camera/RecorderFileType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTargetBitRate()Ljava/lang/Double;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetBitRate:Ljava/lang/Double;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTargetResolution()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableAudio:Ljava/lang/Boolean;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enablePersistentRecorder:Ljava/lang/Boolean;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableHigherResolutionCodecs:Ljava/lang/Boolean;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetBitRate:Ljava/lang/Double;

    .line 10
    .line 11
    iget-object v5, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->fileType:Lcom/margelo/nitro/camera/RecorderFileType;

    .line 12
    .line 13
    filled-new-array/range {v0 .. v5}, [Ljava/lang/Object;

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
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableAudio:Ljava/lang/Boolean;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enablePersistentRecorder:Ljava/lang/Boolean;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->enableHigherResolutionCodecs:Ljava/lang/Boolean;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->targetBitRate:Ljava/lang/Double;

    .line 10
    .line 11
    iget-object p0, p0, Lcom/margelo/nitro/camera/VideoOutputOptions;->fileType:Lcom/margelo/nitro/camera/RecorderFileType;

    .line 12
    .line 13
    new-instance v5, Ljava/lang/StringBuilder;

    .line 14
    .line 15
    const-string v6, "VideoOutputOptions(targetResolution="

    .line 16
    .line 17
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v0, ", enableAudio="

    .line 24
    .line 25
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v5, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    const-string v0, ", enablePersistentRecorder="

    .line 32
    .line 33
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    const-string v0, ", enableHigherResolutionCodecs="

    .line 40
    .line 41
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    const-string v0, ", targetBitRate="

    .line 48
    .line 49
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    const-string v0, ", fileType="

    .line 56
    .line 57
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v5, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    const-string p0, ")"

    .line 64
    .line 65
    invoke-virtual {v5, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    return-object p0
.end method
